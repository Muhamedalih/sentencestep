"use client";

import { jumpOffer as oneRoadEasy, markJumpOffered } from "@/lib/core-1000/easy-rounds";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
} from "react";
import Link from "next/link";

import mapStyles from "@/components/home-maps/home-maps.module.css";
import type { StopState } from "@/components/home-maps/path-items";
import { PathSheet } from "@/components/home-maps/words-path";
import path from "@/components/home-maps/words-path.module.css";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LevelTestHost, useLevelTestOpen } from "@/components/level-test/level-test-host";
import { TopicPicture } from "@/components/words/map/map-parts";
import {
  CORE,
  CORE_WORDS,
  coverageOf,
  currentStage,
  knownCoreWords,
  knownInStage,
  type CorePart,
} from "@/lib/core-1000/model";
import {
  BOX_STAGES,
  boxOfStage,
  layoutRoad,
  learnedOnRoad,
  partPlaces,
  placeNow,
  roadStops,
  stationCounts,
  withCoreTwins,
  type RoadPlace,
} from "@/lib/core-1000/one-road";
import { roadStrings } from "@/lib/core-1000/road-strings";
import { coreStrings } from "@/lib/core-1000/strings";
import { splitParts } from "@/lib/word-ladder/parts";
import type { MapWordStops } from "@/lib/word-stops/load";
import { readLocalStops, stopKey, type LocalStops } from "@/lib/word-stops/local";
import type { WordGroupSummary } from "@/types/word-lists";

