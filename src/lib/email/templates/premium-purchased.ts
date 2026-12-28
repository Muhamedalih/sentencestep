import { formatUsd } from "@/lib/billing/pricing";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

export interface PremiumPurchasedEmailInput {
  origin: string;
  /** The days this purchase gave, launch-offer bonus included. */
  days: number;
  /** When Premium now ends (an ISO timestamp), or null when unknown. */
  premiumUntil: string | null;
  priceUsdCents: number;
  /** Our reference for the order, the one to quote to support. */
  reference: string;
  /** Arabic and Spanish have their own text; every other language reads the English. */
  language?: string | null;
}

type ReceiptLanguage = "en" | "es" | "ar";

interface ReceiptCopy {
  active: (until: string | null) => string;
  plan: string;
  planValue: (days: number) => string;
  price: string;
  priceValue: (usdCents: number) => string;
  reference: string;
  terms: string;
  /** What to do if something looks wrong, when it is said in the message itself and not in the footer. */
  help?: string;
  subject: string;
  heading: string;
  cta: string;
  footer: string;
}

const ENGLISH: ReceiptCopy = {
  active: (until: string | null) =>
    until
      ? `Thank you for supporting SentenceStep. Your Premium access is active until ${until}.`
      : "Thank you for supporting SentenceStep. Your Premium access is active.",
  plan: "Plan",
  planValue: (days: number) => `${days} days of Premium`,
  price: "Price",
  priceValue: formatUsd,
  reference: "Reference",
  terms:
    "Days you buy while Premium is active are added after the days you have left, and nothing renews on its own.",
  subject: "Your SentenceStep Premium is active",
  heading: "Premium is active",
  cta: "Start learning",
  footer:
    "This confirms your purchase on SentenceStep. If anything looks wrong, reply to this email or write to support@sentencestep.com and quote the reference.",
};

const SPANISH: ReceiptCopy = {
  active: (until) =>
    until
      ? `Gracias por apoyar a SentenceStep. Tu acceso Premium está activo hasta el ${until}.`
      : "Gracias por apoyar a SentenceStep. Tu acceso Premium está activo.",
  plan: "Plan",
  planValue: (days) => `${days} días de Premium`,
  price: "Precio",
  priceValue: formatUsd,
  reference: "Referencia",
  terms:
    "Los días que compres mientras Premium está activo se suman a los que te quedan, y nada se renueva solo.",
  subject: "Tu Premium de SentenceStep está activo",
  heading: "Premium está activo",
  cta: "Empezar a aprender",
  footer:
    "Este mensaje confirma tu compra en SentenceStep. Si algo no cuadra, responde a este correo o escribe a support@sentencestep.com e indica la referencia.",
};

const ARABIC_PLURAL = new Intl.PluralRules("ar");

/** An Arabic noun takes its shape from the number: "يومان", "7 أيام", "90 يوماً", "100 يوم", "105 أيام". */
function arabicCount(
  n: number,
  noun: { one: string; two: string; few: string; many: string; other: string },
): string {
  const shape = ARABIC_PLURAL.select(n);
  if (shape === "one") return noun.one;
  if (shape === "two") return noun.two;
  const digits = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return `${digits} ${shape === "few" ? noun.few : shape === "many" ? noun.many : noun.other}`;
}

const ARABIC: ReceiptCopy = {
  active: (until) =>
    until
      ? `شكراً لدعمك SentenceStep. اشتراكك في Premium مفعّل حتى ${until}.`
      : "شكراً لدعمك SentenceStep. اشتراكك في Premium مفعّل.",
  plan: "الباقة",
  planValue: (days) =>
    `${arabicCount(days, { one: "يوم واحد", two: "يومان", few: "أيام", many: "يوماً", other: "يوم" })} من Premium`,
  price: "السعر",
  // In words, like the other Arabic emails: a "$" next to digits is reordered ("4$") inside right-to-left text.
  priceValue: (usdCents) =>
    arabicCount(usdCents / 100, {
      one: "دولار واحد",
      two: "دولاران",
      few: "دولارات",
      many: "دولاراً",
      other: "دولار",
    }),
  reference: "رقم الطلب",
  terms:
    "إذا اشتريت أياماً أخرى واشتراكك ما زال مفعّلاً، تُضاف بعد الأيام المتبقية لك، ولا شيء يتجدد تلقائياً.",
  help: "إذا وجدت أي خطأ، فردّ على هذه الرسالة أو اكتب إلى support@sentencestep.com واذكر رقم الطلب.",
  subject: "تم تفعيل اشتراكك في SentenceStep",
  heading: "اشتراكك في Premium مفعّل",
  cta: "ابدأ التعلم",
  // No Latin word here: the footer sits outside the right-to-left block of the message (see bodyHtml below).
  footer: "وصلتك هذه الرسالة تأكيداً لعملية الشراء",
};

