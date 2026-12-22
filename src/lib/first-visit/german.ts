import type { Tier } from "@/lib/level-test/engine";

import type { FirstStory } from "./content";
import type { SentenceBank } from "./sentences";

/**
 * The first visit of a learner of German (approved mock-up: reports/start-languages-2026-12-22/index.html):
 * the same steps, told in Arabic, with German to hear, read and write. German has no series, so the story
 * is the start of one of our German texts. `en` holds the German, as everywhere on the site.
 */
export type Shelf =
  { covers: readonly (readonly [file: string, title: string])[] } | { names: readonly string[] };

const CAT: FirstStory = {
  picture: "de-my-cat-is-my-boss.webp",
  name: "قطّي هو المدير",
  title: "Mein Kater ist mein Chef",
  lines: [
    {
      who: null,
      en: "Tom hat einen Kater. Er heißt Milo.",
      ar: "عند توم قط. اسمه ميلو.",
      clip: "g0",
    },
    {
      who: null,
      en: "Milo ist klein, aber er ist der Chef.",
      ar: "ميلو صغير، لكنه هو المدير.",
      clip: "g1",
    },
  ],
  word: "klein",
  meaning: "صغير",
};

export const GERMAN_STORIES: Readonly<Record<Tier, FirstStory>> = {
  1: CAT,
  2: CAT,
  3: {
    picture: "de-one-umbrella.webp",
    name: "مظلة واحدة",
    title: "Ein Regenschirm",
    lines: [
      {
        who: null,
        en: "Emily und Jack waren verheiratet. Jeden Morgen gingen sie zusammen zum Bahnhof.",
        ar: "كانت إيميلي وجاك متزوجَين. وكل صباح كانا يمشيان معاً إلى المحطة.",
        clip: "h0",
      },
      {
        who: null,
        en: "An Regentagen teilten sie sich einen Regenschirm, und Jack hielt ihn immer.",
        ar: "وفي الأيام الماطرة كانا يتشاركان مظلة واحدة، وكان جاك هو من يحملها دائماً.",
        clip: "h1",
      },
    ],
    word: "immer",
    meaning: "دائماً",
  },
  4: {
    picture: "de-the-wrong-number.webp",
    name: "مقعد على الطاولة",
    title: "Ein Platz am Tisch",
    lines: [
      {
        who: null,
        en: "Es war die Thanksgiving-Woche, und das Studentenwohnheim war fast leer. Alle waren nach Hause gefahren, außer Ethan.",
        ar: "كان أسبوع عيد الشكر، وكان سكن الجامعة شبه خالٍ. فقد عاد الجميع إلى بيوتهم، ما عدا إيثان.",
        clip: "i0",
      },
      {
        who: null,
        en: "Seine Familie lebte zweitausend Meilen entfernt, und ein Flugticket kostete mehr, als er auf dem Konto hatte.",
        ar: "كانت عائلته تعيش على بعد ألفي ميل، وكانت تذكرة الطائرة تكلّف أكثر مما في حسابه المصرفي.",
        clip: "i1",
      },
    ],
    word: "mehr",
    meaning: "أكثر",
  },
  5: {
    picture: "de-window-number-nine.svg",
    name: "الشباك رقم تسعة",
    title: "Schalter Nummer neun",
    lines: [
      {
        who: null,
        en: "Kevin hatte an diesem Dienstag ein einfaches Ziel: seinen Führerschein zu erneuern, bevor er am Freitag ablief.",
        ar: "كان لكيفن هدف بسيط في ذلك الثلاثاء: أن يجدّد رخصة قيادته قبل أن تنتهي صلاحيتها يوم الجمعة.",
        clip: "j0",
      },
      {
        who: null,
        en: "Er kam um acht Uhr bei der Zulassungsbehörde an, zog eine Nummer und setzte sich mit dem Optimismus eines Mannes, der die Anleitung noch nicht gelesen hatte.",
        ar: "وصل إلى دائرة المركبات في الثامنة، وأخذ بطاقة دور، وجلس بتفاؤل رجل لم يقرأ التعليمات بعد.",
        clip: "j1",
      },
    ],
    word: "gelesen",
    meaning: "قرأ",
  },
};

