"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";

import { SharedInput } from "@/components/learning/shared-input";
import { useLocale } from "@/components/providers/locale-provider";
import type { FinishRun } from "@/components/words/ladder/ladder-finish";
import { useSpeakWord } from "@/components/words/ladder/ladder-finish-fan";
import {
  useMatchBoard,
  type MatchProps,
  type TileState,
} from "@/components/words/ladder/match-screen";
import { useLetterTiles } from "@/components/words/ladder/use-letter-tiles";
import type { Pic } from "@/data/word-acts/kit";
import { useWordTypingEngine } from "@/hooks/use-word-typing-engine";
import { useAnnounceLessonFinished } from "@/lib/billing/lesson-finished";
import { topicName, wordsFinished } from "@/lib/billing/words-result";
import { glowStrings } from "@/components/glow-finish/strings";
import { cn } from "@/lib/utils";
import { playMove, type MoveName } from "@/lib/word-acts/moves";
import { pictureChoices } from "@/lib/word-acts/picture-choices";
import { stageStrings } from "@/lib/word-acts/strings";
import type { Acts } from "@/lib/word-acts/use-acts";
import type { LadderCard } from "@/lib/word-ladder/sequence";
import { ladderStrings, type LadderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";
import { formatIpa } from "@/lib/word-lists-ipa";

import {
  GoOn,
  Letters,
  Low,
  MeaningRow,
  Picture,
  QuietButton,
  SayButton,
  Sentence,
  StageEnd,
  StageFrame,
  StageWord,
  Tiles,
  Up,
  keepFocus,
  stageCss as css,
} from "./stage";

/** The word stands alone for a moment before its picture and meaning come. */
const ALONE_MS = 620;

interface ScreenProps {
  s: LadderStrings;
  word: LadderWord;
  pic: Pic | null;
  move: MoveName;
  /** What the screen asks. */
  eye: string;
  /** Says the word in this step's voice. */
  onSay: () => void;
  /** The label of the way on. */
  next: string;
}

/**
 * One screen of a words round on the quiet stage. The round itself (its order, what a miss does, what is
 * recorded) stays in LadderRound; every screen here goes on only when the learner says so.
 */
export function StageScreen({
  card,
  word,
  words,
  acts,
  label,
  asksPictures,
  seed,
  last,
  match,
  inputRef,
  willReturn,
  onSay,
  onAnswered,
  onSettled,
  onTyped,
  onNext,
}: {
  card: LadderCard;
  word: LadderWord;
  words: LadderWord[];
  acts: Acts;
  label: string;
  /** The meaning is asked in pictures, when the round's words have them. */
  asksPictures: boolean;
  seed: string;
  last: boolean;
  match: MatchProps;
  inputRef: RefObject<HTMLInputElement | null>;
  /** After a miss the word comes back a few screens later. */
  willReturn: boolean;
  onSay: () => void;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
  onTyped: (correct: boolean, written: string) => void;
  onNext: () => void;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const t = stageStrings(locale);
  if (card.step === "match") return <StageMatch {...match} eye={label} acts={acts} />;
  const screen: ScreenProps = {
    s,
    word,
    pic: acts.pic(word.id),
    move: acts.move(word.word),
    eye: label,
    onSay,
    next: last ? t.finish : t.next,
  };
  if (card.step === "meet") return <StageMeet {...screen} next={t.gotIt} onNext={onNext} />;
  if (card.step === "letters")
    return (
      <StageLetters
        {...screen}
        seed={`${seed}:${card.wordId}:${card.tries}`}
        onAnswered={onAnswered}
        onSettled={onSettled}
      />
    );
  if (card.step === "type")
    return (
      <StageType
        {...screen}
        inputRef={inputRef}
        willReturn={willReturn}
        onTyped={onTyped}
        onNext={onNext}
      />
    );
  return (
    <StageChoice
      {...screen}
      kind={card.step}
      words={words}
      acts={asksPictures ? acts : null}
      seed={`${seed}:${card.wordId}`}
      onAnswered={onAnswered}
      onSettled={onSettled}
    />
  );
}

/** The word's meaning, sound and sentence, once it has been met or written. */
function Told({ s, word, onSay }: Pick<ScreenProps, "s" | "word" | "onSay">) {
  const { dir } = useLocale();
  return (
    <>
      <MeaningRow
        term={word.term}
        dir={dir}
        ipa={formatIpa(word.ipa)}
        sayLabel={s.listen}
        onSay={onSay}
      />
      <Sentence text={word.sentence} word={word.word} note={word.definition} dir={dir} />
    </>
  );
}

function StageMeet({
  s,
  word,
  pic,
  move,
  eye,
  onSay,
  next,
  onNext,
}: ScreenProps & { onNext: () => void }) {
  const still = useReducedMotion() ?? false;
  const [acting, setActing] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setActing(true), still ? 0 : ALONE_MS);
    return () => window.clearTimeout(timer);
  }, [still]);
  return (
    <StageFrame eye={eye}>
      <Up>
        <StageWord
          text={word.word}
          pic={pic}
          move={move}
          acting={acting}
          onSay={onSay}
          sayLabel={s.listen}
        />
      </Up>
      <Low>
        {acting && (
          <>
            <Told s={s} word={word} onSay={onSay} />
            <GoOn label={next} onGo={onNext} />
          </>
        )}
      </Low>
    </StageFrame>
  );
}

