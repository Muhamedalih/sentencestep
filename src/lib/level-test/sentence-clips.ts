import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { hashText, normalizeTextForVoice } from "@/lib/voice/resolution";

/**
 * The recorded clips of the test's sentences, in whichever of the site's voices read them: with the texts
 * and episodes they come from, and for the few from lessons in the voice cache. Nothing is generated.
 */
export async function sentenceClips(sentences: readonly string[]): Promise<Record<string, string>> {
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
