"use server";

import { unstable_cache } from "next/cache";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { CORE_FEMALE_VOICE_ID } from "@/lib/voice/german-voice-pair";
import { lookupCachedWordAudioUrls } from "@/lib/voice/voice-audio";

import { FIRST_SENTENCE, STAGE_QUESTIONS } from "./questions";
import { sentenceClips } from "./sentence-clips";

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
