"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useUpgradeSwap } from "@/components/billing/use-upgrade-swap";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { upgradePhase } from "@/lib/billing/upgrade-swap";
import { loadPartWordsAction, type PartWord } from "@/lib/home-maps/part-words-action";
import { wordsPathStrings, type WordsPathStrings } from "@/lib/home-maps/path-strings";
import { partProgress, splitParts, type PartProgress } from "@/lib/word-ladder/parts";
import { spineColor } from "@/lib/words-banner/colors";
import type { WordGroupSummary } from "@/types/word-lists";

import { MapIcon } from "./icons";
import { partHref, stopHref, type MapItem, type StopState } from "./path-items";
import styles from "./words-path.module.css";

/*
 * The phone's words path as a winding road (permission wordsPathV2), after option A of
 * reports/words-path-mockup-2026-12-16/index.html: a banner in the topic's colour, then one place a
 * row on a road that sways left and right, lit green up to where the learner is. Positions are in a
 * 342-wide frame laid over the column, as on the older map.
 */

export const WIDTH = 342;
export const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;
/** The road's sway, one step a row (from the mock-up's 0 / 78 / 108 in its 359-wide phone). */
export const SWAY = [0, -74, -103, -74, 0, 74, 103, 74];
export const GAP = 120;
/** The part to take now gets more room above it, for its bubble. */
export const NOW_ROOM = 34;
export const FIRST = 46;
/** Seconds a word takes over a round's five steps, for the sheet's «about N minutes». */
const SECONDS_PER_WORD = 40;

/** The attribute the part to take now carries, so the «↑ موضعك» button and the sheet can find it. */
export const NOW_ATTR = "data-wp-now";

type PartState = "done" | "now" | "open" | "locked";

/** What a tap on the road opens a sheet for. */
export type PathTarget =
  | {
      kind: "part";
      group: WordGroupSummary;
      part: PartProgress;
      state: PartState;
      ids: string[];
      /** The grammar stop that opens after this part, if any. */
      opensStop: string | null;
      last: boolean;
      partCount: number;
      stopCount: number;
    }
  | {
      kind: "stop";
      group: WordGroupSummary;
      n: number;
      after: number;
      title: string;
      state: StopState;
    };

/** The part the learner is on, wherever it is. */
export interface MinePlace {
  groupId: string;
  part: number;
}

function partState(part: PartProgress, locked: boolean, now: boolean): PartState {
  if (locked) return "locked";
  if (part.done) return "done";
  return now ? "now" : "open";
}

const Lock = ({ size = 24 }: { size?: number }) => <MapIcon name="lock" size={size} />;

