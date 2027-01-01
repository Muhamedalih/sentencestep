import { A1_PASSAGES_PART_1 } from "@/data/passages/a1-part-1";
import { A1_PASSAGES_PART_2 } from "@/data/passages/a1-part-2";
import { A1_PASSAGES_PART_3 } from "@/data/passages/a1-part-3";
import { A1_PASSAGES_PART_4 } from "@/data/passages/a1-part-4";
import { A1_PASSAGES_PART_5 } from "@/data/passages/a1-part-5";
import { A1_PASSAGES_PART_6 } from "@/data/passages/a1-part-6";
import { A2_PASSAGES_PART_1 } from "@/data/passages/a2-part-1";
import { A2_PASSAGES_PART_2 } from "@/data/passages/a2-part-2";
import { A2_PASSAGES_PART_3 } from "@/data/passages/a2-part-3";
import { A2_PASSAGES_PART_4 } from "@/data/passages/a2-part-4";
import { A2_PASSAGES_PART_5 } from "@/data/passages/a2-part-5";
import { A2_PASSAGES_PART_6 } from "@/data/passages/a2-part-6";
import { B1_PASSAGES_PART_1 } from "@/data/passages/b1-part-1";
import { B1_PASSAGES_PART_2 } from "@/data/passages/b1-part-2";
import { B1_PASSAGES_PART_3 } from "@/data/passages/b1-part-3";
import { B1_PASSAGES_PART_4 } from "@/data/passages/b1-part-4";
import { B1_PASSAGES_PART_5 } from "@/data/passages/b1-part-5";
import { B1_PASSAGES_PART_6 } from "@/data/passages/b1-part-6";
import { B1_PASSAGES_PART_7 } from "@/data/passages/b1-part-7";
import { B2_PASSAGES_PART_1 } from "@/data/passages/b2-part-1";
import { B2_PASSAGES_PART_2 } from "@/data/passages/b2-part-2";
import { B2_PASSAGES_PART_3 } from "@/data/passages/b2-part-3";
import { B2_PASSAGES_PART_4 } from "@/data/passages/b2-part-4";
import { B2_PASSAGES_PART_5 } from "@/data/passages/b2-part-5";
import { B2_PASSAGES_PART_6 } from "@/data/passages/b2-part-6";
import { PAINTED_HOUSE_FINALE } from "@/data/passages/series-painted-house-finale";
import { PAINTED_HOUSE_EPISODES } from "@/data/passages/series-painted-house";
import { BETTY_EPISODES } from "@/data/passages/series-betty";
import { GOAL_EPISODES } from "@/data/passages/series-one-goal";
import { PALM_STREET_EPISODES } from "@/data/passages/series-palm-street";
import { KILLED_THE_CAKE_EPISODES } from "@/data/passages/series-killed-the-cake";
import { GRANDSON_FOR_RENT_EPISODES } from "@/data/passages/series-grandson-for-rent";
import { GOOD_THIEF_EPISODES } from "@/data/passages/series-good-thief";
import { RED_BOOK_EPISODES } from "@/data/passages/series-red-book";
import { RED_BOOK_FINALE } from "@/data/passages/series-red-book-finale";
import { OTHER_ME_EPISODES } from "@/data/passages/series-other-me";
import { PENGUIN_EPISODES } from "@/data/passages/series-penguins";
import { SAME_CLASS_EPISODES } from "@/data/passages/series-same-class";
import { MONDAY_AGAIN_EPISODES } from "@/data/passages/series-monday-again";
import { RESTAURANT_TWELVE_EPISODES } from "@/data/passages/series-restaurant-twelve";
import { PARROT_KNOWS_EPISODES } from "@/data/passages/series-parrot-knows";
import { LOCK_EPISODES } from "@/data/passages/series-lock";
import { GHOST_EPISODES } from "@/data/passages/series-ghostwriter";
import { EMPLOYEE_EPISODES } from "@/data/passages/series-employee";
import { SECOND_OPINION_EPISODES } from "@/data/passages/series-second-opinion";
import { BOX_212_EPISODES } from "@/data/passages/series-box-212";
import { VELMORA_EPISODES } from "@/data/passages/series-velmora";
import { SEVEN_SECONDS_EPISODES } from "@/data/passages/series-seven-seconds";
import { SNOW_EPISODES } from "@/data/passages/series-snow";
import { TRUCK_EPISODES } from "@/data/passages/series-truck";
import { LINE_THREE_EPISODES } from "@/data/passages/series-line-three";
import { NO_SIGNAL_EPISODES } from "@/data/passages/series-no-signal";
import { NOBODY_IS_FILMING_EPISODES } from "@/data/passages/series-nobody-is-filming";
import { NOTES_TO_MYSELF_EPISODES } from "@/data/passages/series-notes-to-myself";
import { SORRY_OFFICE_EPISODES } from "@/data/passages/series-sorry-office";
import type { PassageSeed } from "@/data/passages/types";

