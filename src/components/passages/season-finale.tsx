"use client";

import Link from "next/link";
import { Loader2, Trophy, Volume2 } from "lucide-react";

import { SeasonRemindButton, useSeasonTwoClock } from "@/components/passages/season-end-card";
import { useLocale } from "@/components/providers/locale-provider";
import { EPISODE_CROPS, SERIES_ART } from "@/lib/passages/series-art";
import { seriesLabels, seriesSectionLabels } from "@/lib/passages/series";
import { seasonEndStrings } from "@/lib/passages/season-end-strings";
import {
  startDayLabel,
  startTimeLabel,
  type SeasonEnd,
  type TimeLeft,
} from "@/lib/passages/season-two";
import type { PassageWord } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

/**
 * The finish page of a season's last episode (permission seasonEnd), proposal A of
 * reports/season-end-one-screen-mockup-2026-12-03.html: on a laptop all of it fits one screen. One
 * column is the season just finished (its cover stamped «complete», the seven episodes ticked, the
 * counts, and this episode's words in one small row); the other is season two's poster with its
 * countdown and «Remind me». On a phone season two comes first.
 */

const INK = {
  text: "#f2f3f5",
  mute: "#9aa0ab",
  body: "#c9ccd3",
  green: "#3fb871",
  redBright: "#e2636b",
  redSoft: "#3a1a1e",
  redEdge: "#5a2c32",
  redInk: "#f1c9cc",
} as const;

/** The season-two poster: a closed door with a red light behind it, drawn in code. */
function DoorPoster({ rtl }: { rtl: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{ background: "linear-gradient(180deg,#241820,#160f14)" }}
      />
      <span
        aria-hidden="true"
        className="absolute [inset-inline-start:calc(10%-40px)] bottom-[calc(34%-40px)] h-[60px] w-[210px] lg:[inset-inline-start:calc(14%-40px)]"
        style={{
          background: "radial-gradient(ellipse at 50% 0%,rgba(226,99,107,.35),transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute [inset-inline-start:10%] bottom-[34%] h-[88px] w-[62px] rounded-t-[6px] border-2 lg:[inset-inline-start:14%] lg:h-[150px] lg:w-[104px]"
        style={{ background: "#0b090d", borderColor: "#3b2a38" }}
      />
      <span
        aria-hidden="true"
        className="absolute [inset-inline-start:calc(10%+28px)] bottom-[34%] h-[80px] w-[6px] lg:[inset-inline-start:calc(14%+49px)] lg:h-[138px]"
        style={{
          background: "linear-gradient(0deg,rgba(226,99,107,.95),rgba(226,99,107,.12))",
          filter: "blur(.3px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          // Dark where the title sits (the inline end), clear over the door.
          background: `linear-gradient(${rtl ? 90 : 270}deg,rgba(14,15,19,.92) 0%,rgba(14,15,19,.6) 38%,rgba(14,15,19,0) 70%),linear-gradient(0deg,rgba(14,15,19,.7),transparent 45%)`,
        }}
      />
    </>
  );
}

function Clock({
  left,
  units,
}: {
  left: TimeLeft | null;
  units: [string, string, string, string];
}) {
  const values = left
    ? [
        String(left.days),
        String(left.hours).padStart(2, "0"),
        String(left.minutes).padStart(2, "0"),
        String(left.seconds).padStart(2, "0"),
      ]
    : ["–", "–", "–", "–"];
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {values.map((value, i) => (
        <div
          key={units[i]}
          className="rounded-[14px] border pt-2 pb-1.5 text-center"
          style={{ background: "#0d0e12", borderColor: "#2a2e38" }}
        >
          <b
            dir="ltr"
            className="block text-2xl leading-[1.1] tabular-nums lg:text-[34px]"
            style={{ color: INK.text }}
          >
            {value}
          </b>
          <span className="text-xs" style={{ color: INK.mute }}>
            {units[i]}
          </span>
        </div>
      ))}
    </div>
  );
}

