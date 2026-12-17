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
  pick: (n: number, total: number) => string;
  pickAgain: string;
  match: string;
  fromScene: string;
  listen: string;
  next: string;
  toPick: string;
  tapOn: string;
  mic: {
    idle: string;
    listening: string;
    checking: string;
    right: string;
    close: string;
    nothing: string;
    failed: string;
    heard: string;
    say: string;
    stop: string;
  };
  closeHeadline: string;
  firstTime: string;
  saidAloud: string;
  finish: string;
}

const EN: SceneCalmStrings = {
  title: "Closing the scene",
  phases: ["Meet & say", "Pick", "Match"],
  meet: (n, total) => `Meet it and say it · ${n} of ${total}`,
  pick: (n, total) => `Pick the word · ${n} of ${total}`,
  pickAgain: "Pick the word · once more",
  match: "Match each word with its meaning",
  fromScene: "From the scene",
  listen: "Listen",
  next: "Next",
  toPick: "On to picking",
  tapOn: "Tap anywhere to go on",
  mic: {
    idle: "Say it aloud",
    listening: "Listening…",
    checking: "One moment…",
    right: "Excellent!",
    close: "Close! Listen and try again",
    nothing: "I heard nothing, try again",
    failed: "Your voice didn't reach us, try again",
    heard: "Heard:",
    say: "Say the word aloud",
    stop: "Stop recording",
  },
  closeHeadline: "The scene's words are yours",
  firstTime: "right the first time",
  saidAloud: "said aloud",
  finish: "Finish",
};

const AR: SceneCalmStrings = {
  title: "ختام المشهد",
  phases: ["تعرّف وقُلها", "اختر", "طابِق"],
  meet: (n, total) => `تعرّف وقُلها · ${n} من ${total}`,
  pick: (n, total) => `اختر الكلمة · ${n} من ${total}`,
  pickAgain: "اختر الكلمة · مرة أخرى",
  match: "طابِق الكلمة بمعناها",
  fromScene: "من المشهد",
  listen: "استمع",
  next: "التالي",
  toPick: "إلى الاختيار",
  tapOn: "اضغط في أي مكان للمتابعة",
  mic: {
    idle: "قلها بصوتك",
    listening: "أسمعك…",
    checking: "لحظة…",
    right: "ممتاز!",
    close: "قريبة! استمع إليها وجرّب",
    nothing: "لم أسمع شيئاً، جرّب مرة أخرى",
    failed: "لم يصل صوتك، جرّب مرة أخرى",
    heard: "سمعت:",
    say: "قل الكلمة بصوتك",
    stop: "إنهاء التسجيل",
  },
  closeHeadline: "كلمات المشهد صارت لك",
  firstTime: "من أول مرة",
  saidAloud: "قلتها بصوتك",
  finish: "إنهاء",
};

const ES: SceneCalmStrings = {
  title: "Cierre de la escena",
  phases: ["Conoce y di", "Elige", "Une"],
  meet: (n, total) => `Conócela y dila · ${n} de ${total}`,
  pick: (n, total) => `Elige la palabra · ${n} de ${total}`,
  pickAgain: "Elige la palabra · otra vez",
  match: "Une cada palabra con su significado",
  fromScene: "De la escena",
  listen: "Escuchar",
  next: "Siguiente",
  toPick: "A elegir",
  tapOn: "Toca en cualquier lugar para seguir",
  mic: {
    idle: "Dila en voz alta",
    listening: "Te escucho…",
    checking: "Un momento…",
    right: "¡Excelente!",
    close: "¡Casi! Escúchala y prueba otra vez",
    nothing: "No oí nada, prueba otra vez",
    failed: "Tu voz no llegó, prueba otra vez",
    heard: "Oí:",
    say: "Di la palabra en voz alta",
    stop: "Terminar la grabación",
  },
  closeHeadline: "Las palabras de la escena ya son tuyas",
  firstTime: "a la primera",
  saidAloud: "dichas en voz alta",
  finish: "Terminar",
};

const TR: SceneCalmStrings = {
  title: "Sahnenin kapanışı",
  phases: ["Tanı ve söyle", "Seç", "Eşleştir"],
  meet: (n, total) => `Tanı ve söyle · ${n} / ${total}`,
  pick: (n, total) => `Kelimeyi seç · ${n} / ${total}`,
  pickAgain: "Kelimeyi seç · bir kez daha",
  match: "Her kelimeyi anlamıyla eşleştir",
  fromScene: "Sahneden",
  listen: "Dinle",
  next: "İleri",
  toPick: "Seçmeye geç",
  tapOn: "Devam etmek için herhangi bir yere dokun",
  mic: {
    idle: "Sesli söyle",
    listening: "Dinliyorum…",
    checking: "Bir saniye…",
    right: "Harika!",
    close: "Yaklaştın! Dinle ve tekrar dene",
    nothing: "Bir şey duymadım, tekrar dene",
    failed: "Sesin ulaşmadı, tekrar dene",
    heard: "Duyduğum:",
    say: "Kelimeyi sesli söyle",
    stop: "Kaydı bitir",
  },
  closeHeadline: "Sahnenin kelimeleri artık senin",
  firstTime: "ilk seferde",
  saidAloud: "sesli söylendi",
  finish: "Bitir",
};

const BY_LOCALE: Record<SupportLocale, SceneCalmStrings> = { ar: AR, es: ES, tr: TR };

export function sceneCalmStrings(locale: SupportLocale | null | undefined): SceneCalmStrings {
  return (locale && BY_LOCALE[locale]) || EN;
}
