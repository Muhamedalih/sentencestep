import { BETTY_EPISODES } from "@/data/passages/series-betty";
import { BOX_212_EPISODES } from "@/data/passages/series-box-212";
import { EMPLOYEE_EPISODES } from "@/data/passages/series-employee";
import { GHOST_EPISODES } from "@/data/passages/series-ghostwriter";
import { GOOD_THIEF_EPISODES } from "@/data/passages/series-good-thief";
import { GRANDSON_FOR_RENT_EPISODES } from "@/data/passages/series-grandson-for-rent";
import { KILLED_THE_CAKE_EPISODES } from "@/data/passages/series-killed-the-cake";
import { LINE_THREE_EPISODES } from "@/data/passages/series-line-three";
import { LOCK_EPISODES } from "@/data/passages/series-lock";
import { MONDAY_AGAIN_EPISODES } from "@/data/passages/series-monday-again";
import { NO_SIGNAL_EPISODES } from "@/data/passages/series-no-signal";
import { NOBODY_IS_FILMING_EPISODES } from "@/data/passages/series-nobody-is-filming";
import { NOTES_TO_MYSELF_EPISODES } from "@/data/passages/series-notes-to-myself";
import { GOAL_EPISODES } from "@/data/passages/series-one-goal";
import { OTHER_ME_EPISODES } from "@/data/passages/series-other-me";
import { PAINTED_HOUSE_EPISODES } from "@/data/passages/series-painted-house";
import { PAINTED_HOUSE_FINALE } from "@/data/passages/series-painted-house-finale";
import { PALM_STREET_EPISODES } from "@/data/passages/series-palm-street";
import { PARROT_KNOWS_EPISODES } from "@/data/passages/series-parrot-knows";
import { PENGUIN_EPISODES } from "@/data/passages/series-penguins";
import { RED_BOOK_EPISODES } from "@/data/passages/series-red-book";
import { RED_BOOK_FINALE } from "@/data/passages/series-red-book-finale";
import { RESTAURANT_TWELVE_EPISODES } from "@/data/passages/series-restaurant-twelve";
import { SAME_CLASS_EPISODES } from "@/data/passages/series-same-class";
import { SECOND_OPINION_EPISODES } from "@/data/passages/series-second-opinion";
import { SEVEN_SECONDS_EPISODES } from "@/data/passages/series-seven-seconds";
import { SNOW_EPISODES } from "@/data/passages/series-snow";
import { SORRY_OFFICE_EPISODES } from "@/data/passages/series-sorry-office";
import { TRUCK_EPISODES } from "@/data/passages/series-truck";
import { VELMORA_EPISODES } from "@/data/passages/series-velmora";
import type { EpisodeFacts } from "@/lib/today/episode";

/**
 * What Home's episode corner may say about a series episode before it is opened: its card line, how
 * many words it brings and who speaks in it (to tell that someone new comes in, never who). Read from
 * the episodes' own seeds, so it costs no database read. Server only (the seeds are large).
 */
const FACTS = new Map<string, EpisodeFacts>(
  [
    ...RED_BOOK_EPISODES,
    ...RED_BOOK_FINALE,
    ...PAINTED_HOUSE_EPISODES,
    ...PAINTED_HOUSE_FINALE,
    ...SNOW_EPISODES,
    ...LOCK_EPISODES,
    ...OTHER_ME_EPISODES,
    ...BETTY_EPISODES,
    ...TRUCK_EPISODES,
    ...GHOST_EPISODES,
    ...PENGUIN_EPISODES,
    ...GOAL_EPISODES,
    ...LINE_THREE_EPISODES,
    ...EMPLOYEE_EPISODES,
    ...SAME_CLASS_EPISODES,
    ...PALM_STREET_EPISODES,
    ...NO_SIGNAL_EPISODES,
    ...SECOND_OPINION_EPISODES,
    ...MONDAY_AGAIN_EPISODES,
    ...RESTAURANT_TWELVE_EPISODES,
    ...KILLED_THE_CAKE_EPISODES,
    ...GRANDSON_FOR_RENT_EPISODES,
    ...NOBODY_IS_FILMING_EPISODES,
    ...NOTES_TO_MYSELF_EPISODES,
    ...BOX_212_EPISODES,
    ...VELMORA_EPISODES,
    ...PARROT_KNOWS_EPISODES,
    ...GOOD_THIEF_EPISODES,
    ...SORRY_OFFICE_EPISODES,
    ...SEVEN_SECONDS_EPISODES,
  ].map((seed) => [
    seed.slug,
    {
      summary: seed.summary,
      summaryAr: seed.summaryAr,
      words: seed.words.length,
      speakers: Object.keys(seed.cast),
      title: seed.title,
      titleAr: seed.titleAr,
      scenes: seed.sections.length,
      wordList: seed.words.map((entry) => entry.word),
    },
  ]),
);

export function seriesEpisodeFacts(passageId: string): EpisodeFacts | null {
  return FACTS.get(passageId) ?? null;
}
