"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { buzz, tone } from "@/components/level-test/sounds";
import { useKeys } from "@/components/level-test/use-keys";
import type { SparkFace, SparkShape } from "@/components/spark/geometry";
import { rememberAsked } from "@/lib/core-1000/asked";
import type { LoadedJump } from "@/lib/road-jump/load-action";
import { QUIZ } from "@/lib/road-jump/quiz-strings";
import { HEARTS, heartsLeft, inARow, jumpState, solutionOf, type Mark } from "@/lib/road-jump/run";
import type { JumpQuestion } from "@/lib/road-jump/types";

import { Climb, type ClimbHandle } from "./climb";
import { JumpIcon } from "./icons";
import { QuestionBody } from "./jump-questions";
import { burst, note } from "./motion";
import { useJumpVoice } from "./use-jump-voice";
import styles from "./jump.module.css";

export interface Answered {
  question: JumpQuestion;
  mark: Mark;
  /** The pair missed on a board. */
  missed?: string;
  ms: number;
}

/** How long a right answer stays before the next question, by what there is to read or hear. */
const STAY: Partial<Record<JumpQuestion["kind"], number>> = {
  grammar: 1700,
  tiles: 1700,
  gap: 1700,
  write: 1200,
};

const growth = (row: number): SparkShape => (row > 9 ? "big" : row > 4 ? "two" : "front");

function Hearts({ left, popped }: { left: number; popped: boolean }) {
  return (
    <div className={styles.hearts} role="img" aria-label={QUIZ.heartsLeft(left)} dir="ltr">
      {Array.from({ length: HEARTS }, (_, i) => (
        <span key={i} data-off={i >= left ? "" : undefined}>
          <JumpIcon name="heart" size={27} />
          {popped && i === left && (
            <>
              <i data-half="left">
                <JumpIcon name="heart" size={27} />
              </i>
              <i data-half="right">
                <JumpIcon name="heart" size={27} />
              </i>
            </>
          )}
        </span>
      ))}
    </div>
  );
}

