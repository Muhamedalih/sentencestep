import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { pickTopicWordClips, voicesForTopic } from "@/lib/voice/topic-word-pick";
import type { TopicClipRow, TopicWord } from "@/lib/voice/topic-word-pick";
import { hashText } from "@/lib/voice/resolution";
import { wordAudioCandidates } from "@/lib/voice/word-list-word-audio";

/** Hashes per read: the list rides in the address, and an answer is cut silently at 1,000 rows. */
const BATCH = 40;

/**
 * The ready recording of each word, looked for in its own topic's voice first (see voicesForTopic):
 * one address or null per item, in the order given. Cache-only, nothing is generated. Throws when a
 * read fails. Not in a "use server" module: everything exported from one is a public endpoint.
 */
export async function lookupTopicWordClips(
  items: readonly TopicWord[],
): Promise<(string | null)[]> {
  if (items.length === 0) return [];
  const supabase = createServiceRoleClient();
  const groupIds = [...new Set(items.flatMap((item) => item.groupId ?? []))];
  const topicVoices = new Map<string, string | null>();
  const readVoices = async () => {
    for (let i = 0; i < groupIds.length; i += BATCH) {
      const { data, error } = await supabase
        .from("word_groups")
        .select("id, voice_id")
        .in("id", groupIds.slice(i, i + BATCH));
      if (error) throw error;
      for (const group of data) topicVoices.set(group.id, group.voice_id);
    }
  };
  const [defaultVoiceId] = await Promise.all([getDefaultPronunciationVoiceId(), readVoices()]);
  const wanted = items.map((item) => ({
    hashes: wordAudioCandidates(item.word).map(hashText),
    voices: voicesForTopic(
      item.groupId,
      item.groupId ? topicVoices.get(item.groupId) : null,
      defaultVoiceId,
    ),
  }));

  const hashes = [...new Set(wanted.flatMap((item) => item.hashes))];
  const voices = [...new Set(wanted.flatMap((item) => item.voices))];
  const rows: TopicClipRow[] = [];
  for (let i = 0; i < hashes.length; i += BATCH) {
    const { data, error } = await supabase
      .from("voice_audio_cache")
      .select("voice_id, text_hash, audio_url")
      .in("text_hash", hashes.slice(i, i + BATCH))
      .in("voice_id", voices)
      .eq("status", "ready")
      .not("audio_url", "is", null)
      .order("updated_at", { ascending: false });
    if (error) throw error;
    rows.push(...data);
  }
  return pickTopicWordClips(wanted, rows);
}
