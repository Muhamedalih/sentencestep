"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "framer-motion";

import { SharedInput } from "@/components/learning/shared-input";
import {
  GoOn,
  Low,
  Picture,
  SayButton,
  StageFrame,
  StageWord,
  Told,
  Up,
  keepFocus,
  stageCss,
  usePictureArrival,
  useTextDir,
} from "@/components/word-acts/stage";
import {
  SlipLine,
  WrittenWord,
  useJudged,
  useSpellingPhase,
} from "@/components/word-acts/stage-spelling";
import type { Pic } from "@/data/word-acts/kit";
import { splitAroundWord } from "@/lib/passages/text";
import { cn } from "@/lib/utils";
import {
  fillLetters,
  fillPlaces,
  hardLetters,
  leadOf,
  shownWithLead,
  withoutLead,
} from "@/lib/words-final/ask";
import type { LadderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";
import {
  lettersKept,
  nearMiss,
  remembered,
  sameWord,
  stays,
  type How,
} from "@/lib/words-final/memory";
import type { FinalStrings } from "@/lib/words-final/strings";
import type { OldItem } from "@/lib/words-final/types";

import css from "./final.module.css";
import { TickIcon } from "./icons";
import { Counted } from "./screens";

/**
 * The two typing screens of the final lesson (permission wordsFinal): an old word, with help to ask for, and
 * a word of an exam, without. An old word is typed whole, or only its hard letters are, into their empty
 * places. The word is typed on the line and never leaves it: a right one turns green
 * there and its picture comes to stand beside it; a wrong one is put right there letter by letter, the same
 * way in every screen (components/word-acts/stage-spelling.tsx).
 */

/** Letters given before the word itself is shown. */
const HELP_LETTERS = 2;
/** The green word is seen before its picture comes. */
const SEEN_MS = 450;
const MAX_EXTRA = 8;
const isLong = (term: string) => term.length > 16;

export interface TypedProps {
  t: FinalStrings;
  s: LadderStrings;
  word: LadderWord;
  pic: Pic | null;
  /** The word stands missing in its sentence; its sound comes only after the answer. */
  gap: boolean;
  again: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onSay: () => void;
  onNext: () => void;
}

/** The sentence the word is missing from. */
export function Missing({ word, found = false }: { word: LadderWord; found?: boolean }) {
  const parts = splitAroundWord(word.sentence, word.word);
  if (!parts) return null;
  return (
    <p className={css.sen} data-long={word.sentence.length > 58 ? "" : undefined} lang="en">
      {parts[0]}
      <b data-found={found ? "" : undefined}>{found ? parts[1] : "\u00a0"}</b>
      {parts[2]}
    </p>
  );
}

/** A word can be asked in its sentence only when it stands there as it is. */
export const canStandMissing = (word: LadderWord): boolean =>
  splitAroundWord(word.sentence, word.word) !== null;

/**
 * One word being typed: what is on the line, then what was wrong with it, then the word itself. `blank`: the
 * word was asked for, nothing was written, so there is nothing to put right.
 */
function useTyped(
  { word, gap, inputRef, onSay }: Pick<TypedProps, "word" | "gap" | "inputRef" | "onSay">,
  first: string,
) {
  const [text, setText] = useState(first);
  const [done, setDone] = useState<string | null>(null);
  const ops = useJudged(done || null, word.word);
  // A word heard before it was typed is heard once more as its right letters come.
  const phase = useSpellingPhase(ops, gap ? quiet : onSay, SEEN_MS);
  const focus = useCallback(() => inputRef.current?.focus({ preventScroll: true }), [inputRef]);
  useEffect(() => {
    // Android raises its keyboard only for a focus that really moves, and the one input of the round may
    // still hold it from the word before.
    const input = inputRef.current;
    if (input && document.activeElement === input && /Android/i.test(navigator.userAgent))
      input.blur();
    focus();
  }, [focus, inputRef]);
  const blank = done === "";
  return {
    text,
    setText,
    focus,
    blank,
    ops,
    phase,
    wrong: done !== null && !sameWord(word.word, done),
    told: blank || phase === "told",
    writing: done === null,
    /** Ends the typing: the word itself when it is right, else what was written. */
    finish: (written: string) => {
      const right = sameWord(word.word, written);
      setDone(right ? word.word : written.trim().replace(/[‘’´`]/g, "'"));
      if (right) setText(word.word);
      if (!written && !gap) onSay();
    },
  };
}
type Typing = ReturnType<typeof useTyped>;
const quiet = () => {};

/** The line and what stands on it, from the first letter to the answer. */
function OnTheLine({
  word,
  pic,
  gap,
  typed,
  text = typed.text,
  places = null,
  letters = "",
  sayLabel,
  onSay,
}: Pick<TypedProps, "word" | "pic" | "gap" | "onSay"> & {
  typed: Typing;
  /** What stands on the line, when it is not just what was typed. */
  text?: string;
  /** Only these letters of the word are asked: the others stand there from the start. */
  places?: readonly number[] | null;
  /** What stands in those places now. */
  letters?: string;
  sayLabel: string;
}) {
  const { told, ops, phase, writing, wrong } = typed;
  const { placeRef, picRef, replay } = usePictureArrival({
    shown: told && !typed.blank,
    pic,
    slow: wrong,
  });
  if (typed.blank)
    return <StageWord text={word.word} pic={pic} told slow onSay={onSay} sayLabel={sayLabel} />;
  return (
    <div
      className={cn(
        stageCss.cast,
        told ? pic && stageCss.withPic : cn(stageCss.typing, css.typing, gap && css.column),
      )}
      dir="ltr"
      onClick={writing ? typed.focus : undefined}
    >
      {told ? (
        pic && <Picture key="picture" pic={pic} boxRef={picRef} />
      ) : gap ? (
        <Missing key="sentence" word={word} />
      ) : (
        <SayButton key="ear" label={sayLabel} onSay={onSay} big="over" />
      )}
      <WrittenWord
        key="word"
        className={cn(css.typed, ops && !wrong && css.right)}
        text={word.word}
        written={text}
        ops={ops}
        phase={phase}
        slots={places !== null}
        placeRef={placeRef}
        onTap={() => {
          if (!told) return;
          onSay();
          replay();
        }}
      >
        {places ? (
          <Letters word={word.word} places={places} letters={letters} />
        ) : (
          <>
            {Array.from(text).map((letter, index) => (
              <i key={index}>{letter}</i>
            ))}
            {writing && <span className={stageCss.caret} />}
          </>
        )}
      </WrittenWord>
    </div>
  );
}

/** The word with its hard letters missing, and those already in their places. */
function Letters({
  word,
  places,
  letters,
}: {
  word: string;
  places: readonly number[];
  letters: string;
}) {
  return Array.from(word).map((letter, at) => {
    const place = places.indexOf(at);
    const shown = place < 0 ? letter : letters[place];
    return shown ? (
      <i key={at}>{shown}</i>
    ) : (
      <span
        key={at}
        className={cn(stageCss.dash, css.place)}
        data-next={place === letters.length ? "" : undefined}
      />
    );
  });
}

/** It stays until the word is told, so a phone's keyboard does not close over the correction. */
function Field({
  typed,
  label,
  target,
  isRight = (text) => sameWord(target, text),
  take = (text) => text,
  inputRef,
  onSend,
  onRight,
}: {
  typed: Typing;
  label: string;
  /** The word. */
  target: string;
  isRight?: (text: string) => boolean;
  /** What is kept of what was typed. */
  take?: (text: string) => string;
  inputRef: RefObject<HTMLInputElement | null>;
  onSend: () => void;
  /** The word is whole: it is taken at once, without Enter. */
  onRight: () => void;
}) {
  if (typed.told) return null;
  return (
    <SharedInput
      inputRef={inputRef}
      value={typed.text}
      onChange={(event) => {
        if (!typed.writing) return;
        const text = take(event.target.value.slice(0, target.length + MAX_EXTRA));
        typed.setText(text);
        if (isRight(text)) onRight();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (typed.writing && !event.repeat) onSend();
      }}
      onPaste={(event) => event.preventDefault()}
      dir="ltr"
      enterKeyHint="done"
      aria-label={label}
    />
  );
}

export function Mean({ word }: { word: LadderWord }) {
  return (
    <p className={css.mean} dir={useTextDir()} data-long={isLong(word.term) ? "" : undefined}>
      {word.term}
    </p>
  );
}

function TwoWays({
  quiet,
  onQuiet,
  main,
  onMain,
}: {
  quiet: string;
  onQuiet: () => void;
  main: string;
  onMain: () => void;
}) {
  return (
    <div className={cn(stageCss.go, css.two)}>
      <button
        type="button"
        className={stageCss.btn}
        data-quiet=""
        onMouseDown={keepFocus}
        onClick={onQuiet}
      >
        <span dir="auto">{quiet}</span>
      </button>
      <button type="button" className={stageCss.btn} onMouseDown={keepFocus} onClick={onMain}>
        <span dir="auto">{main}</span>
        <kbd aria-hidden="true">Enter</kbd>
      </button>
    </div>
  );
}

/** «بقيت معك»: the tick comes down, then the one number that never goes down grows. */
function Stayed({
  t,
  item,
  count,
  grows,
}: {
  t: FinalStrings;
  item: OldItem;
  /** The words that stayed, this one among them. */
  count: number;
  grows: boolean;
}) {
  const still = useReducedMotion() ?? false;
  const [shown, setShown] = useState(grows && !still ? count - 1 : count);
  const mark = useRef<HTMLParagraphElement>(null);
  const number = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (still) return;
    const move = mark.current?.animate(
      [
        { opacity: 0, transform: "scale(1.5)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 360, delay: 260, easing: "cubic-bezier(.2,.9,.3,1)", fill: "backwards" },
    );
    return () => move?.cancel();
  }, [still]);
  useEffect(() => {
    if (still || !grows) return;
    const timer = window.setTimeout(() => {
      setShown(count);
      number.current?.animate(
        [
          { transform: "translateY(-45%)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 280, easing: "ease-out" },
      );
    }, 760);
    return () => window.clearTimeout(timer);
  }, [still, grows, count]);
  return (
    <>
      <p ref={mark} className={css.stay}>
        <TickIcon />
        {t.stayed}
      </p>
      <p className={css.win}>{t.stayedNow(item.age, item.missedFirst)}</p>
      <p className={css.count}>
        <Counted text={t.countNow(count)} n={shown} numberRef={number} />
      </p>
    </>
  );
}

/** An old word that comes back: typed whole from its sound and meaning, or only its hard letters. */
export function TypedOld({
  t,
  s,
  item,
  word,
  pic,
  part,
  lead,
  again,
  returns,
  warm,
  count,
  hint,
  inputRef,
  onSay,
  onNear,
  onAnswer,
  onNext,
}: Omit<TypedProps, "gap"> & {
  item: OldItem;
  /** Only its hard letters are asked. */
  part: boolean;
  /** It was missed a moment ago: it is typed whole, and its first letters are there. */
  lead: boolean;
  /** Forgotten here, it is asked again before the end. */
  returns: boolean;
  /** A lesson's warm-up: which of its words this is, and the lesson that follows; null elsewhere. */
  warm: { at: number; of: number; lesson: number } | null;
  /** The words that had stayed before this one. */
  count: number;
  /** Two words in a row were forgotten: this one opens with its first letter. */
  hint: boolean;
  onNear: () => void;
  onAnswer: (how: How) => void;
}) {
  const dir = useTextDir();
  const spelled = word.word;
  const [places] = useState(() => (part ? hardLetters(spelled) : null));
  /** What is to be typed. */
  const target = places ? places.map((at) => spelled[at]).join("") : spelled;
  const opens = lead ? leadOf(spelled).length : 0;
  const most = Math.min(opens + HELP_LETTERS, target.length - 1);
  const [given, setGiven] = useState(Math.min(hint ? 1 : opens, most));
  const typed = useTyped({ word, gap: false, inputRef, onSay }, target.slice(0, given));
  const [how, setHow] = useState<How | null>(null);
  /** Very close, once: which letters are right, and how many are not. */
  const [near, setNear] = useState<{ kept: readonly boolean[]; wrong: number } | null>(null);
  /** The hard letters were wrong once. */
  const [looked, setLooked] = useState(false);
  /** Of the hard letters, those that were there before the learner went on typing. */
  const [stood, setStood] = useState(given);
  /** Words of the same sense that were written, the last of them on screen until something else is typed. */
  const [senses, setSenses] = useState<readonly string[]>([]);
  const sense = typed.text === "" ? senses.at(-1) : undefined;
  const read = (text: string) => (places ? fillPlaces(spelled, places, text, stood) : null);
  const letters = read(typed.text)?.letters ?? "";

  const finish = (written: string) => {
    const right = sameWord(spelled, written);
    const result: How = !right
      ? "miss"
      : given > 0
        ? "help"
        : places
          ? "part"
          : near
            ? "slip"
            : "alone";
    setHow(result);
    typed.finish(written);
    onAnswer(result);
  };
  const send = () => {
    const written = typed.text.trim();
    if (places) {
      if (letters.length < target.length) return typed.focus();
      if (looked) return finish(fillLetters(spelled, places, letters));
      // The letters that are right so far stay.
      let right = 0;
      while (right < target.length && letters[right] === target[right]!.toLowerCase()) right++;
      setLooked(true);
      setStood(right);
      typed.setText(target.slice(0, right));
      onNear();
      return typed.focus();
    }
    // Nothing was written yet, or only the letters that were given stand there.
    if (!written || sameWord(target.slice(0, given), written)) return typed.focus();
    const other = item.close.find((one) => sameWord(one, written));
    if (other && !senses.includes(other)) {
      setSenses([...senses, other]);
      typed.setText("");
      onNear();
      return typed.focus();
    }
    const wrong = near ? 0 : nearMiss(spelled, written);
    if (wrong > 0) {
      setNear({ kept: lettersKept(spelled, written), wrong });
      onNear();
      return typed.focus();
    }
    finish(written);
  };
  const help = () => {
    if (given >= most) return finish("");
    setGiven(given + 1);
    setStood(given + 1);
    typed.setText(target.slice(0, given + 1));
    typed.focus();
  };
  const take = (text: string) =>
    read(text)?.text ?? withoutLead(spelled, target.slice(0, given), text);

  const asked: ReactNode = sense ? (
    t.sameSense(sense)
  ) : near ? (
    t.close(near.wrong)
  ) : looked ? (
    t.lookAgain
  ) : warm ? (
    again ? (
      t.eyeWarmAgain
    ) : (
      <>
        <b>{t.warm}</b> · {warm.at} {t.of(warm.of)}
      </>
    )
  ) : places ? (
    t.eyeComplete
  ) : lead ? (
    t.eyeLead
  ) : (
    t.eyeWrite
  );
  // What was forgotten is asked again before the end; after that it waits for another day.
  const missed = !returns ? t.anotherDay : warm ? t.missedInLesson : t.soonEasier;
  const under = sense
    ? t.startsWith(spelled[0]!)
    : near
      ? t.fixHere
      : again
        ? t.seenJustNow
        : t.learnedAgo(item.age);
  const answered = (how: How) =>
    how === "miss" ? (
      typed.ops ? (
        <SlipLine ops={typed.ops} />
      ) : typed.blank ? (
        missed
      ) : (
        asked
      )
    ) : again ? (
      t.isBack
    ) : how === "alone" ? (
      t.alone
    ) : how === "slip" ? (
      t.slip(near?.wrong ?? 1)
    ) : how === "part" ? (
      t.completed
    ) : (
      t.helped
    );
  return (
    <StageFrame eye={how === null ? asked : answered(how)}>
      {how === null && warm?.at === 1 && !again && !near && !sense && (
        <p className={css.lead} dir={dir}>
          {t.warmLine(warm.of, warm.lesson)}
        </p>
      )}
      <Up>
        <OnTheLine
          word={word}
          pic={pic}
          gap={false}
          typed={typed}
          text={shownWithLead(spelled, target.slice(0, given), typed.text)}
          places={places}
          letters={letters}
          sayLabel={s.listen}
          onSay={onSay}
        />
      </Up>
      <Field
        typed={typed}
        label={places ? t.typeLetters : t.typeHere}
        target={spelled}
        isRight={(text) => read(text)?.right ?? sameWord(spelled, text)}
        take={take}
        inputRef={inputRef}
        onSend={send}
        onRight={() => finish(spelled)}
      />
      <Low>
        {how === null || !typed.told ? (
          <>
            <div className={css.under} dir={dir}>
              <Mean word={word} />
              {how === null && <p className={css.sub}>{under}</p>}
              {how === null && near && !sense && <Pattern word={spelled} kept={near.kept} />}
            </div>
            {how === null && (
              <TwoWays
                quiet={given >= most ? t.showWord : given === 0 ? t.helpLetter : t.anotherLetter}
                onQuiet={help}
                main={t.confirm}
                onMain={send}
              />
            )}
          </>
        ) : (
          <>
            <div
              className={cn(css.under, stageCss.soft)}
              data-low={/[gjpqy]/.test(spelled) ? "" : undefined}
              dir={dir}
            >
              {!again && stays(how, item.age) ? (
                <Stayed
                  t={t}
                  item={item}
                  count={item.kept ? count : count + 1}
                  grows={!item.kept}
                />
              ) : (
                <>
                  <Mean word={word} />
                  <p className={css.sub}>
                    {!again && remembered(how)
                      ? t.fromMemory
                      : how === "miss" && typed.ops
                        ? missed
                        : t.anotherDay}
                  </p>
                  {how === "miss" && <p className={css.kind}>{t.kindMissed}</p>}
                  {how === "help" && !again && <p className={css.kind}>{t.kindHelped}</p>}
                  {how === "part" && !again && <p className={css.kind}>{t.kindPart}</p>}
                </>
              )}
            </div>
            <GoOn label={t.next} onGo={onNext} />
          </>
        )}
      </Low>
    </StageFrame>
  );
}

/** Which letters are there already, and where the missing one is. */
function Pattern({ word, kept }: { word: string; kept: readonly boolean[] }) {
  return (
    <p className={css.pattern} dir="ltr" lang="en">
      {Array.from(word).map((letter, index) =>
        kept[index] ? <span key={index}>{letter}</span> : <i key={index} />,
      )}
    </p>
  );
}

/** The exam's words, one mark each: right, to be fixed, the one asked now, or still to come. */
export function Slots({
  ids,
  score,
  now = null,
}: {
  ids: readonly string[];
  score: Readonly<Record<string, boolean>>;
  now?: string | null;
}) {
  return (
    <div className={css.slots} dir="ltr" aria-hidden="true">
      {ids.map((id) => (
        <i
          key={id}
          data-s={id in score ? (score[id] ? "right" : "wrong") : id === now ? "now" : undefined}
        >
          {score[id] && <TickIcon />}
        </i>
      ))}
    </div>
  );
}

/** A word of an exam: no help, and what was wrong is put right after the exam. */
export function TypedExam({
  t,
  s,
  word,
  pic,
  gap,
  again,
  eye,
  blank,
  slots,
  inputRef,
  onSay,
  onAnswer,
  onNext,
}: TypedProps & {
  eye: string;
  /** What is said when nothing was written: when the word comes again. */
  blank: string;
  /** The lesson's five words, drawn under the title. */
  slots: ReactNode;
  onAnswer: (right: boolean) => void;
}) {
  const dir = useTextDir();
  const typed = useTyped({ word, gap, inputRef, onSay }, "");
  const { writing, wrong, told, ops } = typed;
  const finish = (written: string) => {
    typed.finish(written);
    onAnswer(sameWord(word.word, written));
  };
  const send = () => {
    const written = typed.text.trim();
    if (written) finish(written);
    else typed.focus();
  };
  return (
    <StageFrame
      eye={
        wrong && ops ? (
          <SlipLine ops={ops} />
        ) : typed.blank ? (
          blank
        ) : again ? (
          t.eyeAgain
        ) : (
          <span className={css.exam}>{eye}</span>
        )
      }
    >
      {!again && slots && <div className={css.eyeSlots}>{slots}</div>}
      <Up>
        <OnTheLine
          word={word}
          pic={pic}
          gap={gap}
          typed={typed}
          sayLabel={s.listen}
          onSay={onSay}
        />
      </Up>
      <Field
        typed={typed}
        label={t.typeHere}
        target={word.word}
        inputRef={inputRef}
        onSend={send}
        onRight={() => finish(word.word)}
      />
      <Low>
        {wrong && told ? (
          <Told s={s} word={word} onSay={onSay} after={typed.blank ? 0 : 500} />
        ) : (
          <div className={css.under} dir={dir}>
            <Mean word={word} />
            {!writing && !wrong && (
              <p className={css.sub} role="status">
                {again ? t.corrected : t.fromMemory}
              </p>
            )}
          </div>
        )}
        {writing ? (
          <TwoWays
            quiet={t.dontRemember}
            onQuiet={() => finish("")}
            main={t.confirm}
            onMain={send}
          />
        ) : (
          told && <GoOn label={t.next} onGo={onNext} />
        )}
      </Low>
    </StageFrame>
  );
}