/** The questions of a jump, one step of the stairs each. */
export function JumpRun({
  jump,
  onEnd,
  onQuit,
}: {
  jump: LoadedJump;
  onEnd: (answered: Answered[]) => void;
  onQuit: (answered: Answered[]) => void;
}) {
  const total = jump.questions.length;
  const [at, setAt] = useState(0);
  const [answered, setAnswered] = useState<readonly Answered[]>([]);
  // From this question on, the ones with a sound are asked without it.
  const [mutedFrom, setMutedFrom] = useState<number | null>(null);
  const [told, setTold] = useState<string | null>(null);
  const log = useRef<Answered[]>([]);
  const left = useRef(false);
  const climb = useRef<ClimbHandle>(null);
  const page = useRef<HTMLDivElement>(null);
  const shownAt = useRef(0);
  const timer = useRef(0);
  const voice = useJumpVoice(jump.clips);

  const muted = mutedFrom !== null && at >= mutedFrom;
  const question = (muted ? jump.silent[at] : undefined) ?? jump.questions[at]!;
  const now = answered[at] ?? null;
  const end = now?.mark ?? null;
  const marks = answered.map((one) => one.mark);
  const hearts = heartsLeft(marks);
  const row = inARow(marks);

  useEffect(() => {
    shownAt.current = performance.now();
  }, [at, muted]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const next = () => {
    window.clearTimeout(timer.current);
    // One answer moves on once, whatever comes first: the tap, the key or the clock.
    if (left.current || log.current.length !== at + 1) return;
    if (
      jumpState(
        log.current.map((one) => one.mark),
        total,
      ) !== "going"
    ) {
      left.current = true;
      voice.quiet();
      onEnd([...log.current]);
      return;
    }
    climb.current?.climb(at, at + 1, 260);
    setTold(null);
    setAt(at + 1);
  };
  const goOn = useRef(next);
  goOn.current = next;

  const settle = (mark: Mark, missed?: string) => {
    // A question is answered once.
    if (left.current || log.current.length !== at) return;
    log.current = [
      ...log.current,
      { question, mark, missed, ms: Math.round(performance.now() - shownAt.current) },
    ];
    setAnswered(log.current);
    if (question.kind === "match") for (const pair of question.pairs) rememberAsked(pair.id);
    else rememberAsked(question.id);

    const all = log.current.map((one) => one.mark);
    if (mark === "right") {
      const streak = inARow(all);
      climb.current?.react("up");
      tone(note(at), 0.3, 0.06);
      tone(note(at) * 1.5, 0.22, 0.025, "sine", 0.07);
      buzz(8);
      if (streak === 3 || streak === 5 || streak === 10) {
        setTold(QUIZ.inARow(streak));
        if (streak > 3) burst(climb.current?.her());
      }
      if (question.kind === "meaning" || question.kind === "translate" || question.kind === "gap")
        voice.say(question.word);
      else if (question.kind === "tiles") voice.say(question.en, true);
      else if (question.kind === "grammar") voice.say(solutionOf(question).en, true);
    } else if (mark === "wrong") {
      const hope = heartsLeft(all);
      climb.current?.react("no");
      tone(190, 0.25, 0.05);
      buzz([20, 40, 20]);
      setTold(hope === 0 ? QUIZ.heartsOver : QUIZ.heartsLeft(hope));
    }
    if (mark !== "wrong")
      timer.current = window.setTimeout(
        () => goOn.current(),
        mark === "skip" ? 250 : (STAY[question.kind] ?? 900),
      );
  };

  useKeys(({ code, repeat }) => {
    if (repeat || !end) return false;
    if (code !== "Enter" && code !== "NumpadEnter" && code !== "Space") return false;
    next();
    return true;
  });

  // A short screen after a mistake: only what matters stays, so the button is always in view.
  useLayoutEffect(() => {
    const box = page.current;
    if (!box) return;
    box.removeAttribute("data-tight");
    if (end === "wrong" && box.scrollHeight > box.clientHeight) box.setAttribute("data-tight", "");
  }, [end, at]);

  const face: SparkFace =
    end === "wrong"
      ? "miss"
      : end === "right"
        ? row > 2
          ? "proud"
          : "happy"
        : row > 9
          ? "happy"
          : "idle";
  const solution = end === "wrong" ? solutionOf(question, now?.missed) : null;
  const say =
    told ?? (at === total - 1 ? QUIZ.last : at === Math.floor(total / 2) ? QUIZ.half : null);

  return (
    <div
      ref={page}
      className={styles.quiz}
      data-kind={question.kind}
      onClick={() => {
        if (end === "right") next();
      }}
    >
      <div className={styles.qt}>
        <button
          type="button"
          className={styles.x}
          aria-label={QUIZ.close}
          onClick={(event) => {
            event.stopPropagation();
            left.current = true;
            window.clearTimeout(timer.current);
            voice.quiet();
            onQuit([...log.current]);
          }}
        >
          <JumpIcon name="close" size={22} />
        </button>
        <b
          key={say ?? "count"}
          className={styles.tell}
          data-t={say ? "" : undefined}
          aria-live="polite"
        >
          {say ?? QUIZ.of(at + 1, total)}
        </b>
        <Hearts left={hearts} popped={end === "wrong"} />
      </div>
      <Climb ref={climb} steps={total} marks={marks} face={face} shape={growth(row)} />
      <div key={`${at}-${question.id}`} className={styles.one}>
        <h2 className={styles.qh}>{QUIZ.heads[question.kind]}</h2>
        <QuestionBody
          question={question}
          end={end}
          voice={voice}
          onAnswer={(right, missed) => settle(right ? "right" : "wrong", missed)}
          onSkip={() => settle("skip")}
          onMute={
            jump.silent[at] && !muted
              ? () => {
                  voice.quiet();
                  setMutedFrom(at);
                }
              : undefined
          }
          after={
            solution && (
              <div className={styles.fb} role="alert">
                <b>{QUIZ.right}</b>
                <p>
                  <bdi dir="ltr" lang="en">
                    {solution.en}
                  </bdi>
                  <br />
                  {solution.note}
                </p>
                <button type="button" className={styles.btn} data-next="" onClick={next}>
                  {hearts > 0 ? QUIZ.goOn : QUIZ.result}
                </button>
              </div>
            )
          }
        />
      </div>
    </div>
  );
}
