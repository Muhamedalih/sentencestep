/**
 * The words of the rounds of Word Lists (the wordLadder permission). Kept in this folder, like the
 * words bank's and the rule card's, so the rounds ship without touching the shared dictionaries.
 * English is what a learner with no support language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

/** The rating card shown after a round: its words, from the loved face to the hated one. */
export interface LadderRatingStrings {
  /** The small tag over the card ("New: word rounds"). */
  tag: string;
  title: string;
  subtitle: string;
  /** The five faces' names, from 5 stars (loved) down to 1 (hated). */
  labels: readonly [string, string, string, string, string];
  /** The optional comment box's prompt, by how the learner rated. */
  placeholderPositive: string;
  placeholderNeutral: string;
  placeholderNegative: string;
  send: string;
  notNow: string;
  thanks: string;
}

export interface LadderStrings {
  /** The way back from a round and from a topic. */
  back: string;
  /** The corner arrows that step to the screen before / after (never past the furthest one reached). */
  previousScreen: string;
  nextScreen: string;
  /** "{n}" of "{total}" words: under the topic's title. */
  progress: (done: number, total: number) => string;
  /** "Round 5 of 8". */
  roundOf: (n: number, count: number) => string;
  /** The button that opens round `n`. */
  startRound: (n: number) => string;
  /** The link to the topic's whole list of words. */
  allWords: (total: number) => string;
  /** The word page's rounds section: its heading, a line under it, a round's name, its button and the finished mark. */
  pickHeading: string;
  pickHint: string;
  pickRoundName: (n: number) => string;
  pickPractice: string;
  pickDone: string;
  /** The topic is finished: its title, then the button to go round again. */
  topicDone: (title: string) => string;
  again: string;
  /** The level line over a topic's title (1 to 3). */
  level: (level: number) => string;
  /** The small caption over each screen, before " · 1 of 3". */
  stepMeet: string;
  stepMeaning: string;
  stepLetters: string;
  stepListen: string;
  stepType: string;
  /** The matching screen (permission wordsMatch): the words of the round against their meanings. */
  stepMatch: string;
  /** "{n}" of "{total}". */
  position: (n: number, total: number) => string;
  /** The button on the meeting screen. */
  next: string;
  /** Under the letters: how to put them in. */
  lettersHint: string;
  /** The speaker's accessible name. */
  listen: string;
  /** After a wrong typed answer: "You typed: x". */
  youTyped: (typed: string) => string;
  /** Under a wrong typed answer: the word comes back a few screens later. */
  comesBackOnce: string;
  /** The finish page's big title when every word of the round is secure, and when one is not. */
  roundPassed: string;
  roundOver: (n: number) => string;
  /** Permission wordsFinishFan: "You passed the Food round", under the big count. */
  passedIn: (title: string) => string;
  /** Under the card stack: how to move through it, and on the front card how to hear it. */
  fanSwipe: string;
  fanTap: string;
  /** What follows the bold count on the line with a tick: "of 31 words in Food saved". */
  savedOf: (total: number, title: string) => string;
  /** The big button: another round. */
  newRound: string;
  /** What follows the big "+3": "words are yours". */
  wordsTail: (n: number) => string;
  /** Over the masked first word of the next round. */
  nextFirst: string;
  /** What follows the bold count under the bar: "of 63 words in Camping". */
  progressTail: (total: number, title: string) => string;
  /** The small line under it: the words are kept (in the bank, or only as progress). */
  savedToWords: string;
  savedProgress: string;
  /** The finish page's two buttons: another round, and leaving. */
  oneMore: string;
  done: string;
  /** "Round 5": the label in the top corner. */
  nextRound: (n: number) => string;
  /** The finish page's button that opens the exam of the round, and the exam's own words. */
  exam: string;
  examTitle: string;
  /** "3 of 4": the result. */
  examScore: (right: number, total: number) => string;
  examRetake: string;
  /** Shown while the learner's saved progress is read. */
  loading: string;
  rating: LadderRatingStrings;
}

const levelAr = ["المبتدئ", "المتوسط", "المتقدم"];
const levelEn = ["Beginner", "Intermediate", "Advanced"];
const levelEs = ["Principiante", "Intermedio", "Avanzado"];
const levelTr = ["Başlangıç", "Orta", "İleri"];