/** The meaning (in words, or every second time in pictures) and the hearing question. */
function StageChoice({
  s,
  word,
  pic,
  move,
  eye,
  onSay,
  next,
  kind,
  words,
  acts,
  seed,
  onAnswered,
  onSettled,
}: ScreenProps & {
  kind: "meaning" | "listen";
  words: LadderWord[];
  /** Null = never in pictures. */
  acts: Acts | null;
  seed: string;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
}) {
  const { dir, locale } = useLocale();
  // Decided once, as the screen opens: a picture that arrives late never changes the question.
  const [pictures] = useState(() =>
    acts && kind === "meaning" ? pictureChoices(word, words, acts.pic, seed) : null,
  );
  const [chosen, setChosen] = useState<string | null>(null);
  const answer = pictures ? word.id : kind === "meaning" ? word.term : word.word;
  const options = pictures
    ? pictures.map((one) => ({ key: one.word.id, label: one.word.term, pic: one.pic }))
    : (kind === "meaning" ? word.meaningOptions : word.spellingOptions).map((label) => ({
        key: label,
        label,
      }));
  const right = chosen === answer;
  return (
    <StageFrame eye={pictures ? stageStrings(locale).pickPicture : eye}>
      <Up>
        {kind === "listen" && chosen === null ? (
          <div className={css.cast}>
            <SayButton label={s.listen} onSay={onSay} big="alone" />
          </div>
        ) : (
          <StageWord
            text={word.word}
            pic={pic}
            move={move}
            acting={chosen !== null}
            slow={!right}
            onSay={onSay}
            sayLabel={s.listen}
          />
        )}
      </Up>
      <Low>
        <Tiles
          options={options}
          answer={answer}
          chosen={chosen}
          dir={kind === "meaning" ? dir : "ltr"}
          onPick={(key) => {
            if (chosen !== null) return;
            setChosen(key);
            onAnswered(key === answer);
          }}
        />
        {chosen !== null && <GoOn label={next} onGo={() => onSettled(right)} />}
      </Low>
    </StageFrame>
  );
}

/** How long a wrong spelling stays before the right one takes its place. */
const WRONG_SPELLING_MS = 800;

