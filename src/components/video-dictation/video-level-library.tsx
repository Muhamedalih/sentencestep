"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Play } from "lucide-react";

import type { SupportLocale } from "@/lib/i18n/locales";
import type { VideoCardData } from "@/lib/video-dictation/content";
import { thumbnailUrl } from "@/lib/video-dictation/format";
import { levelLibraryStrings } from "@/lib/video-dictation/level-library-strings";
import { OPENED_STORAGE_KEY, parseOpened } from "@/lib/video-dictation/opened";
import { DONE_STORAGE_PREFIX } from "@/lib/video-dictation/shadow";
import { cn } from "@/lib/utils";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = (typeof LEVELS)[number];
type Chip = "all" | Level;

/** The level badge's colour, as on the owner's reference screen. */
const BADGE: Record<Level, string> = {
  A1: "#3b82f6",
  A2: "#3b82f6",
  B1: "#daa424",
  B2: "#c37f0b",
  C1: "#c4442d",
  C2: "#c4442d",
};
const ACCENT = "#568fff";

type State = "new" | "started" | "done";

/**
 * The video library on a phone, ordered by level instead of by kind (permission videoLevelLibrary),
 * laid out like the owner's reference screen: a dark #151515 page, the title, a bar of levels (All,
 * A1…C2), «Continue» with the last video this browser opened as one big card, a row of small cards,
 * then on «All» one sliding shelf per level, easiest first. A level picked in the bar shows its own
 * «Continue» and all its videos in two columns; a level with no video says they are coming.
 * What was opened or finished is read from this browser only (see opened.ts and shadow.ts).
 */
