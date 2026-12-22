import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words road of the phone's Home (permission wordsOneRoad), in Modern Standard Arabic, as in
 * reports/words-link-mockup-2026-12-20/map.html.
 */
const AR = {
  understand: (pct: string) => `تفهم ${pct} من كلمات قصصنا`,
  stageMeta: "100 كلمة · 20 مجموعة",
  premium: "للمشتركين",
  stationDone: "أتممته ✓",
  stationTitle: (title: string) => `محطة «${title}»`,
  stationSub: (total: number, stage: number) => `${total} كلمة · بجانب المرحلة ${stage}`,
  stationSubOther: (total: number) => `${total} كلمة · من مواضيع هذا المستوى`,
  legendKnown: (n: number) => `${n} تعرفها`,
  legendLater: (n: number) => `${n} في مرحلة لاحقة`,
  legendOwn: (n: number) => `${n} خاصة بالموضوع`,
  stationNote: (fresh: number, known: number, groups: number) =>
    known === 0
      ? `المحطة تعلّمك كلماتها الـ${fresh} في ${groups} ${groups === 1 ? "مجموعة" : groups === 2 ? "مجموعتين" : "مجموعات"}.`
      : `المحطة تعلّمك الـ${fresh} التي لا تعرفها فقط، في ${groups} ${groups === 1 ? "مجموعة" : groups === 2 ? "مجموعتين" : "مجموعات"}. ${known === 1 ? "الكلمة المعروفة لا تعود" : `الـ${known} المعروفة لا تعود`} إلا في المراجعة.`,
  stationAllKnown: "تعرف كلمات هذه المحطة كلها. يمكنك مراجعتها متى شئت.",
  stationGo: (groups: number) =>
    `ابدأ المحطة · ${groups} ${groups === 1 ? "مجموعة" : groups === 2 ? "مجموعتين" : "مجموعات"}`,
  stationReview: "راجع المحطة",
  stationLocked: "افتح جميع دروس البريميوم",
  others: "مواضيع أخرى في هذا المستوى",
  grammar: "قواعد",
  placeAgain: "أعد اختبار المستوى",
  close: "إغلاق",
  quickCheck: "تحقّق سريع",
  jump: "اختبار القفز",
  easyTitle: "تبدو هذه المرحلة سهلة عليك",
  easyNote: (n: number) =>
    `أصبت في أكثر من 90% من جولتيك الأخيرتين. إن شئت، اختبر نفسك في 10 كلمات من المرحلة ${n}: إذا أصبت 9 حُسبت لك وانتقلت إلى ما بعدها.`,
  easyGo: "اختبار القفز",
  easyStay: "أكمل المرحلة كما هي",
  // Permission levelTest: a stage the test counted is said as skipped, never as finished.
  aboutUnderstand: (pct: string) => `تفهم نحو ${pct} من كلمات قصصنا`,
  box: { here: "أنت هنا", later: "لاحقاً", done: "أتممته", skipped: "تجاوزته" },
  rowTitle: (n: number, title: string) => `المرحلة ${n}: ${title}`,
  rowSkipped: (learned: number) =>
    learned > 0 ? `» تجاوزتها بالاختبار · درست منها ${learned}` : "» تجاوزتها بالاختبار",
  rowDone: "أتممتها",
  rowMine: "مرحلتك الآن",
  rowLater: "100 كلمة",
  rowCheck: "تحقّق",
  skippedHint:
    "لم تدرس هذه المراحل، لكن اختبارك أظهر أنك تعرف أغلب كلماتها. افتح أي مرحلة، أو تحقّق منها بعشر كلمات.",
  stationSkipped: "تجاوزته",
  // The phone's road (reports/words-map-mockup-2026-12-22): one road of ten stages that opens on the learner's set.
  stage: (n: number) => `المرحلة ${n}`,
  stageOf: (n: number, total: number) => `المرحلة ${n} من ${total}`,
  startFirst: "ابدأ أول كلماتك",
  allLearned: "أكملت الطريق كله",
  fromStage: (n: number) => `المرحلة ${n} وما بعدها`,
  stageSkipped: "» تجاوزتها بالاختبار",
  partSkipped: "» تجاوزته بالاختبار",
  partCount: (n: number) => `${n} أجزاء`,
  partDone: "أكملته",
  freeWords: "أول 5 كلمات مجانية",
  yourPlace: "موضعك",
  extraTopic: "موضوع إضافي",
  setSub: (part: string, stage: number) => `${part} · المرحلة ${stage}`,
  listSub: (words: number, stage: number) => `${words} كلمة · المرحلة ${stage}`,
  skipNote: "تجاوزت هذا الجزء بالاختبار ولم تدرسه. يمكنك دراسته متى شئت، ومكانك لا يتغيّر.",
  openNote: "لم تصله بعد.",
  study: "ادرس هذا الجزء",
  goMine: "اذهب إلى موضعك",
};

