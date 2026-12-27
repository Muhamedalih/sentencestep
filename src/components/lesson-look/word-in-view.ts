/**
 * The phone's sentence is longer than its part of the screen: the word being typed is brought back into view.
 * With lessonLook its meaning over it comes along (it stands in the word's own top margin), and so does the room
 * under it for a wrong key; a laptop's row of tools covers the foot of the page.
 */
export function keepWordInView(box: HTMLElement | null, look = false) {
  const word = box?.querySelector("[data-current-word]");
  if (!box || !word) return;
  const frame = box.getBoundingClientRect();
  const at = word.getBoundingClientRect();
  const above = look ? 8 + (parseFloat(getComputedStyle(word).marginTop) || 0) : 8;
  const bar = look ? box.querySelector("[data-look-bar]")?.getBoundingClientRect() : undefined;
  // Dictation's help bar holds to a phone's foot: what it covers is not in view.
  const held = look ? box.querySelector("[data-look-held]")?.getBoundingClientRect() : undefined;
  const floor = Math.min(
    bar && bar.height > 0 ? bar.top : frame.bottom,
    held && held.height > 0 ? held.top + 24 : Infinity,
  );
  const over = at.bottom + (look ? 36 : 12) - floor;
  const under = frame.top + above - at.top;
  if (over > 0) box.scrollTop += over;
  else if (under > 0) box.scrollTop -= under;
}
