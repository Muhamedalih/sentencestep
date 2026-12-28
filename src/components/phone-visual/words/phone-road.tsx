"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import type { WordsDeskProps } from "@/components/core-1000/desk/desk-slot";
import { Flame } from "@/components/core-1000/desk/flame";
import { useDeskPlan } from "@/components/core-1000/desk/use-desk-plan";
import { FreeViewSwitch } from "@/components/core-1000/free-start";
import { PartListSheet } from "@/components/core-1000/road-sheets";
import { RoadSources } from "@/components/core-1000/road-sources";
import { useRoad } from "@/components/core-1000/use-road";
import {
  useFinalStrings,
  usePhoneRoadStrings,
  useRoadStrings,
} from "@/components/core-1000/use-road-strings";
import { useRoadTests } from "@/components/core-1000/use-road-tests";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { checkText } from "@/components/words-final/check-text";
import { useLocale } from "@/components/providers/locale-provider";
import { LevelInfo, LevelTabs } from "@/components/road-jump/levels";
import { useRoadJumps } from "@/components/road-jump/use-road-jumps";
import {
  coverageAfterStage,
  coverageOf,
  isPartFree,
  isSetFree,
  knownInStage,
} from "@/lib/core-1000/model";
import type { CorePart } from "@/lib/core-1000/model";
import { boxOfStage, learnedOnRoad } from "@/lib/core-1000/one-road";
import { EXTRA_HREF, MINE_HREF } from "@/lib/words-final/places";

import { PvIcon } from "../icons";
import { PvLink } from "../pv-link";
import { RoadDock } from "./road-dock";
import { layoutPhoneStage, stageNodes, type PhoneNode, type PhoneStage } from "./road-layout";
import { FoldedStage, OpenStage, type StageLook } from "./road-stage";
import styles from "./road.module.css";
import { useHop } from "./use-hop";

/** The two lines pinned over the road: the section's tabs and «Stage 4 of 10». */
const PINNED = 94;
/** The bottom bar under the guide. */
const BAR = 67;
/** After opening, how long a scroll nobody made (the browser putting an old one back) is undone. */
const HOLD_MS = 1500;

const onPhone = () => window.matchMedia("(max-width: 767.98px)").matches;

/**
 * The words road as a phone's own page (permission phoneVisual), after
 * reports/site-visual-mobile-v2-2026-12-23.html: one ground, each part's drawing a round landmark, the
 * learner's stage open and the other nine folded to a row each, one slim line for the stage on screen, and
 * the guide in thumb's reach above the bottom bar with today's three steps and one button. A place touched
 * on the road is shown in the guide. It opens on the learner's own place.
 */
