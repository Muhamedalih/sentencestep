/**
 * The words of the series' first-visit explanation (permission seriesIntro). They live here, not in
 * the shared dictionaries, so the pop-up can be removed in one piece.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

interface Step {
  title: string;
  body: string;
}

export interface SeriesIntroStrings {
  label: string;
  close: string;
  chip: string;
  /** The headline, in its two lines. */
  heading: [string, string];
  sub: string;
  /** The first step's picture: the first episode's closing question, in its two lines. */
  question: [string, string];
  /** What the typed word of the last step means. */
  wordHint: string;
  steps: [Step, Step, Step, Step];
  why: string;
  whyStrong: string;
  start: (episode: number) => string;
  later: string;
  time: string;
}

const STRINGS: Record<"en" | SupportLocale, SeriesIntroStrings> = {
  ar: {
    label: "كيف يعمل المسلسل",
    close: "إغلاق",
    chip: "جديد · المسلسلات",
    heading: ["قصة تشدّك…", "وتتعلّم الإنجليزية من داخلها"],
    sub: "حلقة قصيرة كل يوم، تنتهي بسؤال يجعلك تعود غداً.",
    question: ["من كتب لسارة", "قبل عشرين عاماً؟"],
    wordHint: "مكتبة لبيع الكتب",
    steps: [
      { title: "تعيش المسلسل", body: "شخصيات وأسرار، وكل حلقة تفتح باباً جديداً." },
      { title: "تسمع", body: "أصوات للشخصيات، فتتعوّد أذنك على الإنجليزية." },
      { title: "تختبر تركيزك", body: "أسئلة سريعة داخل الحلقة: هل فهمت ما سمعت؟" },
      { title: "تكتب وتحفظ", body: "تكتب جمل المشهد وتتقن كلماته بتركيز أكبر." },
    ],
    why: "لا كلمات معزولة بعد اليوم:",
    whyStrong: "كل كلمة تتعلّمها لها موقف وحكاية تذكّرك بها.",
    start: (n) => (n === 1 ? "ابدأ الحلقة الأولى" : `ابدأ الحلقة ${n}`),
    later: "لاحقاً",
    time: "نحو 12 دقيقة في اليوم",
  },
  en: {
    label: "How the series works",
    close: "Close",
    chip: "New · Series",
    heading: ["A story that pulls you in…", "and you learn English from inside it"],
    sub: "One short episode a day, ending on a question that brings you back tomorrow.",
    question: ["Who wrote to Sara", "twenty years ago?"],
    wordHint: "a shop that sells books",
    steps: [
      { title: "Live the series", body: "People and secrets, and every episode opens a new door." },
      { title: "Listen", body: "A voice for each character, so your ear gets used to English." },
      { title: "Test your focus", body: "Quick questions inside the episode: did you get it?" },
      { title: "Write and keep", body: "Write the scene's sentences and master its words." },
    ],
    why: "No more lonely word lists:",
    whyStrong: "every word you learn has a moment and a story to remind you of it.",
    start: (n) => (n === 1 ? "Start episode one" : `Start episode ${n}`),
    later: "Later",
    time: "About 12 minutes a day",
  },
  es: {
    label: "Cómo funciona la serie",
    close: "Cerrar",
    chip: "Nuevo · Series",
    heading: ["Una historia que te atrapa…", "y aprendes inglés desde dentro"],
    sub: "Un episodio corto al día, con una pregunta final que te hace volver mañana.",
    question: ["¿Quién le escribió a Sara", "hace veinte años?"],
    wordHint: "una tienda de libros",
    steps: [
      { title: "Vive la serie", body: "Personajes y secretos; cada episodio abre una puerta." },
      { title: "Escucha", body: "Una voz para cada personaje: tu oído se acostumbra." },
      { title: "Pon a prueba tu atención", body: "Preguntas rápidas: ¿entendiste lo que oíste?" },
      {
        title: "Escribe y recuerda",
        body: "Escribe las frases de la escena y domina sus palabras.",
      },
    ],
    why: "Se acabaron las palabras sueltas:",
    whyStrong: "cada palabra que aprendes tiene un momento y una historia.",
    start: (n) => (n === 1 ? "Empieza el episodio 1" : `Empieza el episodio ${n}`),
    later: "Más tarde",
    time: "Unos 12 minutos al día",
  },
  tr: {
    label: "Dizi nasıl işliyor",
    close: "Kapat",
    chip: "Yeni · Diziler",
    heading: ["Seni içine çeken bir hikâye…", "İngilizceyi onun içinden öğren"],
    sub: "Her gün kısa bir bölüm; sonundaki soru seni yarın geri getirir.",
    question: ["Yirmi yıl önce Sara'ya", "kim yazdı?"],
    wordHint: "kitap satan dükkân",
    steps: [
      { title: "Diziyi yaşa", body: "Karakterler ve sırlar; her bölüm yeni bir kapı açar." },
      { title: "Dinle", body: "Her karaktere ayrı ses: kulağın İngilizceye alışır." },
      { title: "Dikkatini sına", body: "Bölüm içinde kısa sorular: duyduğunu anladın mı?" },
      { title: "Yaz ve aklında tut", body: "Sahnenin cümlelerini yaz, kelimelerini öğren." },
    ],
    why: "Artık kopuk kelimeler yok:",
    whyStrong: "öğrendiğin her kelimenin bir anı ve bir hikâyesi var.",
    start: (n) => (n === 1 ? "1. bölüme başla" : `${n}. bölüme başla`),
    later: "Sonra",
    time: "Günde yaklaşık 12 dakika",
  },
};

export function seriesIntroStrings(locale: SupportLocale | null | undefined): SeriesIntroStrings {
  return STRINGS[locale ?? "en"];
}
