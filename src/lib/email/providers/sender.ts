import type { EmailProvider, SendEmailInput, SendEmailResult } from "@/lib/email/provider";
import { parseAddress } from "@/lib/email/providers/brevo";

const SENDER_API_URL = "https://api.sender.net/v2/message/send";

interface SenderSuccessBody {
  success?: boolean;
  message?: string;
  emailId?: string;
}

/**
 * Sender (sender.net) adapter for the EmailProvider boundary (see provider.ts): its free plan sends
 * 15,000 emails a month with no daily limit, so it is the hybrid route's third free provider and
 * carries the reminders (see routed.ts). Talks to Sender's REST API directly with fetch, like the
 * other adapters. Registered from provider-registry.ts when SENDER_API_KEY is set; the `from` domain
 * must be verified in Sender.
 *
 * Two differences from the others: the API wants a name beside every `from` address, and it has no
 * reply-to field, so the reply address travels as an ordinary Reply-To header.
 *
 * Throws on any non-2xx response, on `success: false` and on a network failure, never returning a
 * made-up "sent" result.
 */
export function createSenderProvider(
  apiKey: string,
  from: string,
  replyTo?: string,
): EmailProvider {
  const address = parseAddress(from);
  const sender = { email: address.email, name: address.name ?? address.email };
  return {
    name: "sender",
    async sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
      const effectiveReplyTo = input.replyTo === undefined ? replyTo : (input.replyTo ?? undefined);
      const headers = {
        ...input.headers,
        ...(effectiveReplyTo ? { "Reply-To": effectiveReplyTo } : {}),
      };

      const response = await fetch(SENDER_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: { email: input.to },
          subject: input.subject,
          html: input.html,
          text: input.text,
          ...(Object.keys(headers).length > 0 ? { headers } : {}),
        }),
      });

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        throw new Error(`Sender API error (${response.status}): ${body.slice(0, 500)}`);
      }

      const data = (await response.json()) as SenderSuccessBody;
      if (data.success !== true || !data.emailId) {
        throw new Error(
          `Sender API did not accept the message: ${(data.message ?? "no message id").slice(0, 500)}`,
        );
      }

      return { status: "sent", providerMessageId: data.emailId };
    },
  };
}
