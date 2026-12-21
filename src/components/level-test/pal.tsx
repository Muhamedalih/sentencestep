"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_DEEP,
  SPARK_EYES,
  SPARK_BODY,
  SPARK_SOFT,
  SPARK_VIEWBOX,
} from "@/components/spark/geometry";
import { SparkEyes } from "@/components/spark/spark-shape";
import { useSparkBlink } from "@/components/spark/use-spark-blink";

import { NOTES, buzz, tone } from "./sounds";
import styles from "./level-test.module.css";

export type PalFace = "hi" | "idle" | "wink" | "wow" | "excited" | "happy" | "proud";

/** Her faces are the site's; the first look and the wink smile here, because she is greeting someone. */
export function PalEyes({ face, blink = true }: { face: PalFace; blink?: boolean }) {
  return (
    <>
      <SparkEyes face={face === "hi" ? "idle" : face} blink={blink} />
      {(face === "hi" || face === "wink") && (
        <path
          d="M54 91Q60 97 66 91"
          fill="none"
          stroke={SPARK_EYES}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      )}
    </>
  );
}

const TAPPED: readonly PalFace[] = ["wink", "wow", "excited"];

/**
 * «شرارة» beside what she says. Her eyes follow the finger or the mouse, she hops when the learner chooses
 * (`beat` changes; `jump`: higher) and answers a tap on herself with another face.
 */
export function Pal({
  face,
  text,
  beat = 0,
  jump = false,
}: {
  face: PalFace;
  text: string;
  /** Changes with every choice she reacts to; 0: nothing chosen yet. */
  beat?: number;
  jump?: boolean;
}) {
  const id = `pal${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const button = useRef<HTMLButtonElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const body = useRef<SVGSVGElement>(null);
  const taps = useRef(0);
  const [tapped, setTapped] = useState<PalFace | null>(null);
  const shown = tapped ?? face;
  useSparkBlink(body, shown === "hi" || shown === "idle");

  function move(high: boolean) {
    const at = body.current;
    if (!at) return;
    at.classList.remove(styles.hop!, styles.jump!);
    // Read once so the same motion starts again from its first frame.
    void at.getBoundingClientRect();
    at.classList.add(high ? styles.jump! : styles.hop!);
  }

  useEffect(() => {
    if (beat > 0) move(jump);
  }, [beat, jump]);

  useEffect(() => {
    const look = (event: PointerEvent) => {
      const at = button.current?.getBoundingClientRect();
      if (!at || !eyes.current) return;
      const x = event.clientX - (at.left + at.width / 2);
      const y = event.clientY - (at.top + at.height * 0.7);
      const far = Math.hypot(x, y) || 1;
      const k = Math.min(1, far / 90);
      eyes.current.style.transform = `translate(${((x / far) * 5 * k).toFixed(1)}px, ${((y / far) * 4.5 * k).toFixed(1)}px)`;
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  useEffect(() => {
    if (!tapped) return;
    const timer = window.setTimeout(() => setTapped(null), 1300);
    return () => window.clearTimeout(timer);
  }, [tapped]);

  function tap() {
    const n = taps.current % TAPPED.length;
    taps.current += 1;
    setTapped(TAPPED[n]!);
    move(true);
    tone(NOTES[4 + n]!);
    buzz(8);
  }

  return (
    <div className={styles.says}>
      <button ref={button} type="button" className={styles.pal} aria-label="شرارة" onClick={tap}>
        <svg
          ref={body}
          className={styles.spark}
          viewBox={SPARK_VIEWBOX}
          width={71}
          height={92}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor={SPARK_DEEP} />
              <stop offset="1" stopColor={SPARK_SOFT} />
            </linearGradient>
          </defs>
          <g className={styles.flick}>
            <path d={SPARK_BODY.front} fill={`url(#${id})`} />
            <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.45} />
          </g>
          <g ref={eyes} className={styles.eyes}>
            <PalEyes face={shown} />
          </g>
        </svg>
      </button>
      <h2 className={styles.bubble} aria-live="polite">
        <span key={text}>{text}</span>
      </h2>
    </div>
  );
}