const AR: LadderStrings = {
  back: "الكلمات",
  previousScreen: "الشاشة السابقة",
  nextScreen: "الشاشة التالية",
  progress: (d, t) => `${d} من ${t} كلمة`,
  roundOf: (n, c) => `الجولة ${n} من ${c}`,
  startRound: (n) => `ابدأ الجولة ${n}`,
  allWords: (t) => `كل كلمات المجموعة (${t})`,
  pickHeading: "اختر الجولة التي تريدها",
  pickHint: "كل جولة 3 أو 4 كلمات. افتح أي جولة وتدرّب عليها مباشرة.",
  pickRoundName: (n) => `الجولة ${n}`,
  pickPractice: "تدرّب",
  pickDone: "أنهيتها",
  topicDone: (title) => `أنهيت كل كلمات ${title}`,
  again: "ابدأ من البداية",
  level: (l) => levelAr[l - 1] ?? "",
  stepMeet: "كلمة جديدة",
  stepMeaning: "ما معنى هذه الكلمة؟",
  stepLetters: "رتّب الحروف",
  stepListen: "أي كلمة سمعت؟",
  stepType: "اكتب ما سمعت",
  stepMatch: "طابِق كل كلمة بمعناها",
  position: (n, t) => `${n} من ${t}`,
  next: "كمّل",
  lettersHint: "اكتب بالكيبورد أو اضغط الحروف",
  listen: "استمع",
  youTyped: (typed) => `كتبتَ: ${typed}`,
  comesBackOnce: "ترجع لك هذه الكلمة بعد قليل",
  roundPassed: "اجتزت الجولة",
  roundOver: (n) => `الجولة ${n} انتهت`,
  passedIn: (title) => `اجتزت جولة ${title} بنجاح`,
  fanSwipe: "اسحب ↓ للتالية · ↑ للسابقة",
  fanTap: "اضغط لتسمع النطق",
  savedOf: (t, title) => `من ${t} كلمة في ${title} محفوظة`,
  newRound: "ابدأ جولة جديدة",
  wordsTail: (n) =>
    n === 1
      ? "كلمة صارت عندك"
      : n === 2
        ? "كلمتان صارتا عندك"
        : n <= 10
          ? "كلمات صارت عندك"
          : "كلمة صارت عندك",
  nextFirst: "أول كلمة في جولتك القادمة",
  progressTail: (t, title) => `من ${t} كلمة في ${title}`,
  savedToWords: "حُفظت في كلماتك.",
  savedProgress: "حُفظ تقدّمك.",
  oneMore: "جولة أخرى",
  done: "انتهيت",
  nextRound: (n) => `الجولة ${n}`,
  exam: "اختبر",
  examTitle: "اختبار الجولة",
  examScore: (r, t) => `${r} من ${t}`,
  examRetake: "أعد الاختبار",
  loading: "جارٍ التحميل…",
  rating: {
    tag: "جديد: جولات الكلمات",
    title: "ما رأيك في جولات الكلمات؟",
    subtitle: "الميزة جديدة، ورأيك يحدد ما نبنيه بعدها.",
    labels: ["أحبها", "تعجبني", "مقبولة", "لا تعجبني", "أكرهها"],
    placeholderPositive: "ما الذي أعجبك فيها؟ (اختياري)",
    placeholderNeutral: "ما الذي يمكن أن يتحسن؟ (اختياري)",
    placeholderNegative: "ما الذي لم يعجبك؟ (اختياري)",
    send: "إرسال",
    notNow: "ليس الآن",
    thanks: "شكراً لك!",
  },
};

