"use client";

import { jumpOffer as oneRoadEasy, markJumpOffered } from "@/lib/core-1000/easy-rounds";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { MapIcon } from "@/components/home-maps/icons";
import mapStyles from "@/components/home-maps/home-maps.module.css";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LevelTestHost, useLevelTestOpen } from "@/components/level-test/level-test-host";
import {
  CORE,
  CORE_WORDS,
  coverageOf,
  currentStage,
  knownCoreWords,
  knownInStage,
  stageSets,
  type CoreSetView,
  type CoreStage,
} from "@/lib/core-1000/model";
import {
  BOX_STAGES,
  boxOfStage,
  layoutRoad,
  roadStops,
  stationCounts,
  withCoreTwins,
  type RoadBox,
  type RoadStop,
  type Station,
} from "@/lib/core-1000/one-road";
import { freeStrings } from "@/lib/core-1000/free-strings";
import { roadStrings } from "@/lib/core-1000/road-strings";
import { coreStrings, pctText } from "@/lib/core-1000/strings";
import { stopHref, type StopState } from "@/components/home-maps/path-items";
import { cefrLevelCode } from "@/lib/levels";
import { splitParts } from "@/lib/word-ladder/parts";
import type { MapWordStops } from "@/lib/word-stops/load";
import { readLocalStops, stopKey, type LocalStops } from "@/lib/word-stops/local";
import type { WordGroupSummary } from "@/types/word-lists";

import { CoreFinish } from "./core-finish";
import { CorePlacement } from "./core-placement";
import { CoreSheet } from "./core-sheet";
import { FreeViewSwitch, useFreeStart } from "./free-start";
import { ReviewCardSlot } from "./review-card";
import { StageRow, boxNote, stageRowState } from "./stage-row";
import styles from "./core.module.css";
import { useCoreProgress } from "./use-core-progress";

/** The road's frame and its sway, as on the stage path of «الأساس» (359 wide). */
const WIDTH = 359;
const SWAY = [180, 258, 288, 258, 180, 102, 72, 102];
const STEP = 92;
const PART_ROOM = 66;
const NOW_ROOM = 46;
const FIRST = 58;
const END_ROOM = 70;
const STATION_GAP = 40;
const STATION_WIDTH = 134;
const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;
const SHOWN_BOX_KEY = "ss.wordsRoad.box";

/** A colour for each stage's picture square (the banner), as in the mock-up. */
const STAGE_TONES = [
  "#7fb3d5",
  "#a99ae0",
  "#e3a0a0",
  "#9ccf9f",
  "#d6b48a",
  "#c9a27a",
  "#8ec5c0",
  "#e0a3c8",
  "#b5c98a",
  "#a0aee3",
];
/** Picture squares of stations: a soft colour from the topic id. */
const STATION_TONES = ["#c9a27a", "#e3a0a0", "#9ccf9f", "#a99ae0", "#d6b48a", "#8ec5c0", "#e0a3c8"];
function toneOf(id: string): string {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return STATION_TONES[hash % STATION_TONES.length]!;
}

function SmallRing({ value }: { value: number }) {
  const r = 21;
  const length = 2 * Math.PI * r;
  return (
    <div className={styles.rring}>
      <svg width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">
        <circle cx="25" cy="25" r={r} stroke="var(--c-ring-track)" strokeWidth="5" fill="none" />
        <circle
          cx="25"
          cy="25"
          r={r}
          stroke="var(--c-blue)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - value / 100)}
        />
      </svg>
      <b>{Math.round(value)}%</b>
    </div>
  );
}

/** A set counted without being studied (the level check or a jump): two arrows over it, not a tick. */
function SkipMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 7l5 5-5 5M12 7l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** "skipped" (permission levelTest): every word counted by the level test, not all of them studied. */
type StationState = "done" | "skipped" | "open" | "later";

interface PlacedStation extends Station {
  title: string;
  /** The set it stands beside on the road (moved on when two topics want the same set). */
  at: number;
  state: StationState;
  known: number;
  total: number;
}

