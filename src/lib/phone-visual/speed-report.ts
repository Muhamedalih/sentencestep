/**
 * The speed report of the owner's own phone (event PHONE_SPEED). Temporary: it exists to find why the
 * Admin account is slower than an ordinary one on that phone. Read it, fix the cause, then remove it
 * (this folder's speed-*.ts, components/phone-visual/speed-probe*.tsx, api/phone-speed, the event).
 */
export const SPEED_PATH = "/api/phone-speed";
/** Marks the browser of an Admin's phone, so an ordinary account opened on that same phone is measured too. */
export const SPEED_COOKIE = "ss_phone_speed";
export const SPEED_DAYS = 3;
export const SPEED_MAX_BYTES = 48 * 1024;

export type SpeedValue =
  number | string | boolean | null | SpeedValue[] | { [key: string]: SpeedValue };
export type SpeedReport = { [key: string]: SpeedValue };

const MAX_DEPTH = 8;
const MAX_ITEMS = 60;
const MAX_TEXT = 200;

function clean(value: unknown, depth: number): SpeedValue {
  if (typeof value === "number") return Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
  if (typeof value === "string") return value.slice(0, MAX_TEXT);
  if (typeof value === "boolean") return value;
  if (typeof value !== "object" || value === null || depth >= MAX_DEPTH) return null;
  if (Array.isArray(value)) return value.slice(0, MAX_ITEMS).map((one) => clean(one, depth + 1));
  return Object.fromEntries(
    Object.entries(value)
      .slice(0, MAX_ITEMS)
      .map(([key, one]) => [key.slice(0, 40), clean(one, depth + 1)]),
  );
}

/** What the phone sent, as plain numbers and short texts, or null when it is not a report. */
export function readSpeedReport(text: string | null): SpeedReport | null {
  if (text === null) return null;
  let sent: unknown;
  try {
    sent = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof sent !== "object" || sent === null || Array.isArray(sent)) return null;
  return clean(sent, 0) as SpeedReport;
}
