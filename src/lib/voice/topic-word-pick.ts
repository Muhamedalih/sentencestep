import { GERMAN_ID_PREFIX } from "@/lib/learn-language";
import {
  CORE_FEMALE_VOICE_ID,
  CORE_MALE_VOICE_ID,
  secondVoiceFor,
} from "@/lib/voice/german-voice-pair";

/** A word and the topic it is learned in; null for a word of «الأساس» or of no known topic. */
export interface TopicWord {
  word: string;
  groupId: string | null;
}

export interface TopicClipRow {
  voice_id: string;
  text_hash: string;
  audio_url: string | null;
}

/**
 * The voices a word may be heard in, best first: its topic's own voice (and the one paired with it),
 * then the words' own woman's voice, the site's voice and the words' own man's. A German topic is only
 * ever read by its own voices.
 */
export function voicesForTopic(
  groupId: string | null,
  topicVoiceId: string | null | undefined,
  defaultVoiceId: string,
): string[] {
  const own = [topicVoiceId, secondVoiceFor(topicVoiceId)];
  const rest = groupId?.startsWith(GERMAN_ID_PREFIX)
    ? []
    : [CORE_FEMALE_VOICE_ID, defaultVoiceId, CORE_MALE_VOICE_ID];
  return [...new Set([...own, ...rest].filter((voice): voice is string => Boolean(voice)))];
}

/** For each word, its clip in the first of its voices that has one. `rows` arrive newest first. */
export function pickTopicWordClips(
  wanted: readonly { hashes: readonly string[]; voices: readonly string[] }[],
  rows: readonly TopicClipRow[],
): (string | null)[] {
  const byKey = new Map<string, string>();
  for (const row of rows) {
    const key = `${row.voice_id}:${row.text_hash}`;
    if (row.audio_url && !byKey.has(key)) byKey.set(key, row.audio_url);
  }
  return wanted.map(({ hashes, voices }) => {
    for (const voice of voices)
      for (const hash of hashes) {
        const url = byKey.get(`${voice}:${hash}`);
        if (url) return url;
      }
    return null;
  });
}
