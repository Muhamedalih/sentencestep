"use client";

import {
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
} from "react";
import Link from "next/link";

import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { checkText } from "@/components/words-final/check-text";
import { CheckIcon } from "@/components/words-final/icons";
import { DESK_WIDTH, deskBend, deskLanding } from "@/lib/core-1000/desk-layout";

import type { DeskNode, DeskRoad, DeskStage } from "./desk-road";
import { deskNode } from "./desk-road";
import { Emblem } from "./emblem";
import { Flame } from "./flame";
import { useDeskStrings, useFinalStrings, useSetNumber } from "../use-road-strings";
import { useWordsRoad } from "../use-words-road";
import styles from "./desk.module.css";

/** A drawing of 400 x 300 on the road: how large, and where its badge's middle comes. */
const ART = 0.64;
const ART_X = 108;
const ART_Y = 272;
const SIGN_X = 496;
const SIGN_X_FLIP = 28;
/** The drawing steps aside where a review stop's name stands between it and the road. */
const ART_ASIDE = 56;

/** The place the learner stood at when this tab last drew the road, so the flame walks on from it. */
const LAST_KEY = "ss.wordsDesk.at";

export interface DeskMapHandle {
  toMine: (smooth?: boolean) => void;
  toStage: (stage: number) => void;
}

export type StageLook = "skip" | "done" | "now" | "premium" | "later";

/** One stage of the road. Drawn again only when something on it changes. */
const StageView = memo(function StageView({
  stage,
  look,
  canJump,
  canCheck,
  sel,
  fresh,
  onPick,
  onCheck,
  onJump,
}: {
  stage: DeskStage;
  look: StageLook;
  /** The jump button stands at this stage. */
  canJump: boolean;
  /** A stage counted by a test can be checked quickly (not with permission wordsJumps). */
  canCheck: boolean;
  /** The chosen place, when it is on this stage. */
  sel: string | null;
  /** The stretch of road just walked. */
  fresh: string | null;
  onPick: (key: string) => void;
  onCheck: (stage: number) => void;
  onJump: (stage: number) => void;
}) {
  const { locale } = useLocale();
  const s = useDeskStrings();
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const { german } = useWordsRoad();
  const { n } = stage.plan.stage;
  const looks: Record<StageLook, string> = {
    skip: s.stageSkipped,
    done: s.stageDone,
    now: s.stageMine,
    premium: s.stagePremium,
    later: german ? s.words(stage.plan.stage.words.length) : s.stageLater,
  };
  return (
    <section
      className={styles.stage}
      style={{
        top: stage.top,
        height: stage.box.height,
        containIntrinsicSize: `820px ${stage.box.height}px`,
      }}
      aria-label={s.stage(n)}
      data-desk-stage={n}
    >
      <svg viewBox={`0 0 ${DESK_WIDTH} ${stage.box.height}`} aria-hidden="true">
        {stage.box.parts.map((box, index) => (
          <Emblem
            key={index}
            stage={n}
            part={index + 1}
            transform={`translate(${(box.flip ? SIGN_X_FLIP : SIGN_X + (stage.plan.parts[index]?.check ? ART_ASIDE : 0)) + ART_X - 200 * ART} ${box.y + ART_Y - 158 * ART}) scale(${ART})`}
          />
        ))}
        {stage.roads.map((road) => (
          <path key={road.key} d={road.d} className={styles.track} />
        ))}
        {stage.roads.map((road) => (
          <path
            key={road.key}
            d={road.d}
            className={styles.lit}
            data-s={road.lit ?? undefined}
            {...(road.key === fresh ? { "data-fresh": "", pathLength: 1 } : {})}
          />
        ))}
      </svg>
      <div className={styles.gate}>
        <b dir={dir}>{s.stage(n)}</b>
        <span dir={dir}>
          {ar ? stage.plan.stage.titleAr : stage.plan.stage.title} · {looks[look]}
        </span>
        {look === "skip" && canCheck ? (
          <button type="button" dir={dir} onClick={() => onCheck(n)}>
            {s.check}
          </button>
        ) : canJump ? (
          <button type="button" dir={dir} onClick={() => onJump(n)}>
            {s.jump}
          </button>
        ) : null}
      </div>
      {stage.plan.parts.map(({ part, places }, index) => {
        const box = stage.box.parts[index]!;
        const now = places.find((place) => place.state === "now");
        const line = places.every((place) => place.state === "done")
          ? s.partDone
          : places.every((place) => place.state === "done" || place.state === "skip")
            ? s.partSkipped
            : now || places.some((place) => place.state === "done")
              ? s.partAt(
                  (now ?? places.find((place) => place.fresh.length > 0) ?? places.at(-1)!).set.n,
                  places.length,
                )
              : s.partLater(
                  places.length,
                  places.reduce((sum, place) => sum + place.set.words.length, 0),
                );
        return (
          <div
            key={part.n}
            className={styles.sign}
            style={{ left: box.flip ? SIGN_X_FLIP : SIGN_X, top: box.y + 38 }}
          >
            <h3 dir="ltr">{part.title}</h3>
            <p dir={dir} style={{ textAlign: "left" }}>
              {ar ? `${part.titleAr} · ` : ""}
              {line}
            </p>
            <div className={styles.segs} aria-hidden="true">
              {places.map((place) => (
                <i key={place.set.n} data-s={place.state} />
              ))}
            </div>
          </div>
        );
      })}
      {stage.nodes.map((node) => (
        <Place key={node.key} node={node} pressed={sel === node.key} onPick={onPick} />
      ))}
    </section>
  );
});

