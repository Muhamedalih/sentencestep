/**
 * The words of shadowing in a video lesson (the "videoShadowing" permission), in their own module so the
 * shared dictionaries are not touched. Arabic is the default, as in strings.ts.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface ShadowStrings {
  chooseTitle: string;
  modeShadow: string;
  modeShadowHint: string;
  modeWrite: string;
  modeWriteHint: string;
  modeMix: string;
  modeMixHint: string;
  start: string;
  /** "{n}" of "{total}", "{count}" sentences. */
  partLine: string;
  stepListen: string;
  stepBlind: string;
  stepTogether: string;
  yourTurn: string;
  sayItNow: string;
  listenFirst: string;
  tapToPeek: string;
  togetherTitle: string;
  togetherHint: string;
  again: string;
  nextStep: string;
  nextSentence: string;
  hard: string;
  auto: string;
  autoHint: string;
  /** "{n}" times. */
  repeatTimes: string;
  /** "{mode}". */
  switchMode: string;
  typeThisOne: string;
  transcript: string;
  /** "{n}". */
  hardOnly: string;
  allSentences: string;
  close: string;
  /** "{n}". */
  partDone: string;
  videoDone: string;
  hardListDone: string;
  spoken: string;
  /** "{n}". */
  minutes: string;
  sentences: string;
  hardForYou: string;
  noHard: string;
  /** "{n}". */
  redoHard: string;
  /** "{n}". */
  nextPart: string;
  nextVideo: string;
  backToLibrary: string;
  /** "{n}". */
  partsChip: string;
  /** "{n}" of "{total}". */
  partProgress: string;
  shadowedBadge: string;
}

const ar: ShadowStrings = {
  chooseTitle: "كيف تريد أن تتدرب؟",
  modeShadow: "شادوينغ",
  modeShadowHint: "اسمع الجملة ثم قلها بصوتك",
  modeWrite: "كتابة",
  modeWriteHint: "اكتب ما تسمعه",
  modeMix: "مزيج",
  modeMixHint: "تقول أغلب الجمل وتكتب كل خامسة",
  start: "ابدأ",
  partLine: "الجزء {n} من {total} · {count} جمل",
  stepListen: "اسمع",
  stepBlind: "بلا نص",
  stepTogether: "معًا",
  yourTurn: "دورك",
  sayItNow: "قلها بصوتك الآن",
  listenFirst: "استمع جيدًا…",
  tapToPeek: "اضغط لترى الجملة",
  togetherTitle: "تكلّم مع المتحدث",
  togetherHint: "ابدأ مع أول كلمة ولا تتوقف",
  again: "أعد",
  nextStep: "الخطوة التالية",
  nextSentence: "الجملة التالية",
  hard: "صعبة",
  auto: "تلقائي",
  autoHint: "يكمل وحده: اسمع، توقف، كمل",
  repeatTimes: "{n}×",
  switchMode: "طريقة التدريب: {mode}",
  typeThisOne: "هذه الجملة تكتبها",
  transcript: "نص الفيديو",
  hardOnly: "الصعبة فقط ({n})",
  allSentences: "كل الجمل",
  close: "إغلاق",
  partDone: "انتهى الجزء {n}",
  videoDone: "انتهى الفيديو",
  hardListDone: "انتهت الجمل الصعبة",
  spoken: "تكلمت",
  minutes: "{n} د",
  sentences: "الجمل",
  hardForYou: "صعبة عليك",
  noHard: "لم تعلّم أي جملة كصعبة.",
  redoHard: "أعد الصعبة ({n})",
  nextPart: "الجزء {n}",
  nextVideo: "الفيديو التالي",
  backToLibrary: "العودة إلى المكتبة",
  partsChip: "{n} أجزاء",
  partProgress: "الجزء {n} من {total}",
  shadowedBadge: "شادوينغ",
};

const en: ShadowStrings = {
  chooseTitle: "How do you want to practise?",
  modeShadow: "Shadow",
  modeShadowHint: "Listen, then say it aloud",
  modeWrite: "Write",
  modeWriteHint: "Type what you hear",
  modeMix: "Mix",
  modeMixHint: "Say most, write every fifth",
  start: "Start",
  partLine: "Part {n} of {total} · {count} sentences",
  stepListen: "Listen",
  stepBlind: "Blind",
  stepTogether: "Together",
  yourTurn: "your turn",
  sayItNow: "Say it out loud now",
  listenFirst: "Listen closely…",
  tapToPeek: "Tap to peek",
  togetherTitle: "Speak with the speaker",
  togetherHint: "Start with the first word and don't stop",
  again: "Again",
  nextStep: "Next step",
  nextSentence: "Next sentence",
  hard: "Hard",
  auto: "Auto",
  autoHint: "Hands-free: listen, pause, go on",
  repeatTimes: "{n}×",
  switchMode: "Practice: {mode}",
  typeThisOne: "Type this one",
  transcript: "Transcript",
  hardOnly: "Hard only ({n})",
  allSentences: "All sentences",
  close: "Close",
  partDone: "Part {n} done",
  videoDone: "Video done",
  hardListDone: "Hard sentences done",
  spoken: "Spoken",
  minutes: "{n} min",
  sentences: "Sentences",
  hardForYou: "Hard for you",
  noHard: "You marked no sentence as hard.",
  redoHard: "Redo hard ({n})",
  nextPart: "Part {n}",
  nextVideo: "Next video",
  backToLibrary: "Back to the library",
  partsChip: "{n} parts",
  partProgress: "Part {n} of {total}",
  shadowedBadge: "Shadowed",
};

