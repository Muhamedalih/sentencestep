import { createHmac, timingSafeEqual } from "node:crypto";

import { SPEED_DAYS } from "./speed-report";

/**
 * The seal of the SPEED_COOKIE: an expiry signed with a server secret, as the permissions preview does
 * (see rollouts/preview.ts), so only a browser an Admin used can be measured. Server only.
 */
function sign(expiresAt: number, secret: string): string {
  return createHmac("sha256", secret).update(`phone-speed:${expiresAt}`).digest("hex");
}

export function sealSpeed(now: number, secret: string | undefined): string | null {
  if (!secret) return null;
  const expiresAt = now + SPEED_DAYS * 86_400_000;
  return `${expiresAt}.${sign(expiresAt, secret)}`;
}

export function speedSealed(
  value: string | null | undefined,
  now: number,
  secret: string | undefined,
): boolean {
  if (!secret || !value) return false;
  const dot = value.indexOf(".");
  const expiresAt = Number(value.slice(0, Math.max(dot, 0)));
  if (dot <= 0 || !Number.isInteger(expiresAt) || expiresAt <= now) return false;
  const given = Buffer.from(value.slice(dot + 1), "hex");
  const expected = Buffer.from(sign(expiresAt, secret), "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
