/**
 * The words of the calm words step of the day's scene (permission sceneWordsCalm), kept here like the
 * scene's own strings so they ship without touching the shared dictionaries. Written by hand.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface SceneCalmStrings {
  title: string;
  /** The three parts of the progress bar. */
  phases: readonly [string, string, string];
  meet: (n: number, total: number) => string;
  /** A meaning chosen wrong comes back at the end of the first part. */
  meetAgain: string;
  pick: (n: number, total: number) => string;
  pickAgain: string;
  match: string;
  fromScene: string;
  listen: string;
  next: string;
  toPick: string;
  tapOn: string;
}

const EN: SceneCalmStrings = {
  title: "Closing the scene",
  phases: ["Hear & choose", "Fill in", "Match"],
  meet: (n, total) => `Hear it, choose its meaning · ${n} of ${total}`,
  meetAgain: "Choose its meaning · once more",
  pick: (n, total) => `Pick the word · ${n} of ${total}`,
  pickAgain: "Pick the word · once more",
  match: "Match each word with its meaning",
  fromScene: "From the scene",
  listen: "Listen",
  next: "Next",
  toPick: "On to picking",
  tapOn: "Tap anywhere to go on",
};

const AR: SceneCalmStrings = {
  title: "ختام المشهد",
  phases: ["اسمع واختر", "أكمل الفراغ", "طابِق"],
  meet: (n, total) => `اسمعها واختر معناها · ${n} من ${total}`,
  meetAgain: "اختر معناها · مرة أخرى",
  pick: (n, total) => `اختر الكلمة · ${n} من ${total}`,
  pickAgain: "اختر الكلمة · مرة أخرى",
  match: "طابِق الكلمة بمعناها",
  fromScene: "من المشهد",
  listen: "استمع",
  next: "التالي",
  toPick: "إلى الاختيار",
  tapOn: "اضغط في أي مكان للمتابعة",
};

const ES: SceneCalmStrings = {
  title: "Cierre de la escena",
  phases: ["Escucha y elige", "Completa", "Une"],
  meet: (n, total) => `Escúchala y elige su significado · ${n} de ${total}`,
  meetAgain: "Elige su significado · otra vez",
  pick: (n, total) => `Elige la palabra · ${n} de ${total}`,
  pickAgain: "Elige la palabra · otra vez",
  match: "Une cada palabra con su significado",
  fromScene: "De la escena",
  listen: "Escuchar",
  next: "Siguiente",
  toPick: "A elegir",
  tapOn: "Toca en cualquier lugar para seguir",
};

const TR: SceneCalmStrings = {
  title: "Sahnenin kapanışı",
  phases: ["Dinle ve seç", "Boşluğu doldur", "Eşleştir"],
  meet: (n, total) => `Dinle, anlamını seç · ${n} / ${total}`,
  meetAgain: "Anlamını seç · bir kez daha",
  pick: (n, total) => `Kelimeyi seç · ${n} / ${total}`,
  pickAgain: "Kelimeyi seç · bir kez daha",
  match: "Her kelimeyi anlamıyla eşleştir",
  fromScene: "Sahneden",
  listen: "Dinle",
  next: "İleri",
  toPick: "Seçmeye geç",
  tapOn: "Devam etmek için herhangi bir yere dokun",
};

const BY_LOCALE: Record<SupportLocale, SceneCalmStrings> = { ar: AR, es: ES, tr: TR };

export function sceneCalmStrings(locale: SupportLocale | null | undefined): SceneCalmStrings {
  return (locale && BY_LOCALE[locale]) || EN;
}
