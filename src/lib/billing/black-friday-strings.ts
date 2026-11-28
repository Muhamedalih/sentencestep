import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the Black Friday pop-up (permission blackFriday), in Arabic and English (every other language reads the English). */
export interface BlackFridayStrings {
  heading: string;
  subheading: string;
  endsIn: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  /** {amount}: the sale price per month. */
  perMonthLine: string;
  cta: string;
  signInCta: string;
  footer: string;
  later: string;
}

const ar: BlackFridayStrings = {
  heading: "نصف السعر على اشتراك 3 و6 أشهر",
  subheading: "كل الدروس والقصص والكلمات، لمدة 3 أيام فقط",
  endsIn: "ينتهي العرض خلال",
  days: "يوم",
  hours: "ساعة",
  minutes: "دقيقة",
  seconds: "ثانية",
  perMonthLine: "{amount} شهريًا",
  cta: "احصل على الخصم الآن",
  signInCta: "سجّل الدخول واحصل على الخصم",
  footer: "دفع آمن · لا يوجد تجديد تلقائي · اشتراك لمرة واحدة",
  later: "لاحقًا",
};

const en: BlackFridayStrings = {
  heading: "Half price on the 3- and 6-month plans",
  subheading: "Every lesson, story and word list. 3 days only",
  endsIn: "The offer ends in",
  days: "days",
  hours: "hours",
  minutes: "min",
  seconds: "sec",
  perMonthLine: "{amount} a month",
  cta: "Get the discount now",
  signInCta: "Sign in and get the discount",
  footer: "Secure payment · No auto-renewal · One-time purchase",
  later: "Later",
};

export function blackFridayStrings(locale: SupportLocale | null | undefined): BlackFridayStrings {
  return locale === "ar" ? ar : en;
}