const EN: LadderStrings = {
  back: "Words",
  previousScreen: "Previous screen",
  nextScreen: "Next screen",
  progress: (d, t) => `${d} of ${t} words`,
  roundOf: (n, c) => `Round ${n} of ${c}`,
  startRound: (n) => `Start round ${n}`,
  allWords: (t) => `All the topic's words (${t})`,
  pickHeading: "Pick the round you want",
  pickHint: "Each round is 3 or 4 words. Open any round and practise it right away.",
  pickRoundName: (n) => `Round ${n}`,
  pickPractice: "Practise",
  pickDone: "Finished",
  topicDone: (title) => `You finished every word of ${title}`,
  again: "Start again",
  level: (l) => levelEn[l - 1] ?? "",
  stepMeet: "New word",
  stepMeaning: "What does it mean?",
  stepLetters: "Put the letters in order",
  stepListen: "Which word did you hear?",
  stepType: "Type what you hear",
  stepMatch: "Match each word to its meaning",
  position: (n, t) => `${n} of ${t}`,
  next: "Continue",
  lettersHint: "Type on the keyboard or tap the letters",
  listen: "Listen",
  youTyped: (typed) => `You typed: ${typed}`,
  comesBackOnce: "This word comes back in a moment",
  roundPassed: "Round passed",
  roundOver: (n) => `Round ${n} is over`,
  passedIn: (title) => `You passed the ${title} round`,
  fanSwipe: "Swipe ↓ next · ↑ back",
  fanTap: "Tap to hear it",
  savedOf: (t, title) => `of ${t} words in ${title} saved`,
  newRound: "Start a new round",
  wordsTail: (n) => (n === 1 ? "word is yours" : "words are yours"),
  nextFirst: "First in your next round",
  progressTail: (t, title) => `of ${t} words in ${title}`,
  savedToWords: "Saved to your words.",
  savedProgress: "Your progress is saved.",
  oneMore: "One more",
  done: "Done",
  nextRound: (n) => `Round ${n}`,
  exam: "Test",
  examTitle: "Round test",
  examScore: (r, t) => `${r} of ${t}`,
  examRetake: "Retake",
  loading: "Loading…",
  rating: {
    tag: "New: word rounds",
    title: "What do you think of word rounds?",
    subtitle: "It is brand new, and what you say decides what we build next.",
    labels: ["Love it", "Like it", "It's okay", "Don't like it", "Hate it"],
    placeholderPositive: "What did you like? (optional)",
    placeholderNeutral: "What could be better? (optional)",
    placeholderNegative: "What did you not like? (optional)",
    send: "Send",
    notNow: "Not now",
    thanks: "Thank you!",
  },
};

const ES: LadderStrings = {
  back: "Palabras",
  previousScreen: "Pantalla anterior",
  nextScreen: "Pantalla siguiente",
  progress: (d, t) => `${d} de ${t} palabras`,
  roundOf: (n, c) => `Ronda ${n} de ${c}`,
  startRound: (n) => `Empezar la ronda ${n}`,
  allWords: (t) => `Todas las palabras del tema (${t})`,
  pickHeading: "Elige la ronda que quieras",
  pickHint: "Cada ronda tiene 3 o 4 palabras. Abre cualquiera y practícala al instante.",
  pickRoundName: (n) => `Ronda ${n}`,
  pickPractice: "Practicar",
  pickDone: "Terminada",
  topicDone: (title) => `Terminaste todas las palabras de ${title}`,
  again: "Empezar de nuevo",
  level: (l) => levelEs[l - 1] ?? "",
  stepMeet: "Palabra nueva",
  stepMeaning: "¿Qué significa?",
  stepLetters: "Ordena las letras",
  stepListen: "¿Qué palabra oíste?",
  stepType: "Escribe lo que oyes",
  stepMatch: "Une cada palabra con su significado",
  position: (n, t) => `${n} de ${t}`,
  next: "Continuar",
  lettersHint: "Escribe con el teclado o toca las letras",
  listen: "Escuchar",
  youTyped: (typed) => `Escribiste: ${typed}`,
  comesBackOnce: "Esta palabra vuelve en un momento",
  roundPassed: "Ronda superada",
  roundOver: (n) => `La ronda ${n} terminó`,
  passedIn: (title) => `Superaste la ronda de ${title}`,
  fanSwipe: "Desliza ↓ siguiente · ↑ anterior",
  fanTap: "Toca para oírla",
  savedOf: (t, title) => `de ${t} palabras de ${title} guardadas`,
  newRound: "Empezar otra ronda",
  wordsTail: (n) => (n === 1 ? "palabra ya es tuya" : "palabras ya son tuyas"),
  nextFirst: "La primera de tu próxima ronda",
  progressTail: (t, title) => `de ${t} palabras en ${title}`,
  savedToWords: "Guardadas en tus palabras.",
  savedProgress: "Tu progreso está guardado.",
  oneMore: "Una más",
  done: "Listo",
  nextRound: (n) => `Ronda ${n}`,
  exam: "Probar",
  examTitle: "Prueba de la ronda",
  examScore: (r, t) => `${r} de ${t}`,
  examRetake: "Repetir",
  loading: "Cargando…",
  rating: {
    tag: "Nuevo: rondas de palabras",
    title: "¿Qué te parecen las rondas de palabras?",
    subtitle: "Es nueva, y lo que digas decide lo que construimos después.",
    labels: ["Me encanta", "Me gusta", "Está bien", "No me gusta", "La odio"],
    placeholderPositive: "¿Qué te gustó? (opcional)",
    placeholderNeutral: "¿Qué podría mejorar? (opcional)",
    placeholderNegative: "¿Qué no te gustó? (opcional)",
    send: "Enviar",
    notNow: "Ahora no",
    thanks: "¡Gracias!",
  },
};