import { CoreFinish } from "./core-finish";
import { CorePlacement } from "./core-placement";
import styles from "./core.module.css";
import { FreeViewSwitch, useFreeStart } from "./free-start";
import { ReviewCardSlot } from "./review-card";
import { RoadPart, type PartStop, type PartTopic } from "./road-part";
import { PartListSheet, SetSheet } from "./road-sheets";
import { RoadTop } from "./road-top";
import { useCoreProgress } from "./use-core-progress";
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
  const r = roadStrings(locale);
  const ar = locale === "ar";
  const counts = stationCounts(group.wordIds, completed);
  const fresh = counts.total - counts.known;
  const groups = splitParts(Array.from({ length: fresh })).length;
  const prefix = `${group.id}-`;
  const name = (id: string) => (id.startsWith(prefix) ? id.slice(prefix.length) : id);
  const ordered = [
    ...group.wordIds.filter((id) => completed.has(id)),
    ...group.wordIds.filter((id) => !completed.has(id)),
  ];
  const twin = new Set(group.wordIds.filter((id) => !completed.has(id) && CORE_TWIN_IDS.has(id)));
  const share = (n: number) => `${(n / Math.max(1, counts.total)) * 100}%`;

  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);

  return (
    <div className={styles.root}>
      <div className={styles.veil} onClick={onClose} aria-hidden="true" />
      <div className={styles.sheet} role="dialog" aria-modal="true" dir={ar ? "rtl" : "ltr"}>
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

const CORE_TWIN_IDS: ReadonlySet<string> = new Set(CORE_WORDS.flatMap((word) => word.twins));

/**
 * The words tab of the phone's Home as one road (permission wordsOneRoad, with core1000), after
 * reports/words-map-mockup-2026-12-22: the ten stages of «الأساس» on one winding road in the look of the
 * older words path, each stage four parts of five sets of five words. It always opens on the learner's
 * own set. What came before stays whole above it: green where they studied, iris with two arrows where the
 * level test counted it. Every topic is a small picture at the end of the part it shares the most words
 * with; a word known in one place is ticked in the other. The level test is offered by itself on the first visit,
 * once.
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
  const s = coreStrings(locale);
  const r = roadStrings(locale);
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const { rollouts } = useFeatures();
  const userId = useAuthUserId();
  const progress = useCoreProgress({ fromSession: true });
  const { isLoaded, known, local, setLocal } = progress;
  // Both ways: a core word known ticks its topic twins, and a topic word ticks the core word.
  const completed = useMemo(
    () => new Set(withCoreTwins([...progress.completed], local.passed)),
    [progress.completed, local.passed],
  );
  const testOpen = useLevelTestOpen();
  // What was really learned, with nothing counted by a test.
  const studied = useMemo(() => knownCoreWords(progress.completed, 0), [progress.completed]);
  const studiedTopics = useMemo(
    () => new Set(withCoreTwins([...progress.completed], 0)),
    [progress.completed],
  );

  const layout = useMemo(() => layoutRoad(groups), [groups]);
  const byId = useMemo(() => new Map(groups.map((group) => [group.id, group])), [groups]);
  const mine = useMemo(() => placeNow(known), [known]);
  const mineN = mine?.stage ?? CORE.length + 1;
  const { free, start: startFree } = useFreeStart({
    isPremiumUser,
    isLoaded,
    stageN: mineN,
    passed: local.passed,
    known,
    completed: progress.completed,
  });

  const [stops, setStops] = useState<LocalStops>({ done: [], skipped: [] });
  useEffect(() => setStops(readLocalStops()), []);
  const metRules = useMemo(() => new Set(wordStops?.met ?? []), [wordStops]);

  const [picked, setPicked] = useState<{ part: CorePart; place: RoadPlace } | null>(null);
  const [listed, setListed] = useState<CorePart | null>(null);
  const [stop, setStop] = useState<PartStop | null>(null);
  const [station, setStation] = useState<{ id: string; stage: number | null } | null>(null);
  const [asking, setAsking] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [testing, setTesting] = useState(false);
  // A counted stage's quick check (option C): it stays counted, or comes back onto the road.
  const [checking, setChecking] = useState<number | null>(null);
  // The learner's own stage can be jumped (Step 2, «stay in level»): 9 of 10 counts it for them.
  const [jumping, setJumping] = useState<number | null>(null);
  // Two easy rounds in a row in a stage: its jump test is offered once, as a sheet.
  const [easyOffer, setEasyOffer] = useState<number | null>(null);
  const [finish, setFinish] = useState<{ stage: number; before: number; after: number } | null>(
    null,
  );

  const [root, setRoot] = useState<HTMLDivElement | null>(null);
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

  // Once the progress is known: a stage finished and not celebrated yet opens its finish; a learner
  // with no level check result (on the account, or in this browser for a guest) is offered the check,
  // once, whatever they did before (they can skip it, which keeps stage 0 as their result).
  const checked = useRef(false);
  useEffect(() => {
    if (!isLoaded || checked.current) return;
    checked.current = true;
    const fresh = CORE.filter(
      (one) =>
        knownInStage(one, known) === one.words.length &&
        one.n > local.passed &&
        !local.celebrated.includes(one.n) &&
        one.words.some((word) => progress.completed.has(word.id)),
    );
    const last = fresh.at(-1);
    if (last) {
      const without = new Set(known);
      for (const word of last.words) without.delete(word.id);
      setFinish({ stage: last.n, before: coverageOf(without), after: coverageOf(known) });
      setLocal({ celebrated: [...local.celebrated, ...fresh.map((one) => one.n)] });
      return;
    }
    if (testOpen) {
      // From 768px this map is on the page but not shown: the words page offers the test there.
      const shown = window.matchMedia("(max-width: 767px)").matches;
      if (shown && !local.offeredTest && currentStage(known)) {
        setTesting(true);
        return;
      }
      if (oneRoadEasy(userId)) setEasyOffer(oneRoadEasy(userId));
    } else if (!local.offeredRoad) setAsking(true);
    else if (oneRoadEasy(userId)) setEasyOffer(oneRoadEasy(userId));
  }, [isLoaded, known, progress.completed, local, setLocal, userId, testOpen]);

  if (!isLoaded) return <div className={mapStyles.band} aria-hidden="true" />;

  const lockedStage = (n: number) => !CORE[n - 1]!.free && !isPremiumUser;
  const plan = CORE.map((stage) => {
    const locked = lockedStage(stage.n);
    const stations = layout.byStage.get(stage.n) ?? [];
    const box = boxOfStage(stage.n);
    // The topics that share no word with «الأساس» end their level's last stage.
    const extras = BOX_STAGES[box].at(-1) === stage.n ? (layout.extras.get(box) ?? []) : [];
    const ruleStops = wordStops
      ? roadStops(stations, (id) => wordStops.byTopic[id]?.length ?? 0)
      : [];
    return {
      stage,
      parts: stage.parts.map((part) => {
        const places = partPlaces(
          part,
          mine,
          known,
          studied,
          locked,
          locked && free?.stage === stage.n,
        );
        const partStops: PartStop[] = ruleStops
          .filter((one) => one.part === part.n)
          .map((one) => {
            const key = stopKey(one.topicId, one.n);
            const rule = wordStops!.byTopic[one.topicId]![one.n - 1]!;
            const met = metRules.has(rule.ruleId) || stops.done.includes(key);
            const reached = places.slice(0, one.after).every((place) => place.fresh.length === 0);
            const state: StopState = met
              ? "done"
              : !reached || locked
                ? "off"
                : stops.skipped.includes(key)
                  ? "skipped"
                  : "ready";
            return { ...one, title: rule.title, state };
          });
        const ids = [
          ...stations
            .filter((one) => Math.ceil(one.afterSet / 5) === part.n)
            .map((one) => one.topicId),
          ...(part.n === stage.parts.length ? extras : []),
        ];
        const topics: PartTopic[] = ids.flatMap((id) => {
          const group = byId.get(id);
          if (!group) return [];
          const { known: knows, total } = stationCounts(group.wordIds, completed);
          const learned = stationCounts(group.wordIds, studiedTopics).known;
          return [
            {
              group,
              title: ar ? group.titleAr || group.title : group.title,
              state: knows < total ? "open" : learned < total ? "skipped" : "done",
            },
          ];
        });
        return { part, places, stops: partStops, topics };
      }),
    };
  });
  const allParts = plan.flatMap((one) =>
    one.parts.map(({ part, places }) => ({ stage: part.stage, part: part.n, places })),
  );
  const minePlace = plan[mineN - 1]?.parts[mine!.part - 1]?.places[mine!.n - 1] ?? null;
  const topicTitle = (id: string) => {
    const group = byId.get(id);
    return group ? (ar ? group.titleAr || group.title : group.title) : null;
  };

  const keepResult = (passed: number) => {
    const celebrated = CORE.filter((one) => one.n <= passed).map((one) => one.n);
    setLocal({
      passed,
      offered: true,
      offeredRoad: true,
      celebrated: [...new Set([...local.celebrated, ...celebrated])],
    });
  };
  const testAgain = () => (testOpen ? setTesting(true) : setPlacing(true));

  return (
    <div className={styles.root} ref={setRoot}>
      <RoadTop
        root={root}
        mine={mine}
        learned={learnedOnRoad(progress.completed, studied, groups)}
        setsDone={allParts.reduce(
          (n, one) => n + one.places.filter((place) => place.state === "done").length,
          0,
        )}
        parts={allParts}
        more={(close) => (
          <>
            <button
              type="button"
              data-line=""
              onClick={() => {
                close();
                testAgain();
              }}
            >
              {r.placeAgain}
            </button>
            {freeView !== null && <FreeViewSwitch on={freeView} to="words" />}
          </>
        )}
        onStart={() =>
          mine &&
          minePlace &&
          setPicked({ part: CORE[mine.stage - 1]!.parts[mine.part - 1]!, place: minePlace })
        }
        registerToMine={registerToMine}
      />

      {plan
        .filter((one) => whole || one.stage.n <= Math.max(mineN, 1))
        .map(({ stage, parts }) => (
          <Fragment key={stage.n}>
            <div className={road.stage} data-wr-stage={stage.n} dir={dir}>
              <i />
              <b>{r.stage(stage.n)}</b>
              <span>{ar ? stage.titleAr : stage.title}</span>
              <i />
            </div>
            {stage.n <= local.passed && knownInStage(stage, studied) < stage.words.length ? (
              <div className={road.ask} dir={dir}>
                {r.stageSkipped}
                <button type="button" onClick={() => setChecking(stage.n)}>
                  {r.rowCheck}
                </button>
              </div>
            ) : stage.n === mineN && !lockedStage(stage.n) ? (
              <div className={road.ask} dir={dir}>
                {r.rowMine}
                <button type="button" onClick={() => setJumping(stage.n)}>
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
                  onSet={(place) => setPicked({ part, place })}
                  onList={() => setListed(part)}
                  onStop={setStop}
                  onTopic={(topic) => setStation({ id: topic.group.id, stage: stage.n })}
                />
              </Fragment>
            ))}
          </Fragment>
        ))}

      <button type="button" className={styles.again} onClick={testAgain}>
        {r.placeAgain}
      </button>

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

      {testing && (
        <LevelTestHost
          startingLevel={startingLevel}
          progress={progress}
          // The road moves to the learner's new place by itself (use-road-view.ts).
          onClose={() => setTesting(false)}
        />
      )}

      {asking && !placing && (
        <div className={styles.root}>
          <div className={styles.veil} onClick={() => setAsking(false)} aria-hidden="true" />
          <div className={styles.sheet} role="dialog" aria-modal="true" dir={dir}>
            <div className={styles.grab} />
            <div className={styles.ask}>
              <h3>{s.placeAsk}</h3>
              <p>{s.placeAskNote}</p>
            </div>
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              onClick={() => {
                setLocal({ offered: true, offeredRoad: true });
                setAsking(false);
                setPlacing(true);
              }}
            >
              {s.placeYes}
            </button>
            <button
              type="button"
              className={styles.btn}
              data-tone="q"
              onClick={() => {
                // Skipping keeps what the learner has (stage 0 for a new one) as their result, on the account too.
                setLocal({ offered: true, offeredRoad: true, passed: local.passed });
                setAsking(false);
              }}
            >
              {local.passed > 0 ? s.later : s.placeNo}
            </button>
          </div>
        </div>
      )}

      {placing && (
        <CorePlacement
          // An admin's view follows the latest check, so the check always offers the station there.
          free={free && freeView ? { stage: null, done: false } : free}
          onFreeStart={(passed) => {
            keepResult(passed);
            // The check stays on screen until the station opens; without one, the road comes back.
            void startFree(passed).finally(() => setPlacing(false));
          }}
          onClose={() => setPlacing(false)}
          onDone={(passed) => {
            keepResult(passed);
            setPlacing(false);
          }}
        />
      )}

      {checking !== null && (
        <CorePlacement
          stageCheck={checking}
          onDone={() => undefined}
          onClose={() => setChecking(null)}
          onChecked={(kept) => {
            // A stage not known after all: it and the stages after it come back onto the road.
            if (!kept) setLocal({ passed: checking - 1 });
            setChecking(null);
          }}
        />
      )}

      {easyOffer !== null && easyOffer > local.passed && (
        <div className={styles.root}>
          <div className={styles.veil} aria-hidden="true" />
          <div className={styles.sheet} role="dialog" aria-modal="true" dir={dir}>
            <div className={styles.grab} />
            <div className={styles.ask}>
              <h3>{r.easyTitle}</h3>
              <p>{r.easyNote(easyOffer)}</p>
            </div>
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              onClick={() => {
                markJumpOffered(userId, easyOffer);
                setJumping(easyOffer);
                setEasyOffer(null);
              }}
            >
              {r.easyGo}
            </button>
            <button
              type="button"
              className={styles.btn}
              data-tone="q"
              onClick={() => {
                markJumpOffered(userId, easyOffer);
                setEasyOffer(null);
              }}
            >
              {r.easyStay}
            </button>
          </div>
        </div>
      )}

      {jumping !== null && (
        <CorePlacement
          stageCheck={jumping}
          jump
          onDone={() => undefined}
          onClose={() => setJumping(null)}
          onChecked={(passed) => {
            if (passed) {
              setLocal({
                passed: jumping,
                celebrated: [...new Set([...local.celebrated, jumping])],
              });
            }
            setJumping(null);
          }}
        />
      )}

      {finish && (
        <CoreFinish
          stage={finish.stage}
          before={finish.before}
          after={finish.after}
          onClose={() => setFinish(null)}
        />
      )}
    </div>
  );
}