/** One topic: its banner, then its parts and stops on the winding road. */
export function WindingTopic({
  group,
  completed,
  locked,
  currentPart,
  items,
  stopState,
  first = FIRST,
  onPick,
}: {
  group: WordGroupSummary;
  completed: ReadonlySet<string>;
  locked: boolean;
  currentPart: number | null;
  items: MapItem[];
  stopState: (item: Extract<MapItem, { kind: "stop" }>) => StopState;
  /** Where its first part stands under the banner. */
  first?: number;
  onPick: (target: PathTarget) => void;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const parts = partProgress(group.wordIds, completed);
  const split = splitParts(group.wordIds);
  const finished = parts.filter((part) => part.done).length;
  const all = parts.length > 0 && finished === parts.length;
  const stopCount = items.filter((item) => item.kind === "stop").length;
  const support = group.supportTitle ?? (locale === "ar" ? group.titleAr : undefined);

  let y = first - GAP;
  const places = items.map((item, index) => {
    const now = item.kind === "part" && !locked && currentPart === parts[item.index]!.number;
    y += GAP + (now ? NOW_ROOM : 0);
    return { x: WIDTH / 2 + SWAY[index % SWAY.length]!, y };
  });
  const height = (places.at(-1)?.y ?? 0) + 62;
  /** A stretch of road is lit once the place it leaves is behind the learner. */
  const passed = (item: MapItem) =>
    !locked &&
    (item.kind === "part" ? parts[item.index]!.done : Boolean(parts[item.after - 1]?.done));

  const line = locked
    ? s.lockedLine(parts.length, stopCount)
    : all
      ? s.topicDone
      : s.partOfTopic(currentPart ?? Math.min(parts.length, finished + 1), parts.length);

  return (
    <section
      className={styles.topic}
      style={{ "--tc": spineColor(group.title, group.level) } as CSSProperties}
    >
      <header className={styles.unit} data-locked={locked ? "" : undefined} dir={dir}>
        {locked && <span className={styles.chip}>{s.premium}</span>}
        <span className={styles.cover}>
          <TopicPicture
            topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
          />
        </span>
        <div className={styles.unitText}>
          <b dir="ltr">{group.title}</b>
          <small>
            {locked && <Lock size={12} />}
            <bdi>{line}</bdi>
            {support && support !== group.title && !locked && <span dir="auto"> · {support}</span>}
          </small>
          <span className={styles.bar}>
            <i style={{ width: `${parts.length ? (finished / parts.length) * 100 : 0}%` }} />
          </span>
        </div>
        <Link
          href={locked ? "/upgrade" : `/learn/word-lists/${group.id}`}
          prefetch={false}
          className={styles.unitGo}
          aria-label={locked ? s.premium : s.wordList}
        >
          {locked ? <Lock size={18} /> : <MapIcon name="words" size={20} />}
        </Link>
      </header>

      <div className={styles.road} style={{ height }}>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {places.slice(1).map((to, index) => {
            const from = places[index]!;
            const mid = (from.y + to.y) / 2;
            return (
              <path
                key={index}
                d={`M${from.x} ${from.y}C${from.x} ${mid} ${to.x} ${mid} ${to.x} ${to.y}`}
                className={styles.track}
                data-lit={passed(items[index]!) ? "" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {items.map((item, at) => {
          const { x, y } = places[at]!;
          if (item.kind === "stop") {
            const state = locked ? "off" : stopState(item);
            const right = x < WIDTH / 2;
            return (
              <span key={`stop-${item.n}`}>
                <button
                  type="button"
                  className={styles.stop}
                  data-state={state}
                  style={{ left: pct(x), top: y }}
                  aria-label={`${s.stopTitle}: ${item.stop.title}`}
                  onClick={() =>
                    onPick({
                      kind: "stop",
                      group,
                      n: item.n,
                      after: item.after,
                      title: item.stop.title,
                      state,
                    })
                  }
                >
                  <span>Aa</span>
                </button>
                <span
                  className={styles.stopLabel}
                  data-side={right ? "right" : "left"}
                  style={
                    right
                      ? { left: `calc(${pct(x)} + 38px)`, top: y }
                      : { right: `calc(${pct(WIDTH - x)} + 38px)`, top: y }
                  }
                  aria-hidden="true"
                  dir={dir}
                >
                  <b dir="ltr">{item.stop.title}</b>
                  {state === "done"
                    ? `${s.stopTitle} ✓`
                    : state === "off"
                      ? s.stopAfter(item.after)
                      : s.stopTitle}
                </span>
              </span>
            );
          }
          const part = parts[item.index]!;
          const now = !locked && currentPart === part.number;
          const state = partState(part, locked, now);
          const next = items[at + 1];
          const pick = () =>
            onPick({
              kind: "part",
              group,
              part,
              state,
              ids: split[item.index] ?? [],
              opensStop: next?.kind === "stop" ? next.stop.title : null,
              last: item.index === parts.length - 1,
              partCount: parts.length,
              stopCount,
            });
          const label =
            state === "done"
              ? `${s.part(part.number)}: ${s.finished(part.met, part.total)}`
              : state === "locked"
                ? `${s.part(part.number)}: ${s.premiumTitle}`
                : `${s.part(part.number)}: ${s.wordsCount(part.total)}`;
          return (
            <span key={part.number}>
              <button
                type="button"
                className={styles.node}
                data-state={state}
                style={{ left: pct(x), top: y }}
                aria-label={label}
                onClick={pick}
                {...(now ? { [NOW_ATTR]: String(part.number) } : {})}
              >
                {state === "done" ? (
                  <MapIcon name="check" size={30} />
                ) : state === "locked" ? (
                  <Lock />
                ) : state === "now" ? (
                  <>
                    <span className={styles.face}>
                      <TopicPicture
                        topic={{
                          title: group.title,
                          level: group.level,
                          coverUrl: group.coverUrl ?? null,
                        }}
                      />
                    </span>
                    <span className={styles.badge}>{part.number}</span>
                  </>
                ) : (
                  part.number
                )}
              </button>
              {now && (
                <span className={styles.bubble} style={{ left: pct(x), top: y - 58 }} dir={dir}>
                  {part.met > 0 ? s.goOn : s.start}
                  <small>{s.partWords(part.number, part.total)}</small>
                </span>
              )}
            </span>
          );
        })}
      </div>
    </section>
  );
}

/**
 * The «↑ موضعك» button: shown while the part to take now is off screen, it brings it back. The first
 * time the road is drawn it also scrolls down to that part when it sits under the fold.
 */
export function JumpToMine({ part }: { part: number | null }) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const [away, setAway] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    if (part === null) return;
    const node = document.querySelector<HTMLElement>(`[${NOW_ATTR}]`);
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!landed) {
      landed = true;
      if (node.getBoundingClientRect().top > window.innerHeight - 120)
        node.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    }
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry || entry.isIntersecting || node.offsetParent === null) setAway(null);
      else setAway(entry.boundingClientRect.top < 0 ? "up" : "down");
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, [part]);

  if (part === null || !away) return null;
  return (
    <button
      type="button"
      className={styles.jump}
      dir={locale === "ar" ? "rtl" : "ltr"}
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document
          .querySelector(`[${NOW_ATTR}]`)
          ?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
      }}
    >
      {away === "up" ? "↑" : "↓"} {s.jump(part)}
    </button>
  );
}

