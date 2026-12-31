import type {
  EmailPriority,
  EmailProvider,
  SendEmailInput,
  SendEmailResult,
} from "@/lib/email/provider";
import { utcDay, utcMonthStart } from "@/lib/email/usage";
import type { EmailUsageStore } from "@/lib/email/usage";

/**
 * Sends through three free plans together (Resend, Brevo, Sender), with Amazon SES as an optional
 * paid fourth. When one is full or refuses a message, the next one takes it.
 *
 * Who may use what, by priority (see EmailPriority):
 *
 *  - "important" (payments, receipts, support replies, alerts) may fill every route to its full
 *    daily budget. Order: the less used of Resend and Brevo (as a share of its budget, so the two
 *    fill at the same pace), then the other, then Sender, then SES.
 *  - "reminder" (the study reminder a learner asked for) goes to Sender first, then Brevo up to
 *    `brevoBulkCeiling`, SES, and Resend up to `resendBulkCeiling`. What lies above those two
 *    ceilings stays free for important mail all day: on 2026-12-31 reminders counted as important,
 *    took 355 of the day's 365 emails, and support replies and receipts could not go out.
 *  - "bulk" (learners who have been away, milestones) takes the same order, but only a share of the
 *    reminders' room, which grows through the day (see bulkShare). So a bulk run that starts just
 *    after midnight UTC cannot eat the room of the reminders due that afternoon.
 *
 * The plans: Resend 100 a day (it also carries the sign-in emails), Brevo 300 a day, Sender 15,000
 * a month (`senderDailyBudget` a day keeps any 31 days under it), SES a fraction of a cent per
 * email up to `sesMonthlyBudget` a month.
 *
 * Every send first reserves a slot in a shared counter (see usage.ts) and gives it back if the
 * send fails. When the counter itself cannot be reached, an important message is sent anyway
 * (never lose a receipt over bookkeeping) and any other is held back (never run up a bill blind).
 * Never claims "sent" unless a provider accepted the message.
 */
export interface RoutedConfig {
  resend: EmailProvider | null;
  ses: EmailProvider | null;
  brevo?: EmailProvider | null;
  sender?: EmailProvider | null;
  store: EmailUsageStore;
  /** The most Resend sends in a UTC day (its free plan allows 100; the rest is left for the sign-in emails Supabase sends through it). */
  resendDailyBudget: number;
  /** The most Resend sends in a day before only important messages may use it. */
  resendBulkCeiling: number;
  /** The most Brevo sends in a UTC day (its free plan allows 300). */
  brevoDailyBudget?: number;
  /** The most Brevo sends in a day before only important messages may use it. */
  brevoBulkCeiling?: number;
  /** The most Sender sends in a UTC day (its free plan allows 15,000 a month and has no daily limit). */
  senderDailyBudget?: number;
  /** The most SES sends in a UTC month for bulk messages. */
  sesMonthlyBudget: number;
  /**
   * The most SES sends in today's UTC day for bulk messages: the warm-up ramp (see warmup.ts), so a
   * brand-new sending domain is not suddenly asked to send hundreds of emails. Unset means no
   * daily limit. When it throws, bulk is held back (like any counter failure).
   */
  sesBulkDailyBudget?: () => Promise<number>;
  now?: () => Date;
}

/** Thrown when no route had room for a message: nothing was sent, so the caller may try again later. */
export class NoEmailRouteError extends Error {
  constructor() {
    super("No email route has room left for this message.");
    this.name = "NoEmailRouteError";
  }
}

/**
 * The share of the reminders' room that bulk mail may fill, by the UTC hour. Most reminders are due
 * from 10:00 to 17:00 UTC (measured 2026-12-31: a third of them from 15:00 on, 16% from 17:00 on),
 * so what they still need shrinks through the day and bulk may take the rest.
 */
export function bulkShare(now: Date): number {
  const hour = now.getUTCHours();
  if (hour < 15) return 0.4;
  if (hour < 17) return 0.7;
  return 0.85;
}

type Route = "resend" | "brevo" | "sender" | "ses";
interface Slot {
  route: Route;
  period: string;
  /** False when the counter was unreachable and the message goes out untracked. */
  tracked: boolean;
}

/** SES slots are counted per day with no ceiling of their own: the day rows give the monthly total and the day warming-up started. */
const NO_DAILY_CEILING = 1_000_000;
const MONTH_CACHE_MS = 60_000;

