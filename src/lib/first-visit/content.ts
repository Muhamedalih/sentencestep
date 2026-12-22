import type { SupportLocale } from "@/lib/i18n/locales";
import type { EmbeddedApp } from "@/lib/in-app-strip/exit";
import type { TargetLanguage } from "@/lib/learn-language";
import type { Tier } from "@/lib/level-test/engine";

/**
 * What the first visit says (permission firstVisit), in Modern Standard Arabic as in the approved mock-up
 * (reports/one-journey-2026-12-22/index.html), the story cut to two sentences. Only the first screen
 * speaks the other languages of the site: after it their visitors go on with the steps they had.
 */

/** One of the five words the visit teaches by doing them; each lights a step of the staircase. */
export interface VisitWord {
  word: string;
  meaning: string;
  clip: string;
}

export const FIVE_WORDS: Readonly<Record<TargetLanguage, readonly VisitWord[]>> = {
  en: [
    { word: "open", meaning: "يفتح", clip: "open" },
    { word: "listen", meaning: "يستمع", clip: "listen" },
    { word: "step", meaning: "خطوة", clip: "step" },
    { word: "write", meaning: "يكتب", clip: "write" },
    { word: "remember", meaning: "يتذكّر", clip: "remember" },
  ],
  de: [
    { word: "offen", meaning: "مفتوح", clip: "de-open" },
    { word: "hören", meaning: "يسمع", clip: "de-listen" },
    { word: "Schritt", meaning: "خطوة", clip: "de-step" },
    { word: "schreiben", meaning: "يكتب", clip: "de-write" },
    // Not recorded by itself: this is a line of ours that says it.
    { word: "erinnern", meaning: "يتذكّر", clip: "de-remember" },
  ],
};

export interface OpeningTexts {
  hint: string;
  /** What an account is for, over Google's button. */
  gain: string;
  /** The quiet way in, without an account: the same as a touch on the staircase. */
  go: string;
  google: string;
  signIn: string;
  /** What the word on the staircase means. */
  means: Readonly<Record<TargetLanguage, string>>;
  /** The two halves of the panel, and the question each one asks when it is touched. */
  mine: string;
  learn: string;
  askMine: string;
  askLearn: string;
  names: Readonly<Record<TargetLanguage, string>>;
  holds: Readonly<Record<TargetLanguage, string>>;
  /** Inside an app's own browser, when Google was touched and no other browser opened. */
  stuck: {
    title: (app: string) => string;
    apps: Readonly<Record<EmbeddedApp, string>>;
    /** {menu} is the app's three dots. */
    menu: string;
    choose: string;
    copy: string;
    copied: string;
    email: string;
  };
}

