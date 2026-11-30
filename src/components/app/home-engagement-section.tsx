import { Suspense } from "react";
import type { ReactNode } from "react";

import { DailySessionCard } from "@/components/app/daily-session-card";
import {
  CardSkeleton,
  HomeEngagement,
  HomeEngagementFrame,
} from "@/components/app/home-engagement";
import { EngagementStrip } from "@/components/app/engagement-strip";
import { PassagesCard } from "@/components/app/passages-card";
import { EpisodeCorner } from "@/components/home-cards/episode-corner";
import { EpisodeTopStrip } from "@/components/home-cards/episode-top-strip";
import { TasksBox } from "@/components/home-cards/tasks-box";
import type { HomeEngagementStream } from "@/lib/features/home-engagement";
import type { PassagesHomeData } from "@/lib/passages/home-card";

async function DailySessionSlot({ data }: { data: HomeEngagementStream["dailySession"] }) {
  return <DailySessionCard summary={await data} />;
}

async function PassagesSlot({
  data,
  className,
}: {
  data: Promise<PassagesHomeData | null>;
  className?: string;
}) {
  return <PassagesCard data={await data} className={className} />;
}

async function EngagementStripSlot({
  today,
  quests,
  streak,
  quiet,
  cards,
  lead,
  trail,
}: {
  today: string;
  quests: HomeEngagementStream["quests"];
  streak: HomeEngagementStream["streak"];
  quiet?: boolean;
  cards?: boolean;
  lead?: ReactNode;
  trail?: ReactNode;
}) {
  const [questsPayload, streakData] = await Promise.all([quests, streak]);
  if (cards) return <TasksBox today={today} quests={questsPayload} streak={streakData} />;
  return (
    <EngagementStrip
      today={today}
      quests={questsPayload}
      streak={streakData}
      quiet={quiet}
      lead={lead}
      trail={trail}
    />
  );
}

/**
 * Home's «مهام اليوم» corner (permission episodeCorner), streamed in by itself above the level panel.
 * A day without Today's tasks keeps the usual tasks box there instead, so the day is never missing.
 */
async function EpisodeCornerAwait({
  today,
  quests,
  streak,
}: {
  today: string;
  quests: HomeEngagementStream["quests"];
  streak: HomeEngagementStream["streak"];
}) {
  const [questsPayload, streakData] = await Promise.all([quests, streak]);
  if (questsPayload?.quests.some((quest) => quest.today)) {
    return <EpisodeCorner today={today} quests={questsPayload} streak={streakData} />;
  }
  return <TasksBox today={today} quests={questsPayload} streak={streakData} />;
}

/**
 * Home's series strip at the very top (permission seriesTopStrip), streamed in by itself. A day without
 * Today's tasks keeps the usual tasks box there instead, so the day is never missing.
 */
async function EpisodeTopStripAwait({
  today,
  quests,
  streak,
}: {
  today: string;
  quests: HomeEngagementStream["quests"];
  streak: HomeEngagementStream["streak"];
}) {
  const [questsPayload, streakData] = await Promise.all([quests, streak]);
  if (questsPayload?.quests.some((quest) => quest.today)) {
    return <EpisodeTopStrip today={today} quests={questsPayload} streak={streakData} />;
  }
  return <TasksBox today={today} quests={questsPayload} streak={streakData} />;
}

export function EpisodeTopStripSlot({ stream }: { stream: HomeEngagementStream }) {
  return (
    <Suspense fallback={<CardSkeleton feature="strip" className="h-[7.5rem]" />}>
      <EpisodeTopStripAwait today={stream.todayISO} quests={stream.quests} streak={stream.streak} />
    </Suspense>
  );
}

export function EpisodeCornerSlot({ stream }: { stream: HomeEngagementStream }) {
  return (
    <Suspense fallback={<CardSkeleton feature="strip" className="h-[17rem]" />}>
      <EpisodeCornerAwait today={stream.todayISO} quests={stream.quests} streak={stream.streak} />
    </Suspense>
  );
}

/**
 * Server half of Home's engagement cards (today's session, quests + streak).
 * Each card is its OWN <Suspense>
 * slot awaiting only its own data (started alongside the page's queries, see
 * startHomeEngagement), so a card appears the moment it is ready instead of
 * waiting for the slowest of them, and none of them can hold back the
 * greeting, stats or "up next" hero. Without a stream (first visit — no time
 * zone cookie yet) the browser loads them itself.
 */
export function HomeEngagementSection({
  stream,
  quiet,
  cards,
  lead,
  trail,
  className,
  calm,
  corner,
}: {
  stream: HomeEngagementStream | null;
  /** The classic Home permission: the strip stays folded and does not glow until the learner taps it. */
  quiet?: boolean;
  /** The Home cards permission: the daily-tasks box of the new look replaces the strip (see TasksBox). */
  cards?: boolean;
  /** The classic Home's merged strip (see EngagementStrip): only drawn with a stream, so the header it replaces is hidden only then. */
  lead?: ReactNode;
  trail?: ReactNode;
  className?: string;
  /** The calm look: the daily-tasks box is a slim capsule, so its placeholder is as tall. */
  calm?: boolean;
  /** The episode corner (permission episodeCorner) draws the day's tasks elsewhere, so the strip is left out here. */
  corner?: boolean;
}) {
  if (!stream) return <HomeEngagement cards={cards} className={className} />;
  if (corner) {
    return (
      <HomeEngagementFrame cards={cards} className={className}>
        <Suspense fallback={null}>
          <DailySessionSlot data={stream.dailySession} />
        </Suspense>
      </HomeEngagementFrame>
    );
  }
  return (
    <HomeEngagementFrame cards={cards} className={className}>
      <Suspense fallback={<CardSkeleton feature="dailySession" />}>
        <DailySessionSlot data={stream.dailySession} />
      </Suspense>
      <Suspense
        fallback={
          <CardSkeleton
            feature="strip"
            className={cards ? (calm ? "xl:h-14" : "xl:h-[4.4rem]") : undefined}
          />
        }
      >
        <EngagementStripSlot
          today={stream.todayISO}
          quests={stream.quests}
          streak={stream.streak}
          quiet={quiet}
          cards={cards}
          lead={lead}
          trail={trail}
        />
      </Suspense>
    </HomeEngagementFrame>
  );
}

/**
 * Home's Passages card, streamed in by itself under the "Up next" heading (see
 * startHomePassagesCard — it needs no time zone, so it is there on every visit).
 * `className` carries the card's margin, so a card that isn't drawn leaves no gap.
 */
export function HomePassages({
  data,
  className,
}: {
  data: Promise<PassagesHomeData | null>;
  className?: string;
}) {
  return (
    <Suspense fallback={<CardSkeleton feature="passages" className={className} />}>
      <PassagesSlot data={data} className={className} />
    </Suspense>
  );
}
