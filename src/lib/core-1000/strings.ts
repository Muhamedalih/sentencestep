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
  allDone: "أتممت الكلمات الألف كلها",
  topics: "المواضيع",
  topicsNote: "للإثراء بعد الأساس",
  stageTab: (n: number) => `المرحلة ${n}`,
  allStages: "كل المراحل",
  stageTitle: (n: number, title: string) => `المرحلة ${n}: ${title}`,
  stageMeta: "100 كلمة · 4 أجزاء",
  partLine: (n: number) => `الجزء ${n} · 25 كلمة`,
  legendDone: "أتمّها",
  legendAuto: "يعرفها كلها من المواضيع",
  legendNow: "موقعه الآن",
  legendNext: "بعدها",
  bubbleStart: "ابدأ",
  bubbleGoOn: "أكمل",
  setWords: (n: number) => `${n} كلمات`,
  sheetTitle: (stage: number, part: number, set: number) =>
    `المرحلة ${stage} · الجزء ${part} · المجموعة ${set}`,
  why: (known: number, topics: string, fresh: number) =>
    `تعرف ${known === 1 ? "كلمة" : known === 2 ? "كلمتين" : `${known} كلمات`} منها من ${topics}، فنمرّ عليها سريعاً ونركّز على ${fresh === 1 ? "الكلمة الجديدة" : `الـ${fresh} الجديدة`}.`,
  topicsWord: "المواضيع",
  allKnown: "تجاوزتها لأنها سهلة عليك، لكنك لم تدرسها بالتفصيل بعد. ادرسها متى شئت.",
  doneNote: "أتممت هذه المجموعة. يمكنك مراجعتها متى شئت.",
  stepMeaning: "المعنى",
  stepSentence: "جملة",
  stepListen: "اسمع",
  stepType: "اكتب",
  startSet: (fresh: number) => `ابدأ · ${fresh === 1 ? "كلمة جديدة" : `${fresh} كلمات جديدة`}`,
  review: "راجعها",
  later: "لاحقاً",
  close: "إغلاق",
  premium: "المراحل من 3 إلى 10 للمشتركين",
  premiumNote: "أول مرحلتين مجانيتان للجميع، والاشتراك يفتح المراحل الثماني الباقية.",
  getPremium: "اشترك",
  listen: (word: string) => `اسمع ${word}`,
  // Stage finish
  finished: (n: number) => `أتممت المرحلة ${n}`,
  fromTexts: "من كلمات قصصنا أصبحت تفهمها",
  was: "كانت",
  realLine: (title: string, level: string) => ({
    before: "جملة حقيقية من قطعة «",
    title,
    after: "» · مستوى ",
    level,
  }),
  everyWord: "تعرف الآن كل كلمة في هذه الجملة، والمظلّلة تعلّمتها في هذه المرحلة.",
  readPassage: "اقرأ القطعة كاملة",
  nextStage: (n: number) => `المرحلة ${n}`,
  backToPath: "العودة إلى المسار",
  // Placement
  placeAsk: "هل تعرف شيئاً من الإنجليزية؟",
  placeAskNote:
    "24 كلمة في دقيقتين تقريباً. يبدأ من المرحلة 1، ويصعد إذا أصبت وينزل إذا أخطأت. خطأ واحد لا يُضيع نتيجتك، والتخمين لا يرفعها: إن لم تعرف كلمة فاختر «لا أعرفها».",
  placeYes: "اختبرني",
  placeNo: "أبدأ من البداية",
  placeTitle: "من أين نبدأ؟",
  placeQuestion: "ما معناها؟",
  dontKnow: "لا أعرفها",
  placeSide:
    "إذا أصبت صعدنا مرحلة، وإذا أخطأت نزلنا. بعض الكلمات ليست إنجليزية أصلاً: إن لم تعرف كلمة فاختر «لا أعرفها».",
  placeSideFake: "هذه ليست كلمة إنجليزية، فجوابها «لا أعرفها».",
  placeLevelOf: (stage: number, cefr: string) => `المرحلة ${stage} ≈ ${cefr}`,
  placeAllDone: "تعرف كلمات المراحل العشر كلها، فحُسبت لك جميعاً.",
  placeGo: (stage: number) => `ابدأ المرحلة ${stage}`,
  placeGoAll: "اعرض المراحل",
  placeRight: "صحيح",
  placeMiss: (word: string, meaning: string) => `${word} معناها «${meaning}»`,
  placeLevel: "مستواك في المفردات",
  placeKnown: (passed: number, pct: string) =>
    passed === 0
      ? "نبدأ من أول الأساس: أكثر الكلمات استعمالاً، خمس كلمات في كل مجموعة."
      : `حُسبت لك ${passed === 1 ? "المرحلة 1" : `المراحل 1 إلى ${passed}`}: نحو ${passed * 100} من أهم 1000 كلمة، وتفهم ${pct} من كلمات قصصنا.`,
  placeStagesLabel: "نتيجة كل مرحلة",
  placeGuesses: (n: number) =>
    n === 1
      ? "اخترت معنى لكلمة ليست إنجليزية، فأخذنا التخمين في الحساب."
      : `اخترت معنى ${n === 2 ? "لكلمتين ليستا إنجليزيتين" : `لـ${n} كلمات ليست إنجليزية`}، فأخذنا التخمين في الحساب.`,
  placeMissedTitle: (n: number) =>
    n === 1 ? "الكلمة التي فاتتك ومعناها الصحيح" : `الكلمات التي فاتتك (${n}) ومعانيها الصحيحة`,
  placeSavedAccount: "محفوظ في حسابك، على كل أجهزتك",
  placeSavedHere: "محفوظ على هذا الجهاز. سجّل الدخول ليُحفظ في حسابك.",
  placeAgain: "أعد اختبار البداية",
  checkTitle: (n: number) => `التحقق من المرحلة ${n}`,
  checkKept: "تعرف هذه المرحلة فعلاً، فتبقى محسوبة لك ✓",
  checkBack: (n: number) => `أعدنا المرحلة ${n} إلى طريقك`,
  checkScore: (right: number, total: number, pass: number) =>
    `أصبت ${right} من ${total}. تبقى المرحلة محسوبة إذا أصبت ${pass} على الأقل.`,
  checkGo: "العودة إلى الطريق",
  jumpTitle: (n: number) => `اختبار القفز · المرحلة ${n}`,
  jumpKept: (n: number) => `حُسبت لك المرحلة ${n}، وننتقل إلى ما بعدها`,
  jumpStay: (n: number) => `نبقى في المرحلة ${n}، فهي تناسب مستواك الآن`,
  jumpScore: (right: number, total: number, pass: number) =>
    `أصبت ${right} من ${total}. تُحسب المرحلة إذا أصبت ${pass} على الأقل.`,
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
  allKnown:
    "You skipped it because it is easy for you, but you have not studied it in detail yet. Study it any time.",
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
    "24 words, about two minutes. It starts at stage 1, goes up when you are right and down when you miss. One slip does not spoil your result, and guessing does not raise it: if you do not know a word, pick «I don't know it».",
  placeYes: "Check me",
  placeNo: "Start from the beginning",
  placeTitle: "Where do we start?",
  placeQuestion: "What does it mean?",
  dontKnow: "I don't know it",
  placeSide:
    "Right: one stage up. Missed: one stage down. Some words are not English at all: if you do not know a word, pick «I don't know it».",
  placeSideFake: "That is not an English word, so its answer is «I don't know it».",
  placeLevelOf: (stage: number, cefr: string) => `Stage ${stage} ≈ ${cefr}`,
  placeAllDone: "You know the words of all ten stages. They all count for you.",
  placeGo: (stage: number) => `Start stage ${stage}`,
  placeGoAll: "See the stages",
  placeRight: "Right",
  placeMiss: (word: string, meaning: string) => `${word} means “${meaning}”`,
  placeLevel: "Your words level",
  placeKnown: (passed: number, pct: string) =>
    passed === 0
      ? "We start at the beginning of the core: the most used words, five at a time."
      : `Stages 1 to ${passed} count for you: about ${passed * 100} of the 1,000 most useful words, and ${pct} of the words in our stories.`,
  placeStagesLabel: "Each stage's score",
  placeGuesses: (n: number) =>
    n === 1
      ? "You gave a meaning to a word that is not English, so we allowed for guessing."
      : `You gave meanings to ${n} words that are not English, so we allowed for guessing.`,
  placeMissedTitle: (n: number) =>
    n === 1
      ? "The word you missed, with its meaning"
      : `The ${n} words you missed, with their meanings`,
  placeSavedAccount: "Saved on your account, on all your devices",
  placeSavedHere: "Saved on this device. Sign in to keep it on your account.",
  placeAgain: "Take the placement check again",
  checkTitle: (n: number) => `Checking stage ${n}`,
  checkKept: "You really know this stage, so it stays counted ✓",
  checkBack: (n: number) => `Stage ${n} is back on your road`,
  checkScore: (right: number, total: number, pass: number) =>
    `${right} of ${total} right. A stage stays counted with ${pass} or more.`,
  checkGo: "Back to the road",
  jumpTitle: (n: number) => `Jump test · stage ${n}`,
  jumpKept: (n: number) => `Stage ${n} counts for you; on to the next`,
  jumpStay: (n: number) => `We stay in stage ${n}: it fits your level now`,
  jumpScore: (right: number, total: number, pass: number) =>
    `${right} of ${total} right. The stage counts with ${pass} or more.`,
};

export function coreStrings(locale: SupportLocale | null | undefined): CoreStrings {
  return locale === "ar" ? AR : EN;
}

/** A share as the screens write it: "72%", "68.1%". */
export function pctText(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
}
