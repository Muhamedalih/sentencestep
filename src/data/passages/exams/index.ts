import { A1_EXAMS } from "@/data/passages/exams/a1";
import { A2_EXAMS } from "@/data/passages/exams/a2";
import { B1_EXAMS } from "@/data/passages/exams/b1";
import { B2_EXAMS } from "@/data/passages/exams/b2";
import type { PassageExamSeed } from "@/data/passages/exams/helpers";
import { PAINTED_HOUSE_FINALE_EXAMS } from "@/data/passages/series-painted-house-finale";
import { PAINTED_HOUSE_EXAMS } from "@/data/passages/series-painted-house";
import { BETTY_EXAMS } from "@/data/passages/series-betty";
import { GOAL_EXAMS } from "@/data/passages/series-one-goal";
import { RED_BOOK_EXAMS } from "@/data/passages/series-red-book";
import { RED_BOOK_FINALE_EXAMS } from "@/data/passages/series-red-book-finale";
import { OTHER_ME_EXAMS } from "@/data/passages/series-other-me";
import { PENGUIN_EXAMS } from "@/data/passages/series-penguins";
import { LOCK_EXAMS } from "@/data/passages/series-lock";
import { GHOST_EXAMS } from "@/data/passages/series-ghostwriter";
import { EMPLOYEE_EXAMS } from "@/data/passages/series-employee";
import { SNOW_EXAMS } from "@/data/passages/series-snow";
import { TRUCK_EXAMS } from "@/data/passages/series-truck";
import { LINE_THREE_EXAMS } from "@/data/passages/series-line-three";

/** Every authored full exam, by passage slug. A passage without one simply has no exam step. */
export const PASSAGE_EXAMS: Record<string, PassageExamSeed> = {
  ...A1_EXAMS,
  ...A2_EXAMS,
  ...B1_EXAMS,
  ...B2_EXAMS,
  ...RED_BOOK_EXAMS,
  ...RED_BOOK_FINALE_EXAMS,
  ...OTHER_ME_EXAMS,
  ...PENGUIN_EXAMS,
  ...PAINTED_HOUSE_EXAMS,
  ...PAINTED_HOUSE_FINALE_EXAMS,
  ...BETTY_EXAMS,
  ...GOAL_EXAMS,
  ...SNOW_EXAMS,
  ...TRUCK_EXAMS,
  ...LINE_THREE_EXAMS,
  ...LOCK_EXAMS,
  ...GHOST_EXAMS,
  ...EMPLOYEE_EXAMS,
};

export type { PassageExamQuestionSeed, PassageExamSeed } from "@/data/passages/exams/helpers";
