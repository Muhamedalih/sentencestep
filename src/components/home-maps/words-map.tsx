"use client";

import { startTransition, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { useSharedProgress } from "@/components/providers/progress-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { useWordProgress } from "@/hooks/use-word-progress";
import { MAP_LEVELS, type MapLevel } from "@/lib/home-maps/model";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";
import { openPart, partProgress } from "@/lib/word-ladder/parts";
import { spineColor } from "@/lib/words-banner/colors";
import { summarizeBanner, type BannerTopic } from "@/lib/words-banner/summary";
import type { WordGroupSummary } from "@/types/word-lists";

import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";

const WIDTH = 342;
const COLUMNS = 3;
const CELL = WIDTH / COLUMNS;
const SIZE = 86;
const ROW = 128;
const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;

export const partHref = (topicId: string, part: number) =>
  `/learn/word-lists/${topicId}?part=${part}`;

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
}: {
  group: WordGroupSummary;
  completed: ReadonlySet<string>;
  locked: boolean;
  /** The part to take now, when this is the topic to go on with. */
  currentPart: number | null;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const parts = partProgress(group.wordIds, completed);
  const finished = parts.filter((part) => part.done).length;
  const all = parts.length > 0 && finished === parts.length;
  const places = parts.map((_part, index) => {
    const row = Math.floor(index / COLUMNS);
    const step = index % COLUMNS;
    return {
      row,
      x: (row % 2 ? COLUMNS - 1 - step : step) * CELL + CELL / 2,
      y: row * ROW + SIZE / 2 + 6,
    };
  });
  const rows = parts.length > 0 ? places[places.length - 1]!.row + 1 : 0;
  const height = rows * ROW + 6;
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
            const edge = SIZE / 2 + 7;
            let d: string;
            if (next.row === from.row) {
              const way = next.x > from.x ? 1 : -1;
              d = `M${from.x + way * edge} ${from.y}H${next.x - way * edge}`;
            } else {
              const way = from.row % 2 ? -1 : 1;
              const out = from.x + way * (CELL / 2 + 8);
              d = `M${from.x + way * 47} ${from.y + 12}C${out} ${from.y + 26} ${out} ${next.y - 26} ${from.x + way * 47} ${next.y - 12}`;
            }
            return (
              <path
                key={index}
                d={d}
                fill="none"
                stroke={
                  parts[index]!.done ? (all ? "var(--m-ok)" : "var(--m-blue)") : "var(--m-dots)"
                }
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="1 7"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {parts.map((part, index) => {
          const { x, y } = places[index]!;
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
                prefetch={false}
                className={styles.node}
                data-off={quiet ? "" : undefined}
                style={{ left: pct(x), top: y, width: SIZE, height: SIZE }}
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
                style={{ left: pct(x), top: y + 51 }}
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
export function WordsMap({
  groups,
  isPremiumUser,
}: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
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

  // The chip of the level on screen is the lit one, whichever way the learner came to it.
  const [seen, setSeen] = useState<MapLevel>(1);
  const sections = useRef(new Map<MapLevel, HTMLElement>());
  useEffect(() => {
    if (!isLoaded) return;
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
  }, [isLoaded]);

  // The first level is drawn with the tab; the rest right after, out of the way of the tap, so the
  // tab opens at once instead of waiting for every topic of the three levels.
  const [everyLevel, setEveryLevel] = useState(false);
  useEffect(() => {
    if (isLoaded && !everyLevel) startTransition(() => setEveryLevel(true));
  }, [isLoaded, everyLevel]);

  if (!isLoaded) return <div className={styles.band} aria-hidden="true" />;

  const goTo = (level: MapLevel) => {
    setSeen(level);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sections.current
      .get(level)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  const books = summary.shelf.slice(-6);

  return (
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

      <div className={styles.levels}>
        {levels.map((one) => (
          <button
            key={one.level}
            type="button"
            aria-pressed={seen === one.level}
            onClick={() => goTo(one.level)}
          >
            {cefrLevelCode(one.level)}
            <small>
              {one.met} / {one.total}
            </small>
          </button>
        ))}
      </div>

      {(everyLevel ? levels : levels.slice(0, 1)).map((one, index) => (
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
            />
          ))}
        </div>
      ))}
    </>
  );
}
