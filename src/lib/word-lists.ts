import { cache } from "react";

import { wordGroups as localWordGroups } from "@/data/word-lists";
import { WORD_IPA } from "@/data/word-lists/ipa";
import { WORD_POS } from "@/data/word-lists/pos";
import {
  fetchDraftWordGroupSummaries,
  fetchWordGroupById,
  fetchWordGroupSummaries,
  fetchWordsOfGroup,
} from "@/lib/supabase/queries/word-lists";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { SupportLocale } from "@/lib/i18n/locales";
import { normalizeIpa } from "@/lib/word-lists-ipa";
import type { WordGroup, WordGroupSummary } from "@/types/word-lists";

/**
 * The single place the app reads Word Lists content from — same
 * local-seed-until-linked pattern as src/lib/content.ts. Nothing else
 * should import src/data/word-lists or src/lib/supabase/queries/word-lists
 * directly.
 *
 * Server-only: getWordGroupById reads the session-aware Supabase client to
 * resolve premium access (see fetchWordGroupById's doc comment) — only
 * call it from a Server Component/Action, never a Client Component.
 * getWordGroupSummaries has no such restriction.
 */

function toSummary(group: WordGroup): WordGroupSummary {
  const { words, ...rest } = group;
  return { ...rest, wordCount: words.length, wordIds: words.map((word) => word.id) };
}

/**
 * Fills in every word's pronunciation: the word's own IPA (set by an admin,
 * or in the local seed) wins, and the generated fallback keyed by its target
 * word covers the rest. A word with neither keeps no `ipa` and simply shows
 * no pronunciation line. Done here, once, so the ~600-entry fallback map
 * stays on the server — see src/lib/word-lists-ipa.ts.
 */
function withIpa(group: WordGroup): WordGroup {
  return {
    ...group,
    words: group.words.map((word) => ({
      ...word,
      ipa: normalizeIpa(word.ipa) ?? WORD_IPA[word.targetWord.toLowerCase()] ?? null,
      pos: WORD_POS[word.targetWord.toLowerCase()] ?? null,
    })),
  };
}

export async function getWordGroupSummaries(locale?: SupportLocale): Promise<WordGroupSummary[]> {
  if (isSupabaseConfigured()) return fetchWordGroupSummaries(locale);
  return localWordGroups.map(toSummary);
}

/**
 * The topics still in draft, for an ADMIN's library only: the caller must have checked isAdmin()
 * first (the read bypasses the row-level rule that hides drafts). A failed read gives none, so a
 * problem here never takes the library down with it. The local seed has no drafts.
 */
export async function getDraftWordGroupSummaries(
  locale?: SupportLocale,
  language: "en" | "de" = "en",
): Promise<WordGroupSummary[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    return await fetchDraftWordGroupSummaries(locale, language);
  } catch (error) {
    console.error("[word-lists] reading the draft topics failed", error);
    return [];
  }
}

/**
 * React-cache()'d: both /learn/word-lists/[groupId] and
 * /learn/word-lists/[groupId]/learn call this same word group twice per
 * request (once from generateMetadata, once from the page component) — see
 * src/lib/content.ts's getLessonById for the identical reasoning and the
 * same per-request-only memoization guarantee.
 */
export const getWordGroupById = cache(async function getWordGroupById(
  groupId: string,
  locale?: SupportLocale,
): Promise<WordGroup | undefined> {
  const group = isSupabaseConfigured()
    ? await fetchWordGroupById(groupId, locale)
    : localWordGroups.find((candidate) => candidate.id === groupId);
  return group ? withIpa(group) : undefined;
});

/**
 * One set of five of a Premium part of «الأساس», for the learner it is free for (permission
 * wordsFreeStart). The caller must have checked that (isFreeStartSet): the read goes past the row rule,
 * and only these words leave the server.
 */
export async function getFreeSetGroup(
  groupId: string,
  wordIds: readonly string[],
  locale?: SupportLocale,
): Promise<WordGroup | undefined> {
  const group = isSupabaseConfigured()
    ? await fetchWordGroupById(groupId, locale, true)
    : localWordGroups.find((candidate) => candidate.id === groupId);
  if (!group) return undefined;
  const ids = new Set(wordIds);
  return withIpa({ ...group, words: group.words.filter((word) => ids.has(word.id)) });
}

/**
 * A part's words for the phone's words path sheet (permission wordsPathV2), in the order of `ids`:
 * only the ones this viewer may read (a locked group gives none). Server-only.
 */
export async function getPartWords(
  groupId: string,
  ids: readonly string[],
): Promise<Array<{ id: string; word: string }>> {
  const rows = isSupabaseConfigured()
    ? await fetchWordsOfGroup(groupId, ids)
    : (localWordGroups.find((group) => group.id === groupId)?.words ?? [])
        .filter((word) => ids.includes(word.id))
        .map((word) => ({ id: word.id, groupId, targetWord: word.targetWord }));
  const byId = new Map(rows.map((row) => [row.id, row.targetWord]));
  return ids.flatMap((id) => {
    const word = byId.get(id);
    return word ? [{ id, word }] : [];
  });
}
