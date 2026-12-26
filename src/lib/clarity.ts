/**
 * What the site tells Microsoft Clarity (the session recordings) beyond the page views its own script
 * collects: which account a recording belongs to, and the moments worth looking for. Browser only; a
 * blocked or missing Clarity script makes every call here a no-op. Nothing personal is ever sent: no
 * name, no email, nothing typed.
 */
type ClarityFunction = (method: string, ...args: string[]) => unknown;

/** The moments a recording can be found by in Clarity (Filters, Smart events). */
export type ClarityMoment =
  /** Typed in a lesson or a story and went away before its end. */
  | "lesson_left"
  /** Saw the plans for a few seconds and went away without pressing Pay. */
  | "plans_no_pay"
  /** Pressed Pay. */
  | "pay_started"
  /** The checkout answered with an error instead of a payment page. */
  | "pay_error"
  /** Pressed Pay and came back to the site without a finished payment. */
  | "pay_left"
  /** The payment was confirmed on screen. */
  | "pay_done"
  /** Rated 1 or 2 out of 5. */
  | "rating_low";

const PAYING_KEY = "looma:clarity-paying";
const LOW_RATING = 2;

export function sendToClarity(method: "set" | "event" | "identify", ...args: string[]): void {
  if (typeof window === "undefined") return;
  const clarity = (window as unknown as { clarity?: ClarityFunction }).clarity;
  if (typeof clarity !== "function") return;
  try {
    clarity(method, ...args);
  } catch {
    // A recording tool must never break the page it records.
  }
}

export function clarityMoment(moment: ClarityMoment): void {
  sendToClarity("event", moment);
}

/** A rating was sent: only a low one is worth finding again. */
export function clarityRating(rating: number): void {
  if (rating >= 1 && rating <= LOW_RATING) clarityMoment("rating_low");
}

/** Pay was pressed: remembered for this tab, so coming back without a finished payment can be told. */
export function clarityPayStarted(): void {
  clarityMoment("pay_started");
  try {
    sessionStorage.setItem(PAYING_KEY, "1");
  } catch {
    // Storage blocked: pay_left is simply not reported.
  }
}

/** Forgets the payment under way; true when there was one. */
function endPaying(): boolean {
  try {
    if (sessionStorage.getItem(PAYING_KEY) === null) return false;
    sessionStorage.removeItem(PAYING_KEY);
    return true;
  } catch {
    return false;
  }
}

export function clarityPayError(): void {
  if (endPaying()) clarityMoment("pay_error");
}

/** The paid screen, which re-renders and can be reloaded: only the payment made in this tab counts. */
export function clarityPayDone(): void {
  if (endPaying()) clarityMoment("pay_done");
}

/** The visitor is on `pathname`: any page but a payment's own one means the payment was left. */
export function clarityPageOpened(pathname: string): void {
  if (pathname === "/billing" || pathname.startsWith("/billing/")) return;
  if (endPaying()) clarityMoment("pay_left");
}
