import type { SupportLocale } from "@/lib/i18n/locales";
import { arCount } from "@/lib/phone-visual/strings";

/**
 * The words of «تقدّمي» (permission progressPage), in Modern Standard Arabic, as in the approved mock-up
 * (reports/progress-challenge-mockup-2026-12-31.html). Arabic, and English for everyone else, like the rest
 * of the phone look. The achievements' names are the dictionary's own (t.badges.items).
 */
export const PROGRESS_HREF = "/learn/progress";

/** The noun beside a number that is written apart from it: «96 جملة», «7 قصص». */
const arNoun = (n: number, one: string, few: string) => {
  const rest = n % 100;
  return rest >= 3 && rest <= 10 ? few : one;
};
const arMinutes = (n: number) => arCount(n, "دقيقة واحدة", "دقيقتان", "دقائق", "دقيقة");
const arDays = (n: number) => arCount(n, "يوم واحد", "يومان", "أيام", "يوماً");

const AR = {
  title: "تقدّمي",
  back: "رجوع",
  // the week
  left: (n: number) => (n > 2 ? `بقيت ${arDays(n)}` : `بقي ${arDays(n)}`),
  complete: "أكملت هدفك",
  // under `left`, on Home's strip
  towards: "على هدف الأسبوع",
  // Past the goal, "5 of 3" would read as a mistake.
  ofGoal: (done: number, goal: number) =>
    done > goal ? `${done} أيام، وهدفك ${goal}` : `${done} من ${goal} أيام`,
  practise: "تمرين اليوم",
  week: "دقائق كل يوم",
  short: (n: number) => `${n} د`,
  minutes: arMinutes,
  noPractice: "بدون تمرين",
  practised: "تمرّنت",
  thisWeekMinutes: (n: number) => `${arMinutes(n)} هذا الأسبوع`,
  firstDay: "أسبوعك الأول بدأ اليوم",
  firstWeek: "هذا أسبوعك الأول",
  counting: "بدأنا عدّ الدقائق حديثاً",
  more: (n: number) => `أكثر من الأسبوع الماضي بـ ${n === 2 ? "دقيقتين" : arMinutes(n)}`,
  last: (n: number) => `الأسبوع الماضي: ${arMinutes(n)}`,
  same: "مثل الأسبوع الماضي",
  // the goal
  changeGoal: "غيّر الهدف",
  goalQuestion: "كم يوماً تدرس في الأسبوع؟",
  goalUnit: "أيام",
  goalHint: "يُحسب اليوم بعد إنهاء درس واحد.",
  goalLater: (n: number) => `هدف ${n} أيام يبدأ من الأسبوع القادم.`,
  goalFailed: "لم يُحفظ الهدف. حاول مرة أخرى.",
  close: "إغلاق",
  // the totals
  learned: "تعلّمت حتى الآن",
  units: {
    words: (n: number) => arNoun(n, "كلمة", "كلمات"),
    sentences: (n: number) => arNoun(n, "جملة", "جمل"),
    stories: (n: number) => arNoun(n, "قصة", "قصص"),
    videos: (n: number) => arNoun(n, "فيديو", "فيديوهات"),
  },
  fresh: "هذا الأسبوع",
  // the achievements
  medals: "إنجازاتي",
  medalCount: (n: number, of: number) => `${n} من ${of}`,
  all: "الكل",
  reached: (n: string, of: string) => `وصلت إلى ${n} من ${of}`,
  got: "حصلت عليه.",
  earned: "حصلت عليها",
  coming: "القادمة",
  // the next story, once the goal is reached
  nextReady: "قصتك التالية جاهزة",
  nextLocked: (own: boolean): string => (own ? "من مستواك، للمشتركين" : "للمشتركين"),
  openAll: "افتح المحتوى كله",
  startStory: "ابدأ القصة",
  // the last days of a subscription
  endsIn: (n: number) =>
    n <= 0
      ? "اشتراكك ينتهي اليوم"
      : n === 1
        ? "اشتراكك ينتهي غداً"
        : `اشتراكك ينتهي بعد ${n === 2 ? "يومين" : arDays(n)}`,
  during: "هذا ما تعلّمته خلاله:",
  studyDays: (n: number) => arNoun(n, "يوم دراسة", "أيام دراسة"),
  renew: "جدّد الاشتراك",
};

export type ProgressPageStrings = typeof AR;

const minutes = (n: number) => (n === 1 ? "1 minute" : `${n} minutes`);
const days = (n: number) => (n === 1 ? "1 day" : `${n} days`);
const noun = (one: string, more: string) => (n: number) => (n === 1 ? one : more);

const EN: ProgressPageStrings = {
  title: "My progress",
  back: "Back",
  left: (n) => `${days(n)} to go`,
  complete: "Goal reached",
  towards: "for this week's goal",
  ofGoal: (done, goal) =>
    done > goal ? `${done} days, your goal is ${goal}` : `${done} of ${goal} days`,
  practise: "Today's practice",
  week: "Minutes each day",
  short: (n) => `${n} min`,
  minutes,
  noPractice: "no practice",
  practised: "practised",
  thisWeekMinutes: (n) => `${minutes(n)} this week`,
  firstDay: "Your first week starts today",
  firstWeek: "This is your first week",
  counting: "We started counting minutes recently",
  more: (n) => `${minutes(n)} more than last week`,
  last: (n) => `Last week: ${minutes(n)}`,
  same: "The same as last week",
  changeGoal: "Change goal",
  goalQuestion: "How many days a week?",
  goalUnit: "days",
  goalHint: "A day counts once you finish one lesson.",
  goalLater: (n) => `A goal of ${n} days starts next week.`,
  goalFailed: "The goal was not saved. Try again.",
  close: "Close",
  learned: "Learned so far",
  units: {
    words: noun("word", "words"),
    sentences: noun("sentence", "sentences"),
    stories: noun("story", "stories"),
    videos: noun("video", "videos"),
  },
  fresh: "this week",
  medals: "My achievements",
  medalCount: (n, of) => `${n} of ${of}`,
  all: "All",
  reached: (n, of) => `You are at ${n} of ${of}`,
  got: "You have it.",
  earned: "Earned",
  coming: "Next",
  nextReady: "Your next story is ready",
  nextLocked: (own) => (own ? "At your level, for subscribers" : "For subscribers"),
  openAll: "Open everything",
  startStory: "Start the story",
  endsIn: (n) =>
    n <= 0
      ? "Your subscription ends today"
      : n === 1
        ? "Your subscription ends tomorrow"
        : `Your subscription ends in ${days(n)}`,
  during: "What you learned with it:",
  studyDays: noun("study day", "study days"),
  renew: "Renew",
};

export function progressPageStrings(locale: SupportLocale | null | undefined): ProgressPageStrings {
  return locale === "ar" ? AR : EN;
}
