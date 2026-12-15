"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";

import { streakCardStrings, streakGoal, weekDots, type WeekDot } from "./streak-card-strings";

/*
 * The streak card (permission streakCard): the reference widget he sent on 12-15 — a pink flame in
 * a tile with the streak under it, a big «N / goal» with a glowing bar, and the week's days as
 * ticked circles. On open the week's lit days tick in one by one, today's circle pops last and the
 * flame catches fire from the bottom up; from then on the flame keeps burning (flicker, swaying
 * core, breathing glow, rising embers) for as long as the screen is open. A tap on the flame makes
 * it flare. Pure SVG + CSS + Web Animations; reduced motion shows the lit card at once.
 */

const PINK = "#ff3d6e";
const PINK_HI = "#ff6f92";
const ICE = "#5fb8e8";
const FLAME =
  "M50 116 C25 116 8 98 8 74 C8 52 22 36 32 24 C36 18 38 12 40 6 C48 14 54 24 56 33 C60 28 64 24 70 19 C83 33 92 52 92 74 C92 98 75 116 50 116 Z";
const CORE =
  "M50 110 C38 110 31 102 31 92 C31 81 39 73 47 65 C50 73 55 78 62 79 C66 83 69 88 69 93 C69 103 61 110 50 110 Z";
const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77];

let audio: AudioContext | null = null;
function tone(freq: number, dur = 0.16, vol = 0.045, type: OscillatorType = "sine") {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    audio ??= new Ctx();
    if (audio.state === "suspended") void audio.resume();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + dur);
  } catch {
    // No sound is fine.
  }
}

function vibrate(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Not every browser lets a page vibrate.
  }
}

function weekNames(locale: string | null, weekStart: number): string[] {
  // Arabic day names are long, so Arabic gets the one-letter form.
  const fmt = new Intl.DateTimeFormat(locale ?? "en", {
    weekday: locale === "ar" ? "narrow" : "short",
  });
  const today = new Date();
  const todayIdx = (today.getDay() - weekStart + 7) % 7;
  const names: string[] = [];
  for (let k = 0; k < 7; k++) {
    const day = new Date(today);
    day.setDate(today.getDate() - todayIdx + k);
    names.push(fmt.format(day));
  }
  return names;
}

