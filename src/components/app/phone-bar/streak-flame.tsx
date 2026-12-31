"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Flame, Snowflake } from "lucide-react";

import { PvLink } from "@/components/phone-visual/pv-link";
import { useFeatures } from "@/components/providers/feature-provider";
import { Spark } from "@/components/spark/spark";
import { useLocale } from "@/components/providers/locale-provider";
import { StreakCard } from "@/components/streak-flame/streak-card";
import type { WeekDot } from "@/components/streak-flame/streak-card-strings";
import { fetchStreakCalendarAction } from "@/lib/features/calendar-actions";
import type { StreakCalendarData } from "@/lib/features/calendar-actions";
import { addDays } from "@/lib/features/streak-freeze";
import { PROGRESS_HREF, progressPageStrings } from "@/lib/progress-page/strings";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import { liveStreakDays, todayLocalISODate } from "@/lib/progress/streak";
import type { StreakState } from "@/lib/progress/types";
import { cn } from "@/lib/utils";

import { PHONE_BAR, phoneBarStrings } from "./strings";

/**
 * The streak flame of the phone top bar (permission "phoneProfileBar"): a pill with the flame in a
 * small circle and the days in a row beside it. Lit (orange) once a lesson is done today, grey until
 * then, and 0 once the streak has lapsed (the same reading as liveStreakDays: today, yesterday or the
 * one forgiven day). A tap opens a small sheet under it with the last seven days (practised, forgiven,
 * covered by a freeze) and the freezes left this month; that week is read only on the first tap.
 * With permission progressPage a tap opens «تقدّمي» instead, which has the week.
 */
