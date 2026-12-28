"use client";

import { useState, type RefObject } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import {
  useMatchBoard,
  type MatchProps,
  type TileState,
} from "@/components/words/ladder/match-screen";
import { cn } from "@/lib/utils";
import { pictureChoices } from "@/lib/word-acts/picture-choices";
import { stageStrings } from "@/lib/word-acts/strings";
import type { Acts } from "@/lib/word-acts/use-acts";
import type { LadderCard } from "@/lib/word-ladder/sequence";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

import {
  GoOn,
  Letters,
  Low,
  SayButton,
  StageFrame,
  StageWord,
  Tiles,
  Told,
  Up,
  keepFocus,
  stageCss as css,
  type ScreenProps,
} from "./stage";
import { StageLetters, StageType } from "./stage-spelling";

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
  onSay: () => void;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
  onTyped: (correct: boolean, written: string) => void;
  onNext: () => void;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const t = stageStrings(locale);
  if (card.step === "match") return <StageMatch {...match} eye={label} />;
  const screen: ScreenProps = {
    s,
    word,
    pic: acts.pic(word.id),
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
    return <StageType {...screen} inputRef={inputRef} onTyped={onTyped} onNext={onNext} />;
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

/** The word rises from the line and its picture builds beside it; then what it means, and where it lives. */
function StageMeet({
  s,
  word,
  pic,
  eye,
  onSay,
  next,
  onNext,
}: ScreenProps & { onNext: () => void }) {
  return (
    <StageFrame eye={eye}>
      <Up>
        <StageWord text={word.word} pic={pic} told onSay={onSay} sayLabel={s.listen} />
      </Up>
      <Low>
        <Told s={s} word={word} onSay={onSay} after={900} />
        <GoOn label={next} onGo={onNext} after={1340} />
      </Low>
    </StageFrame>
  );
}

/** The meaning (in words, or every second time in pictures) and the hearing question. */
function StageChoice({
  s,
  word,
  pic,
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
            told={chosen !== null}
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

const stateName = (state: TileState) =>
  state === "idle" ? undefined : state === "wrong" ? "missed" : state === "done" ? "gone" : state;

/** The round's words on the stage, their meanings under the line; a word that is matched changes colour. */
export function StageMatch({ eye, ...props }: MatchProps & { eye: string }) {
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

function MatchWord({
  text,
  state,
  onPick,
  buttonRef,
}: {
  text: string;
  state: TileState;
  onPick: () => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}) {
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
      <Letters text={text} />
    </button>
  );
}
