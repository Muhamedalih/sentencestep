"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Volume2, X } from "lucide-react";

import { draw, type Pic } from "@/data/word-acts/kit";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { splitAroundWord } from "@/lib/passages/text";
import { cn } from "@/lib/utils";
import { playMove, riseIn, type MoveName } from "@/lib/word-acts/moves";

import css from "./stage.module.css";

/** «مسرح هادئ» (permission wordActs): the parts every screen of it is made of. See docs/word-acts.md. */

const keepFocus = (event: { preventDefault: () => void }) => event.preventDefault();
/** After a wrong answer everything moves slower, to be read. */
const SLOW = 0.68;

export function stageClass(serif = false): string {
  return cn("h-app w-full", css.stage, serif && css.serif);
}

export function StageFrame({ children, eye }: { children?: ReactNode; eye?: ReactNode }) {
  return (
    <div className={css.frame}>
      <div className={css.line} />
      {eye && (
        <p className={css.eye} dir="auto">
          {eye}
        </p>
      )}
      {children}
    </div>
  );
}

/** Leave, how far the round is, the screens already played, and the settings. */
export function StageTop({
  href,
  leave,
  segments,
  count,
  onBack = null,
  onForward = null,
  backLabel,
  forwardLabel,
  children,
}: {
  href: string;
  leave: string;
  segments: readonly number[];
  count?: string;
  onBack?: (() => void) | null;
  onForward?: (() => void) | null;
  backLabel?: string;
  forwardLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className={css.top} dir="ltr">
      <Link href={href} className={css.leave} aria-label={leave}>
        <X strokeWidth={2.1} aria-hidden="true" />
      </Link>
      <div className={css.segments} aria-hidden="true">
        {segments.map((share, index) => (
          <i key={index}>
            <u style={{ transform: `scaleX(${share})` }} />
          </i>
        ))}
      </div>
      {count && (
        <span className={css.count}>
          <button
            type="button"
            aria-label={backLabel}
            disabled={!onBack}
            onMouseDown={keepFocus}
            onClick={onBack ?? undefined}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          {count}
          <button
            type="button"
            aria-label={forwardLabel}
            disabled={!onForward}
            onMouseDown={keepFocus}
            onClick={onForward ?? undefined}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </span>
      )}
      {children && <div className={css.tools}>{children}</div>}
    </div>
  );
}

/** Stops whatever is still moving in a picture and plays it from its start; how long it lasts. */
export function playPicture(box: Element | null, pic: Pic, slow = false): number {
  const svg = box?.querySelector("svg");
  if (!svg) return 0;
  svg.getAnimations({ subtree: true }).forEach((one) => one.cancel());
  const ms = pic.play(svg);
  if (!slow) return ms;
  svg.getAnimations({ subtree: true }).forEach((one) => (one.playbackRate = SLOW));
  return ms / SLOW;
}

/** A finished picture. */
export function Picture({ pic, boxRef }: { pic: Pic; boxRef?: React.Ref<HTMLDivElement> }) {
  const html = useMemo(() => ({ __html: draw(pic) }), [pic]);
  return <div ref={boxRef} className={css.pix} dangerouslySetInnerHTML={html} />;
}

/** The letters of a word, each one able to move, at the size that fits the word's place. */
export function Letters({
  text,
  wordRef,
  className,
}: {
  text: string;
  wordRef?: React.RefObject<HTMLSpanElement | null>;
  className?: string;
}) {
  const own = useRef<HTMLSpanElement>(null);
  const ref = wordRef ?? own;
  const ems = useEms(ref, text);
  return (
    <span ref={ref} className={cn(css.act, className)} style={ems} aria-label={text} lang="en">
      {Array.from(text).map((letter, index) => (
        <i key={index} aria-hidden="true">
          {letter}
        </i>
      ))}
    </span>
  );
}

/** How wide the word is in its own ems: the css divides its place by it. */
function useEms(ref: React.RefObject<HTMLElement | null>, text: string): CSSProperties {
  const [ems, setEms] = useState(() => Math.max(1, text.length) * 0.58);
  useLayoutEffect(() => {
    const measure = () => {
      const node = ref.current;
      if (!node) return;
      const size = parseFloat(getComputedStyle(node).fontSize);
      if (size > 0 && node.offsetWidth > 0)
        setEms(Math.round((node.offsetWidth / size) * 100) / 100 + 0.01);
    };
    measure();
    let here = true;
    void document.fonts?.ready.then(() => here && measure());
    return () => {
      here = false;
    };
  }, [ref, text]);
  return { "--ems": ems } as CSSProperties;
}

