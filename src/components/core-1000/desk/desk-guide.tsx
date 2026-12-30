"use client";

import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

import { say } from "@/components/core-1000/core-sheet";
import type { PartStop } from "@/components/core-1000/road-part";
import type { Road } from "@/components/core-1000/use-road";
import { useCoreMeanings } from "@/components/core-1000/use-core-meanings";
import { PartArt } from "@/components/core-1000/part-art";
import { stopHref } from "@/components/home-maps/path-items";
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
import { type DeskStrings } from "@/lib/core-1000/desk-strings";
import {
  coverageAfterStage,
  coverageOf,
  isSetFree,
  knownInStage,
  partOn,
  setHref,
  type CoreSet,
  type CoreStage,
} from "@/lib/core-1000/model";
import { stationCounts } from "@/lib/core-1000/one-road";
import { reviewStrings } from "@/lib/word-bank/review-strings";
import { daysUntil } from "@/lib/word-bank/shelves";
import { stopKey } from "@/lib/word-stops/local";
import { checkHref } from "@/lib/words-final/places";
import { checkMinutes, type PartCheck } from "@/lib/words-final/road";

import type { StageLook } from "./desk-map";
import type { DeskNode } from "./desk-road";
import { Flame } from "./flame";
import { BackIcon, PlayIcon, SoundIcon, TickIcon } from "./icons";
import { useSetClips } from "./use-clips";
import { useDeskStrings, useFinalStrings, useSetNumber, useStageNumber } from "../use-road-strings";
import { useWordsRoad } from "../use-words-road";
import styles from "./desk.module.css";

export const RECALL_HREF = `/learn/word-lists/recall?n=${DESK_REVIEW_SIZE}`;
const UPGRADE_HREF = "/upgrade";

const MINUTES: Record<DeskStep<PartStop>["kind"], number> = {
  review: 1,
  words: 4,
  rule: 2,
  check: 3,
  more: 4,
  rest: 0,
};

/** A set is played, reviewed when it is done, or leads to Premium. */
export function openSet(set: CoreSet, state: "done" | "open" | "locked"): string {
  if (state === "locked") return UPGRADE_HREF;
  return state === "done" ? `${setHref(set)}&review=1` : setHref(set);
}

export interface DeskGuideProps {
  road: Road;
  day: DeskDay | null | undefined;
  plan: DeskPlan<PartStop>;
  /** The chosen place, or null for the day's plan. */
  picked: DeskNode | null;
  onBack: () => void;
  /** The stage in view while the learner looks around. */
  seen: number | null;
  lookOf: (stage: number) => StageLook;
  /** The stages listed under it. */
  stages: readonly CoreStage[];
  onStage: (stage: number) => void;
  /** Absent where there is no test (the German road). */
  onTest?: () => void;
  /** By stop (stopKey): its first example, the part to look at in [brackets]. */
  examples: Readonly<Record<string, string>>;
  /** The set can be opened by this learner. */
  isLocked: (set: CoreSet) => boolean;
}

/** The panel beside the road: what today holds, or the place chosen on the road, and the stages. */
export function DeskGuide(props: DeskGuideProps) {
  const { locale } = useLocale();
  const s = useDeskStrings();
  const { road, day, picked } = props;
  const fresh =
    road.studied.size === 0 &&
    road.progress.local.passed === 0 &&
    road.progress.completed.size === 0;
  return (
    <aside className={styles.guide} aria-label={s.guideLabel} dir={locale === "ar" ? "rtl" : "ltr"}>
      {picked ? (
        <Picked key={picked.key} {...props} node={picked} s={s} />
      ) : day === undefined ? (
        <div className={styles.wait} role="status" aria-label={s.loading}>
          <i style={{ width: "46%", height: 24 }} />
          <i style={{ height: 40 }} />
          <i style={{ height: 40 }} />
          <i style={{ height: 40, width: "80%" }} />
        </div>
      ) : fresh && road.mine ? (
        <First mine={road.mine} onTest={props.onTest} s={s} />
      ) : (
        <Today {...props} s={s} />
      )}
      <Stages {...props} s={s} />
    </aside>
  );
}

function First({ mine, onTest, s }: { mine: CoreSet; onTest?: () => void; s: DeskStrings }) {
  return (
    <div className={styles.first}>
      <div className={styles.face}>
        <Flame face="happy" />
      </div>
      <h2>{s.newTitle}</h2>
      <p>{s.newNote}</p>
      <div className={styles.space} />
      <Link href={setHref(mine)} prefetch={false} className={styles.btn}>
        {s.newGo}
      </Link>
      {onTest && (
        <button type="button" className={styles.btn} data-quiet="" onClick={onTest}>
          {s.newTest}
        </button>
      )}
    </div>
  );
}

