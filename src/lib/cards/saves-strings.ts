/**
 * The words of «محفوظاتي» (/learn/saved) that the shared dictionaries do not hold. Kept in this folder
 * like the other sections' strings. English is what a learner with no support language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface SavesStrings {
  tabsLabel: string;
  tabWords: string;
  tabSentences: string;
  yourWords: string;
  /** A count with its noun: "5 words". */
  words: (n: number) => string;
  /** How many words wait for review today. */
  due: (n: number) => string;
  nothingDue: string;
  review: string;
  /** The same button where there is room for more words. */
  reviewNow: string;
  practise: string;
  search: string;
  closeSearch: string;
  noMatch: string;
  /** The button under a long shelf: all of its `n` words. */
  showAll: (n: number) => string;
  moreShelves: string;
  openStory: string;
  openLesson: string;
  saved: string;
  listen: string;
  close: string;
  back: string;
  browseStories: string;
}

function arabicWords(n: number): string {
  if (n === 1) return "كلمة واحدة";
  if (n === 2) return "كلمتان";
  const rest = n % 100;
  return rest >= 3 && rest <= 10 ? `${n} كلمات` : `${n} كلمة`;
}

const AR: SavesStrings = {
  tabsLabel: "أقسام محفوظاتي",
  tabWords: "الكلمات",
  tabSentences: "الجمل",
  yourWords: "كلماتك المحفوظة",
  words: arabicWords,
  due: (n) => `${arabicWords(n)} ${n === 2 ? "تنتظرانك" : "تنتظرك"} اليوم`,
  nothingDue: "لا توجد كلمات للمراجعة اليوم",
  review: "راجع",
  reviewNow: "راجعها الآن",
  practise: "تدرّب",
  search: "ابحث في كلماتك",
  closeSearch: "أغلق البحث",
  noMatch: "لا توجد كلمة بهذا البحث.",
  showAll: (n) => `عرض الكل (${n})`,
  moreShelves: "عرض المزيد",
  openStory: "افتح القصة",
  openLesson: "افتح الدرس",
  saved: "محفوظة",
  listen: "استمع",
  close: "إغلاق",
  back: "رجوع",
  browseStories: "افتح القصص",
};

const EN: SavesStrings = {
  tabsLabel: "My Saves sections",
  tabWords: "Words",
  tabSentences: "Sentences",
  yourWords: "Your saved words",
  words: (n) => `${n} ${n === 1 ? "word" : "words"}`,
  due: (n) => `${n} ${n === 1 ? "word is" : "words are"} waiting today`,
  nothingDue: "No words to review today",
  review: "Review",
  reviewNow: "Review them now",
  practise: "Practise",
  search: "Search your words",
  closeSearch: "Close search",
  noMatch: "No word matches this search.",
  showAll: (n) => `Show all (${n})`,
  moreShelves: "Show more",
  openStory: "Open the story",
  openLesson: "Open the lesson",
  saved: "Saved",
  listen: "Listen",
  close: "Close",
  back: "Back",
  browseStories: "Open stories",
};

const ES: SavesStrings = {
  tabsLabel: "Secciones de Mis guardados",
  tabWords: "Palabras",
  tabSentences: "Frases",
  yourWords: "Tus palabras guardadas",
  words: (n) => `${n} ${n === 1 ? "palabra" : "palabras"}`,
  due: (n) => (n === 1 ? "1 palabra te espera hoy" : `${n} palabras te esperan hoy`),
  nothingDue: "No hay palabras para repasar hoy",
  review: "Repasar",
  reviewNow: "Repasar ahora",
  practise: "Practicar",
  search: "Busca en tus palabras",
  closeSearch: "Cerrar la búsqueda",
  noMatch: "Ninguna palabra coincide con la búsqueda.",
  showAll: (n) => `Ver todas (${n})`,
  moreShelves: "Ver más",
  openStory: "Abrir la historia",
  openLesson: "Abrir la lección",
  saved: "Guardada",
  listen: "Escuchar",
  close: "Cerrar",
  back: "Volver",
  browseStories: "Abrir historias",
};

const TR: SavesStrings = {
  tabsLabel: "Kaydettiklerim bölümleri",
  tabWords: "Kelimeler",
  tabSentences: "Cümleler",
  yourWords: "Kayıtlı kelimelerin",
  words: (n) => `${n} kelime`,
  due: (n) => `Bugün ${n} kelime seni bekliyor`,
  nothingDue: "Bugün tekrar edilecek kelime yok",
  review: "Tekrar et",
  reviewNow: "Şimdi tekrar et",
  practise: "Çalış",
  search: "Kelimelerinde ara",
  closeSearch: "Aramayı kapat",
  noMatch: "Bu aramayla eşleşen kelime yok.",
  showAll: (n) => `Tümünü göster (${n})`,
  moreShelves: "Daha fazla göster",
  openStory: "Hikâyeyi aç",
  openLesson: "Dersi aç",
  saved: "Kayıtlı",
  listen: "Dinle",
  close: "Kapat",
  back: "Geri",
  browseStories: "Hikâyeleri aç",
};

export function savesStrings(locale: SupportLocale | null | undefined): SavesStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  if (locale === "tr") return TR;
  return EN;
}

/** The direction of a line in the learner's language: the page itself is laid out left to right for everyone, but "4 كلمات" must read from the right. */
export function textDirOf(locale: SupportLocale | null | undefined): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
