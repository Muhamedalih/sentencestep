import type { SupportLocale } from "@/lib/i18n/locales";
import { progressPageStrings } from "@/lib/progress-page/strings";
import type { WeekGoal } from "@/lib/progress-page/week";

export interface StreakFlameStrings {
  hint: string;
  title: (days: number) => string;
  first: string;
  normal: string;
  week: string;
  month: string;
  hundred: string;
  frozen: string;
  today: string;
  cont: string;
  // The week's goal and the way to «تقدّمي» (permission progressPage).
  /** On the first day of a streak. */
  goalFirst: (left: number) => string;
  goalLeft: (left: number) => string;
  goalReached: string;
  seeProgress: string;
  /** Read by screen readers on the staircase (it is also a button for the keyboard). */
  climbLabel: string;
}

const arLeft = progressPageStrings("ar").left;

const ar: StreakFlameStrings = {
  hint: "اسحب الشرارة على الدرج لتشعل يومك",
  title: (n) =>
    n === 1
      ? "أول يوم!"
      : n === 2
        ? "يومان متتاليان"
        : n <= 10
          ? `${n} أيام متتالية`
          : `${n} يوماً متتالياً`,
  first: "أول درجة! ارجع غداً لتصعد الثانية.",
  normal: "درجة جديدة. ارجع غداً حتى تبقى الشعلة.",
  week: "أسبوع كامل على الدرج!",
  month: "شهر كامل. هذه عادة وليست صدفة.",
  hundred: "مئة يوم على الدرج!",
  frozen: "يوم الثلج حفظ سلسلتك. ارجع غداً لتصعد درجة جديدة.",
  today: "اليوم",
  cont: "متابعة",
  goalFirst: (n) => `ارجع غداً. ${arLeft(n)} على هدفك.`,
  goalLeft: (n) => `${arLeft(n)} على هدف الأسبوع.`,
  goalReached: "أكملت هدف الأسبوع.",
  seeProgress: "شاهد تقدّمك",
  climbLabel: "أشعل يومك",
};

const en: StreakFlameStrings = {
  hint: "Drag the spark up the stairs to light your day",
  title: (n) => (n === 1 ? "Day one!" : `${n}-day streak`),
  first: "First step! Come back tomorrow for the next one.",
  normal: "A new step. Come back tomorrow to keep the flame.",
  week: "A full week on the stairs!",
  month: "A full month. That's a habit, not luck.",
  hundred: "A hundred days on the stairs!",
  frozen: "A freeze day saved your streak. Come back tomorrow for a new step.",
  today: "Today",
  cont: "Continue",
  goalFirst: (n) => `Come back tomorrow. ${n === 1 ? "1 day" : `${n} days`} to your goal.`,
  goalLeft: (n) => `${n === 1 ? "1 day" : `${n} days`} to this week's goal.`,
  goalReached: "You reached this week's goal.",
  seeProgress: "See your progress",
  climbLabel: "Light your day",
};

const es: StreakFlameStrings = {
  hint: "Arrastra la chispa escaleras arriba para encender tu día",
  title: (n) => (n === 1 ? "¡Primer día!" : `${n} días seguidos`),
  first: "¡Primer escalón! Vuelve mañana para el siguiente.",
  normal: "Un escalón más. Vuelve mañana para mantener la llama.",
  week: "¡Una semana entera en la escalera!",
  month: "Un mes entero. Eso es un hábito, no suerte.",
  hundred: "¡Cien días en la escalera!",
  frozen: "Un día congelado salvó tu racha. Vuelve mañana para un escalón nuevo.",
  today: "Hoy",
  cont: "Continuar",
  goalFirst: (n) => `Vuelve mañana. ${n === 1 ? "Te queda 1 día" : `Te quedan ${n} días`}.`,
  goalLeft: (n) => `${n === 1 ? "Queda 1 día" : `Quedan ${n} días`} para tu meta semanal.`,
  goalReached: "Has cumplido tu meta semanal.",
  seeProgress: "Ver tu progreso",
  climbLabel: "Enciende tu día",
};

const tr: StreakFlameStrings = {
  hint: "Gününü yakmak için kıvılcımı merdivenden yukarı sürükle",
  title: (n) => (n === 1 ? "İlk gün!" : `${n} günlük seri`),
  first: "İlk basamak! Bir sonraki için yarın gel.",
  normal: "Yeni bir basamak. Alevi korumak için yarın gel.",
  week: "Merdivende tam bir hafta!",
  month: "Tam bir ay. Bu şans değil, alışkanlık.",
  hundred: "Merdivende yüz gün!",
  frozen: "Bir dondurma günü serini kurtardı. Yeni basamak için yarın gel.",
  today: "Bugün",
  cont: "Devam",
  goalFirst: (n) => `Yarın gel. Hedefine ${n} gün kaldı.`,
  goalLeft: (n) => `Haftalık hedefine ${n} gün kaldı.`,
  goalReached: "Haftalık hedefini tamamladın.",
  seeProgress: "İlerlemeni gör",
  climbLabel: "Gününü yak",
};

export function streakFlameStrings(locale: SupportLocale | null): StreakFlameStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}

/**
 * The line under the streak. `week` is the week's goal: null says nothing about it (the permission
 * progressPage closed, or no answer), undefined is an answer still on its way, and the line waits for it.
 * A freeze day and the big days keep their own words; a goal this week can no longer reach is left out.
 */
export function streakFlameSubline(
  s: StreakFlameStrings,
  days: number,
  frozen: number,
  week: WeekGoal | null | undefined,
): string {
  if (frozen > 0) return s.frozen;
  if (days === 100) return s.hundred;
  if (days === 30) return s.month;
  if (days === 7) return s.week;
  if (week === undefined) return "";
  if (week?.left === 0) return s.goalReached;
  if (week?.fits) return days === 1 ? s.goalFirst(week.left) : s.goalLeft(week.left);
  return days === 1 ? s.first : s.normal;
}
