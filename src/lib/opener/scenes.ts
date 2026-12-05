/**
 * The opening lesson's scenes «مشهدك» (permission openerScenes): before typing, a first-time visitor
 * picks where they wish they spoke English — at the airport, at work, at university, at the movies —
 * and types a four-sentence story about themselves there, at their level. Its finish hands them to
 * today's episode of their level's series.
 *
 * The texts live in twelve NEW draft rows, `onboarding-scene-<scene>-<tier>`; as with the short text,
 * the lesson page swaps only the SENTENCES in, so the learner stays on their own opening lesson
 * (`onboarding-<tier>`) for progress, the level read at sign-up and the next-lesson pick. Pure: no
 * window and no next imports.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export const OPENER_SCENE_IDS = ["airport", "work", "university", "films"] as const;
export type OpenerSceneId = (typeof OPENER_SCENE_IDS)[number];

export const OPENER_SCENE_TIERS = ["beginner", "intermediate", "advanced"] as const;
export type OpenerSceneTier = (typeof OPENER_SCENE_TIERS)[number];

export function isOpenerSceneId(value: unknown): value is OpenerSceneId {
  return OPENER_SCENE_IDS.some((id) => id === value);
}

/** `onboarding-beginner` -> `beginner`; null for anything that is not one of the three opening lessons. */
export function openerSceneTier(lessonId: string): OpenerSceneTier | null {
  const match = /^onboarding-(beginner|intermediate|advanced)$/.exec(lessonId);
  return match ? (match[1] as OpenerSceneTier) : null;
}

/** The draft row holding one scene's story at one tier. */
export function openerSceneRowId(scene: OpenerSceneId, tier: OpenerSceneTier): string {
  return `onboarding-scene-${scene}-${tier}`;
}

const ILLUSTRATIONS =
  "https://kseqmehbtyxcrgauksom.supabase.co/storage/v1/object/public/lesson-illustrations/";

/** Each scene's picture: an existing lesson's illustration (no new image was made). */
export const OPENER_SCENE_IMAGES: Record<OpenerSceneId, string> = {
  airport: `${ILLUSTRATIONS}normal-5/1b5c9f84-c187-4287-8e6f-bf0b194a96fe.jpg`,
  work: `${ILLUSTRATIONS}normal-29/5cb04d86-caef-4b48-935a-671a74e276c6.jpg`,
  university: `${ILLUSTRATIONS}normal-7/718d2545-7d19-4a4b-81f9-62c53f4288d6.jpg`,
  films: `${ILLUSTRATIONS}normal-35/72eae5c6-6dc0-4de8-8564-e4ed6859ce2d.jpg`,
};

/** What the lesson screen is told about the scene being typed (null outside «مشهدك»). */
export interface OpenerSceneView {
  id: OpenerSceneId;
  tier: OpenerSceneTier;
  image: string;
}

/** The scene a visitor picked, kept for the browser session so a reload resumes the same story. */
export const OPENER_SCENE_COOKIE = "ss_scene";

/** The series whose first episode a tier's finish leads to (the honest A1–A2 / B1 / B2 map). */
export const OPENER_SCENE_SERIES: Record<OpenerSceneTier, { seriesId: string; passageId: string }> =
  {
    beginner: { seriesId: "red-book", passageId: "open-on-your-first-day" },
    intermediate: { seriesId: "seven-days-of-snow", passageId: "the-road-is-closed" },
    advanced: { seriesId: "the-seventh-lock", passageId: "whoever-opens-the-door" },
  };

type Said = Record<"en" | SupportLocale, string>;

const PLACES: Record<OpenerSceneId, Said> = {
  airport: { en: "At the airport", ar: "بالمطار", es: "En el aeropuerto", tr: "Havalimanında" },
  work: { en: "At work", ar: "بالشغل", es: "En el trabajo", tr: "İşte" },
  university: { en: "At university", ar: "بالجامعة", es: "En la universidad", tr: "Üniversitede" },
  films: { en: "At the movies", ar: "بالأفلام", es: "En el cine", tr: "Sinemada" },
};

