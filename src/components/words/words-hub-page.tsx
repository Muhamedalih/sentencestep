import { GermanLettersTile } from "@/components/german/german-letters-tile";
import { getLearnLanguage, isGermanZeroOpen } from "@/lib/learn-language-server";
import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";

import { CoreWordsShelf } from "@/components/words/core-words-shelf";
import { CoreCardSlot } from "@/components/core-1000/core-card-slot";
import { DeskHeadSlot, WordsDeskSlot } from "@/components/core-1000/desk/desk-slot";
import { GermanRoad } from "@/components/core-1000/german-road";
import { hasGermanSame, loadGermanTopics } from "@/lib/core-1000/german-road-server";
import { LevelTestOffer } from "@/components/level-test/level-test-offer";
import { WordsMapView } from "@/components/words/map/words-map-view";
import { WordsHubHeader } from "@/components/words/words-hub-header";
import { DeskTopicsBanner } from "@/components/core-1000/desk/desk-topics-banner";
import { WordsBanner } from "@/components/words/words-banner";
import { SeriesWordsTab } from "@/components/words/series-words-tab";
import { WordsReviewStrip } from "@/components/words/words-review-strip";
import { WordsTopicGrid } from "@/components/words/words-topic-grid";
import lap from "@/components/laptop-visual/lap.module.css";
import { LaptopSection } from "@/components/laptop-visual/section";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { SectionTabs } from "@/components/phone-visual/section-tabs";
import { PhoneTopics } from "@/components/phone-visual/words/phone-topics";
import { PhoneRoadSlot } from "@/components/phone-visual/words/road-slot";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getWordsAccess } from "@/lib/core-1000/free-start";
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
import { stopExamplesByKey } from "@/lib/word-stops";
import { loadMapWordStops } from "@/lib/word-stops/load";
import { loadWordsMap } from "@/lib/words-map/load";
import { countSeriesFinished } from "@/lib/words-series/load";
import type { WordGroupSummary } from "@/types/word-lists";

/**
 * The words road with its guide: the laptop's page (permission wordsDesk) and the phone's (phoneVisual). Its
 * own component, so the page's other queries never wait for the learner's rules and access.
 */
