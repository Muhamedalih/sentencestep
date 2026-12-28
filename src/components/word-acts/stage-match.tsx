"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";
import { useMatchBoard, type MatchProps } from "@/components/words/ladder/match-screen";
import type { Pic } from "@/data/word-acts/kit";
import { cn } from "@/lib/utils";
import { appear, crossTo, stepAside } from "@/lib/word-acts/calm";
import { stageStrings } from "@/lib/word-acts/strings";
import type { Acts } from "@/lib/word-acts/use-acts";

import {
  GoOn,
  Letters,
  Low,
  Picture,
  StageFrame,
  keepFocus,
  playPicture,
  stageCss as css,
  useTextDir,
} from "./stage";

/**
 * From a right pair to its line closing and to its picture; sooner when the meaning stands in the word's row
 * already. Then, from the last pair to the way on. The approved mock-up's own values
 * (reports/words-match-stage-2026-12-28).
 */
const CLOSES = { across: 520, inPlace: 160 };
const PICTURE = { across: 660, inPlace: 300 };
const COMPLETE = 1500;

/** A meaning, or one word of it, that needs smaller letters to stay on its half of the line. */
const isLong = (term: string) =>
  term.length > 26 || term.split(/\s+/).some((piece) => piece.length > 13);

type Joined = "right" | "home" | "pictured";

/**
 * «الخط يكتمل»: every word stands on a line that is cut in its middle, the shuffled meanings on the other
 * halves. The right meaning crosses over to its word's row, the line closes and the word's picture builds
 * itself where the cut was. The finished board stays until the learner goes on.
 */
export function StageMatch({
  eye,
  next,
  picOf,
  ...props
}: MatchProps & {
  eye: string;
  next: string;
  /** Left out where the words have no pictures: a small tick stands in the cut. */
  picOf?: Acts["pic"];
}) {
  const { locale } = useLocale();
  const t = stageStrings(locale);
  const dir = useTextDir();
  const still = useReducedMotion() ?? false;
  const { words } = props;
  const [joined, setJoined] = useState<Readonly<Record<string, Joined>>>({});
  const [complete, setComplete] = useState(false);

  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const board = useMatchBoard(
    {
      ...props,
      onPair: (right, wordId, from) => {
        if (right) join(wordId);
        props.onPair(right, wordId, from);
      },
    },
    true,
  );
  const { stateOf, pickWord, pickMeaning, wordRefs, meaningRefs } = board;

  // Which meaning stands in which row; a right one changes places with the one in its word's row.
  const [rows, setRows] = useState(() => board.meanings.map((word) => word.id));
  const moves = useRef<{ id: string; from: DOMRect; crosses: boolean }[]>([]);
  const moving = useRef(new Map<string, Animation>());
  useLayoutEffect(() => {
    for (const { id, from, crosses } of moves.current) {
      const node = meaningRefs.current.get(id);
      moving.current.get(id)?.cancel();
      if (node) moving.current.set(id, (crosses ? crossTo : stepAside)(node, from));
    }
    moves.current = [];
  }, [rows, meaningRefs]);

  function join(id: string) {
    const row = words.findIndex((word) => word.id === id);
    const was = rows.indexOf(id);
    const other = rows[row];
    const across = row !== was && other !== undefined;
    if (across) {
      if (!still)
        moves.current = [id, other].flatMap((one) => {
          const from = meaningRefs.current.get(one)?.getBoundingClientRect();
          return from ? [{ id: one, from, crosses: one === id }] : [];
        });
      setRows(rows.map((one) => (one === id ? other : one === other ? id : one)));
    }
    const say = (state: Joined) => setJoined((before) => ({ ...before, [id]: state }));
    say(still ? "pictured" : "right");
    if (!still) {
      const pace = across ? "across" : "inPlace";
      later(() => say("home"), CLOSES[pace]);
      later(() => say("pictured"), PICTURE[pace]);
    }
    const all = words.every((word) => word.id === id || joined[word.id]);
    if (all) later(() => setComplete(true), COMPLETE);
  }

  const half = (id: string, side: "word" | "meaning") => {
    const own = joined[id];
    const state = stateOf(id, side);
    return {
      type: "button" as const,
      "data-s": own
        ? own === "right"
          ? "right"
          : "home"
        : state === "picked"
          ? "picked"
          : state === "wrong"
            ? "missed"
            : undefined,
      disabled: own !== undefined,
      "aria-pressed": state === "picked",
      onMouseDown: keepFocus,
    };
  };
  // Without a picture in the round (German, some topics) the cut is narrower and the long words get its room.
  const plain = !picOf || words.every((word) => !picOf(word.id));
  const inRow = (row: number) => ({ "--r": row }) as CSSProperties;

  return (
    <StageFrame
      bare
      eye={
        complete ? (
          <span key="complete" className={css.soft}>
            {t.matched}
          </span>
        ) : (
          eye
        )
      }
    >
      <div className={cn(css.join, plain && css.plain)} dir="ltr">
        <div style={{ "--n": words.length } as CSSProperties}>
          {words.map((word, row) => {
            const own = joined[word.id];
            const pic = picOf?.(word.id) ?? null;
            return (
              <div
                key={word.id}
                className={css.cut}
                data-closed={own && own !== "right" ? "" : undefined}
                style={inRow(row)}
              >
                {own === "pictured" &&
                  (pic ? (
                    <CutPicture pic={pic} still={still} />
                  ) : (
                    <Check className={css.tick} strokeWidth={2.6} aria-hidden="true" />
                  ))}
              </div>
            );
          })}
          {words.map((word, row) => (
            <button
              key={word.id}
              ref={(node) => {
                if (node) wordRefs.current.set(word.id, node);
                else wordRefs.current.delete(word.id);
              }}
              {...half(word.id, "word")}
              className={cn(css.half, css.ofWord)}
              style={inRow(row)}
              onClick={() => pickWord(word)}
            >
              <Letters text={word.word} />
            </button>
          ))}
          {board.meanings.map((word) => (
            <button
              key={word.id}
              ref={(node) => {
                if (node) meaningRefs.current.set(word.id, node);
                else meaningRefs.current.delete(word.id);
              }}
              {...half(word.id, "meaning")}
              className={cn(css.half, css.ofMeaning)}
              data-long={isLong(word.term) ? "" : undefined}
              style={inRow(rows.indexOf(word.id))}
              onClick={() => pickMeaning(word)}
            >
              <span dir={dir} lang={locale ?? undefined}>
                {word.term}
              </span>
            </button>
          ))}
        </div>
      </div>
      {complete && (
        <Low>
          <GoOn label={next} onGo={props.onDone} after={0} />
        </Low>
      )}
    </StageFrame>
  );
}

/** The word's picture where the cut was: it appears and builds itself once. */
function CutPicture({ pic, still }: { pic: Pic; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (still || !box.current) return;
    appear(box.current);
    playPicture(box.current, pic);
  }, [pic, still]);
  return <Picture pic={pic} boxRef={box} />;
}
