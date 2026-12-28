/**
 * How things arrive on the quiet stage (permission wordActs). The word comes once, whole, and never moves
 * again; only its picture does. The values are the approved mock-up's own (reports/words-calm-2026-12-28).
 */

/** From the word's arrival, or from the moment it starts to glide aside, to its picture. */
export const PICTURE_AFTER_RISE = 420;
export const PICTURE_AFTER_GLIDE = 520;

/** The word comes up from behind the line in one piece; the tails under the line show last. */
export function riseFromLine(word: HTMLElement): void {
  word.animate(
    [
      { transform: "translateY(.62em)", clipPath: "inset(-.3em -.4em .76em -.4em)" },
      { transform: "none", clipPath: "inset(-.3em -.4em .14em -.4em)", offset: 0.84 },
      { transform: "none", clipPath: "inset(-.3em -.4em -.3em -.4em)" },
    ],
    { duration: 1050, easing: "cubic-bezier(.22,.8,.26,1)", fill: "backwards" },
  );
}

/** Something appears where it stands. */
export function appear(node: Element, ms = 260): void {
  node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out" });
}

/** The word goes, whole, from where it stood to where it stands now. */
export function glideFrom(node: HTMLElement, from: DOMRect): void {
  const to = node.getBoundingClientRect();
  if (from.width === 0 || to.width === 0) return;
  node.animate(
    [
      {
        transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})`,
      },
      { transform: "none" },
    ],
    { duration: 850, easing: "cubic-bezier(.6,0,.2,1)" },
  );
}

/** A meaning crosses over, whole, to its word's row. */
export function crossTo(node: HTMLElement, from: DOMRect): Animation {
  const to = node.getBoundingClientRect();
  return node.animate(
    [
      { transform: `translate(${from.left - to.left}px,${from.top - to.top}px)` },
      { transform: "none" },
    ],
    { duration: 560, easing: "cubic-bezier(.5,.05,.2,1)" },
  );
}

/** The meaning that stood there fades where it was and is back in the row that became free. */
export function stepAside(node: HTMLElement, from: DOMRect): Animation {
  const was = `translateY(${from.top - node.getBoundingClientRect().top}px)`;
  return node.animate(
    [
      { transform: was, opacity: 1 },
      { transform: was, opacity: 0, offset: 0.4 },
      { transform: "none", opacity: 0, offset: 0.41 },
      { transform: "none", opacity: 1 },
    ],
    { duration: 560, easing: "ease-out" },
  );
}

/** A word without a picture answers with its colour alone: it warms up once and cools down. */
export function warmUp(word: HTMLElement): void {
  word.animate(
    [
      { color: "var(--wi)" },
      { color: "var(--tone)", offset: 0.3 },
      { color: "var(--tone)", offset: 0.7 },
      { color: "var(--wi)" },
    ],
    { duration: 1800, easing: "ease-in-out" },
  );
}
