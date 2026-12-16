"use server";

import { lookupWordListVoiceAudio } from "@/lib/voice/word-list-word-audio";
import { getPartWords } from "@/lib/word-lists";
import { PART_SIZE } from "@/lib/word-ladder/parts";

export interface PartWord {
  id: string;
  word: string;
  /** The word's ready Word Lists clip, or null (the sheet then says it with the browser's voice). */
  audioUrl: string | null;
}

/**
 * The words of one part of a topic, for the sheet the phone's words path opens before a round
 * (permission wordsPathV2). Read under the viewer's own access, so a locked topic gives none, and only
 * ready clips are looked up: nothing is generated here. At most a part's worth of ids is accepted.
 */
export async function loadPartWordsAction(groupId: string, ids: string[]): Promise<PartWord[]> {
  if (typeof groupId !== "string" || !Array.isArray(ids)) return [];
  const wanted = ids.filter((id) => typeof id === "string").slice(0, PART_SIZE);
  if (!groupId || wanted.length === 0) return [];
  try {
    const words = await getPartWords(groupId, wanted);
    const clips = await lookupWordListVoiceAudio(words.map((one) => one.word));
    return words.map((one) => ({ ...one, audioUrl: clips.get(one.word) ?? null }));
  } catch (error) {
    console.error("[words-path] reading a part's words failed", error);
    return [];
  }
}
