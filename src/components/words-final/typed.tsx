"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

import { SharedInput } from "@/components/learning/shared-input";
import {
  GoOn,
  Low,
  Picture,
  SayButton,
  StageFrame,
  StageWord,
  Up,
  keepFocus,
  stageCss,
  useEms,
  usePictureArrival,
  useTextDir,
} from "@/components/word-acts/stage";
import type { Pic } from "@/data/word-acts/kit";
import { splitAroundWord } from "@/lib/passages/text";
import { cn } from "@/lib/utils";
import type { LadderWord } from "@/lib/word-ladder/types";
import { lettersKept, nearMiss, sameWord, type How } from "@/lib/words-final/stairs";
import type { FinalStrings } from "@/lib/words-final/strings";
import type { OldItem } from "@/lib/words-final/types";

import { Climb } from "./climb";
import css from "./final.module.css";
import { TickIcon } from "./icons";

/**
 * The two typing screens of the final lesson (permission wordsFinal): an old word, with help to ask for, and
 * a word of an exam, without. The word is typed on the line and never leaves it: a right one turns green
 * there and its picture comes to stand beside it.
 */

/** Letters given before the word itself is shown. */
const HELP_LETTERS = 2;
/** The green word is seen before its picture comes. */
const SEEN_MS = 450;
const MAX_EXTRA = 8;
const isLong = (term: string) => term.length > 16;

export interface TypedProps {
  t: FinalStrings;
  word: LadderWord;
  pic: Pic | null;
  /** The word stands missing in its sentence; its sound comes only after the answer. */
  gap: boolean;
  again: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  sayLabel: string;
  onSay: () => void;
  onNext: () => void;
}

/** What is being typed on the line, at the size that fits the finished word. */
function LineWord({
  text,
  target,
  writing,
  right,
}: {
  text: string;
  target: string;
  writing: boolean;
  right: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const own = useEms(probe, target);
  const [long, setLong] = useState(0);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ems = node.offsetWidth / parseFloat(getComputedStyle(node).fontSize);
    if (Number.isFinite(ems)) setLong(ems);
  }, [text]);
  return (
    <>
      <span
        ref={ref}
        className={stageCss.act}
        data-s={right ? "right" : undefined}
        style={{ "--ems": writing ? Math.max(own + 0.12, long) : own } as CSSProperties}
        lang="en"
      >
        {Array.from(text).map((letter, index) => (
          <i key={index}>{letter}</i>
        ))}
        {writing && <span className={stageCss.caret} />}
      </span>
      <span ref={probe} className={cn(stageCss.act, stageCss.probe)} aria-hidden="true">
        {target}
      </span>
    </>
  );
}

/** The sentence the word is missing from. */
function Missing({ word }: { word: LadderWord }) {
  const parts = splitAroundWord(word.sentence, word.word);
  if (!parts) return null;
  return (
    <p className={css.sen} data-long={word.sentence.length > 58 ? "" : undefined} lang="en">
      {parts[0]}
      <b>&nbsp;</b>
      {parts[2]}
    </p>
  );
}

/** A word can be asked in its sentence only when it stands there as it is. */
export const canStandMissing = (word: LadderWord): boolean =>
  splitAroundWord(word.sentence, word.word) !== null;

/** The line and what stands on it, from the first letter to the answer. */
function OnTheLine({
  word,
  pic,
  gap,
  text,
  state,
  fixed,
  sayLabel,
  onSay,
  onFocus,
}: Pick<TypedProps, "word" | "pic" | "gap" | "sayLabel" | "onSay"> & {
  text: string;
  state: "writing" | "right" | "told" | "wrong";
  fixed: boolean;
  onFocus: () => void;
}) {
  const told = state === "told";
  const { placeRef, picRef, replay } = usePictureArrival({ shown: told, pic });
  if (state === "wrong")
    return (
      <div className={fixed ? css.fixed : undefined}>
        <StageWord text={word.word} pic={pic} told slow onSay={onSay} sayLabel={sayLabel} />
      </div>
    );
  return (
    <div
      className={cn(
        stageCss.cast,
        told ? pic && stageCss.withPic : cn(stageCss.typing, css.typing, gap && css.column),
      )}
      dir="ltr"
      onClick={
        state === "writing"
          ? onFocus
          : () => {
              onSay();
              if (told) replay();
            }
      }
    >
      {told ? (
        pic && <Picture key="picture" pic={pic} boxRef={picRef} />
      ) : gap ? (
        <Missing key="sentence" word={word} />
      ) : (
        <SayButton key="ear" label={sayLabel} onSay={onSay} big="over" />
      )}
      <div key="word" ref={placeRef} className={cn(stageCss.word, css.typed)}>
        <LineWord
          text={text}
          target={word.word}
          writing={state === "writing"}
          right={state !== "writing"}
        />
      </div>
    </div>
  );
}

