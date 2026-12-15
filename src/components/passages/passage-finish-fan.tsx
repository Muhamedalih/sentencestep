"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";

import { HybridMomentCard } from "@/components/hybrid/hybrid-moment-card";
import { useLocale } from "@/components/providers/locale-provider";
import type { PassageWord } from "@/lib/passages/types";
import { ladderStrings } from "@/lib/word-ladder/strings";

/*
 * Permission passageFinishFan: a passage's finish page in the look of the Words round finish page
 * (ladder-finish-fan.tsx, the approved mock-up reports/passage-finish-fan-mockup-2026-12-16.html):
 * the score as one big lime number, the row of answers, the passage's words as a stack of coloured
 * cards that is swiped down for the next card and up for the one before (the front card says its
 * word when tapped), dots, the series line as one thin strip, the finished quest as one line with a
 * tick and the buttons. Everything fits one phone screen. The values below are the mock-up's own.
 */

export const FAN_ACCENT = "#C6F36B";
const CTA = "#B4D96A";
const BUTTON_INK = "#14112B";
const MUTED = "#A7A3C2";
const HINT = "#7D8190";
const PAPERS = [
  ["#E3F7EC", "#0B2A19", "#2F5C43", "#1D7A48"],
  ["#FFF4E0", "#2A1E05", "#6B5320", "#9A6B12"],
  ["#FFFFFF", "#14112B", "#4A4570", "#6B5BD6"],
  ["#FFE8EF", "#3A0D1C", "#7A3550", "#B8325F"],
] as const;
const FRONT = 90;
const STEP = 30;
const TILT = [-1, 1.5, -2.5, 2];
const TURN = 70;
const SLOP = 6;
const EASE = "transform .38s cubic-bezier(.2,.8,.2,1), opacity .3s";

