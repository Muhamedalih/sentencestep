"use client";

import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import type { MatchProps } from "@/components/words/ladder/match-screen";
import { StageMatch } from "@/components/word-acts/stage-round";
import { cn } from "@/lib/utils";
import { playMove, type MoveName } from "@/lib/word-acts/moves";
import { stageStrings } from "@/lib/word-acts/strings";
import { useActs } from "@/lib/word-acts/use-acts";
import type { SceneWordCard } from "@/lib/today/scene";
import { sceneCalmStrings } from "@/lib/today/scene-calm-strings";
import { sceneStrings } from "@/lib/today/scene-strings";
import { BLANK_TOKEN } from "@/types/word-lists";

import {
  GoOn,
  Low,
  Marked,
  StageEnd,
  StageFrame,
  StageTop,
  StageWord,
  Tiles,
  Up,
  stageClass,
  stageCss as css,
} from "./stage";

/** What the scene's close shows now; its rules (what comes back, what is recorded) stay in SceneWordsCalm. */
export type SceneStageView =
  | {
      kind: "meet";
      key: string;
      card: SceneWordCard;
      choices: SceneWordCard[];
      /** The word id chosen, or null. */
      chosen: string | null;
      onChoose: (wordId: string) => void;
      onNext: () => void;
    }
  | {
      kind: "pick";
      key: string;
      card: SceneWordCard;
      choices: SceneWordCard[];
      chosen: string | null;
      onChoose: (wordId: string) => void;
      onNext: () => void;
    }
  | { kind: "match"; key: string; match: MatchProps }
  | { kind: "close"; key: string; onNext: () => void }
  | null;

/**
 * «ختام المشهد» on the quiet stage (permission wordActs): the scene's own line over its word, the word acting
 * out its meaning once it is answered, and at the end the words of the scene, each acting in its turn.
 */
export function SceneStage({
  cards,
  progress,
  view,
  onSay,
}: {
  cards: SceneWordCard[];
  progress: readonly number[];
  view: SceneStageView;
  onSay: (card: SceneWordCard) => void;
}) {
  const { locale, dir } = useLocale();
  const s = sceneCalmStrings(locale);
  const t = stageStrings(locale);
  const words = useMemo(() => cards.map((card) => card.word), [cards]);
  const acts = useActs(words, true);

  return (
    <div className={stageClass(true)} data-end={view?.kind === "close" ? "" : undefined}>
      <StageTop
        href="/learn"
        leave={sceneStrings(locale).exit}
        segments={progress.map((share) => Math.min(1, share))}
      />
      {view?.kind === "meet" && (
        <StageFrame key={view.key} eye={t.pickMeaning}>
          <Up>
            <p className={css.quote} dir="ltr" lang="en">
              <Marked text={view.card.word.sentence} word={view.card.word.word} />
            </p>
            <StageWord
              text={view.card.word.word}
              pic={null}
              move={acts.move(view.card.word.word)}
              acting={view.chosen !== null}
              slow={view.chosen !== null && !sameMeaning(view.choices, view.chosen, view.card)}
              onSay={() => onSay(view.card)}
              sayLabel={s.listen}
            />
          </Up>
          <Low>
            <Tiles
              options={view.choices.map((card) => ({ key: card.word.id, label: card.word.term }))}
              answer={view.card.word.id}
              chosen={view.chosen}
              dir={dir}
              onPick={view.onChoose}
            />
            {view.chosen !== null && <GoOn label={t.next} onGo={view.onNext} />}
          </Low>
        </StageFrame>
      )}
      {view?.kind === "pick" && (
        <StageFrame key={view.key} eye={t.pickWord}>
          <Up>
            <Blank
              card={view.card}
              full={view.chosen !== null}
              slow={view.chosen !== null && view.chosen !== view.card.word.id}
              move={acts.move(view.card.word.word)}
            />
          </Up>
          <Low>
            <Tiles
              options={view.choices.map((card) => ({ key: card.word.id, label: card.word.word }))}
              answer={view.card.word.id}
              chosen={view.chosen}
              dir="ltr"
              onPick={view.onChoose}
            />
            {view.chosen !== null && <GoOn label={t.next} onGo={view.onNext} />}
          </Low>
        </StageFrame>
      )}
      {view?.kind === "match" && (
        <StageMatch key={view.key} {...view.match} eye={t.match} acts={acts} />
      )}
      {view?.kind === "close" && (
        <StageFrame key={view.key}>
          <StageEnd
            eyebrow={s.title}
            title={t.sceneDone}
            words={cards.map((card) => ({
              id: card.word.id,
              text: card.word.word,
              meaning: card.word.term,
              pic: null,
              move: acts.move(card.word.word),
              onSay: () => onSay(card),
            }))}
          >
            <GoOn label={t.goOn} onGo={view.onNext} />
          </StageEnd>
        </StageFrame>
      )}
      {view === null && <StageFrame />}
    </div>
  );
}

function sameMeaning(choices: SceneWordCard[], chosen: string, card: SceneWordCard) {
  const one = choices.find((choice) => choice.word.id === chosen);
  return one?.word.term.trim() === card.word.term.trim();
}

/** The scene's line, big, with the word missing; once picked, the word stands in its place and acts there. */
function Blank({
  card,
  full,
  slow,
  move,
}: {
  card: SceneWordCard;
  full: boolean;
  slow: boolean;
  move: MoveName;
}) {
  const { dir } = useLocale();
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (full && !still && wordRef.current) playMove(wordRef.current, move, slow);
  }, [full, still, move, slow]);
  const [before, after = ""] = card.blanked.split(BLANK_TOKEN);
  return (
    <div>
      <p
        className={cn(css.quote, css.big, css.come)}
        data-long={card.blanked.length > 110 ? "" : undefined}
        dir="ltr"
        lang="en"
      >
        {before}
        <span ref={wordRef} className={css.gap} data-full={full ? "" : undefined}>
          {full ? (
            Array.from(card.word.word).map((letter, index) => <i key={index}>{letter}</i>)
          ) : (
            <i>&nbsp;</i>
          )}
        </span>
        {after}
        <small className={css.hint} dir={dir}>
          {card.word.term}
        </small>
      </p>
    </div>
  );
}
