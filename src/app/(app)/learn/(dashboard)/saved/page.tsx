import Link from "next/link";

import { SavedSentencesList } from "@/components/app/saved-sentences-list";
import { SavedWordsPage } from "@/components/saves/saved-words-page";
import { SavesFrame, SavesTabs } from "@/components/saves/saves-frame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDefaultPronunciationVoiceId } from "@/lib/admin/voices-queries";
import { countSavedCards, fetchSavedCards } from "@/lib/cards/queries";
import { loadShelfLessons, toShelfWords } from "@/lib/cards/saves-load";
import { savesStrings } from "@/lib/cards/saves-strings";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import {
  fetchMySavedSentences,
  fetchMySavedSentencesCount,
} from "@/lib/supabase/queries/saved-sentences";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// A signed-in learner's saved library must never come from a stale cache —
// same reasoning as every other learner-progress route (see e.g. the Book
// Reading route's own doc comment).
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("My Saves");

/**
 * «محفوظاتي», everything a learner keeps: the words saved with the star in a lesson (feature "Personal
 * word cards") and the sentences saved or annotated while reading a book, each under its own tab
 * (`?tab=`). It opens on the words, or on the sentences for a learner who has only those. Reached from
 * the top bar, not from LearnSidebar (that list is curriculum sections only).
 */
export default async function SavedPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const [user, locale, features, { tab }] = await Promise.all([
    getCurrentUser(),
    getLocale(),
    getEffectiveFeatures(),
    searchParams,
  ]);
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  const s = savesStrings(locale);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 sm:py-24">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{t.bookLibrary.mySavesSignInHeading}</CardTitle>
            <CardDescription>{t.bookLibrary.mySavesSignInSubtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/login?next=/learn/saved">{t.common.signIn}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wordsOpen = features.personalCards.page;
  if (wordsOpen && tab !== "sentences") {
    const [cards, sentenceCount] = await Promise.all([
      fetchSavedCards(user.id),
      fetchMySavedSentencesCount(user.id).catch(() => 0),
    ]);
    if (cards.length > 0 || sentenceCount === 0 || tab === "words") {
      const words = toShelfWords(cards, Date.now());
      const [lessons, voiceId] = await Promise.all([
        loadShelfLessons(words, locale),
        getDefaultPronunciationVoiceId().catch(() => null),
      ]);
      return (
        <SavedWordsPage
          initialWords={words}
          lessons={lessons}
          sentenceCount={sentenceCount}
          voiceId={voiceId}
        />
      );
    }
  }

  const [{ items, hasMore }, sentenceCount, wordCount] = await Promise.all([
    fetchMySavedSentences(user.id, { locale: locale ?? undefined }),
    wordsOpen ? fetchMySavedSentencesCount(user.id).catch(() => 0) : 0,
    wordsOpen ? countSavedCards(user.id).catch(() => 0) : 0,
  ]);
  return (
    <SavesFrame
      title={t.nav.mySaves}
      back={s.back}
      beside={
        wordsOpen && (
          <SavesTabs active="sentences" words={wordCount} sentences={sentenceCount} labels={s} />
        )
      }
    >
      <div className="max-w-3xl">
        <SavedSentencesList initialItems={items} initialHasMore={hasMore} />
      </div>
    </SavesFrame>
  );
}
