import type { EmailProvider, SendEmailInput, SendEmailResult } from "@/lib/email/provider";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

interface BrevoAddress {
  email: string;
  name?: string;
}

/**
 * Splits "Name <name@host>" (or a bare "name@host") into the { email, name } object Brevo wants.
 * Brevo has no single-string address form, unlike Resend and SES.
 */
export function parseAddress(value: string): BrevoAddress {
  const named = /^\s*"?([^"<]*?)"?\s*<\s*([^\s<>]+)\s*>\s*$/.exec(value);
  if (named) {
    const name = named[1]!.trim();
    return name ? { email: named[2]!, name } : { email: named[2]! };
  }
  return { email: value.trim() };
}

interface BrevoSuccessBody {
  messageId?: string;
}

/**
 * Brevo adapter for the EmailProvider boundary (see provider.ts): its free plan sends 300 emails a
 * day, so it is the hybrid route's second free provider beside Resend (see routed.ts). Talks to
 * Brevo's REST API directly with fetch, like the Resend adapter. Registered from
 * provider-registry.ts when BREVO_API_KEY is set; the `from` domain must be authenticated in Brevo.
 *
 * Throws on any non-2xx response or network failure, never returning a made-up "sent" result.
 */
export function createBrevoProvider(apiKey: string, from: string, replyTo?: string): EmailProvider {
  const sender = parseAddress(from);
  return {
    name: "brevo",
    async sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
      const effectiveReplyTo = input.replyTo === undefined ? replyTo : (input.replyTo ?? undefined);

      const response = await fetch(BREVO_API_URL, {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          sender,
          to: [{ email: input.to }],
          subject: input.subject,
          htmlContent: input.html,
          textContent: input.text,
          ...(effectiveReplyTo ? { replyTo: parseAddress(effectiveReplyTo) } : {}),
          ...(input.headers && Object.keys(input.headers).length > 0
            ? { headers: input.headers }
            : {}),
        }),
      });

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        throw new Error(`Brevo API error (${response.status}): ${body.slice(0, 500)}`);
      }

      const data = (await response.json()) as BrevoSuccessBody;
      if (!data.messageId) {
        throw new Error("Brevo API returned a success response with no message id.");
      }

      return { status: "sent", providerMessageId: data.messageId };
    },
  };
}
