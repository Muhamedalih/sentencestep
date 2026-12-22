import type { SupportLocale } from "@/lib/i18n/locales";
import type { Tier } from "@/lib/level-test/engine";

/**
 * What the first visit says (permission firstVisit), in Modern Standard Arabic as in the approved mock-up
 * (reports/one-journey-2026-12-22/index.html), the story cut to two sentences. Only the first screen
 * speaks the other languages of the site: after it their visitors go on with the steps they had.
 */

/** The five words the visit teaches by doing them; each lights a step of the staircase. */
export const FIVE_WORDS = [
  ["open", "يفتح"],
  ["listen", "يستمع"],
  ["step", "خطوة"],
  ["write", "يكتب"],
  ["remember", "يتذكّر"],
] as const;

export interface OpeningTexts {
  hint: string;
  /** The button and the staircase do the same. */
  go: string;
  google: string;
  signIn: string;
  means: string;
  language: string;
  learn: string;
  english: string;
  german: string;
  done: string;
}

export const OPENING: Readonly<Record<SupportLocale, OpeningTexts>> = {
  ar: {
    hint: "المس الدرج لينفتح",
    go: "افتح الموقع مجاناً",
    google: "المتابعة عبر Google",
    signIn: "دخول",
    means: "يفتح",
    language: "لغة الموقع",
    learn: "أتعلّم",
    english: "الإنجليزية",
    german: "الألمانية",
    done: "تم",
  },
  es: {
    hint: "Toca la escalera para abrir",
    go: "Abrir gratis",
    google: "Continuar con Google",
    signIn: "Entrar",
    means: "abrir",
    language: "Idioma del sitio",
    learn: "Aprendo",
    english: "Inglés",
    german: "Alemán",
    done: "Listo",
  },
  tr: {
    hint: "Açmak için merdivene dokun",
    go: "Ücretsiz aç",
    google: "Google ile devam et",
    signIn: "Giriş",
    means: "açmak",
    language: "Site dili",
    learn: "Öğreniyorum",
    english: "İngilizce",
    german: "Almanca",
    done: "Tamam",
  },
};

export const VISIT = {
  label: "أول زيارة",
  steps: (n: number) => `${n} من 5 كلمات`,
  listen: {
    ask: ["اسمع، ثم المس ما سمعته", "انفتح. واحدة أخرى", "واحدة أخيرة", "فهمت ثلاث كلمات بأذنك"],
    wrong: (word: string) => `هذا اسمه ${word}`,
    again: "اسمع مرة ثانية",
    hint: "المس الأعمدة لتسمع مرة ثانية",
  },
  level: {
    ask: "كم تعرف من الإنجليزية؟",
    group: "المستوى",
    more: (n: number) => `أكثر من ${n} جملة`,
    grows: " بمستواك، وتزيد كل شهر",
    empty: "اختر مستوى لترى ما ينتظرك فيه.",
    go: "هذا مكاني",
    sentence: ["جملة تؤكد مكانك", "جملة ثانية", "وآخر جملة"],
    hear: "اسمعها",
    idk: "لا أعرف",
  },
  story: {
    of: (series: string) => `${series}، الحلقة 1`,
    yours: "مستواك",
    fits: "أنسب لك",
    change: "غيّر",
    choose: "اختر مستواك",
    moved: (chose: string, fits: string) =>
      `اخترت «${chose}»، وإجاباتك أقرب إلى «${fits}». القرار لك.`,
    next: "الجملة التالية",
    write: "اكتب الكلمة التي تسمعها",
    hear: "اسمعها",
    missing: "كلمة ناقصة",
  },
  remember: "كلمة كتبتها في قصتك. هل تتذكرها؟",
  save: {
    title: "صعدت أول خمس درجات",
    ask: (series: string) => `احفظ مكانك في «${series}»`,
    remind: "ذكّرني غداً",
    remindLabel: "تذكير الغد",
    no: "لا",
    google: "المتابعة عبر Google",
    email: "بالبريد",
    later: "لاحقاً",
  },
} as const;

/** Each level in two or three words, for a line and a button. */
export const SHORT_LEVELS: Readonly<Record<Tier, string>> = {
  1: "من الصفر",
  2: "كلمات وجمل قصيرة",
  3: "محادثة بسيطة",
  4: "مواضيع كثيرة",
  5: "بالتفصيل",
};

