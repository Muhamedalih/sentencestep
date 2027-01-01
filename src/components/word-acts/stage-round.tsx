"use client";

import { useState, type RefObject } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import type { MatchProps } from "@/components/words/ladder/match-screen";
import { pictureChoices } from "@/lib/word-acts/picture-choices";
import { stageStrings } from "@/lib/word-acts/strings";
import type { Acts } from "@/lib/word-acts/use-acts";
import type { LadderCard } from "@/lib/word-ladder/sequence";
import { ladderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

import {
  GoOn,
  Low,
  SayButton,
  StageFrame,
  StageWord,
  Tiles,
  Told,
  Up,
  stageCss as css,
  type ScreenProps,
} from "./stage";
import { StageMatch } from "./stage-match";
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
  wordSaid,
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
  /** The word has been said to its end (useWordSaid). */
  wordSaid: boolean;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
  onTyped: (correct: boolean, written: string) => void;
  onNext: () => void;
}) {
  const { locale } = useLocale();
  const s = ladderStrings(locale);
  const t = stageStrings(locale);
  if (card.step === "match")
    return <StageMatch {...match} eye={label} next={last ? t.finish : t.next} picOf={acts.pic} />;
  const screen: ScreenProps = {
    s,
    word,
    pic: acts.pic(word.id),
    eye: label,
    onSay,
    next: last ? t.finish : t.next,
  };
  if (card.step === "meet")
    return <StageMeet {...screen} next={t.gotIt} wordSaid={wordSaid} onNext={onNext} />;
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
  wordSaid,
  onNext,
}: ScreenProps & { wordSaid: boolean; onNext: () => void }) {
  return (
    <StageFrame eye={eye}>
      <Up>
        <StageWord text={word.word} pic={pic} told onSay={onSay} sayLabel={s.listen} />
      </Up>
      <Low>
        <Told s={s} word={word} onSay={onSay} after={900} wordSaid={wordSaid} />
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
