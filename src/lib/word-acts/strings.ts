import type { SupportLocale } from "@/lib/i18n/locales";

/** The few words the quiet stage has of its own (permission wordActs). */
export interface StageStrings {
  pickPicture: string;
  gotIt: string;
  next: string;
  finish: string;
  replay: string;
  listen: string;
  back: string;
  forward: string;
  /** The scene's parts. */
  pickMeaning: string;
  pickWord: string;
  match: string;
  sceneDone: string;
  goOn: string;
}

const AR: StageStrings = {
  pickPicture: "أي صورة تطابق الكلمة؟",
  gotIt: "فهمتها",
  next: "التالي",
  finish: "أنهِ الجولة",
  replay: "أعد الحركة",
  listen: "استمع",
  back: "الشاشة السابقة",
  forward: "الشاشة التالية",
  pickMeaning: "اختر معناها",
  pickWord: "اختر الكلمة الناقصة",
  match: "طابِق الكلمة بمعناها",
  sceneDone: "انتهى المشهد",
  goOn: "كمّل",
};
const EN: StageStrings = {
  pickPicture: "Which picture shows the word?",
  gotIt: "Got it",
  next: "Next",
  finish: "Finish the round",
  replay: "Play it again",
  listen: "Listen",
  back: "The screen before",
  forward: "The next screen",
  pickMeaning: "Choose its meaning",
  pickWord: "Choose the missing word",
  match: "Match each word with its meaning",
  sceneDone: "The scene is over",
  goOn: "Go on",
};
const ES: StageStrings = {
  pickPicture: "¿Qué imagen muestra la palabra?",
  gotIt: "Entendido",
  next: "Siguiente",
  finish: "Terminar la ronda",
  replay: "Repetir",
  listen: "Escuchar",
  back: "La pantalla anterior",
  forward: "La pantalla siguiente",
  pickMeaning: "Elige su significado",
  pickWord: "Elige la palabra que falta",
  match: "Une cada palabra con su significado",
  sceneDone: "La escena ha terminado",
  goOn: "Continuar",
};
const TR: StageStrings = {
  pickPicture: "Hangi resim kelimeyi gösteriyor?",
  gotIt: "Anladım",
  next: "Sonraki",
  finish: "Turu bitir",
  replay: "Tekrar oynat",
  listen: "Dinle",
  back: "Önceki ekran",
  forward: "Sonraki ekran",
  pickMeaning: "Anlamını seç",
  pickWord: "Eksik kelimeyi seç",
  match: "Her kelimeyi anlamıyla eşleştir",
  sceneDone: "Sahne bitti",
  goOn: "Devam et",
};

export function stageStrings(locale: SupportLocale | null | undefined): StageStrings {
  return locale === "ar" ? AR : locale === "es" ? ES : locale === "tr" ? TR : EN;
}
