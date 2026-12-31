"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "framer-motion";

import { PvLink } from "@/components/phone-visual/pv-link";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { SPARK_BODY, SPARK_DEEP, SPARK_SOFT } from "@/components/spark/geometry";
import { SparkPaths } from "@/components/spark/spark-shape";
import { PROGRESS_HREF } from "@/lib/progress-page/strings";
import { stairSteps, type StepState } from "@/lib/streak-flame/signal";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";

import { streakFlameStrings, streakFlameSubline } from "./strings";
import { useWeekGoal } from "./use-week-goal";

/*
 * «شعلة الدرج» — the approved mock-up reports/streak-flame-stairs-2026-12-14.html, palette «غروب».
 * The learner drags a spark up seven steps (the last seven days, today on top); every lit step
 * plays a rising note and a tiny vibration; the top step lights the flame, the number rolls on, and
 * a light double vibration lands once the flame is full. Pure SVG + CSS + pointer events.
 */

const FLAME =
  "M100 8 C118 46 168 78 168 140 C168 192 136 222 100 222 C64 222 32 192 32 140 C32 104 50 84 62 68 C64 94 74 104 86 108 C80 70 88 36 100 8 Z";
const CORE =
  "M100 96 C112 120 134 134 134 162 C134 188 118 204 100 204 C82 204 66 188 66 162 C66 136 88 120 100 96 Z";
const NOTES = [392, 440, 523.25, 587.33, 659.25, 783.99, 880];
const SUNSET = {
  V: "#7c5cff",
  P: "#e05fc4",
  C: "#ff8fa3",
  L: "#ffc2cf",
  glow: "224,95,196",
  deep: "124,92,255",
};
// Permission streakCard: the same staircase in the pink of the streak card (#ff3d6e).
const PINK = {
  V: "#ff2d63",
  P: "#ff3d6e",
  C: "#ff6f92",
  L: "#ffd0dc",
  glow: "255,61,110",
  deep: "255,45,99",
};
const NO_STEP = { cx: 25, cy: 138 };

/*
 * The staircase's drawing, in the units of its own viewBox. The phone's is narrow and steep; from a
 * tablet's width up it is wide and low, so the flame, the stairs and the button all fit a laptop.
 */
const PHONE_STAIRS = {
  ...{ w: 340, h: 200, left: 4, stepW: 42, gap: 4.3, first: 29, rise: 21, floor: 180, rx: 9 },
  ...{ label: 194, labelSize: 9.5 },
};
const WIDE_STAIRS = {
  ...{ w: 580, h: 152, left: 0, stepW: 76, gap: 8, first: 34, rise: 16, floor: 130, rx: 12 },
  ...{ label: 148, labelSize: 13 },
};
/** A phone whose window is short (its browser's bars are showing): the same stairs, lower. */
const SHORT_STAIRS = {
  ...{ w: 340, h: 160, left: 4, stepW: 42, gap: 4.3, first: 29, rise: 15.5, floor: 140, rx: 9 },
  ...{ label: 154, labelSize: 9.5 },
};
/** Pixels of drag from the first step to the flame on a phone. */
const DRAG_SPAN = 230;
/** The same on the wide staircase, as a share of its width: the spark stays by the pointer. */
const WIDE_DRAG_SHARE = 0.67;

/*
 * The wide screen is measured in one unit, --u: everything on it, the button included, adds up to
 * under 600 units of the 650 a window's height is cut into, so all of it is on screen at any height
 * and grows a little on a tall one.
 */
const WIDE_UNIT = { "--u": "min(100dvh / 650, 100vw / 660, 1.3px)" } as CSSProperties;
const u = (n: number) => `calc(var(--u) * ${n})`;

const WIDE_QUERY = "(min-width: 768px)";
// The phone's own sizes need about 780px of height; under that «Continue» would fall off the screen.
const SHORT_QUERY = "(max-width: 767.98px) and (max-height: 799.98px)";
/** What a short phone leaves the flame once the texts, the stairs and the button have their place. */
const SHORT_FLAME = "clamp(80px, 100dvh - 474px, 230px)";
const SHORT_BOTTOM = "max(16px, env(safe-area-inset-bottom))";
const PHONE_BOTTOM = "max(28px, env(safe-area-inset-bottom))";
/*
 * With the button to «تقدّمي» over «Continue» (permission progressPage) the flame has 58px less on a
 * phone. The values are the approved mock-up's (reports/progress-places-mockup-2027-01-01.html).
 */
