"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { currentAnswerStreak, flameLevel, recordAnswer } from "@/lib/words-match/answer-streak";

/** Where an answer was given, in viewport pixels: the spark flies from there to the flame. */
export interface AnswerOrigin {
  x: number;
  y: number;
}

export interface AnswerStreakHandle {
  /** One answer of the round: right ones grow the flame, a wrong one puts it out. */
  hit: (correct: boolean, from?: AnswerOrigin | null) => void;
}

const OUTER =
  "M20 2C24 12 34 18 34 32C34 43 27 50 20 50C13 50 6 43 6 32C6 24 11 20 13 13C15 19 17 21 19 22C18 14 19 8 20 2Z";
const MID =
  "M20 18C24 26 29 30 29 38C29 44.5 25 48.5 20 48.5C15 48.5 11 44.5 11 38C11 33 14 30 16.5 25.5C17.5 29.5 19 31 20 31.5C19.6 27 19.6 22 20 18Z";

/** How long the spark takes from the answer to the flame, and how long the flame takes to go out. */
const FLY_MS = 620;
const OUT_MS = 900;

/** The spark: a small flame drawn in plain colours (no gradient ids), flown over the page. */
function flySpark(from: AnswerOrigin, to: DOMRect, onLand: () => void): () => void {
  const spark = document.createElement("span");
  spark.setAttribute("aria-hidden", "true");
  spark.style.cssText = `position:fixed;left:${from.x - 11}px;top:${from.y - 14}px;width:22px;height:28px;z-index:80;pointer-events:none`;
  spark.innerHTML = `<svg viewBox="0 0 40 52" width="22" height="28" style="overflow:visible;filter:drop-shadow(0 0 6px rgba(255,61,110,.7))"><path d="${OUTER}" fill="#ff3d6e"/><path d="${MID}" fill="#ffa3bb"/><ellipse cx="20" cy="41" rx="4.6" ry="6.4" fill="#ffd3df"/></svg>`;
  document.body.appendChild(spark);
  const dx = to.left + to.width / 2 - from.x;
  const dy = to.top + to.height / 2 - from.y;
  let done = false;
  const land = () => {
    if (done) return;
    done = true;
    spark.remove();
    onLand();
  };
  const animation = spark.animate(
    [
      { transform: "translate(0,0) scale(.6)", opacity: 0 },
      { transform: "translate(0,-18px) scale(1.25)", opacity: 1, offset: 0.25 },
      { transform: `translate(${dx}px,${dy}px) scale(.8)`, opacity: 1 },
    ],
    { duration: FLY_MS, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  animation.onfinish = land;
  // A tab in the background may never finish the animation: land anyway.
  const safety = window.setTimeout(land, FLY_MS + 400);
  return () => {
    window.clearTimeout(safety);
    animation.cancel();
    spark.remove();
  };
}

/**
 * The flame of right answers in a row (permission wordsMatch), beside the «1 / 20» counter of a
 * words round. Hidden at 0; after the first right answer a spark flies from the answer to here and
 * the flame shows with a small number; it grows at 2 and 3 and burns fully from 4 on (the number
 * keeps counting); a wrong answer puts it out with a puff of smoke and the number goes back to 0.
 * It makes no sound. The run lives in answer-streak.ts, so it carries on from one round to the next.
 */
export const AnswerStreakFlame = forwardRef<AnswerStreakHandle>(
  function AnswerStreakFlame(_props, ref) {
    const reducedMotion = useReducedMotion() ?? false;
    const gradient = useId().replace(/:/g, "");
    const slotRef = useRef<HTMLSpanElement>(null);
    const [shown, setShown] = useState(0);
    const [out, setOut] = useState(false);
    const [pop, setPop] = useState(0);
    const cancelFly = useRef<(() => void) | null>(null);
    const outTimer = useRef<number | undefined>(undefined);

    // A round that opens mid-run (the next round, or a look back) shows the run as it stands.
    useEffect(() => {
      setShown(currentAnswerStreak());
    }, []);

    useEffect(
      () => () => {
        cancelFly.current?.();
        window.clearTimeout(outTimer.current);
      },
      [],
    );

    useImperativeHandle(
      ref,
      () => ({
        hit(correct, from) {
          const before = currentAnswerStreak();
          const run = recordAnswer(correct);
          cancelFly.current?.();
          cancelFly.current = null;
          window.clearTimeout(outTimer.current);
          if (!correct) {
            if (before === 0) return;
            setOut(true);
            outTimer.current = window.setTimeout(() => {
              setOut(false);
              setShown(0);
            }, OUT_MS);
            return;
          }
          setOut(false);
          const show = () => {
            setShown(currentAnswerStreak());
            setPop((n) => n + 1);
          };
          const slot = slotRef.current?.getBoundingClientRect();
          if (!reducedMotion && from && slot && slot.width > 0 && run > 0) {
            cancelFly.current = flySpark(from, slot, () => {
              cancelFly.current = null;
              show();
            });
          } else {
            show();
          }
        },
      }),
      [reducedMotion],
    );

    const level = out ? 0 : flameLevel(shown);
    return (
      <span
        ref={slotRef}
        className="wm-flame"
        data-l={level}
        data-out={out ? "" : undefined}
        dir="ltr"
        role="status"
        aria-label={shown > 0 && !out ? String(shown) : undefined}
      >
        <span className="wm-fb">
          <span className="wm-gl" />
          <svg
            key={pop}
            viewBox="0 0 40 52"
            className={pop > 0 ? "wm-pop" : undefined}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${gradient}o`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#ff2d63" />
                <stop offset="1" stopColor="#ff6f92" />
              </linearGradient>
              <linearGradient id={`${gradient}m`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#ff3d6e" />
                <stop offset="1" stopColor="#ffa3bb" />
              </linearGradient>
            </defs>
            <path className="wm-outer" d={OUTER} fill={`url(#${gradient}o)`} />
            <path className="wm-mid" d={MID} fill={`url(#${gradient}m)`} />
            <ellipse className="wm-core" cx="20" cy="41" rx="4.6" ry="6.4" />
          </svg>
          <i className="wm-em" />
          <i className="wm-em" />
          <i className="wm-em" />
        </span>
        <span key={`n${pop}`} className="wm-n" aria-hidden="true">
          {out ? 0 : shown}
        </span>
        <span className="wm-sm" aria-hidden="true" />
      </span>
    );
  },
);