/** The meaning and the picture are there; the word is put together on the line, by taps or the keyboard. */
function StageLetters({
  s,
  word,
  pic,
  move,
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
  const { dir } = useLocale();
  const { tiles, placed, result, place, remove, small } = useLetterTiles({
    word,
    seed,
    onAnswered,
    onSettled,
    waits: true,
  });
  const [told, setTold] = useState(false);
  useEffect(() => {
    if (result === null) return;
    const timer = window.setTimeout(
      () => setTold(true),
      result === "right" ? 0 : WRONG_SPELLING_MS,
    );
    return () => window.clearTimeout(timer);
  }, [result]);
  return (
    <StageFrame eye={eye}>
      <Up>
        <SpellingStage
          word={word}
          pic={pic}
          move={move}
          told={told}
          slow={result === "wrong"}
          onSay={onSay}
          sayLabel={s.listen}
          shake={result === "wrong"}
          slots={tiles.map((_, slot) => {
            const tile = placed[slot];
            if (tile === undefined) return null;
            const letter = tiles[tile]!;
            return slot === 0 && word.word[0] !== small[0] ? letter.toUpperCase() : letter;
          })}
          onSlot={remove}
        />
      </Up>
      <Low>
        {told ? (
          <>
            <Told s={s} word={word} onSay={onSay} />
            <GoOn label={next} onGo={() => onSettled(result === "right")} />
          </>
        ) : (
          <>
            <MeaningRow term={word.term} dir={dir} sayLabel={s.listen} onSay={onSay} />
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
          </>
        )}
      </Low>
    </StageFrame>
  );
}

/** The picture with the word being written beside it; once told, the word itself acts there. */
function SpellingStage({
  word,
  pic,
  move,
  told,
  slow,
  shake,
  slots,
  onSlot,
  onSay,
  sayLabel,
}: {
  word: LadderWord;
  pic: Pic | null;
  move: MoveName;
  told: boolean;
  slow: boolean;
  shake: boolean;
  /** The letters so far; null where none is yet. */
  slots: (string | null)[];
  onSlot: (slot: number) => void;
  onSay: () => void;
  sayLabel: string;
}) {
  if (told)
    return (
      <StageWord
        text={word.word}
        pic={pic}
        move={move}
        acting
        slow={slow}
        onSay={onSay}
        sayLabel={sayLabel}
      />
    );
  const next = slots.indexOf(null);
  return (
    <div className={cn(css.cast, pic && css.withPic)} dir="ltr">
      {pic && <Picture pic={pic} />}
      <div className={css.word}>
        <span
          className={cn(css.act, shake && css.shake)}
          style={{ "--ems": Math.max(slots.length * 0.62, 1.4) } as React.CSSProperties}
          lang="en"
        >
          {slots.map((letter, slot) =>
            letter === null ? (
              <span key={slot} className={css.dash} data-next={slot === next ? "" : undefined} />
            ) : (
              <i
                key={slot}
                role="button"
                aria-label={letter}
                data-wrong={shake ? "" : undefined}
                onMouseDown={keepFocus}
                onClick={() => onSlot(slot)}
              >
                {letter}
              </i>
            ),
          )}
        </span>
      </div>
    </div>
  );
}
/** Only its sound: the word is typed on the line. Its picture, meaning and sentence come after. */
function StageType({
  s,
  word,
  pic,
  move,
  eye,
  onSay,
  next,
  inputRef,
  willReturn,
  onTyped,
  onNext,
}: ScreenProps & {
  inputRef: RefObject<HTMLInputElement | null>;
  willReturn: boolean;
  onTyped: (correct: boolean, written: string) => void;
  onNext: () => void;
}) {
  const [told, setTold] = useState<{ right: boolean; written: string } | null>(null);
  const written = useRef("");
  const onResult = useCallback(
    (right: boolean) => {
      const text = written.current.trim().slice(0, 40);
      setTold({ right, written: text });
      onTyped(right, text);
    },
    [onTyped],
  );
  const engine = useWordTypingEngine({
    target: word.word,
    resetKey: word.id,
    onResult,
    correctDelayMs: 240,
    incorrectDelayMs: 760,
    inputRef,
  });
  if (engine.typed) written.current = engine.typed;
  if (told)
    return (
      <StageFrame
        eye={
          told.right ? (
            eye
          ) : (
            <>
              {s.youTyped("")} <bdi dir="ltr">{told.written && <s>{told.written}</s>}</bdi>
              {willReturn && ` · ${s.comesBackOnce}`}
            </>
          )
        }
      >
        <Up>
          <StageWord
            text={word.word}
            pic={pic}
            move={move}
            acting
            slow={!told.right}
            onSay={onSay}
            sayLabel={s.listen}
          />
        </Up>
        <Low>
          <Told s={s} word={word} onSay={onSay} />
          <GoOn label={next} onGo={onNext} />
        </Low>
      </StageFrame>
    );
  const target = word.word.toLowerCase();
  return (
    <StageFrame eye={eye}>
      <Up>
        <div className={cn(css.cast, css.typing)} dir="ltr" onClick={engine.focus}>
          <SayButton label={s.listen} onSay={onSay} big="over" />
          <span
            className={cn(css.act, engine.status === "incorrect" && css.shake)}
            style={
              {
                "--ems": Math.max(engine.typed.length * 0.62, 3.4),
              } as React.CSSProperties
            }
            lang="en"
          >
            {Array.from(engine.typed).map((letter, index) => (
              <i
                key={index}
                data-right={
                  engine.status === "correct" ||
                  (engine.status === "incorrect" && letter.toLowerCase() === target[index])
                    ? ""
                    : undefined
                }
                data-wrong={
                  engine.status === "incorrect" && letter.toLowerCase() !== target[index]
                    ? ""
                    : undefined
                }
              >
                {letter}
              </i>
            ))}
            {engine.status === "pending" && <span className={css.caret} />}
          </span>
        </div>
      </Up>
      <SharedInput
        inputRef={engine.inputRef}
        value={engine.typed}
        onChange={engine.handleChange}
        onKeyDown={engine.handleKeyDown}
        onPaste={engine.handlePaste}
        dir="ltr"
        enterKeyHint="done"
        aria-label={eye}
      />
    </StageFrame>
  );
}

const stateName = (state: TileState) =>
  state === "idle" ? undefined : state === "wrong" ? "missed" : state === "done" ? "gone" : state;

/** The round's words on the stage, their meanings under the line; a word that is matched acts. */
export function StageMatch({ eye, acts, ...props }: MatchProps & { eye: string; acts: Acts }) {
  const { dir } = useLocale();
  const { meanings, stateOf, pickWord, pickMeaning, wordRefs, meaningRefs } = useMatchBoard(props);
  return (
    <StageFrame eye={eye}>
      <Up>
        <div className={css.five} dir="ltr">
          {props.words.map((word) => (
            <MatchWord
              key={word.id}
              text={word.word}
              move={acts.move(word.word)}
              state={stateOf(word.id, "word")}
              onPick={() => pickWord(word)}
              buttonRef={(node) => {
                if (node) wordRefs.current.set(word.id, node);
                else wordRefs.current.delete(word.id);
              }}
            />
          ))}
        </div>
      </Up>
      <Low>
        <div className={cn(css.tiles, css.meanings)} data-n={meanings.length} dir="ltr">
          {meanings.map((word) => {
            const state = stateOf(word.id, "meaning");
            return (
              <button
                key={word.id}
                ref={(node) => {
                  if (node) meaningRefs.current.set(word.id, node);
                  else meaningRefs.current.delete(word.id);
                }}
                type="button"
                className={css.tile}
                data-s={stateName(state)}
                data-press=""
                disabled={state === "done"}
                aria-pressed={state === "picked"}
                onMouseDown={keepFocus}
                onClick={() => pickMeaning(word)}
              >
                <span dir={dir}>{word.term}</span>
              </button>
            );
          })}
        </div>
      </Low>
    </StageFrame>
  );
}

export function MatchWord({
  text,
  move,
  state,
  onPick,
  buttonRef,
}: {
  text: string;
  move: MoveName;
  state: TileState;
  onPick: () => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}) {
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (state === "right" && !still && wordRef.current) playMove(wordRef.current, move);
  }, [state, move, still]);
  return (
    <button
      ref={buttonRef}
      type="button"
      data-s={stateName(state)}
      disabled={state === "done"}
      aria-pressed={state === "picked"}
      onMouseDown={keepFocus}
      onClick={onPick}
    >
      <Letters text={text} wordRef={wordRef} />
    </button>
  );
}