const LINKED_FLAME = "clamp(80px, 100dvh - 570px, 230px)";
const LINKED_SHORT_FLAME = "clamp(80px, 100dvh - 486px, 230px)";
/** On a laptop the two share the stairs' width, 12px apart. */
const LINK_WIDTH = "calc((100% - 12px) * 1.35 / 2.35)";

const screenNow = () =>
  window.matchMedia(WIDE_QUERY).matches
    ? "wide"
    : window.matchMedia(SHORT_QUERY).matches
      ? "short"
      : "phone";
const onScreenChange = (changed: () => void) => {
  const queries = [WIDE_QUERY, SHORT_QUERY].map((query) => window.matchMedia(query));
  queries.forEach((media) => media.addEventListener("change", changed));
  return () => queries.forEach((media) => media.removeEventListener("change", changed));
};

let audio: AudioContext | null = null;
function tone(freq: number, dur = 0.18, vol = 0.05, type: OscillatorType = "sine") {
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

function weekdayNames(locale: string | null): string[] {
  const fmt = new Intl.DateTimeFormat(locale ?? "en", { weekday: "short" });
  const names: string[] = [];
  const today = new Date();
  for (let back = 6; back >= 0; back--) {
    const day = new Date(today);
    day.setDate(today.getDate() - back);
    names.push(fmt.format(day));
  }
  return names;
}

export function StreakFlame({
  days,
  frozen,
  onDone,
  pink = false,
}: {
  days: number;
  frozen: number;
  onDone: () => void;
  pink?: boolean;
}) {
  // The spark identity (sparkIdentity): the dragged spark and the big flame are «شرارة» herself, in pink.
  const { sparkIdentity: spark, progressPage } = useFeatures().rollouts;
  // Permission progressPage: the week's goal under the streak, and a button that opens «تقدّمي».
  const linked = useAuthUserId() !== null && progressPage;
  const week = useWeekGoal(linked);
  const { V, P, C, L, glow, deep } = pink || spark ? PINK : SUNSET;
  const uid = useId().replace(/:/g, "");
  const { locale } = useLocale();
  const s = streakFlameStrings(locale);
  const reduced = useReducedMotion() ?? false;
  const screen = useSyncExternalStore(onScreenChange, screenNow, () => "phone");
  const wide = screen === "wide";
  const short = screen === "short";
  const stairs = wide ? WIDE_STAIRS : short ? SHORT_STAIRS : PHONE_STAIRS;
  const steps = useMemo(() => stairSteps(days, frozen), [days, frozen]);
  const names = useMemo(() => weekdayNames(locale), [locale]);
  const geo = useMemo(
    () =>
      steps.map((state, i) => {
        const x = stairs.left + i * (stairs.stepW + stairs.gap);
        const top = stairs.floor - stairs.first - i * stairs.rise;
        return { state, x, top, cx: x + stairs.stepW / 2, cy: top - 13 };
      }),
    [steps, stairs],
  );

  const [p, setP] = useState(0);
  const [lit, setLit] = useState(false);
  const [rolled, setRolled] = useState(false);
  const pRef = useRef(0);
  const litRef = useRef(false);
  const lastStep = useRef(0);
  const drag = useRef<{ x: number; y: number; p0: number; span: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const flameRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    const unlock = lockBodyScroll();
    return () => {
      unlock();
      t.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const setProgress = useCallback(
    (next: number, audible: boolean) => {
      pRef.current = next;
      setP(next);
      const reached = Math.round(next * 6);
      if (audible && reached > lastStep.current) {
        const state = steps[reached];
        if (state && state !== "miss" && state !== "today") {
          tone((NOTES[reached] ?? 440) * (state === "frozen" ? 0.5 : 1));
          vibrate(8);
        } else if (state === "miss") {
          // An empty day still answers the spark: a soft, hollow echo (two quiet low notes) and a
          // lighter tap, so a first day's climb is not silent.
          const base = (NOTES[reached] ?? 440) / 2;
          tone(base, 0.45, 0.022, "triangle");
          window.setTimeout(() => tone(base * 1.5, 0.5, 0.012, "sine"), 90);
          vibrate(4);
        }
      }
      lastStep.current = reached;
    },
    [steps],
  );

  const burst = useCallback(() => {
    const host = flameRef.current;
    if (!host) return;
    const colors = [V, P, C, "#ffffff"];
    for (let i = 0; i < 14; i++) {
      const d = document.createElement("div");
      d.style.cssText = `position:absolute;left:50%;top:62%;width:8px;height:14px;border-radius:4px;margin:-7px 0 0 -4px;pointer-events:none;background:${colors[i % 4]}`;
      host.appendChild(d);
      const a = (i / 14) * Math.PI * 2 - Math.PI / 2 + (Math.random() - 0.5) * 0.3;
      const r = 95 + Math.random() * 50;
      const deg = a * 57.3 + 90;
      d.animate(
        [
          { transform: `translate(0,0) rotate(${deg}deg) scale(1)`, opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${deg}deg) scale(.3)`,
            opacity: 0,
          },
        ],
        { duration: 900, easing: "cubic-bezier(.2,.8,.3,1)" },
      ).onfinish = () => d.remove();
    }
  }, [V, P, C]);

  const ignite = useCallback(() => {
    if (litRef.current) return;
    litRef.current = true;
    drag.current = null;
    pRef.current = 1;
    setP(1);
    setLit(true);
    if (!reduced) {
      flameRef.current
        ?.querySelector("svg")
        ?.animate(
          [{ transform: "scale(.92)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }],
          { duration: 620, easing: "cubic-bezier(.3,1.4,.5,1)" },
        );
      burst();
      [523.25, 659.25, 783.99].forEach((f, i) =>
        later(() => tone(f, 0.5, 0.045, "triangle"), i * 40),
      );
    }
    later(() => setRolled(true), reduced ? 0 : 300);
    // The light double tap once the flame is full.
    later(
      () => {
        vibrate([30, 50, 22]);
        if (!reduced) {
          frameRef.current?.animate(
            [
              { transform: "translateX(0)" },
              { transform: "translateX(-3px)" },
              { transform: "translateX(3px)" },
              { transform: "translateX(-2px)" },
              { transform: "translateX(2px)" },
              { transform: "translateX(0)" },
            ],
            { duration: 260 },
          );
        }
      },
      reduced ? 0 : 560,
    );
  }, [burst, reduced]);

  // Reduced motion: the flame lights by itself.
  useEffect(() => {
    if (!reduced) return;
    const id = window.setTimeout(ignite, 600);
    return () => window.clearTimeout(id);
  }, [reduced, ignite]);

  // The spark hops on the first step until it is touched.
  const [hop, setHop] = useState(false);
  useEffect(() => {
    if (lit || reduced) return;
    const id = window.setInterval(() => {
      if (pRef.current < 0.02 && !drag.current) {
        setHop(true);
        window.setTimeout(() => setHop(false), 260);
      }
    }, 1600);
    return () => window.clearInterval(id);
  }, [lit, reduced]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (litRef.current) return;
    const span = wide ? e.currentTarget.getBoundingClientRect().width * WIDE_DRAG_SHARE : DRAG_SPAN;
    drag.current = { x: e.clientX, y: e.clientY, p0: pRef.current, span };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || litRef.current) return;
    const delta = d.y - e.clientY + (e.clientX - d.x) * 0.7;
    const next = Math.max(0, Math.min(1, d.p0 + delta / d.span));
    setProgress(next, true);
    if (next >= 1) ignite();
  };
  const onPointerEnd = () => {
    if (!drag.current || litRef.current) {
      drag.current = null;
      return;
    }
    drag.current = null;
    const from = pRef.current;
    const t0 = performance.now();
    const back = (t: number) => {
      if (litRef.current || drag.current) return;
      const k = Math.min(1, (t - t0) / 380);
      setProgress(from * Math.pow(1 - k, 3), false);
      if (k < 1) requestAnimationFrame(back);
    };
    requestAnimationFrame(back);
  };
  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if ((e.key !== "Enter" && e.key !== " ") || litRef.current) return;
    e.preventDefault();
    const t0 = performance.now();
    const up = (t: number) => {
      if (litRef.current) return;
      const next = Math.min(1, (t - t0) / 1100);
      setProgress(next, true);
      if (next < 1) requestAnimationFrame(up);
      else ignite();
    };
    requestAnimationFrame(up);
  };

  // The spark's place on the stairs: a little hop between two steps.
  const f = p * 6;
  const i0 = Math.min(5, Math.floor(f));
  const fr = f - i0;
  const a = geo[i0] ?? NO_STEP;
  const b = geo[i0 + 1] ?? a;
  const sx = a.cx + (b.cx - a.cx) * fr;
  const sy = a.cy + (b.cy - a.cy) * fr - Math.sin(fr * Math.PI) * 16 - (hop ? 10 : 0);
  const reached = Math.round(p * 6);
  const fill = lit ? 1 : p * 0.72;
  const subline = streakFlameSubline(s, days, frozen, week);
  const milestone = days === 7 || days === 30 || days === 100;
  const ink = "var(--foreground)";
  const isOn = (state: StepState, i: number) =>
    state === "today" ? lit : (state === "done" || state === "frozen") && i <= reached;

  return (
    <div
      className="bg-background text-foreground fixed inset-0 z-[200] flex justify-center overflow-hidden"
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-label={s.title(days)}
    >
      <style>{`
        @keyframes sf-flick{0%,100%{transform:scale(1,1) skewX(0)}25%{transform:scale(.985,1.03) skewX(-1.5deg)}50%{transform:scale(1.01,.985) skewX(1deg)}75%{transform:scale(.99,1.02) skewX(-.5deg)}}
        @keyframes sf-ring{0%{transform:scale(.4);opacity:.9}100%{transform:scale(4.2);opacity:0}}
        @keyframes sf-chev{0%{opacity:0;transform:translate(0,4px)}50%{opacity:1}100%{opacity:0;transform:translate(6px,-8px)}}
        .sf-lit .sf-flame{animation:sf-flick 2.4s ease-in-out infinite}
        .sf-ring{animation:sf-ring .9s ease-out forwards}
        .sf-chev{animation:sf-chev 1.4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.sf-lit .sf-flame,.sf-chev{animation:none}}
      `}</style>
      <div
        ref={frameRef}
        className={
          wide
            ? "relative flex h-full flex-col items-center justify-center"
            : "relative flex h-full w-full max-w-[420px] flex-col items-center"
        }
        style={wide ? WIDE_UNIT : undefined}
      >
        <div
          className={
            wide
              ? "flex flex-col items-center"
              : `flex flex-1 flex-col items-center justify-center pb-4 ${
                  // A line of two rows takes its room from the flame, never from the buttons.
                  linked ? "min-h-0 *:shrink-0" : ""
                }`
          }
        >
          <div
            ref={flameRef}
            className={`relative h-[230px] w-[200px] ${lit ? "sf-lit" : ""}`}
            style={
              wide
                ? { width: u(165.2), height: u(190) }
                : linked
                  ? {
                      height: short ? LINKED_SHORT_FLAME : LINKED_FLAME,
                      minHeight: 56,
                      flexShrink: 1,
                    }
                  : short
                    ? { width: `calc(${SHORT_FLAME} * 0.87)`, height: SHORT_FLAME }
                    : { marginTop: "max(0px, 6dvh)" }
            }
          >
            <div
              className="pointer-events-none absolute top-[58%] left-1/2 -mt-[130px] -ml-[130px] h-[260px] w-[260px] rounded-full transition-opacity duration-500"
              style={{
                ...(wide && {
                  width: u(220),
                  height: u(220),
                  marginTop: u(-110),
                  marginLeft: u(-110),
                }),
                opacity: lit ? 1 : p * 0.55,
                background: `radial-gradient(circle,rgba(${glow},.26),rgba(${deep},.09) 45%,transparent 70%)`,
              }}
            />
            {lit && !reduced && (
              <>
                <div
                  className="sf-ring pointer-events-none absolute top-[62%] left-1/2 -mt-[30px] -ml-[30px] h-[60px] w-[60px] rounded-full opacity-0"
                  style={{ border: `3px solid ${P}` }}
                />
                {milestone && (
                  <div
                    className="sf-ring pointer-events-none absolute top-[62%] left-1/2 -mt-[30px] -ml-[30px] h-[60px] w-[60px] rounded-full opacity-0"
                    style={{ border: `3px solid ${V}`, animationDelay: "180ms" }}
                  />
                )}
              </>
            )}
            <svg
              viewBox="0 0 200 230"
              width={200}
              height={230}
              className="overflow-visible"
              style={{
                transformOrigin: "50% 90%",
                ...((wide || short || linked) && { width: "100%", height: "100%" }),
              }}
              aria-hidden
            >
              <defs>
                <linearGradient id={`${uid}f`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor={V} />
                  <stop offset=".5" stopColor={P} />
                  <stop offset="1" stopColor={C} />
                </linearGradient>
                <linearGradient id={`${uid}c`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor={L} />
                </linearGradient>
                <clipPath id={`${uid}cl`}>
                  <rect
                    x="0"
                    width="200"
                    height="230"
                    style={{
                      y: `${230 - fill * 230}px`,
                      transition: lit && !reduced ? "y .5s cubic-bezier(.3,1,.4,1)" : undefined,
                    }}
                  />
                </clipPath>
              </defs>
              {spark ? (
                <g className="sf-flame" style={{ transformOrigin: "100px 222px" }}>
                  <g transform="translate(-32 -15.6) scale(2.2)">
                    <path
                      d={SPARK_BODY.front}
                      fill={`rgba(${deep},.08)`}
                      stroke={lit ? "transparent" : ink}
                      strokeOpacity={0.16}
                      strokeWidth={0.9}
                      strokeDasharray="2.3 2.3"
                    />
                  </g>
                  <g clipPath={`url(#${uid}cl)`}>
                    <g transform="translate(-32 -15.6) scale(2.2)">
                      <SparkPaths fill={`url(#${uid}f)`} face={lit ? "happy" : "none"} />
                    </g>
                  </g>
                </g>
              ) : (
                <g className="sf-flame" style={{ transformOrigin: "100px 222px" }}>
                  <path
                    d={FLAME}
                    fill={`rgba(${deep},.08)`}
                    stroke={lit ? "transparent" : ink}
                    strokeOpacity={0.16}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <g clipPath={`url(#${uid}cl)`}>
                    <path d={FLAME} fill={`url(#${uid}f)`} />
                    <path d={CORE} fill={`url(#${uid}c)`} opacity={0.95} />
                  </g>
                </g>
              )}
            </svg>
          </div>

          <div
            className="relative mt-1.5 h-[84px] w-[240px] overflow-hidden text-center"
            style={wide ? { marginTop: u(2), height: u(74), width: u(240) } : undefined}
          >
            <div
              style={{
                transform: rolled ? `translateY(${wide ? u(-74) : "-84px"})` : "translateY(0)",
                transition: "transform .7s cubic-bezier(.3,1.4,.5,1)",
              }}
            >
              {[Math.max(0, days - 1), days].map((n, k) => (
                <div
                  key={k}
                  className="h-[84px] text-[76px] leading-[84px] font-extrabold tracking-[-2px]"
                  style={{
                    ...(wide && { height: u(74), fontSize: u(68), lineHeight: u(74) }),
                    background: `linear-gradient(180deg,${C},${P} 55%,${V})`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
          <div
            dir="auto"
            className="mt-1 min-h-[30px] text-[22px] font-bold transition-all duration-500"
            style={{
              ...(wide && { minHeight: u(30), fontSize: u(23), lineHeight: u(30) }),
              opacity: lit ? 1 : 0,
              transform: lit ? "none" : "translateY(8px)",
            }}
          >
            {s.title(days)}
          </div>
          <div
            dir="auto"
            className="text-muted-foreground mt-1.5 min-h-[22px] px-8 text-center text-[15px] leading-relaxed transition-all delay-75 duration-500"
            style={{
              ...(wide && {
                marginTop: u(4),
                minHeight: u(24),
                fontSize: `max(12px, ${u(15)})`,
                lineHeight: u(24),
              }),
              ...(linked && {
                minHeight: wide ? u(24) : 24,
                paddingInline: 24,
                fontSize: wide ? `max(13px, ${u(16)})` : 16,
                lineHeight: wide ? u(24) : "24px",
                fontWeight: 600,
              }),
              opacity: lit && subline ? 1 : 0,
              transform: lit && subline ? "none" : "translateY(8px)",
            }}
          >
            {subline}
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-label={s.climbLabel}
          className="relative h-[200px] w-[340px] shrink-0 cursor-grab touch-none select-none focus-visible:outline-none active:cursor-grabbing"
          style={
            wide
              ? { marginTop: u(26), width: u(stairs.w), height: u(stairs.h) }
              : short
                ? { height: stairs.h }
                : undefined
          }
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onKeyDown={onKeyDown}
        >
          <svg
            viewBox={`0 0 ${stairs.w} ${stairs.h}`}
            width={stairs.w}
            height={stairs.h}
            className="overflow-visible"
            style={wide ? { width: "100%", height: "100%" } : undefined}
            aria-hidden
          >
            <defs>
              <linearGradient id={`${uid}g`} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor={V} />
                <stop offset=".55" stopColor={P} />
                <stop offset="1" stopColor={C} />
              </linearGradient>
              <radialGradient id={`${uid}sp`}>
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".45" stopColor={L} />
                <stop offset="1" stopColor={P} stopOpacity="0" />
              </radialGradient>
            </defs>
            {geo.map((g, i) => {
              const on = isOn(g.state, i);
              const h = stairs.floor - g.top;
              const base =
                g.state === "frozen"
                  ? "rgba(95,184,232,.22)"
                  : `color-mix(in oklab, ${ink} ${g.state === "miss" ? 4 : 8}%, transparent)`;
              return (
                <g key={i}>
                  <rect
                    x={g.x}
                    y={g.top}
                    width={stairs.stepW}
                    height={h}
                    rx={stairs.rx}
                    style={{
                      fill: base,
                      stroke:
                        g.state === "today" && !lit
                          ? P
                          : `color-mix(in oklab, ${ink} 12%, transparent)`,
                    }}
                    strokeWidth={g.state === "today" ? 1.5 : 1}
                    strokeDasharray={
                      g.state === "miss" ? "3 3" : g.state === "today" && !lit ? "4 3" : undefined
                    }
                  />
                  <rect
                    x={g.x}
                    y={g.top}
                    width={stairs.stepW}
                    height={h}
                    rx={stairs.rx}
                    fill={g.state === "frozen" ? "#5fb8e8" : `url(#${uid}g)`}
                    style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }}
                  />
                  {g.state === "frozen" ? (
                    <text
                      x={g.cx}
                      y={g.top + 20}
                      textAnchor="middle"
                      style={{ fontSize: 14, fill: on ? "#ffffff" : "#5fb8e8" }}
                    >
                      ❄
                    </text>
                  ) : (
                    <path
                      d={`M${g.cx - 6} ${g.top + 15} l4 4 l8 -9`}
                      stroke="#ffffff"
                      strokeWidth={2.4}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ opacity: on ? 1 : 0, transition: "opacity .2s" }}
                    />
                  )}
                  <text
                    x={g.cx}
                    y={stairs.label}
                    textAnchor="middle"
                    style={{
                      fontSize: stairs.labelSize,
                      fill: ink,
                      opacity: on ? 0.95 : 0.5,
                      fontWeight: on ? 600 : 400,
                    }}
                  >
                    {g.state === "today" ? s.today : names[i]}
                  </text>
                </g>
              );
            })}
            {!lit && p < 0.02 && (
              <path
                className="sf-chev"
                d={`M${(geo[0] ?? NO_STEP).cx - 8} ${(geo[0] ?? NO_STEP).cy - 22} l8 -8 l8 8`}
                stroke={P}
                strokeWidth={2.4}
                fill="none"
                strokeLinecap="round"
              />
            )}
            <g style={{ opacity: lit ? 0 : 1, transition: "opacity .35s" }}>
              {spark && (
                <linearGradient id={`${uid}k`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor={SPARK_DEEP} />
                  <stop offset="1" stopColor={SPARK_SOFT} />
                </linearGradient>
              )}
              <circle
                cx={sx}
                cy={sy}
                r={15}
                fill={`url(#${uid}sp)`}
                style={{ transition: p < 0.02 ? "cy .25s" : undefined }}
              />
              {spark ? (
                <g
                  style={{
                    transform: `translate(${sx - 19.2}px, ${sy - 22.6}px) scale(.32)`,
                    transition: p < 0.02 ? "transform .25s" : undefined,
                  }}
                >
                  <SparkPaths
                    fill={`url(#${uid}k)`}
                    face={p > 0.02 ? "happy" : "idle"}
                    blink={false}
                  />
                </g>
              ) : (
                <circle
                  cx={sx}
                  cy={sy}
                  r={5}
                  fill="#ffffff"
                  style={{ transition: p < 0.02 ? "cy .25s" : undefined }}
                />
              )}
            </g>
          </svg>
        </div>

        <div
          className="relative h-[130px] w-full shrink-0"
          style={
            wide
              ? { marginTop: u(22), width: u(linked ? stairs.w : 400), height: u(56) }
              : linked
                ? { height: `calc(126px + ${short ? SHORT_BOTTOM : PHONE_BOTTOM})` }
                : short
                  ? { height: `calc(72px + ${SHORT_BOTTOM})` }
                  : undefined
          }
        >
          <div
            dir="auto"
            className="text-muted-foreground absolute top-3 w-full px-6 text-center text-[15px] transition-opacity duration-300"
            style={{
              ...(wide && {
                fontSize: `max(12px, ${u(16)})`,
                // As wide as the stairs, not the button it gives its place to: one line in every language.
                width: u(stairs.w),
                left: linked ? 0 : u(-90),
                paddingInline: 0,
              }),
              opacity: lit ? 0 : 1,
            }}
          >
            {s.hint}
          </div>
          {linked && (
            // It takes the lesson's place in the history, so the way back from «تقدّمي» is not the
            // finished lesson again. The page is left with the flame on it (see StreakFlameGate).
            <PvLink
              href={PROGRESS_HREF}
              replace
              warm
              tabIndex={lit ? 0 : -1}
              className="absolute right-6 left-6 flex h-12 items-center justify-center rounded-2xl text-[15.5px] font-bold whitespace-nowrap transition-[opacity,transform] duration-500"
              style={{
                ...(wide
                  ? { left: 0, bottom: 0, width: LINK_WIDTH, height: "100%", fontSize: u(15.2) }
                  : { bottom: `calc(66px + ${short ? SHORT_BOTTOM : PHONE_BOTTOM})` }),
                background: `color-mix(in oklab, ${ink} 9%, transparent)`,
                ...(!lit && { opacity: 0, transform: "translateY(16px)", pointerEvents: "none" }),
                transitionDelay: lit ? "900ms" : undefined,
              }}
            >
              <span dir="auto">{s.seeProgress}</span>
            </PvLink>
          )}
          <button
            type="button"
            onClick={onDone}
            tabIndex={lit ? 0 : -1}
            className="absolute right-6 left-6 h-14 rounded-[18px] text-lg font-bold text-white transition-all delay-300 duration-500"
            style={{
              ...(wide
                ? {
                    left: linked ? `calc(${LINK_WIDTH} + 12px)` : 0,
                    right: 0,
                    bottom: 0,
                    height: "100%",
                    fontSize: u(18),
                  }
                : { bottom: short ? SHORT_BOTTOM : PHONE_BOTTOM }),
              background: `linear-gradient(90deg,${V},${P},${C})`,
              opacity: lit ? 1 : 0,
              transform: lit ? "none" : "translateY(16px)",
              pointerEvents: lit ? "auto" : "none",
            }}
          >
            {s.cont}
          </button>
        </div>
      </div>
    </div>
  );
}