export const OPENING: Readonly<Record<SupportLocale, OpeningTexts>> = {
  ar: {
    hint: "المس الدرج لينفتح",
    gain: "احفظ تقدّمك وأكمل من أي جهاز",
    go: "ابدأ بدون تسجيل",
    google: "المتابعة عبر Google",
    signIn: "دخول",
    means: { en: "يفتح", de: "مفتوح" },
    mine: "لغتي",
    learn: "أتعلّم",
    askMine: "ما لغتك؟",
    askLearn: "ماذا تريد أن تتعلّم؟",
    names: { en: "الإنجليزية", de: "الألمانية" },
    holds: { en: "قصص ومسلسلات وفيديو", de: "قصص ونصوص وقواعد" },
    stuck: {
      title: (app) => `لا يفتح Google داخل ${app}`,
      apps: { instagram: "إنستغرام", facebook: "فيسبوك", tiktok: "تيك توك" },
      menu: "اضغط {menu} في أعلى الشاشة",
      choose: "اختر «فتح في المتصفح»، ثم اضغط Google هناك",
      copy: "انسخ الرابط",
      copied: "تم النسخ، الصقه في متصفحك",
      email: "أو أنشئ حساباً بالبريد هنا",
    },
  },
  es: {
    hint: "Toca la escalera para abrir",
    gain: "Guarda tu progreso y sigue donde quieras",
    go: "Empezar sin registrarme",
    google: "Continuar con Google",
    signIn: "Entrar",
    means: { en: "abrir", de: "abierto" },
    mine: "Mi idioma",
    learn: "Aprendo",
    askMine: "¿Cuál es tu idioma?",
    askLearn: "¿Qué quieres aprender?",
    names: { en: "Inglés", de: "Alemán" },
    holds: { en: "Historias, series y vídeos", de: "Historias, textos y gramática" },
    stuck: {
      title: (app) => `Google no se abre dentro de ${app}`,
      apps: { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" },
      menu: "Toca {menu} en la parte superior",
      choose: "Elige «Abrir en el navegador» y toca Google allí",
      copy: "Copiar el enlace",
      copied: "Copiado: pégalo en tu navegador",
      email: "O crea una cuenta con tu correo aquí",
    },
  },
  tr: {
    hint: "Açmak için merdivene dokun",
    gain: "İlerlemeni kaydet, her cihazda devam et",
    go: "Kayıt olmadan başla",
    google: "Google ile devam et",
    signIn: "Giriş",
    means: { en: "açmak", de: "açık" },
    mine: "Dilim",
    learn: "Öğreniyorum",
    askMine: "Dilin hangisi?",
    askLearn: "Ne öğrenmek istiyorsun?",
    names: { en: "İngilizce", de: "Almanca" },
    holds: { en: "Hikâye, dizi ve video", de: "Hikâye, metin ve dil bilgisi" },
    stuck: {
      title: (app) => `Google, ${app} içinde açılmıyor`,
      apps: { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" },
      menu: "Ekranın üstündeki {menu} simgesine dokun",
      choose: "“Tarayıcıda aç”ı seç, sonra orada Google'a dokun",
      copy: "Bağlantıyı kopyala",
      copied: "Kopyalandı, tarayıcına yapıştır",
      email: "Ya da burada e-postayla hesap aç",
    },
  },
};

export const VISIT = {
  label: "أول زيارة",
  steps: (n: number) => `${n} من 5 كلمات`,
  listen: {
    ask: ["اسمع، ثم المس ما سمعته", "انفتح. واحدة أخرى", "واحدة أخيرة", "فهمت ثلاث كلمات بأذنك"],
    wrong: (word: string) => `هذا اسمه ${word}`,
    again: "اسمع مرة ثانية",
    /** The page came back from signing in, and no browser lets it speak before a touch. */
    first: "المس الأعمدة لتسمع أول كلمة",
    hint: "المس الأعمدة لتسمع مرة ثانية",
  },
  level: {
    ask: { en: "كم تعرف من الإنجليزية؟", de: "كم تعرف من الألمانية؟" },
    group: "المستوى",
    more: (n: number) => `أكثر من ${n} جملة`,
    grows: " بمستواك، وتزيد كل شهر",
    /** The first of LEVEL_TEXTS names the language; the other four fit both. */
    germanZero: {
      title: "لا أعرف الألمانية بعد",
      can: "أعرف كلمات قليلة مثل hallo، أو لا شيء",
    },
    /** All of it, 2,890 on 2026-12-22: too little yet to count by level. */
    germanMore: "أكثر من 2800 جملة ألمانية",
    germanGrows: " بترجمتها",
    empty: "اختر مستوى لترى ما ينتظرك فيه.",
    go: "هذا مكاني",
    sentence: ["جملة تؤكد مكانك", "جملة ثانية", "وآخر جملة"],
    hear: "اسمعها",
    idk: "لا أعرف",
  },
  story: {
    of: { en: (name: string) => `${name}، الحلقة 1`, de: (name: string) => `${name}، نص قصير` },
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
    /** For someone who already has an account. */
    kept: (series: string) => `مكانك محفوظ في «${series}»`,
    go: "أكمل إلى الموقع",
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

/** The first two sentences of a series or a text; in the second the visitor writes one word. */
export interface FirstStory {
  /** A drawing of STORY_SCENES (the series' id in PASSAGE_SERIES), or a picture file in public/first-visit. */
  picture: string;
  name: string;
  title: string;
  lines: readonly [StoryLine, StoryLine];
  word: string;
  meaning: string;
}

const RED_BOOK: FirstStory = {
  picture: "red-book",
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
    picture: "painted-house",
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
    picture: "seven-days-of-snow",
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
    picture: "the-seventh-lock",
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
export const OBJECT_WORDS: Readonly<
  Record<TargetLanguage, Readonly<Record<ObjectName, { word: string; clip: string }>>>
> = {
  en: {
    door: { word: "door", clip: "door" },
    book: { word: "book", clip: "book" },
    window: { word: "window", clip: "window" },
  },
  de: {
    door: { word: "Tür", clip: "de-door" },
    book: { word: "Buch", clip: "de-book" },
    window: { word: "Fenster", clip: "de-window" },
  },
};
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
