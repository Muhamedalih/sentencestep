import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the Black Friday pop-up (permission blackFriday), in Arabic, English and Spanish (every other language reads the English). */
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
  mostChosen: string;
  recommended: string;
  /** Step two: only the way to pay. */
  methodTitle: string;
  /** {plan}: the plan's name. */
  methodSub: string;
  continueCta: string;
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
  mostChosen: "الأكثر اختيارًا",
  recommended: "الموصى به",
  methodTitle: "اختر طريقة الدفع",
  methodSub: "اشتراك {plan} بخصم بلاك فرايدي",
  continueCta: "متابعة الدفع",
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
  mostChosen: "Most chosen",
  recommended: "Recommended",
  methodTitle: "Choose how to pay",
  methodSub: "{plan} with the Black Friday discount",
  continueCta: "Continue to payment",
};

const es: BlackFridayStrings = {
  heading: "Los planes de 3 y 6 meses, a mitad de precio",
  subheading: "Todas las lecciones, historias y palabras. Solo 3 días",
  endsIn: "La oferta termina en",
  days: "días",
  hours: "horas",
  minutes: "min",
  seconds: "s",
  perMonthLine: "{amount} al mes",
  cta: "Aprovecha el descuento",
  signInCta: "Inicia sesión y aprovecha el descuento",
  footer: "Pago seguro · Sin renovación automática · Pago único",
  later: "Más tarde",
  mostChosen: "El más elegido",
  recommended: "Recomendado",
  methodTitle: "Elige cómo pagar",
  methodSub: "{plan} con el descuento de Black Friday",
  continueCta: "Continuar con el pago",
};

export function blackFridayStrings(locale: SupportLocale | null | undefined): BlackFridayStrings {
  return locale === "ar" ? ar : locale === "es" ? es : en;
}