/** The rules of typing one word: what is on the line, and when it is seen, then told. */
function useTyped(word: LadderWord, first: string, inputRef: RefObject<HTMLInputElement | null>) {
  const [text, setText] = useState(first);
  const [state, setState] = useState<"writing" | "right" | "told" | "wrong">("writing");
  const focus = useCallback(() => inputRef.current?.focus({ preventScroll: true }), [inputRef]);
  useEffect(() => {
    // Android raises its keyboard only for a focus that really moves, and the one input of the round may
    // still hold it from the word before.
    const input = inputRef.current;
    if (input && document.activeElement === input && /Android/i.test(navigator.userAgent))
      input.blur();
    focus();
  }, [focus, inputRef]);
  useEffect(() => {
    if (state !== "right") return;
    const timer = window.setTimeout(() => setState("told"), SEEN_MS);
    return () => window.clearTimeout(timer);
  }, [state]);
  return { text, setText, state, setState, focus, max: word.word.length + MAX_EXTRA };
}

function Field({
  typed,
  label,
  target,
  inputRef,
  onSend,
  onRight,
}: {
  typed: ReturnType<typeof useTyped>;
  label: string;
  target: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onSend: () => void;
  /** The word is whole: it is taken at once, without Enter. */
  onRight: () => void;
}) {
  const writing = typed.state === "writing";
  if (!writing && typed.state !== "right") return null;
  return (
    <SharedInput
      inputRef={inputRef}
      value={typed.text}
      onChange={(event) => {
        if (!writing) return;
        const text = event.target.value.slice(0, typed.max);
        typed.setText(text);
        if (sameWord(target, text)) onRight();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (writing && !event.repeat) onSend();
      }}
      onPaste={(event) => event.preventDefault()}
      dir="ltr"
      enterKeyHint="done"
      aria-label={label}
    />
  );
}

