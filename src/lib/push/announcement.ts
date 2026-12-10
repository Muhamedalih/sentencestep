/**
 * A one-off push to everyone who turned the bell on, sent by an admin from /admin/announcement.
 * Pure: reading and writing are passed in, so the rules can be tested without Supabase.
 *
 * Each learner gets a campaign ONCE: their ledger row (notification_events) is written before the
 * send, so a second press, or a press while the first is still running, reaches nobody twice. A
 * learner none of whose devices could be reached for a passing reason has the row removed again, so
 * pressing send later retries only them.
 */
import type { SupportLocale } from "@/lib/i18n/locales";
import { PushSubscriptionGoneError, type PushPayload } from "@/lib/push/send";
import type { PushSubscriptionRecord } from "@/lib/push/subscriptions";

/** The campaign's name in the ledger. A new announcement needs a new name, or nobody receives it. */
export const SERIES_CAMPAIGN = "series-round-three";

/** The four new series of December 2026; the story told is the first episode of Six Penguins. */
export const SERIES_ANNOUNCEMENT: Record<SupportLocale, PushPayload> = {
  ar: {
    title: "🐧 كانوا ستة. هذا الصباح خمسة.",
    body: "البوابة مقفلة، والجدار عالٍ، والبطاريق لا تطير. فأين ذهب بوتون؟ أربعة مسلسلات جديدة، واحد لكل مستوى.",
    url: "/learn/passages/series",
  },
  es: {
    title: "🐧 Eran seis. Esta mañana hay cinco.",
    body: "La puerta está cerrada, el muro es alto y los pingüinos no vuelan. ¿Dónde está Button? Cuatro series nuevas, una para cada nivel.",
    url: "/learn/passages/series",
  },
  tr: {
    title: "🐧 Altı taneydiler. Bu sabah beş.",
    body: "Kapı kilitli, duvar yüksek, penguenler uçamaz. Peki Button nerede? Her seviyeye bir tane, dört yeni dizi.",
    url: "/learn/passages/series",
  },
};

/** Learners handled at the same time. */
const CONCURRENCY = 10;

export interface AnnouncementRecipient {
  userId: string;
  locale: SupportLocale;
  subscriptions: PushSubscriptionRecord[];
}

export interface AnnouncementDeps {
  send(subscription: PushSubscriptionRecord, payload: PushPayload): Promise<void>;
  /** Writes the learner's ledger row; null when they already have one for this campaign. */
  claim(userId: string): Promise<string | null>;
  markSent(claimId: string): Promise<void>;
  release(claimId: string): Promise<void>;
  removeSubscription(endpoint: string): Promise<void>;
}

export interface AnnouncementResult {
  /** Learners at least one of whose devices accepted the message. */
  sent: number;
  /** Learners who already had this campaign. */
  alreadySent: number;
  /** Learners none of whose devices could be reached for a passing reason: pressing again retries them. */
  failed: number;
  /** Learners whose every device is gone for good (their rows were deleted). */
  gone: number;
}

export async function sendAnnouncement(
  recipients: readonly AnnouncementRecipient[],
  texts: Record<SupportLocale, PushPayload>,
  deps: AnnouncementDeps,
): Promise<AnnouncementResult> {
  const result: AnnouncementResult = { sent: 0, alreadySent: 0, failed: 0, gone: 0 };

  async function deliver({ userId, locale, subscriptions }: AnnouncementRecipient): Promise<void> {
    const claimId = await deps.claim(userId);
    if (claimId === null) {
      result.alreadySent += 1;
      return;
    }

    let reached = false;
    let passingError = false;
    for (const subscription of subscriptions) {
      try {
        await deps.send(subscription, texts[locale]);
        reached = true;
      } catch (error) {
        if (error instanceof PushSubscriptionGoneError) {
          await deps.removeSubscription(subscription.endpoint);
          continue;
        }
        passingError = true;
        console.error("[push:announcement] send failed", { userId, error });
      }
    }

    if (reached) {
      result.sent += 1;
      await deps.markSent(claimId);
      return;
    }
    if (passingError) result.failed += 1;
    else result.gone += 1;
    await deps.release(claimId);
  }

  let next = 0;
  async function worker(): Promise<void> {
    while (next < recipients.length) {
      const recipient = recipients[next++]!;
      try {
        await deliver(recipient);
      } catch (error) {
        // One learner's database error must not stop the rest.
        result.failed += 1;
        console.error("[push:announcement] learner skipped", {
          userId: recipient.userId,
          error,
        });
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  return result;
}
