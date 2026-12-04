/**
 * The words of shadowing in a video lesson (the "videoShadowing" permission), in their own module so the
 * shared dictionaries are not touched. Arabic is the default, as in strings.ts.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface ShadowStrings {
  chooseTitle: string;
  modeShadow: string;
  modeShadowHint: string;
  modeFlow: string;
  modeFlowHint: string;
  modeWrite: string;
  modeWriteHint: string;
  /** The laptop chooser's cards (videoLaptopLook): one short line under each way. */
  cardListen: string;
  cardShadow: string;
  cardType: string;
  start: string;
  /** "{n}" of "{total}", "{count}" sentences. */
  partLine: string;
  listenFirst: string;
  tapToPeek: string;
  micStarting: string;
  readNow: string;
  tapToFinish: string;
  tapToSpeak: string;
  checking: string;
  heard: string;
  nothingHeard: string;
  /** Under a sentence with names or sounds in it, when reading aloud. */
  skipHint: string;
  /** A sentence of names and sounds only: nothing to read. */
  nothingToRead: string;
  great: string;
  good: string;
  tryAgainTitle: string;
  readAgain: string;
  listenAgain: string;
  next: string;
  movingOn: string;
  micDenied: string;
  micUnsupported: string;
  checkFailed: string;
  pause: string;
  play: string;
  resume: string;
  typeIt: string;
  sayIt: string;
  previous: string;
  pausedHint: string;
  flowHint: string;
  hard: string;
  /** "{mode}". */
  switchMode: string;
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
  /** The phone's Listen / Shadow / Type tabs and its floating bar. */
  tabListen: string;
  tabShadow: string;
  tabType: string;
  barSlow: string;
  barSubtitles: string;
  barRepeat: string;
  /** Shadow's card in the competitor's look (videoShadowLook). */
  lookListenFirst: string;
  lookSpeak: string;
  lookStop: string;
  lookListening: string;
  lookChecking: string;
  /** "{score}" */
  lookPerfect: string;
  lookGood: string;
  lookLow: string;
  lookAllClear: string;
  /** "{n}" of "{total}" */
  lookSomeClear: string;
  lookNative: string;
  lookNativeSub: string;
  lookMe: string;
  lookMeSub: string;
  lookYouSaid: string;
  lookTryAgain: string;
}

