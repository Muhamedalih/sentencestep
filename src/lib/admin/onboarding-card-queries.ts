import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  DEFAULT_ONBOARDING_CARD_SETTINGS,
  type OnboardingCardSettings,
} from "@/lib/admin/onboarding-card-settings";

/** The database library is large and the welcome card is on every page's code: it is fetched only when a card is really read. */
const publicClient = async () =>
  (await import("@/lib/supabase/public-client")).createPublicClient();

/**
 * Reads the one admin-configured onboarding-card row. Called both from the
 * admin onboarding-card page (to show the current image/title) and from
 * OnboardingIntroCard, the get-started flow's third step — deliberately a
 * plain public-client read (no server round trip needed, same "publicly
 * readable" RLS policy as typing_sound_settings) rather than fetched from
 * the root layout, which stays free of any DB query on every page load (see
 * getLocale's own doc comment) since this card only ever matters for the
 * rare first-time-visitor moment.
 */
export async function getOnboardingCardSettings(): Promise<OnboardingCardSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_ONBOARDING_CARD_SETTINGS;

  const supabase = await publicClient();
  const { data, error } = await supabase
    .from("onboarding_intro_card")
    .select("image_url, completion_image_url, title, title_ar, title_es, title_tr")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return DEFAULT_ONBOARDING_CARD_SETTINGS;

  return {
    imageUrl: data.image_url,
    completionImageUrl: data.completion_image_url,
    title: data.title || DEFAULT_ONBOARDING_CARD_SETTINGS.title,
    titleAr: data.title_ar || DEFAULT_ONBOARDING_CARD_SETTINGS.titleAr,
    titleEs: data.title_es || DEFAULT_ONBOARDING_CARD_SETTINGS.titleEs,
    titleTr: data.title_tr || DEFAULT_ONBOARDING_CARD_SETTINGS.titleTr,
  };
}

/**
 * Reads the shared illustration the three OPENING_LESSON_IDS lessons carry
 * (see uploadOpeningLessonImage in onboarding-card-actions.ts) — only
 * onboarding-beginner's own row is queried since a shared upload always
 * writes the identical URL to all three, so any one of them is
 * representative for showing the admin what's currently set.
 */
export async function getOpeningLessonIllustration(): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await publicClient();
  const { data, error } = await supabase
    .from("lessons")
    .select("illustration_url")
    .eq("id", "onboarding-beginner")
    .maybeSingle();

  if (error || !data) return null;
  return data.illustration_url;
}

/**
 * Reads the shared narration voice the three OPENING_LESSON_IDS lessons
 * carry (see setOpeningLessonVoice in onboarding-card-actions.ts) — only
 * onboarding-beginner's own row is queried since a shared change always
 * writes the identical voice_id to all three, so any one of them is
 * representative for showing the admin what's currently set.
 */
export async function getOpeningLessonVoiceId(): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await publicClient();
  const { data, error } = await supabase
    .from("lessons")
    .select("voice_id")
    .eq("id", "onboarding-beginner")
    .maybeSingle();

  if (error || !data) return null;
  return data.voice_id;
}

/**
 * Reads the 5 shared sentences (English + Arabic) every OPENING_LESSON_IDS
 * lesson carries — only onboarding-beginner's own rows are queried since a
 * shared save (see saveOpeningLessonSentences in onboarding-card-actions.ts)
 * always writes the identical text to all three, so any one of them is
 * representative for showing the admin what's currently set.
 */
export async function getOpeningLessonSentences(): Promise<{ en: string; ar: string }[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await publicClient();
  const { data, error } = await supabase
    .from("sentences")
    .select("en, ar, order_index")
    .eq("lesson_id", "onboarding-beginner")
    .order("order_index");

  if (error || !data) return [];
  return data.map((row) => ({ en: row.en, ar: row.ar }));
}
