"use client";

import { Fragment, useCallback, useEffect, useRef, useState, startTransition } from "react";
import Link from "next/link";

import { useUpgradeSwap } from "@/components/billing/use-upgrade-swap";
import mapStyles from "@/components/home-maps/home-maps.module.css";
import { PathSheet } from "@/components/home-maps/words-path";
import path from "@/components/home-maps/words-path.module.css";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { NextLevel } from "@/components/road-jump/levels";
import { useRoadJumps } from "@/components/road-jump/use-road-jumps";
import { TopicPicture } from "@/components/words/map/map-parts";
import { stagePartTones } from "@/components/words/word-cover-scenes-stages";
import { knownInStage, type CorePart } from "@/lib/core-1000/model";
import {
  boxOfStage,
  firstOfBox,
  learnedOnRoad,
  stationCounts,
  wordsByTwin,
  type RoadPlace,
} from "@/lib/core-1000/one-road";
import { levelAfter, stageInLevel } from "@/lib/road-jump/place";
import { jumpStrings } from "@/lib/road-jump/strings";
import { roadLevelCode } from "@/lib/levels";
import { splitParts } from "@/lib/word-ladder/parts";
import type { MapWordStops } from "@/lib/word-stops/load";
import type { WordGroupSummary } from "@/types/word-lists";

