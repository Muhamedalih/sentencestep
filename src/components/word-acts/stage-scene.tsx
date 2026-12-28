"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import type { MatchProps } from "@/components/words/ladder/match-screen";
import { StageMatch } from "@/components/word-acts/stage-match";
import { cn } from "@/lib/utils";
import { appear } from "@/lib/word-acts/calm";
import { stageStrings } from "@/lib/word-acts/strings";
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
 * «ختام المشهد» on the quiet stage (permission sceneActs): the scene's own line over its word, the word warming
 * up in colour once it is answered, and at the end the words of the scene.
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
              told={view.chosen !== null}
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
            <Blank card={view.card} full={view.chosen !== null} />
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
        <StageMatch key={view.key} {...view.match} eye={t.match} next={t.next} />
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

/** The scene's line, big, with the word missing; once picked, the word appears in its place. */
function Blank({ card, full }: { card: SceneWordCard; full: boolean }) {
  const { dir } = useLocale();
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (full && !still && wordRef.current) appear(wordRef.current, 700);
  }, [full, still]);
  const [before, after = ""] = card.blanked.split(BLANK_TOKEN);
  return (
    <div>
      <p
        className={cn(css.quote, css.big, css.come)}
        data-long={card.blanked.length > 200 ? "most" : card.blanked.length > 110 ? "" : undefined}
        dir="ltr"
        lang="en"
      >
        {before}
        <span ref={wordRef} className={css.gap} data-full={full ? "" : undefined}>
          {full ? card.word.word : <>&nbsp;</>}
        </span>
        {after}
        <small className={css.hint} dir={dir}>
          {card.word.term}
        </small>
      </p>
    </div>
  );
}
