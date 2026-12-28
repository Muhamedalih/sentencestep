import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the one page after a round on the quiet stage (permission wordActs). */
export interface StageFinishStrings {
  /** Words typed right for the first time in this round. */
  gained: (count: number) => string;
  /** A round of words already known. */
  reviewed: (count: number) => string;
  /** Nothing was typed right. */
  roundOver: string;
  topicDone: string;
  /** Under the title: the topic's own count. */
  progress: (known: number, total: number) => string;
  /** On a word that was not typed right yet. */
  comesBack: string;
  goOn: string;
  /** Under the button: what comes next. */
  newWords: (count: number) => string;
  nextTopic: string;
  toWords: string;
  streak: (days: number) => string;
}

/** Arabic counts: one, two, a few (3 to 10) and many. */
const ar3 = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`;

const ar: StageFinishStrings = {
  gained: (n) => ar3(n, "كلمة واحدة صارت لك", "كلمتان صارتا لك", "كلمات صارت لك", "كلمة صارت لك"),
  reviewed: (n) => `راجعت ${ar3(n, "كلمة واحدة", "كلمتين", "كلمات", "كلمة")}`,
  roundOver: "انتهت الجولة",
  topicDone: "أكملت الموضوع",
  progress: (known, total) =>
    `${known} من ${total} ${total % 100 >= 3 && total % 100 <= 10 ? "كلمات" : "كلمة"}`,
  comesBack: "تعود لاحقًا",
  goOn: "أكمل",
  newWords: (n) => ar3(n, "كلمة جديدة", "كلمتان جديدتان", "كلمات جديدة", "كلمة جديدة"),
  nextTopic: "الموضوع التالي",
  toWords: "العودة إلى الكلمات",
  streak: (n) => ar3(n, "اليوم الأول", "يومان متتاليان", "أيام متتالية", "يومًا متتاليًا"),
};

const one = (n: number, single: string, many: string) => `${n} ${n === 1 ? single : many}`;

const en: StageFinishStrings = {
  gained: (n) => (n === 1 ? "1 word is yours now" : `${n} words are yours now`),
  reviewed: (n) => `You reviewed ${one(n, "word", "words")}`,
  roundOver: "The round is over",
  topicDone: "Topic finished",
  progress: (known, total) => `${known} of ${one(total, "word", "words")}`,
  comesBack: "Comes back later",
  goOn: "Continue",
  newWords: (n) => one(n, "new word", "new words"),
  nextTopic: "The next topic",
  toWords: "Back to the words",
  streak: (n) => (n === 1 ? "Day one" : `${n} days in a row`),
};

const es: StageFinishStrings = {
  gained: (n) => (n === 1 ? "1 palabra ya es tuya" : `${n} palabras ya son tuyas`),
  reviewed: (n) => `Has repasado ${one(n, "palabra", "palabras")}`,
  roundOver: "La ronda ha terminado",
  topicDone: "Tema terminado",
  progress: (known, total) => `${known} de ${one(total, "palabra", "palabras")}`,
  comesBack: "Vuelve más tarde",
  goOn: "Continuar",
  newWords: (n) => one(n, "palabra nueva", "palabras nuevas"),
  nextTopic: "El tema siguiente",
  toWords: "Volver a las palabras",
  streak: (n) => (n === 1 ? "Primer día" : `${n} días seguidos`),
};

const tr: StageFinishStrings = {
  gained: (n) => `${n} kelime artık senin`,
  reviewed: (n) => `${n} kelimeyi tekrar ettin`,
  roundOver: "Tur bitti",
  topicDone: "Konu bitti",
  progress: (known, total) => `${total} kelimeden ${known}`,
  comesBack: "Sonra yine gelir",
  goOn: "Devam et",
  newWords: (n) => `${n} yeni kelime`,
  nextTopic: "Sonraki konu",
  toWords: "Kelimelere dön",
  streak: (n) => (n === 1 ? "İlk gün" : `${n} gün üst üste`),
};

const ALL = { ar, en, es, tr } as const;

export function stageFinishStrings(locale: SupportLocale | null): StageFinishStrings {
  return ALL[locale ?? "en"];
}
