"use client";

import { Fragment, memo, type CSSProperties, type ReactNode } from "react";

import { Emblem } from "@/components/core-1000/desk/emblem";
import type { RoadStagePlan } from "@/components/core-1000/use-road";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { checkText } from "@/components/words-final/check-text";
import { CheckIcon } from "@/components/words-final/icons";
import type { CorePart, CoreStage } from "@/lib/core-1000/model";
import { deskStrings } from "@/lib/core-1000/desk-strings";

import { PvIcon } from "../icons";
import { HEAD_HEIGHT, type PhoneNode, type PhonePart, type PhoneStage } from "./road-layout";
import {
  useDeskStrings,
  useFinalStrings,
  usePhoneRoadStrings,
  useSetNumber,
  useStageNumber,
} from "@/components/core-1000/use-road-strings";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import styles from "./road.module.css";

export type StageLook = "done" | "skip" | "now" | "premium" | "later";

const SKIP = "M6 6l6 6-6 6M13 6l6 6-6 6";
function SkipIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={SKIP} />
    </svg>
  );
}

/** The spine's colour beside a stage: what the learner did of it. */
const spineOf = (look: StageLook | null) =>
  look === "done" ? "var(--pv-rd)" : look === "skip" ? "var(--pv-gk)" : "var(--pv-gt)";

/** A part's drawing on its own round ground, so the page behind it keeps one colour. */
export function PartEmblem({ stage, part }: { stage: number; part: number }) {
  return (
    <svg viewBox="32 -10 336 336" aria-hidden="true">
      <Emblem stage={stage} part={part} transform="" />
    </svg>
  );
}

/** A stage that is not the learner's: one row with its four drawings. A tap opens it. */
export const FoldedStage = memo(function FoldedStage({
  stage,
  look,
  onOpen,
}: {
  stage: CoreStage;
  look: StageLook;
  before: StageLook | null;
  onOpen: () => void;
}) {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const s = usePhoneRoadStrings();
  const number = useStageNumber();
  const { last } = useWordsRoad();
  const note =
    look === "skip"
      ? s.skipped
      : look === "done"
        ? s.done
        : look === "premium"
          ? `${s.later(stage.words.length)} · ${s.herePremium}`
          : s.later(stage.words.length);
  return (
    <button
      type="button"
      className={styles.fold}
      data-stage={stage.n}
      data-look={look}
      data-end={stage.n === 1 ? "first" : stage.n === last ? "last" : undefined}
      aria-expanded={false}
      style={{ "--c": spineOf(look) } as CSSProperties}
      onClick={onOpen}
    >
      <span className={styles.badge}>
        {look === "done" ? <PvIcon name="tick" size={20} width={3.4} /> : number(stage.n)}
      </span>
      <span className={styles.foldText}>
        <b dir="auto">{ar ? stage.titleAr : stage.title}</b>
        <small dir="auto">{note}</small>
      </span>
      <span className={styles.foldArt}>
        {stage.parts.map((part) => (
          <PartEmblem key={part.n} stage={stage.n} part={part.n} />
        ))}
      </span>
      <span className={styles.chevron}>
        <PvIcon name="down" size={18} width={2.2} />
      </span>
    </button>
  );
});

/** Beside a place, on the side with more room. */
const beside = (node: PhoneNode, width: number, off: number): CSSProperties =>
  node.x > width / 2
    ? { right: width - node.x + off, textAlign: "right" }
    : { left: node.x + off, textAlign: "left" };

