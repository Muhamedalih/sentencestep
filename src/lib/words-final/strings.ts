import type { SupportLocale } from "@/lib/i18n/locales";

/** Every word of the final lesson, its review stop and its stage exam (permission wordsFinal). */
export interface FinalStrings {
  /** Over an old word of a stop: typed whole (also with its first letters there), completed, or chosen. */
  eyeWrite: string;
  eyeLead: string;
  eyeComplete: string;
  eyeChoose: string;
  eyeMeet: string;
  eyeMeaning: string;
  eyeMatch: string;
  /** A new word is written while it stands there (permission wordsTypedFirst). */
  eyeCopy: string;
  /** Under the first of them: what comes after them all. */
  copyHint: (words: number) => string;
  /** They are all written, and go. */
  copiedAll: (words: number) => string;
  eyeExam: string;
  eyeStageExam: (stage: number) => string;
  eyeLetters: string;
  eyeAgain: string;
  eyeAgainNow: string;
  /** The old words a lesson opens with, and what follows them. */
  warm: string;
  warmLine: (words: number, lesson: number) => string;
  eyeWarmAgain: string;
  learnedAgo: (days: number) => string;
  /** Under the meaning of a word typed a second time. */
  seenJustNow: string;
  typeHere: string;
  typeLetters: string;

  helpLetter: string;
  anotherLetter: string;
  showWord: string;
  confirm: string;
  dontRemember: string;
  next: string;

  /** Not there yet: letters to put right, another word of the same sense, another choice. */
  close: (letters: number) => string;
  fixHere: string;
  lookAgain: string;
  sameSense: (word: string) => string;
  startsWith: (letter: string) => string;
  notThis: string;
  /** After an old word. */
  alone: string;
  slip: (letters: number) => string;
  helped: string;
  completed: string;
  /** After a choice: at once, or after a wrong one. */
  knewIt: string;
  foundIt: string;
  comesForLetters: string;
  soonEasier: string;
  missedInLesson: string;
  missedInStop: string;
  anotherDay: string;
  /** The same for a guest, whose words are not followed: nothing comes back to them. */
  thisIsIt: string;
  stayed: string;
  /** How long ago it was learned, or that it was missed that day; two short lines. */
  stayedNow: (days: number, missedFirst: boolean) => string;
  /** The count that has just grown, around {n}. */
  countNow: (count: number) => string;
  isBack: string;
  kindMissed: string;
  kindHelped: string;
  kindPart: string;
  /** After an exam's word. */
  fromMemory: string;
  corrected: string;
  fixLater: string;

  /** Beside the big number. */
  keptNow: (count: number) => string;
  keptPlus: (count: number) => string;

  /** The covers. */
  coverLine: (words: number) => string;
  coverTitle: string;
  start: string;
  later: string;
  stopTitle: string;
  partDone: (part: number) => string;
  stopLine: (words: number) => string;
  stageDone: (lessons: number, words: number) => string;
  stageTitle: (stage: number) => string;
  stageLine: (words: number) => string;
  stagePause: string;
  stageGoOn: (left: number) => string;
  resume: string;

  /** The results. */
  examEnd: string;
  /** "of 5", beside the big number. */
  of: (total: number) => string;
  firstTime: string;
  fixed: (count: number) => string;
  ten: string;
  /** The same, where there is room for a few letters only. */
  tenShort: string;
  nextLesson: string;
  toWords: string;
  examAgain: string;
  /** At the end of a lesson, around the number of words that stayed, {n}. */
  keptAfter: (count: number, today: number) => string;
  /** Under a stop's «9 of 12»: how many came back. */
  stopEnd: (back: number) => string;
  /** The parts of its bar. */
  barWhole: string;
  barPart: string;
  barSoon: string;
  goOnRoad: string;

  lesson: (n: number) => string;

  extraTitle: string;
  stageEnd: (stage: number) => string;
  stageEndNote: (words: number) => string;
  squareIn: string;
  squareSoon: string;
  squareNew: string;

  /** After days away. */
  welcome: string;
  /** Around the number of words still known, {n}. */
  welcomeKnown: (total: number) => string;
  welcomeNote: string;

  /** What a place of the road holds, in its bubble. */
  lessonWarm: (old: number, fresh: number) => string;
  lessonFresh: (lesson: number, fresh: number) => string;
  words: (count: number) => string;

  /** On the words map. */
  head: (learned: number, kept: number) => string;
  opensAfter: (lesson: number) => string;
  whenYouLike: string;
  /** Admins: a stop or an exam opened before its lessons, to be tried. */
  trialOpen: string;
  trialGo: string;
  trialNote: string;
  examOpens: string;
  examWaits: string;
  stopAgain: string;
  /** The number of words that stayed, on the phone's narrow line. */
  keptShort: (kept: number) => string;
  score: (right: number, total: number) => string;
  stageEndPlace: (stage: number) => string;
  stageKept: (kept: number, total: number) => string;

  /** «كلماتي». */
  mine: string;
  keptHere: (count: number) => string;
  rowKept: string;
  rowComing: string;
  latest: string;
  /** Missed on the very day it was learned. */
  wonFirst: string;
  monthAgo: (count: number) => string;
  /** Before there is a month to compare with: out of all the words learned. */
  learnedAll: (learned: number) => string;
  fromMistake: string;
  wonFrom: (from: "miss" | "help", days: number) => string;
  wonNow: (days: number) => string;
  empty: string;
}

