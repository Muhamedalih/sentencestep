import type { SupportLocale } from "@/lib/i18n/locales";

export interface StreakCardStrings {
  /** The big count in the flame tile: «4 أيام». */
  days: (n: number) => string;
  /** Under the count. */
  label: string;
  first: string;
  normal: string;
  goal: (n: number) => string;
  frozen: string;
  cont: string;
  tapFlame: string;
}

const ar: StreakCardStrings = {
  days: (n) => (n === 1 ? "يوم واحد" : n === 2 ? "يومان" : n <= 10 ? `${n} أيام` : `${n} يوماً`),
  label: "سلسلة التعلّم",
  first: "أشعلت أول يوم. ارجع غداً حتى تبقى الشعلة مشتعلة.",
  normal: "الشعلة مشتعلة. ارجع غداً حتى لا تنطفئ.",
  goal: (n) => `وصلت إلى ${n} ${n <= 10 ? "أيام" : "يوماً"} متتالية!`,
  frozen: "يوم الثلج حفظ سلسلتك والشعلة ما زالت مشتعلة.",
  cont: "متابعة",
  tapFlame: "الشعلة",
};

const en: StreakCardStrings = {
  days: (n) => (n === 1 ? "1 day" : `${n} days`),
  label: "Learning streak",
  first: "Day one is lit. Come back tomorrow to keep it burning.",
  normal: "Your flame is burning. Come back tomorrow so it stays lit.",
  goal: (n) => `${n} days in a row!`,
  frozen: "A freeze day saved your streak. The flame is still burning.",
  cont: "Continue",
  tapFlame: "Flame",
};

const es: StreakCardStrings = {
  days: (n) => (n === 1 ? "1 día" : `${n} días`),
  label: "Racha de estudio",
  first: "Primer día encendido. Vuelve mañana para que siga ardiendo.",
  normal: "Tu llama está encendida. Vuelve mañana para que no se apague.",
  goal: (n) => `¡${n} días seguidos!`,
  frozen: "Un día congelado salvó tu racha. La llama sigue encendida.",
  cont: "Continuar",
  tapFlame: "Llama",
};

const tr: StreakCardStrings = {
  days: (n) => `${n} gün`,
  label: "Öğrenme serisi",
  first: "İlk gün yandı. Yanmaya devam etsin diye yarın gel.",
  normal: "Alevin yanıyor. Sönmesin diye yarın gel.",
  goal: (n) => `Üst üste ${n} gün!`,
  frozen: "Bir dondurma günü serini kurtardı. Alev hâlâ yanıyor.",
  cont: "Devam",
  tapFlame: "Alev",
};

export function streakCardStrings(locale: SupportLocale | null): StreakCardStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}

const MILESTONES = [3, 7, 14, 30, 50, 100, 150, 200, 365];

/** The next round number to aim for (the streak itself when it has just reached one). */
export function streakGoal(days: number): number {
  for (const m of MILESTONES) if (days <= m) return m;
  return Math.ceil(days / 100) * 100;
}

export type WeekDot = "done" | "frozen" | "miss" | "today" | "future";

/**
 * The calendar week around today (Saturday first in Arabic, Monday first otherwise): days of the
 * current streak are done (the most recent `frozen` of them were carried by a freeze), older ones
 * are misses, days after today are still to come.
 */
export function weekDots(
  days: number,
  frozen: number,
  weekStart: number,
  todayDow: number,
): WeekDot[] {
  const todayIdx = (todayDow - weekStart + 7) % 7;
  const dots: WeekDot[] = [];
  for (let k = 0; k < 7; k++) {
    const back = todayIdx - k;
    if (back < 0) dots.push("future");
    else if (back === 0) dots.push("today");
    else if (back <= days - 1) dots.push(back <= frozen ? "frozen" : "done");
    else dots.push("miss");
  }
  return dots;
}
