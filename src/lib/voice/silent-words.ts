import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { SilentWord } from "@/lib/voice/silent-words-alert";
import { lookupTopicWordClips } from "@/lib/voice/topic-word-clips";

/** Every word of a published topic for which the learner's screens find no recording. */
export async function findSilentWords(): Promise<{ checked: number; silent: SilentWord[] }> {
  const supabase = createServiceRoleClient();
  const groups = await readAllPages((from, to) =>
    supabase
      .from("word_groups")
      .select("id, title")
      .eq("status", "published")
      .order("id")
      .range(from, to),
  );
  const titles = new Map(groups.map((group) => [group.id, group.title]));
  const words = (
    await readAllPages((from, to) =>
      supabase
        .from("vocabulary_words")
        .select("id, group_id, target_word")
        .order("id")
        .range(from, to),
    )
  ).filter((word) => titles.has(word.group_id));
  // An empty catalog is a failed read, never "all is well".
  if (words.length === 0) throw new Error("no published word was read");
  const clips = await lookupTopicWordClips(
    words.map((word) => ({ word: word.target_word, groupId: word.group_id })),
  );
  return {
    checked: words.length,
    silent: words.flatMap((word, index) =>
      clips[index] ? [] : [{ word: word.target_word, topic: titles.get(word.group_id)! }],
    ),
  };
}