/** Days as people say them: days up to two weeks, then weeks, months, a year. */
type Unit = "day" | "week" | "month" | "year";
export function spanOf(days: number): { unit: Unit; n: number } {
  const n = Math.max(1, Math.round(days));
  if (n < 14 && n !== 7) return { unit: "day", n };
  if (n < 28) return { unit: "week", n: Math.round(n / 7) };
  if (n < 345) return { unit: "month", n: Math.max(1, Math.round(n / 30)) };
  return { unit: "year", n: Math.max(1, Math.round(n / 365)) };
}

/** Arabic counts: one, two, a few (3 to 10) and many. */
const ar3 = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`;

const AR_UNITS: Record<Unit, [string, string, string, string]> = {
  day: ["يوم واحد", "يومين", "أيام", "يوماً"],
  week: ["أسبوع", "أسبوعين", "أسابيع", "أسبوعاً"],
  month: ["شهر", "شهرين", "أشهر", "شهراً"],
  year: ["سنة", "سنتين", "سنوات", "سنة"],
};
const arSpan = (days: number) => {
  const { unit, n } = spanOf(days);
  return ar3(n, ...AR_UNITS[unit]);
};
/** Counted as "3 to 10" things. */
const arFew = (n: number) => n % 100 >= 3 && n % 100 <= 10;
const arWords = (n: number) => ar3(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة");

const AR: FinalStrings = {
  warm: "إحماء",
  warmLine: (n, lesson) => `${arWords(n)} ${n === 2 ? "تعرفهما" : "تعرفها"}، ثم الدرس ${lesson}`,
  eyeWarmAgain: "قبل النهاية: كلمة من الإحماء",
  learnedAgo: (days) => (days < 1 ? "رأيتها اليوم" : `تعلّمتها قبل ${arSpan(days)}`),
  missedInLesson: "لا بأس، تكتبها مرة أخرى في آخر الدرس",
  missedInStop: "لا بأس، تكتبها مرة أخرى قبل النهاية",
  anotherDay: "تعود إليك في يوم آخر",
  thisIsIt: "لا بأس، هكذا تُكتب",
  stayed: "بقيت معك",
  stayedNow: (days, missedFirst) =>
    `${missedFirst ? "أخطأت فيها يوم تعلّمتها" : `تعلّمتها قبل ${arSpan(days)}`}،\nواليوم كتبتها وحدك`,
  countNow: (n) => `العدد الآن {n} ${arFew(n) ? "كلمات" : "كلمة"}`,
  partDone: (part) => `أكملت الجزء ${["الأول", "الثاني", "الثالث", "الرابع"][part - 1] ?? part}`,
  stopLine: (n) => `${arWords(n)} من دروسك،\nوالصعبة منها نسهّلها لك`,
  keptAfter: (n, today) =>
    `{n} ${arFew(n) ? "كلمات" : "كلمة"} بقيت معك${today === 0 ? "" : `، ${today === 1 ? "منها واحدة" : today === 2 ? "منها اثنتان" : `منها ${today}`} اليوم`}`,
  lesson: (n) => `الدرس ${n}`,
  lessonWarm: (old, fresh) => `${old} للإحماء، ثم ${fresh} جديدة`,
  lessonFresh: (lesson, fresh) =>
    `الدرس ${lesson} · ${ar3(fresh, "كلمة جديدة", "كلمتان جديدتان", "كلمات جديدة", "كلمة جديدة")}`,
  words: arWords,
  keptHere: (n) => `${arFew(n) ? "كلمات" : "كلمة"} بقيت معك`,
  rowKept: "بقيت معك",
  rowComing: "دورها قادم",
  latest: "آخر ما بقي معك",
  wonFirst: "أخطأت فيها يوم تعلّمتها",
  eyeWrite: "اكتب ما تسمع",
  eyeLead: "اكتبها كاملة، وأولها أمامك",
  eyeComplete: "أكمل الحروف الصعبة",
  eyeChoose: "اختر الكلمة",
  eyeMeet: "كلمة جديدة",
  eyeMeaning: "ما معنى هذه الكلمة؟",
  eyeMatch: "طابِق الكلمة بمعناها",
  eyeCopy: "اكتبها وهي أمامك",
  copyHint: (n) =>
    n === 5
      ? "بعد الكلمات الخمس، تكتبها من الذاكرة"
      : n === 1
        ? "بعدها، تكتبها من الذاكرة"
        : "بعد هذه الكلمات، تكتبها من الذاكرة",
  copiedAll: (n) =>
    n === 1
      ? "كتبتها، والآن تختفي"
      : n === 2
        ? "كتبتهما، والآن تختفيان"
        : "كتبتها كلها، والآن تختفي",
  eyeExam: "اختبار الكتابة",
  eyeStageExam: (stage) => `اختبار المرحلة ${stage}`,
  eyeLetters: "تصحيح: رتّب حروفها، ثم اكتبها",
  eyeAgain: "اكتبها من جديد",
  eyeAgainNow: "اكتبها الآن من جديد",
  seenJustNow: "رأيتها قبل قليل",
  typeHere: "اكتب الكلمة",
  typeLetters: "اكتب الحروف الناقصة",
  helpLetter: "ساعدني بحرف",
  anotherLetter: "حرف آخر",
  showWord: "أرني الكلمة",
  confirm: "تأكيد",
  dontRemember: "لا أتذكّرها",
  next: "التالي",
  close: (n) => `قريب جداً: ${n === 1 ? "حرف واحد فقط" : "حرفان فقط"}`,
  fixHere: "أصلحها هنا، وتُحسب لك",
  lookAgain: "قريب، انظر إلى الحروف مرة أخرى",
  sameSense: (word) => `\u2068${word}\u2069 قريبة في المعنى`,
  startsWith: (letter) => `نريد الكلمة التي تبدأ بـ \u2068${letter}\u2069`,
  notThis: "ليست هذه، جرّب غيرها",
  alone: "تذكّرتها وحدك",
  slip: (n) => `تذكّرتها، وصحّحت ${n === 1 ? "حرفاً" : "حرفين"}`,
  helped: "كتبتها بمساعدة بسيطة",
  completed: "أكملتها",
  knewIt: "عرفتها",
  foundIt: "وجدتها",
  comesForLetters: "تعود بعد قليل لتكتب حروفها الصعبة",
  soonEasier: "لا بأس، تعود بعد قليل بسؤال أسهل",
  isBack: "رجعت إليك",
  kindMissed: "من عرف كلمة ثم نسيها، يستعيدها أسرع من أول مرة.",
  kindHelped: "المرة القادمة قد تكتبها بلا مساعدة.",
  kindPart: "المرة القادمة قد تكتبها كاملة.",
  fromMemory: "كتبتها من الذاكرة",
  corrected: "صحّحتها",
  fixLater: "لا بأس، تصحّحها بعد الاختبار",
  keptNow: (n) =>
    n >= 3 && n % 100 >= 3 && n % 100 <= 10 ? "كلمات بقيت معك حتى الآن" : "كلمة بقيت معك حتى الآن",
  keptPlus: (n) =>
    n === 1 ? "زادت كلمة اليوم" : n === 2 ? "زادت كلمتين اليوم" : `${n} منها اليوم`,
  coverLine: (n) =>
    n === 5 ? "كلماتك الخمس، من الذاكرة" : n === 1 ? "كلمتك، من الذاكرة" : "كلماتك، من الذاكرة",
  coverTitle: "اختبار الكتابة",
  start: "ابدأ",
  later: "لاحقاً",
  stopTitle: "محطة المراجعة",
  stageDone: (lessons, words) =>
    `أكملت ${ar3(lessons, "درساً", "درسين", "دروس", "درساً")} و${arWords(words)}`,
  stageTitle: (stage) => `اختبار المرحلة ${stage}`,
  stageLine: (n) => `${arWords(n)}: نصفها من الصوت، ونصفها في جمل`,
  stagePause: "يمكنك التوقف والإكمال متى أردت",
  stageGoOn: (n) => `بقيت لك ${ar3(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")}`,
  resume: "أكمل",
  examEnd: "نتيجة اختبار الكتابة",
  of: (n) => `من ${n}`,
  firstTime: "كلها من أول مرة",
  fixed: (n) =>
    n === 1
      ? "وكلمة صحّحتها وكتبتها"
      : n === 2
        ? "وكلمتان صحّحتهما وكتبتهما"
        : `و${n} صحّحتها وكتبتها`,
  ten: "راجع 10 كلمات",
  tenShort: "راجع 10 كلمات",
  nextLesson: "الدرس التالي",
  toWords: "العودة إلى الكلمات",
  examAgain: "أعد الاختبار",
  stopEnd: (back) => (back > 0 ? "رجعت إليك" : "كلها تعود إليك قريباً"),
  barWhole: "كتبتها كاملة وحدك",
  barPart: "أكملتها، أو بمساعدة",
  barSoon: "تعود إليك قريباً، بسؤال أسهل",
  goOnRoad: "أكمل الطريق",
  extraTitle: "مراجعة إضافية",
  stageEnd: (stage) => `نتيجة اختبار المرحلة ${stage}`,
  stageEndNote: (n) =>
    n === 100 ? "كلمات المرحلة المئة، كل مربع كلمة" : "كلمات المرحلة، كل مربع كلمة",
  squareIn: "بقيت معك",
  squareSoon: "تعود إليك قريباً",
  squareNew: "جديدة، دورها في الأيام القادمة",
  welcome: "أهلاً بعودتك",
  welcomeKnown: (n) =>
    `ما زلت تتذكّر نحو {n} من ${n} ${n % 100 >= 3 && n % 100 <= 10 ? "كلمات" : "كلمة"}`,
  welcomeNote: "نبدأ بثلاث كلمات تعرفها جيداً",
  head: (learned, kept) =>
    `${ar3(learned, "كلمة تعلّمتها", "كلمتان تعلّمتهما", "كلمات تعلّمتها", "كلمة تعلّمتها")} · ${kept} بقيت معك`,
  opensAfter: (n) => `تنفتح بعد الدرس ${n}`,
  whenYouLike: "تنتظرك متى أردت",
  trialOpen: "مفتوحة لك للتجربة",
  trialGo: "جرّبها الآن",
  trialNote: "هذه تجربة لك وحدك: لا يُحفظ منها شيء",
  examOpens: "ينفتح بعد آخر درس في المرحلة",
  examWaits: "ينتظرك متى أردت",
  stopAgain: "أعد المحطة",
  keptShort: (n) => `${n} بقيت معك`,
  score: (right, total) => `${right} من ${total}`,
  stageEndPlace: (stage) => `نهاية المرحلة ${stage}`,
  stageKept: (kept, total) => `${kept} من ${total} كلمة بقيت معك`,
  mine: "كلماتي",
  monthAgo: (n) => `قبل شهر كانت ${n}`,
  learnedAll: (n) =>
    `من ${ar3(n, "كلمة تعلّمتها", "كلمتين تعلّمتهما", "كلمات تعلّمتها", "كلمة تعلّمتها")}`,
  fromMistake: "من الخطأ إلى الحفظ",
  wonFrom: (from, days) =>
    `${from === "miss" ? "نسيتها" : "احتجت مساعدة"} ${days < 1 ? "اليوم" : `قبل ${arSpan(days)}`}`,
  wonNow: (days) => `كتبتها وحدك بعد ${arSpan(days)}`,
  empty: "هنا تظهر الكلمات التي تكتبها وحدك بعد 3 أيام أو أكثر من تعلّمها.",
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const EN_UNITS: Record<Unit, [string, string]> = {
  day: ["day", "days"],
  week: ["week", "weeks"],
  month: ["month", "months"],
  year: ["year", "years"],
};
const enSpan = (days: number) => {
  const { unit, n } = spanOf(days);
  return plural(n, ...EN_UNITS[unit]);
};

const EN: FinalStrings = {
  warm: "Warm-up",
  warmLine: (n, lesson) => `${plural(n, "word", "words")} you know, then lesson ${lesson}`,
  eyeWarmAgain: "Before the end: a word from the warm-up",
  learnedAgo: (days) => (days < 1 ? "Seen today" : `Learned ${enSpan(days)} ago`),
  missedInLesson: "No problem, you'll write it again at the end of the lesson",
  missedInStop: "No problem, you'll write it again before the end",
  anotherDay: "It comes back to you another day",
  thisIsIt: "No problem, this is how it is written",
  stayed: "It stayed with you",
  stayedNow: (days, missedFirst) =>
    `${missedFirst ? "You missed it the day you learned it," : `You learned it ${enSpan(days)} ago,`}\nand today you wrote it by yourself`,
  countNow: (n) => `Now {n} ${n === 1 ? "word" : "words"}`,
  partDone: (part) => `You finished part ${part}`,
  stopLine: (n) =>
    `${plural(n, "word", "words")} from your lessons,\nand the hard ones made easier`,
  keptAfter: (n, today) =>
    `{n} ${n === 1 ? "word has" : "words have"} stayed with you${today === 0 ? "" : `, ${today} of them today`}`,
  lesson: (n) => `Lesson ${n}`,
  lessonWarm: (old, fresh) => `${old} to warm up, then ${fresh} new`,
  lessonFresh: (lesson, fresh) => `Lesson ${lesson} · ${plural(fresh, "new word", "new words")}`,
  words: (n) => plural(n, "word", "words"),
  keptHere: (n) => `${n === 1 ? "word has" : "words have"} stayed with you`,
  rowKept: "Stayed with you",
  rowComing: "Their turn comes",
  latest: "The last to stay with you",
  wonFirst: "Missed the day you learned it",
  eyeWrite: "Type what you hear",
  eyeLead: "Type all of it, its start is there",
  eyeComplete: "Fill in the hard letters",
  eyeChoose: "Choose the word",
  eyeMeet: "A new word",
  eyeMeaning: "What does this word mean?",
  eyeMatch: "Match each word with its meaning",
  eyeCopy: "Write it while you see it",
  copyHint: (n) =>
    n === 1 ? "Then you write it from memory" : `Then you write all ${n} from memory`,
  copiedAll: (n) =>
    n === 1 ? "You wrote it. Now it disappears" : "You wrote them all. Now they disappear",
  eyeExam: "Writing exam",
  eyeStageExam: (stage) => `Stage ${stage} exam`,
  eyeLetters: "Fix it: put its letters in order, then type it",
  eyeAgain: "Type it again",
  eyeAgainNow: "Now type it again",
  seenJustNow: "You saw it a moment ago",
  typeHere: "Type the word",
  typeLetters: "Type the missing letters",
  helpLetter: "Give me a letter",
  anotherLetter: "Another letter",
  showWord: "Show the word",
  confirm: "Check",
  dontRemember: "I don't remember",
  next: "Next",
  close: (n) => `Very close: just ${n === 1 ? "one letter" : "two letters"}`,
  fixHere: "Fix it here, and it counts",
  lookAgain: "Close, look at the letters again",
  sameSense: (word) => `“${word}” is close in meaning`,
  startsWith: (letter) => `The word we want starts with “${letter}”`,
  notThis: "Not this one, try another",
  alone: "You remembered it by yourself",
  slip: (n) => `You remembered it and fixed ${n === 1 ? "a letter" : "two letters"}`,
  helped: "You wrote it with a little help",
  completed: "You completed it",
  knewIt: "You knew it",
  foundIt: "You found it",
  comesForLetters: "It comes back in a moment for its hard letters",
  soonEasier: "No problem, it comes back soon as an easier question",
  isBack: "It's back with you",
  kindMissed: "A word you once knew comes back faster than the first time.",
  kindHelped: "Next time you may write it without help.",
  kindPart: "Next time you may write all of it.",
  fromMemory: "Written from memory",
  corrected: "You fixed it",
  fixLater: "No problem, you'll fix it after the exam",
  keptNow: (n) => `${n === 1 ? "word has" : "words have"} stayed with you so far`,
  keptPlus: (n) => (n < 3 ? `+${n} today` : `${n} of them today`),
  coverLine: (n) => (n === 1 ? "Your word, from memory" : `Your ${n} words, from memory`),
  coverTitle: "Writing exam",
  start: "Start",
  later: "Later",
  stopTitle: "Review stop",
  stageDone: (lessons, words) =>
    `You finished ${plural(lessons, "lesson", "lessons")} and ${plural(words, "word", "words")}`,
  stageTitle: (stage) => `Stage ${stage} exam`,
  stageLine: (n) => `${plural(n, "word", "words")}: half from their sound, half in sentences`,
  stagePause: "You can stop and go on whenever you like",
  stageGoOn: (n) => `${plural(n, "word", "words")} left`,
  resume: "Go on",
  examEnd: "Writing exam result",
  of: (n) => `of ${n}`,
  firstTime: "All of them the first time",
  fixed: (n) => (n === 1 ? "And one you fixed and wrote" : `And ${n} you fixed and wrote`),
  ten: "Review 10 words",
  tenShort: "Review 10",
  nextLesson: "Next lesson",
  toWords: "Back to the words",
  examAgain: "Exam again",
  stopEnd: (back) =>
    back === 0
      ? "They all come back to you soon"
      : back === 1
        ? "is back with you"
        : "are back with you",
  barWhole: "written whole, by yourself",
  barPart: "completed, or with help",
  barSoon: "come back soon, made easier",
  goOnRoad: "Continue the road",
  extraTitle: "Extra review",
  stageEnd: (stage) => `Stage ${stage} exam result`,
  stageEndNote: (n) => `The stage's ${n} words, each square is a word`,
  squareIn: "stayed with you",
  squareSoon: "come back to you soon",
  squareNew: "new, their turn is in the next days",
  welcome: "Welcome back",
  welcomeKnown: (n) => `You still remember about {n} of ${plural(n, "word", "words")}`,
  welcomeNote: "We start with words you know well",
  head: (learned, kept) => `${plural(learned, "word", "words")} learned · ${kept} stayed with you`,
  opensAfter: (n) => `Opens after lesson ${n}`,
  whenYouLike: "Ready whenever you are",
  trialOpen: "Open for you to try",
  trialGo: "Try it now",
  trialNote: "A trial for you alone: nothing of it is saved",
  examOpens: "Opens after the last lesson of the stage",
  examWaits: "Waits for you, whenever you like",
  stopAgain: "Do the stop again",
  keptShort: (n) => `${n} stayed`,
  score: (right, total) => `${right} of ${total}`,
  stageEndPlace: (stage) => `End of stage ${stage}`,
  stageKept: (kept, total) => `${kept} of ${plural(total, "word", "words")} stayed with you`,
  mine: "My words",
  monthAgo: (n) => `A month ago: ${n}`,
  learnedAll: (n) => `of ${plural(n, "word", "words")} learned`,
  fromMistake: "From mistake to memory",
  wonFrom: (from, days) =>
    `${from === "miss" ? "Forgotten" : "Needed help"} ${days < 1 ? "today" : `${enSpan(days)} ago`}`,
  wonNow: (days) => `Then written by yourself after ${enSpan(days)}`,
  empty: "Words you write by yourself 3 or more days after learning them show up here.",
};

const ES_UNITS: Record<Unit, [string, string]> = {
  day: ["día", "días"],
  week: ["semana", "semanas"],
  month: ["mes", "meses"],
  year: ["año", "años"],
};
const esSpan = (days: number) => {
  const { unit, n } = spanOf(days);
  return plural(n, ...ES_UNITS[unit]);
};

const ES: FinalStrings = {
  warm: "Calentamiento",
  warmLine: (n, lesson) =>
    `${plural(n, "palabra", "palabras")} que ya sabes, y luego la lección ${lesson}`,
  eyeWarmAgain: "Antes de terminar: una palabra del calentamiento",
  learnedAgo: (days) => (days < 1 ? "Vista hoy" : `La aprendiste hace ${esSpan(days)}`),
  missedInLesson: "No pasa nada, la escribes otra vez al final de la lección",
  missedInStop: "No pasa nada, la escribes otra vez antes de terminar",
  anotherDay: "Vuelve a ti otro día",
  thisIsIt: "No pasa nada, así se escribe",
  stayed: "Sigue contigo",
  stayedNow: (days, missedFirst) =>
    `${missedFirst ? "La fallaste el día que la aprendiste," : `La aprendiste hace ${esSpan(days)},`}\ny hoy la escribiste sin ayuda`,
  countNow: (n) => `Ya son {n} ${n === 1 ? "palabra" : "palabras"}`,
  partDone: (part) => `Has terminado la parte ${part}`,
  stopLine: (n) =>
    `${plural(n, "palabra", "palabras")} de tus lecciones,\ny las difíciles, más fáciles`,
  keptAfter: (n, today) =>
    `{n} ${n === 1 ? "palabra sigue" : "palabras siguen"} contigo${today === 0 ? "" : `, ${today} de hoy`}`,
  lesson: (n) => `Lección ${n}`,
  lessonWarm: (old, fresh) =>
    `${old} para calentar, luego ${fresh} ${fresh === 1 ? "nueva" : "nuevas"}`,
  lessonFresh: (lesson, fresh) =>
    `Lección ${lesson} · ${plural(fresh, "palabra nueva", "palabras nuevas")}`,
  words: (n) => plural(n, "palabra", "palabras"),
  keptHere: (n) => (n === 1 ? "palabra sigue contigo" : "palabras siguen contigo"),
  rowKept: "Siguen contigo",
  rowComing: "Ya les tocará",
  latest: "Las últimas que se quedaron",
  wonFirst: "La fallaste el día que la aprendiste",
  eyeWrite: "Escribe lo que oyes",
  eyeLead: "Escríbela entera, ya tienes el principio",
  eyeComplete: "Completa las letras difíciles",
  eyeChoose: "Elige la palabra",
  eyeMeet: "Palabra nueva",
  eyeMeaning: "¿Qué significa esta palabra?",
  eyeMatch: "Une cada palabra con su significado",
  eyeCopy: "Escríbela mientras la ves",
  copyHint: (n) =>
    n === 1 ? "Luego la escribes de memoria" : `Luego escribes las ${n} de memoria`,
  copiedAll: (n) =>
    n === 1 ? "La escribiste. Ahora desaparece" : "Las escribiste todas. Ahora desaparecen",
  eyeExam: "Examen de escritura",
  eyeStageExam: (stage) => `Examen de la etapa ${stage}`,
  eyeLetters: "Corrige: ordena sus letras y luego escríbela",
  eyeAgain: "Escríbela otra vez",
  eyeAgainNow: "Ahora escríbela otra vez",
  seenJustNow: "La viste hace un momento",
  typeHere: "Escribe la palabra",
  typeLetters: "Escribe las letras que faltan",
  helpLetter: "Dame una letra",
  anotherLetter: "Otra letra",
  showWord: "Ver la palabra",
  confirm: "Comprobar",
  dontRemember: "No la recuerdo",
  next: "Siguiente",
  close: (n) => `Muy cerca: solo ${n === 1 ? "una letra" : "dos letras"}`,
  fixHere: "Corrígela aquí y te cuenta",
  lookAgain: "Casi, mira las letras otra vez",
  sameSense: (word) => `«${word}» significa algo parecido`,
  startsWith: (letter) => `La palabra que buscamos empieza por «${letter}»`,
  notThis: "Esta no, prueba otra",
  alone: "La recordaste sin ayuda",
  slip: (n) => `La recordaste y corregiste ${n === 1 ? "una letra" : "dos letras"}`,
  helped: "La escribiste con un poco de ayuda",
  completed: "La completaste",
  knewIt: "La sabías",
  foundIt: "La encontraste",
  comesForLetters: "Vuelve en un momento para sus letras difíciles",
  soonEasier: "No pasa nada, vuelve pronto con una pregunta más fácil",
  isBack: "Ha vuelto contigo",
  kindMissed: "Una palabra que ya sabías se recupera más rápido que la primera vez.",
  kindHelped: "La próxima vez quizá la escribas sin ayuda.",
  kindPart: "La próxima vez quizá la escribas entera.",
  fromMemory: "Escrita de memoria",
  corrected: "La corregiste",
  fixLater: "No pasa nada, la corriges después del examen",
  keptNow: (n) =>
    n === 1 ? "palabra sigue contigo hasta ahora" : "palabras siguen contigo hasta ahora",
  keptPlus: (n) => (n < 3 ? `+${n} hoy` : `${n} de ellas hoy`),
  coverLine: (n) => (n === 1 ? "Tu palabra, de memoria" : `Tus ${n} palabras, de memoria`),
  coverTitle: "Examen de escritura",
  start: "Empezar",
  later: "Más tarde",
  stopTitle: "Parada de repaso",
  stageDone: (lessons, words) =>
    `Has terminado ${plural(lessons, "lección", "lecciones")} y ${plural(words, "palabra", "palabras")}`,
  stageTitle: (stage) => `Examen de la etapa ${stage}`,
  stageLine: (n) =>
    `${plural(n, "palabra", "palabras")}: la mitad por su sonido, la mitad en frases`,
  stagePause: "Puedes parar y seguir cuando quieras",
  stageGoOn: (n) => (n === 1 ? "Te queda 1 palabra" : `Te quedan ${n} palabras`),
  resume: "Seguir",
  examEnd: "Resultado del examen",
  of: (n) => `de ${n}`,
  firstTime: "Todas a la primera",
  fixed: (n) =>
    n === 1 ? "Y una que corregiste y escribiste" : `Y ${n} que corregiste y escribiste`,
  ten: "Repasar 10 palabras",
  tenShort: "Repasar 10",
  nextLesson: "Siguiente lección",
  toWords: "Volver a las palabras",
  examAgain: "Repetir examen",
  stopEnd: (back) =>
    back === 0
      ? "Todas vuelven a ti pronto"
      : back === 1
        ? "ha vuelto contigo"
        : "han vuelto contigo",
  barWhole: "escritas enteras, sin ayuda",
  barPart: "completadas, o con ayuda",
  barSoon: "vuelven pronto, más fáciles",
  goOnRoad: "Seguir el camino",
  extraTitle: "Repaso extra",
  stageEnd: (stage) => `Resultado de la etapa ${stage}`,
  stageEndNote: (n) => `Las ${n} palabras de la etapa, cada cuadro es una palabra`,
  squareIn: "siguen contigo",
  squareSoon: "vuelven a ti pronto",
  squareNew: "nuevas, les toca en los próximos días",
  welcome: "Qué bueno verte otra vez",
  welcomeKnown: (n) => `Todavía recuerdas unas {n} de ${plural(n, "palabra", "palabras")}`,
  welcomeNote: "Empezamos con palabras que sabes bien",
  head: (learned, kept) =>
    `${plural(learned, "palabra aprendida", "palabras aprendidas")} · ${kept} siguen contigo`,
  opensAfter: (n) => `Se abre después de la lección ${n}`,
  whenYouLike: "Te espera cuando quieras",
  trialOpen: "Abierta para que la pruebes",
  trialGo: "Pruébala ahora",
  trialNote: "Una prueba solo para ti: no se guarda nada",
  examOpens: "Se abre tras la última lección de la etapa",
  examWaits: "Te espera, cuando quieras",
  stopAgain: "Repetir la parada",
  keptShort: (n) => `${n} se quedaron`,
  score: (right, total) => `${right} de ${total}`,
  stageEndPlace: (stage) => `Fin de la etapa ${stage}`,
  stageKept: (kept, total) => `${kept} de ${plural(total, "palabra", "palabras")} siguen contigo`,
  mine: "Mis palabras",
  monthAgo: (n) => `Hace un mes: ${n}`,
  learnedAll: (n) => `de ${n} palabras aprendidas`,
  fromMistake: "Del error a la memoria",
  wonFrom: (from, days) =>
    `${from === "miss" ? "La olvidaste" : "Necesitaste ayuda"} ${days < 1 ? "hoy" : `hace ${esSpan(days)}`}`,
  wonNow: (days) => `Luego la escribiste sin ayuda, ${esSpan(days)} después`,
  empty: "Aquí aparecen las palabras que escribes sin ayuda 3 días o más después de aprenderlas.",
};

const TR_UNITS: Record<Unit, string> = { day: "gün", week: "hafta", month: "ay", year: "yıl" };
const trSpan = (days: number) => {
  const { unit, n } = spanOf(days);
  return `${n} ${TR_UNITS[unit]}`;
};

const TR: FinalStrings = {
  warm: "Isınma",
  warmLine: (n, lesson) => `Bildiğin ${n} kelime, sonra ${lesson}. ders`,
  eyeWarmAgain: "Bitmeden önce: ısınmadan bir kelime",
  learnedAgo: (days) => (days < 1 ? "Bugün gördün" : `${trSpan(days)} önce öğrendin`),
  missedInLesson: "Sorun değil, dersin sonunda yeniden yazarsın",
  missedInStop: "Sorun değil, bitmeden önce yeniden yazarsın",
  anotherDay: "Başka bir gün sana döner",
  thisIsIt: "Sorun değil, böyle yazılır",
  stayed: "Sende kaldı",
  stayedNow: (days, missedFirst) =>
    `${missedFirst ? "Öğrendiğin gün yanlış yazmıştın," : `${trSpan(days)} önce öğrendin,`}\nbugün kendin yazdın`,
  countNow: () => "Şimdi {n} kelime",
  partDone: (part) => `${part}. bölümü bitirdin`,
  stopLine: (n) => `Derslerinden ${n} kelime,\nzor olanlar kolaylaştırıldı`,
  keptAfter: (_n, today) => `{n} kelime sende kaldı${today === 0 ? "" : `, ${today} tanesi bugün`}`,
  lesson: (n) => `${n}. ders`,
  lessonWarm: (old, fresh) => `Isınma için ${old}, sonra ${fresh} yeni`,
  lessonFresh: (lesson, fresh) => `${lesson}. ders · ${fresh} yeni kelime`,
  words: (n) => `${n} kelime`,
  keptHere: () => "kelime sende kaldı",
  rowKept: "Sende kaldı",
  rowComing: "Sırası gelecek",
  latest: "En son sende kalanlar",
  wonFirst: "Öğrendiğin gün yanlış yazmıştın",
  eyeWrite: "Duyduğunu yaz",
  eyeLead: "Tamamını yaz, başı hazır",
  eyeComplete: "Zor harfleri tamamla",
  eyeChoose: "Kelimeyi seç",
  eyeMeet: "Yeni kelime",
  eyeMeaning: "Bu kelime ne demek?",
  eyeMatch: "Kelimeyi anlamıyla eşleştir",
  eyeCopy: "Görürken yaz",
  copyHint: (n) =>
    n === 1 ? "Sonra onu ezberden yazarsın" : `Sonra ${n} kelimeyi ezberden yazarsın`,
  copiedAll: (n) => (n === 1 ? "Yazdın, şimdi kayboluyor" : "Hepsini yazdın, şimdi kayboluyorlar"),
  eyeExam: "Yazma sınavı",
  eyeStageExam: (stage) => `${stage}. aşama sınavı`,
  eyeLetters: "Düzelt: harflerini sırala, sonra yaz",
  eyeAgain: "Yeniden yaz",
  eyeAgainNow: "Şimdi yeniden yaz",
  seenJustNow: "Az önce gördün",
  typeHere: "Kelimeyi yaz",
  typeLetters: "Eksik harfleri yaz",
  helpLetter: "Bir harf ver",
  anotherLetter: "Bir harf daha",
  showWord: "Kelimeyi göster",
  confirm: "Kontrol et",
  dontRemember: "Hatırlamıyorum",
  next: "Sonraki",
  close: (n) => `Çok yakın: yalnızca ${n === 1 ? "bir" : "iki"} harf`,
  fixHere: "Burada düzelt, sayılır",
  lookAgain: "Yaklaştın, harflere yeniden bak",
  sameSense: (word) => `“${word}” anlamca yakın`,
  startsWith: (letter) => `Aradığımız kelime “${letter}” ile başlıyor`,
  notThis: "Bu değil, başkasını dene",
  alone: "Kendin hatırladın",
  slip: (n) => `Hatırladın ve ${n === 1 ? "bir harfi" : "iki harfi"} düzelttin`,
  helped: "Küçük bir yardımla yazdın",
  completed: "Tamamladın",
  knewIt: "Bildin",
  foundIt: "Buldun",
  comesForLetters: "Birazdan zor harfleri için geri gelir",
  soonEasier: "Sorun değil, birazdan daha kolay bir soruyla döner",
  isBack: "Sana geri döndü",
  kindMissed: "Bir kez bilinen kelime, ilk seferden daha hızlı geri gelir.",
  kindHelped: "Bir dahaki sefere yardımsız yazabilirsin.",
  kindPart: "Bir dahaki sefere tamamını yazabilirsin.",
  fromMemory: "Ezberden yazdın",
  corrected: "Düzelttin",
  fixLater: "Sorun değil, sınavdan sonra düzeltirsin",
  keptNow: () => "kelime şimdiye kadar sende kaldı",
  keptPlus: (n) => (n < 3 ? `Bugün +${n}` : `${n} tanesi bugün`),
  coverLine: (n) => (n === 1 ? "Kelimen, ezberden" : `${n} kelimen, ezberden`),
  coverTitle: "Yazma sınavı",
  start: "Başla",
  later: "Sonra",
  stopTitle: "Tekrar durağı",
  stageDone: (lessons, words) => `${lessons} ders ve ${words} kelime bitti`,
  stageTitle: (stage) => `${stage}. aşama sınavı`,
  stageLine: (n) => `${n} kelime: yarısı sesinden, yarısı cümlede`,
  stagePause: "İstediğin zaman durup devam edebilirsin",
  stageGoOn: (n) => `${n} kelime kaldı`,
  resume: "Devam et",
  examEnd: "Yazma sınavı sonucu",
  of: (n) => `/ ${n}`,
  firstTime: "Hepsi ilk seferde",
  fixed: (n) => `Ve ${n} kelimeyi düzeltip yazdın`,
  ten: "10 kelime tekrar et",
  tenShort: "10 tekrar",
  nextLesson: "Sonraki ders",
  toWords: "Kelimelere dön",
  examAgain: "Sınavı tekrarla",
  stopEnd: (back) => (back > 0 ? "sana geri döndü" : "Hepsi yakında sana döner"),
  barWhole: "tamamını kendin yazdın",
  barPart: "tamamladın ya da yardım aldın",
  barSoon: "yakında daha kolay döner",
  goOnRoad: "Yola devam et",
  extraTitle: "Ek tekrar",
  stageEnd: (stage) => `${stage}. aşama sınavı sonucu`,
  stageEndNote: (n) => `Aşamanın ${n} kelimesi, her kare bir kelime`,
  squareIn: "sende kaldı",
  squareSoon: "yakında sana döner",
  squareNew: "yeni, sırası önümüzdeki günlerde",
  welcome: "Yeniden hoş geldin",
  welcomeKnown: (n) => `${n} kelimeden yaklaşık {n} tanesini hâlâ hatırlıyorsun`,
  welcomeNote: "İyi bildiğin kelimelerle başlıyoruz",
  head: (learned, kept) => `${learned} kelime öğrendin · ${kept} sende kaldı`,
  opensAfter: (n) => `${n}. dersten sonra açılır`,
  whenYouLike: "İstediğin zaman seni bekler",
  trialOpen: "Denemen için açık",
  trialGo: "Şimdi dene",
  trialNote: "Yalnızca senin için bir deneme: hiçbir şey kaydedilmez",
  examOpens: "Aşamanın son dersinden sonra açılır",
  examWaits: "İstediğin zaman seni bekliyor",
  stopAgain: "Durağı tekrarla",
  keptShort: (n) => `${n} kaldı`,
  score: (right, total) => `${right} / ${total}`,
  stageEndPlace: (stage) => `${stage}. aşamanın sonu`,
  stageKept: (kept, total) => `${total} kelimeden ${kept} tanesi sende kaldı`,
  mine: "Kelimelerim",
  monthAgo: (n) => `Bir ay önce: ${n}`,
  learnedAll: (n) => `öğrendiğin ${n} kelimeden`,
  fromMistake: "Hatadan hafızaya",
  wonFrom: (from, days) =>
    `${days < 1 ? "Bugün" : `${trSpan(days)} önce`} ${from === "miss" ? "unutmuştun" : "yardım aldın"}`,
  wonNow: (days) => `Sonra ${trSpan(days)} sonra kendin yazdın`,
  empty: "Öğrendikten 3 gün veya daha sonra kendin yazdığın kelimeler burada görünür.",
};

const ALL: Record<SupportLocale, FinalStrings> = { ar: AR, es: ES, tr: TR };

/** English is what a learner with no support language reads. */
export const finalStrings = (locale: SupportLocale | null): FinalStrings =>
  locale ? ALL[locale] : EN;
