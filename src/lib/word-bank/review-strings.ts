import type { SupportLocale } from "@/lib/i18n/locales";

/** «مراجعة اليوم» (permission wordsReview), as in reports/words-review-fsrs-mockup-2026-12-21. */

/** A counted Arabic noun: one, two, 3-10, 11 and more. */
function arCount(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  const rest = n % 100;
  return `${n} ${rest >= 3 && rest <= 10 ? few : many}`;
}

const arDays = (n: number) => arCount(n, "يوم", "يومين", "أيام", "يومًا");
const arWords = (n: number) => arCount(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة");

/** Days ahead said the way people say them: days, then weeks, months, a year. */
function split(days: number): { n: number; unit: "day" | "week" | "month" | "year" } {
  if (days < 14) return { n: days, unit: "day" };
  if (days < 26) return { n: Math.round(days / 7), unit: "week" };
  if (days < 345) return { n: Math.max(1, Math.round(days / 30)), unit: "month" };
  return { n: 1, unit: "year" };
}

const AR = {
  title: "مراجعة اليوم",
  cardNote: (n: number) => `${arWords(n)} قبل أن تنساها`,
  go: "راجع",
  doneTitle: "راجعت كلمات اليوم",
  doneNote: (when: string) => `الموعد القادم: ${when}`,
  sheetNote: (n: number) => `${arWords(n)}، سؤالان لكل كلمة: معناها ثم كتابتها.`,
  missedLast: (days: number) => (days <= 1 ? "أخطأت فيها أمس" : `أخطأت فيها قبل ${arDays(days)}`),
  last: (days: number) => (days <= 1 ? "آخر مرة أمس" : `آخر مرة قبل ${arDays(days)}`),
  topicLast: (topic: string, days: number) =>
    `من موضوع «${topic}»، ${days <= 1 ? "أمس" : `قبل ${arDays(days)}`}`,
  others: (n: number) =>
    n === 1 ? "وكلمة أخرى" : n === 2 ? "وكلمتان أخريان" : `و${arWords(n)} أخرى`,
  start: "ابدأ المراجعة",
  close: "إغلاق",
  remembered: (right: number, all: number) => `تذكّرت ${right} من ${all}`,
  forgotten: (n: number, all: number): string => {
    if (n === 0) return "تذكّرتها كلها، وستعود قبل أن تنساها.";
    if (n === all) return "ستعود غدًا لتثبت في ذاكرتك.";
    if (n === 1) return "الكلمة الباقية تعود غدًا.";
    return n === 2 ? "الكلمتان الباقيتان تعودان غدًا." : "الكلمات الباقية تعود غدًا.";
  },
  comesBack: (days: number) => {
    if (days <= 1) return "غدًا";
    const { n, unit } = split(days);
    if (unit === "day") return `بعد ${arDays(n)}`;
    if (unit === "week") return `بعد ${arCount(n, "أسبوع", "أسبوعين", "أسابيع", "أسبوعًا")}`;
    if (unit === "month") return `بعد ${arCount(n, "شهر", "شهرين", "أشهر", "شهرًا")}`;
    return "بعد سنة";
  },
  road: "أكمل الطريق",
  more: "10 كلمات أخرى",
};

export type ReviewStrings = typeof AR;

const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;
const ago = (days: number) => (days <= 1 ? "yesterday" : `${days} days ago`);

const EN: ReviewStrings = {
  title: "Today's review",
  cardNote: (n) => `${plural(n, "word")} before you forget`,
  go: "Review",
  doneTitle: "Today's words are reviewed",
  doneNote: (when) => `Next: ${when}`,
  sheetNote: (n) => `${plural(n, "word")}, two questions each: the meaning, then typing it.`,
  missedLast: (days) => `Missed ${ago(days)}`,
  last: (days) => `Last seen ${ago(days)}`,
  topicLast: (topic, days) => `From “${topic}”, ${ago(days)}`,
  others: (n) => `and ${plural(n, "more word")}`,
  start: "Start the review",
  close: "Close",
  remembered: (right, all) => `You remembered ${right} of ${all}`,
  forgotten: (n, all) => {
    if (n === 0) return "All of them. They come back before you forget.";
    if (n === all) return "They come back tomorrow, to settle in.";
    return n === 1 ? "The other one comes back tomorrow." : "The others come back tomorrow.";
  },
  comesBack: (days) => {
    if (days <= 1) return "tomorrow";
    const { n, unit } = split(days);
    return `in ${plural(n, unit)}`;
  },
  road: "Back to the road",
  more: "10 more words",
};

export function reviewStrings(locale: SupportLocale | null | undefined): ReviewStrings {
  return locale === "ar" ? AR : EN;
}