function Place({
  node,
  width,
  selected,
  onPick,
}: {
  node: PhoneNode;
  width: number;
  selected: boolean;
  onPick: (key: string) => void;
}) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const { partSkipped } = useDeskStrings();
  const s = usePhoneRoadStrings();
  const d = deskStrings(locale);
  const number = useSetNumber();
  const { item, state } = node;
  const shared = {
    type: "button" as const,
    className: styles.place,
    "data-kind": item.kind,
    "data-s": state,
    "data-key": node.key,
    "data-now": state === "now" ? "" : undefined,
    "aria-pressed": selected,
    onClick: () => onPick(node.key),
  };
  const spot = { left: node.x, top: node.y };
  if (item.kind === "set") {
    const { set } = item.place;
    return (
      <button
        {...shared}
        style={spot}
        aria-label={
          number.name
            ? `${number.name(set)}: ${set.words.map((word) => word.word).join(", ")}`
            : d.setLabel(set.n, set.words.map((word) => word.word).join(", "))
        }
      >
        {state === "now" ? null : state === "done" ? (
          <PvIcon name="tick" size={30} width={3.4} />
        ) : state === "skip" ? (
          <SkipIcon />
        ) : state === "lock" ? (
          <PvIcon name="lock" size={24} width={2} />
        ) : (
          number.of(set)
        )}
      </button>
    );
  }
  if (item.kind === "stop")
    return (
      <>
        <button {...shared} style={spot} aria-label={d.stopLabel(item.stop.title)}>
          <span>{state === "now" ? "" : "Aa"}</span>
        </button>
        {state !== "now" && (
          <span className={styles.label} style={{ top: node.y - 19, ...beside(node, width, 46) }}>
            <bdi dir="ltr">{item.stop.title}</bdi>
            <small dir="auto">{s.rule}</small>
          </span>
        )}
      </>
    );
  if (item.kind === "check") {
    const { check } = item;
    const text = checkText(f, check, partSkipped);
    return (
      <>
        <button
          {...shared}
          style={spot}
          data-check={check.check.kind}
          aria-label={`${text.title}: ${text.note}`}
        >
          {state !== "now" && <CheckIcon kind={check.check.kind} done={state === "done"} />}
        </button>
        {state !== "now" && (
          <span
            className={styles.label}
            style={{
              top: node.y - 19,
              ...beside(node, width, check.check.kind === "exam" ? 52 : 46),
            }}
          >
            <bdi>{text.title}</bdi>
            <small dir="auto">{text.note}</small>
          </span>
        )}
      </>
    );
  }
  const { group, title } = item.topic;
  return (
    <>
      <button {...shared} style={spot} aria-label={d.topicLabel(title)}>
        <TopicPicture
          topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
        />
      </button>
      <span className={styles.label} style={{ top: node.y - 19, ...beside(node, width, 46) }}>
        <bdi>{title}</bdi>
        <small dir="auto">{state === "done" ? s.topicDone : s.topicExtra}</small>
      </span>
    </>
  );
}

function Sign({
  one,
  nodes,
  onList,
}: {
  one: PhonePart;
  nodes: readonly PhoneNode[];
  onList: (part: CorePart) => void;
}) {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const s = usePhoneRoadStrings();
  const { part } = one.plan;
  const sets = nodes.filter((node) => node.part === one.plan && node.item.kind === "set");
  const done = sets.filter((node) => node.state === "done").length;
  const skipped = sets.every((node) => node.state === "skip" || node.state === "done");
  const here = nodes.some((node) => node.part === one.plan && node.state === "now");
  const all = done === sets.length;
  const words = part.sets.reduce((sum, set) => sum + set.words.length, 0);
  const note = all
    ? s.partDone
    : skipped
      ? s.partSkipped
      : here || done > 0
        ? s.partAt(Math.min(sets.length, done + 1), sets.length)
        : s.partLater(sets.length, words);
  const align = one.side > 0 ? "left" : "right";
  return (
    <>
      <button
        type="button"
        className={styles.emblem}
        data-s={all || (done > 0 && !skipped) ? "done" : skipped ? "skip" : undefined}
        style={{ left: one.x, top: one.y }}
        aria-label={part.title}
        onClick={() => onList(part)}
      >
        <PartEmblem stage={part.stage} part={part.n} />
      </button>
      <div
        className={styles.sign}
        style={{
          top: one.y - (part.title.length > 21 ? 48 : 36),
          [align]: 20,
          textAlign: align,
        }}
      >
        <h3 dir="ltr">{part.title}</h3>
        <p>
          {ar && (
            <>
              <bdi>{part.titleAr}</bdi>
              <br />
            </>
          )}
          <bdi>{note}</bdi>
        </p>
      </div>
    </>
  );
}

