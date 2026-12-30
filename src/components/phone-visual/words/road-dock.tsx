"use client";

import { Fragment, type ReactNode, type Ref } from "react";

import { openSet, RECALL_HREF } from "@/components/core-1000/desk/desk-guide";
import { PlayIcon } from "@/components/core-1000/desk/icons";
import { useSetClips } from "@/components/core-1000/desk/use-clips";
import { say } from "@/components/core-1000/core-sheet";
import type { PartStop } from "@/components/core-1000/road-part";
import { useCoreMeanings } from "@/components/core-1000/use-core-meanings";
import type { Road } from "@/components/core-1000/use-road";
import { stopHref } from "@/components/home-maps/path-items";
import {
  useDeskStrings,
  useFinalStrings,
  useSetNumber,
} from "@/components/core-1000/use-road-strings";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { checkText } from "@/components/words-final/check-text";
import { CheckIcon } from "@/components/words-final/icons";
import {
  DESK_REVIEW_SIZE,
  type DeskDay,
  type DeskPlan,
  type DeskStep,
} from "@/lib/core-1000/desk-day";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import { isSetFree, setHref, type CoreSet } from "@/lib/core-1000/model";
import { stationCounts } from "@/lib/core-1000/one-road";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { stopKey } from "@/lib/word-stops/local";
import { checkHref } from "@/lib/words-final/places";
import { checkMinutes } from "@/lib/words-final/road";

import { PvIcon } from "../icons";
import { PvLink } from "../pv-link";
import { pv } from "../ui";
import type { PhoneNode } from "./road-layout";
import { PartEmblem } from "./road-stage";
import styles from "./road.module.css";

const UPGRADE_HREF = "/upgrade";
/** Steps that fit side by side on a phone. */
const STEPS_SHOWN = 3;

export interface RoadDockProps {
  road: Road;
  day: DeskDay | null | undefined;
  plan: DeskPlan<PartStop>;
  /** The first visit: one button and nothing else. */
  fresh: boolean;
  picked: Omit<PhoneNode, "x" | "y"> | null;
  /** The learner's own place is off the screen, this way. */
  away: "up" | "down" | null;
  examples: Readonly<Record<string, string>>;
  isLocked: (set: CoreSet) => boolean;
  onBack: () => void;
  onClose: () => void;
  ref: Ref<HTMLDivElement>;
}

/**
 * The guide of the phone's words road, in thumb's reach above the bottom bar: today's three short steps and
 * the button of the one whose turn it is, which after them is always the next words; the place touched on
 * the road; or, away from the learner's own place, one slim button back to it.
 */
export function RoadDock(props: RoadDockProps) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale);
  const { ref, picked, away, day, fresh, road } = props;
  return (
    <section
      ref={ref}
      className={styles.dock}
      data-small={away ? "" : undefined}
      aria-label={s.dock.label}
    >
      {picked ? (
        <Picked key={picked.key} {...props} node={picked} />
      ) : away ? (
        <button type="button" className={styles.back} onClick={props.onBack}>
          <span aria-hidden="true">{away === "up" ? "↑" : "↓"}</span>
          <span dir="auto">{s.road.back}</span>
        </button>
      ) : fresh && road.mine ? (
        <Go href={setHref(road.mine)} time={s.minutes(4)}>
          {s.dock.first}
        </Go>
      ) : !road.progress.isLoaded || day === undefined ? (
        <>
          <ol className={styles.mini} aria-hidden="true">
            <li />
            <li />
            <li />
          </ol>
          <span className={`${pv.btn} ${styles.wait}`} data-wide="" data-quiet="" role="status">
            <span dir="auto">{deskStrings(locale).loading}</span>
          </span>
        </>
      ) : (
        <Today {...props} />
      )}
    </section>
  );
}

function Go({
  href,
  quiet = false,
  time,
  children,
}: {
  href: string;
  quiet?: boolean;
  time?: string;
  children: ReactNode;
}) {
  return (
    <PvLink
      href={href}
      className={`${pv.btn} ${styles.go}`}
      data-wide=""
      data-quiet={quiet ? "" : undefined}
    >
      {!quiet && <PlayIcon />}
      <span dir="auto">{children}</span>
      {time && <em dir="auto">{time}</em>}
    </PvLink>
  );
}

