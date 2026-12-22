import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the subscribe reminder pop-up (permission subscribeReminder), in Arabic, English, Spanish and, for the redesigned pop-up only, Turkish. */
export interface SubscribeReminderStrings {
  heading: string;
  /** {amount}: the 6-month plan's price per day. */
  subheading: string;
  perDayUnit: string;
  unlocks: { title: string; sub: string }[];
  /** {amount}: the plan's price per 30 days. */
  perMonthLine: string;
  mostChosen: string;
  recommended: string;
  /** The well-known language apps, then their usual price (struck through). */
  compareOthers: string;
  compareOthersPrice: string;
  /** {amount}: our lowest price per month. */
  compareUs: string;
  cta: string;
  signInCta: string;
  footer: string;
  later: string;
  plansLabel: string;
  /** {count}: how many ratings, already formatted. */
  ratingsLine: string;
  /** {rating}: the average. */
  ratingAria: string;
  /** Step two: only the way to pay. */
  methodTitle: string;
  /** {plan}: the plan's name. */
  methodSub: string;
  continueCta: string;
}

const ar: SubscribeReminderStrings = {
  heading: "كمّل تعلّمك بدون توقف",
  subheading: "فقط {amount} باليوم مع اشتراك 6 أشهر",
  perDayUnit: "/ day",
  unlocks: [
    { title: "كل الدروس", sub: "كل المستويات" },
    { title: "المسلسلات", sub: "كل الحلقات" },
    { title: "القصص والكلمات", sub: "بدون حدود" },
  ],
  perMonthLine: "{amount} شهريًا",
  mostChosen: "الأكثر اختيارًا",
  recommended: "الموصى به",
  compareOthers: "تطبيقات تعلم اللغة المعروفة:",
  compareOthersPrice: "حوالي $13 شهريًا",
  compareUs: "هنا: من {amount} شهريًا",
  cta: "اشترك الآن",
  signInCta: "سجّل الدخول واشترك",
  footer: "دفع آمن · لا يوجد تجديد تلقائي · اشتراك لمرة واحدة",
  later: "لاحقًا",
  plansLabel: "الخطط",
  ratingsLine: "أكثر من {count} تقييم",
  ratingAria: "متوسط التقييم {rating} من 5",
  methodTitle: "اختر طريقة الدفع",
  methodSub: "اشتراك {plan}",
  continueCta: "متابعة الدفع",
};

const en: SubscribeReminderStrings = {
  heading: "Keep learning without a break",
  subheading: "Only {amount} a day with the 6-month plan",
  perDayUnit: "/ day",
  unlocks: [
    { title: "Every lesson", sub: "All levels" },
    { title: "Series", sub: "Every episode" },
    { title: "Stories & words", sub: "No limits" },
  ],
  perMonthLine: "{amount} a month",
  mostChosen: "Most chosen",
  recommended: "Recommended",
  compareOthers: "Well-known language apps:",
  compareOthersPrice: "about $13 a month",
  compareUs: "Here: from {amount} a month",
  cta: "Subscribe now",
  signInCta: "Sign in and subscribe",
  footer: "Secure payment · No auto-renewal · One-time purchase",
  later: "Later",
  plansLabel: "Plans",
  ratingsLine: "{count}+ ratings",
  ratingAria: "Average rating {rating} out of 5",
  methodTitle: "Choose how to pay",
  methodSub: "{plan} plan",
  continueCta: "Continue to payment",
};

const es: SubscribeReminderStrings = {
  heading: "Sigue aprendiendo sin parar",
  subheading: "Solo {amount} al día con el plan de 6 meses",
  perDayUnit: "/ día",
  unlocks: [
    { title: "Todas las lecciones", sub: "Todos los niveles" },
    { title: "Series", sub: "Todos los episodios" },
    { title: "Historias y palabras", sub: "Sin límites" },
  ],
  perMonthLine: "{amount} al mes",
  mostChosen: "El más elegido",
  recommended: "Recomendado",
  compareOthers: "Apps de idiomas conocidas:",
  compareOthersPrice: "unos $13 al mes",
  compareUs: "Aquí: desde {amount} al mes",
  cta: "Suscríbete ahora",
  signInCta: "Inicia sesión y suscríbete",
  footer: "Pago seguro · Sin renovación automática · Pago único",
  later: "Más tarde",
  plansLabel: "Planes",
  ratingsLine: "Más de {count} valoraciones",
  ratingAria: "Valoración media: {rating} de 5",
  methodTitle: "Elige cómo pagar",
  methodSub: "Plan de {plan}",
  continueCta: "Continuar con el pago",
};

const tr: SubscribeReminderStrings = {
  heading: "Öğrenmeye ara verme",
  subheading: "6 aylık planla günde sadece {amount}",
  perDayUnit: "/ gün",
  unlocks: [
    { title: "Tüm dersler", sub: "Tüm seviyeler" },
    { title: "Diziler", sub: "Tüm bölümler" },
    { title: "Hikâyeler ve kelimeler", sub: "Sınırsız" },
  ],
  perMonthLine: "ayda {amount}",
  mostChosen: "En çok seçilen",
  recommended: "Önerilen",
  compareOthers: "Bilinen dil uygulamaları:",
  compareOthersPrice: "ayda yaklaşık $13",
  compareUs: "Burada: ayda {amount} ile başlar",
  cta: "Hemen abone ol",
  signInCta: "Giriş yap ve abone ol",
  footer: "Güvenli ödeme · Otomatik yenileme yok · Tek seferlik ödeme",
  later: "Daha sonra",
  plansLabel: "Planlar",
  ratingsLine: "{count}+ değerlendirme",
  ratingAria: "Ortalama puan: 5 üzerinden {rating}",
  methodTitle: "Ödeme yöntemini seç",
  methodSub: "{plan}lık plan",
  continueCta: "Ödemeye devam et",
};

/**
 * `turkish`: the redesigned pop-up (permission subscribePopupV2) speaks Turkish. The reminder everyone
 * else has keeps its English for a Turkish reader until the redesigned one opens to them.
 */
export function subscribeReminderStrings(
  locale: SupportLocale | null | undefined,
  turkish = false,
): SubscribeReminderStrings {
  if (turkish && locale === "tr") return tr;
  return locale === "ar" ? ar : locale === "es" ? es : en;
}
