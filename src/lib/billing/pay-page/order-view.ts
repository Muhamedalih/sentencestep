/**
 * Small pure helpers of the new order pages (permission payPagesV2): what the order summary shows
 * and the Vodafone Cash dial code. Tested in order-view.test.ts.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** "mohammed@gmail.com" → "m•••@gmail.com": enough to recognise one's own account, not to read it. */
export function maskEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  return `${email[0]}•••${email.slice(at)}`;
}

/** 700 → "7", 350 → "3.5", 1199 → "11.99". */
export function formatUsd(cents: number): string {
  return (Math.round(cents) / 100).toFixed(2).replace(/\.?0+$/, "");
}

/**
 * The order number a Vodafone Cash learner can quote: there is no SS- code in that way to pay, so
 * the last six characters of the order's reference ("ss_…4f2a9c" → "#4F2A9C").
 */
export function shortOrderNumber(reference: string): string {
  return `#${reference.slice(-6).toUpperCase()}`;
}

/**
 * When Premium will end if this order is paid now: the same rule as fulfill_payment_order (the
 * days are added to a Premium that is still running, otherwise they start now).
 */
export function premiumEndIfPaidNow(
  currentEnd: string | null,
  days: number,
  now: Date = new Date(),
): string {
  const running = currentEnd !== null && Date.parse(currentEnd) > now.getTime();
  const base = running ? Date.parse(currentEnd as string) : now.getTime();
  return new Date(base + days * DAY_MS).toISOString();
}

/** Digits only. */
function digits(value: string): string {
  return value.replace(/\D/g, "");
}

/** An Egyptian mobile number in groups of 3-4-4 ("01012345678" → "010 1234 5678"); anything else as it came. */
export function groupEgyptNumber(value: string): string {
  const d = digits(value);
  return d.length === 11 ? `${d.slice(0, 3)} ${d.slice(3, 7)} ${d.slice(7)}` : value;
}

/** The Vodafone Cash transfer code: *9*7*wallet*amount#. */
export function vodafoneTransferCode(wallet: string, amount: number): string {
  return `*9*7*${digits(wallet)}*${Math.round(amount)}#`;
}

/** The same code as a tel: link, with # written as %23 (Android dials it; an iPhone refuses * and #). */
export function vodafoneDialHref(wallet: string, amount: number): string {
  return `tel:${vodafoneTransferCode(wallet, amount).replace(/#/g, "%23")}`;
}

/** True for an Android browser, the one place the dial link works. */
export function isAndroidUserAgent(userAgent: string | null | undefined): boolean {
  return /android/i.test(userAgent ?? "");
}

/** The order page's address for the QR code; `qr=1` brings a learner who signs in on the phone back here. */
export function orderPageQrUrl(
  origin: string,
  kind: "binance" | "egypt",
  reference: string,
): string {
  return `${origin.replace(/\/+$/, "")}/billing/${kind}/${encodeURIComponent(reference)}?qr=1`;
}

/** Where a signed-out visitor of an order page goes: back to the order after signing in when they came by the QR code. */
export function signInPathForOrder(
  kind: "binance" | "egypt",
  reference: string,
  cameByQr: boolean,
): string {
  if (!cameByQr || !/^[A-Za-z0-9_-]{1,80}$/.test(reference)) return "/login?next=/upgrade";
  return `/login?next=${encodeURIComponent(`/billing/${kind}/${reference}?qr=1`)}`;
}
