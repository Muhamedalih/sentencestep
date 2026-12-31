"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { UpgradeModal, startUpgradeModalLoad } from "@/components/billing/upgrade-modal";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";
import { taskName } from "@/components/home-cards/episode-corner";
import { EpisodeSheet, type SheetTask } from "@/components/home-maps/episode-sheet";
import mapStyles from "@/components/home-maps/home-maps.module.css";
import { StopsEditor } from "@/components/home-maps/stops-editor";
import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { taskCopy } from "@/components/today/task-copy";
import type { DailyQuestsPayload } from "@/lib/features/quests";
import { readFirstWordsDay } from "@/lib/first-visit/saved";
import type { SeriesMapData } from "@/lib/home-maps/load";
import {
  MAP_LEVELS,
  episodeStates,
  levelSeries,
  type MapLevel,
  type MapSeries,
} from "@/lib/home-maps/model";
import { stopsEditorStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";
import { headStart, saysWhatIsLeft } from "@/lib/phone-visual/head-start";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { EPISODE_LOCK_SOURCE } from "@/lib/premium-strip/source";
import type { WeekGoal } from "@/lib/progress-page/week";
import { holdUntilTasksDone } from "@/lib/today/episode";
import { episodeCornerStrings } from "@/lib/today/episode-strings";
import { requiredQuests } from "@/lib/today/quests";
import type { WordGroupSummary } from "@/types/word-lists";

import { LevelTiles } from "../levels";
import { Poster } from "../poster";
import { Bars, pv } from "../ui";
import styles from "./home.module.css";
import wideStyles from "./home-wide.module.css";
import { SeasonRoad } from "./season";
import { TodayStage } from "./stage";
import { WeekStrip } from "./week-strip";
import { PhoneWordsBox } from "./words-box";

const finishedCount = (series: MapSeries) => series.episodes.filter((one) => one.done).length;

/**
 * The phone's Home (permission phoneVisual): today's stage, the words to review answered right there,
 * then the learner's level with the season as a road. The day's tasks, the sheet of an episode, the
 * plans and the Admin's stops editor are the ones of the two maps (SeriesMap): only the look is new.
 * `wide` is the top of the laptop's Home (permission laptopVisual): the stage and the words box, each
 * across the page. The season has its page there, so the road is left out.
 */
export function PhoneHome({
  quests,
  data,
  groups,
  isPremiumUser,
  story,
  dayKey,
  activeDays,
  week,
  toWords,
  wide = false,
}: {
  /** The day's tasks, or null on a day without Today's tasks (the page then shows the usual tasks box above). */
  quests: DailyQuestsPayload | null;
  data: SeriesMapData;
  groups: readonly WordGroupSummary[];
  /** What the words road opens for this learner. */
  isPremiumUser: boolean;
  /** The story to write once the day is done. */
  story: { id: string; title: string } | null;
  dayKey: string;
  /** The days of the last week they practised, for the step the stairs stand on (permission headStart). */
  activeDays: readonly string[];
  /** The week and its goal (permission progressPage), or null: no strip. */
  week: WeekGoal | null;
  /** The address asked for the words map: a phone goes on to the words' own tab. */
  toWords: boolean;
  wide?: boolean;
}) {
  const { t, locale } = useLocale();
  const { rollouts } = useFeatures();
  const all = phoneVisualStrings(locale);
  const s = all.stage;
  const corner = episodeCornerStrings(locale);
  const [level, setLevel] = useState<MapLevel>(data.own);
  const [unfolded, setUnfolded] = useState<ReadonlySet<string>>(new Set());
  const [editing, setEditing] = useState<MapSeries | null>(null);
  const [wordsReady, setWordsReady] = useState(false);
  const [sheet, setSheet] = useState<{ seriesId: string; number: number } | "day" | null>(null);
  const [plans, setPlans] = useState<{
    request: UpgradeModalRequest;
    data: ReturnType<typeof startUpgradeModalLoad>;
  } | null>(null);
  const openPlans = (passage: string | null, href: string) => {
    setSheet(null);
    // As in SeriesMap: paying leads back to this episode, and where that pop-up is closed the press
    // goes to the plans page instead (`href`).
    const request: UpgradeModalRequest = {
      search: `?src=${EPISODE_LOCK_SOURCE}`,
      next: passage,
      title: null,
      fallbackHref: href,
      variant: "subscribeReminder",
    };
    setPlans({ request, data: startUpgradeModalLoad(request) });
  };
  // Kept the same between renders, so the pop-up does not start its wait for the figures again.
  const closePlans = useCallback(() => setPlans(null), []);
  const router = useRouter();
  useEffect(() => {
    if (toWords && window.matchMedia("(max-width: 767.98px)").matches) router.replace(DESK_HREF);
  }, [toWords, router]);
  const wordsAreReady = useCallback(() => setWordsReady(true), []);
  // Kept in the browser, so it is only known here; everything else about the step came with the page.
  const [firstWordsOn, setFirstWordsOn] = useState<string | null>(null);
  useLayoutEffect(() => setFirstWordsOn(readFirstWordsDay(window.localStorage)), []);

  const required = requiredQuests(quests?.quests ?? []);
  const tasksDone = required.filter((quest) => quest.completed).length;
  const finished = required.length > 0 && tasksDone === required.length;
  const current = required.find((quest) => !quest.completed) ?? null;
  const day = quests?.episode
    ? holdUntilTasksDone(quests.episode, tasksDone < required.length)
    : null;
  const tasks: SheetTask[] = required.map((quest) => ({
    key: String(quest.slot),
    name: taskName(quest, day, corner, (one) =>
      one.today
        ? taskCopy(t.today, one.today, { locale, tidy: rollouts.todayTidy }).title
        : one.type,
    ),
    href: quest.today?.href ?? null,
    minutes: quest.today?.minutes ?? null,
    state: quest.completed ? "done" : quest === current ? "now" : "idle",
  }));
  const left = required.reduce(
    (sum, quest) => sum + (quest.completed ? 0 : (quest.today?.minutes ?? 0)),
    0,
  );

  // The stage always shows the day itself; the level tiles change only the road under it.
  const daySeries = day ? (data.series.find((one) => one.id === day.seriesId) ?? null) : null;
  const dayEpisode = daySeries?.episodes.find((one) => one.number === day?.number) ?? null;
  const afterDay = daySeries?.episodes.find((one) => one.number === (day?.number ?? 0) + 1) ?? null;
  const untouched = data.series.every((one) => finishedCount(one) === 0) && tasksDone === 0;
  const goesOn = Boolean(day?.finished && day.goOnNow && day.nextPassageId && !afterDay?.done);
  const start = rollouts.headStart
    ? headStart({
        todayISO: dayKey,
        activeDays,
        firstWordsOn,
        finishedBefore: data.series.some((one) =>
          one.episodes.some(
            (episode) =>
              episode.done && !(one.id === day?.seriesId && episode.number === day.number),
          ),
        ),
      })
    : null;
  const nearEnd = rollouts.headStart && saysWhatIsLeft(tasksDone, required.length);
  const usualEye = finished
    ? s.finished
    : [
        untouched && day?.number === 1 ? s.first : s.today,
        day ? s.episode(day.number, day.total) : "",
        left > 0 ? all.minutes(left) : "",
      ]
        .filter(Boolean)
        .join(" · ");
  const eye = nearEnd
    ? [s.left(required.length - tasksDone), left > 0 ? all.minutes(left) : ""]
        .filter(Boolean)
        .join(" · ")
    : usualEye;
  const meta = [
    ...(nearEnd && day ? [{ text: s.episode(day.number, day.total) }] : []),
    ...(dayEpisode ? [{ text: dayEpisode.titleEn ?? dayEpisode.title, ltr: true }] : []),
    ...(finished && day
      ? [{ text: !day.nextPassageId ? s.over : goesOn ? s.openNow : s.tomorrow }]
      : []),
  ];
  const currentTask = tasks.find((task) => task.state === "now") ?? null;
  const button = currentTask
    ? {
        label: tasksDone > 0 ? s.goOn(currentTask.name) : s.start(currentTask.name),
        ...(currentTask.href ? { href: currentTask.href } : { onClick: () => setSheet("day") }),
      }
    : goesOn && day
      ? {
          label: s.nextEpisode(day.number + 1),
          href: `/learn/passages/${day.nextPassageId}?open=now`,
        }
      : story
        ? { label: s.story, ltrName: story.title, href: `/learn/stories/${story.id}` }
        : { label: s.details, onClick: () => setSheet("day") };

  const own = level === data.own;
  const roadDay = own ? day : null;
  const { active, rest } = levelSeries(data.series, level, roadDay?.seriesId ?? null);
  const statesOf = (series: MapSeries) =>
    episodeStates(
      series,
      roadDay && roadDay.seriesId === series.id ? roadDay : null,
      data.opensAll,
    );
  const pickEpisode = (series: MapSeries) => (number: number) =>
    setSheet(
      day && day.seriesId === series.id && day.number === number
        ? "day"
        : { seriesId: series.id, number },
    );
  const tiles = MAP_LEVELS.map((one) => {
    const episodes = data.series
      .filter((series) => series.level === one)
      .flatMap((series) => series.episodes);
    return {
      key: String(one),
      name: all.levels[one],
      code: cefrLevelCode(one),
      done: episodes.filter((episode) => episode.done).length,
      total: episodes.length,
    };
  });
  const arrange = (series: MapSeries) =>
    data.canArrange && (
      <button type="button" className={styles.arrange} onClick={() => setEditing(series)}>
        <span dir="auto">{stopsEditorStrings(locale).open}</span>
      </button>
    );

  const sheetSeries =
    sheet === "day"
      ? daySeries
      : sheet
        ? (data.series.find((series) => series.id === sheet.seriesId) ?? null)
        : null;
  const sheetNumber = sheet === "day" ? (day?.number ?? 0) : (sheet?.number ?? 0);
  // The next series stands under this one with its road open; the others open when their card is tapped.
  const following = rest.find((series) => finishedCount(series) < series.episodes.length) ?? null;

  return (
    <div className={wide ? wideStyles.home : styles.home}>
      {quests && tasks.length > 0 && (
        <TodayStage
          dayKey={dayKey}
          scene={day ? `${day.seriesId}-${day.number}` : null}
          title={day ? (daySeries?.title ?? corner.title) : corner.title}
          eye={eye}
          meta={meta}
          tasks={tasks.map((task) => ({ ...task, done: task.state === "done" }))}
          button={button}
          headStart={start && s.headStart[start]}
          nearEnd={nearEnd}
          quiet={finished && wordsReady}
          wide={wide}
          onDetails={() => setSheet("day")}
        />
      )}
      {week && <WeekStrip week={week} wide={wide} />}
      <PhoneWordsBox
        groups={groups}
        isPremiumUser={isPremiumUser}
        lead={finished || !quests}
        wide={wide}
        onReady={wordsAreReady}
      />

      {!wide && data.series.length > 0 && (
        <section className={styles.sec}>
          <LevelTiles
            items={tiles}
            current={String(level)}
            label={all.levels.label}
            onPick={(key) => setLevel(Number(key) as MapLevel)}
          />
          {active && (
            <>
              <h2 className={pv.ar}>
                {s.road} {active.title}
              </h2>
              <p className={`${styles.sub} ${pv.ar}`}>
                {finishedCount(active) === 0 && !roadDay?.finished
                  ? s.roadSub
                  : s.episodesDone(
                      statesOf(active).filter((state) => state === "done").length,
                      active.episodes.length,
                    )}
              </p>
              {arrange(active)}
              <SeasonRoad
                series={active}
                states={statesOf(active)}
                stops={data.stops[active.id] ?? []}
                goOnNow={Boolean(roadDay?.goOnNow && roadDay.seriesId === active.id)}
                onPick={pickEpisode(active)}
              />
            </>
          )}
          {rest.map((series) => {
            const states = statesOf(series);
            const done = finishedCount(series);
            const isNext = series === following;
            const open = isNext !== unfolded.has(series.id);
            return (
              <div key={series.id}>
                <button
                  type="button"
                  className={styles.chapter}
                  data-gap={isNext ? "" : undefined}
                  aria-expanded={open}
                  onClick={() =>
                    setUnfolded((was) => {
                      const next = new Set(was);
                      if (!next.delete(series.id)) next.add(series.id);
                      return next;
                    })
                  }
                >
                  <span className={styles.poster}>
                    <Poster seriesId={series.id} />
                  </span>
                  <span>
                    <small className={pv.ar}>
                      {isNext ? s.next : s.episodesDone(done, series.episodes.length)} ·{" "}
                      <bdi dir="ltr">{series.cefr}</bdi>
                    </small>
                    <b dir="auto">{series.title}</b>
                    <span data-bars="">
                      <Bars done={done} total={states.length} now={false} />
                    </span>
                  </span>
                </button>
                {open && (
                  <>
                    {arrange(series)}
                    <SeasonRoad
                      series={series}
                      states={states}
                      stops={data.stops[series.id] ?? []}
                      onPick={pickEpisode(series)}
                    />
                  </>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* The sheets keep the two maps' own look and colours. */}
      <div className={mapStyles.page} style={{ display: "contents" }}>
        {editing && <StopsEditor series={editing} onClose={() => setEditing(null)} />}
        {sheet && (
          <EpisodeSheet
            series={sheetSeries}
            number={sheetNumber}
            state={
              sheetSeries
                ? (episodeStates(
                    sheetSeries,
                    day && day.seriesId === sheetSeries.id ? day : null,
                    data.opensAll,
                  )[sheetSeries.episodes.findIndex((one) => one.number === sheetNumber)] ?? "later")
                : "today"
            }
            dayTasks={sheet === "day" ? tasks : null}
            day={sheet === "day" ? day : null}
            subscriberNext={Boolean(day?.goOnNow && sheetSeries && day.seriesId === sheetSeries.id)}
            onPlans={openPlans}
            onClose={() => setSheet(null)}
          />
        )}
      </div>
      {plans && (
        <UpgradeModal request={plans.request} dataPromise={plans.data} onClose={closePlans} />
      )}
    </div>
  );
}