const COPY = {
  en: {
    question: "Where do you dream of speaking English?",
    sub: "Pick your scene, and you'll write your first story in English.",
    meta: "4 short sentences · under a minute",
    keys: "or press 1, 2, 3, 4",
    tag: "Your scene",
    listen: "Listen and type",
    aboutYou: "the story is about you",
    firstFour: "These are the first 4 sentences you wrote in English.",
    stats: (words: number, accuracy: number) => `${words} words · ${accuracy}% accuracy`,
    begun: "Your story has begun. A short episode every day, at your level:",
    episodeOne: "Episode 1 · free",
    start: "Start today's episode",
    later: "Later",
  },
  ar: {
    question: "وين تتمنى تحچي إنجليزي؟",
    sub: "اختر مشهدك، وراح تكتب أول قصة لك بالإنجليزية.",
    meta: "4 جمل قصيرة · أقل من دقيقة",
    keys: "أو اضغط 1، 2، 3، 4",
    tag: "مشهدك",
    listen: "اسمع واكتب",
    aboutYou: "القصة عنك",
    firstFour: "هذه أول 4 جمل كتبتها بالإنجليزية.",
    stats: (words: number, accuracy: number) => `${words} كلمة · الدقة ${accuracy}٪`,
    begun: "قصتك بدأت. كل يوم حلقة قصيرة بمستواك:",
    episodeOne: "الحلقة 1 · مجانية",
    start: "ابدأ حلقة اليوم",
    later: "لاحقاً",
  },
  es: {
    question: "¿Dónde sueñas con hablar inglés?",
    sub: "Elige tu escena y escribirás tu primera historia en inglés.",
    meta: "4 frases cortas · menos de un minuto",
    keys: "o pulsa 1, 2, 3, 4",
    tag: "Tu escena",
    listen: "Escucha y escribe",
    aboutYou: "la historia es sobre ti",
    firstFour: "Estas son las primeras 4 frases que escribiste en inglés.",
    stats: (words: number, accuracy: number) => `${words} palabras · ${accuracy}% de precisión`,
    begun: "Tu historia ha empezado. Un episodio corto cada día, a tu nivel:",
    episodeOne: "Episodio 1 · gratis",
    start: "Empezar el episodio de hoy",
    later: "Más tarde",
  },
  tr: {
    question: "İngilizceyi nerede konuşmak isterdin?",
    sub: "Sahneni seç, İngilizce ilk hikâyeni yazacaksın.",
    meta: "4 kısa cümle · bir dakikadan az",
    keys: "ya da 1, 2, 3, 4'e bas",
    tag: "Sahnen",
    listen: "Dinle ve yaz",
    aboutYou: "hikâye seninle ilgili",
    firstFour: "Bunlar İngilizce yazdığın ilk 4 cümle.",
    stats: (words: number, accuracy: number) => `${words} kelime · %${accuracy} doğruluk`,
    begun: "Hikâyen başladı. Her gün seviyene göre kısa bir bölüm:",
    episodeOne: "Bölüm 1 · ücretsiz",
    start: "Bugünün bölümüne başla",
    later: "Sonra",
  },
} satisfies Record<"en" | SupportLocale, unknown>;

export type OpenerSceneCopy = (typeof COPY)["en"] & { place: Record<OpenerSceneId, string> };

/** What the scene screens say, in the visitor's language (English when none is set). */
export function openerSceneCopy(locale: SupportLocale | null | undefined): OpenerSceneCopy {
  const key = locale ?? "en";
  return {
    ...COPY[key],
    place: Object.fromEntries(OPENER_SCENE_IDS.map((id) => [id, PLACES[id][key]])) as Record<
      OpenerSceneId,
      string
    >,
  };
}

/** The direction the scene screens' words read in (the app's frame stays left-to-right). */
export function openerSceneDir(locale: SupportLocale | null | undefined): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
