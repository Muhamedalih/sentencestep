/** Whether the learner hid the lesson's list of past sentences (permission laptopVisual), kept in this browser. */
const KEY = "ss_lesson_past_hidden";

/** Null when nothing was chosen yet, or nothing can be kept here. */
export function readPastHidden(): boolean | null {
  try {
    const kept = window.localStorage.getItem(KEY);
    return kept === null ? null : kept === "1";
  } catch {
    return null;
  }
}

export function rememberPastHidden(hidden: boolean): void {
  try {
    window.localStorage.setItem(KEY, hidden ? "1" : "0");
  } catch {
    // The choice then lasts for this lesson only.
  }
}
