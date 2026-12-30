"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { MapIcon } from "@/components/home-maps/icons";
import { NOW_ATTR } from "@/components/home-maps/words-path";
import { LevelTestHost, useLevelTestOpen } from "@/components/level-test/level-test-host";
import { JumpIcon } from "@/components/road-jump/icons";
import { JumpSpot, LevelInfo, LevelTabs } from "@/components/road-jump/levels";
import levelStyles from "@/components/road-jump/levels.module.css";
import { useRoadJumps } from "@/components/road-jump/use-road-jumps";
import { stagePartTones } from "@/components/words/word-cover-scenes-stages";
import {
  CORE_WORDS,
  coverageAfterStage,
  coverageOf,
  currentStage,
  knownCoreWords,
  knownInStage,
  stageHref,
  stageSets,
  type CoreSetView,
  type CoreStage,
} from "@/lib/core-1000/model";
import { freeStrings } from "@/lib/core-1000/free-strings";
import { boxOfStage, firstOfBox, placeNow, type RoadBox } from "@/lib/core-1000/one-road";
import { pctText } from "@/lib/core-1000/strings";
import { roadLevelCode } from "@/lib/levels";
import { levelAfter, stageInLevel } from "@/lib/road-jump/place";
import { jumpStrings } from "@/lib/road-jump/strings";

