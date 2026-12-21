import { unstable_cache } from "next/cache";

import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { isSupabaseConfigured } from "@/lib/supabase/config";

import { CONTENT_FLOOR, shownContent, type LevelContent } from "./content";

const CEFR = ["A1", "A2", "B1", "B2"] as const;
/** The lesson levels (1 beginner, 2 intermediate, 3 advanced, 4 expert) read at each CEFR level. */
const LESSON_LEVELS: Record<(typeof CEFR)[number], readonly number[]> = {
  A1: [1],
  A2: [1],
  B1: [2],
  B2: [3, 4],
};

async function readLevelContent(): Promise<LevelContent> {
  if (!isSupabaseConfigured()) return CONTENT_FLOOR;
  const supabase = createServiceRoleClient();
  /** Rows of a joined count; only the number leaves this function. */
  const count = async (query: PromiseLike<{ count: number | null; error: unknown }>) => {
    const { count: n, error } = await query;
    if (error) throw error;
    return n ?? 0;
  };
  const texts = (level: string) =>
    count(
      supabase
        .from("passage_sentences")
        .select("id, passage_sections!inner(passages!inner(status, level))", {
          count: "exact",
          head: true,
        })
        .eq("passage_sections.passages.status" as never, "published" as never)
        .eq("passage_sections.passages.level" as never, level as never),
    );
  const lessons = (level: number) =>
    count(
      supabase
        .from("sentences")
        .select("id, lessons!inner(status, levels!inner(index))", { count: "exact", head: true })
        .eq("lessons.status" as never, "published" as never)
        .eq("lessons.levels.index" as never, level as never),
    );
  const books = count(
    supabase
      .from("book_sentences")
      .select("id, book_sections!inner(books!inner(status))", {
        count: "exact",
        head: true,
      })
      .eq("book_sections.books.status" as never, "published" as never),
  ).catch(() => 0);
  const [a1, a2, b1, b2, one, two, three, four, inBooks] = await Promise.all([
    ...CEFR.map(texts),
    ...[1, 2, 3, 4].map(lessons),
    books,
  ] as Promise<number>[]);
  const inTexts = { A1: a1!, A2: a2!, B1: b1!, B2: b2! };
  const inLessons = [0, one!, two!, three!, four!];
  const sentences = Object.fromEntries(
    CEFR.map((level) => [
      level,
      LESSON_LEVELS[level].reduce((sum, n) => sum + inLessons[n]!, inTexts[level]),
    ]),
  ) as LevelContent["sentences"];
  const total = [...Object.values(inTexts), ...inLessons, inBooks!].reduce((a, b) => a + b, 0);
  // Different words cannot be counted in one small read: the floor stands until it is raised by hand.
  return { sentences, allSentences: total, words: CONTENT_FLOOR.words };
}

const cached = unstable_cache(readLevelContent, ["level-content-v1"], { revalidate: 86_400 });

/** How much each level holds, counted once a day. Never throws: a failed count shows the floors. */
export async function getLevelContent(): Promise<LevelContent> {
  try {
    return shownContent(await cached());
  } catch (error) {
    console.error("[level-test] counting the content failed", error);
    return CONTENT_FLOOR;
  }
}