/** One open stage: its head, its four drawings, and the road through their places. */
export const OpenStage = memo(function OpenStage({
  plan,
  view,
  before,
  width,
  selected,
  onPick,
  onList,
  here,
  holds,
  note,
  action,
  onFold,
  flame,
}: {
  plan: RoadStagePlan;
  view: PhoneStage;
  before: StageLook | null;
  width: number;
  selected: string | null;
  onPick: (key: string) => void;
  onList: (part: CorePart) => void;
  /** The words beside the learner's place, when it is on this stage. */
  here: string | null;
  /** Under them: what the place holds (permission wordsFinal). */
  holds: string | null;
  note: string;
  action: { label: string; run: () => void } | null;
  /** Null: the learner's own stage stays open. */
  onFold: (() => void) | null;
  flame: ReactNode;
}) {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const s = usePhoneRoadStrings();
  const { stage } = plan;
  const number = useStageNumber();
  const now = here ? view.nodes.find((node) => node.state === "now") : null;
  const spine = `M38 44V${HEAD_HEIGHT - 32}`;
  return (
    <section
      className={styles.stage}
      data-stage={stage.n}
      style={{ height: view.height }}
      aria-label={`${s.where(stage.n)}: ${ar ? stage.titleAr : stage.title}`}
    >
      <svg
        className={styles.roads}
        viewBox={`0 0 ${width} ${view.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={spine} />
        {view.roads.map((road) => (
          <path key={road.key} d={road.d} />
        ))}
        <path d={spine} data-lit={view.roads[0]?.lit ?? "none"} />
        {view.roads.map((road) => (
          <path key={road.key} d={road.d} data-lit={road.lit ?? "none"} data-road={road.key} />
        ))}
      </svg>
      <div
        className={styles.head}
        data-first={stage.n === 1 ? "" : undefined}
        style={{ "--c": spineOf(before) } as CSSProperties}
      >
        <span className={styles.badge}>{number(stage.n)}</span>
        <div
          className={styles.headText}
          data-room={action && onFold ? "two" : action ? "one" : onFold ? "fold" : undefined}
        >
          <b dir="auto">{ar ? stage.titleAr : stage.title}</b>
          <small dir="auto">{note}</small>
        </div>
        {action && (
          <button
            type="button"
            className={styles.act}
            data-two={onFold ? "" : undefined}
            onClick={action.run}
          >
            <span dir="auto">{action.label}</span>
          </button>
        )}
        {onFold && (
          <button
            type="button"
            className={styles.act}
            data-up=""
            aria-label={s.fold}
            aria-expanded
            onClick={onFold}
          >
            <PvIcon name="up" size={20} width={2.2} />
          </button>
        )}
      </div>
      {view.parts.map((one) => (
        <Sign key={one.plan.part.n} one={one} nodes={view.nodes} onList={onList} />
      ))}
      {view.nodes.map((node) => (
        <Fragment key={node.key}>
          <Place node={node} width={width} selected={selected === node.key} onPick={onPick} />
        </Fragment>
      ))}
      {now && (
        <span
          className={styles.here}
          data-side={now.x > width / 2 ? "left" : "right"}
          data-holds={holds ? "" : undefined}
          style={{
            ...(now.x > width / 2 ? { right: width - now.x + 58 } : { left: now.x + 58 }),
            // Two lines need more room than some phones have on that side: the lower one may break.
            ...(holds
              ? { top: now.y, maxWidth: Math.max(now.x, width - now.x) - 64 }
              : { top: now.y - 19 }),
          }}
        >
          <bdi>{here}</bdi>
          {holds && (
            <small>
              <bdi>{holds}</bdi>
            </small>
          )}
        </span>
      )}
      {flame}
    </section>
  );
});
