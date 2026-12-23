"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { buzz, tone } from "@/components/level-test/sounds";
import { useKeys } from "@/components/level-test/use-keys";
import { useSpeechCheck } from "@/components/video-dictation/use-speech-check";
import { QUIZ } from "@/lib/road-jump/quiz-strings";
import { lettersOf, rightTiles, typeLetter, type Mark, type Typing } from "@/lib/road-jump/run";
import type {
  ChoiceOfWord,
  GapQuestion,
  GrammarQuestion,
  JumpQuestion,
  MatchQuestion,
  SentenceQuestion,
  TilesQuestion,
} from "@/lib/road-jump/types";

import { JumpIcon } from "./icons";
import { fly, note } from "./motion";
import type { JumpVoice } from "./use-jump-voice";
import styles from "./jump.module.css";

export interface QuestionProps<Q> {
  question: Q;
  /** How it ended, null while it is open. */
  end: Mark | null;
  voice: JumpVoice;
  onAnswer: (right: boolean, missed?: string) => void;
  /** Passed over: reading aloud only. */
  onSkip: () => void;
  /** «لا أسمع الصوت»: another question in its place, with no sound. Absent when there is none. */
  onMute?: () => void;
  /** The right answer and the way on, after a mistake. */
  after: ReactNode;
}

function Speaker({ text, small, voice }: { text: string; small?: boolean; voice: JumpVoice }) {
  const [heard, setHeard] = useState(0);
  return (
    <button
      type="button"
      className={styles.spk}
      data-m={small ? "" : undefined}
      aria-label={QUIZ.hear}
      onClick={(event) => {
        event.stopPropagation();
        setHeard((n) => n + 1);
        voice.say(text);
      }}
    >
      {heard > 0 && <i key={heard} className={styles.ring} />}
      <JumpIcon name="speaker" size={small ? 28 : 46} />
    </button>
  );
}

/** «لا أعرفها», and beside it «لا أسمع الصوت» where the question is heard. */
function Under({
  end,
  onDontKnow,
  onMute,
}: {
  end: Mark | null;
  onDontKnow: () => void;
  onMute?: () => void;
}) {
  if (end === "wrong") return null;
  return (
    <div className={styles.under} data-hidden={end ? "" : undefined}>
      {onMute && (
        <button type="button" className={styles.idk} disabled={end !== null} onClick={onMute}>
          {QUIZ.noSound}
        </button>
      )}
      <button type="button" className={styles.idk} disabled={end !== null} onClick={onDontKnow}>
        {QUIZ.dontKnow}
      </button>
    </div>
  );
}

/* ---------- three answers, or two ---------- */