function SeriesArt({ seriesId, view = "0 0 200 300" }: { seriesId: string; view?: string }) {
  return (
    <svg
      viewBox={view}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="block size-full"
      dangerouslySetInnerHTML={{ __html: SERIES_ART[seriesId] ?? "" }}
    />
  );
}

function Episodes({ info, small }: { info: SeasonEnd; small: boolean }) {
  return (
    <div className={cn("flex", small ? "gap-1.5" : "gap-2")}>
      {Array.from({ length: info.episodes }, (_unused, i) => {
        const last = i === info.episodes - 1;
        return (
          <div
            key={i}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-[10px]",
              small ? "size-10" : "size-[54px]",
              last ? "border-2" : "border",
            )}
            style={{ borderColor: last ? INK.redBright : "#3a2b42" }}
          >
            <SeriesArt seriesId={info.seriesId} view={EPISODE_CROPS[i % EPISODE_CROPS.length]} />
            <em
              aria-hidden="true"
              className="absolute [inset-inline-end:4px] top-[3px] grid size-4 place-items-center rounded-full text-[11px] not-italic"
              style={{ color: INK.green, background: "rgba(10,8,12,.75)" }}
            >
              ✓
            </em>
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 pt-2 text-center leading-4",
                small ? "text-[10px]" : "text-[11px]",
              )}
              style={{
                color: "#e9ddd0",
                background: "linear-gradient(0deg,rgba(10,8,12,.9),transparent)",
              }}
            >
              {i + 1}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Stats({ info, small }: { info: SeasonEnd; small: boolean }) {
  const strings = seasonEndStrings(useLocale().locale);
  const items: [number, string][] = [
    [info.episodes, strings.episodes],
    [info.scenes, strings.scenes],
    [info.words, small ? strings.wordsShort : strings.words],
  ];
  return (
    <div className={cn("flex", small ? "gap-[18px]" : "gap-[26px]")}>
      {items.map(([value, label]) => (
        <div key={label}>
          <b
            dir="ltr"
            className={cn("block leading-[1.1]", small ? "text-[22px]" : "text-[28px]")}
            style={{ textAlign: "start" }}
          >
            {value}
          </b>
          <span className="text-muted-foreground text-[13px]">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function SeasonFinale({
  info,
  correct,
  total,
  words,
  meaningsAvailable,
  speaker,
  rewardLines,
  signedIn,
  saveFailed,
  onReadAgain,
}: {
  info: SeasonEnd;
  correct: number;
  total: number;
  words: PassageWord[];
  meaningsAvailable: boolean;
  speaker: {
    playingId: string | null;
    loadingId: string | null;
    speak: (word: PassageWord) => void;
  };
  rewardLines: string[];
  signedIn: boolean;
  saveFailed: boolean;
  onReadAgain: () => void;
}) {
  const { t, locale } = useLocale();
  const strings = seasonEndStrings(locale);
  const clock = useSeasonTwoClock(info.startsAt, true);
  const rtl = locale === "ar";
  const units: [string, string, string, string] = [
    strings.days,
    strings.hours,
    strings.minutes,
    strings.seconds,
  ];
  const allSeries = seriesSectionLabels(locale).series;

  return (
    <div
      dir={rtl ? "rtl" : "ltr"}
      className="flex flex-col gap-3.5 lg:h-[calc(100svh-7.25rem)] lg:min-h-[33rem] lg:gap-[22px]"
    >
      {/* The heading: whose season, which episode, and the score. */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div
            className="flex items-center gap-2.5 text-sm font-semibold tracking-[.2px]"
            style={{ color: INK.redInk }}
          >
            <i
              aria-hidden="true"
              className="inline-block size-1.5 rounded-full"
              style={{ background: INK.redBright }}
            />
            <bdi>
              {info.seriesTitle} · {seriesLabels(locale).episode(info.episodes, info.episodes)}
              <span className="hidden lg:inline"> · {strings.lastEpisode}</span>
            </bdi>
          </div>
          <h2 className="mt-0.5 text-[28px] leading-[1.1] font-extrabold lg:mt-1.5 lg:text-[42px]">
            {strings.heading}
          </h2>
        </div>
        <div>
          <div className="text-muted-foreground flex items-baseline gap-2.5 text-base">
            <b
              dir="ltr"
              className="text-[26px] font-extrabold lg:text-[34px]"
              style={{ color: INK.green }}
            >
              {correct}/{total}
            </b>
            {t.passages.scoreLabel}
          </div>
          {rewardLines.map((line) => (
            <p key={line} className="text-muted-foreground mt-1 flex items-center gap-1.5 text-sm">
              <Trophy className="text-primary size-4 shrink-0" aria-hidden="true" />
              <bdi>{line}</bdi>
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3.5 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_1.08fr] lg:gap-[26px]">
        {/* Season one, finished. */}
        <div className="flex min-h-0 flex-col gap-3.5 lg:gap-4">
          <div className="border-border bg-card flex flex-col justify-center gap-3 rounded-[18px] border p-3.5 lg:flex-1 lg:gap-[18px] lg:rounded-[20px] lg:p-[22px] dark:border-[#262a33] dark:bg-[#121318]">
            <div className="flex items-center gap-3 lg:items-stretch lg:gap-[22px]">
              <div
                className="relative h-24 w-16 shrink-0 overflow-hidden rounded-xl border lg:h-[225px] lg:w-[150px]"
                style={{ borderColor: "#3a2b42" }}
              >
                <SeriesArt seriesId={info.seriesId} />
                <span
                  className="absolute [inset-inline-start:8px] top-2 hidden rounded-full border px-2.5 py-0.5 text-xs font-bold lg:block"
                  style={{
                    background: "rgba(14,15,17,.82)",
                    borderColor: "#2a5a3b",
                    color: INK.green,
                  }}
                >
                  {strings.complete}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-1.5 lg:gap-3.5">
                <div>
                  <h3 className="text-base font-bold lg:text-2xl">
                    «{info.seriesTitle}»<span className="lg:hidden"> {strings.complete}</span>
                  </h3>
                  <p className="text-muted-foreground hidden text-sm lg:block">
                    {strings.levelWhole(info.level)}
                  </p>
                </div>
                <div className="lg:hidden">
                  <Stats info={info} small />
                </div>
                <div className="hidden lg:block">
                  <Stats info={info} small={false} />
                </div>
                <div className="hidden lg:block">
                  <Episodes info={info} small={false} />
                </div>
              </div>
            </div>
            <div className="lg:hidden">
              <Episodes info={info} small />
            </div>
          </div>

          {words.length > 0 && (
            <div>
              <p className="text-muted-foreground mb-2 text-[13px]">{strings.episodeWords}</p>
              <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
                {words.map((word) => (
                  <div
                    key={word.id}
                    className="flex flex-col gap-0.5 rounded-[14px] px-3 py-[9px]"
                    style={{
                      background: "linear-gradient(160deg,#e1ded6,#f7f4ec)",
                      color: "#14192b",
                    }}
                  >
                    <div dir="ltr" className="flex items-center justify-between gap-1.5">
                      <b lang="en" className="min-w-0 truncate text-[17px]">
                        {word.word}
                      </b>
                      {word.audioUrl && (
                        <button
                          type="button"
                          onClick={() => speaker.speak(word)}
                          aria-label={`${t.passages.listenToWord}: ${word.word}`}
                          className="-me-1.5 flex size-7 shrink-0 items-center justify-center rounded-full text-[#6b6f7d] transition-colors hover:bg-black/8 hover:text-[#14192b] pointer-coarse:size-9"
                        >
                          {speaker.loadingId === word.id ? (
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Volume2 className="size-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                    {meaningsAvailable && (
                      <span dir="rtl" lang="ar" className="text-sm" style={{ color: "#5a5f6e" }}>
                        {word.hintAr}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Season two: the poster, its countdown and «Remind me». First on a phone. */}
        <div
          className="order-first flex flex-col overflow-hidden rounded-[20px] border lg:order-none"
          style={{
            background: "linear-gradient(180deg,#141116,#0e0f13)",
            borderColor: INK.redEdge,
            color: INK.text,
          }}
        >
          <div
            className="relative h-[170px] shrink-0 overflow-hidden lg:h-auto lg:min-h-[180px] lg:flex-1"
            style={{
              background: "linear-gradient(180deg,#120d14 0%,#1d1420 55%,#2a1a22 100%)",
            }}
          >
            <DoorPoster rtl={rtl} />
            <div className="absolute [inset-inline-end:16px] bottom-3.5 lg:[inset-inline-end:28px] lg:bottom-[22px]">
              <span
                className="inline-block rounded-full border px-3 py-0.5 text-[13px]"
                style={{ borderColor: INK.redEdge, background: INK.redSoft, color: INK.redInk }}
              >
                <span className="lg:hidden">{strings.posterChipShort(info.level)}</span>
                <span className="hidden lg:inline">{strings.posterChip(info.level)}</span>
              </span>
              <h3 className="mt-2 text-[32px] leading-[1.05] font-extrabold tracking-[-.5px] lg:text-[46px]">
                {strings.title}
              </h3>
              <p className="mt-1.5 hidden text-[15px] lg:block" style={{ color: INK.body }}>
                {strings.body}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 px-3.5 pt-3 pb-3.5 lg:gap-3 lg:px-[22px] lg:pt-3.5 lg:pb-[18px]">
            <p className="text-base font-bold" style={{ color: INK.redInk }}>
              {clock ? strings.starts(startDayLabel(clock.at, locale)) : strings.soon}
              {clock && (
                <small
                  className="[margin-inline-start:8px] text-[13px] font-normal"
                  style={{ color: INK.mute }}
                >
                  {startTimeLabel(clock.at, locale)}
                </small>
              )}
            </p>
            {clock && <Clock left={clock.left} units={units} />}
            <SeasonRemindButton seriesId={info.seriesId} surface="finish" strings={strings} big />
          </div>
        </div>
      </div>

      {/* The way on: read it again, all series, and the free first episode of another level. */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="hidden gap-3 lg:flex">
          <button
            type="button"
            onClick={onReadAgain}
            className="h-[50px] rounded-[14px] border px-[26px] text-base font-bold transition-opacity hover:opacity-85 dark:border-[#2a2e38] dark:bg-[#0a0b0d] dark:text-white"
          >
            {strings.readEpisodeAgain}
          </button>
          <Link
            href="/learn/passages/series"
            className="flex h-[50px] items-center rounded-[14px] border px-[26px] text-base font-bold transition-opacity hover:opacity-85 dark:border-[#2a2e38] dark:bg-[#0a0b0d] dark:text-white"
          >
            {allSeries}
          </Link>
        </div>
        {info.neighbour && (
          <Link
            href={`/learn/passages/${info.neighbour.passageId}`}
            className="border-border bg-card flex items-center gap-3 rounded-[14px] border py-1.5 pr-3.5 pl-1.5 transition-colors hover:bg-white/5 dark:border-[#262a33] dark:bg-[#121318]"
          >
            <span className="h-[52px] w-[38px] shrink-0 overflow-hidden rounded-lg">
              <SeriesArt seriesId={info.neighbour.seriesId} />
            </span>
            <span>
              <b className="block text-sm">
                <span className="lg:hidden">{strings.neighbourShort(info.neighbour.title)}</span>
                <span className="hidden lg:inline">{strings.wait(info.neighbour.title)}</span>
              </b>
              <span className="text-muted-foreground text-xs">
                {strings.waitSub(info.neighbour.level)}
              </span>
            </span>
          </Link>
        )}
        <Link
          href="/learn/passages/series"
          className="flex h-[50px] w-full items-center justify-center rounded-[14px] border text-base font-bold lg:hidden dark:border-[#2a2e38] dark:bg-[#0a0b0d] dark:text-white"
        >
          {allSeries}
        </Link>
      </div>

      {(!signedIn || saveFailed) && (
        <p className="text-center text-sm">
          {saveFailed ? (
            <span className="text-danger">{t.passages.savingFailed}</span>
          ) : (
            <Link href="/login" className="text-primary font-medium hover:underline">
              {t.passages.signInToSave}
            </Link>
          )}
        </p>
      )}
    </div>
  );
}
