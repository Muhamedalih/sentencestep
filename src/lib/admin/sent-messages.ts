import { PAY_METHOD_LABEL, payMethodOf, type PayMethod } from "@/lib/admin/home-domain";
import type { NotificationEvent } from "@/lib/email/events";

/**
 * Admin > Sent messages: every email and notification the site sent a learner, in boxes (the lessons'
 * reminders, then one box per way to pay, and so on) and, inside each box, by kind. Pure: the reading is
 * in sent-messages-queries.ts.
 */
export type LedgerType = NotificationEvent["type"];

export const PAY_KINDS = ["paid", "unpaid", "claimed"] as const;
export type PayKind = (typeof PAY_KINDS)[number];

export type KindSource =
  /** Rows of notification_events, counted and paged by the database. `stage` narrows the Premium-ending reminders. */
  | { from: "ledger"; types: readonly LedgerType[]; stage?: 7 | 3 }
  /** The payment emails: the ledger does not say which way to pay they were about, so the orders are read too. */
  | { from: "payments"; method: PayMethod; kind: PayKind }
  /** What the owner wrote himself, from the audit log. */
  | { from: "replies" };

export interface MessageKind {
  id: string;
  label: string;
  empty: string;
  source: KindSource;
}

export interface MessageBox {
  id: string;
  label: string;
  /** The shorter name in the row of tabs. */
  tab: string;
  kinds: readonly MessageKind[];
}

function payBox(method: PayMethod): MessageBox {
  const source = (kind: PayKind) => ({ from: "payments", method, kind }) as const;
  return {
    id: method,
    label: `دفع ${PAY_METHOD_LABEL[method]}`,
    tab: PAY_METHOD_LABEL[method],
    kinds: [
      { id: "paid", label: "أكملوا الدفع", empty: "لم يدفع أحد بعد.", source: source("paid") },
      {
        id: "unpaid",
        label: "لم يكملوا الدفع",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: source("unpaid"),
      },
      {
        id: "claimed",
        label: "قالوا إنهم دفعوا ولم يصل المبلغ",
        empty:
          method === "card"
            ? "لا توجد رسالة كهذه للبطاقات: الموقع يسأل شركة الدفع مباشرة، ولا ينتظر قول المستخدم."
            : "لم تُرسل رسالة كهذه بعد.",
        source: source("claimed"),
      },
    ],
  };
}

export const MESSAGE_BOXES: readonly MessageBox[] = [
  {
    id: "lessons",
    label: "تذكير الدروس",
    tab: "تذكير الدروس",
    kinds: [
      {
        id: "away",
        label: "غابوا عن الدروس",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["INACTIVE_LEARNER", "INACTIVE_LEARNER_PUSH"] },
      },
      {
        id: "first-day",
        label: "بعد أول يوم",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["DAY_ONE_NUDGE"] },
      },
      {
        id: "asked",
        label: "طلبوا التذكير بأنفسهم",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["SESSION_REMINDER", "SESSION_REMINDER_PUSH"] },
      },
      {
        id: "tonight",
        label: "جملة الليلة",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["TONIGHT_PUSH"] },
      },
      {
        id: "praise",
        label: "تهنئة بإنجاز",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: {
          from: "ledger",
          types: [
            "LEVEL_COMPLETED",
            "STREAK_MILESTONE",
            "LESSON_COMPLETED",
            "STORY_COMPLETED",
            "CONVERSATION_COMPLETED",
          ],
        },
      },
    ],
  },
  payBox("vodafone"),
  payBox("binance"),
  payBox("card"),
  {
    id: "ending",
    label: "قرب انتهاء الاشتراك",
    tab: "انتهاء الاشتراك",
    kinds: [
      {
        id: "week",
        label: "قبل الانتهاء بـ 7 أيام",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["PREMIUM_EXPIRY_REMINDER"], stage: 7 },
      },
      {
        id: "days3",
        label: "قبل الانتهاء بـ 3 أيام",
        empty: "لم تُرسل رسالة كهذه بعد.",
        source: { from: "ledger", types: ["PREMIUM_EXPIRY_REMINDER"], stage: 3 },
      },
    ],
  },
  {
    id: "other",
    label: "إعلانات وردود",
    tab: "إعلانات وردود",
    kinds: [
      {
        id: "announcement",
        label: "إعلان المسلسلات",
        empty: "لم يُرسل إعلان بعد.",
        source: { from: "ledger", types: ["ANNOUNCEMENT_PUSH"] },
      },
      {
        id: "replies",
        label: "ردودك على المستخدمين",
        empty: "لم تُرسل ردًا بعد.",
        source: { from: "replies" },
      },
    ],
  },
];

