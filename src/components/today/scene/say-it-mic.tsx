"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, Mic } from "lucide-react";

import { useSpeechCheck } from "@/components/video-dictation/use-speech-check";
import { judgeSpokenWord, type SpokenVerdict } from "@/lib/today/scene-calm";
import type { SceneCalmStrings } from "@/lib/today/scene-calm-strings";
import { cn } from "@/lib/utils";

/** What the learner's last try came to, as the step needs it. */
export type SayItOutcome = SpokenVerdict | "failed";

type Look = "idle" | "listening" | "checking" | "right" | "close";

/** The ring of bars round the button. */
const BARS = 40;
const SIZE = 184;
const CENTER = SIZE / 2;
/** Where the bars start, just outside the button (76 px across). */
const INNER = 47;
/** The longest a bar grows at full voice. */
const REACH = 24;
/** Longest a recording of one word may run. */
const MAX_SECONDS = 5;

/**
 * «قلها بصوتك» (permission sceneWordsCalm): a round microphone button that moves with the learner's
 * voice. A ring of bars round it breathes softly while it waits; while it listens the bars leap with
 * the voice's loudness, each at its own pace, and the button itself swells and trembles with it; while
 * the word is checked a light runs round the ring; a word heard right turns it green with a burst, and
 * anything else is «close» (never red). The recording stops by itself once the learner goes quiet, or
 * on a second tap. The check is Video dictation's read-aloud check (useSpeechCheck), judged leniently
 * for one word (judgeSpokenWord).
 *
 * The animation is drawn straight onto the SVG from one animation frame loop (no re-render per frame);
 * with reduced motion the bars follow the voice without waving and the button does not tremble.
 */