function Today({ road, day, plan, isLocked }: RoadDockProps) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const { partSkipped } = useDeskStrings();
  const s = phoneVisualStrings(locale);
  const d = deskStrings(locale);
  const { steps, at } = plan;
  const step = steps[at] ?? null;
  const freshOf = (set: CoreSet) =>
    set.words.filter((word) => !road.progress.known.has(word.id)).length;
  const begun = (set: CoreSet) => freshOf(set) < set.words.length;

  if (!step)
    return (
      <>
        <p className={styles.over}>
          <bdi>{`${d.allDone}. ${d.allDoneNote}`}</bdi>
        </p>
        <Go href="/learn" quiet>
          {s.dock.home}
        </Go>
      </>
    );

  const name = (one: DeskStep<PartStop>) => {
    switch (one.kind) {
      case "review":
        return one.done
          ? s.dock.reviewed
          : s.dock.review(Math.min(DESK_REVIEW_SIZE, day?.review?.words.length ?? 0));
      case "words":
        return s.dock.words((!one.done && freshOf(one.set!)) || one.set!.words.length);
      case "rule":
        return s.dock.rule;
      case "check":
        return checkText(f, one.check!, partSkipped).title;
      case "more":
        return begun(one.set!) ? s.dock.words(freshOf(one.set!)) : s.dock.more;
      case "rest":
        return s.dock.rest;
    }
  };
  const button = () => {
    switch (step.kind) {
      case "review":
        return { href: RECALL_HREF, label: d.goReview, time: d.oneMinute };
      case "words": {
        const set = step.set!;
        const freeSet =
          !isLocked(set) && road.free?.stage === set.stage && !isSetFree(road.wordsRoad, set);
        return {
          href: openSet(set, "open"),
          label: freeSet ? d.goFree : begun(set) ? d.goOn : d.goWords,
          time: d.minutes(4),
        };
      }
      case "rule":
        return {
          href: stopHref(step.stop!.topicId, step.stop!.n),
          label: d.goRule,
          time: d.twoMinutes,
        };
      case "check":
        return {
          href: checkHref(step.check!.check),
          label: checkText(f, step.check!, partSkipped).title,
          time: d.minutes(checkMinutes(step.check!)),
        };
      case "more":
        return {
          href: openSet(step.set!, "open"),
          label: begun(step.set!) ? d.goOn : d.goMore,
          time: d.minutes(4),
        };
      case "rest":
        return { href: UPGRADE_HREF, label: d.goPremium, time: undefined };
    }
  };
  const go = button();
  // A fourth step (more words after the rule) takes the place of the first one, long done by then.
  const from = Math.max(0, Math.min(at, steps.length - STEPS_SHOWN));
  return (
    <>
      <ol className={styles.mini} aria-label={s.dock.plan}>
        {steps.slice(from, from + STEPS_SHOWN).map((one) => (
          <li
            key={one.kind}
            data-s={one.done ? "done" : one === step ? "on" : undefined}
            aria-current={one === step ? "step" : undefined}
          >
            {one.done && <PvIcon name="tick" size={14} width={3.4} />}
            <span dir="auto">{name(one)}</span>
          </li>
        ))}
      </ol>
      <Go href={go.href} time={go.time}>
        {go.label}
      </Go>
    </>
  );
}

function Head({
  picture,
  title,
  sub,
  onClose,
}: {
  picture: ReactNode;
  title: string;
  sub: string;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).dock;
  return (
    <div className={styles.pickedHead}>
      <span className={styles.pickedArt}>{picture}</span>
      <div>
        <b dir="ltr">{title}</b>
        <small>
          <bdi>{sub}</bdi>
        </small>
      </div>
      <button type="button" className={styles.close} aria-label={s.close} onClick={onClose}>
        <PvIcon name="close" size={20} width={2.2} />
      </button>
    </div>
  );
}

