/**
 * The one lock on the page's scrolling, shared by every sheet, pop-up and full-screen page.
 *
 * Each of them used to remember the body's own `overflow` and put it back when it closed. That works for
 * one at a time, and for two that close in the opposite order they opened. A word set's sheet that opened
 * the upgrade pop-up and closed first broke it: the pop-up had remembered the sheet's "hidden", put it
 * back last, and the page stayed frozen with nothing open. So the holders are counted: the first one
 * remembers the page as it was, and only the last one to leave puts it back, whatever the order.
 */
let holders = 0;
let before = "";

/** Stops the page behind from scrolling until the returned function is called (more than once is harmless). */
export function lockBodyScroll(): () => void {
  const { style } = document.body;
  if (holders === 0) before = style.overflow;
  holders += 1;
  style.overflow = "hidden";
  let held = true;
  return () => {
    if (!held) return;
    held = false;
    holders -= 1;
    if (holders === 0) style.overflow = before;
  };
}
