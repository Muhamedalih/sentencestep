import type { MessageBox, MessageKind } from "@/lib/admin/sent-messages";
import { STOP_REASON_PATH } from "@/lib/billing/binance/stop-reason-link";
import {
  abandonedCheckoutEmail,
  dayOneNudgeEmail,
  reminderEmail,
  sessionReminderEmail,
  waitingOrderEmail,
} from "@/lib/email/nudges/copy";
import { checkoutGiftEmail } from "@/lib/email/nudges/gift-copy";
import { paymentNotReceivedEmail } from "@/lib/email/nudges/not-received-copy";
import type { EmailContent } from "@/lib/email/templates/layout";
import { milestoneEmail } from "@/lib/email/templates/milestone";
import { premiumExpiryEmail } from "@/lib/email/templates/premium-expiry";
import { premiumPurchasedEmail } from "@/lib/email/templates/premium-purchased";
import { SERIES_ANNOUNCEMENT } from "@/lib/push/announcement";
import { comebackText, type ComebackStage } from "@/lib/push/comeback";
import { DEFAULT_MINUTES, personalPush, personalReminderEmail } from "@/lib/return-loop/message";
import { getSiteUrl } from "@/lib/site-url";

export interface MessageText {
  /** When this one goes, or which one it is. */
  name: string;
  title: string;
  body: string;
}

const STAGES: readonly [ComebackStage, string][] = [
  ["days3", "إشعار بعد 3 أيام"],
  ["week1", "إشعار بعد أسبوع"],
  ["week2", "إشعار بعد أسبوعين"],
  ["week3", "إشعار بعد 3 أسابيع"],
  ["last", "إشعار بعد شهر، وهو الأخير"],
];

/** The Arabic part of an email, without the English that repeats it or the coded text behind the WhatsApp link. */
const mail = (name: string, content: EmailContent): MessageText => ({
  name,
  title: content.subject,
  body: content.text
    .split("\n\n---\n\n")[0]!
    .replace(/(https:\/\/wa\.me\/\d+)\?\S+/g, "$1")
    .trim(),
});

/**
 * What an Arabic learner receives today, built by the same functions that send it (so a changed text is
 * never shown in its old words). The ledger does not keep the text of a message already sent.
 */
export function messageTexts(box: MessageBox, kind: MessageKind): MessageText[] {
  const base = { origin: getSiteUrl(), displayName: null, language: "ar" } as const;
  const reminder = { title: null, word: null, minutes: DEFAULT_MINUTES };

  if (kind.source.from === "payments") {
    const { method } = kind.source;
    if (kind.source.kind === "paid") {
      return [
        mail(
          "إيميل",
          premiumPurchasedEmail({
            origin: base.origin,
            days: 100,
            premiumUntil: null,
            priceUsdCents: 400,
            reference: "SS-0000",
            language: base.language,
          }),
        ),
      ];
    }
    if (kind.source.kind === "claimed") {
      if (method === "card") return [];
      return [
        mail(
          "إيميل بعد نصف ساعة",
          paymentNotReceivedEmail({
            ...base,
            method,
            amount: method === "vodafone" ? 216 : 4,
            reference: "SS-0000",
            gift: true,
          }),
        ),
      ];
    }
    return [
      mail("رسالة الهدية، بعد 10 دقائق، مرة واحدة لكل شخص", checkoutGiftEmail(base)),
      mail(
        "تذكير بإكمال الدفع، لمن أخذ رسالة الهدية من قبل",
        method === "card"
          ? abandonedCheckoutEmail({ ...base, plan: "3m", priceCents: 400, offer: null })
          : waitingOrderEmail({
              ...base,
              order: { method, plan: "3m", amount: method === "vodafone" ? "216" : "4" },
            }),
      ),
      ...(method === "binance"
        ? [
            mail(
              "التذكير نفسه مع سؤال «ما الذي أوقفك؟»، لمن تصله صلاحية binanceClarity",
              waitingOrderEmail({
                ...base,
                order: {
                  method,
                  plan: "3m",
                  amount: "4",
                  stopLink: (reason) => `${base.origin}${STOP_REASON_PATH}?r=${reason}`,
                },
              }),
            ),
          ]
        : []),
    ];
  }

  switch (`${box.id}/${kind.id}`) {
    case "lessons/away":
      return [
        mail("إيميل", reminderEmail({ ...base, showOffer: false })),
        ...STAGES.map(([stage, name]) => ({ name, ...comebackText(stage, "ar") })),
      ];
    case "lessons/first-day":
      return [mail("إيميل", dayOneNudgeEmail(base))];
    case "lessons/asked":
      return [
        mail("إيميل", personalReminderEmail({ ...base, reminder, path: "/learn" })),
        { name: "إشعار", ...personalPush("ar", reminder) },
        mail("إيميل بلا درس محدد", sessionReminderEmail(base)),
      ];
    case "lessons/praise":
      return [
        mail("إيميل", milestoneEmail({ ...base, event: { type: "STREAK_MILESTONE", streak: 7 } })),
      ];
    case "ending/week":
    case "ending/days3": {
      const daysLeft = kind.id === "week" ? 7 : 3;
      return [
        mail("إيميل", premiumExpiryEmail({ ...base, endsOn: "1 يناير 2027", daysLeft, streak: 0 })),
      ];
    }
    case "other/announcement":
      return [{ name: "إشعار", ...SERIES_ANNOUNCEMENT.ar }];
    default:
      return [];
  }
}