/** A place touched on the road. */
function Picked({
  node,
  road,
  examples,
  onClose,
}: RoadDockProps & { node: Omit<PhoneNode, "x" | "y"> }) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const { partSkipped } = useDeskStrings();
  const ar = locale === "ar";
  const s = phoneVisualStrings(locale);
  const d = deskStrings(locale);
  const number = useSetNumber();
  const { item, part } = node;

  if (item.kind === "set") {
    const { place } = item;
    const { set } = place;
    const done = place.state === "done";
    const locked = place.locked && !done;
    const mine = place.state === "now";
    return (
      <>
        <Head
          picture={<PartEmblem stage={part.part.stage} part={part.part.n} />}
          title={part.part.title}
          sub={`${ar ? `${part.part.titleAr} · ` : ""}${number.name?.(set) ?? s.road.partAt(set.n, part.places.length)}`}
          onClose={onClose}
        />
        <Words set={set} />
        <Go
          href={openSet(set, locked ? "locked" : done ? "done" : "open")}
          quiet={!locked && !mine}
        >
          {locked
            ? d.goPremium
            : mine
              ? place.fresh.length === set.words.length
                ? s.dock.start1
                : d.goOn
              : done
                ? s.dock.review1
                : place.state === "skip"
                  ? s.dock.study
                  : s.dock.before}
        </Go>
      </>
    );
  }
  if (item.kind === "stop") {
    const { stop, before } = item;
    const example = examples[stopKey(stop.topicId, stop.n)];
    const locked = before.locked && stop.state !== "done";
    return (
      <>
        <Head
          picture={<span className={styles.aa}>Aa</span>}
          title={stop.title}
          sub={`${s.dock.rule} · ${stop.state === "off" ? s.dock.ruleAfter(stop.after) : s.dock.ruleSize}`}
          onClose={onClose}
        />
        {example && <Example text={example} />}
        <Go href={locked ? UPGRADE_HREF : stopHref(stop.topicId, stop.n)} quiet={!locked}>
          {locked ? d.goPremium : s.dock.openRule}
        </Go>
      </>
    );
  }
  if (item.kind === "check") {
    const { check } = item;
    const text = checkText(f, check, partSkipped);
    const { state } = check;
    return (
      <>
        <Head
          picture={
            <span className={styles.check} data-s={state}>
              <CheckIcon kind={check.check.kind} done={state === "done"} />
            </span>
          }
          title={text.title}
          sub={text.note}
          onClose={onClose}
        />
        {text.line !== text.note && (
          <p className={styles.note}>
            <bdi>{text.line}</bdi>
          </p>
        )}
        {check.trial ? (
          <Go href={checkHref(check.check, true)}>{f.trialGo}</Go>
        ) : state === "lock" ? (
          <Go href={UPGRADE_HREF}>{d.goPremium}</Go>
        ) : state === "ready" ? (
          <Go href={checkHref(check.check)}>{f.start}</Go>
        ) : state === "done" ? (
          <Go href={checkHref(check.check)} quiet>
            {check.check.kind === "stop" ? f.stopAgain : f.examAgain}
          </Go>
        ) : null}
      </>
    );
  }
  const { group, title } = item.topic;
  const counts = stationCounts(group.wordIds, road.completed, road.wordsRoad);
  const locked = !group.isFree && !road.premium;
  const all = counts.known >= counts.total;
  return (
    <>
      <Head
        picture={
          <TopicPicture
            topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
          />
        }
        title={group.title}
        sub={ar ? `${title} · ${s.dock.topicSide}` : s.dock.topicSide}
        onClose={onClose}
      />
      <p className={styles.note}>
        <bdi>{all ? d.topicAll : s.dock.topicNote}</bdi>
      </p>
      <Go href={locked ? UPGRADE_HREF : `/learn/word-lists/${group.id}?station=1`} quiet={!locked}>
        {locked ? d.goPremium : all ? d.topicReview : d.topicStart}
      </Go>
    </>
  );
}

/** A sentence with the part to look at marked: "She [is] here." */
export function Example({ text }: { text: string }) {
  return (
    <p className={styles.example} dir="ltr">
      {text
        .replace(/[{}]/g, "")
        .split(/\[([^\]]+)\]/)
        .map((piece, index) =>
          index % 2 ? <u key={index}>{piece}</u> : <Fragment key={index}>{piece}</Fragment>,
        )}
    </p>
  );
}

function Words({ set }: { set: CoreSet }) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).box;
  const { ready, meaningOf, dir } = useCoreMeanings();
  const clip = useSetClips(set);
  return (
    <ul className={styles.words} dir="ltr">
      {set.words.map((word) => {
        const url = clip(word.word);
        return (
          <li key={word.id}>
            <button
              type="button"
              disabled={!url}
              aria-label={url ? s.listen(word.word) : undefined}
              onClick={() => say(url)}
            >
              {url && <PvIcon name="sound" size={17} width={1.9} />}
              <b>{word.word}</b>
            </button>
            {ready && <span dir={dir}>{meaningOf(word)}</span>}
          </li>
        );
      })}
    </ul>
  );
}
