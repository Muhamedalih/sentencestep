/**
 * The words of the phone's words path as a winding road (permission wordsPathV2): the bubble over the
 * part to take now, the topic banners, the sheet a part opens before its round and the «↑ موضعك»
 * button. English is what a learner with no support language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface WordsPathStrings {
  /** The bubble over the part to take now. */
  start: string;
  goOn: string;
  partWords: (part: number, words: number) => string;
  partOfTopic: (part: number, total: number) => string;
  topicDone: string;
  premium: string;
  /** A locked topic's banner: its parts and stops. */
  lockedLine: (parts: number, stops: number) => string;
  wordList: string;
  /** The sheet. */
  part: (n: number) => string;
  partOf: (n: number, total: number) => string;
  finished: (met: number, total: number) => string;
  notReached: (words: number) => string;
  wordsCount: (n: number) => string;
  minutes: (n: number) => string;
  stepsPerWord: string;
  steps: readonly [string, string, string, string, string];
  /** The one true line on what comes after the part. */
  opensStop: (rule: string) => string;
  lastPart: (topic: string) => string;
  streak: string;
  review: string;
  reviewNote: string;
  startPart: (n: number) => string;
  goOnPart: (n: number) => string;
  notNow: string;
  goToMine: (n: number) => string;
  startAnyway: (n: number) => string;
  orderNote: (mine: number) => string;
  premiumTitle: string;
  premiumNote: string;
  premiumFacts: (words: number, parts: number, stops: number) => string[];
  learnPremium: string;
  backToMine: string;
  back: string;
  close: string;
  listen: (word: string) => string;
  /** The button that brings the part to take now back on screen. */
  jump: (n: number) => string;
  stopTitle: string;
  stopDone: string;
  stopAfter: (n: number) => string;
  stopNote: string;
  openStop: string;
  againStop: string;
}

