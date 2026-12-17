"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, Mic } from "lucide-react";

import { useWordMic } from "@/components/today/scene/use-word-mic";
import { judgeSpokenWord, type SpokenVerdict } from "@/lib/today/scene-calm";
import type { SceneCalmStrings } from "@/lib/today/scene-calm-strings";
import { cn } from "@/lib/utils";

/** What the learner's last try came to, as the step needs it. */
export type SayItOutcome = SpokenVerdict | "failed";

type Look = "idle" | "opening" | "listening" | "checking" | "right" | "close";

/** The ring of bars round the button: 20 bands of the voice, mirrored left and right. */
const BANDS = 20;
const BARS = BANDS * 2;
const SIZE = 184;
const CENTER = SIZE / 2;
/** Where the bars start, just outside the button (76 px across). */
const INNER = 47;
/** The longest a bar grows at full voice. */
const REACH = 24;
/** The voice's range, in Hz, spread over the bands (low at the top, high at the bottom). */
const LOW_HZ = 90;
const HIGH_HZ = 4000;

/**
 * «قلها بصوتك» (permission sceneWordsCalm): a round microphone button whose ring of bars IS the
 * learner's voice. While it listens each bar shows one band of the voice's frequencies (low at the
 * top, high at the bottom, mirrored left and right), so the ring moves exactly as they speak and is
 * still when they are silent; the button swells a little and trembles with the loudness. While the
 * microphone opens and while the word is checked a light runs round the ring; a word heard right turns
 * it green with one burst. Anything else is «close» (never red).
 *
 * Drawn straight onto the SVG from one animation frame loop (no re-render per frame), each bar quick
 * to rise and slower to fall. With reduced motion the bars still follow the voice but nothing runs or
 * trembles.
 */
