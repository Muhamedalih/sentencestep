export interface EmailContent {
  subject: string;
  html: string;
  text: string;
  /** Extra headers to send with the message (see SendEmailInput.headers). */
  headers?: Record<string, string>;
}

export interface EmailLayoutInput {
  previewText: string;
  heading: string;
  /** Pre-escaped/trusted HTML fragment — callers build this from escapeHtml()'d dynamic values. */
  bodyHtml: string;
  /** Both or neither — a plain message (e.g. a support reply) has no call to action. */
  ctaLabel?: string;
  ctaUrl?: string;
  /** Pre-escaped/trusted HTML fragment under the button, in the same box (e.g. the answers of a question). */
  afterCtaHtml?: string;
  /** The app-side preferences page — see src/app/learn/settings/page.tsx and the Milestone 9 report for what a provider-side unsubscribe link would add later. Omit for staff notices (e.g. an admin's new-reply alert), which have no preference to manage. */
  unsubscribeUrl?: string;
  /** Replaces the default footer sentence, for an account notice that has no preference to manage (e.g. that Premium is ending). Plain text; escaped here. */
  footerNote?: string;
  /** The message's language: sets <html lang> and, for Arabic, the reading direction. Defaults to English. */
  lang?: "en" | "ar" | "es" | "tr";
  /** The footer sentence and the label of the preferences link in the message's language (used with unsubscribeUrl; the default is English). */
  preferences?: { text: string; linkLabel: string };
}

/** The footer of a Spanish email (the same words as the nudges, see nudges/copy.ts). */
export const SPANISH_PREFERENCES = {
  text: "Recibes este mensaje porque tienes una cuenta de SentenceStep.",
  linkLabel: "Gestionar preferencias de correo",
} as const;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const BRAND_PURPLE = "#5b45e0";
const INK = "#1a1a2e";
const MUTED_INK = "#42425a";
const FAINT_INK = "#8a8aa3";
const BORDER = "#e5e5ef";
const PAGE_BG = "#f4f4f8";

/**
 * The one HTML shell every template renders through — plain inline-styled
 * markup (no build step, no email-templating dependency) so it survives
 * being stripped down by real email clients. Keep this the only place
 * layout markup lives; templates should only ever change bodyHtml/copy.
 */
export function renderEmailLayout({
  previewText,
  heading,
  bodyHtml,
  ctaLabel,
  ctaUrl,
  afterCtaHtml = "",
  unsubscribeUrl,
  footerNote,
  lang = "en",
  preferences,
}: EmailLayoutInput): string {
  const footerHtml = footerNote
    ? escapeHtml(footerNote)
    : unsubscribeUrl
      ? `${escapeHtml(preferences?.text ?? "You're receiving this because of your SentenceStep account.")}
            <a href="${escapeHtml(unsubscribeUrl)}" style="color:${FAINT_INK};">${escapeHtml(preferences?.linkLabel ?? "Manage email preferences")}</a>.`
      : "You're receiving this because you're a SentenceStep admin.";

  const ctaRow =
    ctaLabel && ctaUrl
      ? `
                <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;background-color:${BRAND_PURPLE};color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 24px;border-radius:10px;">${escapeHtml(ctaLabel)}</a>`
      : "";

  return `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(heading)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${PAGE_BG};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <span style="display:none;font-size:1px;color:${PAGE_BG};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(previewText)}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" style="max-width:480px;background-color:#ffffff;border-radius:16px;border:1px solid ${BORDER};">
            <tr>
              <td style="padding:32px 32px 8px 32px;">
                <span style="display:inline-block;width:28px;height:28px;background-color:${BRAND_PURPLE};color:#ffffff;border-radius:8px;text-align:center;line-height:28px;font-weight:700;font-size:15px;">S</span>
                <span style="font-size:18px;font-weight:600;color:${INK};margin-inline-start:8px;">SentenceStep</span>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 8px 32px;">
                <h1 dir="auto" style="font-size:22px;line-height:1.3;margin:0 0 12px 0;color:${INK};">${escapeHtml(heading)}</h1>
                <div style="font-size:15px;line-height:1.6;color:${MUTED_INK};">${bodyHtml}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:${ctaRow ? "24px 32px 32px 32px" : "8px 32px 24px 32px"};">${ctaRow}${afterCtaHtml}
              </td>
            </tr>
          </table>
          <p style="max-width:480px;color:${FAINT_INK};font-size:12px;line-height:1.6;margin-top:16px;padding:0 8px;">
            ${footerHtml}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