export function messageBox(id: string): MessageBox | null {
  return MESSAGE_BOXES.find((box) => box.id === id) ?? null;
}

/** The kind the address names, or the box's first. */
export function messageKind(box: MessageBox, id: string | undefined): MessageKind {
  return box.kinds.find((kind) => kind.id === id) ?? box.kinds[0]!;
}

export interface PayOrder {
  user_id: string;
  reference_id: string;
  provider: string;
  status: string;
  created_at: string;
  fulfilled_at: string | null;
  premium_days: number;
  price_usd_cents: number;
  charge_amount: number;
}

export interface PayEvent {
  id: string;
  user_id: string;
  type: string;
  payload: unknown;
  email_status: string;
  created_at: string;
}

/** What became of a payment message: for a receipt whether it went, for the others whether the learner paid after it. */
export type PayOutcome = "receipt" | "receipt_failed" | "receipt_unknown" | "paid_after" | "unpaid";

export interface PayMessage {
  id: string;
  userId: string;
  method: PayMethod;
  kind: PayKind;
  /** The ledger's type; null for a receipt sent before receipts were recorded. */
  type: string | null;
  at: string;
  order: PayOrder;
  outcome: PayOutcome;
}

const field = (payload: unknown, name: string): unknown =>
  payload && typeof payload === "object" ? (payload as Record<string, unknown>)[name] : undefined;

/**
 * The payment messages of every way to pay, newest first. An unfinished-payment email is about the newest
 * order the learner had opened when it went out (the senders pick that very order); "we haven't received
 * your payment" and the receipt name their order themselves. A receipt has a line for every payment, also
 * the ones made before receipts were written to the ledger.
 */
