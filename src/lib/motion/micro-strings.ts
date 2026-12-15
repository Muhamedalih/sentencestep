/**
 * The words of the microMotion permission's new pieces: the grown episode tile and the «Put the
 * events in order» card at the end of a series episode. Kept here, like the scene's strings, so they
 * ship without touching the shared dictionaries. English is what a learner with no support language
 * reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface MicroStrings {
  /** The grown episode tile's button. */
  startEpisode: string;
  /** "6 min" on the grown tile. */
  minutes: (n: number) => string;
  /** "12 sentences" on the grown tile. */
  sentences: (n: number) => string;
  close: string;
  /** The events card's title and its line before it opens. */
  orderTitle: string;
  orderHint: string;
  orderOpen: string;
  /** Over the sentences once it is open. */
  orderHow: string;
  /** The handle's name, for a screen reader. */
  dragHandle: string;
  check: string;
  right: string;
  wrong: string;
  again: string;
}

const STRINGS: Record<"en" | SupportLocale, MicroStrings> = {
  en: {
    startEpisode: "Start the episode",
    minutes: (n) => `${n} min`,
    sentences: (n) => `${n} sentences`,
    close: "Close",
    orderTitle: "Put the events in order",
    orderHint: "Optional · four lines from this episode",
    orderOpen: "Try it",
    orderHow: "Drag the lines from the first event to the last.",
    dragHandle: "Drag to move",
    check: "Check",
    right: "Right order. You followed the whole episode.",
    wrong: "Not quite. The lines in red are out of place.",
    again: "Try again",
  },
  ar: {
    startEpisode: "ابدأ الحلقة",
    minutes: (n) => `${n} دقائق`,
    sentences: (n) => `${n} جملة`,
    close: "إغلاق",
    orderTitle: "رتّب أحداث الحلقة",
    orderHint: "اختياري · أربع جمل من هذه الحلقة",
    orderOpen: "جرّب",
    orderHow: "اسحب الجمل لترتيبها من أول حدث إلى آخره.",
    dragHandle: "اسحب للتحريك",
    check: "تحقق",
    right: "الترتيب صحيح. تابعت الحلقة كلها.",
    wrong: "ليس تماماً. الجمل الحمراء في غير مكانها.",
    again: "أعد المحاولة",
  },
  es: {
    startEpisode: "Empezar el episodio",
    minutes: (n) => `${n} min`,
    sentences: (n) => `${n} frases`,
    close: "Cerrar",
    orderTitle: "Ordena los hechos",
    orderHint: "Opcional · cuatro frases de este episodio",
    orderOpen: "Probar",
    orderHow: "Arrastra las frases del primer hecho al último.",
    dragHandle: "Arrastra para mover",
    check: "Comprobar",
    right: "Orden correcto. Seguiste todo el episodio.",
    wrong: "Casi. Las frases en rojo no están en su sitio.",
    again: "Otra vez",
  },
  tr: {
    startEpisode: "Bölümü başlat",
    minutes: (n) => `${n} dk`,
    sentences: (n) => `${n} cümle`,
    close: "Kapat",
    orderTitle: "Olayları sıraya koy",
    orderHint: "İsteğe bağlı · bu bölümden dört cümle",
    orderOpen: "Dene",
    orderHow: "Cümleleri ilk olaydan sonuncuya sürükle.",
    dragHandle: "Taşımak için sürükle",
    check: "Kontrol et",
    right: "Doğru sıra. Bölümün tamamını takip ettin.",
    wrong: "Tam değil. Kırmızı cümleler yerinde değil.",
    again: "Tekrar dene",
  },
};

export function microStrings(locale: SupportLocale | null | undefined): MicroStrings {
  return STRINGS[locale ?? "en"];
}
