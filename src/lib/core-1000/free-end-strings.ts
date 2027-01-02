import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the page after the free first station, beside stageFinishStrings and the subscribe pop-up's. */
export interface FreeEndStrings {
  /** What is left of the stage. */
  left: (words: number, stage: number) => string;
  /** Nothing is left of it. */
  stageDone: (stage: number) => string;
  /** Over the next word's picture: the word itself stays hidden. */
  ask: string;
  unlock: string;
  /** {price}: the 6-month plan's whole price. */
  price: string;
  road: string;
}

const arLeft = (n: number) =>
  n === 1
    ? "كلمة واحدة"
    : n === 2
      ? "كلمتان"
      : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "كلمات" : "كلمة"}`;

const ar: FreeEndStrings = {
  left: (n, stage) => `بقيت ${arLeft(n)} في المرحلة ${stage}`,
  stageDone: (stage) => `أتممت المرحلة ${stage}`,
  ask: "ما هذه الكلمة بالإنجليزية؟",
  unlock: "افتح جميع دروس البريميوم",
  price: "6 أشهر بـ {price}",
  road: "العودة إلى الطريق",
};

const en: FreeEndStrings = {
  left: (n, stage) => `${n} ${n === 1 ? "word" : "words"} left in stage ${stage}`,
  stageDone: (stage) => `You finished stage ${stage}`,
  ask: "What is this word in English?",
  unlock: "Unlock every Premium lesson",
  price: "6 months for {price}",
  road: "Back to the road",
};

const es: FreeEndStrings = {
  left: (n, stage) =>
    n === 1 ? `Queda 1 palabra en la etapa ${stage}` : `Quedan ${n} palabras en la etapa ${stage}`,
  stageDone: (stage) => `Has terminado la etapa ${stage}`,
  ask: "¿Cómo se dice en inglés?",
  unlock: "Desbloquea todo Premium",
  price: "6 meses por {price}",
  road: "Volver al camino",
};

const tr: FreeEndStrings = {
  left: (n, stage) => `${stage}. aşamada ${n} kelime kaldı`,
  stageDone: (stage) => `${stage}. aşamayı bitirdin`,
  ask: "Bu kelimenin İngilizcesi ne?",
  unlock: "Tüm Premium dersleri aç",
  price: "6 ay {price}",
  road: "Yola dön",
};

export function freeEndStrings(locale: SupportLocale | null | undefined): FreeEndStrings {
  return locale === "ar" ? ar : locale === "es" ? es : locale === "tr" ? tr : en;
}
