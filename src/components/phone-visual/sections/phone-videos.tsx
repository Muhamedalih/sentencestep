"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  ArrangeList,
  VIDEO_LEVELS,
  shiftInLevel,
} from "@/components/video-dictation/video-level-library";
import type { SupportLocale } from "@/lib/i18n/locales";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { saveVideoLevelOrderAction } from "@/lib/video-dictation/arrangement-actions";
import type { VideoCardData } from "@/lib/video-dictation/content";
import { formatClipLength } from "@/lib/video-dictation/format";
import { levelLibraryStrings } from "@/lib/video-dictation/level-library-strings";
import { OPENED_STORAGE_KEY, parseOpened } from "@/lib/video-dictation/opened";
import { DONE_STORAGE_PREFIX } from "@/lib/video-dictation/shadow";
import { videoStrings } from "@/lib/video-dictation/strings";

import { LevelTiles } from "../levels";
import { PvLink } from "../pv-link";
import { SectionName } from "../section-tabs";
import { NextHero, PvCard, pv } from "../ui";
import { HeroWait } from "./hero-wait";
import styles from "./sections.module.css";

const GROUPS = [
  { key: "1", code: "A1–A2", levels: ["A1", "A2"] },
  { key: "2", code: "B1", levels: ["B1"] },
  { key: "3", code: "B2", levels: ["B2"] },
  { key: "4", code: "C1", levels: ["C1", "C2"] },
] as const;
const groupOf = (card: VideoCardData) =>
  GROUPS.find((group) => (group.levels as readonly string[]).includes(card.level));

