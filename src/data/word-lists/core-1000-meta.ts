/**
 * «الأساس» (permission core1000): how much of the site's own texts its words cover, and the real line of a
 * passage each stage's finish shows. GENERATED with core-1000.ts.
 */

/** Words of running text in the site's own lessons, passages and videos (names and contractions included). */
export const CORE_TEXT_TOKENS = 54168;
/** Of those, the ones every learner reads already: the grammar words (the, is, and ...), names, numbers. */
export const CORE_BASE_TOKENS = 29665;

/** A real line of a passage for each stage's finish: every word in it is known once the stage is done. */
export interface CoreStageQuote {
  stage: number;
  passageId: string;
  passageTitle: string;
  level: string;
  en: string;
  ar: string;
  /** The words of the line this stage taught, as written in it (lowercase). */
  learned: readonly string[];
}

export const CORE_STAGE_QUOTES: readonly CoreStageQuote[] = [
  {
    stage: 1,
    passageId: "the-man-in-the-grey-hat",
    passageTitle: "The Man in the Grey Hat",
    level: "A1",
    en: "Every month, someone left money under the door.",
    ar: "كل شهر كان أحدهم يترك مالاً تحت الباب.",
    learned: ["month", "left", "money", "door"],
  },
  {
    stage: 2,
    passageId: "ten-minutes-a-day",
    passageTitle: "Ten Minutes a Day",
    level: "A1",
    en: "Every day, the same ten minutes. Before school. After dinner.",
    ar: "كل يوم، عشر الدقائق نفسها. قبل المدرسة. بعد العشاء.",
    learned: ["minutes", "before", "after", "dinner"],
  },
  {
    stage: 3,
    passageId: "the-girl-in-the-photo",
    passageTitle: "The Girl in the Photo",
    level: "A2",
    en: "The old train station was still there, but now it was a market.",
    ar: "كانت محطة القطار القديمة لا تزال هناك، لكنها صارت الآن سوقاً.",
    learned: ["train", "station", "market"],
  },
  {
    stage: 4,
    passageId: "pizza-where-are-you",
    passageTitle: "Pizza, Where Are You?",
    level: "A1",
    en: "Really? Thank you! I live alone, and dinner is always quiet.",
    ar: "حقاً؟ شكراً! أنا أعيش وحدي، والعشاء دائماً هادئ.",
    learned: ["thank", "alone", "quiet"],
  },
  {
    stage: 5,
    passageId: "the-sofa-on-the-stairs",
    passageTitle: "The Sofa on the Stairs",
    level: "A2",
    en: "On the second floor, the sofa hit the wall and stopped.",
    ar: "وعند الطابق الثاني ارتطمت الأريكة بالجدار وتوقفت.",
    learned: ["floor", "sofa", "wall"],
  },
  {
    stage: 6,
    passageId: "you-won-a-million-dollars",
    passageTitle: "You Won a Million Dollars!",
    level: "A1",
    en: "Remember three rules. Rule one: if it is too good, it is not real.",
    ar: "تذكّري ثلاث قواعد. القاعدة الأولى: إذا كان الأمر جيداً أكثر من اللازم، فهو غير حقيقي.",
    learned: ["rules", "rule"],
  },
  {
    stage: 7,
    passageId: "page-forty",
    passageTitle: "Page Forty",
    level: "A2",
    en: "On Wednesday, the whole village tried to become number eleven.",
    ar: "يوم الأربعاء حاولت القرية كلها أن تصير رقم أحد عشر.",
    learned: ["village", "become"],
  },
  {
    stage: 8,
    passageId: "dots-garage",
    passageTitle: "Dot's Garage",
    level: "A2",
    en: "Three hundred dollars. And that's my nice price.",
    ar: "ثلاثمئة دولار. وهذا سعري اللطيف.",
    learned: ["hundred", "dollars"],
  },
  {
    stage: 9,
    passageId: "the-girl-who-painted-the-sea",
    passageTitle: "The Girl Who Painted the Sea",
    level: "A2",
    en: "Suddenly they heard a noise in the office upstairs.",
    ar: "فجأة سمعتا صوتاً في المكتب فوق.",
    learned: ["suddenly", "upstairs"],
  },
  {
    stage: 10,
    passageId: "sunday-dinner",
    passageTitle: "Sunday Dinner",
    level: "A1",
    en: "No. The agency says one baby. Only one.",
    ar: "لا. الوكالة قالت طفلة واحدة. واحدة فقط.",
    learned: ["agency"],
  },
];
