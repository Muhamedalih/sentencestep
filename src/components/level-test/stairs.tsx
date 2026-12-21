"use client";

import { useEffect, useId, useRef } from "react";

import {
  SPARK_BODY,
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_DEEP,
  SPARK_PINK,
  SPARK_SOFT,
} from "@/components/spark/geometry";

import { PalEyes, type PalFace } from "./pal";
import { NOTES, buzz, reducedMotion, tone } from "./sounds";
import styles from "./level-test.module.css";

const COUNT = 10;
const WIDTH = 29.6;
const GAP = 3.5;
const STEPS = Array.from({ length: COUNT }, (_, i) => {
  const x = 4 + i * (WIDTH + GAP);
  const top = 172 - (i + 1) * 14.7;
  return { x, top, cx: x + WIDTH / 2, cy: top - 13 };
});
type Step = (typeof STEPS)[number];
const tick = (g: Step) => `M${g.cx - 6} ${g.top + 12} l4 4 l8 -9`;
/** «»: a stage passed over, not studied. */
const over = (g: Step) =>
  `M${g.cx - 5.5} ${g.top + 7} l4 4.5 l-4 4.5 M${g.cx + 1.5} ${g.top + 7} l4 4.5 l-4 4.5`;

/** A step before the climb: behind the learner, still possible, or the one to reach. */
export type StepKind = "had" | "may" | "goal";

export interface Climb {
  from: number;
  to: number;
  /** The first step that lights up (steps under it keep their look). */
  lit: number;
  /** Ends in a burst and the full chord. */
  party?: boolean;
}

/**
 * The staircase of the streak page (streak-flame.tsx: the same step shape, pink, hop, notes and tap), with
 * the words road's ten stages for steps. The spark climbs once; after that it can be dragged down and up.
 */
