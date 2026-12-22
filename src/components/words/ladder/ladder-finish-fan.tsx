"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import type { FinishRun } from "@/components/words/ladder/ladder-finish";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { useAnnounceLessonFinished } from "@/lib/billing/lesson-finished";
import { topicName, wordsFinished } from "@/lib/billing/words-result";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

/*
 * Permission wordsFinishFan: the page after a word round as the approved mock-up «بطاقات متراصّة»
 * (Fan.dc.html): a big «+3», the round's words as a stack of coloured cards that is swiped down for
 * the next card and up for the one before, the front card saying its word when tapped, dots, a
 * saved line with a tick and three buttons. The values below are the mock-up's own.
 */

const ACCENT = "#C6F36B";
const CTA = "#B4D96A";
const BUTTON_INK = "#14112B";
const MUTED = "#A7A3C2";
const HINT = "#7D8190";
/** The papers of the cards, in turn: [paper, ink, meaning, number]. */
const PAPERS = [
  ["#E3F7EC", "#0B2A19", "#2F5C43", "#1D7A48"],
  ["#FFF4E0", "#2A1E05", "#6B5320", "#9A6B12"],
  ["#FFFFFF", "#14112B", "#4A4570", "#6B5BD6"],
  ["#FFE8EF", "#3A0D1C", "#7A3550", "#B8325F"],
] as const;
/** Where the front card stands in the stack, and how much higher each card behind it peeks out. */
const FRONT = 90;
const STEP = 30;
const TILT = [-1, 1.5, -2.5, 2];
/** How far a drag must go to turn the stack, and how far before it counts as a drag, not a tap. */
const TURN = 70;
const SLOP = 6;
const EASE = "transform .38s cubic-bezier(.2,.8,.2,1), opacity .3s";

/** Says one word: its own clip when known, else the word's voice resolved (and cached) on the spot. */
export function useSpeakWord(voiceId: string | null) {
  const { resolveAudio, getPlayableUrl } = usePronunciationSettings();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [talking, setTalking] = useState(false);

  useEffect(() => () => audioRef.current?.pause(), []);

  return {
    talking,
    speak: useCallback(
      async (word: LadderWord) => {
        audioRef.current?.pause();
        // A German word carries its own voice (the woman's or the man's), see german-voice-pair.ts.
        const own = (word as LadderWord & { voiceId?: string | null }).voiceId ?? null;
        const voice = own ?? (word.topic ? word.topic.voiceId : voiceId);
        let url = own ? null : (word.audioUrl ?? null);
        if (!url && voice) {
          url = await resolveAudio({ contentType: "word", contentId: word.id, voiceId: voice });
        }
        if (!url) return;
        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.onended = audio.onerror = () => setTalking(false);
        audio.src = getPlayableUrl(url);
        audio.currentTime = 0;
        setTalking(true);
        audio.play().catch(() => setTalking(false));
      },
      [voiceId, resolveAudio, getPlayableUrl],
    ),
  };
}

