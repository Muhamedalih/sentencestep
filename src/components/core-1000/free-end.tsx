"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import {
  Picture,
  StageFrame,
  StageTop,
  playPicture,
  stageClass,
  stageCss,
  useTextDir,
} from "@/components/word-acts/stage";
import { Hopper, useClimb } from "@/components/word-acts/stage-finish";
import { subscribePopupV2Strings } from "@/lib/billing/subscribe-popup-v2-strings";
import { hasLongWord, hiddenWord } from "@/lib/core-1000/free-end";
import { freeEndStrings } from "@/lib/core-1000/free-end-strings";
import { cn } from "@/lib/utils";
import { stageFinishStrings } from "@/lib/word-acts/finish-strings";
import { useActs } from "@/lib/word-acts/use-acts";
import { ladderStrings } from "@/lib/word-ladder/strings";

import { useCoreMeanings } from "./use-core-meanings";
import { useStageNumber } from "./use-road-strings";
import css from "./free-end.module.css";

interface EndWord {
  id: string;
  word: string;
  ar: string;
}

/** How long each of the next words acts before the one after it. */
const TURN_MS = 3600;
/** «شرارة» stands on the last step a moment, then goes down to the next word. */
const LEAVE_STAIRS_MS = 450;
/** A word's width in its own ems, before anything is measured. */
const emsOf = (word: string, letter: number) =>
  ({ "--ems": Math.max(1, word.length) * letter }) as CSSProperties;

/**
 * The page after the free first station (permission wordsFreeStart), a whole screen of the quiet stage: the
 * station's words on a small staircase, and under it the next words of the stage act one after the other,
 * each with its meaning and only its first letter. The one button opens the subscribe window over the page
 * (UpgradeModalHost takes every press on a link to the plans).
 */
export function FreeStartEnd({
  words,
  learned,
  stage,
  left,
  next,
  price,
  backHref,
}: {
  /** The station's words, in its order. */
  words: readonly EndWord[];
  /** The words known by now: one missed to the end is not. */
  learned: ReadonlySet<string>;
  stage: number;
  /** Words of the stage still to learn. */
  left: number;
  /** The next station's words; empty when the stage has none left. */
  next: readonly EndWord[];
  /** The 6-month plan's price; null: not known. */
  price: string | null;
  backHref: string;
}) {
  const { locale } = useLocale();
  const dir = useTextDir();
  const s = freeEndStrings(locale);
  const t = stageFinishStrings(locale);
  const stageNumber = useStageNumber()(stage);
  const [priceBefore, priceAfter] = s.price.split("{price}");
  const sound = useTypingSoundSettings();
  const still = useReducedMotion() ?? false;
  const shown = useMemo(() => [...words, ...next], [words, next]);
  const acts = useActs(shown, true);
  const gained = words.filter((word) => learned.has(word.id)).length;
  const title = gained > 0 ? t.gained(gained) : t.roundOver;

  const { at, on, settled, picRefs } = useClimb({
    count: words.length,
    still,
    volume: sound.enabled ? sound.volume : 0,
    playStep: (index) => {
      const word = words[index]!;
      const pic = acts.pic(word.id);
      if (pic && learned.has(word.id)) playPicture(picRefs.current[index] ?? null, pic);
    },
  });
  const waiting = next.filter((word) => acts.pic(word.id) !== null);
  const opens = settled && waiting.length > 0;
  const [down, setDown] = useState(false);
  useEffect(() => {
    if (!opens) return;
    const timer = window.setTimeout(() => setDown(true), still ? 0 : LEAVE_STAIRS_MS);
    return () => window.clearTimeout(timer);
  }, [opens, still]);

  return (
    <div className={stageClass()} data-end="">
      <StageTop href={backHref} leave={ladderStrings(locale).back} segments={[]} />
      <StageFrame bare>
        <div className={css.page}>
          <div className={cn(css.say, stageCss.soft)} dir={dir}>
            <h2 style={{ "--chars": title.length } as CSSProperties}>{title}</h2>
            <p>{left > 0 ? s.left(left, stageNumber) : s.stageDone(stageNumber)}</p>
          </div>

          <ol className={css.pile} dir="ltr" data-long={hasLongWord(words) ? "" : undefined}>
            {words.map((word, index) => {
              const pic = acts.pic(word.id);
              return (
                <li
                  key={word.id}
                  className={css.step}
                  style={{ "--i": index } as CSSProperties}
                  data-on={on > index ? "" : undefined}
                  data-lost={learned.has(word.id) ? undefined : ""}
                >
                  {pic && (
                    <div className={css.pic} aria-hidden="true">
                      <Picture
                        pic={pic}
                        boxRef={(node) => {
                          picRefs.current[index] = node;
                        }}
                      />
                    </div>
                  )}
                  <div className={css.riser}>
                    <b lang="en" style={emsOf(word.word, 0.58)}>
                      {word.word}
                    </b>
                  </div>
                  {at === index && !down && (
                    <Hopper first={index === 0} still={still} className={css.hop} />
                  )}
                </li>
              );
            })}
          </ol>

          {waiting.length > 0 && (
            <NextWords
              words={waiting}
              acts={acts}
              ask={s.ask}
              open={opens}
              still={still}
              spark={down}
            />
          )}

          <div className={css.foot}>
            <Link href="/upgrade" prefetch={false} className={css.cta} dir={dir}>
              {s.unlock}
              {price && (
                <small>
                  {priceBefore}
                  <bdi dir="ltr">{price}</bdi>
                  {priceAfter}
                </small>
              )}
            </Link>
            <p className={css.once} dir={dir}>
              {subscribePopupV2Strings(locale).once}
            </p>
            <Link href={backHref} prefetch={false} className={css.back} dir={dir}>
              {s.road}
            </Link>
          </div>
        </div>
      </StageFrame>
    </div>
  );
}

