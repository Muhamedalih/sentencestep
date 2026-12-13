/**
 * The words of the grammar stops (permission wordStops): on the words map and on a stop's own screen. English
 * is what a learner with no support language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface WordStopStrings {
  /** The chips under a stop on the map. */
  ready: string;
  done: string;
  skipped: string;
  afterPart: (n: number) => string;
  /** The stop's name for a screen reader. */
  stop: (title: string) => string;
  /** The line above the rule's name, followed by the level code. */
  kicker: string;
  afterPartShort: (n: number) => string;
  mine: string;
  more: string;
  tryQuestions: string;
  questionOf: (n: number) => string;
  right: string;
  wrong: string;
  next: string;
  finish: string;
  doneTitle: string;
  score: (n: number) => string;
  saved: string;
  goOn: (part: number) => string;
  backToMap: string;
  /** The way back from the rule's own page (and its practice) to the stop it was opened from. */
  backToStop: string;
  again: string;
  skip: string;
  close: string;
  listen: string;
  /** The choice that leaves the blank empty. */
  nothing: string;
}

const AR: WordStopStrings = {
  ready: "اختياري · دقيقة",
  done: "أنهيتها ✓",
  skipped: "تخطيتها · عُد إليها",
  afterPart: (n) => `بعد الجزء ${n}`,
  stop: (title) => `محطة قواعد: ${title}`,
  kicker: "محطة قواعد",
  afterPartShort: (n) => `بعد الجزء ${n}`,
  mine: "الكلمات الخضراء من الجزأين اللذين أنهيتهما",
  more: "اقرأ أكثر",
  tryQuestions: "جرّب ٣ أسئلة",
  questionOf: (n) => `سؤال ${n} من 3`,
  right: "صحيح.",
  wrong: "ليس تماماً.",
  next: "التالي",
  finish: "أنهيت",
  doneTitle: "تمّت المحطة",
  score: (n) => `${n} من 3`,
  saved: "حُفظت في «قواعدي» وستعود إليك في المراجعة بعد أيام.",
  goOn: (part) => `تابع الجزء ${part}`,
  backToMap: "عُد إلى الخريطة",
  backToStop: "عُد إلى المحطة",
  again: "أعِدها",
  skip: "تخطَّ",
  close: "إغلاق",
  listen: "استمع",
  nothing: "(لا شيء)",
};

const ES: WordStopStrings = {
  ready: "Opcional · 1 minuto",
  done: "Hecha ✓",
  skipped: "Saltada · vuelve luego",
  afterPart: (n) => `Tras la parte ${n}`,
  stop: (title) => `Parada de gramática: ${title}`,
  kicker: "Parada de gramática",
  afterPartShort: (n) => `tras la parte ${n}`,
  mine: "Las palabras en verde son de las dos partes que acabas de terminar",
  more: "Leer más",
  tryQuestions: "Prueba 3 preguntas",
  questionOf: (n) => `Pregunta ${n} de 3`,
  right: "¡Bien!",
  wrong: "No exactamente.",
  next: "Siguiente",
  finish: "Terminar",
  doneTitle: "Parada completada",
  score: (n) => `${n} de 3`,
  saved: "Guardada en «Mis reglas»; volverá en un repaso dentro de unos días.",
  goOn: (part) => `Sigue con la parte ${part}`,
  backToMap: "Volver al mapa",
  backToStop: "Volver a la parada",
  again: "Repetir",
  skip: "Saltar",
  close: "Cerrar",
  listen: "Escuchar",
  nothing: "(nada)",
};

const TR: WordStopStrings = {
  ready: "İsteğe bağlı · 1 dakika",
  done: "Bitti ✓",
  skipped: "Atlandı · sonra dön",
  afterPart: (n) => `${n}. bölümden sonra`,
  stop: (title) => `Dil bilgisi durağı: ${title}`,
  kicker: "Dil bilgisi durağı",
  afterPartShort: (n) => `${n}. bölümden sonra`,
  mine: "Yeşil kelimeler az önce bitirdiğin iki bölümden",
  more: "Devamını oku",
  tryQuestions: "3 soruyu dene",
  questionOf: (n) => `Soru ${n} / 3`,
  right: "Doğru!",
  wrong: "Tam değil.",
  next: "Sonraki",
  finish: "Bitir",
  doneTitle: "Durak tamamlandı",
  score: (n) => `${n} / 3`,
  saved: "«Kurallarım»a kaydedildi; birkaç gün sonra tekrar olarak gelecek.",
  goOn: (part) => `${part}. bölüme devam et`,
  backToMap: "Haritaya dön",
  backToStop: "Durağa dön",
  again: "Tekrarla",
  skip: "Atla",
  close: "Kapat",
  listen: "Dinle",
  nothing: "(hiçbir şey)",
};

const EN: WordStopStrings = {
  ready: "Optional · 1 minute",
  done: "Done ✓",
  skipped: "Skipped · come back",
  afterPart: (n) => `After part ${n}`,
  stop: (title) => `Grammar stop: ${title}`,
  kicker: "Grammar stop",
  afterPartShort: (n) => `after part ${n}`,
  mine: "The green words are from the two parts you just finished",
  more: "Read more",
  tryQuestions: "Try 3 questions",
  questionOf: (n) => `Question ${n} of 3`,
  right: "Right.",
  wrong: "Not quite.",
  next: "Next",
  finish: "Finish",
  doneTitle: "Stop done",
  score: (n) => `${n} of 3`,
  saved: "Saved in “My rules”; it will come back for review in a few days.",
  goOn: (part) => `Go on with part ${part}`,
  backToMap: "Back to the map",
  backToStop: "Back to the stop",
  again: "Again",
  skip: "Skip",
  close: "Close",
  listen: "Listen",
  nothing: "(nothing)",
};

export function wordStopStrings(locale: SupportLocale | null | undefined): WordStopStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  return locale === "tr" ? TR : EN;
}