function Today({ road, day, plan, examples, isLocked, s }: DeskGuideProps & { s: DeskStrings }) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const ar = locale === "ar";
  // A step looked at before its turn; the turn's own step otherwise.
  const [view, setView] = useState<number | null>(null);
  const { steps, at } = plan;
  const over = at >= steps.length;
  const shown = view ?? at;
  const step = steps[shown] ?? null;
  const minutes = (one: DeskStep<PartStop>) =>
    one.check ? checkMinutes(one.check) : MINUTES[one.kind];
  const left = steps.reduce((sum, one) => sum + (one.done ? 0 : minutes(one)), 0);

  const title = (one: DeskStep<PartStop>): ReactNode => {
    switch (one.kind) {
      case "review":
        return one.done
          ? s.stepReviewDone
          : s.stepReview(Math.min(DESK_REVIEW_SIZE, day?.review?.words.length ?? 0));
      case "words": {
        const part = partOn(road.wordsRoad, one.set!);
        const fresh = one.set!.words.filter((word) => !road.progress.known.has(word.id)).length;
        return (
          <>
            {s.stepWords(one.done || fresh === 0 ? one.set!.words.length : fresh)}:{" "}
            <bdi>{ar && part.title.length >= 17 ? part.titleAr : part.title}</bdi>
          </>
        );
      }
      case "rule":
        return (
          <>
            {s.stepRule}:{" "}
            <bdi>{one.stop!.title.length < 19 ? one.stop!.title : s.stepRuleShort}</bdi>
          </>
        );
      case "check":
        return checkText(f, one.check!, s.partSkipped).title;
      case "more": {
        const fresh = one.set!.words.filter((word) => !road.progress.known.has(word.id)).length;
        return fresh < one.set!.words.length ? s.stepWords(fresh) : s.stepMore;
      }
      case "rest":
        return s.stepRest;
    }
  };
  const time: Record<DeskStep<PartStop>["kind"], string> = {
    review: s.oneMinute,
    words: s.minutes(4),
    rule: s.twoMinutes,
    check: s.minutes(MINUTES.check),
    more: s.minutes(4),
    rest: s.premium,
  };

  return (
    <>
      <div className={styles.gHead}>
        <h2>{over ? s.allDone : s.plan}</h2>
        {!over && left > 0 && <span>{s.about(left)}</span>}
      </div>
      {steps.length > 0 && (
        <ol className={styles.plan}>
          {steps.map((one, index) => (
            <li
              key={one.kind}
              data-done={one.done ? "" : undefined}
              data-turn={index === at ? "" : undefined}
              data-on={index === shown ? "" : undefined}
            >
              <button
                type="button"
                aria-current={index === at ? "step" : undefined}
                aria-pressed={index === shown}
                onClick={() => setView(index === at ? null : index)}
              >
                <i>{one.done ? <TickIcon /> : index + 1}</i>
                <span>{title(one)}</span>
                <em>{one.check ? s.minutes(minutes(one)) : time[one.kind]}</em>
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className={styles.body}>
        {step ? (
          <StepBody
            step={step}
            road={road}
            day={day}
            examples={examples}
            isLocked={isLocked}
            s={s}
          />
        ) : (
          <Over day={day} s={s} />
        )}
      </div>
    </>
  );
}

/** What one step of the plan holds, and its button. */
function StepBody({
  step,
  road,
  day,
  examples,
  isLocked,
  s,
}: Pick<DeskGuideProps, "road" | "day" | "examples" | "isLocked"> & {
  step: DeskStep<PartStop>;
  s: DeskStrings;
}) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const stage = road.mine ? road.wordsRoad.stages[road.mine.stage - 1]! : null;
  if (step.kind === "review") {
    const words = day?.review?.words ?? [];
    if (words.length === 0) return <p className={styles.text}>{s.doneNote}</p>;
    return (
      <>
        <ReviewRows day={day!} s={s} />
        <div className={styles.space} />
        <Go href={RECALL_HREF} quiet={step.done}>
          {step.done ? s.stepReview(words.length) : s.goReview}
        </Go>
      </>
    );
  }
  if (step.kind === "words" || step.kind === "more") {
    const set = step.set!;
    const known = set.words.filter((word) => road.progress.known.has(word.id)).length;
    const freeSet =
      !isLocked(set) && road.free?.stage === set.stage && !isSetFree(road.wordsRoad, set);
    return (
      <>
        <WordRows set={set} s={s} />
        <div className={styles.space} />
        <Go href={openSet(set, step.done ? "done" : "open")} quiet={step.done}>
          {step.done
            ? s.setReview
            : freeSet
              ? s.goFree
              : known > 0
                ? s.goOn
                : step.kind === "more"
                  ? s.goMore
                  : s.goWords}
        </Go>
      </>
    );
  }
  if (step.kind === "rule") {
    const stop = step.stop!;
    const example = examples[stopKey(stop.topicId, stop.n)];
    return (
      <>
        <p className={styles.text}>
          <b dir="ltr">{stop.title}</b>
          <br />
          {s.ruleNote}
        </p>
        {example && <Example text={example} />}
        <div className={styles.space} />
        <Go href={stopHref(stop.topicId, stop.n)} quiet={step.done}>
          {s.goRule}
        </Go>
      </>
    );
  }
  if (step.kind === "check")
    return (
      <>
        <p className={styles.text}>{checkText(f, step.check!, s.partSkipped).line}</p>
        <div className={styles.space} />
        <CheckGo check={step.check!} s={s} />
      </>
    );
  return (
    <>
      {stage && (
        <p className={styles.text} lang={locale ?? "en"}>
          <b>{road.free?.done ? s.restTitle : s.restTitleNew(stage.n)}</b>
          <br />
          {s.restNote(stage.words.length - knownInStage(stage, road.progress.known), stage.n)}
        </p>
      )}
      <div className={styles.space} />
      <Go href={UPGRADE_HREF}>{s.goPremium}</Go>
    </>
  );
}

/** Every word of the road is learned: what is left is the review and the topics. */
function Over({ day, s }: Pick<DeskGuideProps, "day"> & { s: DeskStrings }) {
  const words = day?.review?.words.length ?? 0;
  return (
    <>
      <p className={styles.text}>{s.allDoneNote}</p>
      {words > 0 && (
        <>
          <div className={styles.space} />
          <Go href={RECALL_HREF} quiet>
            {s.stepReview(words)}
          </Go>
        </>
      )}
    </>
  );
}

/** A place chosen on the road. */
function Picked({
  node,
  onBack,
  examples,
  road,
  s,
}: DeskGuideProps & { node: DeskNode; s: DeskStrings }) {
  const { locale } = useLocale();
  const f = useFinalStrings();
  const ar = locale === "ar";
  const number = useSetNumber();
  const { item, part } = node;
  const stageN = part.part.stage;
  let body: ReactNode;

  if (item.kind === "set") {
    const { place } = item;
    const { set } = place;
    const done = place.state === "done";
    const locked = place.locked && !done;
    const note = locked
      ? s.setLocked
      : done
        ? s.setDone
        : place.state === "skip"
          ? s.setSkipped
          : place.state === "now"
            ? s.setNow
            : s.setLater;
    body = (
      <>
        <div className={styles.top} dir="ltr">
          <span className={styles.pic}>
            <PartArt stage={stageN} part={part.part.n} />
          </span>
          <div>
            <b>{part.part.title}</b>
            <small dir={ar ? "rtl" : "ltr"} style={{ textAlign: "left" }}>
              {number.name
                ? [...(ar ? [part.part.titleAr] : []), number.name(set), s.stage(stageN)].join(
                    " · ",
                  )
                : s.setSub(ar ? part.part.titleAr : s.stage(stageN), set.n, stageN)}
            </small>
          </div>
        </div>
        <WordRows set={set} s={s} />
        <p className={styles.text} style={{ marginTop: 8 }}>
          {note}
        </p>
        <div className={styles.body}>
          <div className={styles.space} />
          <Go
            href={openSet(set, locked ? "locked" : done ? "done" : "open")}
            quiet={!locked && place.state !== "now"}
          >
            {locked
              ? s.goPremium
              : done
                ? s.setReview
                : place.state === "now" && place.fresh.length === set.words.length
                  ? s.goWords
                  : place.state === "now"
                    ? s.goOn
                    : s.setStudy}
          </Go>
        </div>
      </>
    );
  } else if (item.kind === "stop") {
    const { stop, before } = item;
    const example = examples[stopKey(stop.topicId, stop.n)];
    const locked = before.locked && stop.state !== "done";
    const note =
      stop.state === "done"
        ? s.stopDone
        : locked
          ? s.setLocked
          : before.state === "skip"
            ? `${s.partSkipped}.`
            : stop.state === "skipped"
              ? s.stopSkipped
              : stop.state === "ready"
                ? s.stopReady
                : s.stopAfter(stop.after);
    body = (
      <>
        <div className={styles.top} dir="ltr">
          <div>
            <b>{stop.title}</b>
            <small dir={ar ? "rtl" : "ltr"} style={{ textAlign: "left" }}>
              {s.stopSub(stageN)}
            </small>
          </div>
        </div>
        {example && <Example text={example} />}
        <p className={styles.text} style={{ marginTop: 12 }}>
          {note} {s.stopNote}
        </p>
        <div className={styles.body}>
          <div className={styles.space} />
          <Go href={locked ? UPGRADE_HREF : stopHref(stop.topicId, stop.n)} quiet={!locked}>
            {locked ? s.goPremium : s.goRule}
          </Go>
        </div>
      </>
    );
  } else if (item.kind === "check") {
    const text = checkText(f, item.check, s.partSkipped);
    body = (
      <>
        <div className={styles.top} dir="ltr">
          <span className={styles.badge} data-s={item.check.state}>
            <CheckIcon kind={item.check.check.kind} done={item.check.state === "done"} />
          </span>
          <div>
            <b>{text.title}</b>
            <small dir={ar ? "rtl" : "ltr"} style={{ textAlign: "left" }}>
              {text.note}
            </small>
          </div>
        </div>
        {text.line !== text.note && (
          <p className={styles.text} style={{ marginTop: 12 }}>
            {text.line}
          </p>
        )}
        <div className={styles.body}>
          <div className={styles.space} />
          <CheckGo check={item.check} s={s} />
        </div>
      </>
    );
  } else {
    const { group, title } = item.topic;
    const counts = stationCounts(group.wordIds, road.completed, road.wordsRoad);
    const locked = !group.isFree && !road.premium;
    const all = counts.known >= counts.total;
    const rows: [number, string, string][] = [
      [counts.known, "var(--ok)", s.topicKnown(counts.known)],
      [counts.later, "var(--iris)", s.topicLater(counts.later)],
      [counts.own, "var(--bar)", s.topicOwn(counts.own)],
    ];
    const parts = rows.filter(([n]) => n > 0);
    body = (
      <>
        <div className={styles.top} dir="ltr">
          <span className={styles.pic}>
            <TopicPicture
              topic={{ title: group.title, level: group.level, coverUrl: group.coverUrl ?? null }}
            />
          </span>
          <div>
            <b>{group.title}</b>
            <small dir={ar ? "rtl" : "ltr"} style={{ textAlign: "left" }}>
              {s.topicSub(title, stageN)}
            </small>
          </div>
        </div>
        <div className={styles.meter} aria-hidden="true">
          {parts.map(([n, colour]) => (
            <i key={colour} style={{ flex: n, background: colour }} />
          ))}
        </div>
        <div className={styles.legend}>
          {parts.map(([, colour, text]) => (
            <span key={colour} style={{ "--c": colour } as CSSProperties}>
              {text}
            </span>
          ))}
        </div>
        <p className={styles.text} style={{ marginTop: 8 }}>
          {all ? s.topicAll : s.topicNote}
        </p>
        <div className={styles.body}>
          <div className={styles.space} />
          <Go
            href={locked ? UPGRADE_HREF : `/learn/word-lists/${group.id}?station=1`}
            quiet={!locked}
          >
            {locked ? s.goPremium : all ? s.topicReview : s.topicStart}
          </Go>
        </div>
      </>
    );
  }
  return (
    <>
      <button type="button" className={styles.back} dir="ltr" onClick={onBack}>
        <BackIcon />
        <span dir={ar ? "rtl" : "ltr"}>{s.back}</span>
      </button>
      {body}
    </>
  );
}

/** Into a stop or an exam that is open, or once more into one that is done. */
function CheckGo({ check, s }: { check: PartCheck; s: DeskStrings }) {
  const t = useFinalStrings();
  if (check.trial) return <Go href={checkHref(check.check, true)}>{t.trialGo}</Go>;
  if (check.state === "lock") return <Go href={UPGRADE_HREF}>{s.goPremium}</Go>;
  if (check.state !== "ready" && check.state !== "done") return null;
  const again = check.check.kind === "stop" ? t.stopAgain : t.examAgain;
  return (
    <Go href={checkHref(check.check)} quiet={check.state === "done"}>
      {check.state === "done" ? again : t.start}
    </Go>
  );
}

function Go({
  href,
  quiet = false,
  children,
}: {
  href: string;
  quiet?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={styles.btn}
      data-quiet={quiet ? "" : undefined}
      dir="ltr"
    >
      {!quiet && <PlayIcon />}
      <span dir="auto">{children}</span>
    </Link>
  );
}

/** A sentence with the part to look at marked: "She [is] here." */
function Example({ text }: { text: string }) {
  return (
    <p className={styles.example}>
      {text
        .replace(/[{}]/g, "")
        .split(/\[([^\]]+)\]/)
        .map((piece, index) =>
          index % 2 ? <u key={index}>{piece}</u> : <Fragment key={index}>{piece}</Fragment>,
        )}
    </p>
  );
}

/** Out of sight while the word has no recording, its place kept so the list does not move. */
function Listen({
  word,
  url,
  s,
}: {
  word: string;
  url: string | null | undefined;
  s: DeskStrings;
}) {
  return (
    <button
      type="button"
      aria-label={s.listen(word)}
      style={url ? undefined : { visibility: "hidden" }}
      onClick={() => say(url)}
    >
      <SoundIcon />
    </button>
  );
}

function WordRows({ set, s }: { set: CoreSet; s: DeskStrings }) {
  const { ready, meaningOf, dir } = useCoreMeanings();
  const clip = useSetClips(set);
  return (
    <ul className={styles.list} dir="ltr">
      {set.words.map((word) => (
        <li key={word.id}>
          <Listen word={word.word} url={clip(word.word)} s={s} />
          <b>{word.word}</b>
          {ready && <span dir={dir}>{meaningOf(word)}</span>}
        </li>
      ))}
    </ul>
  );
}

function ReviewRows({ day, s }: { day: DeskDay; s: DeskStrings }) {
  const { locale } = useLocale();
  const r = reviewStrings(locale);
  const words = day.review?.words ?? [];
  return (
    <ul className={styles.list} dir="ltr">
      {words.map((word) => {
        const days = daysUntil(day.todayISO, word.lastOn);
        return (
          <li key={word.word}>
            <Listen word={word.word} url={word.audioUrl} s={s} />
            <b>{word.word}</b>
            <span dir={locale === "ar" ? "rtl" : "ltr"}>
              {word.missed ? r.missedLast(days) : r.last(days)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** A step's share of the tallest one, from the first (0) to the last (1). */
const stepHeight = (at: number) => (10 + at * 33.3) / 43.3;

/** The stages as a staircase: where the learner is, and what each one gives. */
function Stages({ road, seen, stages, lookOf, onStage, s }: DeskGuideProps & { s: DeskStrings }) {
  const { locale } = useLocale();
  const mine = Math.min(useWordsRoad().last, road.mineN);
  const n = seen ?? (stages.some((one) => one.n === mine) ? mine : stages[0]!.n);
  const number = useStageNumber();
  const { stages: all, german } = road.wordsRoad;
  const stage = all[n - 1]!;
  const known = road.progress.known;
  return (
    <div className={styles.ten}>
      <ol dir="ltr">
        {stages.map((one, at) => {
          const look = lookOf(one.n);
          return (
            <li
              key={one.n}
              data-s={look === "done" || look === "skip" || look === "now" ? look : undefined}
              data-seen={one.n === n && n !== mine ? "" : undefined}
            >
              <button
                type="button"
                aria-label={s.tenTitle(one.n, locale === "ar" ? one.titleAr : one.title)}
                onClick={() => onStage(one.n)}
              >
                <i
                  style={{
                    height: `calc((100% - 17px) * ${stepHeight(stages.length > 10 ? at / (stages.length - 1) : (one.n - 1) / 9)})`,
                  }}
                />
                {number(one.n)}
              </button>
            </li>
          );
        })}
      </ol>
      <p>
        <b>{s.tenTitle(n, locale === "ar" ? stage.titleAr : stage.title)}</b>
      </p>
      <p>
        {german
          ? n === mine
            ? s.stageMine
            : s.words(stage.words.length)
          : n === mine && known.size > 0
            ? s.tenNow(Math.round(coverageOf(known)))
            : s.tenAfter(Math.round(coverageAfterStage(n, road.wordsRoad)))}
      </p>
    </div>
  );
}