/** YouTube's own picture; a tall clip's frame is the middle of it. */
function Picture({ card }: { card: VideoCardData }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube
    <img
      src={`https://i.ytimg.com/vi/${card.youtubeId}/hqdefault.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      className={card.vertical ? styles.tall : undefined}
    />
  );
}

/** Tall clips keep a tall picture and wide ones a wide one, each under the shorter of the two columns. */
function twoColumns(cards: readonly VideoCardData[]): [VideoCardData[], VideoCardData[]] {
  const columns: [VideoCardData[], VideoCardData[]] = [[], []];
  const heights = [0, 0];
  for (const card of cards) {
    const at = heights[0]! <= heights[1]! ? 0 : 1;
    columns[at].push(card);
    heights[at]! += card.vertical ? 292 : 172;
  }
  return columns;
}

/** The videos on a phone (permission phoneVisual): the video to go on with, then the level's others. */
export function PhoneVideos({
  cards,
  finished,
  locale,
  canArrange,
  laptop = false,
}: {
  /** Every video shown to this viewer, easiest level first, in the library's order inside a level. */
  cards: readonly VideoCardData[];
  /** The ids the learner's account has as finished; what this browser remembers is added to them. */
  finished: readonly string[];
  locale: SupportLocale | null;
  /** An Admin sets the order every viewer gets inside each level. */
  canArrange: boolean;
  /** The laptop's page (permission laptopVisual): rows of equal cards, and the way to the Admin's page. */
  laptop?: boolean;
}) {
  const all = phoneVisualStrings(locale);
  const s = all.video;
  const router = useRouter();
  const [picked, setPicked] = useState("all");
  const [seen, setSeen] = useState<{ opened: string[]; done: ReadonlySet<string> } | null>(null);
  const [order, setOrder] = useState<string[] | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  // What was opened is this browser's own (see opened.ts), and so is what a guest finished (see shadow.ts).
  useEffect(() => {
    try {
      setSeen({
        opened: parseOpened(window.localStorage.getItem(OPENED_STORAGE_KEY)),
        done: new Set(
          cards
            .filter((card) => window.localStorage.getItem(`${DONE_STORAGE_PREFIX}${card.id}`))
            .map((card) => card.id),
        ),
      });
    } catch {
      setSeen({ opened: [], done: new Set() });
    }
  }, [cards]);

  const own = useMemo(() => new Set(finished), [finished]);
  const isDone = (card: VideoCardData) => own.has(card.id) || (seen?.done.has(card.id) ?? false);
  const shown = cards.filter((card) => picked === "all" || groupOf(card)?.key === picked);
  const resumed = seen?.opened
    .map((id) => shown.find((card) => card.id === id))
    .find((card) => card && !isDone(card));
  const next = resumed ?? shown.find((card) => !isDone(card)) ?? shown[0];
  const tile = (key: string, name: string, code: string, list: readonly VideoCardData[]) => ({
    key,
    name,
    code,
    done: list.filter(isDone).length,
    total: list.length,
  });
  const about = (card: VideoCardData) =>
    `${groupOf(card)?.code ?? card.level} · ${formatClipLength(card.clipSeconds)}`;

  const others = shown.filter((card) => card !== next);
  const video = (card: VideoCardData, ratio: string) => (
    <PvCard
      key={card.id}
      href={`/learn/video/${card.id}`}
      warm
      ratio={ratio}
      picture={<Picture card={card} />}
      title={card.title}
      sub={<bdi dir="ltr">{card.channel}</bdi>}
      aside={about(card)}
      done={isDone(card)}
      doneLabel={all.done}
      lockedLabel={all.locked}
    />
  );

  const save = (list: string[]) =>
    startSaving(async () => {
      const result = await saveVideoLevelOrderAction(list);
      setNote(result.error ?? result.success ?? null);
      if (result.error) return;
      setOrder(null);
      router.refresh();
    });

  return (
    <>
      <SectionName>{all.nav.video}</SectionName>
      <div className={pv.page}>
        <LevelTiles
          items={[
            tile("all", all.all, "", cards),
            ...GROUPS.map((group) => ({
              ...tile(
                group.key,
                all.levels[Number(group.key) as 1 | 2 | 3 | 4],
                group.code,
                cards.filter((card) => groupOf(card) === group),
              ),
            })).filter((one) => one.total > 0),
          ]}
          current={picked}
          label={all.levels.label}
          onPick={setPicked}
        />
        {order ? (
          <div className="mt-5">
            <ArrangeList
              cards={cards}
              order={order}
              levels={
                picked === "all"
                  ? VIDEO_LEVELS
                  : (GROUPS.find((group) => group.key === picked)?.levels ?? VIDEO_LEVELS)
              }
              onMove={(id, delta) =>
                setOrder((current) => current && shiftInLevel(current, cards, id, delta))
              }
              levelNames={levelLibraryStrings(locale).levelNames}
              saveLabel={
                saving ? videoStrings(locale).arrangeSaving : videoStrings(locale).arrangeSave
              }
              cancelLabel={videoStrings(locale).arrangeCancel}
              saving={saving}
              onCancel={() => setOrder(null)}
              onSave={() => save(order)}
            />
          </div>
        ) : (
          <>
            {!seen ? (
              <HeroWait />
            ) : next ? (
              <NextHero
                key={next.id}
                label={all.upNext}
                kind={next.vertical ? "side" : "wide"}
                background="#23262d"
                picture={<Picture card={next} />}
                eye={
                  <>
                    {isDone(next) ? all.levelDone : all.upNext} · <bdi dir="ltr">{about(next)}</bdi>
                    {next.vertical ? "" : ` · ${s.sentences(next.sentenceCount)}`}
                  </>
                }
                title={next.title}
                sub={<bdi dir="ltr">{next.channel}</bdi>}
                button={resumed ? s.goOn : s.start}
                href={`/learn/video/${next.id}`}
              />
            ) : (
              <p className={styles.empty}>
                <bdi>{s.empty}</bdi>
              </p>
            )}
            {laptop ? (
              <div className={`${pv.grid} ${styles.videos}`}>
                {others.map((card) => video(card, "16/9"))}
              </div>
            ) : (
              <div className={styles.columns}>
                {twoColumns(others).map((column, index) => (
                  <div key={index}>
                    {column.map((card) => video(card, card.vertical ? "4/5" : "16/9"))}
                  </div>
                ))}
              </div>
            )}
            {note && (
              <p className={styles.empty}>
                <bdi>{note}</bdi>
              </p>
            )}
            {canArrange && laptop && (
              <PvLink
                href="/learn/video?manage=1"
                className={`${pv.btn} mt-9 max-w-[420px]`}
                data-quiet=""
              >
                <span dir="auto">{s.manage}</span>
              </PvLink>
            )}
            {canArrange && !laptop && (
              <button
                type="button"
                className={`${pv.btn} mt-6`}
                data-wide=""
                data-quiet=""
                onClick={() => {
                  setNote(null);
                  setOrder(cards.map((card) => card.id));
                }}
              >
                <span dir="auto">{s.arrange}</span>
              </button>
            )}
          </>
        )}
      </div>
    </>
  );
}
