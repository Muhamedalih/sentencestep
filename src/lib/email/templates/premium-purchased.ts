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
  /** Spanish has its own text; every other language reads the English. */
  language?: string | null;
}

const ENGLISH = {
  active: (until: string | null) =>
    until
      ? `Thank you for supporting SentenceStep. Your Premium access is active until ${until}.`
      : "Thank you for supporting SentenceStep. Your Premium access is active.",
  plan: "Plan",
  planValue: (days: number) => `${days} days of Premium`,
  price: "Price",
  reference: "Reference",
  terms:
    "Days you buy while Premium is active are added after the days you have left, and nothing renews on its own.",
  subject: "Your SentenceStep Premium is active",
  heading: "Premium is active",
  cta: "Start learning",
  footer:
    "This confirms your purchase on SentenceStep. If anything looks wrong, reply to this email or write to support@sentencestep.com and quote the reference.",
};

const SPANISH: typeof ENGLISH = {
  active: (until) =>
    until
      ? `Gracias por apoyar a SentenceStep. Tu acceso Premium está activo hasta el ${until}.`
      : "Gracias por apoyar a SentenceStep. Tu acceso Premium está activo.",
  plan: "Plan",
  planValue: (days) => `${days} días de Premium`,
  price: "Precio",
  reference: "Referencia",
  terms:
    "Los días que compres mientras Premium está activo se suman a los que te quedan, y nada se renueva solo.",
  subject: "Tu Premium de SentenceStep está activo",
  heading: "Premium está activo",
  cta: "Empezar a aprender",
  footer:
    "Este mensaje confirma tu compra en SentenceStep. Si algo no cuadra, responde a este correo o escribe a support@sentencestep.com e indica la referencia.",
};

function formatDate(iso: string, language: "en" | "es"): string | null {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return null;
  return new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(time);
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
  const lang = language === "es" ? "es" : "en";
  const copy = lang === "es" ? SPANISH : ENGLISH;
  const until = premiumUntil ? formatDate(premiumUntil, lang) : null;
  const price = formatUsd(priceUsdCents);
  const intro = copy.active(until);
  const startUrl = `${origin}/learn`;

  const rows: [string, string][] = [
    [copy.plan, copy.planValue(days)],
    [copy.price, price],
    [copy.reference, reference],
  ];

  const bodyHtml = `
    <p style="margin:0 0 16px 0;">${escapeHtml(intro)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px 0;border:1px solid #e5e5ef;border-radius:8px;">
      ${rows
        .map(
          ([label, value]) => `<tr>
        <td style="padding:8px 12px;color:#8a8aa3;font-size:13px;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;font-size:13px;color:#1a1a2e;" align="right">${escapeHtml(value)}</td>
      </tr>`,
        )
        .join("")}
    </table>
    <p style="margin:0;">${escapeHtml(copy.terms)}</p>
  `;

  return {
    subject: copy.subject,
    html: renderEmailLayout({
      lang,
      previewText: intro,
      heading: copy.heading,
      bodyHtml,
      ctaLabel: copy.cta,
      ctaUrl: startUrl,
      footerNote: copy.footer,
    }),
    text: `${intro}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${copy.terms}\n\n${copy.cta}: ${startUrl}\n\n${copy.footer}`,
  };
}