/** A set, a grammar stop, a topic, a review stop or an exam on the road. */
function Place({
  node,
  pressed,
  onPick,
}: {
  node: DeskNode;
  pressed: boolean;
  onPick: (key: string) => void;
}) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const s = useDeskStrings();
  const number = useSetNumber();
  const ar = locale === "ar";
  const { item, state, spot } = node;
  const at = { left: spot.x, top: spot.y };
  const common = {
    type: "button" as const,
    className: styles.node,
    style: at,
    "data-kind": item.kind,
    "data-s": state,
    "data-nd": node.key,
    "aria-pressed": pressed,
    onClick: () => onPick(node.key),
  };

  if (item.kind === "set") {
    const words = item.place.set.words.map((word) => word.word);
    return (
      <button
        {...common}
        title={words.join(" · ")}
        aria-label={
          number.name
            ? `${number.name(item.place.set)}: ${words.join(", ")}`
            : s.setLabel(item.place.set.n, words.join(", "))
        }
      >
        {state === "done" ? (
          <MapIcon name="check" size={30} />
        ) : state === "skip" ? (
          <MapIcon name="skip" size={28} />
        ) : state === "lock" ? (
          <MapIcon name="lock" size={25} />
        ) : state === "now" ? null : (
          number.of(item.place.set)
        )}
      </button>
    );
  }
  if (item.kind === "stop") {
    return (
      <>
        <button {...common} aria-label={s.stopLabel(item.stop.title)}>
          <span>{state === "now" ? "" : "Aa"}</span>
        </button>
        {state !== "now" && (
          <span
            className={styles.name}
            // A little away from the bend of the road.
            style={{ left: spot.x - deskBend(spot) * 12, top: spot.y + 38 }}
            dir="ltr"
            aria-hidden="true"
          >
            {item.stop.title}
          </span>
        )}
      </>
    );
  }
  if (item.kind === "check") {
    const { check } = item;
    const text = checkText(f, check, s.partSkipped);
    // The cup is wider than a stop.
    const off = check.check.kind === "stop" ? 0 : spot.side === "left" ? -9 : spot.side ? 9 : 0;
    return (
      <>
        <button
          {...common}
          data-check={check.check.kind}
          aria-label={`${text.title}: ${text.note}`}
        >
          {state !== "now" && <CheckIcon kind={check.check.kind} done={state === "done"} />}
        </button>
        {state !== "now" && (
          <span
            className={styles.name}
            data-side={spot.side ?? undefined}
            style={{
              left: spot.x + off,
              top: spot.side ? spot.y - 19 : spot.y + 44 + Math.abs(off),
            }}
            dir={ar ? "rtl" : "ltr"}
            aria-hidden="true"
          >
            {text.title}
            <small>{text.note}</small>
          </span>
        )}
      </>
    );
  }
  const { group, title } = item.topic;
  return (
    <>
      <button {...common} data-s={undefined} aria-label={s.topicLabel(title)}>
        <span className={styles.pic}>
          <TopicPicture
            topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
          />
        </span>
      </button>
      <span
        className={styles.name}
        data-side={spot.side ?? undefined}
        style={{ left: spot.x, top: spot.side ? spot.y - 19 : spot.y + 42 }}
        dir={ar ? "rtl" : "ltr"}
        aria-hidden="true"
      >
        {title}
        <small>
          {state === "done" ? s.topicDone : state === "skip" ? s.topicSkipped : s.topicExtra}
        </small>
      </span>
    </>
  );
}

