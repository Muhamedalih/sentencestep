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
  /** After a written answer. `wrote` stands before what was written. */
  wrote: string;
  /** The one mistake; {a} is the word's letter, {b} the written one. */
  slipSwap: string;
  slipMissing: string;
  slipExtra: string;
  slipMany: (count: number) => string;
  allRight: string;
  /** The scene's parts. */
  pickMeaning: string;
  pickWord: string;
  match: string;
  /** The board of the matching is complete. */
  matched: string;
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
  wrote: "كتبتَ",
  slipSwap: "الصحيح {a} وليس {b}",
  slipMissing: "ينقصها الحرف {a}",
  slipExtra: "الحرف {b} زائد",
  slipMany: (n) => `الخطأ في ${n === 2 ? "حرفين" : n <= 10 ? `${n} حروف` : `${n} حرفًا`}`,
  allRight: "صحيح، كل الحروف في مكانها",
  pickMeaning: "اختر معناها",
  pickWord: "اختر الكلمة الناقصة",
  match: "طابِق الكلمة بمعناها",
  matched: "اكتملت",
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
  wrote: "You wrote",
  slipSwap: "It is {a}, not {b}",
  slipMissing: "The letter {a} is missing",
  slipExtra: "The letter {b} is one too many",
  slipMany: (n) => `${n} letters are wrong`,
  allRight: "Right, every letter is in place",
  pickMeaning: "Choose its meaning",
  pickWord: "Choose the missing word",
  match: "Match each word with its meaning",
  matched: "Complete",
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
  wrote: "Escribiste",
  slipSwap: "Es {a}, no {b}",
  slipMissing: "Falta la letra {a}",
  slipExtra: "Sobra la letra {b}",
  slipMany: (n) => `Hay ${n} letras mal`,
  allRight: "Correcto, todas las letras en su sitio",
  pickMeaning: "Elige su significado",
  pickWord: "Elige la palabra que falta",
  match: "Une cada palabra con su significado",
  matched: "Completado",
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
  wrote: "Yazdığın",
  slipSwap: "{b} değil, {a}",
  slipMissing: "{a} harfi eksik",
  slipExtra: "{b} harfi fazla",
  slipMany: (n) => `${n} harf yanlış`,
  allRight: "Doğru, bütün harfler yerinde",
  pickMeaning: "Anlamını seç",
  pickWord: "Eksik kelimeyi seç",
  match: "Her kelimeyi anlamıyla eşleştir",
  matched: "Tamamlandı",
  sceneDone: "Sahne bitti",
  goOn: "Devam et",
};

export function stageStrings(locale: SupportLocale | null | undefined): StageStrings {
  return locale === "ar" ? AR : locale === "es" ? ES : locale === "tr" ? TR : EN;
}
