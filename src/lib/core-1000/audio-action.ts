"use server";

import { CORE_SET_SIZE, CORE_WORDS } from "@/lib/core-1000/model";
import { CORE_FEMALE_VOICE_ID } from "@/lib/voice/german-voice-pair";
import { lookupCachedWordAudioUrls } from "@/lib/voice/voice-audio";

/**
 * The ready clips (the woman's voice) of a few «الأساس» words, for the sheet before a set: id -> url.
 * Cache-only (one small read, nothing generated) and only for words of the list, at most a set's worth.
 * The words themselves are not gated: the list is on the path for everyone it is open to.
 */
export async function loadCoreWordClipsAction(ids: string[]): Promise<Record<string, string>> {
  if (!Array.isArray(ids)) return {};
  const wanted = new Set(ids.filter((id) => typeof id === "string").slice(0, CORE_SET_SIZE));
  const byWord = new Map<string, string>();
  for (const word of CORE_WORDS) if (wanted.has(word.id)) byWord.set(word.word, word.id);
  if (byWord.size === 0) return {};
  try {
    return await lookupCachedWordAudioUrls(byWord, CORE_FEMALE_VOICE_ID);
  } catch (error) {
    console.error("[core1000] reading a set's clips failed", error);
    return {};
  }
}
