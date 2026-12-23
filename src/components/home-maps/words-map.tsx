"use client";

import { startTransition, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

import { CoreCardSlot } from "@/components/core-1000/core-card-slot";
import { WordsRoad } from "@/components/core-1000/words-road";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useSharedProgress } from "@/components/providers/progress-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { useWordProgress } from "@/hooks/use-word-progress";
import { lockedPress } from "@/lib/billing/locked-press";
import { MAP_LEVELS, mapLevel, type MapLevel } from "@/lib/home-maps/model";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";
import { openPart, partProgress } from "@/lib/word-ladder/parts";
import { spineColor } from "@/lib/words-banner/colors";
import { summarizeBanner, type BannerTopic } from "@/lib/words-banner/summary";
import type { MapWordStop } from "@/lib/word-stops";
import type { MapWordStops } from "@/lib/word-stops/load";
import { readLocalStops, stopKey, type LocalStops } from "@/lib/word-stops/local";
import { wordStopStrings } from "@/lib/word-stops/strings";
import type { WordGroupSummary } from "@/types/word-lists";

import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";
import { useLevelsRow } from "./levels-row";
import { partHref, pathItems, stopHref, type MapItem, type StopState } from "./path-items";
import { JumpToMine, PathSheet, WindingTopic, type PathTarget } from "./words-path";

const WIDTH = 342;
const COLUMNS = 3;
const CELL = WIDTH / COLUMNS;
const SIZE = 86;
const ROW = 128;
/** The roomier path of a topic with grammar stops (permission wordStops). */
const ROOMY_SIZE = 74;
const ROOMY_ROW = 162;
/** The level picked in this tab while the map shows one level at a time (permission wordStops). */
const SHOWN_LEVEL_KEY = "ss.wordsMap.level";
const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;

/** The size of a grammar stop's square (it stands turned, as a diamond), and the half-gap the path keeps from it. */
const STOP = 58;

/** A grammar stop on the path: a turned square with «Aa», its rule under it and what it is now. */
function StopNode({
  topicId,
  item,
  state,
  x,
  y,
}: {
  topicId: string;
  item: Extract<MapItem, { kind: "stop" }>;
  state: StopState;
  x: number;
  y: number;
}) {
  const { locale } = useLocale();
  const s = wordStopStrings(locale);
  const chip =
    state === "done"
      ? s.done
      : state === "skipped"
        ? s.skipped
        : state === "off"
          ? s.afterPart(item.after)
          : s.ready;
  const face = (
    <>
      <span className={styles.stopShape} />
      <span className={styles.stopMark}>Aa</span>
    </>
  );
  const place = { left: pct(x), top: y, width: STOP, height: STOP };
  return (
    <span>
      {state === "off" ? (
        <span
          className={styles.wordStop}
          data-state={state}
          style={place}
          role="img"
          aria-label={`${s.stop(item.stop.title)}: ${chip}`}
        >
          {face}
        </span>
      ) : (
        <Link
          href={stopHref(topicId, item.n)}
          prefetch={false}
          className={styles.wordStop}
          data-state={state}
          style={place}
          aria-label={`${s.stop(item.stop.title)}: ${chip}`}
        >
          {face}
        </Link>
      )}
      <span
        className={styles.stopLabel}
        data-state={state}
        style={{ left: pct(x), top: y + STOP / 2 + 4 }}
        aria-hidden="true"
      >
        <b dir="ltr">{item.stop.title}</b>
        <i dir={locale === "ar" ? "rtl" : "ltr"}>{chip}</i>
      </span>
    </span>
  );
}

