"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { roadLevelCode } from "@/lib/levels";
import type { RoadBox } from "@/lib/core-1000/one-road";
import { GERMAN_LETTERS_PATH, germanLettersStrings } from "@/lib/german-letters";
import { useGermanLettersDone } from "@/lib/german-letters-state";
import { jumpStrings, levelName } from "@/lib/road-jump/strings";

import { JumpIcon } from "./icons";
import styles from "./levels.module.css";

/** A sentence with level codes in it: each one kept in its own direction. */
export function WithLevels({ text }: { text: string }) {
  return (
    <>
      {text.split(/(A1–A2|B1|B2|C1)/).map((part, i) =>
        i % 2 ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** The levels, always on top: each one its own list of stages (permission wordsJumps). */
export function LevelTabs({
  view,
  own,
  finished,
  onPick,
}: {
  view: RoadBox;
  own: RoadBox;
  /** Every stage of every level is behind the learner. */
  finished: boolean;
  onPick: (box: RoadBox) => void;
}) {
  const { locale } = useLocale();
  const { levels, german } = useWordsRoad();
  const j = jumpStrings(locale);
  return (
    <div
      className={styles.lv}
      role="group"
      aria-label={j.levels}
      dir={locale === "ar" ? "rtl" : "ltr"}
      style={{ "--levels": levels.length } as CSSProperties}
    >
      {levels.map((box) => {
        const mine = box === own && !finished;
        return (
          <button
            key={box}
            type="button"
            data-level={box}
            data-own={mine ? "" : undefined}
            aria-current={box === view ? "true" : undefined}
            aria-label={`${roadLevelCode(box)} ${levelName(j, box, levels.length)}${mine ? `, ${j.youAreHere}` : ""}`}
            onClick={() => onPick(box)}
          >
            <b>
              {roadLevelCode(box)}
              {box < own || finished ? (
                <MapIcon name="check" size={14} />
              ) : box > own && !german ? (
                <MapIcon name="lock" size={14} />
              ) : null}
            </b>
            <small>{levelName(j, box, levels.length)}</small>
          </button>
        );
      })}
    </div>
  );
}

/** What is said of a level that is not the learner's own; the next one can be jumped to. */
export function LevelInfo({
  view,
  own,
  onJump,
  oneStageLeft,
}: {
  view: RoadBox;
  own: RoadBox;
  /** Absent when the whole level cannot be jumped to at once (the interface is not Arabic). */
  onJump?: () => void;
  oneStageLeft: boolean;
}) {
  const { locale } = useLocale();
  const { german } = useWordsRoad();
  const j = jumpStrings(locale);
  const [code, mine] = [roadLevelCode(view), roadLevelCode(own)];
  const [title, text] =
    view < own
      ? [j.behindTitle(code), j.behind(mine)]
      : view === own + 1 && !german
        ? [j.aboveTitle(mine), oneStageLeft ? j.aboveOne(code, mine) : j.above(code, mine)]
        : [j.farTitle(code, roadLevelCode((view - 1) as RoadBox)), j.far];
  return (
    <div className={styles.info} dir={locale === "ar" ? "rtl" : "ltr"}>
      <b>
        <WithLevels text={title} />
      </b>
      <p>
        <WithLevels text={text} />
      </p>
      {view === own + 1 && onJump && (
        <button type="button" data-jump-level="" onClick={onJump}>
          <span>
            <WithLevels text={j.jumpToLevel(code)} />
          </span>
        </button>
      )}
    </div>
  );
}

/** The place the learner may jump to, with its question over it. */
export function JumpSpot({
  left,
  top,
  tone,
  label,
  onJump,
}: {
  left: string;
  top: number;
  /** The colour of the stage it opens. */
  tone: string;
  label: string;
  onJump: () => void;
}) {
  const { locale } = useLocale();
  return (
    <>
      <button
        type="button"
        className={styles.spot}
        style={{ left, top, "--jt": tone } as CSSProperties}
        aria-label={label}
        data-jump-here=""
        onClick={onJump}
      >
        <JumpIcon name="jump" size={38} />
      </button>
      <span
        className={styles.ask}
        style={{ left, top: top - 54 }}
        dir={locale === "ar" ? "rtl" : "ltr"}
        aria-hidden="true"
      >
        <WithLevels text={label} />
      </span>
    </>
  );
}

/** The notice about jumping: once only, ever, on the learner's first lesson. */
export function JumpNotice({ onGo, onClose }: { onGo: () => void; onClose: () => void }) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  return (
    <div className={styles.lead} dir={locale === "ar" ? "rtl" : "ltr"} data-jump-notice="">
      <div>
        <b>{j.noticeTitle}</b>
        <small>{j.notice}</small>
      </div>
      <button type="button" className={styles.go} onClick={onGo}>
        {j.noticeGo}
      </button>
      <button type="button" className={styles.x} aria-label={j.close} onClick={onClose}>
        <MapIcon name="close" size={18} />
      </button>
    </div>
  );
}

/** The German letters, before the first words (permission germanZero): gone once the lesson was finished or skipped. */
export function LettersNotice() {
  const { locale } = useLocale();
  const s = germanLettersStrings(locale);
  if (useGermanLettersDone()) return null;
  return (
    <div className={styles.lead} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div>
        <b>{s.cardTitle}</b>
        <small>{s.cardBody}</small>
      </div>
      <Link href={GERMAN_LETTERS_PATH} prefetch={false} className={`${styles.go} ${styles.link}`}>
        {s.popupStart}
      </Link>
    </div>
  );
}

/** The end of a level's list: the next level, and from the learner's own the jump to it. */
export function NextLevel({
  level,
  tone,
  onJump,
}: {
  level: RoadBox;
  tone: string;
  /** Absent where it is not offered. */
  onJump?: () => void;
}) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  const code = roadLevelCode(level);
  const { levels } = useWordsRoad();
  return (
    <section className={styles.next}>
      <LevelLine title={code} note={levelName(j, level, levels.length)} />
      {onJump && <JumpRoad tone={tone} label={j.jumpToLevelAsk(code)} onJump={onJump} />}
    </section>
  );
}

/** A jump's place where no lesson is drawn under it: to the next level, or over the last stage of all. */
export function JumpRoad(jump: { tone: string; label: string; onJump: () => void }) {
  return (
    <div className={styles.road}>
      <JumpSpot left="50%" top={126} {...jump} />
    </div>
  );
}

/** The line that opens the next level's list, or what comes after the stages. */
export function LevelLine({ title, note }: { title: string; note: ReactNode }) {
  const { locale } = useLocale();
  return (
    <div className={styles.div} dir={locale === "ar" ? "rtl" : "ltr"}>
      <i />
      <b>
        <WithLevels text={title} />
      </b>
      {note && <span>{note}</span>}
      <i />
    </div>
  );
}