/**
 * The word standing on the line. It rises in alone; when `acting` turns on its picture comes to stand
 * beside it (the word glides to its new place) and both move: the letters act the meaning, the picture
 * shows it. A tap says the word again and, once it has acted, plays it again.
 */
export function StageWord({
  text,
  pic,
  move,
  acting,
  slow = false,
  onSay,
  sayLabel,
}: {
  text: string;
  pic: Pic | null;
  move: MoveName;
  acting: boolean;
  slow?: boolean;
  onSay?: () => void;
  sayLabel: string;
}) {
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  const placeRef = useRef<HTMLButtonElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  const before = useRef<DOMRect | null>(null);
  const shown = acting && pic !== null;

  useLayoutEffect(() => {
    if (wordRef.current && !still) riseIn(wordRef.current);
  }, [text, still]);

  const act = useCallback(() => {
    if (still) return;
    if (wordRef.current) playMove(wordRef.current, move, slow);
    if (pic) playPicture(picRef.current, pic, slow);
  }, [still, move, slow, pic]);

  const ready = useRef(act);
  ready.current = act;
  useLayoutEffect(() => {
    const place = placeRef.current;
    const from = before.current;
    if (shown && !still && place && from && from.width > 0) {
      const to = place.getBoundingClientRect();
      if (to.width > 0)
        place.animate(
          [
            {
              transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})`,
            },
            { transform: "none" },
          ],
          { duration: 420, easing: "cubic-bezier(.22,.9,.28,1)" },
        );
    }
    if (acting) ready.current();
  }, [acting, shown, still]);
  // Where the word stands now, for the glide when its picture comes.
  useLayoutEffect(() => {
    if (!shown) before.current = placeRef.current?.getBoundingClientRect() ?? null;
  });

  return (
    <div className={cn(css.cast, shown && css.withPic)} dir="ltr">
      {shown && <Picture pic={pic} boxRef={picRef} />}
      <button
        ref={placeRef}
        type="button"
        className={css.word}
        aria-label={`${text}: ${sayLabel}`}
        onMouseDown={keepFocus}
        onClick={() => {
          onSay?.();
          if (acting) act();
        }}
      >
        <Letters text={text} wordRef={wordRef} />
      </button>
    </div>
  );
}

/** Over the line. */
export function Up({ children }: { children: ReactNode }) {
  return <div className={css.up}>{children}</div>;
}
/** Under the line. */
export function Low({ children }: { children?: ReactNode }) {
  return <div className={css.low}>{children}</div>;
}

export function SayButton({
  label,
  onSay,
  big,
}: {
  label: string;
  onSay: () => void;
  big?: "alone" | "over";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onMouseDown={keepFocus}
      onClick={onSay}
      className={big ? cn(css.ear, big === "alone" && css.alone) : css.say}
    >
      <Volume2 aria-hidden="true" />
    </button>
  );
}

/** What the word means, how it sounds, and its speaker. */
export function MeaningRow({
  term,
  dir,
  ipa,
  sayLabel,
  onSay,
}: {
  term: string;
  dir: "rtl" | "ltr";
  ipa?: string | null;
  sayLabel: string;
  onSay: () => void;
}) {
  return (
    <div className={cn(css.meaning, css.come)}>
      <p dir={dir} data-long={term.length > 16 ? "" : undefined}>
        {term}
      </p>
      <div className={css.ipa} dir="ltr">
        {ipa && <span>{ipa}</span>}
        <SayButton label={sayLabel} onSay={onSay} />
      </div>
    </div>
  );
}

/** The sentence the word lives in, the word in the stage's colour; under it, the line that explains it. */
export function Sentence({
  text,
  word,
  note,
  dir,
}: {
  text: string;
  word: string;
  note?: string;
  dir: "rtl" | "ltr";
}) {
  return (
    <div className={cn(css.text, css.come)}>
      <p dir="ltr" lang="en">
        <Marked text={text} word={word} />
      </p>
      {note && <small dir={dir}>{note}</small>}
    </div>
  );
}
export function Marked({ text, word }: { text: string; word: string }) {
  const parts = splitAroundWord(text, word);
  if (!parts) return text;
  return (
    <>
      {parts[0]}
      <b>{parts[1]}</b>
      {parts[2]}
    </>
  );
}

/** The way on; Enter does the same. */
export function GoOn({
  label,
  onGo,
  children,
}: {
  label: string;
  onGo: () => void;
  /** A second, quieter button. */
  children?: ReactNode;
}) {
  useEnterToContinue(true, onGo);
  return (
    <div className={cn(css.go, css.come)}>
      {children}
      <button type="button" className={css.btn} onMouseDown={keepFocus} onClick={onGo}>
        <span dir="auto">{label}</span>
        <kbd aria-hidden="true">Enter</kbd>
      </button>
    </div>
  );
}
export function QuietButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={css.btn} data-quiet="" onClick={onClick}>
      <span dir="auto">{label}</span>
    </button>
  );
}

export interface TileOption {
  key: string;
  label: string;
  /** Shown instead of the label (a question asked in pictures). */
  pic?: Pic | null;
}

/** Up to four answers under the line; the keys 1 to 4 choose too. */
export function Tiles({
  options,
  answer,
  chosen,
  dir,
  onPick,
}: {
  options: readonly TileOption[];
  answer: string;
  chosen: string | null;
  dir: "rtl" | "ltr";
  onPick: (key: string) => void;
}) {
  const live = useRef({ options, chosen, onPick });
  live.current = { options, chosen, onPick };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
      const now = live.current;
      const option = /^[1-4]$/.test(event.key) ? now.options[Number(event.key) - 1] : undefined;
      if (!option || now.chosen !== null) return;
      event.preventDefault();
      now.onPick(option.key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const pictures = options.every((option) => option.pic);
  return (
    <div
      className={cn(css.tiles, css.come, pictures && css.pics)}
      data-n={options.length}
      dir="ltr"
    >
      {options.map((option, index) => {
        const state =
          chosen === null
            ? undefined
            : option.key === answer
              ? "right"
              : option.key === chosen
                ? "wrong"
                : "other";
        return (
          <button
            key={option.key}
            type="button"
            className={css.tile}
            data-s={state}
            data-press=""
            disabled={chosen !== null}
            aria-label={pictures ? String(index + 1) : undefined}
            onMouseDown={keepFocus}
            onClick={() => onPick(option.key)}
          >
            <kbd aria-hidden="true">{index + 1}</kbd>
            {pictures && option.pic ? (
              <Picture pic={option.pic} />
            ) : (
              <span dir={dir}>{option.label}</span>
            )}
            {pictures && state === "right" && (
              <Check className={css.badge} strokeWidth={3} aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}

/** The last page: the words in a row, each acting in its turn, over and over. */
export function StageEnd({
  eyebrow,
  title,
  words,
  children,
}: {
  eyebrow?: string;
  title: string;
  words: readonly {
    id: string;
    text: string;
    meaning: string;
    pic: Pic | null;
    move: MoveName;
    onSay?: () => void;
  }[];
  children: ReactNode;
}) {
  const still = useReducedMotion() ?? false;
  const listRef = useRef<HTMLUListElement>(null);
  const live = useRef(words);
  live.current = words;
  const act = useCallback((index: number) => {
    const row = listRef.current?.children[index];
    const word = live.current[index];
    if (!row || !word) return 0;
    const letters = row.querySelector<HTMLElement>("[data-word]")?.firstElementChild;
    if (letters) playMove(letters as HTMLElement, word.move);
    return word.pic ? playPicture(row, word.pic) : 0;
  }, []);
  useEffect(() => {
    if (still) return;
    let timer = 0;
    let index = 0;
    const next = () => {
      const count = live.current.length;
      if (count === 0) return;
      const ms = document.hidden ? 1000 : act(index);
      index = (index + 1) % count;
      timer = window.setTimeout(next, Math.max(1500, ms + 250));
    };
    timer = window.setTimeout(next, 700);
    return () => window.clearTimeout(timer);
  }, [still, act]);
  return (
    <div className={css.end}>
      <div className={css.head}>
        {eyebrow && <p dir="auto">{eyebrow}</p>}
        <h2 dir="auto">{title}</h2>
      </div>
      <ul
        ref={listRef}
        className={css.cards}
        style={{ "--n": Math.max(1, words.length) } as CSSProperties}
        dir="ltr"
      >
        {words.map((word, index) => (
          <li key={word.id}>
            {word.pic && <Picture pic={word.pic} />}
            <button
              type="button"
              data-word=""
              aria-label={word.text}
              onClick={() => {
                word.onSay?.();
                if (!still) act(index);
              }}
            >
              <Letters text={word.text} />
            </button>
            <small dir="auto">{word.meaning}</small>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

export { css as stageCss, keepFocus };
