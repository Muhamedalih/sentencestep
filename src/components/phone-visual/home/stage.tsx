"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

import { Flame } from "@/components/core-1000/desk/flame";
import { PlayIcon } from "@/components/core-1000/desk/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { toneOf } from "@/lib/phone-visual/tone";

import { PvIcon } from "../icons";
import { PvLink } from "../pv-link";
import { pv } from "../ui";
import phoneStyles from "./home.module.css";
import wideStyles from "./home-wide.module.css";

export interface StageTask {
  key: string;
  name: string;
  href: string | null;
  minutes: number | null;
  done: boolean;
}

/** The day and how many of its tasks were done when the stage was last seen: the next visit climbs from there. */
const SEEN_KEY = "ss.pv.stage";

/** The stairs filling and «شرارة» hopping up, from the step she was last seen on. */
function useClimb(
  root: React.RefObject<HTMLElement | null>,
  day: string,
  done: number,
  rise: number,
) {
  useLayoutEffect(() => {
    const stage = root.current;
    if (!stage) return;
    let from = done;
    try {
      const [seenDay, seen] = (window.sessionStorage.getItem(SEEN_KEY) ?? "").split("|");
      if (seenDay === day && seen !== undefined) from = Math.min(done, Number(seen) || 0);
      window.sessionStorage.setItem(SEEN_KEY, `${day}|${done}`);
    } catch {
      // Storage can be blocked (private windows): the stage is simply drawn as it stands.
    }
    if (from >= done || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [...stage.querySelectorAll<HTMLElement>("ol > li")];
    const flame = stage.querySelector<HTMLElement>("[data-flame]");
    const fill = steps[done - 1]?.querySelector("i");
    if (!flame || !fill) return;
    fill.animate([{ transform: "scaleX(0)" }, { transform: "none" }], {
      duration: 720,
      easing: "cubic-bezier(.4,.1,.3,1)",
      fill: "backwards",
    });
    const to = Math.min(done, steps.length - 1);
    const start = done - 1;
    if (to === start) return;
    const width = steps[0]!.offsetWidth;
    const back = (start - to) * width;
    const down = (to - start) * rise;
    flame.animate(
      Array.from({ length: 13 }, (_, k) => {
        const at = k / 12;
        return {
          transform: `translate(${back * (1 - at)}px,${down * (1 - at) - Math.sin(Math.PI * at) * 46}px)`,
        };
      }),
      { duration: 520, delay: 640, easing: "cubic-bezier(.45,.05,.4,1)", fill: "backwards" },
    );
  }, [root, day, done, rise]);
}

/**
 * Today's stage (permission phoneVisual, «مسرح اليوم»): the day's episode in its own drawing, its three
 * tasks as stairs «شرارة» climbs, and the page's one bright button, which always opens the next thing.
 * `wide` is the laptop's (permission laptopVisual): across the page, the button under the name.
 */
export function TodayStage({
  dayKey,
  scene,
  title,
  eye,
  meta,
  tasks,
  button,
  headStart = null,
  nearEnd = false,
  quiet = false,
  wide = false,
  onDetails,
}: {
  /** Changes with the day, so yesterday's step is not climbed from. */
  dayKey: string;
  /** The episode's drawing, «<series>-<number>»; null on a day of usual tasks. */
  scene: string | null;
  title: string;
  eye: string;
  meta: readonly { text: string; ltr?: boolean }[];
  tasks: readonly StageTask[];
  button: { label: string; ltrName?: string; href?: string; onClick?: () => void };
  /** What the stairs stand on (permission headStart): a step already climbed, by its name. */
  headStart?: string | null;
  /** The line over the name says what is left of the day, so it stands out (permission headStart). */
  nearEnd?: boolean;
  quiet?: boolean;
  wide?: boolean;
  onDetails: () => void;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).stage;
  const styles = wide ? wideStyles : phoneStyles;
  const root = useRef<HTMLElement>(null);
  const done = tasks.filter((task) => task.done).length;
  const at = tasks.findIndex((task) => !task.done);
  useClimb(root, dayKey, done, wide ? 20 : 24);

  const [background, line, ground] = (scene && SCENE_GROUNDS[scene]) || ["#2b2f45", null, null];
  const tone = toneOf(background);
  const count = Math.max(1, tasks.length);
  const inside = (
    <>
      <PlayIcon />
      <span dir="auto">
        {button.label}
        {button.ltrName && (
          <>
            {" "}
            <bdi dir="ltr">{button.ltrName}</bdi>
          </>
        )}
      </span>
    </>
  );
  return (
    <section
      ref={root}
      className={styles.today}
      data-head-start={headStart ? "" : undefined}
      aria-label={s.label}
      style={
        {
          "--e-bg": background,
          "--e-ink": tone.ink,
          "--e-line": line ?? 0,
          "--e-ground": ground ?? "transparent",
          "--n": count,
        } as CSSProperties
      }
    >
      {ground && <span className={styles.ground} aria-hidden="true" />}
      {scene && (
        // eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own
        <img
          className={styles.scene}
          data-free={line === null ? "" : undefined}
          src={`/series-scenes/${scene}.svg`}
          alt=""
        />
      )}
      <button type="button" className={styles.copy} onClick={onDetails} aria-haspopup="dialog">
        <span className={`${styles.eye} ${pv.ar}`} data-left={nearEnd ? "" : undefined}>
          {eye}
        </span>
        <b className={pv.ar}>{title}</b>
        {meta.length > 0 && (
          <span className={styles.meta}>
            {meta.map((one) => (
              <span key={one.text}>
                <bdi dir={one.ltr ? "ltr" : undefined}>{one.text}</bdi>
              </span>
            ))}
          </span>
        )}
      </button>
      {headStart && (
        <span className={styles.headStart}>
          <PvIcon name="tick" size={15} width={3.4} />
          <b dir="auto">{headStart}</b>
        </span>
      )}
      <ol className={styles.stairs}>
        {tasks.map((task, index) => {
          const body = (
            <>
              <b className={pv.ar}>{task.name}</b>
              <em>
                {task.done ? (
                  <>
                    <PvIcon name="tick" size={14} width={3.4} />
                    <bdi>{s.taskDone}</bdi>
                  </>
                ) : task.minutes !== null ? (
                  <bdi>{phoneVisualStrings(locale).minutes(task.minutes)}</bdi>
                ) : null}
              </em>
            </>
          );
          return (
            <li
              key={task.key}
              data-s={task.done ? "done" : index === at ? "on" : undefined}
              style={{ "--i": index } as CSSProperties}
            >
              <i aria-hidden="true" />
              {task.href ? <PvLink href={task.href}>{body}</PvLink> : <span>{body}</span>}
            </li>
          );
        })}
      </ol>
      <div className={styles.base}>
        {button.href ? (
          <PvLink
            href={button.href}
            warm
            className={`${pv.btn} ${styles.go}`}
            data-wide=""
            data-quiet={quiet ? "" : undefined}
          >
            {inside}
          </PvLink>
        ) : (
          <button
            type="button"
            className={`${pv.btn} ${styles.go}`}
            data-wide=""
            data-quiet={quiet ? "" : undefined}
            onClick={button.onClick}
          >
            {inside}
          </button>
        )}
      </div>
      <span
        className={styles.flame}
        data-flame=""
        style={
          { "--step": Math.min(Math.max(0, at < 0 ? count - 1 : at), count - 1) } as CSSProperties
        }
        aria-hidden="true"
      >
        <Flame face={at < 0 ? "happy" : "idle"} />
      </span>
    </section>
  );
}
