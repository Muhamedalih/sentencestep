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

/** The time left to the second season, ticking once a minute; null while it has no date. */
export function useSeasonTwoClock(startsAt: string | null) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);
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
  left: { days: number; hours: number; minutes: number } | null;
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
}: {
  seriesId: string;
  surface: "finish" | "corner";
  strings: SeasonEndStrings;
}) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed" | "signedOut">("idle");
  useEffect(() => {
    if (remembered(seriesId)) setState("done");
  }, [seriesId]);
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
        className="mt-3 w-full rounded-xl border px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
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

/** The poster band of season two: a closed door with a red light under it. */
function Poster({ chip }: { chip: string }) {
  return (
    <div className="relative h-24 overflow-hidden" style={{ background: SEASON.poster }}>
      <span
        aria-hidden="true"
        className="absolute bottom-0 rounded-t-md border"
        style={{
          insetInlineStart: 42,
          width: 46,
          height: 70,
          background: "#0b0c10",
          borderColor: "#3b4154",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0"
        style={{
          insetInlineStart: 63,
          width: 4,
          height: 58,
          background: "linear-gradient(0deg,rgba(226,99,107,.9),rgba(226,99,107,.15))",
        }}
      />
      <span
        className="absolute top-3.5 rounded-full border px-2.5 py-0.5 text-xs"
        style={{
          insetInlineEnd: 14,
          color: SEASON.redInk,
          background: SEASON.redSoft,
          borderColor: SEASON.edge,
        }}
      >
        {chip}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-10"
        style={{ background: "linear-gradient(0deg,#0e0f13,transparent)" }}
      />
    </div>
  );
}

/**
 * The finish page of a season's last episode (permission seasonEnd): the season's counts, season two
 * with its countdown and «Remind me», and the free first episode of another level's series.
 */
export function SeasonEndCard({ info }: { info: SeasonEnd }) {
  const { locale } = useLocale();
  const strings = seasonEndStrings(locale);
  const clock = useSeasonTwoClock(info.startsAt);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const stats: [number, string][] = [
    [info.episodes, strings.episodes],
    [info.scenes, strings.scenes],
    [info.words, strings.words],
  ];
  return (
    <div dir={dir} className="mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-3">
        <p className="text-muted-foreground text-base">{strings.whole(info.seriesTitle)}</p>
        <div className="grid grid-cols-3 gap-2">
          {stats.map(([value, label]) => (
            <div
              key={label}
              className="border-border bg-card rounded-2xl border px-2 py-3 text-center"
            >
              <b className="block text-2xl tabular-nums" dir="ltr">
                {value}
              </b>
              <span className="text-muted-foreground text-xs">{label}</span>
            </div>
          ))}
        </div>
        {info.neighbour && (
          <div className="hidden sm:block">
            <NeighbourEpisode neighbour={info.neighbour} strings={strings} long />
          </div>
        )}
      </div>
      <div
        className="overflow-hidden rounded-2xl border"
        style={{ background: SEASON.card, borderColor: SEASON.edge, color: SEASON.text }}
      >
        <Poster chip={strings.chip} />
        <div className="px-4 pt-3 pb-4">
          <small className="text-xs" style={{ color: SEASON.mute }}>
            {strings.tag(info.level)}
          </small>
          <h3 className="mt-0.5 text-lg font-bold">{strings.title}</h3>
          <p className="text-sm" style={{ color: SEASON.body }}>
            {strings.body}
          </p>
          <p className="mt-2 text-sm font-semibold" style={{ color: SEASON.redInk }}>
            {clock ? strings.starts(startDayLabel(clock.at, locale)) : strings.soon}
          </p>
          {clock && <SeasonCountdown left={clock.left} strings={strings} />}
          <SeasonRemindButton seriesId={info.seriesId} surface="finish" strings={strings} />
        </div>
      </div>
      {/* On a phone the other series comes after the season card, so «Remind me» is reached first. */}
      {info.neighbour && (
        <div className="-mt-3 sm:hidden">
          <NeighbourEpisode neighbour={info.neighbour} strings={strings} long />
        </div>
      )}
    </div>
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
          neighbour={{ passageId: first, title: other.title[locale ?? "en"], level: other.level }}
          strings={strings}
          long={false}
        />
      )}
    </div>
  );
}
