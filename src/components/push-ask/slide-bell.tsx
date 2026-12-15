"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

import { buzz, chime, sparks, tick, wave } from "@/components/push-ask/feedback";
import { useFeatures } from "@/components/providers/feature-provider";
import styles from "@/components/push-ask/push-ask.module.css";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { cn } from "@/lib/utils";

export type SlidePhase = "idle" | "busy" | "done";

const KNOB = 52;
const INSET = 4;
/** How far along the bell must be let go for the slide to count. */
const DONE_AT = 0.9;

function Bell() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="slide-bell-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--g1)" }} />
          <stop offset="1" style={{ stopColor: "var(--g2)" }} />
        </linearGradient>
      </defs>
      <path
        d="M12 2.6a6.2 6.2 0 0 0-6.2 6.2v3.7l-1.6 2.9a.9.9 0 0 0 .8 1.4h14a.9.9 0 0 0 .8-1.4l-1.6-2.9V8.8A6.2 6.2 0 0 0 12 2.6Z"
        fill="url(#slide-bell-fill)"
      />
      <circle cx="12" cy="19.4" r="2.1" fill="url(#slide-bell-fill)" />
      <path
        d="M8.6 7.2a3.6 3.6 0 0 1 2.4-2"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity=".7"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 12.5l4 4 8-9"
        stroke="#c05ad6"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The notification ask on the «Tomorrow» card: a bell slid along a track to its end (or Enter on
 * it). Letting go before the end springs it back. `phase` comes from the parent: busy while the
 * browser's question and the saving run, done with `doneText` once a reminder is set; back to idle
 * puts the bell at the start again.
 */
export function SlideBell({
  label,
  doneText,
  phase,
  onSlid,
}: {
  label: string;
  doneText: string;
  phase: SlidePhase;
  onSlid: () => void;
}) {
  const sound = useTypingSoundSettings().enabled;
  const root = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    start: number;
    x: number;
    step: number;
    spark: number;
    frame: number;
    phase: number;
  } | null>(null);
  const x = useRef(0);

  const room = useCallback(
    () => Math.max(0, (root.current?.clientWidth ?? 0) - KNOB - INSET * 2),
    [],
  );
  /** The idle nudge is a CSS animation, which would win over the drag's own position: paused while held. */
  const still = (held: boolean) => {
    const value = held ? "none" : "";
    if (knob.current) knob.current.style.animation = value;
    const svg = knob.current?.querySelector("svg");
    if (svg) svg.style.animation = value;
  };
  const paint = useCallback(
    (value: number, animate: boolean) => {
      x.current = value;
      const max = Math.max(1, room());
      for (const [el, prop, v] of [
        [knob.current, "transform", `translateX(${value}px)`],
        [fill.current, "width", `${KNOB + INSET * 2 + value}px`],
      ] as const) {
        if (!el) continue;
        el.style.transition = animate ? `${prop} 0.6s cubic-bezier(.3,1.7,.5,1)` : "none";
        el.style.setProperty(prop, v);
      }
      if (text.current) text.current.style.opacity = String(Math.max(0, 1 - (value / max) * 1.6));
    },
    [room],
  );

  // Back to the start whenever the parent says idle (first render, or after a closed question).
  useEffect(() => {
    if (phase === "idle") paint(0, true);
    if (phase === "done") paint(room(), false);
  }, [phase, paint, room]);

  // A resized card keeps a finished bell at its end.
  useEffect(() => {
    if (phase === "idle" || !root.current) return;
    const observer = new ResizeObserver(() => paint(room(), false));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [phase, paint, room]);

  const ring = () => {
    const svg = knob.current?.querySelector("svg");
    svg?.animate(
      [
        { transform: "rotate(0)" },
        { transform: "rotate(30deg)" },
        { transform: "rotate(-26deg)" },
        { transform: "rotate(20deg)" },
        { transform: "rotate(-13deg)" },
        { transform: "rotate(7deg)" },
        { transform: "rotate(0)" },
      ],
      { duration: 1000, easing: "ease-out" },
    );
    const centre = INSET + x.current + KNOB / 2 + 40;
    window.setTimeout(() => {
      sparks(fx.current, styles.spark, centre, INSET + KNOB / 2 + 40, 22, 90, true);
      const ringStyle = {
        left: `${INSET + x.current}px`,
        top: `${INSET}px`,
        width: `${KNOB}px`,
        height: `${KNOB}px`,
      };
      wave(root.current, styles.ringWave, ringStyle);
      window.setTimeout(() => wave(root.current, styles.ringWave, ringStyle), 180);
    }, 120);
    if (sound) chime();
    buzz([30, 50, 30]);
  };

  const finish = () => {
    still(true);
    paint(room(), false);
    ring();
    onSlid();
  };

  const swing = () => {
    const state = drag.current;
    const svg = knob.current?.querySelector("svg");
    if (!state || !svg) return;
    state.phase += 0.38;
    const amplitude = 8 + 28 * (x.current / Math.max(1, room()));
    svg.style.transform = `rotate(${Math.sin(state.phase) * amplitude}deg)`;
    state.frame = requestAnimationFrame(swing);
  };

  const onDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (phase !== "idle") return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some browsers refuse capture for a synthetic pointer: the drag still works inside the track.
    }
    still(true);
    drag.current = {
      start: event.clientX - x.current,
      x: x.current,
      step: 0,
      spark: 0,
      frame: 0,
      phase: 0,
    };
    drag.current.frame = requestAnimationFrame(swing);
    buzz(8);
  };
  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const state = drag.current;
    if (!state) return;
    const max = room();
    // Pointer-to-bell is one to one: the whole width of the card is the way to go.
    const value = Math.max(0, Math.min(max, event.clientX - state.start));
    paint(value, false);
    const step = Math.floor(value / 22);
    if (step !== state.step) {
      state.step = step;
      if (sound) tick(value / Math.max(1, max));
      buzz(4);
    }
    const now = performance.now();
    if (now - state.spark > 70 && value > 8) {
      state.spark = now;
      sparks(
        fx.current,
        styles.spark,
        INSET + value + KNOB / 2 + 40,
        INSET + KNOB / 2 + 40,
        2,
        26,
        false,
      );
    }
  };
  const onUp = () => {
    const state = drag.current;
    if (!state) return;
    cancelAnimationFrame(state.frame);
    drag.current = null;
    const svg = knob.current?.querySelector("svg");
    if (svg) svg.style.transform = "";
    if (x.current >= room() * DONE_AT) finish();
    else {
      paint(0, true);
      window.setTimeout(() => still(false), 650);
    }
  };
  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (phase !== "idle" || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    finish();
  };

  // Permission streakCard: the bell and its buttons in the streak card's pink.
  const pinkBell = useFeatures().rollouts.streakCard;
  return (
    <div
      ref={root}
      className={cn(
        styles.sunset,
        pinkBell && styles.pink,
        styles.slide,
        phase === "done" && styles.done,
        phase === "busy" && styles.busy,
      )}
      dir="ltr"
    >
      <div className={styles.track}>
        <div ref={fill} className={styles.fill} />
        <div ref={text} className={styles.label}>
          <span dir="auto">{label}</span>
        </div>
        <div className={styles.chev} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={styles.doneText} aria-live="polite">
          <span dir="auto">{phase === "done" ? doneText : ""}</span>
        </div>
      </div>
      <button
        ref={knob}
        type="button"
        aria-label={label}
        className={cn(styles.knob, phase === "idle" && styles.idle)}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        {phase === "done" ? <Check /> : <Bell />}
      </button>
      <div ref={fx} className={styles.fx} aria-hidden="true" />
    </div>
  );
}
