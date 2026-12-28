"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

import { SharedInput } from "@/components/learning/shared-input";
import { useLocale } from "@/components/providers/locale-provider";
import { useLetterTiles } from "@/components/words/ladder/use-letter-tiles";
import { useWordTypingEngine } from "@/hooks/use-word-typing-engine";
import { cn } from "@/lib/utils";
import { isWhole, readSpelling, slipOf, type LetterOp } from "@/lib/word-acts/spelling";
import { stageStrings } from "@/lib/word-acts/strings";
import { formatIpa } from "@/lib/word-lists-ipa";

import {
  GoOn,
  Low,
  MeaningRow,
  Picture,
  SayButton,
  Sentence,
  StageFrame,
  Told,
  Up,
  keepFocus,
  playPicture,
  stageCss as css,
  useEms,
  usePictureArrival,
  useTextDir,
  type ScreenProps,
} from "./stage";

/**
 * The two written steps of a round on the quiet stage: the word put together from its letters, and the word
 * typed from its sound. The word never leaves its place: when it is finished its right letters turn green,
 * a wrong one turns red and stays long enough to be read, the right one takes its place, and only then the
 * picture, the meaning and the sentence come. The times are the approved mock-up's.
 */

/** A right word: its letters turn green one after the other. */
const RIGHT_MS = 1150;
const LETTER_MS = 45;
/** A wrong one: how long the mistake is shown, and when the corrected word is told. */
const FIX_MS = 1500;
const FIXED_MS = 3000;
/** The last letter is seen before the word is judged. */
const JUDGE_MS = 200;

/** "writing", then "seen" (what is right and wrong), "fixed" (corrected in place) and "told". */
export type Phase = "writing" | "seen" | "fixed" | "told";