async function WordsDeskPage({
  groups,
  series,
  phone,
  desk,
}: {
  groups: WordGroupSummary[];
  series: boolean;
  phone: boolean;
  desk: boolean;
}) {
  const user = await getCurrentUser();
  const ids = groups.map((group) => group.id);
  const [features, access, startingLevel] = await Promise.all([
    getEffectiveFeatures(),
    getWordsAccess(),
    user ? getOwnStartingLevel() : null,
  ]);
  const stops =
    user && features.rollouts.wordStops && features.rollouts.dailyRule
      ? await loadMapWordStops(user.id, ids)
      : null;
  const props = {
    groups,
    isPremiumUser: access.premium,
    wordStops: stops,
    stopExamples: stops ? stopExamplesByKey(ids) : {},
    freeView: access.adminView,
    startingLevel,
    series,
  };
  const road = <PhoneRoadSlot {...props} />;
  const table = <WordsDeskSlot {...props} />;
  if (phone && desk) return <PhonePage phone={road} wide={table} />;
  return phone ? road : <div className="hidden md:block">{table}</div>;
}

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
  // German in the English look (permission germanSame): the same pages on the road of the German topics.
  // Without its topics (a failed read) German keeps its old page.
  const germanTopics = (await hasGermanSame()) ? await loadGermanTopics(locale) : [];
  const same = germanTopics.length > 0;
  const bankOpen = features.rollouts.wordBank && Boolean(user);
  const available = {
    core: bankOpen,
    // The Map tab (permission wordsMap) takes the Core tab's place for a signed-in learner.
    map: features.rollouts.wordsMap && Boolean(user),
    series: features.rollouts.seriesWords && Boolean(user) && !same,
  };
  const tab = parseListsTab(tabParam, available);
  const tabs = showsTabs(available) ? availableTabs(available) : (["groups"] as const);
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  const [hasPremium, isAdminUser] = await Promise.all([hasPremiumAccess(), isAdmin()]);
  const premium = hasPremium || isAdminUser;
  const todayISO = bankOpen ? await getLearnerToday() : "";
  // From md: up the page opens on the words road, and the topics have their own tab (permission wordsDesk).
  // The phone keeps the page below as it is: its road is on Home.
  const english = same || (await getLearnLanguage()) !== "de";
  const desk = features.rollouts.wordsDesk && english;
  // Permission phoneVisual gives the phone the same two pages under its section tabs.
  const phone = features.rollouts.phoneVisual && english;
  const deskRoad = desk && tab === "groups" && tabParam !== "topics" && tabParam !== "core";
  const phoneRoad = phone && tab === "groups" && tabParam !== "topics" && tabParam !== "core";
  const deskGroups =
    desk || phone
      ? same
        ? await getDraftWordGroupSummaries(locale ?? undefined, "de")
        : await getWordGroupSummaries(locale ?? undefined)
      : [];
  const letters = same && (await isGermanZeroOpen());
  const onRoad = (page: ReactNode) =>
    same ? (
      <GermanRoad topics={germanTopics} letters={letters}>
        {page}
      </GermanRoad>
    ) : (
      page
    );
  // The German road is made of the topics themselves, so none stands beside it.
  const roadGroups = same ? [] : deskGroups;
  // Permission laptopVisual: the laptop's frame around every tab, whose tabs are in the top bar.
  const laptopLook = features.rollouts.laptopVisual && english;
  if (phoneRoad && deskRoad)
    return onRoad(
      <div
        className={laptopLook ? lap.road : "w-full md:mx-auto md:max-w-7xl md:px-6 md:pt-5 md:pb-4"}
        data-lap={laptopLook ? "" : undefined}
      >
        <WordsDeskPage groups={roadGroups} series={available.series} phone desk />
      </div>,
    );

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
    body = <SeriesWordsTab userId={user.id} locale={locale} episode={episode} wide={laptopLook} />;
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
        {features.rollouts.core1000 && !german && (
          <div className={desk ? "md:hidden" : undefined}>
            <CoreCardSlot className="mt-5" />
          </div>
        )}
        {/* The level test (permission levelTest), offered once on the first visit to the words. */}
        {features.rollouts.levelTest && !features.rollouts.wordsJumps && !german && user && (
          <LevelTestOffer startingLevel={await getOwnStartingLevel()} phoneOnly={desk} />
        )}
        {desk && !deskRoad && groups.length > 0 && (
          <DeskTopicsBanner
            groups={groups}
            isPremiumUser={premium}
            className="mb-5 max-md:hidden"
          />
        )}
        <div className={desk ? "md:hidden" : undefined}>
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
        </div>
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

  if (phone) {
    const laptop = desk ? (
      <DeskHeadSlot
        active={tab === "series" ? "series" : tab === "groups" ? "groups" : null}
        series={available.series}
        groups={deskGroups}
      />
    ) : (
      <WordsHubHeader active={tab} tabs={tabs} locale={locale} />
    );
    const wide = (
      <div
        className={
          laptopLook
            ? lap.page
            : `mx-auto w-full max-w-7xl px-4 pt-4 pb-10 md:px-6 ${desk ? "md:pt-5" : "md:pt-6"}`
        }
      >
        <div className="hidden md:block">{laptop}</div>
        {body}
      </div>
    );
    // The road and the topics have a page of their own on a phone; the other tabs keep theirs.
    if (tab !== "groups")
      return (
        <>
          <SectionTabs active="topics" />
          {wide}
        </>
      );
    const topics = (
      <PhoneTopics
        groups={
          isAdminUser && !same
            ? [...deskGroups, ...(await getDraftWordGroupSummaries(locale ?? undefined))]
            : deskGroups
        }
        isPremiumUser={premium}
        initialLevel={await viewerChosenLevel()}
        series={available.series && user ? await countSeriesFinished(user.id, locale) : null}
        // «كلماتي» stands over the words road with wordsFinal; this row would only lead back to it.
        saved={bankOpen && !features.rollouts.wordsFinal}
        letters={letters}
      />
    );
    return (
      <PhonePage
        phone={
          phoneRoad ? (
            onRoad(
              <WordsDeskPage groups={roadGroups} series={available.series} phone desk={false} />,
            )
          ) : (
            <>
              <SectionTabs active="topics" />
              {topics}
            </>
          )
        }
        wide={
          laptopLook ? (
            <LaptopSection>
              {laptop}
              {topics}
            </LaptopSection>
          ) : (
            wide
          )
        }
      />
    );
  }

  if (desk) {
    const head = <WordsHubHeader active={tab} tabs={tabs} locale={locale} />;
    return deskRoad ? (
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10 md:px-6 md:pt-5 md:pb-4">
        <div className="md:hidden">
          {head}
          {body}
        </div>
        <div className="hidden md:block">
          <WordsDeskPage groups={deskGroups} series={available.series} phone={false} desk />
        </div>
      </div>
    ) : (
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10 md:px-6 md:pt-5">
        <div className="md:hidden">{head}</div>
        <div className="hidden md:block">
          <DeskHeadSlot
            active={tab === "series" ? "series" : tab === "groups" ? "groups" : null}
            series={available.series}
            groups={deskGroups}
          />
        </div>
        {body}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10 md:px-6 md:pt-6">
      <WordsHubHeader active={tab} tabs={tabs} locale={locale} />
      {body}
    </div>
  );
}
