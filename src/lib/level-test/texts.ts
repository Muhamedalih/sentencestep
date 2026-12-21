import type { Tier } from "./engine";

/**
 * The words on the five levels, the three-month page, the level test and its report (permissions
 * fiveLevels and levelTest), in Modern Standard Arabic as in the approved mock-up
 * (reports/level-test-mockup-2026-12-22/v4.html). Both features open only on the Arabic interface.
 */
export interface LevelText {
  title: string;
  /** What someone at the level can do, by the self-assessment grid of the European framework. */
  can: string;
  /** What the character answers to the choice. */
  hello: string;
  /** How long the level's test is. */
  test: string;
}

const FULL_TEST = "11 سؤالاً، نحو 4 دقائق";

export const LEVEL_TEXTS: Readonly<Record<Tier, LevelText>> = {
  1: {
    title: "لا أعرف الإنجليزية بعد",
    can: "أعرف كلمات قليلة مثل hello، أو لا شيء",
    hello: "أهلاً بك، نبدأ من أول كلمة",
    test: "6 أسئلة سهلة، نحو دقيقتين",
  },
  2: {
    title: "أعرف كلمات وجملاً قصيرة",
    can: "أعرّف بنفسي وعائلتي، وأفهم أسئلة بسيطة",
    hello: "بداية جيدة، نبني عليها",
    test: FULL_TEST,
  },
  3: {
    title: "أجري محادثة بسيطة",
    can: "أطلب في مطعم، وأسأل عن الطريق، وأتحدث عن يومي",
    hello: "جميل، سنتحدث أكثر",
    test: FULL_TEST,
  },
  4: {
    title: "أتحدث في مواضيع كثيرة",
    can: "أحكي ما حدث لي، وأشرح رأيي في أشياء أعرفها",
    hello: "رائع، نرفع المستوى",
    test: FULL_TEST,
  },
  5: {
    title: "أتحدث بالتفصيل في أغلب المواضيع",
    can: "أناقش وأدافع عن رأيي، وأفهم الأخبار والأفلام",
    hello: "مذهل، نجهّز لك الأصعب",
    test: FULL_TEST,
  },
};

export const CHOOSE = {
  ask: "كم تعرف من الإنجليزية؟",
  group: "المستوى",
  moreThan: (n: number) => `أكثر من ${n} جملة`,
  grows: "تزيد كل شهر",
  andMore: "وغيرها",
  what: "مسلسلات وقصص ونصوص تسمعها وتكتبها",
  later: "اختبار كلماتك لاحقاً:",
  laterWhy: (test: string) => `${test}، ليبدأ طريقك من مكانه الصحيح.`,
  empty: "اختر مستوى لترى ما ينتظرك فيه.",
  go: "المتابعة",
  back: "رجوع",
} as const;

export const PLAN = {
  title: "هذا ما يمكنك إنجازه في 3 أشهر",
  paceLabel: "كم كلمة في اليوم",
  pace: (n: number) => `${n} كلمات في اليوم`,
  words: (n: number) => `${n} كلمة جديدة`,
  stages: (from: number, to: number) => `من المرحلة ${from} إلى المرحلة ${to}`,
  finishes: "تُكمل بها أهم 1000 كلمة، ثم كلمات المواضيع",
  sentences: (n: number) => `أكثر من ${n} جملة`,
  sentencesNote: "تسمعها وتكتبها في مسلسلات وقصص، واحدة كل يوم",
  habit: "عادة لا تنقطع",
  habitNote: "تذكير يومي، وشعلة تكبر معك",
  part: "هذا جزء فقط.",
  whole: (sentences: number, words: number) =>
    `في الموقع أكثر من ${sentences} جملة و${words} كلمة، ونضيف المزيد كل شهر.`,
  tiny: "محسوبة على 5 أيام في الأسبوع. جزء من المحتوى للمشتركين.",
  go: "هيا نبدأ",
} as const;

/** The parts of the test, over each question. */
export const PART_NAMES = {
  meaning: "معاني الكلمات",
  grammar: "القواعد",
  match: "المطابقة",
  listen: "الاستماع",
  fill: "الجمل",
  write: "الكتابة",
  say: "النطق",
} as const;

