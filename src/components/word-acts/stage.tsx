"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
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

import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { draw, type Pic } from "@/data/word-acts/kit";
import { useAudioClip } from "@/hooks/use-audio-clip";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { splitAroundWord } from "@/lib/passages/text";
import { cn } from "@/lib/utils";
import {
  PICTURE_AFTER_GLIDE,
  PICTURE_AFTER_RISE,
  appear,
  glideFrom,
  riseFromLine,
  warmUp,
} from "@/lib/word-acts/calm";
import type { LadderStrings } from "@/lib/word-ladder/strings";
import type { LadderWord } from "@/lib/word-ladder/types";
import { formatIpa } from "@/lib/word-lists-ipa";

import css from "./stage.module.css";

/** «مسرح هادئ» (permission wordActs): the parts every screen of it is made of. See docs/word-acts.md. */

const keepFocus = (event: { preventDefault: () => void }) => event.preventDefault();
/** After a wrong answer everything moves slower, to be read. */
const SLOW = 0.68;

export function stageClass(serif = false): string {
  return cn("h-app w-full", css.stage, serif && css.serif);
}

export function StageFrame({
  children,
  eye,
  bare = false,
}: {
  children?: ReactNode;
  eye?: ReactNode;
  /** The screen draws its own lines. */
  bare?: boolean;
}) {
  return (
    <div className={css.frame}>
      {!bare && <div className={css.line} />}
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
  small = 0,
  toned = false,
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
  /** The first segments are short marks of their own: done, the one now (any share under 1), or to come. */
  small?: number;
  /** In the stage's colour. */
  toned?: boolean;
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
      <div
        className={css.segments}
        data-thin={segments.length > 8 ? "" : undefined}
        data-toned={toned ? "" : undefined}
        aria-hidden="true"
      >
        {segments.map((share, index) => (
          <i
            key={index}
            data-small={index >= small ? undefined : share > 0 && share < 1 ? "now" : ""}
          >
            <u style={{ transform: `scaleX(${index < small ? Math.ceil(share) : share})` }} />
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

/**
 * A finished picture. Some are drawn as their movement begins (the eye of "see" is closed) and only the
 * movement finishes them, so a picture that stands still is set to the end of it. Playing starts it afresh.
 */
export function Picture({ pic, boxRef }: { pic: Pic; boxRef?: React.Ref<HTMLDivElement> }) {
  const html = useMemo(() => ({ __html: draw(pic) }), [pic]);
  const own = useRef<HTMLDivElement>(null);
  useImperativeHandle(boxRef, () => own.current!, []);
  useLayoutEffect(() => {
    playPicture(own.current, pic);
    const svg = own.current?.querySelector("svg");
    svg?.getAnimations({ subtree: true }).forEach((one) => one.finish());
  }, [pic, html]);
  return <div ref={own} className={css.pix} dangerouslySetInnerHTML={html} />;
}

/** The letters of a word at the size that fits the word's place. */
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
    <span
      ref={ref}
      className={cn(css.act, className)}
      style={{ "--ems": ems } as CSSProperties}
      aria-label={text}
      lang="en"
    >
      {Array.from(text).map((letter, index) => (
        <i key={index} aria-hidden="true">
          {letter}
        </i>
      ))}
    </span>
  );
}

/** How wide the word is in its own ems: the css divides its place by it. */
export function useEms(ref: React.RefObject<HTMLElement | null>, text: string): number {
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
  return ems;
}

/**
 * Brings the picture to the word when `shown` turns on. A word that stood alone until then glides aside,
 * whole, and the picture appears and builds itself; when both are there from the start, the picture begins
 * a moment after the word has started to rise.
 */
export function usePictureArrival({
  shown,
  pic,
  slow = false,
}: {
  shown: boolean;
  pic: Pic | null;
  slow?: boolean;
}) {
  const still = useReducedMotion() ?? false;
  const placeRef = useRef<HTMLDivElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  // Where the word stands before its picture comes; null when they come together.
  const from = useRef<DOMRect | null>(null);
  useLayoutEffect(() => {
    const place = placeRef.current;
    if (shown || !place) return;
    const measure = () => (from.current = place.getBoundingClientRect());
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(place);
    return () => watch.disconnect();
  }, [shown]);
  useLayoutEffect(() => {
    if (!shown || still) return;
    const place = placeRef.current;
    const box = picRef.current;
    const glides = place !== null && from.current !== null;
    if (glides) glideFrom(place, from.current!);
    if (!box || !pic) return;
    box.style.opacity = "0";
    const timer = window.setTimeout(
      () => {
        box.style.opacity = "";
        appear(box);
        playPicture(box, pic, slow);
      },
      glides ? PICTURE_AFTER_GLIDE : PICTURE_AFTER_RISE,
    );
    return () => {
      window.clearTimeout(timer);
      box.style.opacity = "";
    };
  }, [shown, still, pic, slow]);
  const replay = useCallback(() => {
    if (!still && pic) playPicture(picRef.current, pic);
  }, [still, pic]);
  return { placeRef, picRef, replay };
}

/**
 * The word standing on the line. It comes up from behind the line, whole, and stays. When `told` turns on
 * its picture comes to stand beside it (at once when the word is told from the start, else the word glides
 * aside for it); a word without a picture warms up in colour. A tap says the word and plays its picture again.
 */
export function StageWord({
  text,
  pic,
  told,
  slow = false,
  onSay,
  sayLabel,
}: {
  text: string;
  pic: Pic | null;
  told: boolean;
  slow?: boolean;
  onSay?: () => void;
  sayLabel: string;
}) {
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  const shown = told && pic !== null;
  const { placeRef, picRef, replay } = usePictureArrival({ shown, pic, slow });

  useLayoutEffect(() => {
    if (wordRef.current && !still) riseFromLine(wordRef.current);
  }, [text, still]);
  const plain = told && pic === null;
  useEffect(() => {
    if (plain && !still && wordRef.current) warmUp(wordRef.current);
  }, [plain, still]);

  return (
    <div className={cn(css.cast, shown && css.withPic)} dir="ltr">
      {shown && <Picture pic={pic} boxRef={picRef} />}
      <div ref={placeRef} className={css.word}>
        <button
          type="button"
          aria-label={`${text}: ${sayLabel}`}
          onMouseDown={keepFocus}
          onClick={() => {
            onSay?.();
            if (shown) replay();
          }}
        >
          <Letters text={text} wordRef={wordRef} />
        </button>
      </div>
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

/** What is under the line appears where it stands, one thing after the other. */
const softAfter = (after: number | null) =>
  after === null ? undefined : ({ "--after": `${after}ms` } as CSSProperties);

/** What the word means, how it sounds, and its speaker. */
export function MeaningRow({
  term,
  dir,
  ipa,
  sayLabel,
  onSay,
  after = 0,
  quiet = false,
}: {
  term: string;
  dir: "rtl" | "ltr";
  ipa?: string | null;
  /** Its sound in letters keeps its place but is not shown yet. */
  quiet?: boolean;
  sayLabel: string;
  onSay: () => void;
  /** Milliseconds before it appears; null = it is there already. */
  after?: number | null;
}) {
  return (
    <div className={cn(css.meaning, after !== null && css.soft)} style={softAfter(after)}>
      <p dir={dir} data-long={term.length > 16 ? "" : undefined}>
        {term}
      </p>
      <div className={css.ipa} dir="ltr">
        {ipa && <span data-quiet={quiet ? "" : undefined}>{ipa}</span>}
        <SayButton label={sayLabel} onSay={onSay} />
      </div>
    </div>
  );
}

/** The breath between a word and its sentence. */
const SENTENCE_AFTER = 380;

/** Whether the word of the card now on screen has been said to its end; `listen` goes to what says it. */
export function useWordSaid(card: string) {
  const [saidAt, setSaidAt] = useState<string | null>(null);
  return {
    wordSaid: saidAt === card,
    listen: { onBeforePlay: () => setSaidAt(null), onEnded: () => setSaidAt(card) },
  };
}

/** Says a word's sentence, at the learner's own speed; null when it has no recording (permission wordSentences). */
export function useSentenceVoice(url: string | undefined) {
  const { speedMultiplier } = usePronunciationSettings();
  const { play, status } = useAudioClip(url, { shared: true });
  const say = useCallback(() => play(undefined, speedMultiplier), [play, speedMultiplier]);
  return url ? { say, playing: status === "playing" } : null;
}

/** Ends a sentence that can be heard; it never goes down to a line of its own. */
export function HearMark({ playing }: { playing: boolean }) {
  return (
    <>
      {"\u2060"}
      <Volume2 className={css.hear} data-playing={playing ? "" : undefined} aria-hidden="true" />
    </>
  );
}

/**
 * The sentence the word lives in, the word in the stage's colour; under it, what it says in the learner's
 * language, else the line that explains the word. A recorded sentence is said by a tap, and by itself once,
 * after the word, where the word is met.
 */
export function Sentence({
  s,
  word,
  dir,
  after,
  wordSaid,
}: {
  s: LadderStrings;
  word: LadderWord;
  dir: "rtl" | "ltr";
  after: number;
  /** Given where the word is met: whether it has been said, so that its sentence may follow. */
  wordSaid?: boolean;
}) {
  const url = word.sentenceAudio;
  const voice = useSentenceVoice(url);
  const say = voice?.say;
  const followed = useRef(false);
  useEffect(() => {
    if (!wordSaid || !say || followed.current) return;
    const timer = window.setTimeout(() => {
      followed.current = true;
      say();
    }, SENTENCE_AFTER);
    return () => window.clearTimeout(timer);
  }, [wordSaid, say]);
  const follows = wordSaid !== undefined;
  useEffect(() => {
    if (!follows || !url) return;
    const early = new Audio();
    early.preload = "auto";
    early.src = url;
  }, [follows, url]);

  const text = <Marked text={word.sentence} word={word.word} />;
  const note = word.sentenceMeaning ?? word.definition;
  return (
    <div className={cn(css.text, css.soft)} style={softAfter(after)}>
      {voice ? (
        <button
          type="button"
          dir="ltr"
          lang="en"
          aria-label={`${word.sentence} ${s.listen}`}
          onMouseDown={keepFocus}
          onClick={voice.say}
        >
          {text}
          <HearMark playing={voice.playing} />
        </button>
      ) : (
        <p dir="ltr" lang="en">
          {text}
        </p>
      )}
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

/**
 * The direction a line in the learner's language is read in. The site's own arrangement stays left to right
 * in Arabic too (useLocale().dir), but an Arabic line that opens with a number or closes with a stop needs its own.
 */
export function useTextDir(): "rtl" | "ltr" {
  return useLocale().locale === "ar" ? "rtl" : "ltr";
}

/** What every screen of a words round is given. */
export interface ScreenProps {
  s: LadderStrings;
  word: LadderWord;
  pic: Pic | null;
  /** What the screen asks. */
  eye: string;
  /** Says the word in this step's voice. */
  onSay: () => void;
  /** The label of the way on. */
  next: string;
}

/** The word's meaning, sound and sentence, once it has been met or written. */
export function Told({
  s,
  word,
  onSay,
  after,
  wordSaid,
}: Pick<ScreenProps, "s" | "word" | "onSay"> & { after: number; wordSaid?: boolean }) {
  const dir = useTextDir();
  return (
    <>
      <MeaningRow
        term={word.term}
        dir={dir}
        ipa={formatIpa(word.ipa)}
        sayLabel={s.listen}
        onSay={onSay}
        after={after}
      />
      <Sentence s={s} word={word} dir={dir} after={after + 220} wordSaid={wordSaid} />
    </>
  );
}

/** The way on; Enter does the same. */
export function GoOn({ label, onGo, after }: { label: string; onGo: () => void; after?: number }) {
  useEnterToContinue(true, onGo);
  return (
    <div
      className={cn(css.go, after === undefined ? css.come : css.soft)}
      style={softAfter(after ?? null)}
    >
      <button type="button" className={css.btn} onMouseDown={keepFocus} onClick={onGo}>
        <span dir="auto">{label}</span>
        <kbd aria-hidden="true">Enter</kbd>
      </button>
    </div>
  );
}

export interface TileOption {
  key: string;
  label: string;
  /** Stands over the label (a question asked in pictures): few pictures say their word alone. */
  pic?: Pic | null;
}

const NONE_TRIED: readonly string[] = [];

/** Up to four answers under the line; the keys 1 to 4 choose too. */
export function Tiles({
  options,
  answer,
  chosen,
  tried = NONE_TRIED,
  dir,
  onPick,
}: {
  options: readonly TileOption[];
  answer: string;
  chosen: string | null;
  /** Wrong ones picked already, where the learner picks until it is right. */
  tried?: readonly string[];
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
  // The longest word of all the answers: they share one size, at which it stays inside its tile.
  const chars = Math.max(
    ...options.flatMap((option) => option.label.split(/\s+/).map((piece) => piece.length)),
  );
  const longest = Math.max(...options.map((option) => option.label.length));
  return (
    <div
      className={cn(css.tiles, css.come, pictures && css.pics)}
      style={{ "--chars": chars } as CSSProperties}
      data-n={options.length}
      data-long={!pictures && chars > 14 ? "" : undefined}
      data-small={pictures && longest > 14 ? "" : undefined}
      dir="ltr"
    >
      {options.map((option, index) => {
        const state =
          chosen === null
            ? tried.includes(option.key)
              ? "wrong"
              : undefined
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
            disabled={chosen !== null || state === "wrong"}
            onMouseDown={keepFocus}
            onClick={() => onPick(option.key)}
          >
            <kbd aria-hidden="true">{index + 1}</kbd>
            {pictures && option.pic ? (
              <>
                <Picture pic={option.pic} />
                <small dir={dir}>
                  <span>{option.label}</span>
                </small>
              </>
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

/** The scene's last page: its words appear one after the other and stay. A tap says one. */
export function StageEnd({
  eyebrow,
  title,
  words,
  children,
}: {
  eyebrow?: string;
  title: string;
  words: readonly { id: string; text: string; meaning: string; onSay: () => void }[];
  children: ReactNode;
}) {
  // Long words on a laptop: a little smaller, so they stand in two rows and not in three.
  const letters = words.reduce((sum, word) => sum + word.text.length, 0);
  return (
    <div className={css.end}>
      <div className={css.head}>
        {eyebrow && <p dir="auto">{eyebrow}</p>}
        <h2 dir="auto">{title}</h2>
      </div>
      <ul className={css.cards} data-long={letters > 40 ? "" : undefined} dir="ltr">
        {words.map((word, index) => (
          <li key={word.id} className={css.soft} style={softAfter(300 + index * 160)}>
            <button type="button" aria-label={word.text} onClick={word.onSay}>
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
