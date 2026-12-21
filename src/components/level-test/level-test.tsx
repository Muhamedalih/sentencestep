"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { readAsked, rememberAsked } from "@/lib/core-1000/asked";
import { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import { coreWordId } from "@/lib/core-1000/model";
import { placed, type Tier } from "@/lib/level-test/engine";
import { fiveLevel } from "@/lib/level-test/levels";
import {
  REST,
  answerQuestion,
  isOver,
  nextQuestion,
  placeInTest,
  questionsIn,
  reportOf,
  startRun,
  type Answer,
  type Question,
  type TestReport as Report,
  type TestRun,
} from "@/lib/level-test/run";
import { LEVEL_TEXTS, PART_NAMES, TEST } from "@/lib/level-test/texts";

import { TopBar } from "./bits";
import { ChoiceQuestion } from "./choice-question";
import { MatchQuestion } from "./match-question";
import { Pal } from "./pal";
import { SayQuestion } from "./say-question";
import { Stairs, type StepKind } from "./stairs";
import { TestReport } from "./test-report";
import { useKeys } from "./use-keys";
import { useTestSounds } from "./use-test-sounds";
import { useVoice } from "./use-voice";
import { WriteQuestion } from "./write-question";
import styles from "./level-test.module.css";

/** The clips' addresses are waited for this long at most: the device's voice reads what is missing. */
const CLIPS_WAIT_MS = 4000;

/**
 * The level test (permission levelTest): the invitation, 11 questions chosen one by one from the answers
 * (src/lib/level-test/run.ts), and the report. `onResult` gets the result as soon as the last answer is
 * given, so closing the report loses nothing; `onRoad` leaves for the words road.
 */
export default function LevelTest({
  tier,
  placedBefore,
  speaking,
  onLater,
  onResult,
  onMove,
  onRoad,
}: {
  /** The level the learner said: where the questions begin. */
  tier: Tier;
  /** They already have a place on the road, which «later» keeps. */
  placedBefore: boolean;
  /** The microphone check can be used. */
  speaking: boolean;
  onLater: () => void;
  onResult: (report: Report) => void;
  onMove: (tier: Tier) => Promise<boolean>;
  onRoad: () => void;
}) {
  const [run, setRun] = useState<TestRun | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [starting, setStarting] = useState(false);
  const { ready, say, quiet } = useVoice();
  const sounds = useTestSounds();
  const turn = useRef(0);

  function ask(next: TestRun) {
    turn.current += 1;
    setRun(next);
    setQuestion(
      nextQuestion(next, {
        avoid: [...readAsked()].map((id) => id.replace(/^core-/, "")),
      }),
    );
  }

  useEffect(() => {
    if (!starting) return;
    const begin = () => {
      setStarting(false);
      ask(startRun(tier, speaking));
    };
    if (ready) {
      begin();
      return;
    }
    const timer = window.setTimeout(begin, CLIPS_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, [starting, ready, tier, speaking]);

  function answer(given: Answer) {
    if (!run || !question) return;
    const next = answerQuestion(run, question, given);
    next.log.slice(run.log.length).forEach((one) => rememberAsked(coreWordId(one.word)));
    if (!isOver(next)) {
      ask(next);
      return;
    }
    quiet();
    const result = reportOf(next);
    setRun(next);
    setQuestion(null);
    setReport(result);
    onResult(result);
    void logWordAttemptsAction(
      next.log.map((one) => ({
        wordId: coreWordId(one.word),
        kind: one.kind === "meaning" ? ("placement" as const) : one.kind,
        ok: one.ok,
        ms: null,
        source: "placement" as const,
      })),
    ).catch(() => undefined);
  }

  function leave() {
    quiet();
    setRun(null);
    setQuestion(null);
    setStarting(false);
  }

  return (
    <div
      className={`${styles.root} ${styles.layer}`}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={TEST.label}
    >
      <LockBodyScroll />
      {report ? (
        <TestReport report={report} tier={tier} onMove={onMove} onRoad={onRoad} />
      ) : run && question ? (
        question.kind === "between" ? (
          <Between run={run} more={question.more} onGo={() => answer({ kind: "go" })} />
        ) : (
          <>
            <TopBar
              close="x"
              closeLabel={TEST.close}
              onClose={leave}
              segments={run.parts.map(([, size], i) => ({
                size,
                done: i < run.part ? 1 : i > run.part ? 0 : run.inPart / size,
              }))}
            />
            <div key={turn.current} className={`${styles.screen} ${styles.question}`}>
              <div className={styles.part}>
                <span>{PART_NAMES[question.kind]}</span>
                <span>{TEST.of(placeInTest(run).n, placeInTest(run).of)}</span>
              </div>
              {question.kind === "match" ? (
                <MatchQuestion
                  question={question}
                  say={say}
                  sounds={sounds}
                  onAnswer={(outcomes) => answer({ kind: "match", outcomes })}
                />
              ) : question.kind === "write" ? (
                <WriteQuestion question={question} say={say} sounds={sounds} onAnswer={answer} />
              ) : question.kind === "say" ? (
                <SayQuestion
                  question={question}
                  sounds={sounds}
                  onAnswer={(known, words) => answer({ kind: "say", known, words })}
                />
              ) : (
                <ChoiceQuestion
                  question={question}
                  say={say}
                  sounds={sounds}
                  onAnswer={(outcome) => answer({ kind: "choice", outcome })}
                />
              )}
            </div>
          </>
        )
      ) : (
        <Invite
          tier={tier}
          placedBefore={placedBefore}
          speaking={speaking}
          starting={starting}
          onStart={() => setStarting(true)}
          onLater={onLater}
        />
      )}
    </div>
  );
}

function Invite({
  tier,
  placedBefore,
  speaking,
  starting,
  onStart,
  onLater,
}: {
  tier: Tier;
  placedBefore: boolean;
  speaking: boolean;
  starting: boolean;
  onStart: () => void;
  onLater: () => void;
}) {
  const short = tier === 1;
  const { stage } = fiveLevel(tier);
  const kinds = useMemo(() => {
    const near: Partial<Record<number, StepKind>> = {};
    for (let n = 1; n <= 10; n += 1) if (Math.abs(n - stage) <= 2) near[n] = "may";
    return near;
  }, [stage]);
  useKeys(({ code }) => {
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    onStart();
    return true;
  });
  return (
    <div className={`${styles.screen} ${styles.invite}`}>
      <Pal face="hi" text={short ? TEST.inviteShort : TEST.invite} />
      <div className={styles.big}>
        <Stairs at={1} kinds={kinds} face="idle" waiting />
      </div>
      <div className={styles.text}>
        <h3>{short || speaking ? LEVEL_TEXTS[tier].test : TEST.sizeNoMic}</h3>
        <p>
          {short ? TEST.aboutShort : TEST.about(speaking)} {TEST.how}
        </p>
      </div>
      <div className={styles.end}>
        <button type="button" className={styles.go} disabled={starting} onClick={onStart}>
          {TEST.start}
        </button>
        <button type="button" className={styles.quiet} onClick={onLater}>
          {placedBefore ? TEST.laterKeep : short ? TEST.laterShort : TEST.later}
        </button>
      </div>
    </div>
  );
}

/** Halfway: the stages still possible, on the staircase. Goes on by itself; a tap or Enter is faster. */
function Between({ run, more, onGo }: { run: TestRun; more: boolean; onGo: () => void }) {
  const { lo, hi } = placed(run.belief);
  const from = Math.min(10, lo + 1);
  const to = Math.min(10, hi + 1);
  const kinds = useMemo(() => {
    const still: Partial<Record<number, StepKind>> = {};
    for (let n = from; n <= to; n += 1) still[n] = "may";
    return still;
  }, [from, to]);
  const go = useRef(onGo);
  go.current = onGo;
  useEffect(() => {
    const timer = window.setTimeout(() => go.current(), 1900 + from * 200);
    return () => window.clearTimeout(timer);
  }, [from]);
  useKeys(({ code }) => {
    if (code !== "Enter" && code !== "NumpadEnter" && code !== "Space") return false;
    onGo();
    return true;
  });
  const left = questionsIn(REST) - (run.speaking ? 0 : 1);
  return (
    <div className={`${styles.screen} ${styles.between}`} onClick={onGo}>
      <div className={styles.big}>
        <Stairs at={1} mark="over" kinds={kinds} climb={{ from: 1, to: from, lit: 1 }} />
      </div>
      <div>
        <h2>{more ? TEST.betweenMore : TEST.between}</h2>
        <p>{more ? TEST.betweenMoreNote(left) : TEST.betweenNote(to - from + 1)}</p>
      </div>
    </div>
  );
}