/** Every authored passage, in list order. */
export const PASSAGE_SEEDS: PassageSeed[] = [
  ...A1_PASSAGES_PART_1,
  ...A1_PASSAGES_PART_2,
  ...A1_PASSAGES_PART_3,
  ...A1_PASSAGES_PART_4,
  ...A1_PASSAGES_PART_5,
  ...A1_PASSAGES_PART_6,
  ...RED_BOOK_EPISODES,
  ...RED_BOOK_FINALE,
  ...OTHER_ME_EPISODES,
  ...PENGUIN_EPISODES,
  ...SAME_CLASS_EPISODES,
  ...MONDAY_AGAIN_EPISODES,
  ...RESTAURANT_TWELVE_EPISODES,
  ...PARROT_KNOWS_EPISODES,
  ...A2_PASSAGES_PART_1,
  ...A2_PASSAGES_PART_2,
  ...A2_PASSAGES_PART_3,
  ...A2_PASSAGES_PART_4,
  ...A2_PASSAGES_PART_5,
  ...A2_PASSAGES_PART_6,
  ...PAINTED_HOUSE_EPISODES,
  ...PAINTED_HOUSE_FINALE,
  ...BETTY_EPISODES,
  ...GOAL_EPISODES,
  ...PALM_STREET_EPISODES,
  ...KILLED_THE_CAKE_EPISODES,
  ...GRANDSON_FOR_RENT_EPISODES,
  ...GOOD_THIEF_EPISODES,
  ...B1_PASSAGES_PART_1,
  ...B1_PASSAGES_PART_2,
  ...B1_PASSAGES_PART_3,
  ...B1_PASSAGES_PART_4,
  ...B1_PASSAGES_PART_5,
  ...B1_PASSAGES_PART_6,
  ...B1_PASSAGES_PART_7,
  ...SNOW_EPISODES,
  ...TRUCK_EPISODES,
  ...LINE_THREE_EPISODES,
  ...NO_SIGNAL_EPISODES,
  ...NOBODY_IS_FILMING_EPISODES,
  ...NOTES_TO_MYSELF_EPISODES,
  ...SORRY_OFFICE_EPISODES,
  ...LOCK_EPISODES,
  ...GHOST_EPISODES,
  ...EMPLOYEE_EPISODES,
  ...SECOND_OPINION_EPISODES,
  ...BOX_212_EPISODES,
  ...VELMORA_EPISODES,
  ...SEVEN_SECONDS_EPISODES,
  ...B2_PASSAGES_PART_1,
  ...B2_PASSAGES_PART_2,
  ...B2_PASSAGES_PART_3,
  ...B2_PASSAGES_PART_4,
  ...B2_PASSAGES_PART_5,
  ...B2_PASSAGES_PART_6,
].sort((a, b) => a.level.localeCompare(b.level) || a.order - b.order);

export type { PassageSeed, PassageVoiceAlias } from "@/data/passages/types";
