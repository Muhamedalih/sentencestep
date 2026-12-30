"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { buzz, tone } from "@/components/level-test/sounds";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import type { SparkFace, SparkShape } from "@/components/spark/geometry";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { StagePartArt } from "@/components/words/word-cover-scenes-stages";
import { readAsked } from "@/lib/core-1000/asked";
import { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import { CORE_FREE_STAGES } from "@/lib/core-1000/model";
import { boxOfStage } from "@/lib/core-1000/one-road";
import { roadLevelCode } from "@/lib/levels";
import { loadJumpAction, type LoadedJump } from "@/lib/road-jump/load-action";
import { stageInLevel, stagesBefore, type JumpTarget } from "@/lib/road-jump/place";
import { kindsOf, type JumpKind } from "@/lib/road-jump/plan";
import { QUIZ } from "@/lib/road-jump/quiz-strings";
import { attemptsOf, jumpScore, jumpState, solutionOf, type Mark } from "@/lib/road-jump/run";

import { Climb, SparkAlone, type ClimbHandle } from "./climb";
import { JumpRun, type Answered } from "./jump-run";
import { burst, note } from "./motion";
import styles from "./jump.module.css";

const Level = ({ box }: { box: number }) => <bdi dir="ltr">{roadLevelCode(box)}</bdi>;

/** The microphone may be asked for: the learner is signed in, it is open to them, and the browser has it. */
function useMicrophone(): boolean {
  const { rollouts } = useFeatures();
  const signedIn = useAuthUserId() !== null;
  const [has, setHas] = useState(false);
  useEffect(
    () => setHas(Boolean(navigator.mediaDevices?.getUserMedia) && "MediaRecorder" in window),
    [],
  );
  return has && signedIn && rollouts.videoShadowing && rollouts.videoMic;
}

/** The first page: where it goes, what it asks, how many hearts. */
function First({
  target,
  premium,
  speech,
  waiting,
  failed,
  lessonFirst,
  onBegin,
  onLesson,
  onClose,
}: {
  target: JumpTarget;
  premium: boolean;
  speech: boolean;
  waiting: boolean;
  failed: boolean;
  lessonFirst: boolean;
  onBegin: () => void;
  onLesson: () => void;
  onClose: () => void;
}) {
  const wordsRoad = useWordsRoad();
  const { from, to, size, opens } = target;
  const kinds = kindsOf(size, speech);
  const count = (...some: JumpKind[]) => kinds.filter((kind) => some.includes(kind)).length;
  const box = boxOfStage(from, wordsRoad);
  const end = to >= wordsRoad.last;
  const paid = !premium && !end && to + 1 > CORE_FREE_STAGES;
  return (
    <div className={styles.end}>
      <div className={styles.leap} aria-hidden="true">
        <span className={styles.disc}>
          <StagePartArt stage={from} part={1} order={wordsRoad.order} />
        </span>
        <span className={styles.disc}>
          <StagePartArt stage={end ? to : to + 1} part={end ? 4 : 1} order={wordsRoad.order} />
        </span>
        <svg className={styles.arc} viewBox="0 0 300 178" preserveAspectRatio="none">
          <path
            d="M236 78Q150 -34 64 78"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 11"
          />
        </svg>
        <SparkAlone face="idle" className={styles.hop} />
      </div>
      <h2>
        {lessonFirst ? (
          QUIZ.lessonFirst
        ) : opens ? (
          <>
            اقفز إلى <Level box={opens} />
          </>
        ) : end ? (
          QUIZ.toEnd
        ) : (
          QUIZ.toStage(stageInLevel(to + 1, wordsRoad))
        )}
      </h2>
      {lessonFirst ? (
        <p>{QUIZ.lessonFirstNote}</p>
      ) : (
        <p>
          {to === from
            ? QUIZ.ofStage(stageInLevel(from, wordsRoad))
            : from === stagesBefore(box, wordsRoad) + 1
              ? QUIZ.ofLevel(roadLevelCode(box))
              : QUIZ.ofRest(roadLevelCode(box))}{" "}
          {QUIZ.how}
          {paid && (
            <>
              <br />
              <small>{to + 1 <= 4 ? QUIZ.free : QUIZ.freeLevel}</small>
            </>
          )}
        </p>
      )}
      {!lessonFirst && (
        <>
          <div className={styles.facts}>
            <span>
              <b>{size}</b>
              {QUIZ.questions}
            </span>
            <span>
              <b>3</b>
              {QUIZ.hearts}
            </span>
            <span>
              <b>{size > 15 ? 6 : 4}</b>
              {QUIZ.minutes}
            </span>
          </div>
          <div className={styles.kinds}>
            <span data-me="">
              <b>{count("gap", "write")}</b>
              {QUIZ.byHand}
            </span>
            <span>
              <b>{count("meaning", "translate")}</b>
              {QUIZ.kinds.choice}
            </span>
            <span>
              <b>{count("listen")}</b>
              {QUIZ.kinds.listen}
            </span>
            <span>
              <b>{count("grammar")}</b>
              {QUIZ.kinds.grammar}
            </span>
            <span>
              <b>{count("tiles")}</b>
              {QUIZ.kinds.tiles}
            </span>
            <span>
              <b>{count("match")}</b>
              {QUIZ.kinds.match}
            </span>
            {count("speak") > 0 && (
              <span>
                <b>{count("speak")}</b>
                {QUIZ.kinds.speak}
              </span>
            )}
          </div>
        </>
      )}
      <div className={styles.acts}>
        {failed && (
          <p className={styles.failed} role="alert">
            {QUIZ.failedLoad}
          </p>
        )}
        {lessonFirst ? (
          <button type="button" className={styles.btn} data-lesson="" onClick={onLesson}>
            {QUIZ.startLesson}
          </button>
        ) : (
          <button
            type="button"
            className={styles.btn}
            data-begin=""
            disabled={waiting}
            onClick={onBegin}
          >
            {waiting ? QUIZ.loading : failed ? QUIZ.again : QUIZ.begin}
          </button>
        )}
        <button type="button" className={styles.plain} data-close="" onClick={onClose}>
          {QUIZ.later}
        </button>
      </div>
    </div>
  );
}

/** How it ended: the stairs lit again up to where she got, and what to do now. */
function Result({
  target,
  answered,
  total,
  returns,
  canStudy,
  onGo,
  onLesson,
}: {
  target: JumpTarget;
  answered: readonly Answered[];
  total: number;
  /** What was missed comes back in the learner's own review. */
  returns: boolean;
  canStudy: boolean;
  onGo: () => void;
  onLesson: () => void;
}) {
  const marks = useMemo(() => answered.map((one) => one.mark), [answered]);
  const passed = jumpState(marks, total) === "passed";
  const { right, of } = jumpScore(marks);
  const missed = answered.filter((one) => one.mark === "wrong");
  const reached = marks.length;
  const wordsRoad = useWordsRoad();
  const climb = useRef<ClimbHandle>(null);
  const [lit, setLit] = useState(1);
  const [look, setLook] = useState<{ face: SparkFace; shape: SparkShape }>({
    face: passed ? "happy" : "idle",
    shape: passed ? "two" : "front",
  });

  useEffect(() => {
    climb.current?.climb(
      0,
      reached - 1,
      (reached - 1) * (passed ? 95 : 60),
      (at) => {
        setLit((was) => Math.max(was, at + 1));
        if (passed && marks[at] === "right") tone(note(at), 0.16, 0.035);
      },
      () => {
        if (!passed) return setLook({ face: "wink", shape: "front" });
        setLook({ face: "excited", shape: "big" });
        climb.current?.react("up");
        [523.25, 659.25, 783.99].forEach((freq, i) => tone(freq, 0.6, 0.05, "triangle", i * 0.05));
        buzz([30, 50, 22]);
        burst(climb.current?.her(), 18);
      },
    );
    // Once, as the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown: (Mark | undefined)[] = marks.map((mark, at) => (at < lit ? mark : undefined));
  return (
    <div className={styles.end} data-result={passed ? "passed" : "failed"}>
      <Climb
        ref={climb}
        steps={total}
        height={150}
        scale={0.4}
        marks={shown}
        face={look.face}
        shape={look.shape}
      />
      <h2>
        {!passed ? (
          QUIZ.reached(reached, total)
        ) : target.opens ? (
          <>
            قفزت إلى <Level box={target.opens} />
          </>
        ) : target.to >= wordsRoad.last ? (
          QUIZ.passedEnd
        ) : (
          QUIZ.passedStage(stageInLevel(target.to + 1, wordsRoad))
        )}
      </h2>
      <p>
        {passed
          ? `${QUIZ.score(right, of)}${missed.length > 0 && returns ? ` ${QUIZ.missedReturn}` : ""}`
          : `${total > reached ? `${QUIZ.left(total - reached)} ` : ""}${canStudy ? QUIZ.failNote : QUIZ.failAgain}`}
      </p>
      {missed.length > 0 && (
        <div className={styles.miss}>
          {missed.map((one, i) => {
            const { en, note: meaning } = solutionOf(one.question, one.missed);
            return (
              <div key={i}>
                <b lang="en" dir="ltr">
                  {en}
                </b>
                <span>{meaning}</span>
              </div>
            );
          })}
        </div>
      )}
      <div className={styles.acts}>
        {passed ? (
          <button type="button" className={styles.btn} data-go="" onClick={onGo}>
            {target.opens ? (
              <span>
                ابدأ <Level box={target.opens} />
              </span>
            ) : (
              QUIZ.go
            )}
          </button>
        ) : (
          <>
            {canStudy && (
              <button type="button" className={styles.btn} data-lesson="" onClick={onLesson}>
                {QUIZ.startLesson}
              </button>
            )}
            <button
              type="button"
              className={canStudy ? styles.plain : styles.btn}
              data-go=""
              onClick={onGo}
            >
              {QUIZ.backToRoad}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * The jump over a stage, or over what is left of a level (permission wordsJumps), after
 * reports/words-jumps-mockup-2026-12-23: 15 or 20 questions of many kinds, three hearts, and «شرارة»
 * climbing a step with each. Arabic interface only.
 */
export function JumpDialog({
  target,
  premium,
  lessonFirst,
  canStudy,
  onPassed,
  onFailed,
  onLesson,
  onClose,
}: {
  target: JumpTarget;
  premium: boolean;
  /** The last try over this stage failed, and no lesson was finished since. */
  lessonFirst: boolean;
  /** The learner's own lesson is open to them. */
  canStudy: boolean;
  /** At once, when the last question is answered: leaving the result page loses nothing. */
  onPassed: () => void;
  onFailed: () => void;
  onLesson: () => void;
  /** `leap`: they passed, and go back to the road to land on their new place. */
  onClose: (leap: boolean) => void;
}) {
  const { rollouts } = useFeatures();
  const signedIn = useAuthUserId() !== null;
  const speech = useMicrophone();
  const [step, setStep] = useState<"first" | "loading" | "failed" | "run" | "result">("first");
  const [jump, setJump] = useState<LoadedJump | null>(null);
  const [answered, setAnswered] = useState<readonly Answered[]>([]);
  const page = useRef<HTMLDivElement>(null);

  // What it covers is settled when it opens: passing moves the learner's place under this page.
  const [over] = useState(target);

  const begin = async () => {
    setStep("loading");
    // Within the tap, so a phone lets the page sound.
    tone(note(0), 0.12, 0.03);
    const made = await loadJumpAction({
      from: over.from,
      to: over.to,
      speech,
      avoid: [...readAsked()],
    }).catch(() => null);
    if (!made || made.questions.length === 0) return setStep("failed");
    setJump(made);
    setStep("run");
  };

  const keep = useCallback(
    (all: readonly Answered[]) => {
      const attempts = signedIn ? attemptsOf(all) : [];
      if (attempts.length > 0) void logWordAttemptsAction(attempts).catch(() => undefined);
    },
    [signedIn],
  );

  const finish = (all: Answered[]) => {
    keep(all);
    setAnswered(all);
    setStep("result");
    const state = jumpState(
      all.map((one) => one.mark),
      jump!.questions.length,
    );
    if (state === "passed") onPassed();
    else onFailed();
  };
  const passed =
    step === "result" &&
    jumpState(
      answered.map((one) => one.mark),
      jump!.questions.length,
    ) === "passed";

  const close = useRef(() => undefined as void);
  close.current = () => {
    if (step !== "run") onClose(passed);
  };
  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && close.current();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => page.current?.focus({ preventScroll: true }), [step]);

  return (
    <div
      ref={page}
      className={styles.layer}
      role="dialog"
      aria-modal="true"
      aria-label={QUIZ.jump}
      dir="rtl"
      lang="ar"
      tabIndex={-1}
      data-step={step}
    >
      <LockBodyScroll />
      {step === "run" && jump ? (
        <JumpRun
          jump={jump}
          onEnd={finish}
          onQuit={(all) => {
            keep(all);
            onClose(false);
          }}
        />
      ) : (
        <div className={styles.quiz}>
          {step === "result" && jump ? (
            <Result
              target={over}
              answered={answered}
              total={jump.questions.length}
              returns={signedIn && (rollouts.wordsReview || rollouts.wordsFinal)}
              canStudy={canStudy}
              onGo={() => onClose(passed)}
              onLesson={onLesson}
            />
          ) : (
            <First
              target={over}
              premium={premium}
              speech={speech}
              waiting={step === "loading"}
              failed={step === "failed"}
              lessonFirst={lessonFirst}
              onBegin={() => void begin()}
              onLesson={onLesson}
              onClose={() => onClose(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}