import { AfterStages, nextTopic } from "./after-stages";
import styles from "./core.module.css";
import { FreeViewSwitch } from "./free-start";
import { ReviewCardSlot } from "./review-card";
import { RoadPart, type PartStop, type StageCup } from "./road-part";
import { PartListSheet, SetSheet } from "./road-sheets";
import { RoadTop } from "./road-top";
import { useRoad } from "./use-road";
import { useRoadTests } from "./use-road-tests";
import { useRoadStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";
import road from "./words-road.module.css";

/** The sheet a station opens: what of its topic is known, what comes later on the road, what is its own. */
function StationSheet({
  group,
  station,
  completed,
  locked,
  onClose,
}: {
  group: WordGroupSummary;
  station: { stage: number | null };
  completed: ReadonlySet<string>;
  locked: boolean;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const r = useRoadStrings();
  const ar = locale === "ar";
  const wordsRoad = useWordsRoad();
  const byTwin = wordsByTwin(wordsRoad);
  const counts = stationCounts(group.wordIds, completed, wordsRoad);
  const fresh = counts.total - counts.known;
  const groups = splitParts(Array.from({ length: fresh })).length;
  const prefix = `${group.id}-`;
  const name = (id: string) => (id.startsWith(prefix) ? id.slice(prefix.length) : id);
  const ordered = [
    ...group.wordIds.filter((id) => completed.has(id)),
    ...group.wordIds.filter((id) => !completed.has(id)),
  ];
  const twin = new Set(group.wordIds.filter((id) => !completed.has(id) && byTwin.has(id)));
  const share = (n: number) => `${(n / Math.max(1, counts.total)) * 100}%`;
  const swap = useUpgradeSwap(onClose);

  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);

  return (
    <div className={styles.root}>
      <div className={styles.veil} data-swap={swap} onClick={onClose} aria-hidden="true" />
      <div
        className={styles.sheet}
        data-swap={swap}
        role="dialog"
        aria-modal="true"
        dir={ar ? "rtl" : "ltr"}
      >
        <div className={styles.grab} />
        <div className={styles.sh}>
          <span className={path.sheetCover}>
            <TopicPicture
              topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
            />
          </span>
          <div>
            <h3>{r.stationTitle(ar ? group.titleAr || group.title : group.title)}</h3>
            <div className={styles.sub}>
              {station.stage
                ? r.stationSub(counts.total, station.stage)
                : r.stationSubOther(counts.total)}
            </div>
          </div>
        </div>
        <div className={styles.meter} aria-hidden="true">
          <i style={{ width: share(counts.known), background: "var(--c-ok)" }} />
          <i style={{ width: share(counts.later), background: "var(--c-blue)" }} />
          <i style={{ width: share(counts.own), background: "var(--c-own)" }} />
        </div>
        <div className={styles.leg}>
          <span style={{ "--c": "var(--c-ok)" } as React.CSSProperties}>
            {r.legendKnown(counts.known)}
          </span>
          {counts.later > 0 && (
            <span style={{ "--c": "var(--c-blue)" } as React.CSSProperties}>
              {r.legendLater(counts.later)}
            </span>
          )}
          <span style={{ "--c": "var(--c-own)" } as React.CSSProperties}>
            {r.legendOwn(counts.own)}
          </span>
        </div>
        <div className={styles.chips} dir="ltr">
          {ordered.map((id) => (
            <span key={id} data-k={completed.has(id) ? "known" : twin.has(id) ? "later" : "own"}>
              {name(id).replace(/-/g, " ")}
              {completed.has(id) ? " ✓" : ""}
            </span>
          ))}
        </div>
        <p className={styles.sub}>
          {fresh === 0 ? r.stationAllKnown : r.stationNote(fresh, counts.known, groups)}
        </p>
        <Link
          href={locked ? "/upgrade" : `/learn/word-lists/${group.id}?station=1`}
          prefetch={false}
          className={styles.btn}
          data-tone="p"
        >
          {locked ? r.stationLocked : fresh === 0 ? r.stationReview : r.stationGo(groups)}
        </Link>
        <button type="button" className={styles.btn} data-tone="q" onClick={onClose}>
          {r.close}
        </button>
      </div>
    </div>
  );
}

/** From 768px this map is on the page but not shown: the words page offers the test there. */
const onPhone = () => window.matchMedia("(max-width: 767px)").matches;

/**
 * The words tab of the phone's Home as one road (permission wordsOneRoad, with core1000), after
 * reports/words-map-mockup-2026-12-22: the stages of «الأساس» on one winding road in the look of the
 * older words path, each stage four parts of five sets of five words. It always opens on the learner's
 * own set. What came before stays whole above it: green where they studied, iris with two arrows where the
 * level test counted it. Every topic is a small picture at the end of the part it shares the most words
 * with; a word known in one place is ticked in the other. The level test is offered by itself on the first visit,
 * once. With permission wordsJumps there is no test: each level is a list of its own, picked on top, and the
 * learner jumps a stage, or the rest of their level, from the road.
 */
export function WordsRoad({
  groups,
  isPremiumUser,
  wordStops,
  freeView = null,
  startingLevel = null,
}: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  wordStops?: MapWordStops | null;
  /** profiles.starting_level: where the level test begins (permission levelTest). */
  startingLevel?: number | null;
  /** Admins only (permission wordsFreeStart): whether they look at the road as someone who has not paid. */
  freeView?: boolean | null;
}) {
  const { locale } = useLocale();
  const r = useRoadStrings();
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const { rollouts } = useFeatures();
  const wordsRoad = useWordsRoad();
  const own = useRoad({ groups, isPremiumUser, wordStops, startingLevel });
  const { progress, completed, studied, byId, mine, mineN, free, plan } = own;
  const { isLoaded, local } = progress;
  const tests = useRoadTests({ road: own, startingLevel, freeView, offerHere: onPhone });

  const [picked, setPicked] = useState<{ part: CorePart; place: RoadPlace } | null>(null);
  const [listed, setListed] = useState<CorePart | null>(null);
  const [stop, setStop] = useState<PartStop | null>(null);
  const [station, setStation] = useState<{ id: string; stage: number | null } | null>(null);

  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const lockedStage = (n: number) =>
    n <= wordsRoad.last && !wordsRoad.stages[n - 1]!.free && !isPremiumUser;
  const jumps = useRoadJumps({
    progress,
    mine,
    premium: isPremiumUser,
    canStudy: mine !== null && !lockedStage(mineN),
    root,
    finishedNow: tests.finished,
    quiet: tests.finishing,
  });
  const j = jumpStrings(locale);
  const toMineRef = useRef<() => void>(() => undefined);
  const registerToMine = useCallback((toMine: () => void) => {
    toMineRef.current = toMine;
  }, []);
  const toMine = useCallback(() => toMineRef.current(), []);

  // The road down to the learner's own stage is drawn first; the stages after it right behind it, out
  // of the way of the tap that opened the tab.
  const [whole, setWhole] = useState(false);
  useEffect(() => {
    if (isLoaded && !whole) startTransition(() => setWhole(true));
  }, [isLoaded, whole]);

  if (!isLoaded || !plan) return <div className={mapStyles.band} aria-hidden="true" />;

  const allParts = plan.flatMap((one) =>
    one.parts.map(({ part, places }) => ({ stage: part.stage, part: part.n, places })),
  );
  const minePlace = plan[mineN - 1]?.parts[mine!.part - 1]?.places[mine!.n - 1] ?? null;
  const topicTitle = (id: string) => {
    const group = byId.get(id);
    return group ? (ar ? group.titleAr || group.title : group.title) : null;
  };

  const goOn = mine ? null : nextTopic(own.after.topics, completed);
  /** How a stage was passed, for the cup at its end. */
  const cupOf = (n: number): StageCup => {
    const stage = wordsRoad.stages[n - 1]!;
    const behind = knownInStage(stage, progress.known) === stage.words.length;
    const state = !behind
      ? "open"
      : knownInStage(stage, studied) === stage.words.length
        ? "done"
        : "skip";
    return {
      state,
      title: j.cup(stageInLevel(n, wordsRoad)),
      note: state === "open" ? j.cupWords : state === "done" ? j.cupDone : j.cupSkipped,
    };
  };
  /** Where the learner may jump to: the next stage of their level, or the first one of the next level. */
  const jumpTo = (n: number) => {
    if (!jumps.open || jumps.finished) return undefined;
    if (jumps.view === jumps.own && n === jumps.nextStage)
      return { label: j.jumpHere, onJump: jumps.jumpStage };
    if (jumps.view === jumps.own + 1 && n === firstOfBox(jumps.view, wordsRoad) && jumps.jumpLevel)
      return { label: j.jumpToLevelAsk(roadLevelCode(jumps.view)), onJump: jumps.jumpLevel };
    return undefined;
  };
  const nextLevel = jumps.open ? levelAfter(jumps.view, wordsRoad) : null;

  return (
    <div className={styles.root} ref={setRoot}>
      <RoadTop
        root={root}
        mine={mine}
        learned={learnedOnRoad(progress.completed, studied, groups, wordsRoad)}
        setsDone={allParts.reduce(
          (n, one) => n + one.places.filter((place) => place.state === "done").length,
          0,
        )}
        parts={allParts}
        passed={local.passed}
        jumps={jumps}
        after={goOn ? (ar ? goOn.titleAr || goOn.title : goOn.title) : null}
        more={(close) => (
          <>
            <button
              type="button"
              data-line=""
              onClick={() => {
                close();
                tests.testAgain();
              }}
            >
              {r.placeAgain}
            </button>
            {freeView !== null && <FreeViewSwitch on={freeView} to="words" />}
          </>
        )}
        onStart={() => {
          if (mine && minePlace)
            setPicked({
              part: wordsRoad.stages[mine.stage - 1]!.parts[mine.part - 1]!,
              place: minePlace,
            });
          else if (goOn) setStation({ id: goOn.id, stage: null });
        }}
        registerToMine={registerToMine}
      />

      {plan
        .filter((one) => !jumps.open || boxOfStage(one.stage.n, wordsRoad) === jumps.view)
        .filter((one) => whole || one.stage.n <= Math.max(mineN, 1))
        .map(({ stage, parts }) => (
          <Fragment key={stage.n}>
            <div className={road.stage} data-wr-stage={stage.n} dir={dir}>
              <i />
              <b>{r.stage(stage.n)}</b>
              <span>{ar ? stage.titleAr : stage.title}</span>
              <i />
            </div>
            {jumps.open ? null : stage.n <= local.passed &&
              knownInStage(stage, studied) < stage.words.length ? (
              <div className={road.ask} dir={dir}>
                {r.stageSkipped}
                <button type="button" onClick={() => tests.check(stage.n)}>
                  {r.rowCheck}
                </button>
              </div>
            ) : stage.n === mineN && !lockedStage(stage.n) ? (
              <div className={road.ask} dir={dir}>
                {r.rowMine}
                <button type="button" onClick={() => tests.jump(stage.n)}>
                  {r.jump}
                </button>
              </div>
            ) : null}
            {parts.map(({ part, places, stops: partStops, topics }) => (
              <Fragment key={part.n}>
                {rollouts.wordsReview && mine?.stage === stage.n && mine.part === part.n && (
                  <div data-wr-lead="">
                    <ReviewCardSlot topicTitle={topicTitle} />
                  </div>
                )}
                <RoadPart
                  part={part}
                  places={places}
                  stops={partStops}
                  topics={topics}
                  jump={part.n === 1 ? jumpTo(stage.n) : undefined}
                  cup={jumps.open ? (part.n === parts.length ? cupOf(stage.n) : null) : undefined}
                  onSet={(place) => setPicked({ part, place })}
                  onList={() => setListed(part)}
                  onStop={setStop}
                  onTopic={(topic) => setStation({ id: topic.group.id, stage: stage.n })}
                />
              </Fragment>
            ))}
          </Fragment>
        ))}

      {nextLevel && (
        <NextLevel
          level={nextLevel}
          tone={stagePartTones(firstOfBox(nextLevel, wordsRoad), 1, wordsRoad.order).main}
          onJump={jumps.view === jumps.own ? jumps.jumpLevel : undefined}
        />
      )}
      {jumps.open && nextLevel === null && (
        <AfterStages
          topics={own.after.topics}
          words={own.after.words}
          completed={completed}
          isPremiumUser={isPremiumUser}
          reached={jumps.finished}
          onJump={jumps.jumpEnd}
          onTopic={(group) => setStation({ id: group.id, stage: null })}
        />
      )}

      {jumps.open ? (
        freeView !== null && <FreeViewSwitch on={freeView} to="words" />
      ) : (
        <button type="button" className={styles.again} onClick={tests.testAgain}>
          {r.placeAgain}
        </button>
      )}

      {picked && (
        <SetSheet
          part={picked.part}
          place={picked.place}
          studied={studied}
          free={free}
          onMine={toMine}
          onClose={() => setPicked(null)}
        />
      )}

      {listed && (
        <PartListSheet
          part={listed}
          studied={studied}
          locked={lockedStage(listed.stage)}
          onClose={() => setListed(null)}
        />
      )}

      {stop && byId.get(stop.topicId) && (
        <PathSheet
          target={{
            kind: "stop",
            group: byId.get(stop.topicId)!,
            n: stop.n,
            after: stop.after,
            title: stop.title,
            state: stop.state,
          }}
          mine={mine ? { groupId: stop.topicId, part: mine.n } : null}
          onMine={toMine}
          onClose={() => setStop(null)}
        />
      )}

      {station && byId.get(station.id) && (
        <StationSheet
          group={byId.get(station.id)!}
          station={station}
          completed={completed}
          locked={!byId.get(station.id)!.isFree && !isPremiumUser}
          onClose={() => setStation(null)}
        />
      )}

      {tests.dialogs}
      {jumps.dialogs}
    </div>
  );
}