export function Stairs({
  at,
  kinds = {},
  mark = "tick",
  face = "happy",
  flag,
  climb,
  beat = 0,
  waiting = false,
}: {
  /** Where the spark stands before the climb. */
  at: number;
  kinds?: Partial<Record<number, StepKind>>;
  mark?: "tick" | "over";
  face?: PalFace;
  /** A date over the step to reach. */
  flag?: { step: number; text: string };
  climb?: Climb;
  /** A change climbs again. */
  beat?: number;
  /** Hops in place, waiting for the learner. */
  waiting?: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const box = useRef<HTMLDivElement>(null);
  const spark = useRef<SVGGElement>(null);
  const from = climb?.from ?? at;
  const to = climb?.to ?? at;
  const lit = climb?.lit ?? 99;
  const party = climb?.party ?? false;
  const climbs = climb !== undefined;

  useEffect(() => {
    const host = box.current;
    const body = spark.current;
    if (!host || !body) return;
    const steps = [...host.querySelectorAll<SVGGElement>("[data-step]")];
    let live = true;
    let run = 0;
    let p = from;
    let last = from;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) =>
      timers.push(window.setTimeout(() => live && fn(), ms));

    /** The spark at p (1 to 10, between two steps in mid-hop); a step reached upwards answers. */
    const place = (next: number) => {
      p = next;
      const i = Math.min(COUNT - 1, Math.floor(p - 1));
      const part = p - 1 - i;
      const a = STEPS[i]!;
      const b = STEPS[i + 1] ?? a;
      const x = a.cx + (b.cx - a.cx) * part;
      const y = a.cy + (b.cy - a.cy) * part - Math.sin(part * Math.PI) * 16;
      body.setAttribute("transform", `translate(${x} ${y})`);
      const reached = Math.round(p);
      steps.forEach((step, k) => {
        step.toggleAttribute("data-on", k + 1 >= lit && k + 1 <= reached);
        step.toggleAttribute("data-now", k + 1 === reached);
      });
      if (reached > last) {
        tone(NOTES[reached - 1]!, 0.18, reached > 7 ? 0.035 : 0.05);
        buzz(8);
      }
      last = reached;
    };

    const go = (start: number, end: number, ms: number, done?: () => void) => {
      const me = ++run;
      if (start === end || reducedMotion()) {
        last = end;
        place(end);
        done?.();
        return;
      }
      let t0: number | null = null;
      const frame = (t: number) => {
        if (!live || me !== run) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / ms);
        place(start + (end - start) * k);
        if (k < 1) requestAnimationFrame(frame);
        else done?.();
      };
      requestAnimationFrame(frame);
    };

    const burst = () => {
      if (reducedMotion()) return;
      const s = body.getBoundingClientRect();
      const r = host.getBoundingClientRect();
      for (let i = 0; i < 14; i += 1) {
        const bit = document.createElement("i");
        bit.className = styles.bit!;
        bit.style.left = `${s.left + s.width / 2 - r.left}px`;
        bit.style.top = `${s.top + s.height / 2 - r.top}px`;
        bit.style.background = [SPARK_DEEP, SPARK_PINK, SPARK_SOFT, "#fff"][i % 4]!;
        host.appendChild(bit);
        const angle = (i / 14) * Math.PI * 2 - Math.PI / 2 + (Math.random() - 0.5) * 0.3;
        const far = 50 + Math.random() * 34;
        const turn = angle * 57.3 + 90;
        bit.animate(
          [
            { transform: `translate(0, 0) rotate(${turn}deg)`, opacity: 1 },
            {
              transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far}px) rotate(${turn}deg) scale(0.3)`,
              opacity: 0,
            },
          ],
          { duration: 900, easing: "cubic-bezier(.2,.8,.3,1)" },
        ).onfinish = () => bit.remove();
      }
    };

    place(from);
    if (!climbs) return () => void (live = false);

    // After the climb she can be pulled down and climbs back, as on the streak page.
    let drag: { x: number; y: number; p: number } | null = null;
    const down = (event: PointerEvent) => {
      run += 1;
      drag = { x: event.clientX, y: event.clientY, p };
      body.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag) return;
      const delta = drag.y - event.clientY + (event.clientX - drag.x) * 0.7;
      place(Math.max(from, Math.min(to, drag.p + (delta / 230) * 9)));
    };
    const up = () => {
      if (!drag) return;
      drag = null;
      go(p, to, 60 + 200 * (to - p));
    };
    const free = () => {
      if (to <= from) return;
      body.setAttribute("data-grab", "");
      body.addEventListener("pointerdown", down);
      body.addEventListener("pointermove", move);
      body.addEventListener("pointerup", up);
      body.addEventListener("pointercancel", up);
    };

    later(() => {
      const n = Math.abs(to - from);
      const each = Math.max(190, Math.min(300, 1700 / Math.max(1, n)));
      go(from, to, n * each, () => {
        if (party) {
          [523.25, 659.25, 783.99].forEach((f, i) =>
            later(() => tone(f, 0.5, 0.045, "triangle"), i * 40),
          );
          later(() => buzz([30, 50, 22]), 560);
          burst();
        }
        free();
      });
    }, 420);

    return () => {
      live = false;
      timers.forEach((id) => window.clearTimeout(id));
      body.removeAttribute("data-grab");
      body.removeEventListener("pointerdown", down);
      body.removeEventListener("pointermove", move);
      body.removeEventListener("pointerup", up);
      body.removeEventListener("pointercancel", up);
    };
  }, [from, to, lit, party, climbs, beat]);

  useEffect(() => {
    if (!waiting || reducedMotion()) return;
    const id = window.setInterval(() => {
      spark.current
        ?.querySelector("[data-hop]")
        ?.animate(
          [
            { transform: "translateY(0)" },
            { transform: "translateY(-10px)" },
            { transform: "translateY(0)" },
          ],
          { duration: 420, easing: "ease-out" },
        );
    }, 1600);
    return () => window.clearInterval(id);
  }, [waiting]);

  const start = STEPS[at - 1]!;
  return (
    <div ref={box} className={styles.stairs} dir="ltr" aria-hidden="true">
      <svg viewBox="0 0 335 200">
        <defs>
          <linearGradient id={`${uid}p`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={SPARK_DEEP} />
            <stop offset=".55" stopColor={SPARK_PINK} />
            <stop offset="1" stopColor={SPARK_SOFT} />
          </linearGradient>
          <linearGradient id={`${uid}s`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={SPARK_DEEP} />
            <stop offset="1" stopColor={SPARK_SOFT} />
          </linearGradient>
          <radialGradient id={`${uid}g`}>
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#ffd0dc" />
            <stop offset="1" stopColor={SPARK_PINK} stopOpacity="0" />
          </radialGradient>
        </defs>
        {STEPS.map((g, i) => (
          <g key={i} className={styles.step} data-step={i + 1} data-k={kinds[i + 1]}>
            <rect
              className={styles.stepBack}
              x={g.x}
              y={g.top}
              width={WIDTH}
              height={180 - g.top}
              rx={8}
            />
            <rect
              className={styles.stepFill}
              x={g.x}
              y={g.top}
              width={WIDTH}
              height={180 - g.top}
              rx={8}
              fill={`url(#${uid}p)`}
            />
            <path className={styles.stepMark} d={mark === "over" ? over(g) : tick(g)} />
            <text x={g.cx} y={194}>
              {i + 1}
            </text>
          </g>
        ))}
        {flag && (
          <text
            className={styles.flag}
            x={STEPS[flag.step - 1]!.x + WIDTH}
            y={STEPS[flag.step - 1]!.top - 9}
          >
            {flag.text}
          </text>
        )}
        <g ref={spark} className={styles.climber} transform={`translate(${start.cx} ${start.cy})`}>
          <g data-hop="">
            <circle r={15} fill={`url(#${uid}g)`} />
            <g transform="translate(-19.2 -22.6) scale(.32)">
              <path d={SPARK_BODY.front} fill={`url(#${uid}s)`} />
              <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.45} />
              <PalEyes face={face} blink={false} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
