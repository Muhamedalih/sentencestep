import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * Levels and jumps on the words road (permission wordsJumps), in Modern Standard Arabic, as in
 * reports/words-jumps-mockup-2026-12-23. The questions of a jump are Arabic only (quiz-strings.ts).
 */
const few = (n: number, one: string, two: string, some: string, many: string) =>
  n === 1 ? one : n === 2 ? two : n < 11 ? `${n} ${some}` : `${n} ${many}`;

const AR = {
  levelNames: { 1: "المبتدئ", 2: "المتوسط", 3: "المتقدم" },
  sources: "مصادر قوائم الكلمات",
  /** Their names once C1 stands after B2 (permission wordsLongRoad). */
  fourLevelNames: { 1: "المبتدئ", 2: "المتوسط", 3: "فوق المتوسط", 4: "المتقدم" },
  levels: "المستويات",
  youAreHere: "موضعك هنا",
  stage: (n: number) => `المرحلة ${n}`,
  stageOf: (n: number, of: number) => `المرحلة ${n} من ${of}`,
  topics: "المواضيع",
  // Another level looked at.
  aboveTitle: (level: string) => `تعرف كل ${level}؟`,
  above: (level: string, own: string) =>
    `يفتح ${level} حين تختم ${own}، أو تقفز إليه بـ20 سؤالاً من مراحله.`,
  aboveOne: (level: string, own: string) =>
    `يفتح ${level} حين تختم ${own}، أو تقفز إليه بـ15 سؤالاً من مرحلته الأخيرة.`,
  jumpToLevel: (level: string) => `اقفز إلى ${level}`,
  farTitle: (level: string, after: string) => `${level} يأتي بعد ${after}`,
  far: "تستطيع أن ترى دروسه من الآن.",
  behindTitle: (level: string) => `${level} خلفك`,
  behind: (own: string) => `افتح أي درس للمراجعة. مكانك في ${own} لا يتغيّر.`,
  backTo: (level: string) => `عد إلى موضعك في ${level}`,
  // On the road.
  jumpHere: "اقفز إلى هنا؟",
  jumpToLevelAsk: (level: string) => `اقفز إلى ${level}؟`,
  cup: (n: number) => `نهاية المرحلة ${n}`,
  cupSkipped: "قفزت منها",
  cupDone: "أكملتها",
  cupWords: "100 كلمة",
  partSkipped: "» قفزت من هنا",
  skipped: "قفزت منه",
  stageSkipped: "» قفزت منها",
  rowSkipped: (learned: number) =>
    learned > 0 ? `» قفزت منها · درست منها ${learned}` : "» قفزت منها",
  skipNote: "قفزت من هنا ولم تدرسه. ادرسه متى شئت، ومكانك لا يتغيّر.",
  afterTitle: "بعد المراحل",
  after: (words: number, topics: number) =>
    `${words} كلمة في ${topics} موضوعاً، ليست من كلمات المراحل`,
  topicWord: (n: number) => `${n} كلمة`,
  others: (n: number) => `و${n} غيرها`,
  jumped: (n: number) => `تجاوزت ${n} كلمة تعرفها`,
  nextTopic: (title: string) => `التالي: ${title}`,
  // The notice, once only.
  noticeTitle: "تعرف هذه الكلمات؟",
  notice: "اقفز المرحلة بـ15 سؤالاً",
  noticeGo: "جرّب القفز",
  close: "إغلاق",
  noticeLater: "تجد زر القفز في أول المرحلة التالية",
  // Those the old test had placed.
  backSheetTitle: (level: string) => `طريقك الجديد يبدأ من ${level}`,
  backSheet:
    "صار المستوى يشمل الكتابة والنطق والقواعد، لا معنى الكلمة فقط. ابدأ من المستوى الذي اخترته، واقفز متى أتقنته.",
  kept: (n: number) =>
    n === 1
      ? "كلمة تعلّمتها، محفوظة"
      : n === 2
        ? "كلمتان تعلّمتهما، محفوظتان"
        : `${few(n, "", "", "كلمات", "كلمة")} تعلّمتها، كلها محفوظة`,
  startFrom: (level: string) => `ابدأ من ${level}`,
  mastered: (level: string) => `أتقنه، أقفز إلى ${level}`,
  masteredLast: "أتقنه، أقفز مرحلة",
  // A level finished.
  levelDone: (level: string) => `أكملت ${level}`,
  levelDoneNote: (next: string, done: string) =>
    `من الآن تفتح المفردات على ${next}. وتجد ${done} في الأعلى متى أردت المراجعة.`,
  start: (level: string) => `ابدأ ${level}`,
  // What is said of Premium, with the stages counted in each level.
  premium: "بعد أول مرحلتين: للمشتركين",
  premiumNote: "أول مرحلتين في A1–A2 مجانيتان للجميع، والاشتراك يفتح ما بعدهما.",
  paidStage: "هذه المرحلة للمشتركين. محطتك المجانية في مرحلة أخرى.",
};