const arCount = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`;

const AR: WordsPathStrings = {
  start: "ابدأ",
  goOn: "أكمل",
  partWords: (part, words) =>
    `الجزء ${part} · ${arCount(words, "كلمة", "كلمتان", "كلمات", "كلمة")}`,
  partOfTopic: (part, total) => `الجزء ${part} من ${total}`,
  topicDone: "أكملت الموضوع",
  premium: "Premium",
  lockedLine: (parts, stops) =>
    stops > 0
      ? `${arCount(parts, "جزء", "جزآن", "أجزاء", "جزءاً")} · ${arCount(stops, "محطة قواعد", "محطتا قواعد", "محطات قواعد", "محطة قواعد")}`
      : arCount(parts, "جزء", "جزآن", "أجزاء", "جزءاً"),
  wordList: "قائمة الكلمات",
  part: (n) => `الجزء ${n}`,
  partOf: (_n, total) => `من ${arCount(total, "جزء واحد", "جزأين", "أجزاء", "جزءاً")}`,
  finished: (met, total) => `أكملته · ${met} من ${total} كلمات`,
  notReached: (words) => `لم تصله بعد · ${arCount(words, "كلمة", "كلمتان", "كلمات", "كلمة")}`,
  wordsCount: (n) => arCount(n, "كلمة واحدة", "كلمتان", "كلمات", "كلمة"),
  minutes: (n) => `حوالي ${arCount(n, "دقيقة", "دقيقتين", "دقائق", "دقيقة")}`,
  stepsPerWord: "5 خطوات لكل كلمة",
  steps: ["تعرّف", "المعنى", "الحروف", "اسمع", "اكتب"],
  opensStop: (rule) => `بعد هذا الجزء تنفتح محطة القواعد «${rule}».`,
  lastPart: (topic) => `آخر جزء: بعده يكتمل موضوع ${topic}.`,
  streak: "كل جزء تكمله يشعل شعلتك لليوم.",
  review: "راجع الجزء",
  reviewNote: "المراجعة ما تغيّر تقدّمك، بس تثبّت الكلمات اللي بدأت تنساها.",
  startPart: (n) => `ابدأ الجزء ${n}`,
  goOnPart: (n) => `أكمل الجزء ${n}`,
  notNow: "ليس الآن",
  goToMine: (n) => `اذهب لموضعك · الجزء ${n}`,
  startAnyway: (n) => `ابدأ الجزء ${n} على أي حال`,
  orderNote: (mine) =>
    `موضعك الآن الجزء ${mine}. الأجزاء مرتبة من الأسهل للأصعب، فالأفضل تكمّل بالترتيب.`,
  premiumTitle: "ضمن Premium",
  premiumNote: "مع Premium تنفتح كل المواضيع والقصص والمسلسلات كاملة.",
  premiumFacts: (words, parts, stops) =>
    [
      arCount(words, "كلمة", "كلمتان", "كلمات", "كلمة"),
      arCount(parts, "جزء", "جزآن", "أجزاء", "جزءاً"),
      stops > 0 ? arCount(stops, "محطة قواعد", "محطتا قواعد", "محطات قواعد", "محطة قواعد") : "",
    ].filter(Boolean),
  learnPremium: "اعرف عن Premium",
  backToMine: "ارجع لموضعك",
  back: "رجوع",
  close: "إغلاق",
  listen: (word) => `استمع إلى ${word}`,
  jump: (n) => `موضعك · الجزء ${n}`,
  stopTitle: "محطة قواعد",
  stopDone: "أكملت هذه القاعدة. تقدر تعيدها بأي وقت.",
  stopAfter: (n) => `تنفتح بعد الجزء ${n}`,
  stopNote: "قاعدة قصيرة تستعمل الكلمات اللي تعلمتها بهذا الموضوع.",
  openStop: "افتح المحطة",
  againStop: "أعد المحطة",
};

const EN: WordsPathStrings = {
  start: "Start",
  goOn: "Continue",
  partWords: (part, words) => `Part ${part} · ${words} words`,
  partOfTopic: (part, total) => `Part ${part} of ${total}`,
  topicDone: "Topic finished",
  premium: "Premium",
  lockedLine: (parts, stops) =>
    stops > 0 ? `${parts} parts · ${stops} grammar stops` : `${parts} parts`,
  wordList: "Word list",
  part: (n) => `Part ${n}`,
  partOf: (_n, total) => `of ${total} parts`,
  finished: (met, total) => `Finished · ${met} of ${total} words`,
  notReached: (words) => `Not reached yet · ${words} words`,
  wordsCount: (n) => (n === 1 ? "1 word" : `${n} words`),
  minutes: (n) => `about ${n} min`,
  stepsPerWord: "5 steps per word",
  steps: ["Meet", "Meaning", "Letters", "Listen", "Type"],
  opensStop: (rule) => `After this part the grammar stop “${rule}” opens.`,
  lastPart: (topic) => `Last part: after it, ${topic} is finished.`,
  streak: "Every part you finish lights your streak for today.",
  review: "Review the part",
  reviewNote:
    "A review does not change your progress; it settles the words you are starting to forget.",
  startPart: (n) => `Start part ${n}`,
  goOnPart: (n) => `Continue part ${n}`,
  notNow: "Not now",
  goToMine: (n) => `Go to your place · part ${n}`,
  startAnyway: (n) => `Start part ${n} anyway`,
  orderNote: (mine) =>
    `You are on part ${mine}. The parts go from easier to harder, so it is best to go in order.`,
  premiumTitle: "With Premium",
  premiumNote: "Premium opens every topic, story and series in full.",
  premiumFacts: (words, parts, stops) =>
    [`${words} words`, `${parts} parts`, stops > 0 ? `${stops} grammar stops` : ""].filter(Boolean),
  learnPremium: "About Premium",
  backToMine: "Back to your place",
  back: "Back",
  close: "Close",
  listen: (word) => `Listen to ${word}`,
  jump: (n) => `Your place · part ${n}`,
  stopTitle: "Grammar stop",
  stopDone: "You finished this rule. You can take it again any time.",
  stopAfter: (n) => `Opens after part ${n}`,
  stopNote: "A short rule that uses the words you learned in this topic.",
  openStop: "Open the stop",
  againStop: "Take it again",
};

const ES: WordsPathStrings = {
  start: "Empezar",
  goOn: "Seguir",
  partWords: (part, words) => `Parte ${part} · ${words} palabras`,
  partOfTopic: (part, total) => `Parte ${part} de ${total}`,
  topicDone: "Tema terminado",
  premium: "Premium",
  lockedLine: (parts, stops) =>
    stops > 0 ? `${parts} partes · ${stops} paradas de gramática` : `${parts} partes`,
  wordList: "Lista de palabras",
  part: (n) => `Parte ${n}`,
  partOf: (_n, total) => `de ${total} partes`,
  finished: (met, total) => `Terminada · ${met} de ${total} palabras`,
  notReached: (words) => `Aún no llegas · ${words} palabras`,
  wordsCount: (n) => (n === 1 ? "1 palabra" : `${n} palabras`),
  minutes: (n) => `unos ${n} min`,
  stepsPerWord: "5 pasos por palabra",
  steps: ["Conoce", "Significado", "Letras", "Escucha", "Escribe"],
  opensStop: (rule) => `Después de esta parte se abre la parada «${rule}».`,
  lastPart: (topic) => `Última parte: después, ${topic} queda terminado.`,
  streak: "Cada parte que terminas enciende tu racha de hoy.",
  review: "Repasar la parte",
  reviewNote: "Repasar no cambia tu progreso; afianza las palabras que empiezas a olvidar.",
  startPart: (n) => `Empezar la parte ${n}`,
  goOnPart: (n) => `Seguir la parte ${n}`,
  notNow: "Ahora no",
  goToMine: (n) => `Ir a tu lugar · parte ${n}`,
  startAnyway: (n) => `Empezar la parte ${n} igualmente`,
  orderNote: (mine) =>
    `Estás en la parte ${mine}. Las partes van de más fácil a más difícil, así que conviene seguir el orden.`,
  premiumTitle: "Con Premium",
  premiumNote: "Premium abre todos los temas, historias y series completos.",
  premiumFacts: (words, parts, stops) =>
    [`${words} palabras`, `${parts} partes`, stops > 0 ? `${stops} paradas` : ""].filter(Boolean),
  learnPremium: "Conoce Premium",
  backToMine: "Volver a tu lugar",
  back: "Volver",
  close: "Cerrar",
  listen: (word) => `Escuchar ${word}`,
  jump: (n) => `Tu lugar · parte ${n}`,
  stopTitle: "Parada de gramática",
  stopDone: "Terminaste esta regla. Puedes repetirla cuando quieras.",
  stopAfter: (n) => `Se abre después de la parte ${n}`,
  stopNote: "Una regla corta con las palabras que aprendiste en este tema.",
  openStop: "Abrir la parada",
  againStop: "Repetirla",
};

const TR: WordsPathStrings = {
  start: "Başla",
  goOn: "Devam et",
  partWords: (part, words) => `Bölüm ${part} · ${words} kelime`,
  partOfTopic: (part, total) => `Bölüm ${part} / ${total}`,
  topicDone: "Konu bitti",
  premium: "Premium",
  lockedLine: (parts, stops) =>
    stops > 0 ? `${parts} bölüm · ${stops} dilbilgisi durağı` : `${parts} bölüm`,
  wordList: "Kelime listesi",
  part: (n) => `Bölüm ${n}`,
  partOf: (_n, total) => `${total} bölümden`,
  finished: (met, total) => `Bitti · ${met} / ${total} kelime`,
  notReached: (words) => `Henüz gelmedin · ${words} kelime`,
  wordsCount: (n) => `${n} kelime`,
  minutes: (n) => `yaklaşık ${n} dk`,
  stepsPerWord: "Kelime başına 5 adım",
  steps: ["Tanış", "Anlam", "Harfler", "Dinle", "Yaz"],
  opensStop: (rule) => `Bu bölümden sonra “${rule}” durağı açılır.`,
  lastPart: (topic) => `Son bölüm: ardından ${topic} biter.`,
  streak: "Bitirdiğin her bölüm bugünkü serini yakar.",
  review: "Bölümü tekrar et",
  reviewNote: "Tekrar ilerlemeni değiştirmez; unutmaya başladığın kelimeleri pekiştirir.",
  startPart: (n) => `Bölüm ${n}'e başla`,
  goOnPart: (n) => `Bölüm ${n}'e devam et`,
  notNow: "Şimdi değil",
  goToMine: (n) => `Yerine git · bölüm ${n}`,
  startAnyway: (n) => `Yine de bölüm ${n}'e başla`,
  orderNote: (mine) =>
    `Şu an bölüm ${mine}'desin. Bölümler kolaydan zora gider, sırayla gitmek en iyisi.`,
  premiumTitle: "Premium ile",
  premiumNote: "Premium tüm konuları, hikâyeleri ve dizileri tam açar.",
  premiumFacts: (words, parts, stops) =>
    [`${words} kelime`, `${parts} bölüm`, stops > 0 ? `${stops} durak` : ""].filter(Boolean),
  learnPremium: "Premium hakkında",
  backToMine: "Yerine dön",
  back: "Geri",
  close: "Kapat",
  listen: (word) => `${word} dinle`,
  jump: (n) => `Yerin · bölüm ${n}`,
  stopTitle: "Dilbilgisi durağı",
  stopDone: "Bu kuralı bitirdin. İstediğin zaman tekrar alabilirsin.",
  stopAfter: (n) => `Bölüm ${n}'den sonra açılır`,
  stopNote: "Bu konuda öğrendiğin kelimelerle kısa bir kural.",
  openStop: "Durağı aç",
  againStop: "Tekrar al",
};

export function wordsPathStrings(locale: SupportLocale | null | undefined): WordsPathStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  return locale === "tr" ? TR : EN;
}
