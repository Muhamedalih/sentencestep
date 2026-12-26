"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Eye, Volume2, X } from "lucide-react";

import { sceneUrl } from "@/lib/phone-visual/scene-url";
import { sceneVars } from "@/lib/phone-visual/scene-vars";
import type { StageRow } from "@/lib/today/scene";

import styles from "./scene-look.module.css";

/**
 * The writing screen of a series episode's lines (permission seriesLook), built as the approved mock-up
 * (reports/series-look-2026-12-26.html, «الكتابة»): the episode's own drawing with its title and the scene's
 * words on the left (a strip on top on a phone), and beside it everything that is read, written or pressed,
 * all starting on one line. Only the look: SceneLines keeps every rule of the typing.
 */
export function SceneLook({
  series,
  title,
  exitLabel,
  wordsLabel,
  words,
  shown,
  done,
  total,
  place,
  accuracy,
  tools,
  children,
}: {
  series: { seriesId: string; seriesTitle: string; number: number };
  title: string;
  exitLabel: string;
  wordsLabel: string;
  words: { id: string; word: string; done: boolean; current: boolean }[];
  /** The line being typed is written out, so its word may be too. */
  shown: boolean;
  /** Lines written, of how many. */
  done: number;
  total: number;
  /** «2 من 5»; null after the last line. */
  place: string | null;
  accuracy: string | null;
  /** The buttons that stand in the strip while a phone's keyboard is open (permission sceneKeyboard). */
  tools?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.look} style={sceneVars(series.seriesId, series.number)}>
      <aside className={styles.side}>
        <span className={styles.scene} aria-hidden="true">
          <i />
          {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
          <img src={sceneUrl(series.seriesId, series.number)} alt="" />
        </span>
        <Link href="/learn" aria-label={exitLabel} className={styles.exit}>
          <X size={21} strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <div className={styles.title}>
          <p>
            Episode {series.number}
            <span> · {series.seriesTitle}</span>
          </p>
          <h1>{title}</h1>
        </div>
        <ul className={styles.words} aria-label={wordsLabel}>
          {words.map((entry) =>
            entry.done ? (
              <li key={entry.id} data-done="">
                {entry.word} <span aria-hidden="true">✓</span>
              </li>
            ) : entry.current && shown ? (
              <li key={entry.id}>{entry.word}</li>
            ) : (
              <li key={entry.id} data-hidden="" aria-hidden="true">
                {"•".repeat(entry.word.length)}
              </li>
            ),
          )}
        </ul>
        {tools && <div className={styles.tools}>{tools}</div>}
      </aside>
      <div className={styles.text}>
        <div className={styles.column}>
          <div className={styles.progress}>
            <span className={styles.bars} aria-hidden="true">
              {Array.from({ length: total }, (_, index) => (
                <i
                  key={index}
                  data-s={index < done ? "done" : index === done ? "now" : undefined}
                />
              ))}
            </span>
            {place && <span dir="auto">{place}</span>}
            {accuracy && <span dir="auto">{accuracy}</span>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** The last lines, quiet (one on a phone), the line being typed, then its buttons. */
export function SceneLookBody({
  above,
  renderText,
  speaker,
  onTap,
  actions,
  children,
}: {
  above: StageRow[];
  renderText: (row: StageRow) => ReactNode;
  speaker?: string;
  onTap: () => void;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.body} onClick={onTap}>
      {above.length > 0 && (
        <div className={styles.before} lang="en">
          {above.map((row) => (
            <div key={row.line.id}>
              {row.line.speaker && <small>{row.line.speaker}</small>}
              {row.role === "locked" ? "• • • • • •" : renderText(row)}
            </div>
          ))}
        </div>
      )}
      <div className={styles.live}>
        {speaker && <small className={styles.speaker}>{speaker}</small>}
        {children}
      </div>
      {actions}
    </div>
  );
}

/**
 * Listen, show the sentence and the speed: a row under the line, or (`small`) icons in the strip while a
 * phone's keyboard is open. The keyboard stays up: a tap here never takes the focus from the typing box.
 */
export function SceneLookButtons({
  small = false,
  listenLabel,
  showLabel,
  speedLabel,
  speed,
  shown,
  playing,
  onListen,
  onShow,
  onSpeed,
}: {
  small?: boolean;
  listenLabel: string;
  showLabel: string;
  speedLabel: string;
  speed: string;
  shown: boolean;
  playing: boolean;
  onListen: () => void;
  onShow: () => void;
  onSpeed: () => void;
}) {
  const keep = (event: { preventDefault: () => void }) => event.preventDefault();
  const icon = small ? 17 : 19;
  return (
    <div className={small ? styles.small : styles.actions}>
      <button
        type="button"
        onMouseDown={keep}
        onClick={onListen}
        aria-label={listenLabel}
        data-main=""
        data-playing={playing ? "" : undefined}
      >
        <Volume2 size={icon} aria-hidden="true" />
        {!small && (
          <>
            <span dir="auto">{listenLabel}</span>
            <kbd>Shift</kbd>
          </>
        )}
      </button>
      <button
        type="button"
        onMouseDown={keep}
        onClick={onShow}
        aria-label={showLabel}
        title={showLabel}
        aria-pressed={shown}
      >
        <Eye size={icon} aria-hidden="true" />
        {!small && (
          <span dir="auto" className={styles.wide}>
            {showLabel}
          </span>
        )}
      </button>
      <button
        type="button"
        onMouseDown={keep}
        onClick={onSpeed}
        aria-label={`${speedLabel} ${speed}`}
        title={speedLabel}
      >
        {speed}
      </button>
    </div>
  );
}
