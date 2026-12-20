import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of «الأساس» (permission core1000): Arabic, else English. */
const AR = {
  title: "الأساس: أهم 1000 كلمة",
  short: "الأساس",
  understand: (pct: string) => `تفهم الآن ${pct} من كلمات قصصنا. كل مرحلة تزيدها.`,
  stageOf: (n: number, total: number) => `المرحلة ${n} من ${total}`,
  wordsOf: (known: number, total: number) => `${known} من ${total} كلمة`,
  start: "ابدأ المرحلة 1",
  goOn: (n: number) => `أكمل المرحلة ${n}`,
  allDone: "خلصت الألف كلمة كلها",
  topics: "المواضيع",
  topicsNote: "للإثراء بعد الأساس",
  stageTab: (n: number) => `المرحلة ${n}`,
  allStages: "كل المراحل",
  stageTitle: (n: number, title: string) => `المرحلة ${n}: ${title}`,
  stageMeta: "100 كلمة · 4 أجزاء",
  partLine: (n: number) => `الجزء ${n} · 25 كلمة`,
  legendDone: "خلصها",
  legendAuto: "يعرفها كلها من المواضيع",
  legendNow: "مكانه الآن",
  legendNext: "بعدها",
  bubbleStart: "ابدأ",
  bubbleGoOn: "أكمل",
  setWords: (n: number) => `${n} كلمات`,
  sheetTitle: (stage: number, part: number, set: number) =>
    `المرحلة ${stage} · الجزء ${part} · المجموعة ${set}`,
  why: (known: number, topics: string, fresh: number) =>
    `تعرف ${known === 1 ? "كلمة" : known === 2 ? "كلمتين" : `${known} كلمات`} منها من ${topics}، فنمرّ عليها ونركّز على ${fresh === 1 ? "الكلمة الجديدة" : `الـ${fresh} الجديدة`}.`,
  topicsWord: "المواضيع",
  allKnown: "تعرف كلمات هذه المجموعة كلها من المواضيع، فانحسبت لك.",
  doneNote: "خلصت هذه المجموعة. تقدر تراجعها متى ما تريد.",
  stepMeaning: "المعنى",
  stepSentence: "جملة",
  stepListen: "اسمع",
  stepType: "اكتب",
  startSet: (fresh: number) => `ابدأ · ${fresh === 1 ? "كلمة جديدة" : `${fresh} كلمات جديدة`}`,
  review: "راجعها",
  later: "بعدين",
  close: "إغلاق",
  premium: "المراحل من 3 إلى 10 للمشتركين",
  premiumNote: "أول مرحلتين مجاناً للجميع. الاشتراك يفتح الثماني الباقية.",
  getPremium: "اشترك",
  listen: (word: string) => `اسمع ${word}`,
  // Stage finish
  finished: (n: number) => `خلصت المرحلة ${n}`,
  fromTexts: "من كلمات قصصنا صرت تفهمها",
  was: "كانت",
  realLine: (title: string, level: string) => ({
    before: "جملة حقيقية من قطعة «",
    title,
    after: "» · مستوى ",
    level,
  }),
  everyWord: "كل كلمة بالجملة صرت تعرفها. المظلّلة تعلمتها بهالمرحلة.",
  readPassage: "اقرأ القطعة كاملة",
  nextStage: (n: number) => `المرحلة ${n}`,
  backToPath: "رجوع للمسار",
  // Placement
  placeAsk: "تعرف إنجليزي من قبل؟",
  placeAskNote:
    "اختبار قصير (40 كلمة، دقيقتين) يحسب لك المراحل اللي تعرفها، فتبدأ من مكانك وما تعيد go وcome.",
  placeYes: "اختبرني",
  placeNo: "أبدأ من الأول",
  placeTitle: "نبدأ من وين؟",
  placeQuestion: "شنو معناها؟",
  dontKnow: "ما أعرفها",
  placeSide:
    "40 كلمة من كل المراحل، دقيقتين. المرحلة اللي يعرف أغلب كلماتها تنحسب له ويبدأ من اللي بعدها.",
  placeResult: (stage: number) =>
    stage <= 1
      ? "نبدأ من المرحلة 1"
      : `انحسبت لك ${stage - 1 === 1 ? "المرحلة 1" : `المراحل 1 إلى ${stage - 1}`}`,
  placeResultNote: (stage: number, pct: string) =>
    stage <= 1
      ? "الأساس يبدأ بأكثر الكلمات استعمالاً، وكل مجموعة خمس كلمات."
      : `تبدأ من المرحلة ${stage}، وصرت تفهم ${pct} من كلمات قصصنا.`,
  placeAllDone: "تعرف كلمات المراحل كلها تقريباً. انحسبت لك كلها.",
  placeGo: (stage: number) => `ابدأ المرحلة ${stage}`,
  placeAgain: "أعد اختبار البداية",
};