export interface StoryLine {
  who: string | null;
  en: string;
  ar: string;
  clip: string;
}

/** Two sentences of a series' first episode; in the second the visitor writes one word. */
export interface FirstStory {
  /** Id in PASSAGE_SERIES. */
  series: string;
  name: string;
  title: string;
  lines: readonly [StoryLine, StoryLine];
  word: string;
  meaning: string;
}

const RED_BOOK: FirstStory = {
  series: "red-book",
  name: "الكتاب الأحمر",
  title: "Open on Your First Day",
  lines: [
    {
      who: null,
      en: "Today is Sara's first day at a little bookshop.",
      ar: "اليوم هو أول يوم لسارة في مكتبة صغيرة لبيع الكتب.",
      clip: "a0",
    },
    {
      who: null,
      en: "The shop is old, warm and very quiet.",
      ar: "المحل قديم ودافئ وهادئ جداً.",
      clip: "a1",
    },
  ],
  word: "warm",
  meaning: "دافئ",
};

export const FIRST_STORIES: Readonly<Record<Tier, FirstStory>> = {
  1: RED_BOOK,
  2: RED_BOOK,
  3: {
    series: "painted-house",
    name: "البيت المرسوم",
    title: "The Light in the Window",
    lines: [
      {
        who: null,
        en: "Nina started a new job at a small museum. She was the night guard.",
        ar: "بدأت نينا عملاً جديداً في متحف صغير. كانت حارسة الليل.",
        clip: "b0",
      },
      {
        who: "Mr. Hayes",
        en: "The job is simple. Walk, look, and never touch anything.",
        ar: "العمل بسيط. امشي، وانظري، ولا تلمسي أي شيء أبداً.",
        clip: "b1",
      },
    ],
    word: "touch",
    meaning: "يلمس",
  },
  4: {
    series: "seven-days-of-snow",
    name: "سبعة أيام من الثلج",
    title: "The Road Is Closed",
    lines: [
      {
        who: "Mrs. Bell",
        en: "You must be Maya. You're late, you're wet, and you're the only help I have this week. Welcome.",
        ar: "لا بد أنكِ مايا. لقد تأخرتِ، وأنتِ مبتلّة، وأنتِ المساعدة الوحيدة التي لديّ هذا الأسبوع. أهلاً بكِ.",
        clip: "c2",
      },
      {
        who: "Maya",
        en: "Thank you, I think. Where would you like me to start?",
        ar: "شكراً لكِ، على ما أظن. من أين تريدينني أن أبدأ؟",
        clip: "c3",
      },
    ],
    word: "start",
    meaning: "يبدأ",
  },
  5: {
    series: "the-seventh-lock",
    name: "القفل السابع",
    title: "Whoever Opens the Door",
    lines: [
      {
        who: null,
        en: "The butler who opened the mansion's door was a thin, silver-haired man who looked as though he had never laughed in his life.",
        ar: "كان كبير الخدم الذي فتح باب القصر رجلاً نحيلاً فضيّ الشعر، يبدو كأنه لم يضحك في حياته قط.",
        clip: "d4",
      },
      {
        who: "Pemberton",
        en: "Miss Carter. You're expected. Please don't touch the doorknob; it bites.",
        ar: "الآنسة كارتر. نحن بانتظاركِ. أرجو ألّا تلمسي مقبض الباب؛ إنه يعضّ.",
        clip: "d5",
      },
    ],
    word: "bites",
    meaning: "يعضّ",
  },
};

/** The objects of the listening game, in the order they are asked and the order they stand in. */
export const OBJECTS = ["door", "book", "window"] as const;
export type ObjectName = (typeof OBJECTS)[number];
export const OBJECTS_SHOWN: readonly ObjectName[] = ["book", "door", "window"];
export const OBJECT_NAMES: Readonly<Record<ObjectName, string>> = {
  book: "كتاب",
  door: "باب",
  window: "شباك",
};

/**
 * The letters a word needs, with `extra` that do not belong, in alphabetical order so the order gives
 * nothing away. `from`: letters before it are already written.
 */
export function lettersFor(word: string, from: number, extra: number): string[] {
  const needed = [...new Set(word.slice(from))];
  const others = [..."aeotrnsilm"].filter((letter) => !word.includes(letter)).slice(0, extra);
  return [...needed, ...others].sort();
}