function Mean({ word }: { word: LadderWord }) {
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

/** An old word that comes back: typed from its sound and meaning, or into its sentence. */
export function TypedOld({
  t,
  item,
  word,
  pic,
  gap,
  again,
  hint,
  inputRef,
  sayLabel,
  onSay,
  onNear,
  onAnswer,
  onNext,
}: TypedProps & {
  item: OldItem;
  /** Two words in a row were forgotten: this one opens with its first letter. */
  hint: boolean;
  onNear: () => void;
  onAnswer: (how: How) => void;
}) {
  const dir = useTextDir();
  const spelled = word.word;
  const most = Math.min(HELP_LETTERS, spelled.length - 1);
  const [given, setGiven] = useState(hint ? Math.min(1, most) : 0);
  const typed = useTyped(word, spelled.slice(0, given), inputRef);
  const [kept, setKept] = useState<readonly boolean[] | null>(null);
  const [how, setHow] = useState<How | null>(null);

  const finish = (right: boolean) => {
    const result: How = !right ? "miss" : given > 0 ? "help" : kept ? "slip" : "alone";
    setHow(result);
    typed.setState(right ? "right" : "wrong");
    if (right) typed.setText(spelled);
    onAnswer(result);
  };
  const send = () => {
    const wrote = typed.text.trim();
    if (!wrote) return typed.focus();
    if (sameWord(spelled, wrote)) return finish(true);
    if (!kept && nearMiss(spelled, wrote)) {
      setKept(lettersKept(spelled, wrote));
      onNear();
      return typed.focus();
    }
    finish(false);
  };
  const help = () => {
    if (given >= most) return finish(false);
    setGiven(given + 1);
    typed.setText(spelled.slice(0, given + 1));
    typed.focus();
  };

  const eye: ReactNode =
    how === null ? (
      kept ? (
        t.close
      ) : again ? (
        t.eyeAgainNow
      ) : (
        <>
          {gap ? t.eyeStop : t.eyeBack}
          {item.hard && <span className={css.eyeTag}>{t.hardWord}</span>}
        </>
      )
    ) : how === "miss" ? (
      t.missed
    ) : again ? (
      t.isBack
    ) : how === "alone" ? (
      t.alone
    ) : how === "slip" ? (
      t.slip
    ) : (
      t.helped
    );
  const climbs = !again && (how === "alone" || how === "slip");
  return (
    <StageFrame eye={eye}>
      <Up>
        <OnTheLine
          word={word}
          pic={pic}
          gap={gap}
          text={typed.text}
          state={typed.state}
          fixed={false}
          sayLabel={sayLabel}
          onSay={onSay}
          onFocus={typed.focus}
        />
      </Up>
      <Field
        typed={typed}
        label={t.typeHere}
        target={spelled}
        inputRef={inputRef}
        onSend={send}
        onRight={() => finish(true)}
      />
      <Low>
        {how === null ? (
          <>
            <div className={css.under} dir={dir}>
              <Mean word={word} />
              <p className={css.sub}>{again ? t.seenJustNow : t.lastTime(item.gap)}</p>
              {kept && <Pattern word={spelled} kept={kept} />}
            </div>
            <TwoWays
              quiet={given >= most ? t.showWord : given === 0 ? t.helpLetter : t.anotherLetter}
              onQuiet={help}
              main={t.confirm}
              onMain={send}
            />
          </>
        ) : (
          (typed.state === "told" || typed.state === "wrong") && (
            <>
              <div
                className={cn(css.under, stageCss.soft)}
                data-low={climbs && /[gjpqy]/.test(word.word) ? "" : undefined}
                dir={dir}
              >
                {climbs ? (
                  <>
                    <p className={css.win}>
                      {item.gap < 1 ? t.fromMemory : item.missed ? t.won : t.after(item.gap)}
                    </p>
                    <Climb from={item.best} to={Math.max(item.best, item.gap)} steps={t.stairs} />
                    <p className={css.sub}>{t.backIn(how === "alone" ? item.alone : item.help)}</p>
                  </>
                ) : (
                  <>
                    <Mean word={word} />
                    <p className={css.sub}>
                      {how === "help" && !again ? t.backIn(item.help) : t.comesSoon}
                    </p>
                    {how === "miss" && <p className={css.kind}>{t.kindMissed}</p>}
                    {how === "help" && !again && <p className={css.kind}>{t.kindHelped}</p>}
                  </>
                )}
              </div>
              <GoOn label={t.next} onGo={onNext} />
            </>
          )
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
  word,
  pic,
  gap,
  again,
  eye,
  slots,
  inputRef,
  sayLabel,
  onSay,
  onAnswer,
  onNext,
}: TypedProps & {
  eye: string;
  /** The lesson's five words, drawn under the title. */
  slots: ReactNode;
  onAnswer: (right: boolean) => void;
}) {
  const dir = useTextDir();
  const typed = useTyped(word, "", inputRef);
  const [wrote, setWrote] = useState<string | null>(null);
  const right = typed.state === "right" || typed.state === "told";
  const finish = (written: string) => {
    const ok = sameWord(word.word, written);
    setWrote(written);
    typed.setState(ok ? "right" : "wrong");
    if (ok) typed.setText(word.word);
    onAnswer(ok);
  };
  const send = () => {
    const written = typed.text.trim();
    if (written) finish(written);
    else typed.focus();
  };
  return (
    <StageFrame eye={again ? t.eyeAgain : <span className={css.exam}>{eye}</span>}>
      {!again && slots && <div className={css.eyeSlots}>{slots}</div>}
      <Up>
        <OnTheLine
          word={word}
          pic={pic}
          gap={gap}
          text={typed.text}
          state={typed.state}
          fixed
          sayLabel={sayLabel}
          onSay={onSay}
          onFocus={typed.focus}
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
        <div className={css.under} dir={dir}>
          <Mean word={word} />
          <p className={css.sub} role="status">
            {wrote === null ? null : right ? (
              again ? (
                t.corrected
              ) : (
                t.fromMemory
              )
            ) : wrote ? (
              <>
                {nearMiss(word.word, wrote) && `${t.oneLetter} `}
                {t.wrote}{" "}
                <s lang="en" dir="ltr">
                  {wrote}
                </s>
              </>
            ) : again ? (
              t.comesSoon
            ) : (
              t.fixLater
            )}
          </p>
        </div>
        {wrote === null ? (
          <TwoWays
            quiet={t.dontRemember}
            onQuiet={() => finish("")}
            main={t.confirm}
            onMain={send}
          />
        ) : (
          typed.state !== "right" && <GoOn label={t.next} onGo={onNext} />
        )}
      </Low>
    </StageFrame>
  );
}