/** The road scrolls down to the learner's part by itself once per page, not at every level switch. */
let landed = false;

/** Words read once per part while the page is open. */
const wordsCache = new Map<string, Promise<PartWord[]>>();
function partWords(groupId: string, ids: string[]): Promise<PartWord[]> {
  const key = `${groupId}:${ids.join(",")}`;
  let found = wordsCache.get(key);
  if (!found) {
    found = loadPartWordsAction(groupId, ids).catch(() => []);
    wordsCache.set(key, found);
    // A failed read is tried again at the next opening.
    void found.then((words) => {
      if (words.length === 0) wordsCache.delete(key);
    });
  }
  return found;
}

function say(word: PartWord) {
  if (word.audioUrl) {
    void new Audio(word.audioUrl).play().catch(() => undefined);
    return;
  }
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word.word);
  utterance.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function Words({
  target,
  s,
  ticked,
}: {
  target: Extract<PathTarget, { kind: "part" }>;
  s: WordsPathStrings;
  ticked: boolean;
}) {
  const [words, setWords] = useState<PartWord[] | null>(null);
  useEffect(() => {
    let live = true;
    void partWords(target.group.id, target.ids).then((found) => live && setWords(found));
    return () => {
      live = false;
    };
  }, [target]);
  if (words && words.length === 0) return null;
  return (
    <div className={styles.words} dir="ltr" aria-busy={words === null}>
      {(words ?? target.ids.map((id) => ({ id, word: "", audioUrl: null }))).map((word) =>
        word.word ? (
          <button
            key={word.id}
            type="button"
            data-ok={ticked ? "" : undefined}
            onClick={() => say(word)}
            aria-label={s.listen(word.word)}
          >
            <i aria-hidden="true">{ticked ? "✓" : "♪"}</i>
            {word.word}
          </button>
        ) : (
          <span key={word.id} data-wait="" />
        ),
      )}
    </div>
  );
}