export function createRoutedProvider(config: RoutedConfig): EmailProvider {
  const now = config.now ?? (() => new Date());
  let monthly: { used: number; at: number; month: string } | null = null;

  async function monthlySesUsed(): Promise<number> {
    const month = utcMonthStart(now());
    if (monthly && monthly.month === month && now().getTime() - monthly.at < MONTH_CACHE_MS) {
      return monthly.used;
    }
    const used = await config.store.sentSince("ses", month);
    monthly = { used, at: now().getTime(), month };
    return used;
  }

  /** How many emails a free route may have sent today for a message of this priority to still go through it. */
  function dailyLimitOf(route: Exclude<Route, "ses">, priority: EmailPriority): number {
    const budget = {
      resend: config.resendDailyBudget,
      brevo: config.brevoDailyBudget ?? 0,
      sender: config.senderDailyBudget ?? 0,
    }[route];
    if (priority === "important") return budget;
    // Sender keeps no room back: Resend and Brevo hold what the important mail needs.
    const ceiling = {
      resend: config.resendBulkCeiling,
      brevo: config.brevoBulkCeiling ?? 0,
      sender: budget,
    }[route];
    const reminders = Math.min(ceiling, budget);
    return priority === "reminder" ? reminders : Math.floor(reminders * bulkShare(now()));
  }

  async function takeSlot(route: Route, priority: EmailPriority): Promise<Slot | null> {
    const day = utcDay(now());
    try {
      if (route !== "ses") {
        return (await config.store.reserve(route, day, dailyLimitOf(route, priority)))
          ? { route, period: day, tracked: true }
          : null;
      }
      const important = priority === "important";
      if (!important && (await monthlySesUsed()) >= config.sesMonthlyBudget) return null;
      const dailyLimit =
        !important && config.sesBulkDailyBudget
          ? await config.sesBulkDailyBudget()
          : NO_DAILY_CEILING;
      if (!(await config.store.reserve("ses", day, dailyLimit))) return null;
      if (monthly) monthly.used += 1;
      return { route, period: day, tracked: true };
    } catch (error) {
      console.error("[email] usage counter unavailable", { route, priority, error });
      return priority === "important" ? { route, period: day, tracked: false } : null;
    }
  }

  async function giveBack(slot: Slot): Promise<void> {
    if (!slot.tracked) return;
    if (slot.route === "ses" && monthly) monthly.used = Math.max(monthly.used - 1, 0);
    try {
      await config.store.release(slot.route, slot.period);
    } catch {
      // A slot that is not given back only makes the count one too high.
    }
  }

  /** Resend and Brevo, the less used (as a share of its daily budget) first. Reading the counter failing keeps Resend first. */
  async function freeRoutesByShareUsed(): Promise<Route[]> {
    const resendBudget = config.resendDailyBudget;
    const brevoBudget = config.brevoDailyBudget ?? 0;
    if (!config.resend || !config.brevo || resendBudget <= 0 || brevoBudget <= 0) {
      return ["resend", "brevo"];
    }
    try {
      const day = utcDay(now());
      const [resendUsed, brevoUsed] = await Promise.all([
        config.store.sentSince("resend", day),
        config.store.sentSince("brevo", day),
      ]);
      return brevoUsed / brevoBudget < resendUsed / resendBudget
        ? ["brevo", "resend"]
        : ["resend", "brevo"];
    } catch {
      return ["resend", "brevo"];
    }
  }

  return {
    name: "hybrid",
    async sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
      const priority = input.priority ?? "important";
      const order: Route[] =
        priority === "important"
          ? [...(await freeRoutesByShareUsed()), "sender", "ses"]
          : ["sender", "brevo", "ses", "resend"];
      const providers: Record<Route, EmailProvider | null> = {
        resend: config.resend,
        brevo: config.brevo ?? null,
        sender: config.sender ?? null,
        ses: config.ses,
      };
      let lastError: unknown = null;

      for (const route of order) {
        const provider = providers[route];
        if (!provider) continue;
        const slot = await takeSlot(route, priority);
        if (!slot) continue;
        try {
          return await provider.sendEmail(input);
        } catch (error) {
          lastError = error;
          console.warn("[email] route failed, trying the next one", { route, priority });
          await giveBack(slot);
        }
      }
      throw lastError ?? new NoEmailRouteError();
    },
  };
}
