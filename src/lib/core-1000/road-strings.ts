import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words road of the phone's Home (permission wordsOneRoad), in Modern Standard Arabic, as in
 * reports/words-link-mockup-2026-12-20/map.html.
 */
const AR = {
  understand: (pct: string) => `تفهم ${pct} من كلمات قصصنا`,
  boxLine: (from: number, to: number, words: number) =>
    `المراحل ${from}–${to} · ${words} كلمة في هذا المستوى`,
  stageBanner: (n: number, title: string) => `المرحلة ${n} · ${title}`,
  stageMeta: "100 كلمة · 20 مجموعة",
  skippedMeta: "تجاوزتها: سهلة عليك، ولم تدرسها بالتفصيل",
  premium: "للمشتركين",
  stationDone: "أتممته ✓",
  stationKnow: (known: number, total: number) => `تعرف ${known} من ${total}`,
  stationAfter: (set: number) => `بعد المجموعة ${set}`,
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
};

export type RoadStrings = typeof AR;

const EN: RoadStrings = {
  understand: (pct: string) => `You understand ${pct} of the words in our stories`,
  boxLine: (from: number, to: number, words: number) =>
    `Stages ${from}–${to} · ${words} words at this level`,
  stageBanner: (n: number, title: string) => `Stage ${n} · ${title}`,
  stageMeta: "100 words · 20 sets",
  skippedMeta: "Skipped: easy for you, not studied in detail",
  premium: "Premium",
  stationDone: "Done ✓",
  stationKnow: (known: number, total: number) => `You know ${known} of ${total}`,
  stationAfter: (set: number) => `After set ${set}`,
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
};

export function roadStrings(locale: SupportLocale | null | undefined): RoadStrings {
  return locale === "ar" ? AR : EN;
}