export type JumpStrings = typeof AR;

const EN: JumpStrings = {
  levelNames: { 1: "Beginner", 2: "Intermediate", 3: "Advanced" },
  sources: "Word list sources",
  fourLevelNames: { 1: "Beginner", 2: "Intermediate", 3: "Upper intermediate", 4: "Advanced" },
  levels: "Levels",
  youAreHere: "you are here",
  stage: (n) => `Stage ${n}`,
  stageOf: (n, of) => `Stage ${n} of ${of}`,
  topics: "Topics",
  aboveTitle: (level) => `Do you know all of ${level}?`,
  above: (level, own) => `${level} opens when you finish ${own}, or stage by stage with a jump.`,
  aboveOne: (level, own) => `${level} opens when you finish ${own}, or with a jump.`,
  jumpToLevel: (level) => `Jump to ${level}`,
  farTitle: (level, after) => `${level} comes after ${after}`,
  far: "You can look at its lessons now.",
  behindTitle: (level) => `${level} is behind you`,
  behind: (own) => `Open any lesson to review it. Your place in ${own} does not change.`,
  backTo: (level) => `Back to your place in ${level}`,
  jumpHere: "Jump here?",
  jumpToLevelAsk: (level) => `Jump to ${level}?`,
  cup: (n) => `End of stage ${n}`,
  cupSkipped: "Jumped",
  cupDone: "Finished",
  cupWords: "100 words",
  partSkipped: "» Jumped",
  skipped: "Jumped",
  stageSkipped: "» Jumped",
  rowSkipped: (learned) => (learned > 0 ? `» Jumped · ${learned} studied` : "» Jumped"),
  skipNote:
    "You jumped over this and have not studied it. Study it whenever you like; your place does not change.",
  afterTitle: "After the stages",
  after: (words, topics) => `${words} words in ${topics} topics, none of them in the stages`,
  topicWord: (n) => `${n} words`,
  others: (n) => `and ${n} more`,
  jumped: (n) => `You jumped over ${n} words you know`,
  nextTopic: (title) => `Next: ${title}`,
  noticeTitle: "Do you know these words?",
  notice: "Jump the stage with a short test",
  noticeGo: "Try a jump",
  close: "Close",
  noticeLater: "The jump button is on the first place of the next stage",
  backSheetTitle: (level) => `Your new road starts at ${level}`,
  backSheet:
    "Each level now covers writing, speaking and grammar, not only what a word means. Start at the level you chose, and jump whenever you have mastered it.",
  kept: (n) => `${n} word${n === 1 ? "" : "s"} you learned, all kept`,
  startFrom: (level) => `Start at ${level}`,
  mastered: () => "I know it: jump a stage",
  masteredLast: "I know it: jump a stage",
  levelDone: (level) => `You finished ${level}`,
  levelDoneNote: (next, done) =>
    `From now on the words open on ${next}. ${done} stays on top whenever you want to review.`,
  start: (level) => `Start ${level}`,
  premium: "After the first two stages: Premium",
  premiumNote: "The first two stages of A1–A2 are free for everyone; Premium opens the rest.",
  paidStage: "This stage is for subscribers. Your free station is in another stage.",
};

/** A level's name on a road of three or four levels. */
export const levelName = (j: JumpStrings, level: 1 | 2 | 3 | 4, levels: number): string =>
  levels > 3 || level === 4 ? j.fourLevelNames[level] : j.levelNames[level];

export function jumpStrings(locale: SupportLocale | null | undefined): JumpStrings {
  return locale === "ar" ? AR : EN;
}
