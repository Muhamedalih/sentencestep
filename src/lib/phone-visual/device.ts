/**
 * Whether a request's browser is a phone's, from its User-Agent: only a first guess, so the server draws
 * one of a page's two halves instead of both; the window's real width decides right after (ScreenHalf).
 */
export function looksLikePhone(userAgent: string | null | undefined): boolean {
  return /iPhone|iPod|Android.*Mobile|Mobile.*Firefox|Windows Phone/i.test(userAgent ?? "");
}