function Choice({
  question,
  end,
  voice,
  onAnswer,
  onMute,
  after,
}: QuestionProps<ChoiceOfWord | GrammarQuestion>) {
  const { kind, choices, right } = question;
  const [picked, setPicked] = useState<string | null>(null);
  const from = useRef<DOMRect | null>(null);
  const gap = useRef<HTMLElement>(null);
  const english = kind === "translate" || kind === "grammar";

  useEffect(() => {
    if (kind !== "listen") return;
    const timer = window.setTimeout(() => voice.say(question.word), 350);
    return () => window.clearTimeout(timer);
    // Once, as the question opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    if (end === "right") fly(from.current, gap.current, 280);
  }, [end]);

  const pick = (choice: string, box?: DOMRect) => {
    if (end) return;
    from.current = box ?? null;
    setPicked(choice);
    onAnswer(choice === right);
  };
  useKeys(({ digit, repeat }) => {
    const choice = choices[digit - 1];
    if (repeat || end || !choice) return false;
    pick(choice);
    return true;
  });

  return (
    <>
      <div className={styles.mid}>
        {kind === "meaning" && (
          <>
            <div className={styles.big} dir="ltr">
              {question.word}
            </div>
            <Speaker text={question.word} small voice={voice} />
          </>
        )}
        {kind === "listen" && (
          <>
            <Speaker text={question.word} voice={voice} />
            {end && (
              <div className={styles.big} dir="ltr">
                {question.word}
              </div>
            )}
          </>
        )}
        {kind === "translate" && <div className={styles.big}>{question.ar}</div>}
        {kind === "grammar" && (
          <>
            <div className={styles.sen}>
              {question.sentence.split("___")[0]}
              <u ref={gap} data-in={end ? "" : undefined}>
                {end ? right : "\u00a0"}
              </u>
              {question.sentence.split("___")[1]}
            </div>
            <div className={styles.sub}>{question.ar}</div>
          </>
        )}
      </div>
      <div className={styles.foot}>
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            className={styles.opt}
            lang={english ? "en" : "ar"}
            dir={english ? "ltr" : "rtl"}
            data-choice=""
            data-s={!end ? undefined : choice === right ? "ok" : choice === picked ? "bad" : "off"}
            disabled={end !== null}
            onClick={(event) => pick(choice, event.currentTarget.getBoundingClientRect())}
          >
            {choice}
          </button>
        ))}
        {after}
        <Under
          end={end}
          onDontKnow={() => onAnswer(false)}
          onMute={kind === "listen" ? onMute : undefined}
        />
      </div>
    </>
  );
}

/* ---------- four words and their meanings: the first wrong pair is the mistake ---------- */

function Match({ question, end, voice, onAnswer, after }: QuestionProps<MatchQuestion>) {
  const { pairs, left, right } = question;
  const [word, setWord] = useState<number | null>(null);
  const [meaning, setMeaning] = useState<number | null>(null);
  const [done, setDone] = useState<readonly number[]>([]);

  const settle = (a: number | null, b: number | null) => {
    if (a === null || b === null) {
      setWord(a);
      setMeaning(b);
      return;
    }
    if (a === b) {
      const all = [...done, a];
      setDone(all);
      setWord(null);
      setMeaning(null);
      tone(520 + all.length * 90, 0.16, 0.05);
      if (all.length === pairs.length) onAnswer(true);
      return;
    }
    setWord(a);
    setMeaning(b);
    onAnswer(false, pairs[a]!.id);
  };
  const stateOf = (at: number, side: "word" | "meaning") => {
    if (done.includes(at)) return "ok";
    if (end !== "wrong") return undefined;
    // The word in question and its own meaning; then the one put with it by mistake.
    if (at === word) return "ok";
    return side === "meaning" && at === meaning ? "bad" : "off";
  };

  return (
    <>
      <div className={styles.mid}>
        <div className={styles.board}>
          {left.map((at, row) => {
            const other = right[row]!;
            return [
              <button
                key={`w${at}`}
                type="button"
                className={styles.opt}
                lang="en"
                dir="ltr"
                data-word={at}
                data-on={word === at && !end ? "" : undefined}
                data-s={stateOf(at, "word")}
                data-asked={end === "wrong" && at === word ? "" : undefined}
                disabled={end !== null || done.includes(at)}
                onClick={() => {
                  voice.say(pairs[at]!.word);
                  settle(at, meaning);
                }}
              >
                {pairs[at]!.word}
              </button>,
              <button
                key={`m${other}`}
                type="button"
                className={styles.opt}
                dir="rtl"
                data-meaning={other}
                data-on={meaning === other && !end ? "" : undefined}
                data-s={stateOf(other, "meaning")}
                data-asked={end === "wrong" && other === word ? "" : undefined}
                disabled={end !== null || done.includes(other)}
                onClick={() => {
                  tone(620, 0.05, 0.02, "triangle");
                  settle(word, other);
                }}
              >
                {pairs[other]!.ar}
              </button>,
            ];
          })}
        </div>
      </div>
      <div className={styles.foot}>
        {after}
        <Under
          end={end}
          onDontKnow={() => {
            const missed = word ?? pairs.findIndex((_, at) => !done.includes(at));
            setWord(missed);
            setMeaning(null);
            onAnswer(false, pairs[missed]!.id);
          }}
        />
      </div>
    </>
  );
}

