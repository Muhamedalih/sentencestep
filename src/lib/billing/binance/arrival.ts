import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";
import type { PushPayload } from "@/lib/push/send";

import type { IncomingTransfer } from "./records";

/** One transfer seen for the first time, and what became of it on that visit. */
export interface TransferArrival {
  transfer: IncomingTransfer;
  /** activated: Premium is on. waiting: not settled on this visit. unmatched: linked to no order. */
  state: "activated" | "waiting" | "unmatched";
  orderCode: string | null;
  referenceId: string | null;
  /** Why it was not linked by itself (English, the admin page's own wording). */
  reason: string | null;
}

const ADMIN_PATH = "/admin/binance-pay";

const STATE_TEXT: Record<TransferArrival["state"], string> = {
  activated: "تفعّل الاشتراك تلقائياً ✅",
  waiting: "وصل المال، والتفعيل لم يكتمل بعد ⏳",
  unmatched: "لم يرتبط بأي طلب، يحتاج مراجعتك ⚠️",
};

/** "6.00000000" → "6", "18.30000000" → "18.3". */
export function plainAmount(amount: string): string {
  return amount.includes(".") ? amount.replace(/\.?0+$/, "") : amount;
}

const money = ({ transfer }: TransferArrival) =>
  `${plainAmount(transfer.amount)} ${transfer.currency}`;

const sender = ({ transfer }: TransferArrival) =>
  transfer.payerName ?? transfer.payerBinanceId ?? "مرسل بلا اسم";

function baghdadTime(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Baghdad",
  }).format(new Date(iso));
}

/** What the admins are told, by email and on their devices, when Binance Pay transfers arrive. */
export function transferArrivalAlert(
  origin: string,
  arrivals: readonly TransferArrival[],
  /** The learner's account email, by order reference. */
  learners: ReadonlyMap<string, string> = new Map(),
): { email: EmailContent; push: PushPayload } {
  const first = arrivals[0]!;
  const title =
    arrivals.length === 1
      ? `وصلك ${money(first)} على باينانس`
      : `وصلتك ${arrivals.length} تحويلات على باينانس`;
  const summary =
    arrivals.length === 1
      ? `من ${sender(first)}: ${STATE_TEXT[first.state]}`
      : arrivals.map((arrival) => `${money(arrival)} من ${sender(arrival)}`).join("، ");

  const blocks = arrivals.map((arrival) => {
    const { transfer } = arrival;
    const learner = arrival.referenceId ? learners.get(arrival.referenceId) : undefined;
    const rows: [string, string | null | undefined][] = [
      ["المبلغ", money(arrival)],
      ["المرسل", sender(arrival)],
      ["معرّف باينانس", transfer.payerBinanceId],
      ["وقت التحويل (بغداد)", baghdadTime(transfer.transactedAt)],
      ["الملاحظة", transfer.note ?? "فارغة"],
      ["رمز الطلب", arrival.orderCode],
      ["حساب المشترك", learner],
      ["الحالة", STATE_TEXT[arrival.state]],
      ["السبب", arrival.reason],
      ["رقم العملية", transfer.transactionId],
    ];
    return rows.filter((row): row is [string, string] => Boolean(row[1]));
  });

  const bodyHtml = blocks
    .map(
      (rows) =>
        `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:0 0 20px 0;">${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:4px 0 4px 12px;color:#8a8aa3;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:4px 0;word-break:break-word;"><bdi>${escapeHtml(value)}</bdi></td></tr>`,
          )
          .join("")}</table>`,
    )
    .join("");

  const url = `${origin}${ADMIN_PATH}`;
  return {
    email: {
      subject: arrivals.length === 1 ? `${title}، من ${sender(first)}` : title,
      html: renderEmailLayout({
        previewText: summary,
        heading: title,
        bodyHtml,
        ctaLabel: "افتح صفحة باينانس",
        ctaUrl: url,
        footerNote: "تصلك هذه الرسالة لأنك مدير SentenceStep.",
        lang: "ar",
      }),
      text: `${title}\n\n${blocks
        .map((rows) => rows.map(([label, value]) => `${label}: ${value}`).join("\n"))
        .join("\n\n")}\n\n${url}`,
    },
    push: { title, body: summary, url: ADMIN_PATH },
  };
}
