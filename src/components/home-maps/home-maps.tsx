import { Suspense, type ReactNode } from "react";

import { CardSkeleton } from "@/components/app/home-engagement";
import { TasksBox } from "@/components/home-cards/tasks-box";
import type { HomeEngagementStream } from "@/lib/features/home-engagement";
import type { SeriesMapData } from "@/lib/home-maps/load";
import type { MapWordStops } from "@/lib/word-stops/load";
import type { WordGroupSummary } from "@/types/word-lists";

import { SeriesMap } from "./series-map";
import styles from "./home-maps.module.css";
import { TwoMaps, type MapTab } from "./two-maps";
import { WordsMapSlot } from "./words-map-slot";

async function SeriesSlot({
  stream,
  map,
}: {
  stream: HomeEngagementStream;
  map: Promise<SeriesMapData>;
}) {
  const [quests, streak, data] = await Promise.all([stream.quests, stream.streak, map]);
  const hasDay = Boolean(quests?.quests.some((quest) => quest.today));
  return (
    <>
      {/* A day without Today's tasks keeps the usual tasks box, so the day is never missing. */}
      {!hasDay && (
        <div className="mb-4">
          <TasksBox today={stream.todayISO} quests={quests} streak={streak} />
        </div>
      )}
      <SeriesMap quests={hasDay ? quests : null} data={data} />
    </>
  );
}

/** The words map once the learner's rules are read (permission wordStops: the grammar stops). */
async function WordsSlot({
  groups,
  isPremiumUser,
  wordStops,
  freeView,
  startingLevel,
}: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  wordStops: Promise<MapWordStops>;
  freeView: boolean | null;
  startingLevel: number | null;
}) {
  return (
    <WordsMapSlot
      groups={groups}
      isPremiumUser={isPremiumUser}
      wordStops={await wordStops}
      freeView={freeView}
      startingLevel={startingLevel}
    />
  );
}

/** The server half of the phone's two maps: the series tab streams in by itself, the words are drawn in the browser. */
export function HomeMaps({
  stream,
  map,
  groups,
  isPremiumUser,
  initialTab,
  banners,
  footer,
  wordStops,
  freeView = null,
  startingLevel = null,
}: {
  stream: HomeEngagementStream;
  map: Promise<SeriesMapData>;
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  /** The grammar stops of the words map (permission wordStops); null while it is closed. */
  wordStops?: Promise<MapWordStops> | null;
  /** Admins only (permission wordsFreeStart): whether they look at the words as someone who has not paid. */
  freeView?: boolean | null;
  /** profiles.starting_level: where the level test begins (permission levelTest). */
  startingLevel?: number | null;
  initialTab: MapTab;
  banners?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <TwoMaps
      initialTab={initialTab}
      banners={banners}
      footer={footer}
      series={
        <Suspense fallback={<CardSkeleton feature="strip" className="h-[11rem]" />}>
          <SeriesSlot stream={stream} map={map} />
        </Suspense>
      }
      words={
        wordStops ? (
          <Suspense fallback={<div className={styles.band} aria-hidden="true" />}>
            <WordsSlot
              groups={groups}
              isPremiumUser={isPremiumUser}
              wordStops={wordStops}
              freeView={freeView}
              startingLevel={startingLevel}
            />
          </Suspense>
        ) : (
          <WordsMapSlot
            groups={groups}
            isPremiumUser={isPremiumUser}
            freeView={freeView}
            startingLevel={startingLevel}
          />
        )
      }
    />
  );
}