/** One stage of the road: its sets, the stations beside them and a grammar stop after each part. */
function StageRoad({
  views,
  stations,
  stops,
  stopState,
  onPick,
  onStation,
  freeFirst = false,
}: {
  views: CoreSetView[];
  stations: PlacedStation[];
  stops: RoadStop[];
  stopState: (stop: RoadStop) => StopState;
  onPick: (view: CoreSetView) => void;
  onStation: (station: PlacedStation) => void;
  /** The stage is locked but its first set is free (permission wordsFreeStart). */
  freeFirst?: boolean;
}) {
  const { locale } = useLocale();
  const s = coreStrings(locale);
  const r = roadStrings(locale);
  const ar = locale === "ar";
  const nowRef = useRef<HTMLButtonElement>(null);

  let y = FIRST;
  const places = views.map((view, index) => {
    if (index > 0) y += STEP + (view.set.n === 1 ? PART_ROOM : 0);
    if (view.state === "now") y += NOW_ROOM;
    return { x: SWAY[index % SWAY.length]!, y };
  });
  const height = (places.at(-1)?.y ?? 0) + END_ROOM;
  const nowAt = views.findIndex((view) => view.state === "now");
  const allLit = views.every((view) => view.state === "done" || view.state === "auto");
  const litTo = nowAt === -1 ? (allLit ? views.length - 1 : 0) : nowAt;
  const points = places.map((p) => `${p.x} ${p.y}`);
  const track = `M${points.join(" L")}`;
  const lit = litTo > 0 ? `M${points.slice(0, litTo + 1).join(" L")}` : null;

  useEffect(() => {
    const node = nowRef.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    if (box.top > window.innerHeight * 0.8) node.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div className={styles.path} style={{ height }}>
      <svg
        className={styles.track}
        viewBox={`0 0 ${WIDTH} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={track}
          stroke="var(--c-track)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {lit && (
          <path
            d={lit}
            stroke="#2f7d4a"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>

      {stations.map((station) => {
        const index = station.at - 1;
        const { x, y: top } = places[index]!;
        // The station stands on the side of the node with more room.
        const left = x >= WIDTH / 2;
        const edge = left ? x - STATION_GAP : x + STATION_GAP;
        const cardLeft = left ? edge - STATION_WIDTH : edge;
        return (
          <span key={station.topicId}>
            <i
              className={styles.stLink}
              data-state={station.state === "skipped" ? "open" : station.state}
              style={{
                left: pct(Math.min(x, edge)),
                width: pct(Math.abs(edge - x)),
                top,
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              className={styles.station}
              data-state={station.state === "skipped" ? "open" : station.state}
              style={{ left: pct(cardLeft), top, width: STATION_WIDTH }}
              dir={ar ? "rtl" : "ltr"}
              onClick={() => onStation(station)}
            >
              <span className={styles.pic} style={{ background: toneOf(station.topicId) }} />
              <span className={styles.stTx}>
                <b>{station.title}</b>
                <small>
                  {station.state === "done"
                    ? r.stationDone
                    : station.state === "skipped"
                      ? r.stationSkipped
                      : station.state === "open"
                        ? r.stationKnow(station.known, station.total)
                        : r.stationAfter(views[index]!.set.index)}
                </small>
              </span>
            </button>
          </span>
        );
      })}

      {stops.map((stop) => {
        // Between the part's last set and the next part's first, or after the stage's last set.
        const last = stop.afterPart * 5 - 1;
        const a = places[last]!;
        const b = places[last + 1];
        const x = b ? (a.x + b.x) / 2 : a.x;
        const top = b ? a.y + (STEP + PART_ROOM) / 2 : a.y + END_ROOM * 0.62;
        const state = stopState(stop);
        const label = `${r.grammar} ${stop.afterPart}`;
        const inner = (
          <span className={styles.gr} data-state={state}>
            <span>{state === "done" ? <MapIcon name="check" size={16} /> : ar ? "ق" : "G"}</span>
          </span>
        );
        return state === "off" ? (
          <span
            key={`${stop.topicId}:${stop.n}`}
            className={styles.grAt}
            style={{ left: pct(x), top }}
            aria-label={label}
          >
            {inner}
          </span>
        ) : (
          <Link
            key={`${stop.topicId}:${stop.n}`}
            href={stopHref(stop.topicId, stop.n)}
            prefetch={false}
            className={styles.grAt}
            style={{ left: pct(x), top }}
            aria-label={label}
          >
            {inner}
          </Link>
        );
      })}

      {views.map((view, index) => {
        const { x, y: top } = places[index]!;
        const { set, state } = view;
        return (
          <span key={`${set.part}-${set.n}`}>
            <button
              ref={state === "now" ? nowRef : undefined}
              type="button"
              className={styles.n}
              data-state={state}
              style={{ left: pct(x), top }}
              title={set.words.map((word) => word.word).join(", ")}
              aria-label={`${s.sheetTitle(set.stage, set.part, set.n)}: ${set.words
                .map((word) => word.word)
                .join(", ")}`}
              onClick={() => onPick(view)}
            >
              {state === "auto" ? (
                // Counted by the level check or a jump, not studied: a skip mark, not a tick.
                <SkipMark />
              ) : state === "done" ? (
                <MapIcon name="check" size={26} />
              ) : state === "now" ? (
                <span className={styles.nw}>{set.index}</span>
              ) : state === "locked" ? (
                <MapIcon name="lock" size={22} />
              ) : (
                set.index
              )}
              {view.fromTopics > 0 && state !== "auto" && state !== "locked" && (
                <em>{view.fromTopics}✓</em>
              )}
            </button>
            {state === "now" && (
              <span
                className={styles.bubble}
                style={{ left: pct(x), top: top - 50 }}
                dir={ar ? "rtl" : "ltr"}
              >
                {freeFirst
                  ? freeStrings(locale).bubble
                  : view.fresh.length < set.words.length - view.fromTopics
                    ? s.bubbleGoOn
                    : s.bubbleStart}
                <small>{s.setWords(view.fresh.length)}</small>
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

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
          <span className={styles.pic} style={{ background: toneOf(group.id) }} />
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
 * reports/words-link-mockup-2026-12-20/map.html: the level boxes (A1–A2: stages 1–4, B1: 5–8, B2: 9–10),
 * a ring with how much of our stories the learner understands, then each stage of the box as a banner
 * and its winding road of 20 sets of five, every topic a station beside the set of the stage it shares
 * the most words with, and a grammar stop after each part. A word known in one place is ticked in the
 * other. The level check is offered by itself on the first visit, once.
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
  // The picked box is this learner's, not the next one's on the same phone.
  const boxKey = `${SHOWN_BOX_KEY}:${userId ?? "guest"}`;
  const progress = useCoreProgress({ fromSession: true });
  const { isLoaded, known, local, setLocal } = progress;
  // Both ways: a core word known ticks its topic twins, and a topic word ticks the core word.
  const completed = useMemo(
    () => new Set(withCoreTwins([...progress.completed], local.passed)),
    [progress.completed, local.passed],
  );
  // Permission levelTest: what was really learned, with nothing counted by a test.
  const testOpen = useLevelTestOpen();
  const studied = useMemo(() => knownCoreWords(progress.completed, 0), [progress.completed]);
  const studiedTopics = useMemo(
    () => new Set(withCoreTwins([...progress.completed], 0)),
    [progress.completed],
  );

  const layout = useMemo(() => layoutRoad(groups), [groups]);
  const byId = useMemo(() => new Map(groups.map((group) => [group.id, group])), [groups]);
  const mine = currentStage(known);
  const mineN = mine?.n ?? CORE.length + 1;
  const { free, start: startFree } = useFreeStart({
    isPremiumUser,
    isLoaded,
    stageN: mineN,
    passed: local.passed,
    known,
    completed: progress.completed,
  });

  const [box, setBoxState] = useState<RoadBox | null>(null);
  useEffect(() => {
    if (!isLoaded || box !== null) return;
    let kept: number | null = null;
    try {
      kept = Number(window.sessionStorage.getItem(boxKey));
    } catch {
      // No storage: the learner's own box.
    }
    setBoxState(kept === 1 || kept === 2 || kept === 3 ? kept : boxOfStage(Math.min(mineN, 10)));
  }, [isLoaded, box, mineN, boxKey]);
  const setBox = (next: RoadBox) => {
    setBoxState(next);
    try {
      window.sessionStorage.setItem(boxKey, String(next));
    } catch {
      // The pick then lasts until the page is left.
    }
  };

  const [stops, setStops] = useState<LocalStops>({ done: [], skipped: [] });
  useEffect(() => setStops(readLocalStops()), []);
  const metRules = useMemo(() => new Set(wordStops?.met ?? []), [wordStops]);

  const [picked, setPicked] = useState<CoreSetView | null>(null);
  const [station, setStation] = useState<{ id: string; stage: number | null } | null>(null);
  const [asking, setAsking] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [testing, setTesting] = useState(false);
  /** Permission levelTest: the stage whose road is open under its row. */
  const [openStage, setOpenStage] = useState<number | null>(null);
  // A counted stage's quick check (option C): it stays counted, or comes back onto the road.
  const [checking, setChecking] = useState<number | null>(null);
  // The learner's own stage can be jumped (Step 2, «stay in level»): 9 of 10 counts it for them.
  const [jumping, setJumping] = useState<number | null>(null);
  // Two easy rounds in a row in a stage: its jump test is offered once, as a sheet.
  const [easyOffer, setEasyOffer] = useState<number | null>(null);
  const [finish, setFinish] = useState<{ stage: number; before: number; after: number } | null>(
    null,
  );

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

  if (!isLoaded || box === null) return <div className={mapStyles.band} aria-hidden="true" />;

  const stages = BOX_STAGES[box].map((n) => CORE[n - 1]!);
  const boxWords = stages.reduce((n, stage) => n + stage.words.length, 0);
  const coverage = coverageOf(known);

  const placeStations = (stage: CoreStage): PlacedStation[] => {
    const taken = new Set<number>();
    return (layout.byStage.get(stage.n) ?? []).flatMap((one) => {
      const group = byId.get(one.topicId);
      if (!group) return [];
      let at = one.afterSet;
      while (taken.has(at) && at < 20) at += 1;
      while (taken.has(at) && at > 1) at -= 1;
      taken.add(at);
      const counts = stationCounts(group.wordIds, completed);
      const reached = stage.n < mineN || (stage.n === mineN && setIndexNow(stage) >= at);
      const state: StationState =
        counts.known === counts.total
          ? testOpen && stationCounts(group.wordIds, studiedTopics).known < counts.total
            ? "skipped"
            : "done"
          : reached
            ? "open"
            : "later";
      return [
        {
          ...one,
          at,
          title: ar ? group.titleAr || group.title : group.title,
          state,
          known: counts.known,
          total: counts.total,
        },
      ];
    });
  };
  /** The set to take now in the learner's stage (1 to 20). */
  const setIndexNow = (stage: CoreStage) =>
    stageSets(stage, progress.completed, known, false).find((view) => view.state === "now")?.set
      .index ?? 20;

  const viewsOf = (stage: CoreStage) => {
    const locked = !stage.free && !isPremiumUser;
    const firstFree = locked && stage.n === free?.stage;
    return stageSets(stage, progress.completed, known, locked, firstFree).map((view) =>
      view.state === "now" && stage.n !== mineN && !firstFree
        ? { ...view, state: "next" as const }
        : view,
    );
  };

  const stopStateOf = (stage: CoreStage, views: CoreSetView[]) => (stop: RoadStop) => {
    const key = stopKey(stop.topicId, stop.n);
    const rule = wordStops?.byTopic[stop.topicId]?.[stop.n - 1]?.ruleId;
    if ((rule && metRules.has(rule)) || stops.done.includes(key)) return "done";
    const partViews = views.filter((view) => view.set.part === stop.afterPart);
    const partDone = partViews.every((view) => view.state === "done" || view.state === "auto");
    if (!partDone || (!stage.free && !isPremiumUser)) return "off";
    return stops.skipped.includes(key) ? "skipped" : "ready";
  };

  const extras = layout.extras.get(box) ?? [];

  const keepResult = (passed: number) => {
    const celebrated = CORE.filter((one) => one.n <= passed).map((one) => one.n);
    setLocal({
      passed,
      offered: true,
      offeredRoad: true,
      celebrated: [...new Set([...local.celebrated, ...celebrated])],
    });
    setBox(boxOfStage(Math.min(10, passed + 1)));
  };

  return (
    <div className={styles.root}>
      <div className={mapStyles.levels}>
        {([1, 2, 3] as const).map((one) => {
          const inBox = BOX_STAGES[one].map((n) => CORE[n - 1]!);
          return (
            <button key={one} type="button" aria-pressed={box === one} onClick={() => setBox(one)}>
              {cefrLevelCode(one)}
              <small>
                {testOpen
                  ? r.box[boxNote(one, inBox, mineN, studied)]
                  : `${inBox.reduce((n, stage) => n + knownInStage(stage, known), 0)} / ${inBox.reduce(
                      (n, stage) => n + stage.words.length,
                      0,
                    )}`}
              </small>
            </button>
          );
        })}
      </div>

      <div className={styles.rcard} dir={dir}>
        <SmallRing value={coverage} />
        <div>
          <b>
            {testOpen
              ? r.aboutUnderstand(pctText(Math.round(coverage)))
              : r.understand(pctText(coverage))}
          </b>
          <small>{r.boxLine(stages[0]!.n, stages.at(-1)!.n, boxWords)}</small>
        </div>
      </div>

      {rollouts.wordsReview && (
        <ReviewCardSlot
          topicTitle={(id) => {
            const group = byId.get(id);
            return group ? (ar ? group.titleAr || group.title : group.title) : null;
          }}
        />
      )}

      {testOpen && stages.every((stage) => stageRowState(stage, mineN, studied) === "skipped") && (
        <p className={styles.rowHint} dir={dir}>
          {r.skippedHint}
        </p>
      )}

      {stages.map((stage) => {
        const views = viewsOf(stage);
        const stations = placeStations(stage);
        const stageStops = wordStops
          ? roadStops(stations, (id) => wordStops.byTopic[id]?.length ?? 0)
          : [];
        const locked = !stage.free && !isPremiumUser;
        const freeFirst = locked && stage.n === free?.stage;
        const road = (
          <StageRoad
            views={views}
            stations={stations}
            stops={stageStops}
            stopState={stopStateOf(stage, views)}
            onPick={setPicked}
            onStation={(one) => setStation({ id: one.topicId, stage: stage.n })}
            freeFirst={freeFirst}
          />
        );
        const rowState = stageRowState(stage, mineN, studied);
        if (testOpen && rowState !== "mine")
          return (
            <section key={stage.n} dir={dir}>
              <StageRow
                stage={stage}
                state={rowState}
                studied={studied}
                locked={locked && !freeFirst}
                open={openStage === stage.n}
                onOpen={() => setOpenStage(openStage === stage.n ? null : stage.n)}
                onCheck={stage.n <= local.passed ? () => setChecking(stage.n) : undefined}
              >
                {road}
              </StageRow>
            </section>
          );
        return (
          <section key={stage.n}>
            <div className={styles.sbanner} dir={dir}>
              <span className={styles.cv} style={{ background: STAGE_TONES[stage.n - 1] }} />
              <div className={styles.t}>
                <b>{r.stageBanner(stage.n, ar ? stage.titleAr : stage.title)}</b>
                <small>
                  {freeFirst
                    ? freeStrings(locale).banner
                    : `${
                        stage.n <= local.passed && views.some((view) => view.state === "auto")
                          ? r.skippedMeta
                          : r.stageMeta
                      }${locked ? ` · ${r.premium}` : ""}`}
                </small>
              </div>
              {stage.n <= local.passed ? (
                <button type="button" className={styles.pc} onClick={() => setChecking(stage.n)}>
                  {r.quickCheck}
                </button>
              ) : stage.n === mineN && !locked ? (
                <button type="button" className={styles.pc} onClick={() => setJumping(stage.n)}>
                  {r.jump}
                </button>
              ) : (
                <span className={styles.pc}>
                  {knownInStage(stage, known)}/{stage.words.length}
                </span>
              )}
            </div>
            {road}
          </section>
        );
      })}

      {extras.length > 0 && (
        <div className={styles.others} dir={dir}>
          <h4>{r.others}</h4>
          {extras.map((id) => {
            const group = byId.get(id);
            if (!group) return null;
            const counts = stationCounts(group.wordIds, completed);
            const skipped =
              testOpen && stationCounts(group.wordIds, studiedTopics).known < counts.total;
            return (
              <button
                key={id}
                type="button"
                className={styles.station}
                data-state={counts.known === counts.total && !skipped ? "done" : "open"}
                onClick={() => setStation({ id, stage: null })}
              >
                <span className={styles.pic} style={{ background: toneOf(id) }} />
                <span className={styles.stTx}>
                  <b>{ar ? group.titleAr || group.title : group.title}</b>
                  <small>
                    {counts.known === counts.total
                      ? skipped
                        ? r.stationSkipped
                        : r.stationDone
                      : r.stationKnow(counts.known, counts.total)}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        className={styles.again}
        onClick={() => (testOpen ? setTesting(true) : setPlacing(true))}
      >
        {r.placeAgain}
      </button>
      {freeView !== null && <FreeViewSwitch on={freeView} to="words" />}

      {picked && (
        <CoreSheet
          view={picked}
          part={CORE[picked.set.stage - 1]!.parts[picked.set.part - 1]!}
          completed={progress.completed}
          free={free}
          onClose={() => setPicked(null)}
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
          onClose={(passed) => {
            setTesting(false);
            if (passed === null) return;
            setOpenStage(null);
            setBox(boxOfStage(Math.min(10, passed + 1)));
          }}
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
              setBox(boxOfStage(Math.min(10, jumping + 1)));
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
