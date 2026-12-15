"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

import { buzz, chime, sparks, tick, wave } from "@/components/push-ask/feedback";
import { useFeatures } from "@/components/providers/feature-provider";
import styles from "@/components/push-ask/push-ask.module.css";
import { cn } from "@/lib/utils";

export type CordPhase = "idle" | "busy" | "done";

const REST = 120;
const MAX = 52;
const CX = 120;

/**
 * The bell at the end of a series episode: a large bell with its cord, pulled down and let go (or
 * Enter on its handle). Pulled far enough it springs back and rings; short of that it only springs
 * back. `phase` comes from the parent: busy while the browser's question and the saving run, done
 * (a tick on the bell and `doneText` under it) once the reminder is set.
 */
export function PullCord({
  label,
  doneText,
  phase,
  sound,
  onPulled,
}: {
  label: string;
  doneText: string | null;
  phase: CordPhase;
  sound: boolean;
  onPulled: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const handle = useRef<SVGGElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const bell = useRef<SVGGElement>(null);
  const ropeGroup = useRef<SVGGElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; startX: number; step: number; spark: number } | null>(null);
  const pos = useRef({ y: 0, x: 0 });
  const spring = useRef(0);

  const paint = (y: number, x: number) => {
    pos.current = { y, x };
    handle.current?.setAttribute("transform", `translate(${x} ${y})`);
    rope.current?.setAttribute(
      "d",
      `M120 86 Q${120 + x * 0.35} ${103 + y * 0.45} ${120 + x} ${REST + y}`,
    );
    if (bell.current && drag.current) {
      bell.current.style.transform = `rotate(${-x * 0.35 + y * 0.06}deg)`;
    }
  };

  /** The idle sway is a CSS animation, which would win over the pull: paused while held. */
  const still = (held: boolean) => {
    const value = held ? "none" : "";
    if (ropeGroup.current) ropeGroup.current.style.animation = value;
    if (bell.current) bell.current.style.animation = value;
  };

  useEffect(() => () => cancelAnimationFrame(spring.current), []);

  const springBack = () => {
    let y = pos.current.y;
    let x = pos.current.x;
    let vy = 0;
    let vx = 0;
    let frames = 0;
    cancelAnimationFrame(spring.current);
    const step = () => {
      vy = (vy - y * 0.2) * 0.84;
      vx = (vx - x * 0.2) * 0.84;
      y += vy;
      x += vx;
      paint(y, x);
      frames += 1;
      if (frames < 80 && !drag.current) spring.current = requestAnimationFrame(step);
      else if (!drag.current) paint(0, 0);
    };
    spring.current = requestAnimationFrame(step);
  };

  const ring = () => {
    if (bell.current) bell.current.style.transform = "";
    bell.current?.animate(
      [
        { transform: "rotate(0)" },
        { transform: "rotate(26deg)" },
        { transform: "rotate(-22deg)" },
        { transform: "rotate(17deg)" },
        { transform: "rotate(-12deg)" },
        { transform: "rotate(7deg)" },
        { transform: "rotate(-3deg)" },
        { transform: "rotate(0)" },
      ],
      { duration: 1300, easing: "ease-out" },
    );
    for (const delay of [0, 220, 440]) {
      window.setTimeout(() => wave(root.current, styles.wave, {}), delay);
    }
    window.setTimeout(() => sparks(fx.current, styles.spark, CX, 46, 24, 95, true), 150);
    if (sound) chime();
    buzz([30, 50, 30, 50, 30]);
  };

  const pull = () => {
    still(true);
    ring();
    onPulled();
  };

  const onDown = (event: PointerEvent<SVGGElement>) => {
    if (phase !== "idle") return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Capture refused: the pull still follows the pointer over the handle.
    }
    cancelAnimationFrame(spring.current);
    still(true);
    drag.current = {
      startY: event.clientY - pos.current.y,
      startX: event.clientX,
      step: 0,
      spark: 0,
    };
    buzz(8);
  };
  const onMove = (event: PointerEvent<SVGGElement>) => {
    const state = drag.current;
    if (!state) return;
    const raw = event.clientY - state.startY;
    // Rubber: the further down, the harder it pulls back.
    const y = raw > 0 ? MAX * 1.25 * (1 - Math.exp(-raw / (MAX * 1.1))) : raw * 0.15;
    const x = Math.max(-28, Math.min(28, (event.clientX - state.startX) * 0.35));
    paint(y, x);
    const step = Math.floor(y / 9);
    if (step !== state.step) {
      state.step = step;
      if (sound) tick(y / MAX);
      buzz(4);
    }
    const now = performance.now();
    if (now - state.spark > 80 && y > 10) {
      state.spark = now;
      sparks(fx.current, styles.spark, CX + x, REST + y + 40, 2, 24, false);
    }
  };
  const onUp = () => {
    if (!drag.current) return;
    const far = pos.current.y > MAX * 0.75;
    drag.current = null;
    springBack();
    if (far) pull();
    else {
      if (bell.current) bell.current.style.transform = "";
      window.setTimeout(() => still(false), 1300);
    }
  };
  const onKey = (event: KeyboardEvent<SVGGElement>) => {
    if (phase !== "idle" || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    pull();
  };

  const idle = phase === "idle";
  // Permission streakCard: the bell and its buttons in the streak card's pink.
  const pinkBell = useFeatures().rollouts.streakCard;
  return (
    <div className={cn(styles.sunset, pinkBell && styles.pink)}>
      <div
        ref={root}
        className={cn(
          styles.cord,
          phase !== "idle" && styles.pulled,
          phase === "done" && styles.lit,
        )}
      >
        <div className={styles.halo} />
        <svg width="240" height="200" viewBox="0 0 240 200" aria-hidden={!idle}>
          <defs>
            <linearGradient id="cord-bell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: "var(--g1)" }} />
              <stop offset=".6" style={{ stopColor: "var(--g2)" }} />
              <stop offset="1" style={{ stopColor: "var(--g3)" }} />
            </linearGradient>
            <linearGradient
              id="cord-rope"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="80"
              x2="0"
              y2="190"
            >
              <stop offset="0" style={{ stopColor: "var(--g1)" }} />
              <stop offset="1" style={{ stopColor: "var(--g2)" }} />
            </linearGradient>
            <radialGradient id="cord-shine" cx=".35" cy=".3" r=".7">
              <stop offset="0" stopColor="#fff" stopOpacity=".85" />
              <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="100" y="0" width="40" height="5" rx="2.5" fill="#ffffff2e" />
          <g ref={bell} className={cn(styles.bellBody, idle && styles.bellIdle)}>
            <line
              x1="120"
              y1="4"
              x2="120"
              y2="14"
              stroke="#9b98b4"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M120 13c-19 0-31 14-31 33v16l-9 13h80l-9-13V46c0-19-12-33-31-33Z"
              fill="url(#cord-bell)"
            />
            <path
              d="M120 13c-19 0-31 14-31 33v16l-9 13h80l-9-13V46c0-19-12-33-31-33Z"
              fill="url(#cord-shine)"
            />
            <path
              d="M101 34a20 20 0 0 1 11-13"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity=".75"
            />
            <rect x="80" y="72" width="80" height="5" rx="2.5" fill="url(#cord-bell)" />
            <circle cx="120" cy="82" r="6.5" fill="url(#cord-bell)" />
            {phase === "done" && (
              <g>
                <circle cx="120" cy="45" r="15" fill="#fff" />
                <path
                  d="M113 45.5l5 5 9-10"
                  stroke="#c05ad6"
                  strokeWidth="3.4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>
          <g ref={ropeGroup} className={cn(styles.rope, idle && styles.ropeIdle)}>
            <path
              ref={rope}
              d={`M120 86 Q120 103 120 ${REST}`}
              stroke="url(#cord-rope)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <g
              ref={handle}
              className={styles.handle}
              role="button"
              tabIndex={idle ? 0 : -1}
              aria-label={label}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onKeyDown={onKey}
            >
              <rect x="107" y={REST} width="26" height="40" rx="13" fill="url(#cord-bell)" />
              <rect x="107" y={REST} width="26" height="40" rx="13" fill="url(#cord-shine)" />
              <rect
                x="114"
                y={REST + 9}
                width="12"
                height="22"
                rx="6"
                fill="none"
                stroke="#fff"
                strokeOpacity=".55"
                strokeWidth="2"
              />
              {/* A finger-sized target around the handle. */}
              <circle cx="120" cy={REST + 20} r="34" fill="transparent" />
            </g>
          </g>
        </svg>
        <div className={styles.pullLabel} aria-hidden="true">
          <span dir="auto">{label}</span>
          <span className={styles.down}>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div ref={fx} className={styles.cordFx} aria-hidden="true" />
      </div>
      {phase === "done" && doneText && (
        <div aria-live="polite">
          <span className={styles.pill} dir="auto">
            {doneText}
          </span>
        </div>
      )}
    </div>
  );
}
