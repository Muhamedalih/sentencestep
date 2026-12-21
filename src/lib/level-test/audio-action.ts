"use server";

import { unstable_cache } from "next/cache";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { CORE_FEMALE_VOICE_ID } from "@/lib/voice/german-voice-pair";
import { hashText, normalizeTextForVoice } from "@/lib/voice/resolution";
import { lookupCachedWordAudioUrls } from "@/lib/voice/voice-audio";

import { FIRST_SENTENCE, STAGE_QUESTIONS } from "./questions";

/**
 * The recorded clips of the test's sentences, in whichever of the site's voices read them: with the texts
 * and episodes they come from, and for the few from lessons in the voice cache. Nothing is generated.
 */
async function sentenceClips(sentences: readonly string[]): Promise<Record<string, string>> {
  const supabase = createServiceRoleClient();
  const clips: Record<string, string> = {};
  const inTexts = await supabase
    .from("passage_sentences")
    .select("en, audio_url")
    .in("en", [...sentences])
    .not("audio_url", "is", null);
  if (inTexts.error) throw inTexts.error;
  for (const row of inTexts.data ?? []) if (row.audio_url) clips[row.en] ??= row.audio_url;

  const left = sentences.filter((sentence) => !clips[sentence]);
  if (left.length === 0) return clips;
  const byHash = new Map(
    left.map((sentence) => [hashText(normalizeTextForVoice(sentence)), sentence]),
  );
  const inCache = await supabase
    .from("voice_audio_cache")
    .select("text_hash, audio_url")
    .in("text_hash", [...byHash.keys()])
    .eq("provider", "elevenlabs")
    .eq("status", "ready")
    .not("audio_url", "is", null)
    .order("updated_at", { ascending: false });
  if (inCache.error) throw inCache.error;
  for (const row of inCache.data ?? []) {
    const sentence = byHash.get(row.text_hash);
    if (sentence && row.audio_url) clips[sentence] ??= row.audio_url;
  }
  return clips;
}

const readClips = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const words = new Map<string, string>();
    for (const stage of STAGE_QUESTIONS)
      for (const [word] of [...stage.meaning, ...stage.listen, ...stage.match])
        words.set(word, word);
    const sentences = [
      FIRST_SENTENCE[0],
      ...STAGE_QUESTIONS.flatMap((stage) => stage.write.map(([sentence]) => sentence)),
    ];
    const [ofWords, ofSentences] = await Promise.all([
      lookupCachedWordAudioUrls(words, CORE_FEMALE_VOICE_ID),
      sentenceClips([...new Set(sentences)]),
    ]);
    return { ...ofWords, ...ofSentences };
  },
  ["level-test-clips-v1"],
  { revalidate: 3600 },
);

/** Every clip the level test may play (word or sentence -> url), read once an hour for everyone. */
export async function loadLevelTestClipsAction(): Promise<Record<string, string>> {
  if (!(await getEffectiveFeatures()).rollouts.levelTest) return {};
  try {
    return await readClips();
  } catch (error) {
    console.error("[level-test] reading the clips failed", error);
    return {};
  }
}
