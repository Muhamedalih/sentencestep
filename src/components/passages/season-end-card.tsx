"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";
import { requestSeasonTwoReminderAction } from "@/lib/passages/season-end-actions";
import { seasonEndStrings, type SeasonEndStrings } from "@/lib/passages/season-end-strings";
import {
  neighbourSeries,
  startDayLabel,
  timeLeft,
  type SeasonEnd,
  type TimeLeft,
} from "@/lib/passages/season-two";

/** The season's colours: the dark of the series corner, its red, never yellow. */
const SEASON = {
  card: "linear-gradient(180deg,#141116,#0e0f13)",
  edge: "#5a2c32",
  poster: "linear-gradient(160deg,#2a2f3f,#151824)",
  tile: "#101116",
  line: "#2e323d",
  text: "#f2f3f5",
  mute: "#9aa0ab",
  body: "#c9ccd3",
  red: "#b8474f",
  redBright: "#e2636b",
  redSoft: "#3a1a1e",
  redInk: "#f1c9cc",
  green: "#3fb871",
} as const;

const REMIND_KEY = "looma:season-two-remind:v1";

function remembered(seriesId: string): boolean {
  try {
    return (window.localStorage.getItem(REMIND_KEY) ?? "").split(",").includes(seriesId);
  } catch {
    return false;
  }
}

function remember(seriesId: string) {
  try {
    const now = (window.localStorage.getItem(REMIND_KEY) ?? "").split(",").filter(Boolean);
    window.localStorage.setItem(REMIND_KEY, [...new Set([...now, seriesId])].join(","));
  } catch {
    // Storage blocked: the button simply shows again next visit.
  }
}

/**
 * The time left to the second season, ticking every 30 seconds (every second where the seconds are
 * shown); null while it has no date.
 */
export function useSeasonTwoClock(startsAt: string | null, everySecond = false) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), everySecond ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [everySecond]);
  if (!startsAt) return null;
  const at = new Date(startsAt);
  if (now && at.getTime() <= now.getTime()) return null;
  return { at, left: now ? timeLeft(at, now) : null };
}

/** Days, hours and minutes as three small tiles. */
export function SeasonCountdown({
  left,
  strings,
}: {
  left: TimeLeft | null;
  strings: SeasonEndStrings;
}) {
  const cells: [string, string][] = [
    [left ? String(left.days) : "–", strings.days],
    [left ? String(left.hours).padStart(2, "0") : "–", strings.hours],
    [left ? String(left.minutes).padStart(2, "0") : "–", strings.minutes],
  ];
  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {cells.map(([value, label]) => (
        <div
          key={label}
          className="rounded-xl border py-1.5 text-center"
          style={{ background: SEASON.tile, borderColor: SEASON.line }}
        >
          <b className="block text-xl tabular-nums" dir="ltr" style={{ color: SEASON.text }}>
            {value}
          </b>
          <span className="text-xs" style={{ color: SEASON.mute }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/** «Remind me when it starts»: records the wish once, then says so. */
export function SeasonRemindButton({
  seriesId,
  surface,
  strings,
  big = false,
}: {
  seriesId: string;
  surface: "finish" | "corner";
  strings: SeasonEndStrings;
  /** The finale page: a 54px button, and «We will tell you» in a box of the same size. */
  big?: boolean;
}) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed" | "signedOut">("idle");
  useEffect(() => {
    if (remembered(seriesId)) setState("done");
  }, [seriesId]);
  if (state === "done" && big) {
    return (
      <p
        className="flex h-[54px] w-full items-center justify-center rounded-[14px] border text-lg font-bold"
        style={{ background: "#16301f", borderColor: "#2a5a3b", color: SEASON.green }}
      >
        {strings.reminded}
      </p>
    );
  }
  if (state === "done") {
    return (
      <p className="mt-3 text-center text-sm font-medium" style={{ color: SEASON.green }}>
        {strings.reminded}
      </p>
    );
  }
  const ask = async () => {
    setState("busy");
    const result = await requestSeasonTwoReminderAction(seriesId, surface).catch(() => ({
      ok: false as const,
      reason: "error" as const,
    }));
    if (result.ok) {
      remember(seriesId);
      setState("done");
    } else setState(result.reason === "signedOut" ? "signedOut" : "failed");
  };
  return (
    <>
      <button
        type="button"
        onClick={() => void ask()}
        disabled={state === "busy"}
        className={
          big
            ? "h-[54px] w-full rounded-[14px] border text-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            : "mt-3 w-full rounded-xl border px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        }
        style={{ background: SEASON.red, borderColor: SEASON.edge }}
      >
        🔔 {strings.remind}
      </button>
      {state === "failed" && (
        <p className="mt-2 text-center text-sm" style={{ color: SEASON.redInk }}>
          {strings.remindFailed}
        </p>
      )}
      {state === "signedOut" && (
        <p className="mt-2 text-center text-sm">
          <Link href="/login" className="font-medium underline" style={{ color: SEASON.redInk }}>
            {strings.signInToRemind}
          </Link>
        </p>
      )}
    </>
  );
}

/** The free first episode of the nearest other level's series, while season two is not out. */
export function NeighbourEpisode({
  neighbour,
  strings,
  long,
}: {
  neighbour: NonNullable<SeasonEnd["neighbour"]>;
  strings: SeasonEndStrings;
  long: boolean;
}) {
  return (
    <Link
      href={`/learn/passages/${neighbour.passageId}`}
      className="mt-3 flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-colors hover:bg-white/5"
      style={{ borderColor: SEASON.line, color: SEASON.text }}
    >
      <i
        aria-hidden="true"
        className="size-9 shrink-0 rounded-lg"
        style={{ background: "linear-gradient(160deg,#3a5a7a,#1d2a3a)" }}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">
          {long ? strings.wait(neighbour.title) : strings.tryNeighbour(neighbour.title)}
        </span>
        <span className="block text-xs" style={{ color: SEASON.mute }}>
          {long ? strings.waitSub(neighbour.level) : strings.free(neighbour.level)}
        </span>
      </span>
    </Link>
  );
}

/** Home's corner and series strip once the season is over (permission seasonEnd): the button's words. */
export function seasonTwoGoLabel(
  strings: SeasonEndStrings,
  clock: ReturnType<typeof useSeasonTwoClock>,
): string {
  return clock ? strings.cornerGo(clock.left?.days ?? 0) : strings.cornerGoSoon;
}

/** Home's corner and series strip once the season is over: season two, its countdown and «Remind me». */
export function SeasonTwoPanel({
  seriesId,
  seriesTitle,
  clock,
  heading: Heading = "h3",
}: {
  seriesId: string;
  seriesTitle: string;
  clock: ReturnType<typeof useSeasonTwoClock>;
  heading?: "h3" | "h4";
}) {
  const { locale } = useLocale();
  const strings = seasonEndStrings(locale);
  const other = neighbourSeries(seriesId);
  const first = other?.episodes[0]?.passageId;
  return (
    <div>
      <Heading>{strings.popHeading}</Heading>
      <p className="mt-1 text-sm" style={{ color: SEASON.body }}>
        {strings.popBody(seriesTitle, clock ? startDayLabel(clock.at, locale) : null)}
      </p>
      {clock && <SeasonCountdown left={clock.left} strings={strings} />}
      <SeasonRemindButton seriesId={seriesId} surface="corner" strings={strings} />
      {other && first && (
        <NeighbourEpisode
          neighbour={{
            seriesId: other.id,
            passageId: first,
            title: other.title[locale ?? "en"],
            level: other.level,
          }}
          strings={strings}
          long={false}
        />
      )}
    </div>
  );
}
