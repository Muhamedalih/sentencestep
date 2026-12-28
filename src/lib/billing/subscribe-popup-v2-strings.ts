import type { WordsResult } from "@/lib/billing/lesson-finished";
import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words of the redesigned subscribe pop-up (permission subscribePopupV2), as in
 * reports/subscribe-popup-proposal-2026-12-22, in Arabic, Spanish, Turkish and English. The heading,
 * the plans and the rating line keep subscribe-reminder-strings, step two's rows upgrade-modal-strings.
 */
export interface SubscribePopupV2Strings {
  savedWords: (result: WordsResult) => string;
  wordsLeft: (left: number) => string;
  topicDone: (title: string) => string;
  wroteSentences: (sentences: number, days: number | null) => string;
  /** The three boxes: what opens, under its number. */
  lessons: string;
  words: string;
  texts: string;
  /** {count}: how many of them are free. */
  free: string;
  /** {month}, {day}: the 6-month plan's price per month and per day. */
  monthAndDay: string;
  /** {plan}: the plan's name; the price follows. */
  cta: string;
  signInCta: string;
  once: string;
  /** The page after a word round: not now, on to the next lesson. */
  laterGoOn: string;
  /** Step two. {plan}: the plan's name. */
  summary: string;
  summaryNote: string;
  payByCard: string;
  payVia: string;
  footer: string;
  /** Egypt only: Vodafone Cash is there. {amount}: the picked plan in pounds. */
  egyptTitle: string;
  egyptNote: string;
}

const arCount = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`;

const ar: SubscribePopupV2Strings = {
  savedWords: ({ title, saved }) =>
    `حفظت ${arCount(saved, "كلمة واحدة", "كلمتين", "كلمات", "كلمة")} من مجموعة ${title}`,
  wordsLeft: (left) =>
    `باقي ${arCount(left, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")} وتكمل المجموعة`,
  topicDone: (title) => `أكملت مجموعة ${title}`,
  wroteSentences: (sentences, days) =>
    `كتبت ${arCount(sentences, "جملة واحدة", "جملتين", "جمل", "جملة")}${
      days === null ? "" : ` في ${arCount(days, "يوم واحد", "يومين", "أيام", "يومًا")}`
    }`,
  lessons: "درس وقصة",
  words: "مجموعة كلمات",
  texts: "نص وحلقة",
  free: "المجاني: {count}",
  monthAndDay: "{month} شهريًا · {day} باليوم",
  cta: "اشترك {plan}",
  signInCta: "سجّل الدخول واشترك",
  once: "تدفع مرة واحدة، ولا يوجد تجديد تلقائي",
  laterGoOn: "لاحقًا، أكمل الدرس",
  summary: "اشتراك {plan}",
  summaryNote: "دفعة واحدة، بدون تجديد تلقائي",
  payByCard: "ادفع {amount} بالبطاقة",
  payVia: "ادفع {amount} عبر {method}",
  footer: "دفع آمن · يفتح اشتراكك بعد الدفع مباشرة",
  egyptTitle: "الدفع بفودافون كاش جاهز",
  egyptNote: "{amount} من محفظتك، تختاره في الخطوة التالية",
};

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const en: SubscribePopupV2Strings = {
  savedWords: ({ title, saved }) => `You know ${count(saved, "word", "words")} of ${title}`,
  wordsLeft: (left) => `${count(left, "word", "words")} to go to finish the topic`,
  topicDone: (title) => `You finished ${title}`,
  wroteSentences: (sentences, days) =>
    `You wrote ${count(sentences, "sentence", "sentences")}${
      days === null ? "" : ` in ${count(days, "day", "days")}`
    }`,
  lessons: "lessons and stories",
  words: "word topics",
  texts: "texts and episodes",
  free: "Free: {count}",
  monthAndDay: "{month} a month · {day} a day",
  cta: "Subscribe for {plan}",
  signInCta: "Sign in and subscribe",
  once: "You pay once. Nothing renews by itself",
  laterGoOn: "Later, on with the lesson",
  summary: "{plan} plan",
  summaryNote: "One payment, no auto-renewal",
  payByCard: "Pay {amount} by card",
  payVia: "Pay {amount} with {method}",
  footer: "Secure payment · Opens right after you pay",
  egyptTitle: "Vodafone Cash is ready",
  egyptNote: "{amount} from your wallet, picked in the next step",
};

const es: SubscribePopupV2Strings = {
  savedWords: ({ title, saved }) => `Ya sabes ${count(saved, "palabra", "palabras")} de ${title}`,
  wordsLeft: (left) =>
    left === 1
      ? "Falta 1 palabra para terminar el tema"
      : `Faltan ${left} palabras para terminar el tema`,
  topicDone: (title) => `Has terminado ${title}`,
  wroteSentences: (sentences, days) =>
    `Has escrito ${count(sentences, "frase", "frases")}${
      days === null ? "" : ` en ${count(days, "día", "días")}`
    }`,
  lessons: "lecciones e historias",
  words: "temas de palabras",
  texts: "textos y episodios",
  free: "Gratis: {count}",
  monthAndDay: "{month} al mes · {day} al día",
  cta: "Suscríbete por {plan}",
  signInCta: "Inicia sesión y suscríbete",
  once: "Pagas una vez, sin renovación automática",
  laterGoOn: "Más tarde, seguir con la lección",
  summary: "Plan de {plan}",
  summaryNote: "Un solo pago, sin renovación automática",
  payByCard: "Paga {amount} con tarjeta",
  payVia: "Paga {amount} con {method}",
  footer: "Pago seguro · Se activa justo después de pagar",
  egyptTitle: "Vodafone Cash está listo",
  egyptNote: "{amount}, lo eliges en el siguiente paso",
};

/** «{plan}lık» joins the plan's name («6 ay»), as Turkish says a 6-month plan: «6 aylık». */
const tr: SubscribePopupV2Strings = {
  savedWords: ({ title, saved }) => `${title}: ${saved} kelime öğrendin`,
  wordsLeft: (left) => `Konuyu bitirmene ${left} kelime kaldı`,
  topicDone: (title) => `${title} konusunu bitirdin`,
  wroteSentences: (sentences, days) =>
    days === null ? `${sentences} cümle yazdın` : `${days} günde ${sentences} cümle yazdın`,
  lessons: "ders ve hikâye",
  words: "kelime konusu",
  texts: "metin ve bölüm",
  free: "Ücretsiz: {count}",
  monthAndDay: "ayda {month} · günde {day}",
  cta: "{plan}lık abone ol",
  signInCta: "Giriş yap ve abone ol",
  once: "Bir kez ödersin, otomatik yenileme yok",
  laterGoOn: "Sonra, derse devam et",
  summary: "{plan}lık abonelik",
  summaryNote: "Tek ödeme, otomatik yenileme yok",
  payByCard: "Kartla {amount} öde",
  payVia: "{method} ile {amount} öde",
  footer: "Güvenli ödeme · Ödemeden hemen sonra açılır",
  egyptTitle: "Vodafone Cash ile ödeme hazır",
  egyptNote: "{amount}, sonraki adımda seçersin",
};

export function subscribePopupV2Strings(
  locale: SupportLocale | null | undefined,
): SubscribePopupV2Strings {
  switch (locale) {
    case "ar":
      return ar;
    case "es":
      return es;
    case "tr":
      return tr;
    default:
      return en;
  }
}
