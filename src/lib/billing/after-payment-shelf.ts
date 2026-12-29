import type { ShelfKey } from "@/lib/billing/after-payment-strings";
import type { TargetLanguage } from "@/lib/learn-language";
import type { LibraryTotals } from "@/lib/stats/library-counts";

/** One step of the page after paying. `count` null = it could not be counted: a tick stands in its place. */
export interface ShelfStep {
  key: ShelfKey;
  count: number | null;
}

/**
 * What a plan opens, lowest step first. German has no series, and its library is not counted, so it
 * is three steps without numbers. A kind that counts as nothing is shown without a number too.
 */
export function premiumShelf({
  language,
  totals,
  roadWords,
}: {
  language: TargetLanguage;
  totals: LibraryTotals | null;
  /** The words on the learner's words road; null where the road is closed. */
  roadWords: number | null;
}): ShelfStep[] {
  if (language === "de")
    return (["texts", "stories", "words"] as const).map((key) => ({ key, count: null }));
  const step = (key: ShelfKey, count: number | null | undefined): ShelfStep => ({
    key,
    count: count ? count : null,
  });
  return [
    step("texts", totals && totals.texts.all - totals.episodes),
    step("episodes", totals?.episodes),
    step("stories", totals?.stories),
    step("words", roadWords),
  ];
}
