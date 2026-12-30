import type { PartCheck } from "@/lib/words-final/road";
import type { FinalStrings } from "@/lib/words-final/strings";

/** What the words map says of a review stop or a stage's exam: its name, the line under it, and what it holds. */
export function checkText(
  t: FinalStrings,
  { check, state, after, asks, result, kept, of, trial }: PartCheck,
  /** What the road says of a part counted by a test. */
  skipped: string,
): { title: string; note: string; line: string } {
  if (check.kind === "exam") {
    const title = t.stageTitle(check.stage);
    const line = asks > 0 ? `${t.stageLine(asks)}. ${t.stagePause}.` : "";
    if (state === "done") {
      const note = t.stageKept(kept, of);
      return { title: t.stageEndPlace(check.stage), note, line: note };
    }
    const note = trial
      ? t.trialOpen
      : state === "ready"
        ? t.examWaits
        : state === "skip"
          ? skipped
          : t.examOpens;
    return { title, note, line: state === "ready" ? line : note };
  }
  const note =
    state === "done" && result
      ? t.score(result.right, result.of)
      : trial
        ? t.trialOpen
        : state === "ready"
          ? t.whenYouLike
          : state === "skip"
            ? skipped
            : t.opensAfter(after);
  return { title: t.stopTitle, note, line: state === "ready" ? `${t.words(asks)}.` : note };
}