export function StreakCard({
  days,
  frozen,
  onDone,
  inline,
}: {
  days: number;
  frozen: number;
  onDone: () => void;
  /**
   * Inside the top bar's streak sheet instead of a full screen: the week comes from the learner's
   * real days, the flame lights only when today is done (otherwise it waits, grey, with today's
   * circle pulsing), and the footer replaces the line and «Continue».
   */
  inline?: { dots?: WeekDot[]; litToday: boolean; footer?: ReactNode };
}) {
  const uid = useId().replace(/:/g, "");
  const { locale } = useLocale();
  const s = streakCardStrings(locale);
  const reduced = useReducedMotion() ?? false;
  const weekStart = locale === "ar" ? 6 : 1;
  const computedDots = useMemo(
    () => weekDots(days, frozen, weekStart, new Date().getDay()),
    [days, frozen, weekStart],
  );
  const dots = inline?.dots ?? computedDots;
  const willLight = inline ? inline.litToday : true;
  const isInline = Boolean(inline);
  const names = useMemo(() => weekNames(locale, weekStart), [locale, weekStart]);
  const goal = streakGoal(days);
  const before = willLight ? Math.max(0, days - 1) : days;

  // How many of the week's circles have ticked so far (left to right), and whether the flame is lit.
  const [shownDots, setShownDots] = useState(reduced ? 7 : 0);
  const [lit, setLit] = useState(reduced && willLight);
  const [entered, setEntered] = useState(reduced);
  const flameRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const sparks = useCallback((count: number, reach: number) => {
    const host = flameRef.current;
    if (!host) return;
    const colors = [PINK, PINK_HI, "#ffffff"];
    for (let i = 0; i < count; i++) {
      const d = document.createElement("div");
      d.style.cssText = `position:absolute;left:50%;top:48%;width:6px;height:11px;border-radius:3px;margin:-5px 0 0 -3px;pointer-events:none;background:${colors[i % 3]}`;
      host.appendChild(d);
      const a = (i / count) * Math.PI * 2 - Math.PI / 2 + (Math.random() - 0.5) * 0.35;
      const r = reach * (0.75 + Math.random() * 0.5);
      const deg = a * 57.3 + 90;
      d.animate(
        [
          { transform: `translate(0,0) rotate(${deg}deg) scale(1)`, opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${deg}deg) scale(.3)`,
            opacity: 0,
          },
        ],
        { duration: 800, easing: "cubic-bezier(.2,.8,.3,1)" },
      ).onfinish = () => d.remove();
    }
  }, []);

  useEffect(() => {
    const t = timers.current;
    const prevOverflow = document.body.style.overflow;
    if (!isInline) document.body.style.overflow = "hidden";
    return () => {
      if (!isInline) document.body.style.overflow = prevOverflow;
      t.forEach((id) => window.clearTimeout(id));
    };
  }, [isInline]);

  // The opening: the card rises in, the week's days tick one by one, today pops, the flame catches.
  useEffect(() => {
    if (reduced) return;
    later(() => setEntered(true), 30);
    let at = inline ? 260 : 520;
    dots.forEach((dot, k) => {
      if (dot === "future") return;
      const step = at;
      later(() => {
        setShownDots(k + 1);
        if (dot === "done" || dot === "frozen") {
          tone((NOTES[k] ?? 660) * (dot === "frozen" ? 0.5 : 1));
          vibrate(8);
        }
      }, step);
      at += dot === "today" ? 0 : dot === "miss" ? 70 : 150;
    });
    // Today: its circle pops and the flame catches fire.
    if (!willLight) {
      later(() => setShownDots(7), at);
      return;
    }
    later(() => {
      setShownDots(7);
      setLit(true);
      flameRef.current
        ?.querySelector("svg")
        ?.animate(
          [{ transform: "scale(.9)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" }],
          { duration: 640, easing: "cubic-bezier(.3,1.4,.5,1)" },
        );
      sparks(12, 70);
      [659.25, 783.99, 1046.5].forEach((f, i) =>
        later(() => tone(f, 0.5, 0.04, "triangle"), i * 45),
      );
    }, at + 120);
    later(() => vibrate([30, 50, 22]), at + 620);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once, on open
  }, []);

  const flare = () => {
    if (!lit || reduced) return;
    flameRef.current
      ?.querySelector("svg")
      ?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.12,1.2)" }, { transform: "scale(1)" }],
        { duration: 520, easing: "cubic-bezier(.3,1.4,.5,1)" },
      );
    sparks(8, 55);
    tone(880, 0.3, 0.03, "triangle");
    vibrate(10);
  };

  const subline =
    frozen > 0 ? s.frozen : days === 1 ? s.first : days === goal ? s.goal(days) : s.normal;
  const shownDays = lit ? days : before;
  const barPct = Math.min(100, (shownDays / goal) * 100);

  return (
    <div
      className={
        inline
          ? "relative"
          : "fixed inset-0 z-[200] flex items-center justify-center overflow-hidden px-4"
      }
      style={inline ? undefined : { background: "rgba(0,0,0,.82)", backdropFilter: "blur(10px)" }}
      dir="ltr"
      role={inline ? undefined : "dialog"}
      aria-modal={inline ? undefined : true}
      aria-label={`${s.days(days)} · ${s.label}`}
    >
      <style>{`
        @keyframes sc-flick{0%,100%{transform:scale(1,1) skewX(0)}20%{transform:scale(.98,1.045) skewX(-2deg)}45%{transform:scale(1.02,.975) skewX(1.5deg)}70%{transform:scale(.99,1.03) skewX(-1deg)}}
        @keyframes sc-core{0%,100%{transform:translate(0,0) scale(1)}30%{transform:translate(-1.5px,-2px) scale(.96,1.06)}60%{transform:translate(1.5px,1px) scale(1.03,.97)}}
        @keyframes sc-glow{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
        @keyframes sc-ember{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),-58px) scale(.2);opacity:0}}
        @keyframes sc-pop{0%{transform:scale(0)}60%{transform:scale(1.18)}100%{transform:scale(1)}}
        @keyframes sc-today{0%,100%{box-shadow:0 0 0 0 rgba(255,61,110,.55)}50%{box-shadow:0 0 0 6px rgba(255,61,110,0)}}
        .sc-lit .sc-flame{animation:sc-flick 1.7s ease-in-out infinite}
        .sc-lit .sc-core{animation:sc-core 1.15s ease-in-out infinite}
        .sc-lit .sc-glow{animation:sc-glow 2.2s ease-in-out infinite}
        .sc-ember{animation:sc-ember 2.4s ease-out infinite}
        .sc-pop{animation:sc-pop .42s cubic-bezier(.3,1.4,.5,1) both}
        .sc-wait{animation:sc-today 1.2s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.sc-lit .sc-flame,.sc-lit .sc-core,.sc-lit .sc-glow,.sc-ember,.sc-pop,.sc-wait{animation:none}}
      `}</style>
      <div
        className="flex w-full max-w-[440px] flex-col items-center"
        style={{
          opacity: entered ? 1 : 0,
          transform: entered
            ? "none"
            : inline
              ? "translateY(-6px) scale(.97)"
              : "translateY(18px) scale(.96)",
          transition: "opacity .4s ease, transform .55s cubic-bezier(.3,1.25,.5,1)",
        }}
      >
        {/* The card */}
        <div
          className="w-full rounded-[30px] p-3"
          style={{
            background: "#000",
            boxShadow: "0 0 0 1px rgba(255,255,255,.07), 0 30px 80px rgba(0,0,0,.6)",
          }}
        >
          <div className="flex gap-3">
            {/* Flame tile */}
            <div
              className="flex w-[36%] shrink-0 flex-col items-center justify-center rounded-[22px] px-2 pt-4 pb-3.5"
              style={{ background: "#1c1c1e" }}
            >
              <button
                ref={flameRef}
                type="button"
                onClick={flare}
                aria-label={s.tapFlame}
                className={`relative h-[78px] w-[70px] focus-visible:outline-none ${lit ? "sc-lit" : ""}`}
              >
                <div
                  className="sc-glow pointer-events-none absolute top-1/2 left-1/2 -mt-[52px] -ml-[52px] h-[104px] w-[104px] rounded-full"
                  style={{
                    background: `radial-gradient(circle, rgba(255,61,110,.55), rgba(255,61,110,.18) 45%, transparent 70%)`,
                    opacity: lit ? 1 : 0,
                    transition: "opacity .6s ease",
                  }}
                />
                <svg
                  viewBox="0 0 100 120"
                  width={70}
                  height={84}
                  className="absolute top-[-4px] left-0 overflow-visible"
                  style={{ transformOrigin: "50% 92%" }}
                  aria-hidden
                >
                  <defs>
                    <linearGradient id={`${uid}f`} x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0" stopColor="#ff2d63" />
                      <stop offset="1" stopColor={PINK_HI} />
                    </linearGradient>
                    <clipPath id={`${uid}cl`}>
                      <rect
                        x="0"
                        width="100"
                        height="120"
                        style={{
                          y: lit ? "0px" : "120px",
                          transition: reduced ? undefined : "y .55s cubic-bezier(.3,1,.4,1)",
                        }}
                      />
                    </clipPath>
                  </defs>
                  <g className="sc-flame" style={{ transformOrigin: "50px 116px" }}>
                    <path d={FLAME} fill="#2c2c2e" />
                    <path d={CORE} fill="#3a3a3c" />
                    <g clipPath={`url(#${uid}cl)`}>
                      <path d={FLAME} fill={`url(#${uid}f)`} />
                      <g className="sc-core" style={{ transformOrigin: "50px 112px" }}>
                        <path d={CORE} fill="#ffffff" />
                      </g>
                    </g>
                  </g>
                </svg>
                {lit &&
                  !reduced &&
                  [-10, 6, -3, 12, -14].map((dx, i) => (
                    <span
                      key={i}
                      className="sc-ember pointer-events-none absolute rounded-full"
                      style={
                        {
                          left: `${50 + dx * 0.9}%`,
                          top: "30%",
                          width: i % 2 ? 3 : 4,
                          height: i % 2 ? 3 : 4,
                          background: i % 3 === 2 ? "#ffffff" : PINK_HI,
                          boxShadow: `0 0 6px ${PINK}`,
                          animationDelay: `${i * 0.48}s`,
                          "--dx": `${dx}px`,
                        } as CSSProperties
                      }
                    />
                  ))}
              </button>
              {/* The count rolls from yesterday's number to today's. */}
              <div className="relative mt-2 h-[30px] w-full overflow-hidden text-center">
                <div
                  style={{
                    transform: lit && !reduced ? "translateY(-30px)" : "translateY(0)",
                    transition: reduced
                      ? undefined
                      : "transform .7s cubic-bezier(.3,1.4,.5,1) .15s",
                  }}
                >
                  {(reduced ? [days] : [before, days]).map((n, k) => (
                    <div
                      key={k}
                      dir="auto"
                      className="h-[30px] text-[23px] leading-[30px] font-semibold tracking-[-.3px] text-white"
                    >
                      {s.days(n)}
                    </div>
                  ))}
                </div>
              </div>
              <div dir="auto" className="mt-0.5 text-center text-[13px] text-[#8e8e93]">
                {s.label}
              </div>
            </div>

            {/* Number, bar and the week */}
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
              <div className="px-1.5">
                <div className="flex items-baseline gap-1.5 text-white">
                  <span className="text-[34px] leading-none font-semibold tracking-[-1px] tabular-nums">
                    {shownDays}
                  </span>
                  <span className="text-[16px] text-[#8e8e93]">/ {goal}</span>
                </div>
                <div
                  className="mt-3 h-[13px] w-full overflow-hidden rounded-full"
                  style={{ background: "#1c1c1e" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(barPct, 6)}%`,
                      background: "#f5f5f7",
                      boxShadow: "0 0 14px rgba(255,255,255,.75), 0 0 4px rgba(255,255,255,.9)",
                      transition: reduced ? undefined : "width .8s cubic-bezier(.3,1,.4,1) .1s",
                    }}
                  />
                </div>
              </div>
              <div
                className="flex rounded-[20px] px-1 pt-2.5 pb-2"
                style={{ background: "#1c1c1e" }}
              >
                {dots.map((dot, k) => (
                  <Dot
                    key={k}
                    dot={dot}
                    name={names[k] ?? ""}
                    shown={k < shownDots}
                    lit={lit}
                    reduced={reduced}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {inline ? (
          inline.footer
        ) : (
          <>
            <div
              dir="auto"
              className="mt-6 min-h-[24px] px-4 text-center text-[15px] leading-relaxed text-[#c7c7cc]"
              style={{
                opacity: lit ? 1 : 0,
                transform: lit ? "none" : "translateY(8px)",
                transition: "opacity .5s ease .2s, transform .5s ease .2s",
              }}
            >
              {subline}
            </div>
            <button
              type="button"
              onClick={onDone}
              tabIndex={lit ? 0 : -1}
              className="mt-6 h-14 w-full rounded-[18px] text-lg font-bold text-white active:scale-[.97]"
              style={{
                background: PINK,
                boxShadow: "0 8px 28px rgba(255,61,110,.35)",
                opacity: lit ? 1 : 0,
                transform: lit ? "none" : "translateY(14px)",
                pointerEvents: lit ? "auto" : "none",
                transition: "opacity .5s ease .35s, transform .5s ease .35s",
              }}
            >
              {s.cont}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Dot({
  dot,
  name,
  shown,
  lit,
  reduced,
}: {
  dot: WeekDot;
  name: string;
  shown: boolean;
  lit: boolean;
  reduced: boolean;
}) {
  const filled = shown && (dot === "done" || dot === "frozen" || (dot === "today" && lit));
  const waiting = dot === "today" && !lit;
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
      <div
        className="relative aspect-square w-[86%] max-w-[28px] rounded-full"
        style={{ background: "#2c2c2e" }}
      >
        {waiting && (
          <div
            className={`absolute inset-0 rounded-full ${reduced ? "" : "sc-wait"}`}
            style={{ boxShadow: `inset 0 0 0 1.5px ${PINK}` }}
          />
        )}
        {filled && (
          <div
            className={`absolute inset-0 flex items-center justify-center rounded-full ${reduced ? "" : "sc-pop"}`}
            style={{ background: dot === "frozen" ? ICE : PINK }}
          >
            {dot === "frozen" ? (
              <span className="text-[11px] leading-none text-white">❄</span>
            ) : (
              <svg viewBox="0 0 16 16" className="h-[58%] w-[58%]" aria-hidden>
                <path
                  d="M3.5 8.5 l3 3 l6 -7"
                  stroke="#fff"
                  strokeWidth={2.4}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        )}
      </div>
      <div
        className="text-[10.5px] leading-none tracking-[-.2px] whitespace-nowrap"
        style={{
          color: dot === "today" ? "#fff" : "#aeaeb2",
          fontWeight: dot === "today" ? 600 : 400,
        }}
      >
        {name}
      </div>
    </div>
  );
}