export type RoadStrings = typeof AR;

const EN: RoadStrings = {
  understand: (pct: string) => `You understand ${pct} of the words in our stories`,
  stageMeta: "100 words · 20 sets",
  premium: "Premium",
  stationDone: "Done ✓",
  stationTitle: (title: string) => `Station: ${title}`,
  stationSub: (total: number, stage: number) => `${total} words · beside stage ${stage}`,
  stationSubOther: (total: number) => `${total} words · a topic of this level`,
  legendKnown: (n: number) => `${n} you know`,
  legendLater: (n: number) => `${n} in a later stage`,
  legendOwn: (n: number) => `${n} of the topic only`,
  stationNote: (fresh: number, known: number, groups: number) =>
    known === 0
      ? `The station teaches its ${fresh} words in ${groups} set${groups === 1 ? "" : "s"}.`
      : `The station teaches only the ${fresh} you do not know, in ${groups} set${groups === 1 ? "" : "s"}. The ${known} you know come back only in review.`,
  stationAllKnown: "You know every word of this station. Review it whenever you like.",
  stationGo: (groups: number) => `Start the station · ${groups} set${groups === 1 ? "" : "s"}`,
  stationReview: "Review the station",
  stationLocked: "Unlock every Premium lesson",
  others: "Other topics at this level",
  grammar: "Grammar",
  placeAgain: "Take the level check again",
  close: "Close",
  quickCheck: "Quick check",
  jump: "Jump test",
  easyTitle: "This stage looks easy for you",
  easyNote: (n: number) =>
    `Over 90% right in your last two rounds. If you like, try 10 words of stage ${n}: 9 right counts it and moves you on.`,
  easyGo: "Jump test",
  easyStay: "Keep going here",
  aboutUnderstand: (pct: string) => `You understand about ${pct} of the words in our stories`,
  box: { here: "You are here", later: "Later", done: "Done", skipped: "Skipped" },
  rowTitle: (n: number, title: string) => `Stage ${n}: ${title}`,
  rowSkipped: (learned: number) =>
    learned > 0 ? `» Skipped by the test · ${learned} studied` : "» Skipped by the test",
  rowDone: "Finished",
  rowMine: "Your stage now",
  rowLater: "100 words",
  rowCheck: "Check",
  skippedHint:
    "You have not studied these stages, but your test showed you know most of their words. Open any stage, or check it with ten words.",
  stationSkipped: "Skipped",
  stage: (n: number) => `Stage ${n}`,
  stageOf: (n: number, total: number) => `Stage ${n} of ${total}`,
  startFirst: "Start your first words",
  allLearned: "You finished the whole road",
  fromStage: (n: number) => `Stage ${n} and on`,
  stageSkipped: "» Skipped by the test",
  partSkipped: "» Skipped by the test",
  partCount: (n: number) => `${n} parts`,
  partDone: "Finished",
  freeWords: "First 5 words free",
  yourPlace: "Your place",
  extraTopic: "Extra topic",
  setSub: (part: string, stage: number) => `${part} · stage ${stage}`,
  listSub: (words: number, stage: number) => `${words} words · stage ${stage}`,
  skipNote:
    "The test skipped this part and you have not studied it. Study it whenever you like; your place does not change.",
  openNote: "You have not reached it yet.",
  study: "Study this part",
  goMine: "Go to your place",
};

export function roadStrings(locale: SupportLocale | null | undefined): RoadStrings {
  return locale === "ar" ? AR : EN;
}