const es: ShadowStrings = {
  ...en,
  chooseTitle: "¿Cómo quieres practicar?",
  modeShadow: "Shadowing",
  modeShadowHint: "Escucha y dilo en voz alta",
  modeWrite: "Escribir",
  modeWriteHint: "Escribe lo que oyes",
  modeMix: "Mezcla",
  modeMixHint: "Di la mayoría, escribe cada quinta",
  start: "Empezar",
  partLine: "Parte {n} de {total} · {count} frases",
  stepListen: "Escucha",
  stepBlind: "Sin texto",
  stepTogether: "Juntos",
  yourTurn: "tu turno",
  sayItNow: "Dilo en voz alta ahora",
  listenFirst: "Escucha bien…",
  tapToPeek: "Toca para ver",
  togetherTitle: "Habla con el hablante",
  togetherHint: "Empieza con la primera palabra y no pares",
  again: "Otra vez",
  nextStep: "Siguiente paso",
  nextSentence: "Siguiente frase",
  hard: "Difícil",
  auto: "Auto",
  autoHint: "Sin manos: escucha, pausa, sigue",
  switchMode: "Práctica: {mode}",
  typeThisOne: "Esta la escribes",
  transcript: "Transcripción",
  hardOnly: "Solo difíciles ({n})",
  allSentences: "Todas las frases",
  close: "Cerrar",
  partDone: "Parte {n} terminada",
  videoDone: "Vídeo terminado",
  hardListDone: "Frases difíciles terminadas",
  spoken: "Hablado",
  sentences: "Frases",
  hardForYou: "Difíciles para ti",
  noHard: "No marcaste ninguna frase como difícil.",
  redoHard: "Repetir difíciles ({n})",
  nextPart: "Parte {n}",
  nextVideo: "Siguiente vídeo",
  backToLibrary: "Volver a la biblioteca",
  partsChip: "{n} partes",
  partProgress: "Parte {n} de {total}",
};

const tr: ShadowStrings = {
  ...en,
  chooseTitle: "Nasıl çalışmak istersin?",
  modeShadow: "Gölgeleme",
  modeShadowHint: "Dinle, sonra yüksek sesle söyle",
  modeWrite: "Yaz",
  modeWriteHint: "Duyduğunu yaz",
  modeMix: "Karışık",
  modeMixHint: "Çoğunu söyle, her beşinciyi yaz",
  start: "Başla",
  partLine: "Bölüm {n}/{total} · {count} cümle",
  stepListen: "Dinle",
  stepBlind: "Metinsiz",
  stepTogether: "Birlikte",
  yourTurn: "sıra sende",
  sayItNow: "Şimdi yüksek sesle söyle",
  listenFirst: "İyi dinle…",
  tapToPeek: "Görmek için dokun",
  togetherTitle: "Konuşmacıyla birlikte konuş",
  togetherHint: "İlk kelimeyle başla ve durma",
  again: "Tekrar",
  nextStep: "Sonraki adım",
  nextSentence: "Sonraki cümle",
  hard: "Zor",
  auto: "Otomatik",
  autoHint: "Eller serbest: dinle, dur, devam et",
  switchMode: "Çalışma: {mode}",
  typeThisOne: "Bunu yazacaksın",
  transcript: "Metin",
  hardOnly: "Sadece zorlar ({n})",
  allSentences: "Tüm cümleler",
  close: "Kapat",
  partDone: "Bölüm {n} bitti",
  videoDone: "Video bitti",
  hardListDone: "Zor cümleler bitti",
  spoken: "Konuştun",
  minutes: "{n} dk",
  sentences: "Cümleler",
  hardForYou: "Senin için zor",
  noHard: "Hiçbir cümleyi zor olarak işaretlemedin.",
  redoHard: "Zorları tekrarla ({n})",
  nextPart: "Bölüm {n}",
  nextVideo: "Sonraki video",
  backToLibrary: "Kütüphaneye dön",
  partsChip: "{n} bölüm",
  partProgress: "Bölüm {n}/{total}",
  shadowedBadge: "Gölgelendi",
};

export function shadowStrings(locale: SupportLocale | null): ShadowStrings {
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return ar;
}