/** Real lines of our German texts with their recordings, three to a step. */
export const GERMAN_SENTENCES: SentenceBank = {
  1: [
    {
      clip: "r12",
      en: "Papa, warum weinst du?",
      right: "أبي، لماذا تبكي؟",
      wrong: ["أبي، متى تعود؟", "أبي، لماذا تضحك؟"],
    },
    {
      clip: "r11",
      en: "Das Licht geht aus. Der Film beginnt.",
      right: "ينطفئ الضوء. ويبدأ الفيلم.",
      wrong: ["يشتعل الضوء. وينتهي الفيلم.", "الجو حار. والفيلم طويل."],
    },
    {
      clip: "r13",
      en: "Mama, hast du zu Abend gegessen?",
      right: "أمي، هل أكلتِ العشاء؟",
      wrong: ["أمي، هل نمتِ جيداً؟", "أمي، ماذا نطبخ غداً؟"],
    },
  ],
  2: [
    {
      clip: "r21",
      en: "Warum haben Sie an meine Tür geklopft?",
      right: "لماذا طرقتِ بابي؟",
      wrong: ["لماذا فتحتِ بابي؟", "لماذا تركتِ بيتي؟"],
    },
    {
      clip: "r22",
      en: "Du hast Geburtstag und hast es mir nicht gesagt?",
      right: "إنه عيد ميلادك ولم تخبرني؟",
      wrong: ["نسيتَ عيد ميلادي مرة أخرى؟", "هل أعجبتك هدية عيد ميلادك؟"],
    },
    {
      clip: "r23",
      en: "Aber die einzige Antwort war das Geräusch des Regens.",
      right: "لكن الجواب الوحيد كان صوت المطر.",
      wrong: ["لكن المطر توقف قبل أن يجيب.", "لكن السؤال الوحيد كان عن الطقس."],
    },
  ],
  3: [
    {
      clip: "r31",
      en: "Du musst nur tanzen, winken und nicht hinfallen.",
      right: "كل ما عليك أن ترقص وتلوّح ولا تسقط.",
      wrong: ["لا يجوز لك أن ترقص هنا حتى لا تسقط.", "عليك أن تغنّي وتركض ولا تتوقف."],
    },
    {
      clip: "r33",
      en: "Ich wollte das Haus nicht. Ich wollte nur, dass du mich besuchen kommst.",
      right: "لم أكن أريد البيت. أردتك فقط أن تزورني.",
      wrong: ["لم يعجبني البيت. أردت أن أبيعه لك.", "أردت البيت، لكنك لم تسمح لي بزيارته."],
    },
    {
      clip: "r32",
      en: "Und unter alldem war eine Stimme, tiefer und wärmer, als sie es sich vorgestellt hatte.",
      right: "وتحت كل ذلك صوت أعمق وأدفأ مما تخيّلت.",
      wrong: ["وفوق كل ذلك صوت أعلى مما تحتمل.", "ولم تسمع أي صوت كما توقعت."],
    },
  ],
  4: [
    {
      clip: "r43",
      en: "Sie hatte keine Angst mehr davor, sich zu irren. Sie hatte Angst davor, recht zu haben.",
      right: "لم تعد تخاف أن تخطئ. صارت تخاف أن تكون على صواب.",
      wrong: ["كانت تخاف أن تخطئ، فلم تقل شيئاً.", "لم تخف يوماً، لأنها كانت دائماً على صواب."],
    },
    {
      clip: "r41",
      en: "Die Abstimmung wurde um sechzig Tage verschoben, was in der Sprache der Politik bedeutete, dass jemand umdachte.",
      right: "أُجّل التصويت، أي أن أحداً يعيد النظر.",
      wrong: ["أُلغي التصويت، لأن أحداً لم يحضر.", "انتهى التصويت بعد ستين يوماً."],
    },
    {
      clip: "r42",
      en: "Frau Lowell, bei allem Respekt, wir verlieren ein Vermögen. Niemand geht für Stille in den Supermarkt.",
      right: "نخسر ثروة، فلا أحد يتسوّق من أجل الهدوء.",
      wrong: ["نربح أكثر، لأن الناس يحبون الهدوء.", "المتجر هادئ، لأن أحداً لم يعد يحترمنا."],
    },
  ],
};

const FIRST_TEXTS: Shelf = {
  covers: [
    ["de-my-cat-is-my-boss.webp", "قطّي هو المدير"],
    ["de-the-wrong-seat.webp", "المقعد الخطأ"],
    ["de-lost-in-the-big-city.webp", "تائه في المدينة الكبيرة"],
  ],
};
/** What waits at each level: the covers of its texts, or their names where they have no picture yet. */
export const GERMAN_SHELVES: Readonly<Record<Tier, Shelf>> = {
  1: FIRST_TEXTS,
  2: FIRST_TEXTS,
  3: {
    covers: [
      ["de-one-umbrella.webp", "مظلة واحدة"],
      ["de-the-last-bus.webp", "الحافلة الأخيرة"],
      ["de-the-escape-room.webp", "غرفة الهروب"],
    ],
  },
  4: { names: ["مقعد على الطاولة", "ساعة البلدة", "المقهى في شارع مابل"] },
  5: { names: ["الشباك رقم تسعة", "المترجمة", "العرض الأخير"] },
};