export function SayItMic({
  word,
  hint,
  strings,
  onBeforeRecord,
  onOutcome,
  onUnavailable,
}: {
  word: string;
  /** The scene's words, so the recogniser writes a rare one as itself. */
  hint: readonly string[];
  strings: SceneCalmStrings["mic"];
  /** Called right before the microphone opens (the step stops any sound it is playing). */
  onBeforeRecord: () => void;
  onOutcome: (outcome: SayItOutcome) => void;
  /** The browser cannot record here, or the learner refused the microphone. */
  onUnavailable: () => void;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const mic = useWordMic(hint);
  const { state, result, analyserRef, levelRef, listen, stop } = mic;

  const outcome: SayItOutcome | null =
    state === "done" && result
      ? result.failed
        ? "failed"
        : judgeSpokenWord(result.heard, word)
      : null;

  const look: Look =
    state === "opening"
      ? "opening"
      : state === "listening"
        ? "listening"
        : state === "checking"
          ? "checking"
          : outcome === "right"
            ? "right"
            : outcome
              ? "close"
              : "idle";

  // Each finished try is told once.
  const triesRef = useRef(0);
  const told = useRef<string | null>(null);
  useEffect(() => {
    if (!outcome) return;
    const key = `${triesRef.current}`;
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
    if (state === "denied" || state === "unavailable") onUnavailable();
  }, [state, onUnavailable]);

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
    let previous = 0;
    let loud = 0;
    const heights = new Float32Array(BARS);
    let spectrum: Uint8Array<ArrayBuffer> | null = null;
    let bands: [number, number][] = [];
    let bandsFor: AnalyserNode | null = null;
    // Bar i sits at angle i; bands go down both sides from the top.
    const angles = Array.from({ length: BARS }, (_, i) => (i / BARS) * Math.PI * 2 - Math.PI / 2);
    const bandOf = (i: number) => (i < BANDS ? i : BARS - 1 - i);

    const draw = (now: number) => {
      const dt = previous ? Math.min(0.25, (now - previous) / 1000) : 0.016;
      previous = now;
      const t = now / 1000;
      const mode = lookRef.current;
      const since = (now - lookSince.current) / 1000;
      const node = mode === "listening" ? analyserRef.current : null;

      // The voice, band by band (0 to 1).
      const target = new Float32Array(BANDS);
      if (node) {
        if (bandsFor !== node) {
          bandsFor = node;
          spectrum = new Uint8Array(node.frequencyBinCount);
          const binHz = node.context.sampleRate / node.fftSize;
          bands = Array.from({ length: BANDS }, (_, b) => {
            const from = LOW_HZ * Math.pow(HIGH_HZ / LOW_HZ, b / BANDS);
            const to = LOW_HZ * Math.pow(HIGH_HZ / LOW_HZ, (b + 1) / BANDS);
            const start = Math.max(1, Math.floor(from / binHz));
            return [start, Math.max(start + 1, Math.ceil(to / binHz))];
          });
        }
        node.getByteFrequencyData(spectrum!);
        for (let b = 0; b < BANDS; b += 1) {
          const [start, end] = bands[b]!;
          let peak = 0;
          for (let k = start; k < end && k < spectrum!.length; k += 1)
            peak = Math.max(peak, spectrum![k]!);
          // Gate by the voice's loudness over the room, so room noise leaves the ring still.
          target[b] = Math.pow(peak / 255, 1.6) * Math.min(1, levelRef.current * 2.2);
        }
      }
      const level = node ? levelRef.current : 0;
      loud += (level - loud) * (1 - Math.exp(-dt / (level > loud ? 0.05 : 0.16)));

      for (let i = 0; i < BARS; i += 1) {
        const bar = barsRef.current[i];
        if (!bar) continue;
        let length: number;
        let opacity: number;
        if (mode === "listening") {
          const want = target[bandOf(i)]!;
          const h = heights[i]!;
          heights[i] = h + (want - h) * (1 - Math.exp(-dt / (want > h ? 0.04 : 0.14)));
          length = 3 + heights[i]! * REACH;
          opacity = 0.45 + heights[i]! * 0.55;
        } else if (mode === "opening" || mode === "checking") {
          heights.fill(0);
          const run = reducedMotion ? 0 : angles[i]! - t * (mode === "opening" ? 7 : 5.5);
          const lit = Math.pow(Math.max(0, Math.cos(run)), 6);
          length = 3 + 8 * lit;
          opacity = 0.25 + 0.6 * lit;
        } else if (mode === "right") {
          heights.fill(0);
          length = 3 + (reducedMotion ? 5 : 20 * Math.exp(-since * 3.2) + 1.5);
          opacity = 0.8;
        } else {
          heights.fill(0);
          length = 3;
          opacity = mode === "close" ? 0.55 : 0.35;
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
            ? 40 + loud * 16
            : mode === "right"
              ? 40 + 14 * Math.exp(-since * 3)
              : 40;
        glow.setAttribute("r", r.toFixed(2));
        glow.setAttribute("opacity", (mode === "listening" ? 0.08 + loud * 0.2 : 0.07).toFixed(3));
      }
      const button = buttonRef.current;
      if (button) {
        if (mode === "listening") {
          const shake = reducedMotion ? 0 : loud;
          const x = Math.sin(t * 43) * shake * 1.8;
          const y = Math.cos(t * 37) * shake * 1.2;
          button.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(1 + loud * 0.1).toFixed(3)})`;
        } else if (mode === "idle" && !reducedMotion) {
          button.style.transform = `scale(${(1 + 0.02 * Math.sin(t * 1.8)).toFixed(3)})`;
        } else {
          button.style.transform = "";
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, analyserRef, levelRef]);

  const press = () => {
    if (look === "listening") {
      stop();
      return;
    }
    if (look === "opening" || look === "checking" || look === "right") return;
    triesRef.current += 1;
    onBeforeRecord();
    // Straight from the tap: an iPhone only lets audio start inside it.
    listen();
  };

  const label =
    look === "opening"
      ? strings.checking
      : look === "listening"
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
          <circle ref={glowRef} cx={CENTER} cy={CENTER} r={40} fill="currentColor" opacity={0.07} />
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
            (look === "checking" || look === "opening") && "opacity-75",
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