export function VideoLevelLibrary({
  cards,
  title,
  locale,
}: {
  /** Every video shown to this viewer, in the library's order. */
  cards: readonly VideoCardData[];
  title: string;
  locale: SupportLocale | null;
}) {
  const strings = levelLibraryStrings(locale);
  const [chip, setChip] = useState<Chip>("all");
  const [opened, setOpened] = useState<string[]>([]);
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    try {
      setOpened(parseOpened(window.localStorage.getItem(OPENED_STORAGE_KEY)));
      setDone(
        new Set(
          cards
            .filter((card) => window.localStorage.getItem(`${DONE_STORAGE_PREFIX}${card.id}`))
            .map((card) => card.id),
        ),
      );
    } catch {
      // Storage is blocked: every video reads as not started.
    }
  }, [cards]);

  const byLevel = useMemo(() => {
    const map = new Map<Level, VideoCardData[]>();
    for (const level of LEVELS) map.set(level, []);
    for (const card of cards) map.get(card.level as Level)?.push(card);
    return map;
  }, [cards]);
  const ordered = useMemo(() => LEVELS.flatMap((level) => byLevel.get(level) ?? []), [byLevel]);

  const stateOf = (id: string): State =>
    done.has(id) ? "done" : opened.includes(id) ? "started" : "new";
  const stateLabel = (id: string) => {
    const state = stateOf(id);
    return state === "done"
      ? strings.done
      : state === "started"
        ? strings.started
        : strings.notStarted;
  };

  const shown = chip === "all" ? ordered : (byLevel.get(chip) ?? []);
  // «Continue»: the last video opened here that is not finished; with none, the first one not finished.
  const resumed = opened
    .map((id) => shown.find((card) => card.id === id))
    .find((card) => card && !done.has(card.id));
  const hero = resumed ?? shown.find((card) => !done.has(card.id)) ?? shown[0];
  const rest = shown.filter((card) => card.id !== hero?.id);
  const upNext = [
    ...rest.filter((card) => !done.has(card.id)),
    ...rest.filter((card) => done.has(card.id)),
  ].slice(0, 10);

  return (
    <div className="min-h-svh bg-[#151515] px-4 pt-3 pb-28 text-white" dir="ltr">
      <h1 className="mt-2 mb-4 text-left text-[32px] leading-tight font-extrabold" dir="auto">
        {title}
      </h1>

      <div role="tablist" className="mb-6 flex justify-between rounded-full bg-[#232323] p-1">
        {(["all", ...LEVELS] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={chip === value}
            onClick={() => setChip(value)}
            className="rounded-full px-2.5 py-2 text-[14px] font-bold text-white transition-colors"
            style={chip === value ? { background: ACCENT } : undefined}
            dir="auto"
          >
            {value === "all" ? strings.all : value}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-[15px] text-[#8a8a8a]" dir="auto">
          {strings.soon}
        </p>
      ) : (
        <>
          {hero && (
            <>
              <h2 className="mb-3 text-left text-[19px] font-extrabold" dir="auto">
                {resumed ? strings.continueHeading : strings.startHeading}
              </h2>
              <Link
                href={`/learn/video/${hero.id}`}
                className="relative mb-3.5 block h-[206px] overflow-hidden rounded-[20px] bg-[#232323]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube */}
                <img
                  src={`https://i.ytimg.com/vi/${hero.youtubeId}/hqdefault.jpg`}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),rgba(0,0,0,0)_60%)]" />
                <LevelBadge level={hero.level as Level} big />
                <span className="absolute bottom-[22px] left-4 line-clamp-2 w-[56%] text-[18px] leading-tight font-extrabold">
                  {hero.title}
                </span>
                <span
                  className="absolute right-3.5 bottom-5 inline-flex items-center gap-1.5 rounded-full px-[18px] py-[9px] text-[15px] font-extrabold"
                  style={{ background: ACCENT }}
                  dir="auto"
                >
                  <Play className="size-3.5 fill-current" aria-hidden="true" />
                  {resumed ? strings.continue : strings.start}
                </span>
              </Link>
            </>
          )}

          {chip === "all" ? (
            <>
              {upNext.length > 0 && (
                <div className="-mx-4 mb-6 flex [scrollbar-width:none] gap-2.5 overflow-x-auto px-4">
                  {upNext.map((card) => (
                    <SmallCard key={card.id} card={card} label={stateLabel(card.id)} />
                  ))}
                </div>
              )}
              {LEVELS.map((level) => {
                const list = byLevel.get(level) ?? [];
                if (list.length === 0) return null;
                return (
                  <section key={level} className="mb-6">
                    <div className="mb-3 flex items-center gap-2.5">
                      <span
                        className="grid size-9 place-items-center rounded-[10px] text-[13px] font-extrabold"
                        style={{ background: BADGE[level] }}
                      >
                        {level}
                      </span>
                      <h2 className="flex-1 text-left text-[20px] font-extrabold" dir="auto">
                        {strings.levelNames[level]}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setChip(level)}
                        className="inline-flex items-center text-[15px] text-[#8a8a8a]"
                      >
                        {list.length}
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="-mx-4 flex [scrollbar-width:none] gap-2.5 overflow-x-auto px-4">
                      {list.map((card, index) => (
                        <BigCard key={card.id} card={card} rank={index + 1} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </>
          ) : (
            <>
              <h2 className="mt-2 mb-3 text-left text-[19px] font-extrabold" dir="auto">
                {strings.allOfLevel.replace("{level}", chip)}{" "}
                <span className="text-[14px] font-semibold text-[#7b7b7b]">{shown.length}</span>
              </h2>
              <div className="grid grid-cols-2 gap-x-2.5 gap-y-3.5">
                {rest.map((card) => (
                  <SmallCard key={card.id} card={card} label={stateLabel(card.id)} wide />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function LevelBadge({ level, big = false }: { level: Level; big?: boolean }) {
  return (
    <span
      className={cn(
        "absolute font-extrabold text-white",
        big
          ? "top-3 left-3.5 rounded-[7px] px-[9px] py-1 text-[15px]"
          : "top-[5px] left-[5px] rounded-[6px] px-[5px] py-0.5 text-[10px]",
      )}
      style={{ background: BADGE[level] ?? BADGE.A2 }}
    >
      {level}
    </span>
  );
}

/** A small card: the picture with its level, two lines of title, and how far this browser got. */
function SmallCard({
  card,
  label,
  wide = false,
}: {
  card: VideoCardData;
  label: string;
  wide?: boolean;
}) {
  return (
    <Link
      href={`/learn/video/${card.id}`}
      className={cn("block", wide ? "w-auto" : "w-[106px] shrink-0")}
    >
      <span
        className={cn(
          "relative block overflow-hidden rounded-[10px] bg-[#232323]",
          wide ? "h-[92px]" : "h-[60px]",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube */}
        <img
          src={thumbnailUrl(card.youtubeId)}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
        <LevelBadge level={card.level as Level} />
      </span>
      <span className="mt-[7px] line-clamp-2 text-[13px] leading-tight font-bold">
        {card.title}
      </span>
      <span
        className="mt-[3px] block text-left text-[12.5px] font-semibold text-[#7b7b7b]"
        dir="auto"
      >
        {label}
      </span>
    </Link>
  );
}

/** A shelf card: a wide picture with its place in the level (#1 is the easiest) and the title on it. */
function BigCard({ card, rank }: { card: VideoCardData; rank: number }) {
  return (
    <Link
      href={`/learn/video/${card.id}`}
      className="relative block h-[142px] w-[250px] shrink-0 overflow-hidden rounded-2xl bg-[#232323]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube */}
      <img
        src={thumbnailUrl(card.youtubeId)}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
      <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),rgba(0,0,0,0)_55%)]" />
      <span className="absolute top-2.5 left-2.5 rounded-full bg-black/55 px-[11px] py-1 text-[14px] font-extrabold">
        #{rank}
      </span>
      <span
        className="absolute top-2.5 right-2.5 rounded-[6px] px-[7px] py-0.5 text-[12px] font-extrabold"
        style={{ background: BADGE[card.level as Level] ?? BADGE.A2 }}
      >
        {card.level}
      </span>
      <span className="absolute right-3 bottom-2.5 left-3 line-clamp-2 text-[14px] leading-tight font-extrabold">
        {card.title}
      </span>
    </Link>
  );
}