export type CoreStrings = typeof AR;

const EN: CoreStrings = {
  title: "The Core: the 1,000 most useful words",
  short: "The Core",
  understand: (pct: string) =>
    `You now understand ${pct} of the words in our stories. Every stage adds more.`,
  stageOf: (n: number, total: number) => `Stage ${n} of ${total}`,
  wordsOf: (known: number, total: number) => `${known} of ${total} words`,
  start: "Start stage 1",
  goOn: (n: number) => `Continue stage ${n}`,
  allDone: "You know all 1,000 words",
  topics: "Topics",
  topicsNote: "to go further after the core",
  stageTab: (n: number) => `Stage ${n}`,
  allStages: "All stages",
  stageTitle: (n: number, title: string) => `Stage ${n}: ${title}`,
  stageMeta: "100 words · 4 parts",
  partLine: (n: number) => `Part ${n} · 25 words`,
  legendDone: "Finished",
  legendAuto: "Known from topics",
  legendNow: "You are here",
  legendNext: "Next",
  bubbleStart: "Start",
  bubbleGoOn: "Continue",
  setWords: (n: number) => `${n} words`,
  sheetTitle: (stage: number, part: number, set: number) =>
    `Stage ${stage} · Part ${part} · Set ${set}`,
  why: (known: number, _topics: string, fresh: number) =>
    `You know ${known} of these from the topics, so we go over them quickly and focus on the ${fresh} new ${fresh === 1 ? "one" : "ones"}.`,
  topicsWord: "the topics",
  allKnown: "You know every word of this set from the topics, so it counts for you.",
  doneNote: "You finished this set. Review it whenever you like.",
  stepMeaning: "Meaning",
  stepSentence: "Sentence",
  stepListen: "Listen",
  stepType: "Type",
  startSet: (fresh: number) => `Start · ${fresh} new ${fresh === 1 ? "word" : "words"}`,
  review: "Review",
  later: "Later",
  close: "Close",
  premium: "Stages 3 to 10 are for subscribers",
  premiumNote: "The first two stages are free for everyone. Premium opens the other eight.",
  getPremium: "Get Premium",
  listen: (word: string) => `Listen to ${word}`,
  finished: (n: number) => `You finished stage ${n}`,
  fromTexts: "of the words in our stories you now understand",
  was: "it was",
  realLine: (title: string, level: string) => ({
    before: "A real line from «",
    title,
    after: "» · level ",
    level,
  }),
  everyWord: "You know every word of this line now. The marked ones are from this stage.",
  readPassage: "Read the whole passage",
  nextStage: (n: number) => `Stage ${n}`,
  backToPath: "Back to the path",
  placeAsk: "Do you know some English already?",
  placeAskNote:
    "A short check (40 words, two minutes) counts the stages you know, so you start where you are.",
  placeYes: "Check me",
  placeNo: "Start from the beginning",
  placeTitle: "Where do we start?",
  placeQuestion: "What does it mean?",
  dontKnow: "I don't know it",
  placeSide:
    "40 words from all the stages, two minutes. A stage whose words you mostly know counts for you, and you start after it.",
  placeResult: (stage: number) =>
    stage <= 1 ? "We start at stage 1" : `Stages 1 to ${stage - 1} count for you`,
  placeResultNote: (stage: number, pct: string) =>
    stage <= 1
      ? "The core starts with the most used words, five at a time."
      : `You start at stage ${stage}, and you now understand ${pct} of the words in our stories.`,
  placeAllDone: "You know nearly every stage. They all count for you.",
  placeGo: (stage: number) => `Start stage ${stage}`,
  placeAgain: "Take the placement check again",
};

export function coreStrings(locale: SupportLocale | null | undefined): CoreStrings {
  return locale === "ar" ? AR : EN;
}

/** A share as the screens write it: "72%", "68.1%". */
export function pctText(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
}