/* ---------- the sentence from its tiles ---------- */

function Tiles({ question, end, onAnswer, after }: QuestionProps<TilesQuestion>) {
  const { tiles, orders } = question;
  const [laid, setLaid] = useState<readonly number[]>([]);
  const moved = useRef<{ tile: number; from: DOMRect; to: "line" | "tray" } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const tray = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const one = moved.current;
    moved.current = null;
    if (!one) return;
    const place = one.to === "line" ? root.current : tray.current;
    fly(one.from, place?.querySelector(`[data-tile="${one.tile}"]`));
  }, [laid]);

  const check = () => {
    if (end || laid.length === 0) return;
    onAnswer(
      rightTiles(
        orders,
        laid.map((at) => tiles[at]!),
      ),
    );
  };
  useKeys(({ code, repeat }) => {
    if (repeat || end || laid.length === 0) return false;
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    check();
    return true;
  });

  return (
    <>
      <div className={styles.mid}>
        <div className={`${styles.big} ${styles.line2}`}>{question.ar}</div>
        <div
          ref={root}
          className={styles.line}
          data-s={end === "right" ? "ok" : end === "wrong" ? "bad" : undefined}
        >
          {laid.map((at, order) => (
            <button
              key={at}
              type="button"
              className={styles.tile}
              data-tile={at}
              style={{ "--d": `${order * 70}ms` } as CSSProperties}
              disabled={end !== null}
              onClick={(event) => {
                moved.current = {
                  tile: at,
                  from: event.currentTarget.getBoundingClientRect(),
                  to: "tray",
                };
                tone(440, 0.06, 0.025, "triangle");
                setLaid((was) => was.filter((one) => one !== at));
              }}
            >
              {tiles[at]}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.foot}>
        <div ref={tray} className={styles.tray}>
          {tiles.map((tile, at) => {
            const used = laid.includes(at);
            return (
              <button
                key={at}
                type="button"
                className={styles.tile}
                data-tile={at}
                data-u={used ? "" : undefined}
                aria-hidden={used ? "true" : undefined}
                disabled={used || end !== null}
                onClick={(event) => {
                  moved.current = {
                    tile: at,
                    from: event.currentTarget.getBoundingClientRect(),
                    to: "line",
                  };
                  tone(560 + (laid.length + 1) * 40, 0.06, 0.03, "triangle");
                  setLaid((was) => [...was, at]);
                }}
              >
                {tile}
              </button>
            );
          })}
        </div>
        {after}
        {end !== "wrong" && (
          <button
            type="button"
            className={styles.btn}
            data-check=""
            disabled={laid.length === 0 || end !== null}
            onClick={check}
          >
            {QUIZ.check}
          </button>
        )}
        <Under end={end} onDontKnow={() => onAnswer(false)} />
      </div>
    </>
  );
}

/* ---------- writing: a line for every letter, and a wrong letter is turned away ---------- */

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

function Cells({
  text,
  typing,
  end,
  flash,
  fresh,
  inside,
}: {
  text: string;
  typing: Typing;
  end: Mark | null;
  /** The wrong letter being turned away. */
  flash: string | null;
  /** A letter was just written. */
  fresh: boolean;
  /** Inside a sentence. */
  inside?: boolean;
}) {
  const letters = useMemo(() => lettersOf(text), [text]);
  const next = letters[typing.at]?.at;
  const last = letters[typing.at - 1]?.at;
  let start = 0;
  return (
    <span className={styles.cells} data-inside={inside ? "" : undefined} dir="ltr">
      {text.split(" ").map((word, w) => {
        const from = start;
        start += word.length + 1;
        return (
          <span key={w}>
            {[...word].map((char, j) => {
              const at = from + j;
              const order = letters.findIndex((one) => one.at === at);
              const mark = order < 0;
              const written = !mark && order < typing.at;
              const shown = !mark && !written && end === "wrong";
              const here = !end && at === next;
              return (
                <i
                  key={j}
                  style={{ "--d": `${j * 28}ms` } as CSSProperties}
                  data-p={mark ? "" : undefined}
                  data-h={shown ? "" : undefined}
                  data-f={written ? "" : undefined}
                  data-new={written && fresh && at === last && !end ? "" : undefined}
                  data-win={written && end === "right" ? "" : undefined}
                  data-n={here ? "" : undefined}
                  data-w={here && flash ? "" : undefined}
                >
                  {mark || written || shown ? char : here && flash ? flash : ""}
                </i>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

function Write({
  question,
  end,
  voice,
  onAnswer,
  onMute,
  after,
}: QuestionProps<SentenceQuestion | GapQuestion>) {
  const text = question.kind === "gap" ? question.word : (question as SentenceQuestion).en;
  const letters = useMemo(() => lettersOf(text), [text]);
  const heard = question.kind !== "gap";
  const [typing, setTyping] = useState<Typing>({ at: 0, wrong: 0 });
  const now = useRef(typing);
  const [flash, setFlash] = useState<{ letter: string; n: number } | null>(null);
  const [fresh, setFresh] = useState(false);

  useEffect(() => {
    if (!heard) return;
    const timer = window.setTimeout(() => voice.say(text), 350);
    return () => window.clearTimeout(timer);
    // Once, as the question opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 340);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const press = (key: string) => {
    if (end) return;
    const before = now.current;
    const { end: ended, ...after } = typeLetter(letters, before, key);
    now.current = after;
    setTyping(after);
    if (after.at > before.at) {
      setFlash(null);
      setFresh(true);
      const here = letters[before.at]!;
      const next = letters[after.at];
      const word = !next || next.at > here.at + 1;
      tone(
        word ? 784 : 560 + (after.at % 6) * 24,
        word ? 0.14 : 0.05,
        word ? 0.035 : 0.018,
        "triangle",
      );
    } else {
      setFresh(false);
      setFlash((was) => ({ letter: key, n: (was?.n ?? 0) + 1 }));
      tone(150, 0.09, 0.04, "triangle");
      buzz(18);
    }
    if (ended) onAnswer(ended === "right");
  };
  useKeys(({ letter, code, repeat }) => {
    const digit = /^Digit([0-9])$/.exec(code)?.[1];
    if (end || (!letter && !digit)) return false;
    // A held key is one letter, not a row of mistakes.
    if (!repeat) press(letter || digit!);
    return true;
  });

  const cells = (
    <Cells
      text={text}
      typing={typing}
      end={end}
      flash={flash?.letter ?? null}
      fresh={fresh}
      inside={!heard}
    />
  );
  return (
    <>
      <div className={styles.mid}>
        {question.kind === "gap" ? (
          <>
            <div className={styles.sen}>
              {question.before}
              {cells}
              {question.after}
            </div>
            <div className={styles.mean}>{question.ar}</div>
          </>
        ) : (
          <>
            <Speaker text={text} small voice={voice} />
            {cells}
            <div className={styles.sub}>{question.ar}</div>
          </>
        )}
      </div>
      <div className={styles.foot}>
        {after}
        {end !== "wrong" && (
          <>
            <div className={styles.kb} dir="ltr">
              {ROWS.map((row) => (
                <div key={row}>
                  {[...row].map((key) => (
                    <button
                      key={key}
                      type="button"
                      data-key={key}
                      // On the press itself, so fast typing loses no letter.
                      onPointerDown={(event) => {
                        event.preventDefault();
                        press(key);
                      }}
                      onClick={(event) => {
                        // A screen reader's or a keyboard's click comes with no press before it.
                        if (event.detail === 0) press(key);
                      }}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <p className={styles.typeHint}>{QUIZ.type}</p>
          </>
        )}
        <Under end={end} onDontKnow={() => onAnswer(false)} onMute={heard ? onMute : undefined} />
      </div>
    </>
  );
}

/* ---------- reading aloud: never needed, and never a mistake ---------- */

const BARS = 13;
/** This share of the words heard is a sentence read. */
const HEARD_ENOUGH = 0.6;

function Speak({ question, end, onAnswer, onSkip }: QuestionProps<SentenceQuestion>) {
  const { state, level, result, start, stop } = useSpeechCheck();
  const words = question.en.split(" ");
  const marks = state === "result" ? result?.marks : undefined;
  const known = marks?.filter((mark) => mark === "ok" || mark === "close").length ?? 0;
  const enough = state === "result" && known >= Math.ceil(words.length * HEARD_ENOUGH);
  const answer = useRef(onAnswer);
  answer.current = onAnswer;

  useEffect(() => {
    if (!enough) return;
    const timer = window.setTimeout(() => answer.current(true), 500);
    return () => window.clearTimeout(timer);
  }, [enough]);
  useEffect(() => {
    if (state === "recording") tone(note(5), 0.08, 0.02);
  }, [state]);

  const listening = state === "recording";
  const busy = state === "starting" || state === "checking";
  const shut = state === "denied" || state === "unsupported";
  const line =
    state === "denied"
      ? QUIZ.sayDenied
      : state === "unsupported"
        ? QUIZ.sayUnsupported
        : state === "failed" || (state === "result" && !enough)
          ? QUIZ.sayFailed
          : enough || end
            ? QUIZ.sayDone
            : listening
              ? QUIZ.listening
              : state === "checking"
                ? QUIZ.checking
                : QUIZ.sayIt;

  return (
    <>
      <div className={styles.mid}>
        <div className={`${styles.sen} ${styles.say}`}>
          {words.map((word, at) => (
            <span
              key={at}
              data-ok={marks && marks[at] !== "missed" ? "" : undefined}
              data-miss={marks && marks[at] === "missed" ? "" : undefined}
            >
              {word}{" "}
            </span>
          ))}
        </div>
        <div className={styles.sub}>{question.ar}</div>
        <button
          type="button"
          className={styles.spk}
          data-rec={listening ? "" : undefined}
          aria-label={QUIZ.sayMic}
          disabled={busy || shut || enough || end !== null}
          onClick={() => (listening ? stop() : void start(question.en, 12))}
        >
          <JumpIcon name="mic" size={46} />
        </button>
        <div className={styles.wave} aria-hidden="true">
          {Array.from({ length: BARS }, (_, i) => {
            const shape = 1 - Math.abs(i - (BARS - 1) / 2) / BARS - (i % 3) * 0.12;
            return (
              <i key={i} style={{ height: listening ? 8 + Math.min(1, level) * 34 * shape : 8 }} />
            );
          })}
        </div>
        <div className={styles.sub} role="status">
          {line}
        </div>
      </div>
      <div className={styles.foot}>
        <button
          type="button"
          className={styles.skip}
          data-skip=""
          disabled={enough || end !== null}
          onClick={() => {
            if (listening) stop();
            onSkip();
          }}
        >
          {QUIZ.skipSpeak}
        </button>
        <p className={styles.skipNote}>{QUIZ.skipNote}</p>
      </div>
    </>
  );
}

export function QuestionBody(props: QuestionProps<JumpQuestion>) {
  const { question } = props;
  switch (question.kind) {
    case "match":
      return <Match {...props} question={question} />;
    case "tiles":
      return <Tiles {...props} question={question} />;
    case "gap":
      return <Write {...props} question={question} />;
    case "write":
      return <Write {...props} question={question} />;
    case "speak":
      return <Speak {...props} question={question} />;
    default:
      return <Choice {...props} question={question} />;
  }
}
