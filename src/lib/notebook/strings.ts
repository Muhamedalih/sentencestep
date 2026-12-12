/**
 * The words of «دفتري» (permission notebook). Kept here, not in the shared dictionaries, so the feature
 * can be removed in one piece. English is what a learner with no Arabic support reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface NotebookStrings {
  title: string;
  open: string;
  days: (n: number) => string;
  longest: (n: number) => string;
  savedLine: string;
  graceLine: string;
  todayLine: string;
  emptyLine: string;
  pagesLeft: (n: number, of: number) => string;
  pagesNote: string;
  pageIntro: string;
  firstLine: string;
  comebackTitle: string;
  away: (n: number) => string;
  nextLine: string;
  back: string;
  signIn: string;
}

function arabicDays(n: number): string {
  if (n === 1) return "يوم كتابة واحد";
  if (n === 2) return "يوما كتابة";
  if (n >= 3 && n <= 10) return `${n} أيام كتابة`;
  return `${n} يوماً من الكتابة`;
}

const ar: NotebookStrings = {
  title: "دفتري",
  open: "افتح دفتري",
  days: arabicDays,
  longest: (n) => `أطول سلسلة ${n}`,
  savedLine: "غطّته صفحة محفوظة",
  graceLine: "يوم سماح مجاني",
  todayLine: "سطر اليوم ينتظر جملتك",
  emptyLine: "يوم بدون كتابة",
  pagesLeft: (n, of) => `صفحات محفوظة هذا الشهر: ${n} من ${of}`,
  pagesNote:
    "يوم واحد يفوتك مسامَح دائماً. وإذا فاتك أكثر، تغطيه صفحة محفوظة تلقائياً. الصفحات تتجدد كل شهر.",
  pageIntro: "كل سطر جملة من درس أو حلقة كتبتها بأذنك ذاك اليوم.",
  firstLine: "أول سطر بدفترك ينتظر جملتك",
  comebackTitle: "دفترك ينتظرك",
  away: (n) => `آخر سطر كتبته قبل ${n} يوماً`,
  nextLine: "السطر الجاي",
  back: "الرئيسية",
  signIn: "سجّل الدخول حتى تشوف دفترك.",
};

const en: NotebookStrings = {
  title: "My notebook",
  open: "Open my notebook",
  days: (n) => (n === 1 ? "1 day of writing" : `${n} days of writing`),
  longest: (n) => `Longest run ${n}`,
  savedLine: "Covered by a saved page",
  graceLine: "A free day off",
  todayLine: "Today's line is waiting for your sentence",
  emptyLine: "A day without writing",
  pagesLeft: (n, of) => `Saved pages this month: ${n} of ${of}`,
  pagesNote:
    "One missed day is always forgiven. Miss more and a saved page covers it on its own. Pages renew every month.",
  pageIntro: "Each line is a sentence from a lesson or episode you wrote by ear that day.",
  firstLine: "The first line of your notebook is waiting",
  comebackTitle: "Your notebook is waiting",
  away: (n) => `Your last line was ${n} days ago`,
  nextLine: "The next line",
  back: "Home",
  signIn: "Sign in to see your notebook.",
};

export function notebookStrings(locale: SupportLocale | null | undefined): NotebookStrings {
  return locale === "ar" ? ar : en;
}