/** The sheet a tap on the road opens before anything starts. */
export function PathSheet({
  target,
  mine,
  onMine,
  onClose,
}: {
  target: PathTarget;
  mine: MinePlace | null;
  /** The words road's own way back to the learner's place; absent, it is brought to the middle of the screen. */
  onMine?: () => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const close = useRef<HTMLButtonElement>(null);
  const swap = useUpgradeSwap(onClose);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      // The upgrade pop-up took this sheet's place: the focus is its own now.
      if (upgradePhase() !== "open") before?.focus?.({ preventScroll: true });
    };
    // A sheet is opened afresh for every place, so this runs once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { group } = target;
  const mineHere = document.querySelector(`[${NOW_ATTR}]`);
  const toMine = () => {
    onClose();
    if (onMine) return onMine();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    mineHere?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  };
  /** «Go to your place»: scrolls to it when it is on this page, else opens it. */
  const mineButton = mine ? (
    mineHere ? (
      <button type="button" className={styles.btn} data-tone="blue" onClick={toMine}>
        {s.goToMine(mine.part)}
      </button>
    ) : (
      <Link
        href={partHref(mine.groupId, mine.part)}
        prefetch={false}
        className={styles.btn}
        data-tone="blue"
      >
        {s.goToMine(mine.part)}
      </Link>
    )
  ) : null;

  const cover = (dim = false) => (
    <span className={styles.sheetCover} data-dim={dim ? "" : undefined}>
      <TopicPicture
        topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
      />
    </span>
  );

  let head: { title: ReactNode; sub: string; art: ReactNode };
  let body: ReactNode;

  if (target.kind === "stop") {
    const done = target.state === "done";
    const off = target.state === "off";
    head = {
      art: (
        <span className={styles.sheetStop} data-state={target.state}>
          Aa
        </span>
      ),
      title: s.stopTitle + (done ? " ✓" : ""),
      sub: target.title,
    };
    body = (
      <>
        <p className={styles.why} data-tone="grey">
          {done ? s.stopDone : off ? s.stopAfter(target.after) : s.stopNote}
        </p>
        {off ? (
          mineButton
        ) : (
          <Link
            href={stopHref(group.id, target.n)}
            prefetch={false}
            className={styles.btn}
            data-tone={done ? "green" : "blue"}
          >
            {done ? s.againStop : s.openStop}
          </Link>
        )}
        <button type="button" className={styles.quiet} onClick={onClose}>
          {s.back}
        </button>
      </>
    );
  } else {
    const { part, state } = target;
    // A part not reached yet, while the learner has a place of their own: offer that place first.
    const ahead = state === "open" && part.met === 0 && mine !== null;
    if (state === "locked") {
      head = {
        art: cover(true),
        title: s.premiumTitle,
        sub: `${group.title} · ${s.part(part.number)}`,
      };
      body = (
        <>
          <div className={styles.meta}>
            {s.premiumFacts(group.wordCount, target.partCount, target.stopCount).map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
          <p className={styles.why} data-tone="violet">
            {s.premiumNote}
          </p>
          <Link href="/upgrade" prefetch={false} className={styles.btn} data-tone="blue">
            {s.learnPremium}
          </Link>
          <button type="button" className={styles.quiet} onClick={onClose}>
            {mine ? s.backToMine : s.back}
          </button>
        </>
      );
    } else if (state === "done") {
      head = {
        art: cover(),
        title: `${s.part(part.number)} ✓`,
        sub: `${group.title} · ${s.finished(part.met, part.total)}`,
      };
      body = (
        <>
          <Words target={target} s={s} ticked />
          <p className={styles.why} data-tone="grey">
            {s.reviewNote}
          </p>
          <Link
            href={partHref(group.id, part.number)}
            prefetch={false}
            className={styles.btn}
            data-tone="green"
          >
            {s.review}
          </Link>
          <button type="button" className={styles.quiet} onClick={onClose}>
            {s.back}
          </button>
        </>
      );
    } else if (ahead) {
      head = {
        art: cover(),
        title: s.part(part.number),
        sub: `${group.title} · ${s.notReached(part.total)}`,
      };
      body = (
        <>
          <div className={styles.words} data-blur="" aria-hidden="true" dir="ltr">
            {target.ids.map((id) => (
              <span key={id}>
                <i>?</i>••••••
              </span>
            ))}
          </div>
          <p className={styles.why} data-tone="grey">
            {s.orderNote(mine.part)}
          </p>
          {mineButton}
          <Link
            href={partHref(group.id, part.number)}
            prefetch={false}
            className={styles.btn}
            data-tone="outline"
          >
            {s.startAnyway(part.number)}
          </Link>
        </>
      );
    } else {
      const minutes = Math.max(1, Math.round((part.total * SECONDS_PER_WORD) / 60));
      head = {
        art: cover(),
        title: `${group.title} · ${s.part(part.number)}`,
        sub: s.partOf(part.number, target.partCount),
      };
      body = (
        <>
          <Words target={target} s={s} ticked={false} />
          <div className={styles.meta}>
            <span>{s.minutes(minutes)}</span>
            <span>{s.wordsCount(part.total)}</span>
            <span>{s.stepsPerWord}</span>
          </div>
          <ol className={styles.steps}>
            {s.steps.map((step, index) => (
              <li key={step}>
                <i aria-hidden="true">{["Aa", "≡", "a·b", "♪", "⌨"][index]}</i>
                {step}
              </li>
            ))}
          </ol>
          <p className={styles.why} data-tone="green">
            {target.opensStop
              ? s.opensStop(target.opensStop)
              : target.last
                ? s.lastPart(group.title)
                : s.streak}
          </p>
          <Link
            href={partHref(group.id, part.number)}
            prefetch={false}
            className={styles.btn}
            data-tone="blue"
          >
            {part.met > 0 ? s.goOnPart(part.number) : s.startPart(part.number)}
          </Link>
          <button type="button" className={styles.quiet} onClick={onClose}>
            {s.notNow}
          </button>
        </>
      );
    }
  }

  return (
    <>
      <LockBodyScroll />
      <div className={styles.veil} data-swap={swap} onClick={onClose} />
      <div
        className={styles.sheet}
        data-swap={swap}
        role="dialog"
        aria-modal="true"
        aria-label={typeof head.title === "string" ? head.title : group.title}
        dir={dir}
      >
        <span className={styles.grab} aria-hidden="true" />
        <button
          ref={close}
          type="button"
          className={styles.close}
          aria-label={s.close}
          onClick={onClose}
        >
          <MapIcon name="close" size={18} />
        </button>
        <div className={styles.sheetHead}>
          {head.art}
          <div>
            <b>{head.title}</b>
            <small dir="auto">{head.sub}</small>
          </div>
        </div>
        {body}
      </div>
    </>
  );
}
