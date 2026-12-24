"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { useWide } from "@/components/core-1000/use-words-home";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import type { LadderCardStep } from "@/lib/word-ladder/sequence";
import type { LadderWord } from "@/lib/word-ladder/types";

import { PvIcon } from "../icons";
import { pv } from "../ui";
import styles from "./round.module.css";

/** The round is drawn for a phone's thumb (permission phoneVisual, below 768px). */
export function usePhoneRound(): boolean {
  const { rollouts } = useFeatures();
  const wide = useWide();
  return rollouts.phoneVisual && !wide;
}

/** What a phone screen of the round needs beside its word. */
export interface PhoneScreen {
  step: LadderCardStep;
  /** «1 of 5» inside its kind; empty on a second go. */
  position: string;
  /** Looking back at screens already played: null where there is nowhere to go. */
  onBack: (() => void) | null;
  onForward: (() => void) | null;
  /** The round ends after this screen. */
  last: boolean;
}

/** One line: leave, how far the round is, the screen's number, and the settings. */
export function RoundHead({
  backHref,
  backLabel,
  segments,
  at,
  of,
  flame,
  settings,
}: {
  backHref: string;
  backLabel: string;
  /** Each part of the round, from 0 to 1. */
  segments: readonly number[];
  at: number;
  of: number;
  flame: ReactNode;
  settings: ReactNode;
}) {
  return (
    <div className={styles.head} dir="ltr">
      <Link href={backHref} className={styles.leave} aria-label={backLabel}>
        <PvIcon name="close" size={23} width={2.1} />
      </Link>
      <div className={styles.segments} role="img" aria-label={`${at} / ${of}`}>
        {segments.map((share, index) => (
          <i key={index} data-full={share >= 1 ? "" : undefined}>
            <u style={{ transform: `scaleX(${share})` }} />
          </i>
        ))}
      </div>
      <span className={styles.count}>
        {at}/{of}
      </span>
      {flame}
      {settings}
    </div>
  );
}

/** What this screen asks, between the two small arrows that look back at the screens already played. */
function RoundAsk({ screen }: { screen: PhoneScreen }) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).round;
  return (
    <div className={styles.eye}>
      <button
        type="button"
        aria-label={s.back}
        disabled={!screen.onBack}
        onClick={screen.onBack ?? undefined}
      >
        <PvIcon name="back" size={18} width={2.2} />
      </button>
      <p>
        <bdi>{s.steps[screen.step]}</bdi>
        {screen.position && <small dir="auto">{screen.position}</small>}
      </p>
      <button
        type="button"
        aria-label={s.forward}
        disabled={!screen.onForward}
        onClick={screen.onForward ?? undefined}
      >
        <PvIcon name="right" size={18} width={2.2} />
      </button>
    </div>
  );
}

/** The word's own card, in the upper half of the screen; the answers stand under it, by the thumb. */
export function RoundCard({ screen, children }: { screen: PhoneScreen; children: ReactNode }) {
  return (
    <div className={styles.card}>
      <RoundAsk screen={screen} />
      <div className={styles.inner}>{children}</div>
    </div>
  );
}

/** The matching board has no word of its own: its tiles alone, in the middle of the screen. */
export function RoundBoard({ screen, children }: { screen: PhoneScreen; children: ReactNode }) {
  return (
    <>
      <RoundAsk screen={screen} />
      <div className={styles.match}>{children}</div>
    </>
  );
}

export function RoundListen({ label, onSpeak }: { label: string; onSpeak: () => void }) {
  return (
    <button
      type="button"
      className={styles.listen}
      aria-label={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onSpeak}
    >
      <PvIcon name="sound" size={25} width={1.9} />
    </button>
  );
}

/** The word in its sentence; kept in its place but not shown before the answer. */
export function RoundSentence({ word, hidden = false }: { word: LadderWord; hidden?: boolean }) {
  const at = word.sentence.toLowerCase().indexOf(word.word.toLowerCase());
  const end = at + word.word.length;
  return (
    <p className={styles.sentence} dir="ltr" style={hidden ? { visibility: "hidden" } : undefined}>
      {at < 0 ? (
        word.sentence
      ) : (
        <>
          {word.sentence.slice(0, at)}
          <b>{word.sentence.slice(at, end)}</b>
          {word.sentence.slice(end)}
        </>
      )}
    </p>
  );
}

/** The one button at the bottom. The round goes on only when the learner says so. */
export function RoundNext({ label, onClick }: { label: string; onClick: () => void }) {
  useEnterToContinue(true, onClick);
  return (
    <button
      type="button"
      className={`${pv.btn} ${styles.next}`}
      data-wide=""
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      <span dir="auto">{label}</span>
    </button>
  );
}

/** The room of that button, held while it is not there, so nothing moves when it comes. */
export function RoundFoot({ screen, onGo }: { screen: PhoneScreen; onGo: (() => void) | null }) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).round;
  return (
    <div className={styles.foot}>
      {onGo && <RoundNext label={screen.last ? s.finish : s.next} onClick={onGo} />}
    </div>
  );
}

/** Up to four answers, one under the other, each as wide as the screen. */
export function RoundOptions({
  options,
  answer,
  chosen,
  dir,
  onPick,
}: {
  options: readonly string[];
  answer: string;
  chosen: number | null;
  dir: "ltr" | "rtl";
  onPick: (index: number) => void;
}) {
  return (
    <div className={styles.options} data-n={options.length}>
      {options.map((option, index) => {
        const right = option === answer;
        return (
          <button
            key={`${index}:${option}`}
            type="button"
            disabled={chosen !== null}
            data-s={
              chosen === null ? undefined : right ? "right" : chosen === index ? "wrong" : "other"
            }
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onPick(index)}
          >
            {chosen !== null && right && <PvIcon name="tick" size={20} width={3.2} />}
            <span dir={dir}>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

export { styles as roundStyles };