const ar: ShadowStrings = {
  cardListen: "تابع الفيديو مع النص",
  cardShadow: "انطق ونقيّم كل كلمة",
  cardType: "اكتب ما تسمعه",
  chooseTitle: "كيف تريد أن تتدرب؟",
  modeShadow: "اقرأ بصوتك",
  modeShadowHint: "اسمع الجملة ثم اقرأها بالمايكروفون، ونقيّم نطقك كلمة كلمة",
  modeFlow: "مشاهدة متواصلة",
  modeFlowHint: "الفيديو يستمر مع الجمل وترجمتها، وأوقفه متى شئت لتكتب أو تقرأ",
  modeWrite: "كتابة",
  modeWriteHint: "اكتب ما تسمعه",
  start: "ابدأ",
  partLine: "الجزء {n} من {total} · {count} جمل",
  listenFirst: "استمع جيدًا…",
  tapToPeek: "اضغط لترى الجملة",
  micStarting: "جاري تشغيل المايكروفون…",
  readNow: "اقرأ الجملة الآن",
  tapToFinish: "اضغط عند الانتهاء",
  tapToSpeak: "اضغط واقرأ",
  checking: "جاري تقييم نطقك…",
  heard: "سمعنا:",
  nothingHeard: "لم نسمع صوتك. اقترب من المايكروفون وأعد.",
  skipHint: "الكلمات الباهتة أسماء أو أصوات، لا تحتاج أن تقرأها.",
  nothingToRead: "لا شيء للقراءة هنا، أسماء وأصوات فقط.",
  great: "ممتاز",
  good: "جيد",
  tryAgainTitle: "حاول مرة أخرى",
  readAgain: "أعد القراءة",
  listenAgain: "اسمعها",
  next: "التالية",
  movingOn: "ننتقل للجملة التالية…",
  micDenied: "المايكروفون مقفل. اسمح به من إعدادات المتصفح (رمز القفل بجانب العنوان) ثم أعد.",
  micUnsupported: "هذا المتصفح لا يسمح بالتسجيل. افتح الموقع في Chrome أو Safari.",
  checkFailed: "تعذّر التقييم الآن. حاول مرة أخرى.",
  pause: "إيقاف",
  play: "تشغيل",
  resume: "أكمل الفيديو",
  typeIt: "اكتبها",
  sayIt: "اقرأها",
  previous: "الجملة السابقة",
  pausedHint: "توقف الفيديو. تدرّب على هذه الجملة:",
  flowHint: "أوقف الفيديو متى شئت لتتدرب على الجملة",
  hard: "صعبة",
  switchMode: "طريقة التدريب: {mode}",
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
  shadowedBadge: "قرأته بصوتك",
  tabListen: "استماع",
  tabShadow: "ترديد",
  tabType: "كتابة",
  barSlow: "أبطأ",
  barSubtitles: "النص",
  barRepeat: "تكرار",
  lookListenFirst: "استمع أولاً…",
  lookSpeak: "اضغط وتكلّم",
  lookStop: "إيقاف",
  lookListening: "أستمع إليك…",
  lookChecking: "نتحقق من نطقك…",
  lookPerfect: "ممتاز! {score}%",
  lookGood: "أحسنت! {score}%",
  lookLow: "حاول مرة أخرى · {score}%",
  lookAllClear: "كل كلمة كانت واضحة",
  lookSomeClear: "{n} من {total} كلمات كانت واضحة",
  lookNative: "الأصل",
  lookNativeSub: "من الفيديو",
  lookMe: "أنا",
  lookMeSub: "تسجيلك",
  lookYouSaid: "قلتَ",
  lookTryAgain: "حاول مجددًا",
};

const en: ShadowStrings = {
  cardListen: "Follow the video and its text",
  cardShadow: "Say it, we check each word",
  cardType: "Type what you hear",
  chooseTitle: "How do you want to practise?",
  modeShadow: "Read aloud",
  modeShadowHint: "Listen, then read it into the microphone; we check every word",
  modeFlow: "Non-stop",
  modeFlowHint:
    "The video plays on with each sentence and its meaning; pause any time to type or read",
  modeWrite: "Write",
  modeWriteHint: "Type what you hear",
  start: "Start",
  partLine: "Part {n} of {total} · {count} sentences",
  listenFirst: "Listen closely…",
  tapToPeek: "Tap to peek",
  micStarting: "Starting the microphone…",
  readNow: "Read the sentence now",
  tapToFinish: "Tap when you're done",
  tapToSpeak: "Tap and read",
  checking: "Checking your reading…",
  heard: "We heard:",
  nothingHeard: "We didn't hear you. Get closer to the microphone and try again.",
  skipHint: "Faded words are names or sounds: you don't need to read them.",
  nothingToRead: "Nothing to read here, only names and sounds.",
  great: "Excellent",
  good: "Good",
  tryAgainTitle: "Try again",
  readAgain: "Read again",
  listenAgain: "Listen",
  next: "Next",
  movingOn: "On to the next sentence…",
  micDenied:
    "The microphone is blocked. Allow it in the browser's settings (the lock by the address), then try again.",
  micUnsupported: "This browser can't record. Open the site in Chrome or Safari.",
  checkFailed: "Couldn't check it right now. Try again.",
  pause: "Pause",
  play: "Play",
  resume: "Resume the video",
  typeIt: "Type it",
  sayIt: "Read it",
  previous: "Previous sentence",
  pausedHint: "Paused. Practise this sentence:",
  flowHint: "Pause any time to practise the sentence",
  hard: "Hard",
  switchMode: "Practice: {mode}",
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
  shadowedBadge: "Read aloud",
  tabListen: "Listen",
  tabShadow: "Shadow",
  tabType: "Type",
  barSlow: "Slow",
  barSubtitles: "Subtitles",
  barRepeat: "Repeat",
  lookListenFirst: "Listen first…",
  lookSpeak: "Tap to speak",
  lookStop: "Stop",
  lookListening: "Listening…",
  lookChecking: "Checking…",
  lookPerfect: "Perfect! {score}%",
  lookGood: "Great! {score}%",
  lookLow: "Try again · {score}%",
  lookAllClear: "Every word was clear",
  lookSomeClear: "{n} of {total} words were clear",
  lookNative: "Native",
  lookNativeSub: "from the video",
  lookMe: "Me",
  lookMeSub: "your recording",
  lookYouSaid: "You said",
  lookTryAgain: "Try again",
};