/** Walks a finished word through its phases. `onFixed`: the right letters are taking their places now. */
export function useSpellingPhase(
  ops: readonly LetterOp[] | null,
  onFixed: () => void,
  /** How long a right word is seen before it is told. */
  rightMs = RIGHT_MS,
): Phase {
  const [phase, setPhase] = useState<Phase>("writing");
  const fixed = useRef(onFixed);
  fixed.current = onFixed;
  useEffect(() => {
    if (!ops) return;
    const right = slipOf(ops) === null;
    const timers = [window.setTimeout(() => setPhase("seen"), 20)];
    if (!right)
      timers.push(
        window.setTimeout(() => {
          setPhase("fixed");
          fixed.current();
        }, FIX_MS),
      );
    timers.push(window.setTimeout(() => setPhase("told"), right ? rightMs : FIXED_MS));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [ops, rightMs]);
  return phase;
}

/** Puts letters into a sentence where it has {a} (the word's own) and {b} (what was written). */
function withLetters(text: string, a: string, b: string): ReactNode {
  return text.split(/(\{[ab]\})/).map((part, index) =>
    part === "{a}" || part === "{b}" ? (
      <bdi key={index} dir="ltr" className={css.ch}>
        {part === "{a}" ? a : b}
      </bdi>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Over the stage: what was written, and the one thing that was wrong with it. */
export function SlipLine({ ops }: { ops: readonly LetterOp[] }) {
  const { locale } = useLocale();
  const dir = useTextDir();
  const t = stageStrings(locale);
  const slip = slipOf(ops);
  if (!slip)
    return (
      <span className={cn(css.slip, css.soft)} data-ok="" dir={dir}>
        <Check strokeWidth={3} aria-hidden="true" />
        <span>{t.allRight}</span>
      </span>
    );
  return (
    <span className={cn(css.slip, css.soft)} dir={dir} role="status">
      <span>{t.wrote}</span>
      <bdi dir="ltr" lang="en" className={css.wrote}>
        {ops.map((op, index) =>
          op.kind === "right" ? op.letter : <u key={index}>{op.written || "_"}</u>,
        )}
      </bdi>
      {!isWhole(ops) && (
        <>
          <i aria-hidden="true" />
          <span>
            {slip.kind === "swap"
              ? withLetters(t.slipSwap, slip.letter, slip.written)
              : slip.kind === "missing"
                ? withLetters(t.slipMissing, slip.letter, "")
                : slip.kind === "extra"
                  ? withLetters(t.slipExtra, "", slip.written)
                  : t.slipMany(slip.count)}
          </span>
        </>
      )}
    </span>
  );
}

/**
 * The word on the line, from its first letter to its correction: `children` while it is being written, then
 * the letters themselves. One element from the start to the end, so nothing ever vanishes.
 */
export function WrittenWord({
  className,
  text,
  written,
  ops,
  phase,
  slots = false,
  placeRef,
  onTap,
  children,
}: {
  className?: string;
  text: string;
  written: string;
  ops: readonly LetterOp[] | null;
  phase: Phase;
  /** Every letter has a dash waiting for it. */
  slots?: boolean;
  placeRef: RefObject<HTMLDivElement | null>;
  onTap: () => void;
  children: ReactNode;
}) {
  const probe = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const own = useEms(probe, text);
  // The size is the finished word's from the first letter on; only something longer makes it smaller.
  const [long, setLong] = useState(0);
  useLayoutEffect(() => {
    const node = wordRef.current;
    if (!node || phase !== "writing") return;
    const ems = node.offsetWidth / parseFloat(getComputedStyle(node).fontSize);
    if (Number.isFinite(ems)) setLong(ems);
  }, [written, phase]);
  const base = Math.max(own, slots ? text.length * 0.51 : 0) + 0.12;
  const ems = phase === "told" ? own : Math.max(base, long);

  // Each corrected place is as wide as the letter it shows, in ems, so it follows the word's size.
  const cells = useRef(new Map<number, HTMLElement>());
  useLayoutEffect(() => {
    const node = wordRef.current;
    if (!ops || !node) return;
    const size = parseFloat(getComputedStyle(node).fontSize);
    const now = phase === "writing" || phase === "seen" ? 0 : 1;
    cells.current.forEach((cell) => {
      const letter = cell.children[now] as HTMLElement | undefined;
      if (letter && size > 0) cell.style.width = `${letter.offsetWidth / size}em`;
    });
  }, [ops, phase]);

  return (
    <div ref={placeRef} className={cn(css.word, className)} onClick={onTap}>
      <span
        ref={wordRef}
        className={cn(
          css.act,
          phase === "seen" && css.seen,
          phase === "fixed" && cn(css.seen, css.fixed),
          phase === "told" && css.fixed,
        )}
        style={{ "--ems": ems } as CSSProperties}
        lang="en"
        aria-label={ops ? text : undefined}
      >
        {ops
          ? ops.map((op, index) =>
              op.kind === "right" ? (
                <i
                  key={index}
                  className={css.k}
                  aria-hidden="true"
                  style={
                    phase === "told" ? undefined : { transitionDelay: `${index * LETTER_MS}ms` }
                  }
                >
                  {op.letter}
                </i>
              ) : (
                <i
                  key={index}
                  className={css.c}
                  data-whole={isWhole(ops) ? "" : undefined}
                  aria-hidden="true"
                  ref={(node) => {
                    if (node) cells.current.set(index, node);
                    else cells.current.delete(index);
                  }}
                >
                  {/* A missing letter keeps an empty mark there, or the place would stand off the line. */}
                  <u>{op.written || "\u200b"}</u>
                  <b>{op.letter}</b>
                </i>
              ),
            )
          : children}
      </span>
      <span ref={probe} className={cn(css.act, css.probe)} aria-hidden="true">
        {Array.from(text).map((letter, index) => (
          <i key={index}>{letter}</i>
        ))}
      </span>
    </div>
  );
}

/** The meaning and the picture are there; the word is put together on the line, by taps or the keyboard. */
export function StageLetters({
  s,
  word,
  pic,
  eye,
  onSay,
  next,
  seed,
  onAnswered,
  onSettled,
}: ScreenProps & {
  seed: string;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
}) {
  const dir = useTextDir();
  const still = useReducedMotion() ?? false;
  const { tiles, placed, result, place, remove, small } = useLetterTiles({
    word,
    seed,
    onAnswered,
    onSettled,
    waits: true,
  });
  const letters = placed.map((tile, slot) =>
    slot === 0 && word.word[0] !== small[0] ? tiles[tile]!.toUpperCase() : tiles[tile]!,
  );
  const written = letters.join("");
  const ops = useJudged(result === null ? null : written, word.word);
  const phase = useSpellingPhase(ops, onSay);
  const told = phase === "told";
  const placeRef = useRef<HTMLDivElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  // The picture plays as the question opens, and again with the finished word.
  useEffect(() => {
    if (pic && !still) playPicture(picRef.current, pic);
  }, [pic, still, told]);
  return (
    <StageFrame eye={ops ? <SlipLine ops={ops} /> : eye}>
      <Up>
        <div className={cn(css.cast, pic && css.withPic)} dir="ltr">
          {pic && <Picture pic={pic} boxRef={picRef} />}
          <WrittenWord
            text={word.word}
            written={written}
            ops={ops}
            phase={phase}
            slots
            placeRef={placeRef}
            onTap={() => {
              if (!told) return;
              onSay();
              if (pic && !still) playPicture(picRef.current, pic);
            }}
          >
            {tiles.map((_, slot) =>
              slot < letters.length ? (
                <i
                  key={slot}
                  role="button"
                  aria-label={letters[slot]}
                  onMouseDown={keepFocus}
                  onClick={() => remove(slot)}
                >
                  {letters[slot]}
                </i>
              ) : (
                <span
                  key={slot}
                  className={css.dash}
                  data-next={slot === letters.length ? "" : undefined}
                />
              ),
            )}
          </WrittenWord>
        </div>
      </Up>
      <Low>
        <MeaningRow
          term={word.term}
          dir={dir}
          ipa={formatIpa(word.ipa)}
          quiet={!told}
          sayLabel={s.listen}
          onSay={onSay}
          after={null}
        />
        {told ? (
          <>
            <Sentence
              text={word.sentence}
              word={word.word}
              note={word.definition}
              dir={dir}
              after={0}
            />
            <GoOn label={next} onGo={() => onSettled(result === "right")} after={220} />
          </>
        ) : (
          <div
            className={cn(css.letters, css.come)}
            data-many={tiles.length > 10 ? "" : undefined}
            dir="ltr"
          >
            {tiles.map((letter, index) => (
              <button
                key={index}
                type="button"
                disabled={placed.includes(index) || result !== null}
                data-press=""
                onMouseDown={keepFocus}
                onClick={() => place(index)}
              >
                {letter}
              </button>
            ))}
          </div>
        )}
      </Low>
    </StageFrame>
  );
}

/** What was written, compared with the word, a moment after its last letter. */
export function useJudged(written: string | null, word: string): readonly LetterOp[] | null {
  const [judged, setJudged] = useState(false);
  const done = written !== null;
  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => setJudged(true), JUDGE_MS);
    return () => window.clearTimeout(timer);
  }, [done]);
  return useMemo(
    () => (judged && written !== null ? readSpelling(word, written) : null),
    [judged, written, word],
  );
}

/** Only its sound: the word is typed on the line. Its picture, meaning and sentence come after. */
export function StageType({
  s,
  word,
  pic,
  eye,
  onSay,
  next,
  inputRef,
  onTyped,
  onNext,
}: ScreenProps & {
  inputRef: RefObject<HTMLInputElement | null>;
  onTyped: (correct: boolean, written: string) => void;
  onNext: () => void;
}) {
  // The engine empties itself after a wrong word; what was written is kept here.
  const [done, setDone] = useState<string | null>(null);
  const last = useRef("");
  const onResult = useCallback(
    (right: boolean) => {
      const text = last.current.trim().slice(0, 40);
      setDone(text);
      onTyped(right, text);
    },
    [onTyped],
  );
  const engine = useWordTypingEngine({
    target: word.word,
    resetKey: word.id,
    onResult,
    correctDelayMs: 0,
    incorrectDelayMs: 0,
    inputRef,
  });
  if (done === null && engine.typed) last.current = engine.typed;
  const written = done ?? engine.typed;
  const ops = useJudged(done, word.word);
  const phase = useSpellingPhase(ops, onSay);
  const told = phase === "told";
  const { placeRef, picRef, replay } = usePictureArrival({ shown: told, pic });
  return (
    <StageFrame eye={ops ? <SlipLine ops={ops} /> : eye}>
      <Up>
        <div
          className={cn(css.cast, told ? pic && css.withPic : css.typing)}
          dir="ltr"
          onClick={told ? undefined : engine.focus}
        >
          {told ? (
            pic && <Picture key="picture" pic={pic} boxRef={picRef} />
          ) : (
            <SayButton key="ear" label={s.listen} onSay={onSay} big="over" />
          )}
          <WrittenWord
            key="word"
            text={word.word}
            written={written}
            ops={ops}
            phase={phase}
            placeRef={placeRef}
            onTap={() => {
              if (!told) return;
              onSay();
              replay();
            }}
          >
            {Array.from(written).map((letter, index) => (
              <i key={index}>{letter}</i>
            ))}
            {done === null && <span className={css.caret} />}
          </WrittenWord>
        </div>
      </Up>
      {told ? (
        <Low>
          <Told s={s} word={word} onSay={onSay} after={500} />
          <GoOn label={next} onGo={onNext} after={940} />
        </Low>
      ) : (
        // It stays until the word is told, so a phone's keyboard does not close over the correction.
        <SharedInput
          inputRef={engine.inputRef}
          value={written}
          onChange={done === null ? engine.handleChange : ignore}
          onKeyDown={done === null ? engine.handleKeyDown : undefined}
          onPaste={engine.handlePaste}
          dir="ltr"
          enterKeyHint="done"
          aria-label={eye}
        />
      )}
    </StageFrame>
  );
}

const ignore = () => {};
