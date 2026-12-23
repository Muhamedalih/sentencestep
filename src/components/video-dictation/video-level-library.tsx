"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, ChevronRight, Play } from "lucide-react";

import type { SupportLocale } from "@/lib/i18n/locales";
import type { VideoCardData } from "@/lib/video-dictation/content";
import { thumbnailUrl } from "@/lib/video-dictation/format";
import { levelLibraryStrings } from "@/lib/video-dictation/level-library-strings";
import { OPENED_STORAGE_KEY, parseOpened } from "@/lib/video-dictation/opened";
import { saveVideoLevelOrderAction } from "@/lib/video-dictation/arrangement-actions";
import { DONE_STORAGE_PREFIX } from "@/lib/video-dictation/shadow";
import { videoStrings } from "@/lib/video-dictation/strings";
import { cn } from "@/lib/utils";

export const VIDEO_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = (typeof VIDEO_LEVELS)[number];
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
  canArrange = false,
}: {
  /** Every video shown to this viewer, in the library's order. */
  cards: readonly VideoCardData[];
  title: string;
  locale: SupportLocale | null;
  /** An Admin: a «ترتيب الفيديوهات» button sets the order every viewer gets inside each level. */
  canArrange?: boolean;
}) {
  const strings = levelLibraryStrings(locale);
  const arrangeStrings = videoStrings(locale);
  const router = useRouter();
  const [arranging, setArranging] = useState(false);
  const [order, setOrder] = useState<string[]>(() => cards.map((card) => card.id));
  const [note, setNote] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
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
    for (const level of VIDEO_LEVELS) map.set(level, []);
    for (const card of cards) map.get(card.level as Level)?.push(card);
    return map;
  }, [cards]);
  const ordered = useMemo(
    () => VIDEO_LEVELS.flatMap((level) => byLevel.get(level) ?? []),
    [byLevel],
  );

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
    <div
      className="min-h-svh bg-[color:var(--lu-page,#151515)] px-4 pt-3 pb-28 text-[color:var(--lu-ink,#fff)]"
      dir="ltr"
    >
      <h1 className="mt-2 mb-4 text-left text-[32px] leading-tight font-extrabold" dir="auto">
        {title}
      </h1>

      <div
        role="tablist"
        className="mb-6 flex justify-between rounded-full bg-[color:var(--lu-pill,#232323)] p-1"
      >
        {(["all", ...VIDEO_LEVELS] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={chip === value}
            onClick={() => setChip(value)}
            className="rounded-full px-2.5 py-2 text-[14px] font-bold transition-colors"
            style={chip === value ? { background: ACCENT, color: "#fff" } : undefined}
            dir="auto"
          >
            {value === "all" ? strings.all : value}
          </button>
        ))}
      </div>

      {canArrange && !arranging && (
        <button
          type="button"
          onClick={() => {
            setOrder(cards.map((card) => card.id));
            setNote(null);
            setArranging(true);
          }}
          className="mb-5 w-full rounded-2xl border border-[color:var(--lu-edge,rgba(255,255,255,0.15))] py-3 text-[15px] font-semibold"
          dir="auto"
        >
          {arrangeStrings.arrange}
        </button>
      )}
      {note && !arranging && (
        <p className="mb-4 text-center text-[13px] text-[color:var(--lu-mute,#8a8a8a)]" dir="auto">
          {note}
        </p>
      )}

      {arranging ? (
        <ArrangeList
          cards={cards}
          order={order}
          levels={chip === "all" ? VIDEO_LEVELS : [chip]}
          onMove={(id, delta) => setOrder((current) => shiftInLevel(current, cards, id, delta))}
          levelNames={strings.levelNames}
          saveLabel={saving ? arrangeStrings.arrangeSaving : arrangeStrings.arrangeSave}
          cancelLabel={arrangeStrings.arrangeCancel}
          saving={saving}
          onCancel={() => setArranging(false)}
          onSave={() =>
            startSaving(async () => {
              const result = await saveVideoLevelOrderAction(order);
              setNote(result.error ?? result.success ?? null);
              if (!result.error) {
                setArranging(false);
                router.refresh();
              }
            })
          }
        />
      ) : shown.length === 0 ? (
        <p className="py-16 text-center text-[15px] text-[color:var(--lu-mute,#8a8a8a)]" dir="auto">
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
                className="relative mb-3.5 block h-[206px] overflow-hidden rounded-[20px] bg-[color:var(--lu-vid-thumb,#232323)] text-white"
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
              {VIDEO_LEVELS.map((level) => {
                const list = byLevel.get(level) ?? [];
                if (list.length === 0) return null;
                return (
                  <section key={level} className="mb-6">
                    <div className="mb-3 flex items-center gap-2.5">
                      <span
                        className="grid size-9 place-items-center rounded-[10px] text-[13px] font-extrabold text-white"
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
                        className="inline-flex items-center text-[15px] text-[color:var(--lu-mute,#8a8a8a)]"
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
                <span className="text-[14px] font-semibold text-[color:var(--lu-mute,#7b7b7b)]">
                  {shown.length}
                </span>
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
          "relative block overflow-hidden rounded-[10px] bg-[color:var(--lu-vid-thumb,#232323)]",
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
        className="mt-[3px] block text-left text-[12.5px] font-semibold text-[color:var(--lu-mute,#7b7b7b)]"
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
      className="relative block h-[142px] w-[250px] shrink-0 overflow-hidden rounded-2xl bg-[color:var(--lu-vid-thumb,#232323)] text-white"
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

/** The order with `id` one place up or down among the videos of its own level (the others keep their places). */
export function shiftInLevel(
  order: readonly string[],
  cards: readonly VideoCardData[],
  id: string,
  delta: -1 | 1,
): string[] {
  const levelOf = new Map(cards.map((card) => [card.id, card.level] as const));
  const level = levelOf.get(id);
  const same = order.filter((other) => levelOf.get(other) === level);
  const at = same.indexOf(id);
  const to = at + delta;
  if (at < 0 || to < 0 || to >= same.length) return [...order];
  const swapWith = same[to] as string;
  return order.map((other) => (other === id ? swapWith : other === swapWith ? id : other));
}

/** The Admin's «ترتيب» mode: each level's videos as rows with up and down buttons, then Save or Cancel. */
export function ArrangeList({
  cards,
  order,
  levels,
  onMove,
  levelNames,
  saveLabel,
  cancelLabel,
  saving,
  onSave,
  onCancel,
}: {
  cards: readonly VideoCardData[];
  order: readonly string[];
  levels: readonly Level[];
  onMove: (id: string, delta: -1 | 1) => void;
  levelNames: Record<Level, string>;
  saveLabel: string;
  cancelLabel: string;
  saving: boolean;
  onSave: () => void;
  onCancel: () => void;
}) {
  const byId = new Map(cards.map((card) => [card.id, card] as const));
  const sorted = order.map((id) => byId.get(id)).filter((card) => card !== undefined);
  return (
    <div>
      {levels.map((level) => {
        const list = sorted.filter((card) => card.level === level);
        if (list.length === 0) return null;
        return (
          <section key={level} className="mb-6">
            <h2 className="mb-2 text-left text-[17px] font-extrabold" dir="auto">
              {level} · {levelNames[level]}
            </h2>
            <ol className="flex flex-col gap-2">
              {list.map((card, index) => (
                <li
                  key={card.id}
                  className="flex items-center gap-2.5 rounded-xl bg-[color:var(--lu-pill,#232323)] p-2"
                >
                  <span className="w-6 shrink-0 text-center text-[13px] font-bold text-[color:var(--lu-mute,#8a8a8a)]">
                    {index + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube */}
                  <img
                    src={thumbnailUrl(card.youtubeId)}
                    alt=""
                    loading="lazy"
                    className="h-9 w-16 shrink-0 rounded-md object-cover"
                  />
                  <span className="line-clamp-2 min-w-0 flex-1 text-[13px] leading-tight font-semibold">
                    {card.title}
                  </span>
                  <button
                    type="button"
                    aria-label="Up"
                    disabled={index === 0}
                    onClick={() => onMove(card.id, -1)}
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color:var(--lu-soft,rgba(255,255,255,0.1))] disabled:opacity-30"
                  >
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Down"
                    disabled={index === list.length - 1}
                    onClick={() => onMove(card.id, 1)}
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color:var(--lu-soft,rgba(255,255,255,0.1))] disabled:opacity-30"
                  >
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
      <div className="sticky bottom-20 flex gap-2 py-2">
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex-1 rounded-full py-3 text-[15px] font-extrabold text-white disabled:opacity-60"
          style={{ background: ACCENT }}
          dir="auto"
        >
          {saveLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full bg-[color:var(--lu-pill,#232323)] px-5 py-3 text-[15px] font-semibold"
          dir="auto"
        >
          {cancelLabel}
        </button>
      </div>
    </div>
  );
}