const es: ShadowStrings = {
  ...en,
  cardListen: "Sigue el vídeo con su texto",
  cardShadow: "Dilo y revisamos cada palabra",
  cardType: "Escribe lo que oyes",
  chooseTitle: "¿Cómo quieres practicar?",
  modeShadow: "Leer en voz alta",
  modeShadowHint: "Escucha y léela al micrófono; revisamos cada palabra",
  modeFlow: "Sin pausas",
  modeFlowHint:
    "El vídeo sigue con cada frase y su significado; pausa cuando quieras para escribir o leer",
  modeWrite: "Escribir",
  modeWriteHint: "Escribe lo que oyes",
  start: "Empezar",
  partLine: "Parte {n} de {total} · {count} frases",
  listenFirst: "Escucha bien…",
  tapToPeek: "Toca para ver",
  micStarting: "Encendiendo el micrófono…",
  readNow: "Lee la frase ahora",
  tapToFinish: "Toca al terminar",
  tapToSpeak: "Toca y lee",
  checking: "Revisando tu lectura…",
  heard: "Oímos:",
  nothingHeard: "No te oímos. Acércate al micrófono y repite.",
  skipHint: "Las palabras atenuadas son nombres o sonidos: no hace falta leerlas.",
  nothingToRead: "Aquí no hay nada que leer, solo nombres y sonidos.",
  great: "Excelente",
  good: "Bien",
  tryAgainTitle: "Inténtalo otra vez",
  readAgain: "Leer otra vez",
  listenAgain: "Escuchar",
  next: "Siguiente",
  movingOn: "Vamos a la siguiente frase…",
  micDenied:
    "El micrófono está bloqueado. Permítelo en los ajustes del navegador (el candado junto a la dirección) y repite.",
  micUnsupported: "Este navegador no puede grabar. Abre el sitio en Chrome o Safari.",
  checkFailed: "No se pudo revisar ahora. Inténtalo otra vez.",
  pause: "Pausa",
  play: "Reproducir",
  resume: "Seguir el vídeo",
  typeIt: "Escríbela",
  sayIt: "Léela",
  previous: "Frase anterior",
  pausedHint: "En pausa. Practica esta frase:",
  flowHint: "Pausa cuando quieras para practicar la frase",
  hard: "Difícil",
  switchMode: "Práctica: {mode}",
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
  shadowedBadge: "Leído en voz alta",
  tabListen: "Escuchar",
  tabShadow: "Imitar",
  tabType: "Escribir",
  barSlow: "Lento",
  barSubtitles: "Subtítulos",
  barRepeat: "Repetir",
  lookListenFirst: "Escucha primero…",
  lookSpeak: "Toca y habla",
  lookStop: "Parar",
  lookListening: "Escuchando…",
  lookChecking: "Comprobando…",
  lookPerfect: "¡Perfecto! {score}%",
  lookGood: "¡Muy bien! {score}%",
  lookLow: "Inténtalo de nuevo · {score}%",
  lookAllClear: "Cada palabra se entendió",
  lookSomeClear: "{n} de {total} palabras se entendieron",
  lookNative: "Original",
  lookNativeSub: "del vídeo",
  lookMe: "Yo",
  lookMeSub: "tu grabación",
  lookYouSaid: "Dijiste",
  lookTryAgain: "Otra vez",
};

