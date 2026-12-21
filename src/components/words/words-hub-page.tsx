import { GermanLettersTile } from "@/components/german/german-letters-tile";
import { getLearnLanguage, isGermanZeroOpen } from "@/lib/learn-language-server";
import { BookOpen } from "lucide-react";

import { CoreWordsShelf } from "@/components/words/core-words-shelf";
import { CoreCardSlot } from "@/components/core-1000/core-card-slot";
import { LevelTestOffer } from "@/components/level-test/level-test-offer";
import { WordsMapView } from "@/components/words/map/words-map-view";
import { WordsHubHeader } from "@/components/words/words-hub-header";
import { WordsBanner } from "@/components/words/words-banner";
import { SeriesWordsTab } from "@/components/words/series-words-tab";
import { WordsReviewStrip } from "@/components/words/words-review-strip";
import { WordsTopicGrid } from "@/components/words/words-topic-grid";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { fallbackDictionary, getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchBankStates, isMissingBankSchema } from "@/lib/supabase/queries/learner-words";
import { loadBankWordLists } from "@/lib/word-bank/card-load";
import { bankOverview } from "@/lib/word-bank/shelves";
import type { BankOverview } from "@/lib/word-bank/shelves";
import { bankStrings } from "@/lib/word-bank/strings";
import { getDraftWordGroupSummaries, getWordGroupSummaries } from "@/lib/word-lists";
import { viewerChosenLevel } from "@/lib/progress/chosen-level";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { availableTabs, parseListsTab, showsTabs } from "@/lib/words-hub/tabs";
import { getOwnStartingLevel } from "@/lib/level-test/own-level";
import { loadWordsMap } from "@/lib/words-map/load";

/**
 * The one Words page («الكلمات», the wordsPage permission) at `/learn/word-lists`: the title with its
 * tabs, then either the topics (with the strip of words waiting for review above them, for a
 * learner the words bank is open to) or, on `?tab=core`, the core words. The Saved tab is its own
 * page, drawn under the same head (see the saved words route). Everything it shows already
 * existed: the page only brings it to one address.
 */
export async function WordsHubPage({
  tab: tabParam,
  view,
  episode,
}: {
  tab: unknown;
  view?: unknown;
  /** The series tab's open episode (`?episode=`). */
  episode?: unknown;
}) {
  const [features, locale, user] = await Promise.all([
    getEffectiveFeatures(),
    getLocale(),
    getCurrentUser(),
  ]);
  const bankOpen = features.rollouts.wordBank && Boolean(user);
  const available = {
    core: bankOpen,
    // The Map tab (permission wordsMap) takes the Core tab's place for a signed-in learner.
    map: features.rollouts.wordsMap && Boolean(user),
    series: features.rollouts.seriesWords && Boolean(user),
  };
  const tab = parseListsTab(tabParam, available);
  const tabs = showsTabs(available) ? availableTabs(available) : (["groups"] as const);
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  const [hasPremium, isAdminUser] = await Promise.all([hasPremiumAccess(), isAdmin()]);
  const premium = hasPremium || isAdminUser;
  const todayISO = bankOpen ? await getLearnerToday() : "";

  let body;
  if (tab === "map" && user) {
    const data = await loadWordsMap({
      userId: user.id,
      locale,
      isAdminUser,
      hasPremium: premium,
      bankOpen,
    });
    body = (
      <WordsMapView
        data={data}
        isPremiumUser={premium}
        initialView={view === "list" ? "list" : "map"}
      />
    );
  } else if (tab === "series" && user) {
    body = <SeriesWordsTab userId={user.id} locale={locale} episode={episode} />;
  } else if (tab === "core" && user) {
    const { shelf } = await loadBankWordLists(user.id, todayISO);
    body = <CoreWordsShelf data={shelf} isPremiumUser={premium} className="mt-1" />;
  } else {
    // In German (permission germanTrack, an admin's choice) the grid is the German topics, all drafts for now.
    const german = (await getLearnLanguage()) === "de";
    const groups = german ? [] : await getWordGroupSummaries(locale ?? undefined);
    // Topics still in draft: an admin's grid only (the banner and the figures never count them).
    const drafts =
      isAdminUser || german
        ? await getDraftWordGroupSummaries(locale ?? undefined, german ? "de" : "en")
        : [];
    let overview: BankOverview | null = null;
    if (bankOpen && user) {
      overview = await fetchBankStates(user.id)
        .then((states) => bankOverview(states, todayISO))
        .catch((error: unknown) => {
          if (!isMissingBankSchema(error)) {
            console.error("[word-bank] reading the bank failed", error);
          }
          return null;
        });
    }
    const lettersCard = german && (await isGermanZeroOpen());
    body = (
      <>
        {/* «الأساس: أهم 1000 كلمة» (permission core1000) stands first; the topics follow it as enrichment. */}
        {features.rollouts.core1000 && !german && <CoreCardSlot className="mt-5" />}
        {/* The level test (permission levelTest), offered once on the first visit to the words. */}
        {features.rollouts.levelTest && !german && user && (
          <LevelTestOffer startingLevel={await getOwnStartingLevel()} />
        )}
        {features.rollouts.wordsBanner
          ? // The banner (permission wordsBanner) takes the review strip's place; its button goes where the strip's did.
            groups.length > 0 && (
              <WordsBanner
                groups={groups}
                isPremiumUser={premium}
                reviewCount={overview?.today.length ?? 0}
                reviewHref="/learn/words/review"
                className="mt-5"
              />
            )
          : overview && (
              <WordsReviewStrip
                overview={overview}
                todayISO={todayISO}
                locale={locale}
                t={t}
                s={bankStrings(locale)}
              />
            )}
        {groups.length === 0 && drafts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="bg-brand-muted text-primary flex size-14 items-center justify-center rounded-full">
              <BookOpen className="size-7" aria-hidden="true" />
            </div>
            <div>
              <p className="font-medium">{t.library.wordListsEmptyHeading}</p>
              <p className="text-muted-foreground mt-1 text-sm">{t.library.checkBackSoon}</p>
            </div>
          </div>
        ) : (
          <WordsTopicGrid
            initialLevel={await viewerChosenLevel()}
            groups={drafts.length > 0 ? [...groups, ...drafts] : groups}
            isPremiumUser={premium}
            canEditCovers={isAdminUser}
            firstTile={lettersCard ? <GermanLettersTile /> : null}
          />
        )}
      </>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10 md:px-6 md:pt-6">
      <WordsHubHeader active={tab} tabs={tabs} locale={locale} />
      {body}
    </div>
  );
}