function PartRing({ ratio }: { ratio: number }) {
  const radius = SIZE / 2 - 3;
  const length = 2 * Math.PI * radius;
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
      <circle
        cx={SIZE / 2}
        cy={SIZE / 2}
        r={radius}
        fill="none"
        stroke="var(--m-ring)"
        strokeWidth="5"
      />
      {ratio > 0 && (
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={radius}
          fill="none"
          stroke={ratio >= 1 ? "var(--m-ok)" : "var(--m-blue)"}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${(length * Math.min(1, ratio)).toFixed(1)} ${length.toFixed(1)}`}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      )}
    </svg>
  );
}

/** A topic: its name, then its numbered parts as large circles, three to a row, the path turning back at each row's end. */
function Topic({
  group,
  completed,
  locked,
  currentPart,
  stops,
  metRules,
  local,
  onPick,
}: {
  group: WordGroupSummary;
  completed: ReadonlySet<string>;
  locked: boolean;
  /** The part to take now, when this is the topic to go on with. */
  currentPart: number | null;
  /** Its grammar stops (permission wordStops); none drawn when absent. */
  stops?: readonly MapWordStop[];
  metRules?: ReadonlySet<string>;
  local?: LocalStops;
  /** Permission wordsPathV2: the topic as a winding road whose places open a sheet. */
  onPick?: (target: PathTarget) => void;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const parts = partProgress(group.wordIds, completed);
  const finished = parts.filter((part) => part.done).length;
  const all = parts.length > 0 && finished === parts.length;
  const items = pathItems(parts.length, stops);
  const stopState = (item: Extract<MapItem, { kind: "stop" }>): StopState => {
    const key = stopKey(group.id, item.n);
    if (metRules?.has(item.stop.ruleId) || local?.done.includes(key)) return "done";
    if (locked || !parts[item.after - 1]?.done) return "off";
    return local?.skipped.includes(key) ? "skipped" : "ready";
  };
  /** The path beyond an item is lit once the item is behind the learner. */
  const passed = (item: MapItem) =>
    item.kind === "part" ? parts[item.index]!.done : Boolean(parts[item.after - 1]?.done);
  if (onPick)
    return (
      <WindingTopic
        group={group}
        completed={completed}
        locked={locked}
        currentPart={currentPart}
        items={items}
        stopState={stopState}
        onPick={onPick}
      />
    );
  // With the grammar stops the path is roomier, as on the series map: smaller pictures, taller rows.
  const roomy = Boolean(stops);
  const size = roomy ? ROOMY_SIZE : SIZE;
  const rowHeight = roomy ? ROOMY_ROW : ROW;
  const places = items.map((_item, index) => {
    const row = Math.floor(index / COLUMNS);
    const step = index % COLUMNS;
    return {
      row,
      x: (row % 2 ? COLUMNS - 1 - step : step) * CELL + CELL / 2,
      y: row * rowHeight + size / 2 + 6,
    };
  });
  const rows = items.length > 0 ? places[places.length - 1]!.row + 1 : 0;
  const height = rows * rowHeight + 6;
  const support = group.supportTitle ?? (locale === "ar" ? group.titleAr : undefined);

  return (
    <section className={styles.topic} data-locked={locked ? "" : undefined}>
      <header>
        <b>{group.title}</b>
        {support && support !== group.title && <span dir="auto">{support}</span>}
        <i data-done={all ? "" : undefined}>
          {locked ? (
            <>
              <MapIcon name="lock" size={15} />
              <span className="sr-only">{s.locked}</span>
            </>
          ) : all ? (
            <>
              <MapIcon name="check" size={15} />
              <bdi>{s.partDone}</bdi>
            </>
          ) : (
            <bdi dir="ltr">
              {finished} / {parts.length}
            </bdi>
          )}
        </i>
      </header>
      <div className={styles.map} style={{ height }}>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {places.slice(1).map((next, index) => {
            const from = places[index]!;
            const edge = size / 2 + 7;
            let d: string;
            if (next.row === from.row) {
              const way = next.x > from.x ? 1 : -1;
              d = `M${from.x + way * edge} ${from.y}H${next.x - way * edge}`;
            } else {
              const way = from.row % 2 ? -1 : 1;
              const out = from.x + way * (CELL / 2 + 8);
              d = `M${from.x + way * (size / 2 + 4)} ${from.y + 12}C${out} ${from.y + 26} ${out} ${next.y - 26} ${from.x + way * (size / 2 + 4)} ${next.y - 12}`;
            }
            return (
              <path
                key={index}
                d={d}
                fill="none"
                stroke={
                  passed(items[index]!) ? (all ? "var(--m-ok)" : "var(--m-blue)") : "var(--m-dots)"
                }
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="1 7"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {items.map((item, at) => {
          const { x, y } = places[at]!;
          if (item.kind === "stop")
            return (
              <StopNode
                key={`stop-${item.n}`}
                topicId={group.id}
                item={item}
                state={stopState(item)}
                x={x}
                y={y}
              />
            );
          const part = parts[item.index]!;
          const now = currentPart === part.number;
          const quiet = locked || (part.met === 0 && !now);
          const line = part.done
            ? s.partDone
            : part.met > 0
              ? s.partOf(part.met, part.total)
              : s.words(part.total);
          return (
            <span key={part.number}>
              <Link
                href={partHref(group.id, part.number)}
                {...lockedPress(locked, `/learn/word-lists/${group.id}`, group.title)}
                prefetch={false}
                className={styles.node}
                data-off={quiet ? "" : undefined}
                style={{ left: pct(x), top: y, width: size, height: size }}
                aria-label={`${group.title}, ${s.part(part.number)}: ${locked ? s.locked : line}`}
              >
                <PartRing ratio={part.met / part.total} />
                <span className={styles.pic}>
                  <TopicPicture
                    topic={{
                      title: group.title,
                      level: group.level,
                      coverUrl: group.coverUrl ?? null,
                    }}
                  />
                </span>
                <span
                  className={styles.number}
                  data-state={part.done ? "done" : now ? "now" : undefined}
                >
                  {part.number}
                </span>
                {now && <em className={styles.pill}>{s.today}</em>}
              </Link>
              <span
                className={styles.partLabel}
                dir={dir}
                style={{ left: pct(x), top: y + size / 2 + 8 }}
                aria-hidden="true"
              >
                {line}
              </span>
            </span>
          );
        })}
      </div>
    </section>
  );
}

/** A begun topic as a book on the box's shelf: the further along, the taller. */
function Book({ topic }: { topic: BannerTopic }) {
  return (
    <div
      className={styles.book}
      style={{
        background: spineColor(topic.title, topic.level),
        height: Math.round(78 + 44 * topic.ratio),
      }}
    >
      <span>{topic.title}</span>
    </div>
  );
}

/**
 * The words half of the phone's Home (permission phoneTwoMaps): the small green box with the number of
 * words learned and the book shelf, then every topic of the three levels in one map, each cut into
 * numbered parts of four words (three where needed) (see word-ladder/parts.ts). A part opens as one round. It is drawn from
 * the topic list Home already has and the learner's finished words, so nothing else is read.
 */
export function WordsMap(props: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  wordStops?: MapWordStops | null;
  freeView?: boolean | null;
  startingLevel?: number | null;
}) {
  const { rollouts } = useFeatures();
  // «الأساس» and the topics as one road (permission wordsOneRoad, on top of core1000).
  if (rollouts.wordsOneRoad && rollouts.core1000) return <WordsRoad {...props} />;
  return <TopicsMap {...props} />;
}

function TopicsMap({
  groups,
  isPremiumUser,
  wordStops,
}: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  /**
   * The grammar stops and one level at a time (permission wordStops): the level boxes show one level's
   * topics (the learner's own level first) instead of scrolling to it, and each topic has a stop after
   * every two parts. Absent, the map is as it was.
   */
  wordStops?: MapWordStops | null;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  // Permission homeBanners: the green box and the level row as one coloured banner.
  const { rollouts } = useFeatures();
  const duo = rollouts.homeBanners;
  // Permission wordsPathV2: the winding road, and the sheet a tap on it opens.
  const road = rollouts.wordsPathV2;
  const [target, setTarget] = useState<PathTarget | null>(null);
  const [pickingState, setPicking] = useState(false);
  // Permission homeChapters: the level row in the banner is open unless folded on this phone.
  const row = useLevelsRow(Boolean(duo && rollouts.homeChapters));
  const picking = row.on ? row.open : pickingState;
  const { startingLevel } = useSharedProgress();
  // Starts from the words this tab already read, so coming back to Home draws the map at once.
  const { isLoaded, completedWordIds } = useWordProgress({ fromSession: true });
  const completed = useMemo(() => new Set(completedWordIds), [completedWordIds]);
  const summary = useMemo(
    () => summarizeBanner(groups, completedWordIds, isPremiumUser, { startingLevel }),
    [groups, completedWordIds, isPremiumUser, startingLevel],
  );
  const levels = useMemo(
    () =>
      MAP_LEVELS.map((level) => {
        const own = groups
          .filter((group) => Math.min(3, Math.max(1, group.level)) === level)
          .sort((a, b) => a.level - b.level || a.order - b.order);
        return {
          level,
          groups: own,
          total: own.reduce((n, group) => n + group.wordCount, 0),
          met: own.reduce(
            (n, group) => n + group.wordIds.filter((id) => completed.has(id)).length,
            0,
          ),
        };
      }).filter((one) => one.groups.length > 0),
    [groups, completed],
  );
  const finishedParts = useMemo(
    () =>
      groups.reduce(
        (n, group) => n + partProgress(group.wordIds, completed).filter((part) => part.done).length,
        0,
      ),
    [groups, completed],
  );

  const goOnId = summary.resumeId ?? summary.startId;
  const goOn = groups.find((group) => group.id === goOnId) ?? null;
  const goOnPart = goOn ? openPart(goOn.wordIds, completed) : null;

  const oneLevel = Boolean(wordStops);
  const metRules = useMemo(() => new Set(wordStops?.met ?? []), [wordStops]);
  // What this browser remembers of the stops (skipped, finished here), read after the first paint.
  const [local, setLocal] = useState<LocalStops>({ done: [], skipped: [] });
  useEffect(() => {
    if (oneLevel) setLocal(readLocalStops());
  }, [oneLevel]);
  // One level at a time: the one picked in this tab, else the learner's own.
  const [shown, setShown] = useState<MapLevel>(() => {
    try {
      const kept = Number(window.sessionStorage.getItem(SHOWN_LEVEL_KEY));
      if (kept === 1 || kept === 2 || kept === 3) return kept;
    } catch {
      // No storage (or drawn on the server): the learner's own level.
    }
    return mapLevel(startingLevel);
  });
  const levelBar = useRef<HTMLElement>(null);

  // The chip of the level on screen is the lit one, whichever way the learner came to it.
  const [seen, setSeen] = useState<MapLevel>(1);
  const sections = useRef(new Map<MapLevel, HTMLElement>());
  useEffect(() => {
    if (!isLoaded || oneLevel) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      let current: MapLevel = 1;
      for (const [level, element] of sections.current)
        if (element.getBoundingClientRect().top < window.innerHeight * 0.4 && level > current)
          current = level;
      setSeen(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isLoaded, oneLevel]);

  // The first level is drawn with the tab; the rest right after, out of the way of the tap, so the
  // tab opens at once instead of waiting for every topic of the three levels.
  const [everyLevel, setEveryLevel] = useState(false);
  useEffect(() => {
    if (isLoaded && !everyLevel) startTransition(() => setEveryLevel(true));
  }, [isLoaded, everyLevel]);

  if (!isLoaded)
    return duo ? (
      <div className={styles.duo} data-tone="words" data-empty="" aria-hidden="true" />
    ) : (
      <div className={styles.band} aria-hidden="true" />
    );

  const goTo = (level: MapLevel) => {
    if (oneLevel) {
      setShown(level);
      try {
        window.sessionStorage.setItem(SHOWN_LEVEL_KEY, String(level));
      } catch {
        // The pick then lasts until the page is left.
      }
      // The new level starts under the boxes, not where the old one was scrolled to.
      const bar = levelBar.current;
      if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ block: "start" });
      return;
    }
    setSeen(level);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sections.current
      .get(level)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  const books = summary.shelf.slice(-6);

  const lit = oneLevel ? shown : seen;
  const litLevel = levels.find((one) => one.level === lit) ?? null;
  const goHref =
    goOn && goOnPart ? partHref(goOn.id, goOnPart) : !isPremiumUser ? "/upgrade" : null;
  const goName = goOn && goOnPart ? (summary.learned > 0 ? s.resume : s.start) : s.openTopics;
  const banner = (
    <section
      className={styles.duo}
      data-tone="words"
      data-levels={row.on && picking ? "" : undefined}
      dir={locale === "ar" ? "rtl" : "ltr"}
      ref={levelBar}
    >
      {/* The learner's begun topics as a faded shelf behind the button, as on the old green box. */}
      <span className={styles.duoShelf} aria-hidden="true">
        {books.map((topic) => (
          <i
            key={topic.id}
            style={{
              background: spineColor(topic.title, topic.level),
              height: Math.round(52 + 34 * topic.ratio),
            }}
          />
        ))}
      </span>
      <div className={styles.duoRow}>
        <div className={styles.duoText}>
          <div className={styles.duoEye}>
            <button
              type="button"
              className={styles.duoChip}
              aria-expanded={picking}
              aria-label={`${s.pickLevel}: ${cefrLevelCode(lit)}`}
              onClick={() => (row.on ? row.toggle() : setPicking((was) => !was))}
            >
              {cefrLevelCode(lit)}
              <MapIcon name="down" size={12} />
            </button>
            <span className={styles.duoTagGreen}>{s.tabs.words}</span>
            {litLevel ? <span>{s.partOf(litLevel.met, litLevel.total)}</span> : null}
          </div>
          <b className={styles.duoTitle}>
            {summary.learned} {s.learned(summary.learned)}
          </b>
          <span className={styles.duoSub}>
            {[
              finishedParts > 0 ? s.parts(finishedParts) : "",
              goOn && goOnPart ? s.nextPart(goOnPart, goOn.title) : "",
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
        {goHref && (
          <Link href={goHref} prefetch={false} className={styles.duoGo} aria-label={goName}>
            <MapIcon name="book" size={24} />
          </Link>
        )}
      </div>
      {picking && (
        <div className={styles.pick} role="group" aria-label={s.pickLevel}>
          {levels.map((one) => (
            <button
              key={one.level}
              type="button"
              aria-pressed={lit === one.level}
              onClick={() => {
                setPicking(false);
                goTo(one.level);
              }}
            >
              <b>{cefrLevelCode(one.level)}</b>
              <small>
                {one.met} / {one.total}
              </small>
            </button>
          ))}
        </div>
      )}
      {picking && row.on && (
        <button type="button" className={styles.foldLevels} onClick={row.toggle}>
          {s.hideLevels}
          <MapIcon name="down" size={12} />
        </button>
      )}
    </section>
  );

  return (
    <>
      {/* «الأساس: أهم 1000 كلمة» (permission core1000) stands first; the topics follow it as enrichment. */}
      {rollouts.core1000 && <CoreCardSlot fromSession className="mb-4" />}
      {duo ? (
        banner
      ) : (
        <>
          <section
            className={styles.band}
            style={{ "--books": Math.max(3, books.length) } as CSSProperties}
          >
            <b>{summary.learned}</b>
            <p dir="auto">
              {s.learned(summary.learned)}
              {finishedParts > 0 && ` · ${s.parts(finishedParts)}`}
            </p>
            {goOn && goOnPart ? (
              <Link href={partHref(goOn.id, goOnPart)} prefetch={false} className={styles.go}>
                <span dir="auto">{summary.learned > 0 ? s.resume : s.start}</span>
              </Link>
            ) : !isPremiumUser ? (
              <Link href="/upgrade" className={styles.go}>
                <span dir="auto">{s.openTopics}</span>
              </Link>
            ) : null}
            <div className={styles.shelf} aria-hidden="true">
              {books.map((topic) => (
                <Book key={topic.id} topic={topic} />
              ))}
              {Array.from({ length: Math.max(0, 3 - books.length) }, (_unused, index) => (
                <div
                  key={`empty-${index}`}
                  className={styles.book}
                  data-empty=""
                  style={{ height: 84 + index * 12 }}
                />
              ))}
            </div>
          </section>

          <div
            className={styles.levels}
            ref={(element) => {
              levelBar.current = element;
            }}
          >
            {levels.map((one) => (
              <button
                key={one.level}
                type="button"
                aria-pressed={(oneLevel ? shown : seen) === one.level}
                onClick={() => goTo(one.level)}
              >
                {cefrLevelCode(one.level)}
                <small>
                  {one.met} / {one.total}
                </small>
              </button>
            ))}
          </div>
        </>
      )}

      {(oneLevel
        ? levels.filter((one) => one.level === shown)
        : everyLevel
          ? levels
          : levels.slice(0, 1)
      ).map((one, index) => (
        <div
          key={one.level}
          className={styles.level}
          ref={(element) => {
            if (element) sections.current.set(one.level, element);
            else sections.current.delete(one.level);
          }}
        >
          {index > 0 && (
            <div className={styles.divider}>
              <i />
              <b>{cefrLevelCode(one.level)}</b>
              <span>
                {one.met} / {one.total}
              </span>
              <i />
            </div>
          )}
          {one.groups.map((group) => (
            <Topic
              key={group.id}
              group={group}
              completed={completed}
              locked={!group.isFree && !isPremiumUser}
              currentPart={group.id === goOnId ? goOnPart : null}
              stops={wordStops?.byTopic[group.id]}
              metRules={metRules}
              local={local}
              onPick={road ? setTarget : undefined}
            />
          ))}
        </div>
      ))}
      {road && <JumpToMine key={oneLevel ? shown : 0} part={goOn && goOnPart ? goOnPart : null} />}
      {road && target && (
        <PathSheet
          target={target}
          mine={goOn && goOnPart ? { groupId: goOn.id, part: goOnPart } : null}
          onClose={() => setTarget(null)}
        />
      )}
    </>
  );
}