export function StreakFlame({ streak }: { streak: StreakState | null }) {
  const { t, locale } = useLocale();
  const s = phoneBarStrings(locale);
  // Permission streakCard: the sheet is the pink streak card and the bar's flame is pink and burning.
  const {
    streakCard: card,
    sparkIdentity: spark,
    phoneVisual: quiet,
    progressPage,
  } = useFeatures().rollouts;
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState<string | null>(null);
  const [week, setWeek] = useState<StreakCalendarData | null | undefined>(undefined);
  const box = useRef<HTMLDivElement>(null);

  // The learner's own calendar day is only known in the browser.
  useEffect(() => setToday(todayLocalISODate()), []);

  useEffect(() => {
    if (!open || !today || week !== undefined) return;
    (quiet
      ? quietCall("streakCalendar", addDays(today, -6), today, today)
      : fetchStreakCalendarAction(addDays(today, -6), today, today)
    )
      .then((data) => setWeek(data))
      .catch(() => setWeek(null));
  }, [open, today, week, quiet]);

  useEffect(() => {
    if (!open) return;
    function onDown(event: PointerEvent) {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const days = streak && today ? liveStreakDays(streak, today) : 0;
  const lit = Boolean(streak && today && streak.lastActiveDate === today);
  const headline =
    days === 0
      ? s.streakNone
      : days === 1
        ? s.streakOne
        : days === 2
          ? s.streakTwo
          : (days > 10 ? s.streakMany : s.streakDays).replace("{n}", String(days));

  const remaining = week?.freezesRemaining ?? 0;
  const freezeText =
    remaining === 0
      ? t.streakCalendar.noFreezes
      : remaining === 1
        ? t.streakCalendar.freezesLeftOne
        : t.streakCalendar.freezesLeft.replace("{n}", String(remaining));
  const weekDays = today ? Array.from({ length: 7 }, (_unused, i) => addDays(today, i - 6)) : [];
  const dayFormat = new Intl.DateTimeFormat(locale ?? "en", { weekday: "narrow" });

  // The streak card's week: the calendar week around today (Saturday first in Arabic).
  const cardDots: WeekDot[] = [];
  if (card && today && week) {
    const weekStart = locale === "ar" ? 6 : 1;
    const [ty, tm, td] = today.split("-").map(Number);
    const todayIdx = (new Date(ty ?? 1970, (tm ?? 1) - 1, td ?? 1).getDay() - weekStart + 7) % 7;
    for (let k = 0; k < 7; k++) {
      const back = todayIdx - k;
      const kind =
        back >= 0 ? week.days.find((day) => day.day === addDays(today, -back))?.kind : undefined;
      cardDots.push(
        back < 0
          ? "future"
          : back === 0
            ? "today"
            : kind === "frozen"
              ? "frozen"
              : kind === "active" || kind === "grace"
                ? "done"
                : "miss",
      );
    }
  }
  const pink = "#ff3d6e";
  const flameOn = card ? pink : PHONE_BAR.flame;

  const pillClass =
    "flex h-10 items-center gap-1.5 rounded-full ps-1 pe-3 transition-transform active:scale-95";
  const pill = (
    <>
      <span
        className="grid size-8 place-items-center rounded-full"
        style={{ background: PHONE_BAR.pillInner }}
        aria-hidden="true"
      >
        {spark ? (
          // The spark identity: «شرارة» herself, awake once today's lesson is done, sleepy until then.
          <Spark size={22} face={lit ? "idle" : "sleepy"} dim={!lit} still={!lit} />
        ) : (
          <Flame
            className={cn("size-[18px]", card && lit && "pb-burn")}
            strokeWidth={2}
            style={{
              color: lit ? flameOn : PHONE_BAR.flameOff,
              fill: lit ? flameOn : PHONE_BAR.flameOff,
              fillOpacity: lit ? 0.9 : 0.35,
            }}
          />
        )}
      </span>
      <b
        className="text-[16px] leading-none font-bold tabular-nums"
        style={{ color: lit ? PHONE_BAR.ink : PHONE_BAR.mute }}
      >
        {days}
      </b>
    </>
  );

  if (progressPage)
    return (
      <PvLink
        href={PROGRESS_HREF}
        warm
        aria-label={`${headline}. ${progressPageStrings(locale).title}`}
        className={pillClass}
        style={{ background: PHONE_BAR.pill }}
      >
        {pill}
      </PvLink>
    );

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={headline}
        className={pillClass}
        style={{ background: PHONE_BAR.pill }}
      >
        {pill}
      </button>

      {card && (
        <style>{`
          @keyframes pb-burn{0%,100%{transform:scale(1,1) skewX(0)}25%{transform:scale(.95,1.08) skewX(-3deg)}55%{transform:scale(1.04,.96) skewX(2deg)}80%{transform:scale(.98,1.05) skewX(-1deg)}}
          .pb-burn{transform-origin:50% 90%;animation:pb-burn 1.6s ease-in-out infinite;filter:drop-shadow(0 0 4px rgba(255,61,110,.7))}
          @media (prefers-reduced-motion: reduce){.pb-burn{animation:none}}
        `}</style>
      )}

      {open && card && (
        <div className="absolute end-0 top-[calc(100%+8px)] z-[70] w-[min(23rem,calc(100vw-24px))]">
          {week === undefined ? (
            <div className="h-[150px] animate-pulse rounded-[30px] bg-black" />
          ) : (
            <StreakCard
              days={days}
              frozen={0}
              onDone={() => setOpen(false)}
              inline={{
                dots: cardDots.length === 7 ? cardDots : undefined,
                litToday: lit,
                footer: week ? (
                  <p
                    className="mt-2 flex w-full items-center gap-2 rounded-[18px] bg-black px-4 py-3 text-[12.5px] text-[#aeaeb2]"
                    dir="auto"
                  >
                    <Snowflake className="size-4 shrink-0 text-sky-400" aria-hidden="true" />
                    {freezeText}
                  </p>
                ) : null,
              }}
            />
          )}
        </div>
      )}

      {open && !card && (
        <div
          className="absolute end-0 top-[calc(100%+8px)] z-[70] w-[17.5rem] rounded-2xl border p-4 shadow-2xl shadow-black/50"
          style={{
            background: PHONE_BAR.drawer,
            borderColor: PHONE_BAR.hairline,
            color: PHONE_BAR.ink,
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="grid size-11 shrink-0 place-items-center rounded-full"
              style={{ background: PHONE_BAR.pillInner }}
              aria-hidden="true"
            >
              <Flame
                className="size-6"
                style={{
                  color: lit ? PHONE_BAR.flame : PHONE_BAR.flameOff,
                  fill: lit ? PHONE_BAR.flame : PHONE_BAR.flameOff,
                  fillOpacity: lit ? 0.9 : 0.35,
                }}
              />
            </span>
            <span className="min-w-0" dir="auto">
              <b className="block text-[16px] leading-tight font-bold">{headline}</b>
              <small className="mt-0.5 block text-[12px]" style={{ color: PHONE_BAR.mute }}>
                {lit ? s.doneToday : s.notYetToday}
              </small>
            </span>
          </div>

          {week !== null && (
            <>
              <div className="mt-4 flex justify-between" dir="ltr">
                {weekDays.map((iso) => {
                  const kind = week?.days.find((day) => day.day === iso)?.kind ?? "none";
                  const [y, m, d] = iso.split("-").map(Number);
                  const date = new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
                  return (
                    <span key={iso} className="flex flex-col items-center gap-1.5">
                      <span
                        className={cn(
                          "grid size-[30px] place-items-center rounded-full border-2",
                          week === undefined && "animate-pulse",
                          iso === today && kind === "none" && "border-dashed",
                        )}
                        style={
                          kind === "active"
                            ? { background: PHONE_BAR.flame, borderColor: PHONE_BAR.flame }
                            : kind === "frozen"
                              ? { background: "rgba(56,189,248,.15)", borderColor: "#38bdf8" }
                              : kind === "grace"
                                ? { borderColor: "rgba(255,122,26,.5)" }
                                : { borderColor: PHONE_BAR.hairline }
                        }
                      >
                        {kind === "frozen" ? (
                          <Snowflake className="size-3.5 text-sky-400" aria-hidden="true" />
                        ) : kind === "none" ? null : (
                          <Check
                            className="size-3.5"
                            style={{ color: kind === "active" ? "#fff" : PHONE_BAR.flame }}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <small className="text-[11px]" style={{ color: PHONE_BAR.mute }}>
                        {dayFormat.format(date)}
                      </small>
                    </span>
                  );
                })}
              </div>
              {week && (
                <p
                  className="mt-3.5 flex items-center gap-2 border-t pt-3 text-[12.5px]"
                  style={{ borderColor: PHONE_BAR.hairline, color: PHONE_BAR.mute }}
                  dir="auto"
                >
                  <Snowflake className="size-4 shrink-0 text-sky-400" aria-hidden="true" />
                  {freezeText}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