const tr: ShadowStrings = {
  ...en,
  cardListen: "Videoyu metniyle izle",
  cardShadow: "Söyle, her kelimeyi kontrol ederiz",
  cardType: "Duyduğunu yaz",
  chooseTitle: "Nasıl çalışmak istersin?",
  modeShadow: "Sesli oku",
  modeShadowHint: "Dinle, sonra mikrofona oku; her kelimeyi kontrol ederiz",
  modeFlow: "Kesintisiz",
  modeFlowHint:
    "Video her cümle ve anlamıyla devam eder; yazmak ya da okumak için istediğin an durdur",
  modeWrite: "Yaz",
  modeWriteHint: "Duyduğunu yaz",
  start: "Başla",
  partLine: "Bölüm {n}/{total} · {count} cümle",
  listenFirst: "İyi dinle…",
  tapToPeek: "Görmek için dokun",
  micStarting: "Mikrofon açılıyor…",
  readNow: "Cümleyi şimdi oku",
  tapToFinish: "Bitince dokun",
  tapToSpeak: "Dokun ve oku",
  checking: "Okuman kontrol ediliyor…",
  heard: "Duyduğumuz:",
  nothingHeard: "Sesini duyamadık. Mikrofona yaklaş ve tekrar dene.",
  skipHint: "Soluk kelimeler isim ya da ses: onları okuman gerekmez.",
  nothingToRead: "Burada okunacak bir şey yok, sadece isimler ve sesler.",
  great: "Mükemmel",
  good: "İyi",
  tryAgainTitle: "Tekrar dene",
  readAgain: "Tekrar oku",
  listenAgain: "Dinle",
  next: "Sonraki",
  movingOn: "Sonraki cümleye geçiyoruz…",
  micDenied:
    "Mikrofon engelli. Tarayıcı ayarlarından (adresin yanındaki kilit) izin ver ve tekrar dene.",
  micUnsupported: "Bu tarayıcı kayıt yapamıyor. Siteyi Chrome ya da Safari'de aç.",
  checkFailed: "Şu an kontrol edilemedi. Tekrar dene.",
  pause: "Durdur",
  play: "Oynat",
  resume: "Videoya devam et",
  typeIt: "Yaz",
  sayIt: "Oku",
  previous: "Önceki cümle",
  pausedHint: "Durdu. Bu cümleyle çalış:",
  flowHint: "Cümleyle çalışmak için istediğin an durdur",
  hard: "Zor",
  switchMode: "Çalışma: {mode}",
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
  shadowedBadge: "Sesli okundu",
  tabListen: "Dinle",
  tabShadow: "Gölgele",
  tabType: "Yaz",
  barSlow: "Yavaş",
  barSubtitles: "Altyazı",
  barRepeat: "Tekrar",
  lookListenFirst: "Önce dinle…",
  lookSpeak: "Dokun ve konuş",
  lookStop: "Durdur",
  lookListening: "Dinliyorum…",
  lookChecking: "Kontrol ediliyor…",
  lookPerfect: "Mükemmel! %{score}",
  lookGood: "Harika! %{score}",
  lookLow: "Tekrar dene · %{score}",
  lookAllClear: "Her kelime netti",
  lookSomeClear: "{total} kelimeden {n} tanesi netti",
  lookNative: "Orijinal",
  lookNativeSub: "videodan",
  lookMe: "Ben",
  lookMeSub: "kaydın",
  lookYouSaid: "Söylediğin",
  lookTryAgain: "Tekrar dene",
};

export function shadowStrings(locale: SupportLocale | null): ShadowStrings {
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return ar;
}
