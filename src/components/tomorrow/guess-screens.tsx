"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import { useStageSounds } from "@/components/passages/series-stage";
import type { SeriesAsk } from "@/components/passages/series-stage-props";
import { useLocale } from "@/components/providers/locale-provider";
import type { GuessOption } from "@/data/passages/series-guesses";
import { readGuess, writeGuess } from "@/lib/passages/series-guess";
import { recordSeriesGuessAction } from "@/lib/passages/series-guess-actions";
import { dayStepHref } from "@/lib/passages/tomorrow";
import { fetchGuessSharesAction } from "@/lib/passages/tomorrow-actions";
import { tomorrowStrings } from "@/lib/passages/tomorrow-strings";

import { CoveredPicture, Night, nightStyles as styles } from "./night";

/** The chosen answer is seen for a moment before the next screen. */
const PICKED_MS = 650;

/**
 * The end of listening (permission tomorrowPicture), in place of the finish page: the question under the
 * next episode's covered picture; then the sealed guess, what the others guessed, and the first third of
 * the picture, with one way on: writing the scene.
 */
export function GuessScreens({
  userId,
  ask,
  picture,
  fresh,
  result,
  problem,
}: {
  userId: string;
  ask: SeriesAsk;
  picture: string;
  /** Ask even when a guess is already sealed. */
  fresh: boolean;
  result: { right: number; asked: number; words: number };
  /** The save failed: said here, since the finish page is not shown. */
  problem: string | null;
}) {
  const { locale } = useLocale();
  const strings = tomorrowStrings(locale);
  const { thump, bell } = useStageSounds();
  const { guess, place } = ask;
  const [picked, setPicked] = useState<GuessOption | null>(null);
  const [sealed, setSealed] = useState<GuessOption | null>(() => {
    if (fresh) return null;
    const stored = readGuess(userId, guess.after);
    return guess.options.find((option) => option.word === stored?.word) ?? null;
  });
  const [shares, setShares] = useState<number[] | null>(null);
  // Asked for while the question is being read, so the numbers are there when the guess is sealed.
  useEffect(() => {
    let gone = false;
    fetchGuessSharesAction(guess.after)
      .then((answer) => {
        if (!gone) setShares(answer);
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, [guess.after]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = useCallback(
    (option: GuessOption) => {
      setPicked(option);
      writeGuess(userId, guess.after, {
        word: option.word,
        lead: option.lead,
        sealedAt: new Date().toISOString(),
        revealed: false,
      });
      void recordSeriesGuessAction(guess.after, option.word).catch(() => undefined);
      thump();
      timer.current = window.setTimeout(() => setSealed(option), PICKED_MS);
    },
    [guess.after, thump, userId],
  );

  return (
    <Night label={ask.question} tasks={1} place={place}>
      {!sealed ? (
        <>
          <CoveredPicture key="ask" src={picture} shown={0} />
          <h1 className={styles.title}>{ask.question}</h1>
          {ask.questionSupport && (
            <p className={styles.sub} dir="auto">
              {ask.questionSupport}
            </p>
          )}
          <div className={styles.options}>
            {guess.options.map((option) => (
              <button
                key={option.word}
                type="button"
                aria-pressed={picked === option}
                disabled={picked !== null}
                onClick={() => pick(option)}
              >
                <b>{option.label}</b>
                {locale && <span dir="auto">{option.support[locale]}</span>}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <CoveredPicture key="sealed" src={picture} shown={1} small onReveal={bell} />
          <h1 className={styles.title}>{sealed.label}</h1>
          <p className={styles.sub} dir="auto">
            {ask.tomorrow ? strings.sealedTomorrow : strings.sealedNext}
          </p>
          {shares && (
            <div className={styles.shares}>
              {guess.options.map((option, index) => (
                <div key={option.word} data-mine={option.word === sealed.word ? "" : undefined}>
                  <span>{option.label}</span>
                  <u style={{ "--share": `${shares[index]}%` } as CSSProperties} />
                  <span>{shares[index]}%</span>
                </div>
              ))}
            </div>
          )}
          <p className={styles.note} dir="auto">
            {strings.result(result.right, result.asked, result.words)}
          </p>
          {problem && (
            <p className={styles.note} data-tone="bad" role="alert" dir="auto">
              {problem}
            </p>
          )}
          <div className={styles.foot}>
            <Link className={styles.button} href={dayStepHref("scene", guess.after)}>
              <span dir="auto">{strings.toScene}</span>
            </Link>
          </div>
        </>
      )}
    </Night>
  );
}