import { CoreCard } from "./core-card";
import { CoreFinish } from "./core-finish";
import { CorePlacement } from "./core-placement";
import { CoreSheet } from "./core-sheet";
import { FreeViewSwitch, useFreeStart } from "./free-start";
import type { StageCup } from "./road-part";
import { StageRow, boxNote, stageRowState } from "./stage-row";
import styles from "./core.module.css";
import { useCoreProgress } from "./use-core-progress";
import { useCoreStrings, useRoadStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";

/** The road's frame and its sway, as on screen B of the approved plan (359 wide). */
const WIDTH = 359;
const SWAY = [180, 258, 288, 258, 180, 102, 72, 102];
const STEP = 92;
const PART_ROOM = 66;
const NOW_ROOM = 46;
const FIRST = 98;
const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;

/** A set counted without being studied (permission levelTest): two arrows, not a tick. */
function Skip() {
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

function Check() {
  return <MapIcon name="check" size={26} />;
}

function Road({
  stage,
  views,
  onPick,
  freeFirst,
  skips = false,
  jump,
  cup,
}: {
  stage: CoreStage;
  views: CoreSetView[];
  onPick: (view: CoreSetView) => void;
  /** The stage is locked but its first set is free (permission wordsFreeStart). */
  freeFirst: boolean;
  /** Permission levelTest: a set nobody studied is marked as skipped, not as done. */
  skips?: boolean;
  /** Permission wordsJumps: its first set is where the learner may jump to. */
  jump?: { label: string; onJump: () => void };
  /** Permission wordsJumps: how the stage was passed, at its end. */
  cup?: StageCup;
}) {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const { order } = useWordsRoad();
  const ar = locale === "ar";
  const nowRef = useRef<HTMLButtonElement>(null);

  let y = FIRST;
  const places = views.map((view, index) => {
    if (index > 0) y += STEP + (view.set.n === 1 ? PART_ROOM : 0);
    if (view.state === "now" || (jump && index === 0)) y += NOW_ROOM;
    return { x: SWAY[index % SWAY.length]!, y };
  });
  const height = (places.at(-1)?.y ?? 0) + (cup ? 220 : 110);
  const tone = stagePartTones(stage.n, 1, order).main;
  const nowAt = views.findIndex((view) => view.state === "now");
  const litTo =
    nowAt === -1 ? (views.every((v) => v.state !== "locked") ? views.length - 1 : 0) : nowAt;
  const points = places.map((p) => `${p.x} ${p.y}`);
  if (cup) points.push(`${WIDTH / 2} ${height - 100}`);
  const track = `M${points.join(" L")}`;
  const lit = litTo > 0 ? `M${points.slice(0, litTo + 1).join(" L")}` : null;

  useEffect(() => {
    const node = nowRef.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    if (box.top > window.innerHeight * 0.8) {
      node.scrollIntoView({ block: "center", behavior: "auto" });
    }
  }, [stage.n]);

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
      {stage.parts.map((part) => {
        const first = views.findIndex((view) => view.set.part === part.n);
        const at = places[first]!;
        const nowRoom = views[first]!.state === "now" || (jump && part.n === 1) ? NOW_ROOM : 0;
        return (
          <div
            key={part.n}
            className={styles.ph}
            style={{ top: at.y - 64 - nowRoom }}
            dir={ar ? "rtl" : "ltr"}
          >
            <b>{ar ? part.titleAr : part.title}</b>
            <span>{s.partLine(part.n)}</span>
          </div>
        );
      })}
      {views.map((view, index) => {
        const { x, y } = places[index]!;
        const { set, state } = view;
        if (jump && index === 0)
          return (
            <JumpSpot
              key={`${set.part}-${set.n}`}
              left={pct(x)}
              top={y}
              tone={tone}
              label={jump.label}
              onJump={jump.onJump}
            />
          );
        const label = `${s.sheetTitle(set.stage, set.part, set.n)}: ${set.words
          .map((word) => word.word)
          .join(", ")}`;
        return (
          <span key={`${set.part}-${set.n}`}>
            <button
              ref={state === "now" ? nowRef : undefined}
              type="button"
              className={styles.n}
              data-state={state}
              {...(state === "now" ? { [NOW_ATTR]: "" } : {})}
              style={{ left: pct(x), top: y }}
              title={set.words.map((word) => word.word).join(", ")}
              aria-label={label}
              onClick={() => onPick(view)}
            >
              {skips && state === "auto" ? (
                <Skip />
              ) : state === "done" || state === "auto" ? (
                <Check />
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
                style={{ left: pct(x), top: y - 50 }}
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
      {cup && (
        <>
          <span
            className={levelStyles.cup}
            data-state={cup.state}
            style={
              {
                left: "50%",
                top: height - 100,
                "--wp-skip": `color-mix(in oklab, ${tone} 78%, #fff 4%)`,
                "--wp-skip-edge": `color-mix(in oklab, ${tone} 48%, #07070a)`,
              } as CSSProperties
            }
          >
            <JumpIcon name="cup" size={36} />
          </span>
          <span className={styles.cupText} style={{ top: height - 54 }} dir={ar ? "rtl" : "ltr"}>
            <b>{cup.title}</b> · {cup.note}
          </span>
        </>
      )}
    </div>
  );
}

/**
 * Screen B of «الأساس» (permission core1000): one stage as a winding road of its 20 sets (or every stage
 * as a list), the sheet a set opens (C), a stage's finish (D) and the placement check (E), offered once.
 */
export function CorePath({
  initialStage,
  canPremium,
  freeView = null,
  startingLevel = null,
}: {
  initialStage: number | null;
  canPremium: boolean;
  /** Admins only (permission wordsFreeStart): whether they look at the path as someone who has not paid. */
  freeView?: boolean | null;
  /** profiles.starting_level: where the level test begins (permission levelTest). */
  startingLevel?: number | null;
}) {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const r = useRoadStrings();
  const j = jumpStrings(locale);
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const router = useRouter();
  const progress = useCoreProgress({ level: startingLevel });
  const { isLoaded, completed, known, local, setLocal } = progress;
  const wordsRoad = useWordsRoad();
  const last = wordsRoad.last;
  // Permission levelTest: what was really learned, with nothing counted by a test.
  // Permission wordsJumps: the same page with the levels on top, and jumps in place of tests.
  const jumping = useFeatures().rollouts.wordsJumps;
  const testOpen = useLevelTestOpen() || jumping;
  const studied = useMemo(() => knownCoreWords(completed, 0, wordsRoad), [completed, wordsRoad]);
  const [testing, setTesting] = useState(false);
  const [checking, setChecking] = useState<number | null>(null);
  const [pickedBox, setPickedBox] = useState<RoadBox | null>(null);
  const [view, setView] = useState<"stage" | "all">("stage");
  const [picked, setPicked] = useState<CoreSetView | null>(null);
  const [asking, setAsking] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [finish, setFinish] = useState<{ stage: number; before: number; after: number } | null>(
    null,
  );

  const [finished, setFinished] = useState<number | null>(null);
  // The learner's place moved while the page was open: their new stage is shown, whatever the address says.
  const [moved, setMoved] = useState(false);

  const mine = currentStage(known, wordsRoad);
  const ownBox = boxOfStage(mine?.n ?? last, wordsRoad);
  const asked = moved ? null : initialStage;
  const shownN =
    jumping && pickedBox !== null && pickedBox !== boxOfStage(asked ?? mine?.n ?? last, wordsRoad)
      ? pickedBox === ownBox
        ? (mine?.n ?? last)
        : firstOfBox(pickedBox, wordsRoad)
      : (asked ?? mine?.n ?? last);
  const stage = wordsRoad.stages[shownN - 1] ?? wordsRoad.stages[0]!;
  const locked = !stage.free && !canPremium;
  const { free, start: startFree } = useFreeStart({
    isPremiumUser: canPremium,
    isLoaded,
    stageN: mine?.n ?? last + 1,
    passed: local.passed,
    known,
    completed,
  });
  const freeFirst = locked && stage.n === free?.stage;
  const views = useMemo(
    () => stageSets(stage, completed, known, locked, freeFirst),
    [stage, completed, known, locked, freeFirst],
  );

  // Once the progress is known: a stage finished here and not celebrated yet opens its finish; a
  // learner who has not started is offered the placement check, once.
  const checked = useRef(false);
  useEffect(() => {
    if (!isLoaded || checked.current) return;
    checked.current = true;
    const fresh = wordsRoad.stages.filter(
      (one) =>
        knownInStage(one, known) === one.words.length &&
        one.n > local.passed &&
        !local.celebrated.includes(one.n) &&
        one.words.some((word) => completed.has(word.id)),
    );
    const newest = fresh.at(-1);
    if (newest) {
      const without = new Set(known);
      for (const word of newest.words) without.delete(word.id);
      setFinish({ stage: newest.n, before: coverageOf(without), after: coverageOf(known) });
      setLocal({ celebrated: [...local.celebrated, ...fresh.map((one) => one.n)] });
      return;
    }
    if (jumping) return;
    if (testOpen) {
      if (!local.offeredTest && currentStage(known, wordsRoad)) setTesting(true);
      return;
    }
    const started = CORE_WORDS.some((word) => completed.has(word.id));
    if (!local.offered && !started && local.passed === 0) setAsking(true);
  }, [isLoaded, known, completed, local, setLocal, testOpen, jumping, wordsRoad]);

  const keepResult = (passed: number) => {
    const celebrated = wordsRoad.stages.filter((one) => one.n <= passed).map((one) => one.n);
    setLocal({
      passed,
      offered: true,
      celebrated: [...new Set([...local.celebrated, ...celebrated])],
    });
  };

  const [page, setPage] = useState<HTMLDivElement | null>(null);
  const mineSet = useMemo(() => placeNow(known, wordsRoad), [known, wordsRoad]);
  const jumps = useRoadJumps({
    progress,
    mine: mineSet,
    premium: canPremium,
    canStudy: mine !== null && (mine.free || canPremium),
    root: page,
    finishedNow: finished,
    quiet: finish !== null,
  });
  const placed = useRef<number | null>(null);
  const mineAt = mine?.n ?? last + 1;
  useEffect(() => {
    if (!isLoaded || !jumping) return;
    const was = placed.current;
    placed.current = mineAt;
    if (was === null || was === mineAt) return;
    setMoved(true);
    setPickedBox(null);
    // The address only: asking for the page again would close the jump's result page, open over it now.
    window.history.replaceState(null, "", stageHref(Math.min(last, mineAt)));
  }, [isLoaded, jumping, mineAt, last]);
  /** Where the learner may jump to: the next stage of their level, or the first one of the next level. */
  const jumpTo = (n: number) => {
    if (!jumps.open || jumps.finished) return undefined;
    if (n === jumps.nextStage) return { label: j.jumpHere, onJump: jumps.jumpStage };
    const next = levelAfter(jumps.own, wordsRoad);
    if (next && n === firstOfBox(next, wordsRoad) && jumps.jumpLevel)
      return { label: j.jumpToLevelAsk(roadLevelCode(next)), onJump: jumps.jumpLevel };
    return undefined;
  };
  const behind = knownInStage(stage, known) === stage.words.length;
  const cupState = !behind
    ? ("open" as const)
    : knownInStage(stage, studied) === stage.words.length
      ? ("done" as const)
      : ("skip" as const);

  const coverage = coverageOf(known);
  const from = coverageAfterStage(stage.n - 1, wordsRoad);
  const to = coverageAfterStage(stage.n, wordsRoad);
  const road = (
    <>
      <div className={styles.sbanner} dir={dir}>
        <div className={styles.t}>
          <b>{s.stageTitle(stage.n, ar ? stage.titleAr : stage.title)}</b>
          <small>
            {freeFirst
              ? freeStrings(locale).banner
              : `${s.stageMeta}${locked ? ` · ${s.premium}` : ""}`}
          </small>
        </div>
        <span className={styles.pc}>
          {pctText(from)} → {pctText(to)}
        </span>
      </div>
      <Road
        stage={stage}
        views={views}
        onPick={setPicked}
        freeFirst={freeFirst}
        skips={testOpen}
        jump={jumpTo(stage.n)}
        cup={
          jumping
            ? {
                state: cupState,
                title: j.cup(stageInLevel(stage.n, wordsRoad)),
                note:
                  cupState === "open" ? j.cupWords : cupState === "done" ? j.cupDone : j.cupSkipped,
              }
            : undefined
        }
      />
    </>
  );

  // Permission levelTest: the three level boxes, the stages of one as rows, and the road of the stage picked
  // (the learner's own at first): side by side on a laptop.
  const mineN = mine?.n ?? last + 1;
  const box = pickedBox ?? boxOfStage(stage.n, wordsRoad);
  const stagesOf = (one: RoadBox) => wordsRoad.boxes[one]!.map((n) => wordsRoad.stages[n - 1]!);
  const boxStages = stagesOf(box);
  const levels = testOpen && (
    <div aria-busy={!isLoaded}>
      {jumping && isLoaded ? (
        <div className={styles.levels}>
          <LevelTabs
            view={box}
            own={jumps.own}
            finished={jumps.finished}
            onPick={(one) => setPickedBox(one)}
          />
          {box !== jumps.own && (
            <LevelInfo
              view={box}
              own={jumps.own}
              oneStageLeft={jumps.oneStageLeft}
              onJump={jumps.jumpLevel}
            />
          )}
          {box === jumps.own && jumps.notice}
        </div>
      ) : (
        <div className={styles.boxes} dir="ltr">
          {wordsRoad.levels.map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={box === one}
              onClick={() => setPickedBox(one)}
            >
              <b>{roadLevelCode(one)}</b>
              <small>
                {isLoaded
                  ? r.box[boxNote(one, stagesOf(one), mineN, studied, wordsRoad)]
                  : "\u00a0"}
              </small>
            </button>
          ))}
        </div>
      )}
      {isLoaded && (
        <div className={styles.cols} dir={dir}>
          <div>
            {!jumping &&
              boxStages.every((one) => stageRowState(one, mineN, studied) === "skipped") && (
                <p className={styles.rowHint}>{r.skippedHint}</p>
              )}
            {boxStages.map((one) => (
              <StageRow
                key={one.n}
                stage={one}
                state={stageRowState(one, mineN, studied)}
                studied={studied}
                locked={!one.free && !canPremium && one.n !== free?.stage}
                open={one.n === stage.n}
                onOpen={() => {
                  setPickedBox(null);
                  setMoved(false);
                  router.replace(stageHref(one.n), { scroll: false });
                }}
                onCheck={one.n <= local.passed && !jumping ? () => setChecking(one.n) : undefined}
                jump={jumpTo(one.n)}
              />
            ))}
            <p className={styles.rowHint}>{r.aboutUnderstand(pctText(Math.round(coverage)))}</p>
            {!jumping && (
              <button type="button" className={styles.again} onClick={() => setTesting(true)}>
                {r.placeAgain}
              </button>
            )}
            {jumping && box === wordsRoad.levels.at(-1) && (
              <div className={styles.rowAfter}>
                <Link href="/learn/word-lists" prefetch={false}>
                  <b>{j.afterTitle}</b>
                  <small>{j.topics}</small>
                </Link>
                {jumps.jumpEnd && (
                  <button
                    type="button"
                    className={styles.pill}
                    data-jump-here=""
                    onClick={jumps.jumpEnd}
                  >
                    {j.jumpHere}
                  </button>
                )}
              </div>
            )}
          </div>
          {boxOfStage(stage.n, wordsRoad) === box && (
            <div className={styles.colRoad} dir="ltr">
              {road}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={setPage}
      className={`${styles.root} ${styles.page}`}
      data-wide={testOpen ? "" : undefined}
    >
      <div className={styles.head} dir={dir}>
        <Link href="/learn/word-lists" prefetch={false}>
          {ar ? "›" : "‹"} {s.short}
        </Link>
      </div>
      {!testOpen && (
        <nav className={styles.tabs} dir={dir} aria-label={s.title}>
          <button
            type="button"
            data-on={view === "stage" ? "" : undefined}
            onClick={() => setView("stage")}
          >
            {s.stageTab(stage.n)}
          </button>
          <button
            type="button"
            data-on={view === "all" ? "" : undefined}
            onClick={() => setView("all")}
          >
            {s.allStages}
          </button>
        </nav>
      )}

      {testOpen ? (
        levels
      ) : view === "all" ? (
        <div className={styles.stages}>
          <CoreCard />
          {wordsRoad.stages.map((one) => {
            const count = knownInStage(one, known);
            const state = count === one.words.length ? "done" : one.n === mine?.n ? "now" : "next";
            return (
              <Link
                key={one.n}
                href={stageHref(one.n)}
                prefetch={false}
                className={styles.stageRow}
                data-state={state}
                dir={dir}
                onClick={() => setView("stage")}
              >
                <span className={styles.num}>{state === "done" ? <Check /> : one.n}</span>
                <span className={styles.tx}>
                  <b>{s.stageTitle(one.n, ar ? one.titleAr : one.title)}</b>
                  <small>
                    {s.wordsOf(count, one.words.length)}
                    {!one.free && !canPremium ? ` · ${s.premium}` : ""}
                  </small>
                </span>
                <span className={styles.pc}>{pctText(coverageAfterStage(one.n, wordsRoad))}</span>
              </Link>
            );
          })}
          <button type="button" className={styles.again} onClick={() => setPlacing(true)}>
            {s.placeAgain}
          </button>
        </div>
      ) : (
        <>
          {road}
          <div className={styles.legend} dir={dir}>
            <span>
              <i style={{ background: "var(--c-ok)" }} />
              {s.legendDone}
            </span>
            <span>
              <i style={{ background: "var(--c-auto)", outline: "2px dashed var(--c-ok)" }} />
              {s.legendAuto}
            </span>
            <span>
              <i style={{ background: "var(--c-blue)" }} />
              {s.legendNow}
            </span>
            <span>
              <i style={{ background: "var(--c-next)" }} />
              {s.legendNext}
            </span>
          </div>
          <p className={styles.legend} dir={dir}>
            {s.understand(pctText(coverage))}
          </p>
        </>
      )}

      {freeView !== null && <FreeViewSwitch on={freeView} to="core" />}

      {picked && (
        <CoreSheet
          view={picked}
          part={stage.parts[picked.set.part - 1]!}
          completed={completed}
          free={free}
          onClose={() => setPicked(null)}
        />
      )}

      {testing && (
        <LevelTestHost
          startingLevel={startingLevel}
          progress={progress}
          onClose={(passed) => {
            setTesting(false);
            if (passed === null) return;
            setPickedBox(null);
            router.replace(stageHref(Math.min(last, passed + 1)), { scroll: false });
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
                setLocal({ offered: true });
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
                setLocal({ offered: true });
                setAsking(false);
              }}
            >
              {s.placeNo}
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
            void startFree(passed).finally(() => setPlacing(false));
          }}
          onClose={() => setPlacing(false)}
          onDone={(passed) => {
            keepResult(passed);
            setPlacing(false);
            setView("stage");
            router.replace(stageHref(Math.min(last, passed + 1)), { scroll: false });
          }}
        />
      )}

      {finish && (
        <CoreFinish
          stage={finish.stage}
          before={finish.before}
          after={finish.after}
          onClose={() => {
            setFinished(finish.stage);
            setFinish(null);
          }}
        />
      )}
      {jumps.dialogs}
    </div>
  );
}