export function LadderFinishFan({
  words,
  runs,
  number,
  done,
  total,
  title,
  supportTitle,
  bankFeed,
  voiceId,
  next,
  onNext,
  onExam,
  backHref = "/learn/word-lists",
  mixed = false,
}: {
  words: LadderWord[];
  runs: Record<string, FinishRun>;
  number: number;
  done: number;
  total: number;
  title: string;
  /** The topic's name in the learner's language. */
  supportTitle?: string;
  bankFeed: boolean;
  voiceId: string | null;
  next: { number: number; firstWord: string } | null;
  onNext: () => void;
  onExam: () => void;
  backHref?: string;
  mixed?: boolean;
}) {
  const { locale, dir } = useLocale();
  const s = ladderStrings(locale);
  const right = words.filter((word) => runs[word.id]?.typedRight);
  const allRight = right.length === words.length;
  const doneAfter = Math.min(total, done + right.length);
  // The subscribe pop-up and the Black Friday one open a moment later; the first says this result.
  useAnnounceLessonFinished(
    true,
    wordsFinished({
      title: topicName({ title, supportTitle }, locale),
      done: doneAfter,
      total,
      mixed,
    }),
  );
  useEnterToContinue(next !== null, onNext);

  const n = words.length;
  const [index, setIndex] = useState(0);
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<number | null>(null);
  const raw = useRef(0);
  const moved = useRef(false);
  const { talking, speak } = useSpeakWord(voiceId);

  // On a laptop the arrow keys turn the stack and the space bar says the front word.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, [contenteditable]")) return;
      if (event.key === "ArrowDown") setIndex((at) => Math.min(n - 1, at + 1));
      else if (event.key === "ArrowUp") setIndex((at) => Math.max(0, at - 1));
      else if (event.key === " " && words[index]) void speak(words[index]);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, index, words, speak]);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    start.current = event.clientY;
    raw.current = 0;
    moved.current = false;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Capture is a nicety: without it the drag still ends on the stack.
    }
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (start.current === null) return;
    raw.current = event.clientY - start.current;
    if (Math.abs(raw.current) > SLOP) moved.current = true;
    let pull = raw.current;
    // Past the last card (or before the first) the stack only gives a little.
    if ((pull > 0 && index === n - 1) || (pull < 0 && index === 0)) pull *= 0.25;
    if (moved.current) {
      setDragging(true);
      setDy(pull);
    }
  };
  const up = () => {
    if (start.current === null) return;
    start.current = null;
    let to = index;
    if (!moved.current) {
      if (words[index]) void speak(words[index]);
    } else if (raw.current > TURN && index < n - 1) to = index + 1;
    else if (raw.current < -TURN && index > 0) to = index - 1;
    setDragging(false);
    setDy(0);
    setIndex(to);
  };

  return (
    <div className="flex w-full max-w-[392px] flex-col gap-[14px] self-stretch select-none md:self-center">
      <style>{`@keyframes ladderFanPulse{from{transform:scale(1)}to{transform:scale(1.25)}}`}</style>
      <div className="flex flex-col items-center gap-0.5 text-center">
        <div
          className="font-sans text-[88px] leading-none font-black"
          style={{ color: ACCENT }}
          dir="ltr"
        >
          +{right.length}
        </div>
        <h2 className="text-foreground m-0 text-[26px] font-bold" dir="auto">
          {s.wordsTail(right.length)}
        </h2>
        <p className="m-0 text-[15px]" style={{ color: MUTED }} dir="auto">
          {allRight ? s.passedIn(title) : s.roundOver(number)}
        </p>
      </div>

      <div
        role="group"
        aria-label={s.fanSwipe}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="relative mt-1.5 h-[214px] shrink-0 cursor-grab touch-none"
      >
        {words.map((word, k) => {
          const paper = PAPERS[k % PAPERS.length]!;
          const d = k - index;
          let y: number;
          let scale = 1;
          let rot = 0;
          let opacity = 1;
          let z: number;
          if (d < 0) {
            y = FRONT + 260;
            rot = 4;
            opacity = 0;
            z = 1;
            // Dragging up brings the card before back over the stack.
            if (k === index - 1 && dy < 0) {
              const t = Math.min(-dy / 120, 1);
              y = FRONT + 260 * (1 - t);
              rot = 4 * (1 - t);
              opacity = t;
              z = 30;
            }
          } else if (d > 3) {
            y = 0;
            scale = 0.82;
            opacity = 0;
            z = 1;
          } else {
            y = FRONT - d * STEP;
            scale = 1 - d * 0.045;
            rot = TILT[d]!;
            z = 20 - d;
            if (d === 0 && dy) {
              y += dy;
              rot += dy / 40;
            }
            // Dragging the front card down lets the ones behind move up a place.
            if (d > 0 && dy > 0) {
              const t = Math.min(dy / 120, 1);
              y += t * STEP;
              scale += t * 0.045;
            }
          }
          const still = dragging;
          return (
            <div
              key={word.id}
              aria-hidden={d !== 0}
              className="absolute inset-x-1.5 top-0 box-border flex h-[124px] flex-col rounded-[22px] px-[18px] py-4"
              style={{
                background: paper[0],
                color: paper[1],
                boxShadow: "0 -8px 24px rgba(0,0,0,0.4)",
                transform: `translateY(${y}px) scale(${scale}) rotate(${rot}deg)`,
                opacity,
                zIndex: z,
                transition: still ? "none" : EASE,
              }}
            >
              <div className="flex items-start gap-3">
                <span className="text-[24px] leading-[1.1] font-extrabold tracking-tight" dir="ltr">
                  {word.word}
                </span>
                <span
                  className="flex-1 pt-[3px] text-right text-[16px]"
                  style={{ color: paper[2] }}
                  dir={dir}
                >
                  {word.term}
                </span>
                <span
                  className="pt-[7px] text-[12px] font-extrabold"
                  style={{ color: paper[3] }}
                  dir="ltr"
                >
                  {String(k + 1).padStart(2, "0")}
                </span>
              </div>
              <div
                className="mt-auto flex items-center justify-end gap-1.5 text-[13px] transition-opacity duration-[250ms]"
                style={{ color: paper[2], opacity: d === 0 ? 1 : 0 }}
              >
                <span dir="auto">{s.fanTap}</span>
                <svg
                  aria-hidden="true"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={paper[3]}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={
                    d === 0 && talking
                      ? { animation: "ladderFanPulse .6s ease-in-out infinite alternate" }
                      : undefined
                  }
                >
                  <path d="M11 5L6 9H3v6h3l5 4V5z" />
                  <path d="M15.5 8.5a5 5 0 010 7" />
                  <path d="M18.5 5.5a9 9 0 010 13" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[13px]" style={{ color: HINT }}>
        <div className="flex gap-1" dir="ltr" aria-hidden="true">
          {words.map((word, k) => (
            <span
              key={word.id}
              className="block h-1.5 rounded-[3px] transition-all duration-300"
              style={{ width: k === index ? 20 : 6, background: k === index ? ACCENT : "#3A3E48" }}
            />
          ))}
        </div>
        <span dir="auto">{s.fanSwipe}</span>
      </div>

      <div className="flex items-center justify-center gap-2 text-[14px]" style={{ color: MUTED }}>
        {mixed ? (
          <span dir="auto">{bankFeed ? s.savedToWords : s.savedProgress}</span>
        ) : (
          <span dir="auto">
            <b className="text-foreground font-sans">{doneAfter}</b> {s.savedOf(total, title)}
          </span>
        )}
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke={ACCENT}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-6 md:mt-4 md:pt-0">
        {next && (
          <button
            type="button"
            onClick={onNext}
            className="h-[52px] rounded-[26px] border-none text-[16px] font-bold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ background: CTA, color: BUTTON_INK }}
          >
            <span dir="auto">{s.newRound}</span>
          </button>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onExam}
            className="h-12 flex-1 rounded-3xl border-none bg-white text-[15px] font-bold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ color: BUTTON_INK }}
          >
            <span dir="auto">{s.exam}</span>
          </button>
          <Link
            href={backHref}
            className="text-foreground grid h-12 flex-1 place-items-center rounded-3xl border text-[15px] font-semibold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ borderColor: "#3A3466" }}
          >
            <span dir="auto">{s.done}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