export function payMessages(
  orders: readonly PayOrder[],
  events: readonly PayEvent[],
  testers: ReadonlySet<string>,
): PayMessage[] {
  const real = orders.filter((order) => !testers.has(order.user_id));
  const byReference = new Map(real.map((order) => [order.reference_id, order]));
  const byUser = new Map<string, PayOrder[]>();
  for (const order of real) {
    const mine = byUser.get(order.user_id);
    if (mine) mine.push(order);
    else byUser.set(order.user_id, [order]);
  }

  const receipts = new Map<string, PayEvent>();
  const messages: PayMessage[] = [];
  for (const event of events) {
    const reference = field(event.payload, "reference");
    if (event.type === "PREMIUM_RECEIPT") {
      if (typeof reference === "string") receipts.set(reference, event);
      continue;
    }
    // Only what was sent; and this gift row is a promise made inside the "not received" email, not an email.
    if (event.email_status !== "sent" || field(event.payload, "via") === "not_received") continue;
    const at = Date.parse(event.created_at);
    const mine = byUser.get(event.user_id) ?? [];
    const order =
      event.type === "PAYMENT_NOT_RECEIVED"
        ? byReference.get(String(reference))
        : mine
            .filter((o) => Date.parse(o.created_at) <= at)
            .reduce<PayOrder | undefined>(
              (last, o) =>
                !last || Date.parse(o.created_at) > Date.parse(last.created_at) ? o : last,
              undefined,
            );
    if (!order) continue;
    messages.push({
      id: event.id,
      userId: event.user_id,
      method: payMethodOf(order.provider),
      kind: event.type === "PAYMENT_NOT_RECEIVED" ? "claimed" : "unpaid",
      type: event.type,
      at: event.created_at,
      order,
      outcome: mine.some((o) => o.fulfilled_at !== null && Date.parse(o.fulfilled_at) >= at)
        ? "paid_after"
        : "unpaid",
    });
  }

  for (const order of real) {
    if (order.status !== "fulfilled") continue;
    const receipt = receipts.get(order.reference_id);
    messages.push({
      id: `receipt:${order.reference_id}`,
      userId: order.user_id,
      method: payMethodOf(order.provider),
      kind: "paid",
      type: receipt ? receipt.type : null,
      at: order.fulfilled_at ?? order.created_at,
      order,
      outcome: !receipt
        ? "receipt_unknown"
        : receipt.email_status === "sent"
          ? "receipt"
          : "receipt_failed",
    });
  }
  return messages.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

export interface KindCount {
  all: number;
  last7d: number;
  /** The unfinished-payment kinds: the people written to, and those of them who paid afterwards. */
  people?: number;
  paidAfter?: number;
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function countPay(
  messages: readonly PayMessage[],
  method: PayMethod,
  kind: PayKind,
  now: number,
): KindCount {
  const mine = messages.filter((m) => m.method === method && m.kind === kind);
  const count: KindCount = {
    all: mine.length,
    last7d: mine.filter((m) => Date.parse(m.at) >= now - WEEK_MS).length,
  };
  if (kind === "paid") return count;
  const people = (rows: readonly PayMessage[]) => new Set(rows.map((m) => m.userId)).size;
  return {
    ...count,
    people: people(mine),
    paidAfter: people(mine.filter((m) => m.outcome === "paid_after")),
  };
}

const PAY_MESSAGE: Record<string, string> = {
  CHECKOUT_GIFT: "رسالة الهدية",
  CHECKOUT_ABANDONED: "تذكير بإكمال الدفع",
  PAYMENT_NOT_RECEIVED: "لم يصلنا المبلغ",
};

/** What went, in a few words, and the order it was about. */
export function payDetail(message: PayMessage): string {
  const { order, method } = message;
  const price =
    method === "vodafone"
      ? `${order.charge_amount} جنيه`
      : method === "binance"
        ? `${order.charge_amount} USDT`
        : `${order.price_usd_cents / 100} دولار`;
  const name = message.type ? PAY_MESSAGE[message.type] : undefined;
  return `${name ?? "إيصال الدفع"} · ${price}`;
}

const MODE_AR: Record<string, string> = {
  normal: "الدروس",
  stories: "القصص",
  conversation: "المحادثات",
};

/** What a ledger row says about itself, or null when its kind already says it all. */
export function ledgerDetail(type: string, payload: unknown): string | null {
  const number = (name: string) => {
    const value = field(payload, name);
    return typeof value === "number" ? value.toLocaleString("en-US") : null;
  };
  switch (type) {
    case "INACTIVE_LEARNER":
    case "INACTIVE_LEARNER_PUSH":
      return number("daysInactive") && `أيام الغياب: ${number("daysInactive")}`;
    case "LEVEL_COMPLETED": {
      const mode = MODE_AR[String(field(payload, "mode"))];
      return number("level") && `أكمل المستوى ${number("level")}${mode ? ` في ${mode}` : ""}`;
    }
    case "STREAK_MILESTONE":
      return number("streak") && `أيام متتالية: ${number("streak")}`;
    case "LESSON_COMPLETED":
      return number("totalCompleted") && `دروس مكتملة: ${number("totalCompleted")}`;
    case "STORY_COMPLETED":
      return "أكمل قصة";
    case "CONVERSATION_COMPLETED":
      return "أكمل محادثة";
    default:
      return null;
  }
}

export function channelAr(type: string): string {
  return type.endsWith("_PUSH") ? "إشعار" : "إيميل";
}