export function SayItMic({
  word,
  strings,
  onBeforeRecord,
  onOutcome,
  onUnavailable,
}: {
  word: string;
  strings: SceneCalmStrings["mic"];
  /** Called right before the microphone opens (the step stops any sound it is playing). */
  onBeforeRecord: () => void;
  onOutcome: (outcome: SayItOutcome) => void;
  /** The browser cannot record here, or the learner refused the microphone. */
  onUnavailable: () => void;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const speech = useSpeechCheck();
  const { state, result, level, start, stop } = speech;

  const outcome: SayItOutcome | null =
    state === "result" && result
      ? result.pass && result.heard
        ? "right"
        : judgeSpokenWord(result.heard, word)
      : state === "failed"
        ? "failed"
        : null;

  const look: Look =
    state === "starting" || state === "recording"
      ? "listening"
      : state === "checking"
        ? "checking"
        : outcome === "right"
          ? "right"
          : outcome
            ? "close"
            : "idle";

  // Each finished try is told once.
  const told = useRef<string | null>(null);
  const triesRef = useRef(0);
  useEffect(() => {
    if (!outcome) return;
    const key = `${triesRef.current}:${outcome}`;
    if (told.current === key) return;
    told.current = key;
    if (outcome === "right") {
      try {
        navigator.vibrate?.(12);
      } catch {}
    }
    onOutcome(outcome);
  }, [outcome, onOutcome]);

  useEffect(() => {
    if (state === "denied" || state === "unsupported") onUnavailable();
  }, [state, onUnavailable]);

  // The drawing: one frame loop reads the latest voice level and the look.
  const levelRef = useRef(0);
  levelRef.current = level;
  const lookRef = useRef<Look>(look);
  const lookSince = useRef(0);
  if (lookRef.current !== look) {
    lookRef.current = look;
    lookSince.current = typeof performance === "undefined" ? 0 : performance.now();
  }
  const barsRef = useRef<(SVGLineElement | null)[]>([]);
  const glowRef = useRef<SVGCircleElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    let smooth = 0;
    let previous = 0;
    const angles = Array.from({ length: BARS }, (_, i) => (i / BARS) * Math.PI * 2 - Math.PI / 2);
    // Each bar its own pace, so the ring ripples instead of pulsing as one.
    const pace = angles.map((_, i) => 6 + ((i * 7) % 11) * 0.45);
    const phase = angles.map((_, i) => (i * 2.399) % (Math.PI * 2));
    const draw = (now: number) => {
      const t = now / 1000;
      const mode = lookRef.current;
      const target = mode === "listening" ? levelRef.current : 0;
      // Quick to rise, slower to fall: a voice reads as a voice, not as flicker. Timed, not per
      // frame, so a slow phone moves the same.
      const dt = previous ? Math.min(0.25, (now - previous) / 1000) : 0.016;
      previous = now;
      smooth += (target - smooth) * (1 - Math.exp(-dt / (target > smooth ? 0.05 : 0.16)));
      const since = (now - lookSince.current) / 1000;
      for (let i = 0; i < BARS; i += 1) {
        const bar = barsRef.current[i];
        if (!bar) continue;
        let length: number;
        let opacity = 0.55;
        if (mode === "listening") {
          const wave = reducedMotion ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(t * pace[i]! + phase[i]!));
          length = 3 + smooth * REACH * wave + (reducedMotion ? 0 : 1.2 * Math.sin(t * 5 + i));
          opacity = 0.45 + Math.min(0.5, smooth * 1.2);
        } else if (mode === "checking") {
          const run = reducedMotion ? 0 : angles[i]! - t * 5.5;
          const lit = Math.pow(Math.max(0, Math.cos(run)), 6);
          length = 3 + 9 * lit;
          opacity = 0.3 + 0.6 * lit;
        } else if (mode === "right") {
          length = 3 + (reducedMotion ? 6 : 22 * Math.exp(-since * 3.2) + 1.5);
          opacity = 0.75;
        } else {
          length = reducedMotion ? 3 : 2.6 + 1.6 * (0.5 + 0.5 * Math.sin(t * 1.7 - angles[i]! * 2));
          opacity = mode === "close" ? 0.6 : 0.42;
        }
        const angle = angles[i]!;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        bar.setAttribute("x1", (CENTER + cos * INNER).toFixed(2));
        bar.setAttribute("y1", (CENTER + sin * INNER).toFixed(2));
        bar.setAttribute("x2", (CENTER + cos * (INNER + length)).toFixed(2));
        bar.setAttribute("y2", (CENTER + sin * (INNER + length)).toFixed(2));
        bar.setAttribute("opacity", opacity.toFixed(2));
      }
      const glow = glowRef.current;
      if (glow) {
        const r =
          mode === "listening"
            ? 40 + smooth * 18
            : mode === "right"
              ? 40 + 14 * Math.exp(-since * 3)
              : 40;
        glow.setAttribute("r", r.toFixed(2));
        glow.setAttribute(
          "opacity",
          (mode === "listening" ? 0.1 + smooth * 0.22 : 0.08).toFixed(3),
        );
      }
      const button = buttonRef.current;
      if (button) {
        if (mode === "listening") {
          const shake = reducedMotion ? 0 : smooth;
          const x = Math.sin(t * 41) * shake * 2.4;
          const y = Math.cos(t * 33) * shake * 1.6;
          button.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(1 + smooth * 0.14).toFixed(3)})`;
        } else if (mode === "idle" && !reducedMotion) {
          button.style.transform = `scale(${(1 + 0.025 * Math.sin(t * 1.7)).toFixed(3)})`;
        } else {
          button.style.transform = "";
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const press = () => {
    if (look === "listening") {
      stop();
      return;
    }
    if (look === "checking" || look === "right") return;
    triesRef.current += 1;
    onBeforeRecord();
    void start(word, MAX_SECONDS);
  };

  const label =
    look === "listening"
      ? strings.listening
      : look === "checking"
        ? strings.checking
        : outcome === "right"
          ? strings.right
          : outcome === "nothing"
            ? strings.nothing
            : outcome === "failed"
              ? strings.failed
              : outcome === "close"
                ? strings.close
                : strings.idle;
  const heard = outcome === "close" && result?.heard ? result.heard : "";

  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "relative grid place-items-center transition-colors duration-300",
          look === "right" ? "text-success" : "text-primary",
          "[html[data-keyboard]_&]:scale-90",
        )}
        style={{ width: SIZE, height: SIZE, margin: "-14px 0 -12px" }}
      >
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <circle ref={glowRef} cx={CENTER} cy={CENTER} r={40} fill="currentColor" opacity={0.08} />
          {Array.from({ length: BARS }, (_, i) => (
            <line
              key={i}
              ref={(element) => {
                barsRef.current[i] = element;
              }}
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))}
        </svg>
        <button
          ref={buttonRef}
          type="button"
          onClick={press}
          onMouseDown={(event) => event.preventDefault()}
          aria-label={look === "listening" ? strings.stop : strings.say}
          aria-pressed={look === "listening"}
          data-press=""
          className={cn(
            "relative grid size-[76px] place-items-center rounded-full border-2 transition-[background-color,border-color,color] duration-200 will-change-transform",
            look === "listening"
              ? "border-primary bg-primary text-primary-foreground"
              : look === "right"
                ? "border-success bg-success/12 text-success"
                : "border-primary bg-primary/12 text-primary hover:bg-primary/20",
            look === "checking" && "opacity-75",
          )}
        >
          {look === "right" ? (
            <Check className="size-8" strokeWidth={2.6} aria-hidden="true" />
          ) : (
            <Mic className="size-7" strokeWidth={2.2} aria-hidden="true" />
          )}
        </button>
      </div>
      <p
        className={cn(
          "min-h-5 text-[13.5px] font-semibold",
          look === "right" ? "text-success" : outcome ? "text-primary" : "text-muted-foreground",
        )}
        dir="auto"
        aria-live="polite"
      >
        {label}
      </p>
      <p className="text-muted-foreground min-h-4 text-[12px]" dir="auto">
        {heard ? (
          <>
            {strings.heard}{" "}
            <bdi dir="ltr" lang="en">
              “{heard}”
            </bdi>
          </>
        ) : null}
      </p>
    </div>
  );
}