const COPY: Record<ReceiptLanguage, ReceiptCopy> = { en: ENGLISH, es: SPANISH, ar: ARABIC };

/** Arabic keeps Latin digits, like every other number on the site. */
const DATE_TAG: Record<ReceiptLanguage, string> = { en: "en", es: "es", ar: "ar-u-nu-latn" };

function formatDate(iso: string, language: ReceiptLanguage): string | null {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return null;
  const date = new Intl.DateTimeFormat(DATE_TAG[language], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(time);
  // The Arabic date stays on one line: "28" at the end of a line and "مارس 2027" on the next reads badly.
  return language === "ar" ? date.replace(/ /g, "\u00a0") : date;
}

/**
 * The receipt sent once, the moment a payment is confirmed and Premium is
 * granted. It is an account notice about the learner's own purchase, so it is
 * not gated by email preferences. The price is in dollars, the way the learner
 * saw it; the reference is what to quote if anything needs sorting out.
 */
export function premiumPurchasedEmail({
  origin,
  days,
  premiumUntil,
  priceUsdCents,
  reference,
  language,
}: PremiumPurchasedEmailInput): EmailContent {
  const lang: ReceiptLanguage = language === "ar" || language === "es" ? language : "en";
  const rtl = lang === "ar";
  const copy = COPY[lang];
  const until = premiumUntil ? formatDate(premiumUntil, lang) : null;
  const intro = copy.active(until);
  const startUrl = `${origin}/learn`;

  const rows: [string, string][] = [
    [copy.plan, copy.planValue(days)],
    [copy.price, copy.priceValue(priceUsdCents)],
    [copy.reference, reference],
  ];

  // The order number is one long Latin word: inside Arabic it keeps its own direction and may wrap on a phone.
  const valueHtml = (value: string) =>
    rtl && value === reference
      ? `<span dir="ltr" style="word-break:break-all;">${escapeHtml(value)}</span>`
      : escapeHtml(value);

  const messageHtml = `
    <p style="margin:0 0 16px 0;">${escapeHtml(intro)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px 0;border:1px solid #e5e5ef;border-radius:8px;">
      ${rows
        .map(
          ([label, value]) => `<tr>
        <td style="padding:8px 12px;color:#8a8aa3;font-size:13px;${rtl ? "white-space:nowrap;" : ""}">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;font-size:13px;color:#1a1a2e;" align="${rtl ? "left" : "right"}">${valueHtml(value)}</td>
      </tr>`,
        )
        .join("")}
    </table>
    <p style="margin:0;">${escapeHtml(copy.terms)}</p>
  `;

  // Some mail apps drop the page's own direction, so the Arabic carries it on a block of its own, with the
  // button inside it, as the Arabic payment emails do (see nudges/gift-copy.ts).
  const bodyHtml = rtl
    ? `<div lang="ar" dir="rtl" style="text-align:right;">${messageHtml}
    ${copy.help ? `<p style="margin:12px 0 0 0;">${escapeHtml(copy.help)}</p>` : ""}
    <p style="margin:24px 0 8px 0;"><a href="${escapeHtml(startUrl)}" style="display:inline-block;background-color:#5b45e0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 24px;border-radius:10px;">${escapeHtml(copy.cta)}</a></p>
    </div>`
    : messageHtml;

  return {
    subject: copy.subject,
    html: renderEmailLayout({
      lang,
      previewText: intro,
      heading: copy.heading,
      bodyHtml,
      ...(rtl ? {} : { ctaLabel: copy.cta, ctaUrl: startUrl }),
      footerNote: copy.footer,
    }),
    text: [
      intro,
      rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      copy.terms,
      ...(copy.help ? [copy.help] : []),
      `${copy.cta}: ${startUrl}`,
      copy.footer,
    ].join("\n\n"),
  };
}
