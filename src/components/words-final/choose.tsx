"use client";

import { useState } from "react";

import {
  GoOn,
  HearMark,
  Low,
  Picture,
  StageFrame,
  Tiles,
  Up,
  stageCss,
  usePictureArrival,
  useSentenceVoice,
  useTextDir,
} from "@/components/word-acts/stage";
import type { Pic } from "@/data/word-acts/kit";
import { cn } from "@/lib/utils";
import type { LadderWord } from "@/lib/word-ladder/types";
import { sameWord } from "@/lib/words-final/memory";
import type { FinalStrings } from "@/lib/words-final/strings";

import css from "./final.module.css";
import { Mean, Missing } from "./typed";

/**
 * An old word that is hard to write, chosen among four in its sentence (permission wordsFinal). A wrong
 * choice is struck and the learner chooses again. Later in the same stop its hard letters are asked; `again`:
 * they were asked already, and it waits for another day.
 */
export function ChooseOld({
  t,
  word,
  choices,
  pic,
  again,
  onSay,
  onWrong,
  onRight,
  onNext,
}: {
  t: FinalStrings;
  word: LadderWord;
  choices: readonly string[];
  pic: Pic | null;
  again: boolean;
  onSay: () => void;
  onWrong: () => void;
  /** `atOnce`: with no wrong choice before it. */
  onRight: (atOnce: boolean) => void;
  onNext: () => void;
}) {
  const dir = useTextDir();
  const answer = choices.find((choice) => sameWord(choice, word.word));
  const [tried, setTried] = useState<readonly string[]>([]);
  const [found, setFound] = useState(false);
  const { picRef, placeRef, replay } = usePictureArrival({ shown: found, pic });
  const voice = useSentenceVoice(word.sentenceAudio);
  const pick = (choice: string) => {
    if (found || tried.includes(choice)) return;
    if (choice === answer) {
      setFound(true);
      onRight(tried.length === 0);
    } else {
      setTried([...tried, choice]);
      onWrong();
    }
  };
  const missed = tried.length > 0;
  return (
    <StageFrame eye={found ? (missed ? t.foundIt : t.knewIt) : missed ? t.notThis : t.eyeChoose}>
      <Up>
        <div
          className={cn(stageCss.cast, css.pick)}
          dir="ltr"
          onClick={() => {
            if (!found) return;
            (voice?.say ?? onSay)();
            replay();
          }}
        >
          {found && pic && <Picture pic={pic} boxRef={picRef} />}
          <div ref={placeRef}>
            <Missing word={word} found={found}>
              {found && voice && <HearMark playing={voice.playing} />}
            </Missing>
          </div>
        </div>
      </Up>
      <Low>
        <div className={css.under} dir={dir}>
          <Mean word={word} />
          {found && word.sentenceMeaning && <p className={css.sub}>{word.sentenceMeaning}</p>}
          {found && <p className={css.sub}>{again ? t.anotherDay : t.comesForLetters}</p>}
        </div>
        {found ? (
          <GoOn label={t.next} onGo={onNext} />
        ) : (
          <div className={css.choices}>
            <Tiles
              options={choices.map((choice) => ({ key: choice, label: choice }))}
              answer={word.word}
              chosen={null}
              tried={tried}
              dir="ltr"
              onPick={pick}
            />
          </div>
        )}
      </Low>
    </StageFrame>
  );
}
