import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import type { StopReason } from "./stop-reasons";

/**
 * The links of the "what stopped you?" answers in the reminder email. They carry the order's reference
 * and a signature only this server can make (the same way as the unsubscribe link, with a key of its
 * own), so an answer works for someone who is signed out and nobody can answer for another order.
 */
export const STOP_REASON_PATH = "/payment-question";

const REFERENCE = /^[A-Za-z0-9_-]{1,80}$/;

function sign(reference: string, secret: string): string {
  const key = createHash("sha256").update(`stop-reason-v1:${secret}`).digest();
  return createHmac("sha256", key).update(reference).digest("base64url");
}

export function verifyStopToken(
  reference: unknown,
  token: unknown,
  secret: string | undefined,
): reference is string {
  if (!secret || typeof reference !== "string" || typeof token !== "string") return false;
  if (!REFERENCE.test(reference)) return false;
  const expected = Buffer.from(sign(reference, secret));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** One link per answer; null when the server has no secret to sign with (the email then keeps its old line). */
export function stopReasonLinks(
  origin: string,
  reference: string,
  language: string,
  secret: string | undefined,
): ((reason: StopReason) => string) | null {
  if (!secret || !REFERENCE.test(reference)) return null;
  const token = sign(reference, secret);
  return (reason) =>
    `${origin}${STOP_REASON_PATH}?o=${encodeURIComponent(reference)}&r=${reason}&l=${language}&t=${token}`;
}