const TR: LadderStrings = {
  back: "Kelimeler",
  previousScreen: "Önceki ekran",
  nextScreen: "Sonraki ekran",
  progress: (d, t) => `${d} / ${t} kelime`,
  roundOf: (n, c) => `Tur ${n} / ${c}`,
  startRound: (n) => `${n}. turu başlat`,
  allWords: (t) => `Konunun tüm kelimeleri (${t})`,
  pickHeading: "İstediğin turu seç",
  pickHint: "Her tur 3 veya 4 kelimedir. İstediğin turu aç ve hemen çalış.",
  pickRoundName: (n) => `Tur ${n}`,
  pickPractice: "Çalış",
  pickDone: "Bitti",
  topicDone: (title) => `${title} konusunun tüm kelimelerini bitirdin`,
  again: "Baştan başla",
  level: (l) => levelTr[l - 1] ?? "",
  stepMeet: "Yeni kelime",
  stepMeaning: "Ne anlama geliyor?",
  stepLetters: "Harfleri sıraya koy",
  stepListen: "Hangi kelimeyi duydun?",
  stepType: "Duyduğunu yaz",
  stepMatch: "Her kelimeyi anlamıyla eşleştir",
  position: (n, t) => `${n} / ${t}`,
  next: "Devam",
  lettersHint: "Klavyeyle yaz ya da harflere dokun",
  listen: "Dinle",
  youTyped: (typed) => `Yazdığın: ${typed}`,
  comesBackOnce: "Bu kelime birazdan tekrar gelir",
  roundPassed: "Tur geçildi",
  roundOver: (n) => `${n}. tur bitti`,
  passedIn: (title) => `${title} turunu geçtin`,
  fanSwipe: "Kaydır ↓ sonraki · ↑ önceki",
  fanTap: "Dinlemek için dokun",
  savedOf: (t, title) => `/ ${t} kelime kaydedildi (${title})`,
  newRound: "Yeni tur başlat",
  wordsTail: () => "kelime artık senin",
  nextFirst: "Sonraki turunun ilk kelimesi",
  progressTail: (t, title) => `${title} konusunda ${t} kelimeden`,
  savedToWords: "Kelimelerine kaydedildi.",
  savedProgress: "İlerlemen kaydedildi.",
  oneMore: "Bir tur daha",
  done: "Bitti",
  nextRound: (n) => `Tur ${n}`,
  exam: "Test et",
  examTitle: "Tur testi",
  examScore: (r, t) => `${r} / ${t}`,
  examRetake: "Tekrar dene",
  loading: "Yükleniyor…",
  rating: {
    tag: "Yeni: kelime turları",
    title: "Kelime turlarını nasıl buldun?",
    subtitle: "Yepyeni bir özellik, söylediklerin sonra ne yapacağımızı belirler.",
    labels: ["Bayıldım", "Beğendim", "İdare eder", "Beğenmedim", "Nefret ettim"],
    placeholderPositive: "Neyi beğendin? (isteğe bağlı)",
    placeholderNeutral: "Ne daha iyi olabilir? (isteğe bağlı)",
    placeholderNegative: "Neyi beğenmedin? (isteğe bağlı)",
    send: "Gönder",
    notNow: "Şimdi değil",
    thanks: "Teşekkürler!",
  },
};

const LADDER_STRINGS: Record<SupportLocale, LadderStrings> = { ar: AR, es: ES, tr: TR };

export function ladderStrings(locale: SupportLocale | null): LadderStrings {
  return locale ? LADDER_STRINGS[locale] : EN;
}