/** The next words, one at a time: the picture acts, the meaning stands under the line, the word stays hidden. */
function NextWords({
  words,
  acts,
  ask,
  open,
  still,
  spark,
}: {
  words: readonly EndWord[];
  acts: ReturnType<typeof useActs>;
  ask: string;
  open: boolean;
  still: boolean;
  /** «شرارة» stands beside the word. */
  spark: boolean;
}) {
  const dir = useTextDir();
  const meanings = useCoreMeanings();
  const picture = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const now = turn % words.length;
  const word = words[now]!;
  const pic = acts.pic(word.id);
  const moves = open && !still;
  useEffect(() => {
    if (!moves) return;
    if (pic) playPicture(picture.current, pic);
    const timer = window.setTimeout(() => setTurn((n) => n + 1), TURN_MS);
    return () => window.clearTimeout(timer);
  }, [moves, turn, pic]);
  const { first, rest } = hiddenWord(word.word);
  const meaning = meanings.ready ? meanings.meaningOf(word) : "";
  const longest = words.reduce(
    (long, one) => (one.word.length > long.length ? one.word : long),
    "",
  );

  return (
    <div className={css.next} data-open={open ? "" : undefined}>
      <p className={css.ask} dir={dir}>
        {ask}
      </p>
      <div className={css.cast} dir="ltr" aria-hidden="true" style={emsOf(longest, 0.6)}>
        {spark && <Hopper first={still} still={still} className={css.hop} />}
        <span key={turn} className={stageCss.soft}>
          {pic && (
            <div className={css.pic}>
              <Picture pic={pic} boxRef={picture} />
            </div>
          )}
          <span className={css.hidden} style={emsOf(word.word, 0.6)}>
            <b lang="en">{first}</b>
            {rest.map((one, index) =>
              one === "letter" ? <i key={index} /> : <b key={index}>{one}</b>,
            )}
          </span>
        </span>
      </div>
      <p
        className={css.meaning}
        dir={meanings.dir}
        style={{ "--chars": Math.max(1, meaning.length) } as CSSProperties}
      >
        {meaning}
      </p>
      {!still && words.length > 1 && (
        <div className={css.dots} aria-hidden="true">
          {words.map((one, index) => (
            <i key={one.id} data-now={index === now ? "" : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}