export function PhoneWordsRoad({
  groups,
  isPremiumUser,
  wordStops,
  stopExamples,
  freeView,
  startingLevel,
}: WordsDeskProps) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const ar = locale === "ar";
  const s = usePhoneRoadStrings();
  const r = useRoadStrings();
  const wordsRoad = useWordsRoad();
  const own = useRoad({ groups, isPremiumUser, wordStops, startingLevel });
  const { progress, mine, mineN, plan, studied, free } = own;
  const { isLoaded, known, local } = progress;
  const { day, today, plan: full, isLocked, examFirst } = useDeskPlan(own);
  const tests = useRoadTests({
    road: own,
    startingLevel,
    freeView,
    offerHere: onPhone,
    hold: examFirst,
  });
  const turn = today.steps[today.at] ?? null;
  const rule = turn?.kind === "rule" ? turn.stop! : null;
  const checkNow = turn?.kind === "check" ? turn.check! : null;
  const fresh = studied.size === 0 && local.passed === 0 && progress.completed.size === 0;

  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const jumps = useRoadJumps({
    progress,
    mine,
    premium: isPremiumUser,
    canStudy: mine !== null && (isSetFree(wordsRoad, mine) || isPremiumUser),
    root,
    finishedNow: tests.finished,
    quiet: tests.finishing,
  });
  const elsewhere = jumps.open && jumps.view !== jumps.own;

  const page = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement | null>(null);
  const setWorld = useCallback((element: HTMLDivElement | null) => {
    world.current = element;
    setRoot(element);
  }, []);
  const dock = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [listed, setListed] = useState<CorePart | null>(null);
  // Stages opened or folded by hand; the learner's own stage is always open.
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
  const [seen, setSeen] = useState<number | null>(null);
  const [away, setAway] = useState<"up" | "down" | null>(null);

  useLayoutEffect(() => {
    const element = page.current;
    if (!element) return;
    const read = () => setWidth(element.clientWidth);
    const watch = new ResizeObserver(read);
    watch.observe(element);
    read();
    return () => watch.disconnect();
  }, []);

  // The exam of a finished stage stands in that stage, one before the learner's own (and in another level's
  // list of stages after a level's last one: they stay at their set then).
  const checkStage = checkNow?.check.stage ?? null;
  const checkSeen =
    checkStage !== null && (!jumps.open || boxOfStage(checkStage, wordsRoad) === jumps.own);
  const hereN = checkSeen ? checkStage : mineN;
  const checkKey = checkSeen ? checkNow!.key : null;
  const at = useMemo(() => ({ set: mine, stop: rule, check: checkKey }), [mine, rule, checkKey]);
  const stages = useMemo<(PhoneStage | null)[] | null>(
    () =>
      full && width > 0
        ? full.map((one) =>
            one.stage.n === mineN || one.stage.n === hereN || opened.has(one.stage.n)
              ? layoutPhoneStage(one, at, width, one.stage.n === full.length)
              : null,
          )
        : null,
    [full, width, mineN, hereN, opened, at],
  );
  const now = useMemo<PhoneNode | null>(
    () => stages?.[hereN - 1]?.nodes.find((node) => node.state === "now") ?? null,
    [stages, hereN],
  );
  const picked = useMemo(() => {
    if (!full || !sel) return null;
    const stage = full[Number(sel.split("-")[0]) - 1];
    return stage ? (stageNodes(stage, at).find((node) => node.key === sel) ?? null) : null;
  }, [full, sel, at]);

  const lookOf = (n: number): StageLook => {
    const stage = wordsRoad.stages[n - 1]!;
    if (n === mineN) return "now";
    if (knownInStage(stage, known) === stage.words.length)
      return knownInStage(stage, studied) === stage.words.length ? "done" : "skip";
    return !stage.free && !isPremiumUser ? "premium" : "later";
  };

  /* ---------- where the page stands ---------- */

  // The guide's height while it holds the plan: its small form must not move the line it is judged by.
  const dockHeight = useRef(150);
  const room = useCallback(() => window.innerHeight - PINNED - BAR - dockHeight.current, []);
  const homeOf = useCallback((): number | null => {
    const spot = world.current?.querySelector<HTMLElement>("[data-now]");
    const stage = spot?.closest<HTMLElement>("[data-stage]");
    if (!spot || !stage) return null;
    const top = (element: HTMLElement) =>
      element.getBoundingClientRect().top + window.scrollY - PINNED;
    const height = room();
    const y = top(spot) + spot.offsetHeight / 2;
    // Permission wordsJumps: the levels stand on top, and stay in view while the learner's set does.
    if (jumps.open && y + spot.offsetHeight / 2 < PINNED + height) return 0;
    const before = stage.previousElementSibling as HTMLElement | null;
    const inStage = y - top(stage);
    if (inStage + (before?.offsetHeight ?? 0) < height * 0.72)
      return Math.max(0, before ? top(before) : 0);
    if (inStage < height * 0.72) return Math.max(0, top(stage));
    return Math.max(0, y - height * 0.6);
  }, [room, jumps.open]);

  const read = useCallback(() => {
    const road = world.current;
    if (!road || road.clientWidth === 0) return;
    const height = room();
    const middle = PINNED + height * 0.45;
    let stage: number | null = null;
    for (const one of road.querySelectorAll<HTMLElement>("[data-stage]")) {
      if (stage !== null && one.getBoundingClientRect().top > middle) break;
      stage = Number(one.dataset.stage);
    }
    setSeen(stage);
    const box = road.querySelector("[data-now]")?.getBoundingClientRect();
    const y = box ? box.top + box.height / 2 : null;
    setAway(y === null ? null : y < PINNED - 20 ? "up" : y > PINNED + height + 20 ? "down" : null);
  }, [room]);

  const touched = useRef(false);
  const landedAt = useRef(0);
  const land = useCallback(() => {
    const home = homeOf();
    if (home === null) return;
    touched.current = false;
    landedAt.current = performance.now();
    window.scrollTo({ top: home, behavior: "instant" });
    read();
  }, [homeOf, read]);

  const ready = stages !== null;
  const nowKey = now?.key ?? null;
  const landed = useRef<string | null>(null);
  useLayoutEffect(() => {
    const at = elsewhere ? `level-${jumps.view}` : `${nowKey}`;
    if (!ready || landed.current === at) return;
    landed.current = at;
    // Another level opens at its beginning.
    if (elsewhere) {
      touched.current = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      read();
    } else land();
  }, [ready, nowKey, land, read, elsewhere, jumps.view]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const home = homeOf();
        if (
          !touched.current &&
          home !== null &&
          performance.now() - landedAt.current < HOLD_MS &&
          Math.abs(window.scrollY - home) > 2
        )
          window.scrollTo({ top: home, behavior: "instant" });
        read();
      });
    };
    const onTouch = () => {
      touched.current = true;
    };
    const kinds = ["touchstart", "pointerdown", "wheel", "keydown"] as const;
    window.addEventListener("scroll", onScroll, { passive: true });
    for (const kind of kinds) window.addEventListener(kind, onTouch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      for (const kind of kinds) window.removeEventListener(kind, onTouch);
    };
  }, [homeOf, read]);

  // The road ends above the guide, whatever the guide holds.
  const small = away !== null && !picked;
  useLayoutEffect(() => {
    const element = dock.current;
    if (!element) return;
    const measure = () => {
      if (!small && !picked) dockHeight.current = element.offsetHeight;
      page.current?.style.setProperty("--dock", `${element.offsetHeight}px`);
    };
    const watch = new ResizeObserver(measure);
    watch.observe(element);
    measure();
    return () => watch.disconnect();
  }, [small, picked, ready]);

  const toMine = useCallback(() => {
    setSel(null);
    const home = homeOf();
    if (home === null) return;
    const far = window.scrollY - home;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // From far away it jumps near first, so the ride back stays short.
    if (!still && Math.abs(far) > 1800)
      window.scrollTo({ top: home + (far > 0 ? 700 : -700), behavior: "instant" });
    window.scrollTo({ top: home, behavior: still ? "instant" : "smooth" });
  }, [homeOf]);

  const onPick = useCallback(
    (key: string) =>
      setSel((was) => (key === was || (key === nowKey && turn?.kind !== "review") ? null : key)),
    [nowKey, turn?.kind],
  );
  const toggle = useCallback((n: number) => {
    setSel(null);
    setOpened((was) => {
      const next = new Set(was);
      if (!next.delete(n)) next.add(n);
      return next;
    });
  }, []);

  useHop(world, ready && day !== undefined ? nowKey : null);

  const learned = learnedOnRoad(progress.completed, studied, groups, wordsRoad);
  const line = seen ?? Math.min(wordsRoad.last, mineN);
  const freeHere = Boolean(
    turn?.set && free && !free.done && free.stage === turn.set.stage && !isLocked(turn.set),
  );
  const kept = day?.final?.kept ?? 0;
  const here = checkNow
    ? checkText(f, checkNow, "").title
    : turn?.kind === "rest"
      ? s.herePremium
      : fresh
        ? s.hereFirst
        : freeHere
          ? s.hereFree
          : s.here;
  // What the place holds (permission wordsFinal): the day's warm-up and the new words, or the stop's.
  const final = day?.final;
  const newWords = turn?.set?.words.filter((word) => !known.has(word.id)).length ?? 0;
  const warm = (turn?.set && final?.warm[turn.set.stage]) || 0;
  const holds = !final
    ? null
    : checkNow
      ? checkNow.check.kind === "stop"
        ? f.stopHolds(checkNow.asks)
        : f.words(checkNow.asks)
      : turn?.set && newWords > 0
        ? warm > 0
          ? f.lessonWarm(warm, newWords)
          : f.lessonFresh(turn.set.index, newWords)
        : null;
  const ownLocked = plan?.[mineN - 1]?.parts.every((part) => part.places.at(-1)!.locked) ?? true;

  return (
    <div ref={page} className={styles.page} aria-label={s.label}>
      <div className={styles.where} aria-live="off">
        <b dir="auto">{s.where(line)}</b>
        {final?.ten && !elsewhere ? (
          <PvLink href={EXTRA_HREF} className={styles.ten} aria-label={f.ten}>
            <bdi>{f.tenShort}</bdi>
          </PvLink>
        ) : (
          <span dir="auto">
            {ar ? wordsRoad.stages[line - 1]!.titleAr : wordsRoad.stages[line - 1]!.title}
          </span>
        )}
        {isLoaded && kept > 0 ? (
          <PvLink href={MINE_HREF} className={styles.kept}>
            <bdi>{f.keptShort(kept)}</bdi>
            <PvIcon name="down" size={15} width={2.6} />
          </PvLink>
        ) : (
          <em dir="auto">
            {isLoaded && (learned > 0 || own.mine?.stage === 1) ? s.total(learned) : ""}
          </em>
        )}
      </div>

      <div ref={setWorld} className={styles.world}>
        {isLoaded && jumps.open && (
          <div className={styles.levels}>
            <LevelTabs
              view={jumps.view}
              own={jumps.own}
              finished={jumps.finished}
              onPick={(box) => {
                setSel(null);
                jumps.setView(box);
              }}
            />
            {elsewhere && (
              <LevelInfo
                view={jumps.view}
                own={jumps.own}
                oneStageLeft={jumps.oneStageLeft}
                onJump={jumps.jumpLevel}
              />
            )}
            {!elsewhere && jumps.notice}
          </div>
        )}
        {full &&
          stages?.map((view, index) => {
            const stage = full[index]!;
            const n = stage.stage.n;
            if (jumps.open && boxOfStage(n, wordsRoad) !== jumps.view) return null;
            const look = lookOf(n);
            const before = n > 1 ? lookOf(n - 1) : null;
            return view ? (
              <OpenStage
                key={n}
                plan={stage}
                view={view}
                before={before}
                width={width}
                selected={sel}
                onPick={onPick}
                onList={setListed}
                here={n === hereN && day !== undefined ? here : null}
                holds={holds}
                note={
                  look === "now"
                    ? fresh
                      ? s.from(stage.stage.words.length)
                      : wordsRoad.german
                        ? s.mine
                        : s.understand(Math.round(coverageOf(known)))
                    : look === "skip"
                      ? s.skipped
                      : look === "done"
                        ? s.done
                        : wordsRoad.german
                          ? s.later(stage.stage.words.length)
                          : s.understandAfter(Math.round(coverageAfterStage(n)))
                }
                action={
                  wordsRoad.german
                    ? null
                    : jumps.open
                      ? look === "now" && !jumps.finished
                        ? { label: s.jump, run: jumps.jumpStage }
                        : null
                      : look === "now"
                        ? fresh
                          ? { label: s.test, run: tests.testAgain }
                          : ownLocked
                            ? null
                            : { label: s.jump, run: () => tests.jump(n) }
                        : look === "skip" && n <= local.passed
                          ? { label: s.check, run: () => tests.check(n) }
                          : null
                }
                onFold={look === "now" || n === hereN ? null : () => toggle(n)}
                flame={
                  now && n === hereN ? (
                    <div
                      className={styles.flame}
                      data-flame=""
                      style={
                        {
                          "--x": `${now.x}px`,
                          "--y": `${now.y + 10}px`,
                        } as CSSProperties
                      }
                    >
                      <Flame face={turn?.kind === "more" ? "happy" : "idle"} />
                    </div>
                  ) : null
                }
              />
            ) : (
              <FoldedStage
                key={n}
                stage={stage.stage}
                look={look}
                before={before}
                onOpen={() => toggle(n)}
              />
            );
          })}
        {plan && (
          <div className={styles.end} dir={ar ? "rtl" : "ltr"}>
            {!jumps.open && !wordsRoad.german && (
              <button type="button" onClick={tests.testAgain}>
                {r.placeAgain}
              </button>
            )}
            {freeView !== null && <FreeViewSwitch on={freeView} to="desk" />}
            <RoadSources className={styles.sources} />
          </div>
        )}
      </div>

      <RoadDock
        ref={dock}
        road={own}
        day={day}
        plan={today}
        fresh={fresh}
        picked={picked}
        away={small ? away : null}
        examples={stopExamples}
        isLocked={isLocked}
        onBack={elsewhere ? () => jumps.setView(jumps.own) : toMine}
        onClose={() => setSel(null)}
      />

      {listed && (
        <PartListSheet
          part={listed}
          studied={studied}
          locked={!isPartFree(wordsRoad.stages[listed.stage - 1]!, listed) && !isPremiumUser}
          onClose={() => setListed(null)}
        />
      )}
      {tests.dialogs}
      {jumps.dialogs}
    </div>
  );
}