export interface DeskBubble {
  label: string;
  small?: string;
  /** Where the bubble leads; without one it shows the plan beside the road. */
  href?: string;
}

/**
 * The road itself: ten stages in one window of its own that opens on the learner's place. The rest of the
 * page never scrolls with it.
 */
export function DeskMap({
  ref,
  road,
  ready,
  lookOf,
  jumpAt,
  canCheck = true,
  ended = true,
  bubble,
  happy,
  sel,
  onPick,
  onHere,
  onCheck,
  onJump,
  onSeen,
}: {
  ref: Ref<DeskMapHandle>;
  road: DeskRoad;
  /** The day is known, so the learner's place is final. */
  ready: boolean;
  lookOf: (stage: number) => StageLook;
  /** The stage with the jump button, if any. */
  jumpAt: number | null;
  canCheck?: boolean;
  /** With no place of the learner's on it, the road is behind them (and not another level's). */
  ended?: boolean;
  bubble: DeskBubble | null;
  happy: boolean;
  sel: string | null;
  onPick: (key: string) => void;
  onHere: () => void;
  onCheck: (stage: number) => void;
  onJump: (stage: number) => void;
  /** The stage in view, null while it is the learner's own. */
  onSeen: (stage: number | null) => void;
}) {
  const { locale } = useLocale();
  const s = useDeskStrings();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const view = useRef<HTMLDivElement>(null);
  const flame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [scale, setScale] = useState(1);
  const [away, setAway] = useState<"up" | "down" | null>(null);
  const [fresh, setFresh] = useState<string | null>(null);
  const [walking, setWalking] = useState(false);
  const { now } = road;

  // The drawing is 820 wide; the window gives it more or less than that.
  useLayoutEffect(() => {
    const element = view.current;
    if (!element) return;
    const fit = () => setScale(Math.min(1.25, Math.max(0.5, element.clientWidth / DESK_WIDTH)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toMine = useCallback(
    (smooth = false) => {
      const element = view.current;
      if (!element) return;
      const last = road.stages.at(-1)!;
      // Another level is looked at: it opens at its beginning.
      if (!now && !ended) return element.scrollTo({ top: 0 });
      const node = now ?? last.nodes.at(-1)!;
      const stage = road.stages.find((one) => one.plan.stage.n === node.part.part.stage)!;
      const part = stage.box.parts[node.part.part.n - 1]!;
      const top = deskLanding(node.y, stage.top + part.y, node.part.part.n === 1);
      // In a lower window the place itself matters more than its part's sign.
      const least = node.y + 70 - element.clientHeight / scale;
      element.scrollTo({
        top: Math.max(top, least) * scale,
        behavior: smooth && !reduced() ? "smooth" : "auto",
      });
    },
    [road, now, scale, ended],
  );

  // It opens on the learner's place, and stays there while the window is fitted, until they look around.
  useLayoutEffect(() => {
    if (!touched.current) toMine();
  }, [toMine]);

  useImperativeHandle(
    ref,
    () => ({
      toMine: (smooth = true) => {
        touched.current = false;
        toMine(smooth);
      },
      toStage: (n) => {
        touched.current = true;
        view.current?.scrollTo({
          top: (road.stages.find((one) => one.plan.stage.n === n)?.top ?? 0) * scale,
        });
      },
    }),
    [toMine, road, scale],
  );

  // The place moved since this tab last drew the road (a round was finished): the road fills and the
  // flame hops from the old place to the new one.
  const nowKey = now?.key ?? null;
  useEffect(() => {
    if (!ready || !nowKey) return;
    const from = deskNode(road, readLast());
    writeLast(nowKey);
    const to = deskNode(road, nowKey);
    if (!from || !to || from.key === to.key || to.y < from.y - 200 || to.y - from.y > 900) return;
    if (reduced() || !flame.current) return;
    setFresh(from.key);
    setWalking(true);
    const steps = Array.from({ length: 15 }, (_, index) => {
      const t = index / 14;
      const x = from.spot.x + (to.spot.x - from.spot.x) * t;
      const y = from.y + (to.y - from.y) * t - Math.sin(Math.PI * t) * 62;
      return { transform: `translate(${x}px, ${y}px)` };
    });
    const hop = flame.current.animate(steps, {
      duration: 640,
      delay: 260,
      fill: "backwards",
      easing: "cubic-bezier(.45,.05,.4,1)",
    });
    const end = () => setWalking(false);
    hop.finished.then(end, end);
    // Only when the place itself changes: the same place drawn again does not walk.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, nowKey]);

  const look = () => {
    const element = view.current;
    if (!element) return;
    const top = element.scrollTop / scale;
    const height = element.clientHeight / scale;
    if (now) setAway(now.y < top + 40 ? "up" : now.y > top + height - 20 ? "down" : null);
    const middle = top + height * 0.4;
    const stage =
      road.stages.find((one) => middle < one.top + one.box.height) ?? road.stages.at(-1)!;
    const n = stage.plan.stage.n;
    onSeen(now && n === now.part.part.stage ? null : n);
  };
  const touch = () => {
    touched.current = true;
  };

  return (
    <div className={styles.map}>
      <div
        ref={view}
        className={styles.view}
        tabIndex={0}
        role="region"
        aria-label={s.roadLabel}
        onScroll={look}
        onWheel={touch}
        onPointerDown={touch}
        onKeyDown={touch}
      >
        <div className={styles.frame} style={{ height: road.height * scale }}>
          <div
            className={styles.world}
            style={{ height: road.height, transform: `scale(${scale})` }}
          >
            {road.stages.map((stage) => {
              const n = stage.plan.stage.n;
              const mine = (key: string | null) => (key?.startsWith(`${n}-`) ? key : null);
              return (
                <StageView
                  key={n}
                  stage={stage}
                  look={lookOf(n)}
                  canJump={n === jumpAt}
                  canCheck={canCheck}
                  sel={mine(sel)}
                  fresh={mine(fresh)}
                  onPick={onPick}
                  onCheck={onCheck}
                  onJump={onJump}
                />
              );
            })}
            {now && bubble && !walking && (
              <Bubble
                bubble={bubble}
                style={{ left: now.spot.x, top: now.y - 120 }}
                dir={dir}
                onHere={onHere}
              />
            )}
            {now && (
              <div
                ref={flame}
                className={styles.flame}
                style={{ transform: `translate(${now.spot.x}px, ${now.y}px)` }}
              >
                <Flame face={happy ? "happy" : "idle"} />
              </div>
            )}
          </div>
        </div>
      </div>
      {away && (
        <button
          type="button"
          className={styles.jump}
          dir={dir}
          onClick={() => {
            touched.current = false;
            toMine(true);
          }}
        >
          {away === "up" ? "↑" : "↓"} {s.back}
        </button>
      )}
    </div>
  );
}

function Bubble({
  bubble,
  style,
  dir,
  onHere,
}: {
  bubble: DeskBubble;
  style: { left: number; top: number };
  dir: "rtl" | "ltr";
  onHere: () => void;
}) {
  const inside = (
    <>
      {bubble.label}
      {bubble.small && <small>{bubble.small}</small>}
    </>
  );
  return bubble.href ? (
    <Link href={bubble.href} prefetch={false} className={styles.bubble} style={style} dir={dir}>
      {inside}
    </Link>
  ) : (
    <button type="button" className={styles.bubble} style={style} dir={dir} onClick={onHere}>
      {inside}
    </button>
  );
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function readLast(): string | null {
  try {
    return window.sessionStorage.getItem(LAST_KEY);
  } catch {
    return null;
  }
}

function writeLast(key: string) {
  try {
    window.sessionStorage.setItem(LAST_KEY, key);
  } catch {
    // No storage: the flame simply stands at the new place.
  }
}