export const TEST = {
  label: "اختبار المستوى",
  close: "إغلاق",
  invite: "لنعرف من أين تبدأ",
  inviteShort: "لنرَ إن كنت تعرف بعض الكلمات",
  about: (speaking: boolean) =>
    speaking
      ? "كلمات وقواعد واستماع، وجملتان تكتبهما، وجملة تنطقها إن شئت."
      : "كلمات وقواعد واستماع، وجملتان تكتبهما.",
  aboutShort: "كلمات سهلة تختار معناها أو تسمعها، ثم تكتب أول جملة لك.",
  /** Without the microphone question the test is one shorter. */
  sizeNoMic: "10 أسئلة، نحو 4 دقائق",
  how: "كل إجابة تحدد السؤال التالي، وإن لم تعرف فاختر «لا أعرفها».",
  start: "ابدأ الاختبار",
  later: "لاحقاً، أبدأ من المرحلة 1",
  laterShort: "لا أعرف شيئاً، ابدأ من أول كلمة",
  /** For a learner who already has a place on the road. */
  laterKeep: "لاحقاً، أبقى في مرحلتي",
  of: (n: number, of: number) => `${n} من ${of}`,
  meaningAsk: "ما معناها؟",
  listenAsk: "اسمع الكلمة واختر معناها",
  fillAsk: "أي كلمة تكمل الجملة؟",
  dontKnow: "لا أعرفها",
  dontKnowRule: "لا أعرف",
  means: (meaning: string) => `معناها «${meaning}»`,
  hear: "استمع",
  matchAsk: "صِل كل كلمة بمعناها",
  matchGiveUp: "لا أعرف الباقي",
  writeAsk: "اسمع الجملة واكتبها",
  writeCopy: "أول جملة لك: اكتب فوق الحروف",
  hearAgain: "اسمع الجملة مرة أخرى",
  writeHintBefore: "اكتبها بالكيبورد.",
  writeHintAfter: "لسماعها مرة أخرى",
  showWord: "أظهر الكلمة",
  skip: "تخطَّ",
  sayAsk: "اضغط ثم اقرأ الجملة بصوتك",
  sayListening: "نسمعك…",
  sayChecking: "لحظة…",
  saySkip: "تخطَّ النطق",
  sayMic: "سجّل صوتك",
  sayResult: (n: number, of: number) => `${n} من ${of} كلمات واضحة`,
  sayDenied: "الميكروفون مغلق في متصفحك. يمكنك تخطي هذا السؤال.",
  sayFailed: "لم نسمعك جيداً. جرّب مرة أخرى، أو تخطَّ.",
  sayUnsupported: "متصفحك لا يسمح بالتسجيل. يمكنك تخطي هذا السؤال.",
  betweenMore: "تعرف أكثر مما قلت!",
  betweenMoreNote: (n: number) => `بقيت ${n} أسئلة أصعب قليلاً، حتى لا تبدأ من مكان سهل عليك.`,
  between: "نقترب من مرحلتك",
  betweenNote: (n: number) =>
    `${n <= 1 ? "بقيت مرحلة واحدة محتملة" : n === 2 ? "بقيت مرحلتان محتملتان" : `بقيت ${n} مراحل محتملة`} من 10`,
} as const;

const GRAMMAR_FROM = [
  "ابدأ من قواعد A1",
  "ابدأ من قواعد A2–B1",
  "ابدأ من قواعد B2",
  "ابدأ من قواعد B2",
] as const;

export const REPORT = {
  yours: "نتيجتك",
  start: (stage: number) => `تبدأ من المرحلة ${stage}`,
  all: "تعرف كلمات الطريق كلها تقريباً",
  level: "مستواك في المفردات",
  about: "تقريباً",
  range: (from: number, to: number) => `، والأرجح أنك بين المرحلة ${from} والمرحلة ${to}.`,
  reaches: (pace: number, stage: number, day: string) =>
    `بـ${pace} كلمات في اليوم تصل إلى المرحلة ${stage} في ${day}.`,
  finishes: (pace: number, day: string) =>
    `بـ${pace} كلمات في اليوم تُكمل أهم 1000 كلمة قبل ${day}.`,
  words: "الكلمات",
  wordsRange: (lo: number, hi: number) => `تعرف بين ${lo} و${hi} من أهم 1000 كلمة`,
  grammar: "القواعد",
  grammarFrom: (known: number, right: number, asked: number) =>
    `${GRAMMAR_FROM[known] ?? GRAMMAR_FROM[0]} (أصبت ${right} من ${asked})`,
  grammarNone: "نبدأها معك من A1",
  listening: "الاستماع",
  heard: "فهمت الكلمة المسموعة (سؤال واحد، مؤشر فقط)",
  notHeard: "لم تلتقط الكلمة المسموعة (سؤال واحد، مؤشر فقط)",
  writing: "الكتابة",
  wrote: (n: number, of: number) => `كتبت ${n} من ${of} كلمات سمعتها بلا مساعدة`,
  wroteFirst: "كتبت أول جملة لك كاملة",
  speaking: "النطق",
  said: (n: number, of: number) => `${n} من ${of} كلمات واضحة`,
  saidNot: "تخطّيته، ويمكنك تجربته متى شئت",
  other: (chose: string, fits: string) => `اخترت «${chose}»، وإجاباتك أقرب إلى «${fits}».`,
  move: "غيّر مستوى الموقع",
  moved: (title: string) => `تم. الموقع كله الآن على «${title}».`,
  notMoved: "تعذّر التغيير الآن. يمكنك تغييره من ملفك الشخصي.",
  again: "كلمات سنعود إليها",
  road: "اعرض طريقي",
} as const;