export function PassageFinishFan({
  heading,
  scoreLabel,
  correct,
  total,
  marks,
  words,
  meaningsAvailable,
  speaker,
  listenLabel,
  series,
  rewardLines,
  wayOn,
  readAgainLabel,
  onReadAgain,
  backLabel,
  wordsLink,
  hybridMoment,
  signIn,
  saveFailed,
}: {
  heading: string;
  scoreLabel: string;
  correct: number;
  total: number;
  /** One mark per question: right at the first try or not. */
  marks: boolean[];
  words: PassageWord[];
  meaningsAvailable: boolean;
  speaker: { playingId: string | null; speak: (word: PassageWord) => void };
  listenLabel: string;
  series: {
    line: string;
    next: string;
    guess: { label: string; onOpen: () => void } | null;
  } | null;
  rewardLines: string[];
  wayOn: { href: string; label: string } | null;
  readAgainLabel: string;
  onReadAgain: () => void;
  backLabel: string;
  wordsLink: { href: string; label: string; adminPreview: boolean } | null;
  hybridMoment: { passages: number; stories: number } | null;
  signIn: { href: string; label: string } | null;
  saveFailed: string | null;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const n = words.length;
  const [index, setIndex] = useState(0);
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<number | null>(null);
  const raw = useRef(0);
  const moved = useRef(false);
  const { speak, playingId } = speaker;

  // On a laptop the arrow keys turn the stack and the space bar says the front word.
  useEffect(() => {
    if (n === 0) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input, textarea, [contenteditable], button, a")
      )
        return;
      if (event.key === "ArrowDown") setIndex((at) => Math.min(n - 1, at + 1));
      else if (event.key === "ArrowUp") setIndex((at) => Math.max(0, at - 1));
      else if (event.key === " " && words[index]) speak(words[index]);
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
      if (words[index]) speak(words[index]);
    } else if (raw.current > TURN && index < n - 1) to = index + 1;
    else if (raw.current < -TURN && index > 0) to = index - 1;
    setDragging(false);
    setDy(0);
    setIndex(to);
  };

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="mx-auto flex min-h-[calc(100dvh-9rem)] w-full max-w-[392px] flex-col gap-[14px] select-none"
    >
      <style>{`@keyframes passageFanPulse{from{transform:scale(1)}to{transform:scale(1.25)}}`}</style>
      <div className="flex flex-col items-center gap-0.5 text-center">
        <div
          className="font-sans text-[88px] leading-none font-black tabular-nums"
          style={{ color: FAN_ACCENT }}
          dir="ltr"
        >
          {correct}
          <span className="text-[56px]" style={{ color: "#5c6b3a" }}>
            /{total}
          </span>
        </div>
        <h2 className="text-foreground m-0 text-[26px] font-bold" dir="auto">
          {heading}
        </h2>
        <p className="m-0 text-[15px]" style={{ color: MUTED }} dir="auto">
          {scoreLabel}
        </p>
      </div>

      {marks.length > 0 && (
        <div className="flex justify-center gap-[5px]" dir="ltr" aria-hidden="true">
          {marks.map((right, k) => (
            <span
              key={k}
              className="block h-[5px] w-[34px] rounded-[3px]"
              style={{ background: right ? FAN_ACCENT : "#3A3E48" }}
            />
          ))}
        </div>
      )}

      {n > 0 && (
        <>
          <div
            role="group"
            aria-label={s.fanSwipe}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            className="relative mt-1 h-[214px] shrink-0 cursor-grab touch-none"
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
                if (d > 0 && dy > 0) {
                  const t = Math.min(dy / 120, 1);
                  y += t * STEP;
                  scale += t * 0.045;
                }
              }
              const talking = d === 0 && playingId === word.id;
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
                    transition: dragging ? "none" : EASE,
                  }}
                >
                  <div className="flex items-start gap-3" dir="ltr">
                    <span
                      className="text-[24px] leading-[1.1] font-extrabold tracking-tight"
                      lang="en"
                    >
                      {word.word}
                    </span>
                    <span
                      className="flex-1 pt-[3px] text-right text-[16px]"
                      style={{ color: paper[2] }}
                      dir="rtl"
                      lang="ar"
                    >
                      {meaningsAvailable ? word.hintAr : ""}
                    </span>
                    <span
                      className="pt-[7px] text-[12px] font-extrabold"
                      style={{ color: paper[3] }}
                    >
                      {String(k + 1).padStart(2, "0")}
                    </span>
                  </div>
                  {word.audioUrl && (
                    <div
                      className="mt-auto flex items-center justify-end gap-1.5 text-[13px] transition-opacity duration-[250ms]"
                      style={{ color: paper[2], opacity: d === 0 ? 1 : 0 }}
                      dir="ltr"
                      aria-label={`${listenLabel}: ${word.word}`}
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
                          talking
                            ? { animation: "passageFanPulse .6s ease-in-out infinite alternate" }
                            : undefined
                        }
                      >
                        <path d="M11 5L6 9H3v6h3l5 4V5z" />
                        <path d="M15.5 8.5a5 5 0 010 7" />
                        <path d="M18.5 5.5a9 9 0 010 13" />
                      </svg>
                    </div>
                  )}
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
                  style={{
                    width: k === index ? 20 : 6,
                    background: k === index ? FAN_ACCENT : "#3A3E48",
                  }}
                />
              ))}
            </div>
            <span dir="auto">{s.fanSwipe}</span>
          </div>
        </>
      )}

      {series && (
        <div className="flex items-center justify-between gap-2.5 rounded-[18px] border border-[#26272c] bg-[#0e0f11] px-3.5 py-2.5">
          <div className="min-w-0" dir="auto">
            <div className="text-[12px]" style={{ color: HINT }}>
              <bdi>{series.line}</bdi>
            </div>
            <div className="text-foreground text-[14px] font-semibold" dir="auto">
              {series.next}
            </div>
          </div>
          {series.guess && (
            <button
              type="button"
              onClick={series.guess.onOpen}
              className="shrink-0 text-[13px] font-semibold whitespace-nowrap"
              style={{ color: "#9aa6ff" }}
            >
              <span dir="auto">{series.guess.label}</span> ←
            </button>
          )}
        </div>
      )}

      {rewardLines.map((line) => (
        <div
          key={line}
          className="flex items-center justify-center gap-2 text-center text-[14px]"
          style={{ color: MUTED }}
        >
          <bdi>{line}</bdi>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke={FAN_ACCENT}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
      ))}

      {hybridMoment && (
        <HybridMomentCard
          moment="B"
          passages={hybridMoment.passages}
          stories={hybridMoment.stories}
        />
      )}
      {signIn && (
        <p className="m-0 text-center text-[14px]">
          <Link
            href={signIn.href}
            className="font-semibold hover:underline"
            style={{ color: FAN_ACCENT }}
          >
            {signIn.label}
          </Link>
        </p>
      )}
      {saveFailed && <p className="text-danger m-0 text-center text-sm">{saveFailed}</p>}

      <div className="mt-auto flex flex-col gap-2 pt-4">
        {wayOn && (
          <Link
            href={wayOn.href}
            className="grid h-[52px] place-items-center rounded-[26px] text-[16px] font-bold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ background: CTA, color: BUTTON_INK }}
          >
            <span dir="auto">{wayOn.label}</span>
          </Link>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onReadAgain}
            className="h-12 flex-1 rounded-3xl border-none bg-white text-[15px] font-bold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ color: BUTTON_INK }}
          >
            <span dir="auto">{readAgainLabel}</span>
          </button>
          <Link
            href="/learn/passages"
            className="text-foreground grid h-12 flex-1 place-items-center rounded-3xl border text-[15px] font-semibold transition-[transform,filter] duration-[120ms] active:scale-[0.96] active:brightness-[0.92]"
            style={{ borderColor: "#3A3466" }}
          >
            <span dir="auto">{backLabel}</span>
          </Link>
        </div>
        {wordsLink && (
          <p className="m-0 text-center text-[13px]">
            <Link
              href={wordsLink.href}
              className="font-semibold hover:underline"
              style={{ color: MUTED }}
            >
              {wordsLink.label}
            </Link>
            {wordsLink.adminPreview && (
              <span className="ms-2 text-xs" style={{ color: HINT }}>
                Admin preview
              </span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