/** The page after a round: its words, each acting in its turn, and the way on. */
export function StageRoundEnd({
  words,
  runs,
  acts,
  number,
  done,
  total,
  title,
  supportTitle,
  bankFeed,
  voiceId,
  hasNext,
  onNext,
  onExam,
  mixed,
}: {
  words: LadderWord[];
  runs: Record<string, FinishRun>;
  acts: Acts;
  number: number;
  done: number;
  total: number;
  title: string;
  supportTitle?: string;
  bankFeed: boolean;
  voiceId: string | null;
  hasNext: boolean;
  /** The next round, or back when there is none. */
  onNext: () => void;
  /** Null = no exam (one word opened from the list). */
  onExam: (() => void) | null;
  mixed: boolean;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const { speak } = useSpeakWord(voiceId);
  const right = words.filter((word) => runs[word.id]?.typedRight).length;
  const after = Math.min(total, done + right);
  // The subscribe pop-up may open a moment later: it says this result.
  useAnnounceLessonFinished(
    true,
    wordsFinished({
      title: topicName({ title, supportTitle }, locale),
      done: after,
      total,
      mixed,
    }),
  );
  const shown = useMemo(
    () =>
      words.slice(0, 5).map((word) => ({
        id: word.id,
        text: word.word,
        meaning: word.term,
        pic: acts.pic(word.id),
        move: acts.move(word.word),
        onSay: () => void speak(word),
      })),
    [words, acts, speak],
  );
  return (
    <StageFrame>
      <StageEnd
        eyebrow={
          mixed
            ? bankFeed
              ? s.savedToWords
              : s.savedProgress
            : `${after} ${s.savedOf(total, title)}`
        }
        title={
          !mixed && total > 0 && after >= total
            ? glowStrings(locale).topicDone.replace("{title}", title)
            : right === words.length
              ? s.passedIn(title)
              : s.roundOver(number)
        }
        words={shown}
      >
        <GoOn label={hasNext ? s.newRound : s.done} onGo={onNext}>
          {onExam && <QuietButton label={s.exam} onClick={onExam} />}
        </GoOn>
      </StageEnd>
    </StageFrame>
  );
}
