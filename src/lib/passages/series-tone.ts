import { PASSAGE_SERIES } from "@/lib/passages/series";

/**
 * A series' own colour in the new look (permission seriesLook, and the sealed envelope): one of five clear
 * tones picked by hand, the one nearest to its cover. It is only for the small touches (the progress line,
 * the letter being typed, a word's meaning, the next episode's dot); the main button is the site's own
 * cream in every series. Dark text sits on all five. Approved mock-up: reports/series-look-2026-12-26.html.
 */
const TONES = {
  red: "#f2686f",
  coral: "#f58466",
  violet: "#ab90f8",
  blue: "#6ea6f6",
  teal: "#41c2ad",
} as const;

export const SERIES_TONE: Readonly<Record<string, string>> = {
  "red-book": TONES.red,
  "the-seventh-lock": TONES.red,
  "the-ghostwriter": TONES.red,
  "who-killed-the-cake": TONES.red,
  "dads-truck": TONES.coral,
  "the-house-on-palm-street": TONES.coral,
  "restaurant-twelve": TONES.coral,
  "a-car-called-betty": TONES.violet,
  "line-three": TONES.violet,
  "no-signal": TONES.violet,
  "notes-to-myself": TONES.violet,
  "employee-of-the-year": TONES.blue,
  "seven-days-of-snow": TONES.blue,
  "six-penguins": TONES.blue,
  "same-class": TONES.blue,
  "monday-again": TONES.blue,
  "box-212": TONES.blue,
  "painted-house": TONES.teal,
  "the-other-me": TONES.teal,
  "one-goal-season": TONES.teal,
  "second-opinion": TONES.teal,
  "grandson-for-rent": TONES.teal,
  "nobody-is-filming": TONES.teal,
  "the-man-from-velmora": TONES.teal,
  "the-parrot-knows": TONES.teal,
  "the-good-thief": TONES.violet,
  "the-sorry-office": TONES.coral,
  "seven-seconds": TONES.blue,
};

/** The tone of the series this episode belongs to; the calm blue outside a series. */
export function episodeTone(passageId: string): string {
  const series = PASSAGE_SERIES.find((one) =>
    one.episodes.some((episode) => episode.passageId === passageId),
  );
  return (series && SERIES_TONE[series.id]) || TONES.blue;
}
