"use client";

import { EditableField } from "@/components/learning/editable-field";
import { SharedInput } from "@/components/learning/shared-input";
import { PressedKey, WordMeaning } from "@/components/lesson-look/word-meaning";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Volume2 } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type CSSProperties,
  type RefObject,
} from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { easeOut } from "@/lib/motion";
import {
  GLYPH_HIDDEN,
  GLYPH_PEEK_OUT,
  GLYPH_SHOWN,
  PEEK_LIT_CLASS,
  peekInTransition,
  peekOutTransition,
} from "@/lib/peek-glyph";
import { getCurrentWordIndex, tokenize } from "@/lib/typing";
import type { LetterState } from "@/lib/typing";
import { cn } from "@/lib/utils";

const NBSP = " ";

const REPEAT_CLICK_DETAIL_THRESHOLD = 1;

interface TypingTextProps {
  target: string;
  typed: string;
  letterStates: LetterState[];
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onPaste: (event: ClipboardEvent<HTMLInputElement>) => void;
  reducedMotion?: boolean;
  className?: string;
  textClassName?: string;
  /** Admin -> Fonts' per-section font-family override (see resolveSectionFontFamily), applied as an inline style since the value is only known at request time — undefined (the default) leaves textClassName's own font untouched. */
  textStyle?: CSSProperties;
  /** Pronounces a single clicked word (see use-speech.ts) — never restarts or affects the full-sentence audio. Also receives the word's index (position among non-space tokens) — additive, every existing caller already only reads the first argument. */
  onWordClick?: (word: string, index: number) => void;
  /**
   * Hides `target`'s real characters at every position the learner hasn't
   * confirmed yet (letterStates "current" and "pending" render as a blank
   * tick instead of the real glyph) — for Word Lists' fill-in-the-blank gap
   * (see VocabularySentence), where the whole point is that the answer
   * isn't visible before it's typed. Every other lesson mode leaves this
   * off and keeps today's always-visible-target rendering unchanged.
   */
  obscureUntyped?: boolean;
  /** The actual (possibly wrong) character the learner just typed at `letterStates`' error index — shown instead of target's own letter so a mistake reveals what was typed, never the hidden answer. Only read when obscureUntyped is set. */
  errorChar?: string | null;
  /**
   * Book Reading's word-by-word translation gloss (Book Reading Experience
   * Enhancements, addition 1) — aligned by index to `target`'s non-space
   * word tokens, same shape/order as BookSentence.supportWordTranslations.
   * Purely additive and opt-in: absent for every other caller (normal/
   * stories/conversation typing, mistake review), which keeps every word
   * click there exactly as instant and side-effect-free as it already was.
   * When present, a single click also reveals that word's translation in a
   * small popover (a second click of the same word closes it again), and
   * double-click becomes available to toggle a highlight on the word.
   */
  wordTranslations?: { en: string; text: string }[];
  /** The support locale's writing direction, for the translation popover's own text (see WordTranslationPopover) — never used to flip the English sentence itself, which stays LTR unconditionally. Only meaningful when wordTranslations is set. */
  translationDir?: "rtl" | "ltr";
  /**
   * Story Vocabulary feature (see src/lib/content/story-vocabulary.ts) —
   * word indices (into `target`'s non-space tokens, same indexing as
   * wordTranslations) to mark with a subtle, always-on dotted underline as
   * "a useful word from this story." Deliberately independent of
   * wordTranslations/enableWordHighlight (Book Reading's click-to-reveal
   * and toggle-highlight): this is a passive, non-interactive cue, not a
   * click target, and never changes onWordClick's pronunciation behavior.
   * Purely additive and opt-in — every other caller leaves this unset and
   * renders exactly as before.
   */
  targetVocabularyIndices?: ReadonlySet<number>;
  /**
   * Personal word cards: word indices (same indexing as targetVocabularyIndices)
   * that are worth saving to the learner's deck — marked with a slightly
   * stronger dotted underline than the Stories vocabulary cue so it is easy
   * to see which words carry a save star. Passive, like targetVocabularyIndices.
   */
  savableWordIndices?: ReadonlySet<number>;
  /**
   * Enables double-click-to-highlight (addition 3) for every word in this
   * sentence, independent of whether `wordTranslations` has data for any
   * given word — highlighting is a Book Reading feature, not a translation
   * feature, and most sentences across the library have no word-level gloss
   * yet. Gating double-click on `wordTranslations` instead (an earlier
   * version of this component did exactly that) silently disabled
   * highlighting everywhere except the handful of sentences with word-level
   * data, which is not what "double-click any word to highlight it" means.
   * Still scoped to Book Reading only: every other caller leaves this unset
   * and keeps double-click completely inert, exactly as before.
   */
  enableWordHighlight?: boolean;
  /** Whether to show the moving per-character/per-word typing-progress underline — true (default) for every live typing screen. Book Reading's read-only page-preview rendering (a sentence the learner isn't actively typing, just browsing to) sets this false: there is no "current" position to indicate there. */
  showTypingCursor?: boolean;
  /** Disables the underlying (invisible) input and skips autoFocus — Book Reading's read-only page-preview rendering, so navigating pages never steals focus or accepts keystrokes for a sentence that isn't the active one. */
  disabled?: boolean;
  /**
   * Separately from `disabled`: whether the input should grab focus on
   * mount at all. Defaults true (today's unconditional autoFocus behavior,
   * unchanged for every caller that doesn't pass this). Applied via a
   * client-only `useEffect` calling `inputRef.current.focus()` below,
   * deliberately NOT the native `autoFocus` JSX/HTML attribute: that
   * attribute gets baked into the server-rendered HTML and is honored by
   * the browser's own parser the instant it reads the markup — BEFORE
   * React ever hydrates or any client-side "is this actually a phone"
   * check can run. Since the server can never know the real viewport
   * width, it always rendered `autofocus` present, which is what popped a
   * real phone's soft keyboard open immediately even while
   * TapToStartOverlay (gated on that same client-only check) was still
   * showing on top of it — the two were never actually in sync, no matter
   * how `autoFocus` here was computed. A `useEffect` only ever runs on the
   * client, after hydration, once the real viewport is known, which is
   * what actually closes that gap. Normal/Stories' mobile "tap to start"
   * gate (see LessonSession's `hasStarted`) passes this false for the very
   * first sentence of a session; the overlay's own tap calls
   * `inputRef.current?.focus()` directly instead (a real user gesture),
   * which is what actually opens the keyboard once the learner asks for it.
   */
  autoFocus?: boolean;
  /**
   * Fix Your Mistakes' red-letter hint (addition — see MistakeReviewSentence):
   * every character index within `target` the learner previously got wrong,
   * shown in the same red used for an active typing mistake. Only ever
   * applied while that position's own letterState is still "pending" or
   * "current" — the instant it's typed (state becomes "correct", or briefly
   * "error" on a fresh wrong keystroke, which is already red) this stops
   * doing anything, so a completed word reads with exactly the same styling
   * as any other completed word, with no separate reset needed. Absent for
   * every other caller, which keeps them completely unaffected.
   */
  highlightIndexes?: ReadonlySet<number> | null;
  /** Extra classes for single words (index among non-space tokens): the day's scene colours its names and words through the letter colour variables. */
  wordClassName?: (index: number) => string | undefined;
  /** With obscureUntyped: words that stay written all the same (the day's scene's names). Punctuation then stays written too, and each blank is as wide as its letter, so showing the sentence moves nothing. */
  writtenWords?: ReadonlySet<number>;
  /** With writtenWords: the hidden word whose letters are shown for a moment because the learner asked for help (Dictation's "Show the word"). */
  peekWord?: number | null;
  /**
   * The sentence opens as it will stand: its lines appear in their place instead of growing out of the
   * start, letters already written do not pop in, and the cursor fades where it is when the sentence ends.
   * For a caller that remounts for every sentence (the day's scene).
   */
  steady?: boolean;
  /** The hidden typing field is a non-form `contenteditable` box (see EditableField) instead of an <input>: Chrome on Android then shows no key / card / pin strip above the keyboard. Only Video lessons ask for it (the "videoPlayerV2" permission). */
  editableField?: boolean;
  /**
   * Permission wordTapMeaning (Stories): with wordTranslations, a tap on any word
   * opens a bubble with the word's meaning, a speaker button
   * and — when `getSave` gives one — the save star, instead of the small Books
   * popover. The bubble closes on the next letter typed or a tap anywhere else.
   */
  meaningBubble?: {
    sayLabel: string;
    getSave?: (wordIndex: number) => WordSave | undefined;
  };
  /** Permission lessonLook (Stories): what the new inside of the lesson draws on the sentence. Its looks are look.module.css's. */
  look?: SentenceLook;
}

export interface SentenceLook {
  /** Each word's meaning, over the word while it is being typed (by index, as wordTranslations). */
  meanings?: readonly { text: string }[];
  meaningDir: "rtl" | "ltr";
  /** The word the voice is saying. */
  spokenWord: number | null;
  /** The key pressed instead of the letter it was meant for. */
  pressed: string | null;
  /** The word a question is being asked about. */
  asked: { word: number; answered: boolean } | null;
}

/** A word's save star in the meaning bubble (the same shape as CurrentWordLabel's). */
export interface WordSave {
  saved: boolean;
  label: string;
  onToggle: () => void;
}

export interface UnderlineRect {
  x: number;
  y: number;
  width: number;
}

/**
 * Renders the target sentence as per-character spans (correct / current /
 * error / pending) over an invisible native input that actually captures
 * keystrokes — real text input under the hood means mobile keyboards, IME,
 * and native backspace all just work. Shared by every lesson mode; only the
 * chrome around it (card vs. chat bubble, etc.) differs per mode.
 */
export function TypingText({
  target,
  typed,
  letterStates,
  inputRef,
  onChange,
  onPaste,
  reducedMotion = false,
  className,
  textClassName,
  textStyle,
  onWordClick,
  obscureUntyped = false,
  errorChar = null,
  wordTranslations,
  translationDir = "ltr",
  targetVocabularyIndices,
  savableWordIndices,
  enableWordHighlight = false,
  showTypingCursor = true,
  disabled = false,
  autoFocus = true,
  highlightIndexes = null,
  wordClassName,
  writtenWords,
  peekWord = null,
  steady = false,
  editableField = false,
  meaningBubble,
  look,
}: TypingTextProps) {
  const { t } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);

  // Replaces the native `autoFocus` attribute — see that prop's own doc
  // comment for why baking it into server-rendered HTML was the actual bug.
  // Mount-only (empty deps): each new sentence is a fresh TypingText
  // instance (every caller keys it by sentence/word id), so this doesn't
  // need to react to `autoFocus` changing after mount, matching the native
  // attribute's own once-per-mount behavior.
  useEffect(() => {
    if (autoFocus && !disabled) inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once on mount only, exactly like the native autoFocus attribute it replaces
  }, []);
  // Which word's translation popover is open (at most one at a time — clean
  // and lightweight rather than a sentence full of open popovers) and which
  // words are double-click-highlighted. Local, transient UI state: both
  // naturally reset for free whenever this component remounts for a new
  // sentence (every caller keys its typing screen by sentence id already),
  // so no explicit reset-on-target-change effect is needed.
  const [revealedWordIndex, setRevealedWordIndex] = useState<number | null>(null);
  const bubbleMode = Boolean(meaningBubble && wordTranslations);
  // The bubble closes with the next letter typed (or one taken back).
  useEffect(() => {
    if (bubbleMode) setRevealedWordIndex(null);
  }, [typed.length, bubbleMode]);
  // …and with a press anywhere outside the open word.
  useEffect(() => {
    if (!bubbleMode || revealedWordIndex === null) return;
    function handlePointerDown(event: PointerEvent) {
      const word = containerRef.current?.querySelector('[data-open-word="true"]');
      if (word?.contains(event.target as Node)) return;
      setRevealedWordIndex(null);
    }
    document.addEventListener("pointerdown", handlePointerDown, true);
    return () => document.removeEventListener("pointerdown", handlePointerDown, true);
  }, [bubbleMode, revealedWordIndex]);
  const [highlightedWordIndices, setHighlightedWordIndices] = useState<ReadonlySet<number>>(
    () => new Set(),
  );
  // Hidden sentence with written words (the day's scene): one line only, as Stories' Dictation draws
  // it. The blank being typed IS the cursor, so neither typing underline is drawn beside the blanks.
  const blanksOnly = obscureUntyped && writtenWords !== undefined;
  const underlineRect = useUnderlinePosition(
    containerRef,
    blanksOnly
      ? '[data-current="true"] [data-blank-line]'
      : look
        ? '[data-current="true"],[data-error-letter]'
        : '[data-current="true"]',
    // The cursor lies exactly on the blank's own line (3px, hidden while it is current).
    blanksOnly ? -BLANK_LINE_PX : 3,
    [target, typed, letterStates, blanksOnly],
  );

  // Word-level indicator only makes sense on the same screens that already
  // expose per-word interaction (the translation card + word click, gated
  // by onWordClick) — conversation bubbles never got either, so leaving
  // this off there too keeps that mode visually untouched, per Milestone
  // 4's scope. Derived from the same getCurrentWordIndex used by
  // CurrentWordCard, so the translation card and this underline can never
  // disagree about which word is "current."
  const showWordUnderline = showTypingCursor && Boolean(onWordClick) && !blanksOnly;
  const currentWordIndex = showWordUnderline ? getCurrentWordIndex(target, typed.length) : -1;
  const wordUnderlineRect = useUnderlinePosition(containerRef, '[data-current-word="true"]', 3, [
    target,
    typed,
    currentWordIndex,
    showWordUnderline,
  ]);

  const letterLine = useSteadyLine(underlineRect, steady);
  const wordLine = useSteadyLine(wordUnderlineRect, steady);
  // `steady`: false only while the sentence is drawn for the first time.
  const openedRef = useRef(false);
  useEffect(() => {
    openedRef.current = true;
  }, []);

  const isDone = typed.length === target.length;
  const hasError = Boolean(look) && letterStates.includes("error");
  const wraps = useLongSentence(containerRef, Boolean(look), target);

  let charIndex = 0;
  let wordIndex = -1;

  return (
    <div
      ref={containerRef}
      onClick={() => inputRef.current?.focus()}
      // select-none: every word interaction here (play pronunciation,
      // reveal a translation, toggle a highlight) is click/double-click
      // driven, never a native text selection — but the letters are still
      // real selectable DOM text underneath. A learner's ordinary clicking
      // around this text (or a click-drag that catches a neighboring
      // letter) could still leave a native selection standing, which is
      // exactly what triggers the browser's own "translate this selection"
      // popup — an unrelated, unstyled bubble that has nothing to do with
      // this lesson and can land anywhere the selection ends up. Blocking
      // native selection here removes that trigger entirely, for every mode.
      className={cn("relative cursor-text outline-none select-none", className)}
    >
      <div
        aria-hidden="true"
        dir="ltr"
        style={
          look
            ? ({
                ...textStyle,
                // The green line reaches the last word of a long sentence in the time a short one takes.
                "--step": `${Math.min(70, Math.round(640 / Math.max(1, tokenize(target).length / 2)))}ms`,
              } as CSSProperties)
            : textStyle
        }
        data-done={isDone ? "" : undefined}
        data-error={hasError ? "" : undefined}
        data-asked={look?.asked ? (look.asked.answered ? "answered" : "open") : undefined}
        data-meanings={look?.meanings ? "" : undefined}
        data-long={wraps ? "" : undefined}
        className={cn("leading-tight font-semibold tracking-wide sm:leading-snug", textClassName)}
      >
        {tokenize(target).map((token, tokenIndex) => {
          if (token === " ") {
            const index = charIndex;
            charIndex += 1;
            const state = letterStates[index] ?? "pending";
            return (
              <Letter
                key={`token-${tokenIndex}`}
                state={state}
                display={NBSP}
                reducedMotion={reducedMotion}
                pressed={look && state === "error" ? look.pressed : null}
              />
            );
          }

          const startIndex = charIndex;
          charIndex += token.length;
          wordIndex += 1;
          const isCurrentWord = showWordUnderline && wordIndex === currentWordIndex;
          const thisWordIndex = wordIndex;
          const translation = wordTranslations?.[thisWordIndex];
          const isRevealed = wordTranslations !== undefined && revealedWordIndex === thisWordIndex;
          const isHighlighted = highlightedWordIndices.has(thisWordIndex);
          const isTargetVocabulary = targetVocabularyIndices?.has(thisWordIndex) ?? false;
          const isSavable = savableWordIndices?.has(thisWordIndex) ?? false;

          // MouseEvent.detail is the native click-count (1 for a plain
          // click, 2+ for the second click of a double-click) — checking it
          // lets a double-click's first click still fire the ordinary
          // single-click actions (pronunciation, translation toggle) with
          // zero artificial delay, while its second click skips them, so
          // there's never a double-fired pronunciation or a visible
          // open-then-close popover flicker on a genuine double-click.
          // Highlighting itself is NOT part of this: it's driven solely by
          // onDoubleClick below, so a single click can never add or remove
          // a highlight — see enableWordHighlight's own doc comment.
          function playWord(event: { stopPropagation: () => void; detail?: number }) {
            event.stopPropagation();
            if (
              (wordTranslations || enableWordHighlight) &&
              (event.detail ?? 0) > REPEAT_CLICK_DETAIL_THRESHOLD
            )
              return;
            inputRef.current?.focus();
            onWordClick?.(token, thisWordIndex);
            if (wordTranslations) {
              setRevealedWordIndex((prev) => (prev === thisWordIndex ? null : thisWordIndex));
            }
          }

          function toggleHighlight(event: {
            stopPropagation: () => void;
            preventDefault: () => void;
          }) {
            event.stopPropagation();
            event.preventDefault(); // skip the browser's own word-selection on double-click
            setHighlightedWordIndices((prev) => {
              const next = new Set(prev);
              if (next.has(thisWordIndex)) next.delete(thisWordIndex);
              else next.add(thisWordIndex);
              return next;
            });
          }

          return (
            <span
              key={`token-${tokenIndex}`}
              data-word=""
              data-current-word={isCurrentWord ? "true" : undefined}
              style={{ "--k": thisWordIndex } as CSSProperties}
              data-open-word={bubbleMode && isRevealed ? "true" : undefined}
              data-spoken={look?.spokenWord === thisWordIndex ? "" : undefined}
              data-asked-word={look?.asked?.word === thisWordIndex ? "" : undefined}
              onClick={playWord}
              onDoubleClick={enableWordHighlight ? toggleHighlight : undefined}
              // The browser's own word-selection on double-click begins at
              // the second click's mousedown, before the dblclick event
              // (and therefore toggleHighlight's own preventDefault) ever
              // fires — by then the selection already exists. Preventing
              // default here, at mousedown, is what actually stops it; the
              // click/dblclick events themselves are unaffected and still
              // fire normally. Scoped to enableWordHighlight (Book Reading)
              // only, leaving every other caller's native selection
              // behavior untouched.
              onMouseDown={enableWordHighlight ? (event) => event.preventDefault() : undefined}
              role={onWordClick ? "button" : undefined}
              tabIndex={onWordClick ? 0 : undefined}
              aria-label={
                onWordClick ? t.pronunciation.pronounceWord.replace("{word}", token) : undefined
              }
              onKeyDown={
                onWordClick
                  ? (event) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      playWord(event);
                    }
                  : undefined
              }
              className={cn(
                // `isolate` forces this span to establish its own stacking
                // context unconditionally. Without it, `position: relative`
                // alone does NOT create one (a bare z-index-less relative
                // element doesn't) — the span only gained a stacking context
                // while `:hover` was active, because `hover:scale-[1.045]`
                // applies a `transform`, which does establish one. That made
                // HighlightMark's `-z-10` resolve against a different
                // ancestor stacking context depending on hover state, so the
                // persistent highlight (driven purely by highlightedWordIndices
                // below, never by hover) visually vanished the instant the
                // mouse left the word and reappeared on re-hover, even though
                // nothing about the actual highlight state ever changed.
                // `isolate` makes the stacking context permanent so the mark's
                // z-index always resolves the same way, hover or not.
                "focus-visible:ring-primary relative isolate inline-block cursor-pointer whitespace-nowrap transition-transform duration-200 ease-out hover:scale-[1.045] focus-visible:ring-2 focus-visible:outline-none",
                // A word is 12–125px wide and ~36px tall: on a touch screen the tap area is
                // widened (not the word) to a comfortable size, same as the Dictation blanks.
                onWordClick &&
                  "pointer-coarse:before:absolute pointer-coarse:before:-inset-x-2 pointer-coarse:before:-inset-y-1 pointer-coarse:before:content-['']",
                // Subtle, always-on cue — never affects layout height meaningfully
                // (underline-offset keeps it clear of the glyphs) and never
                // changes click/keyboard behavior, which stays driven by
                // onWordClick/onKeyDown exactly as before.
                // With the meaning bubble the words carry no line at all (owner, 2026-12-24).
                !bubbleMode &&
                  isTargetVocabulary &&
                  "decoration-primary/40 underline decoration-dotted underline-offset-[6px]",
                !bubbleMode &&
                  isSavable &&
                  !isTargetVocabulary &&
                  "decoration-primary/70 underline decoration-dotted decoration-2 underline-offset-[7px]",
                wordClassName?.(thisWordIndex),
              )}
            >
              {isHighlighted && <HighlightMark reducedMotion={reducedMotion} />}
              {look?.meanings?.[thisWordIndex]?.text && /[\p{L}\p{N}]/u.test(token) && (
                <WordMeaning
                  text={look.meanings[thisWordIndex]!.text}
                  dir={look.meaningDir}
                  on={
                    look.asked
                      ? look.asked.answered && look.asked.word === thisWordIndex
                      : isCurrentWord && !isDone
                  }
                />
              )}
              {token.split("").map((char, i) => {
                const index = startIndex + i;
                const state = letterStates[index] ?? "pending";
                // The whole reason obscureUntyped exists: a "current" or
                // "pending" position must never render target's own
                // character (that's the hidden answer). "error" shows what
                // the learner actually typed, not the correct letter
                // recolored red — recoloring the real answer red would leak
                // it at exactly the moment it's supposed to stay hidden.
                const written =
                  writtenWords !== undefined &&
                  (writtenWords.has(thisWordIndex) || !/[\p{L}\p{N}]/u.test(char));
                const blank =
                  obscureUntyped && !written && (state === "current" || state === "pending");
                const display = obscureUntyped && state === "error" ? (errorChar ?? char) : char;
                return (
                  <Letter
                    key={index}
                    state={state}
                    display={display}
                    blank={blank}
                    sized={writtenWords !== undefined}
                    peek={peekWord === thisWordIndex ? i : null}
                    reveal={obscureUntyped}
                    still={steady && !openedRef.current}
                    reducedMotion={reducedMotion}
                    highlight={highlightIndexes?.has(index) ?? false}
                    pressed={look && state === "error" ? look.pressed : null}
                  />
                );
              })}
              {isRevealed && translation && !bubbleMode && (
                <WordTranslationPopover text={translation.text} dir={translationDir} />
              )}
              {isRevealed && translation && bubbleMode && meaningBubble && (
                <WordMeaningBubble
                  word={token}
                  meaning={translation.text}
                  dir={translationDir}
                  sayLabel={meaningBubble.sayLabel}
                  onSay={() => onWordClick?.(token, thisWordIndex)}
                  save={meaningBubble.getSave?.(thisWordIndex)}
                  reducedMotion={reducedMotion}
                />
              )}
            </span>
          );
        })}
      </div>
      {showWordUnderline && (
        <motion.div
          aria-hidden="true"
          data-typing-line="word"
          className="bg-muted-foreground/50 pointer-events-none absolute top-0 left-0 h-[2px] rounded-full"
          initial={false}
          animate={
            wordLine.rect
              ? {
                  x: wordLine.rect.x,
                  y: wordLine.rect.y,
                  width: wordLine.rect.width,
                  opacity: wordUnderlineRect ? 1 : 0,
                }
              : { opacity: 0 }
          }
          transition={
            reducedMotion || wordLine.appearing
              ? { duration: 0 }
              : { type: "tween", duration: 0.18, ease: "easeOut" }
          }
        />
      )}
      <motion.div
        aria-hidden="true"
        data-typing-line="letter"
        className={cn(
          "pointer-events-none absolute top-0 left-0 rounded-full bg-[var(--lesson-underline)]",
          blanksOnly ? "h-[3px]" : "h-[5px]",
        )}
        initial={false}
        animate={
          letterLine.rect
            ? {
                x: letterLine.rect.x,
                y: letterLine.rect.y,
                width: letterLine.rect.width,
                opacity: underlineRect ? 1 : 0,
              }
            : { opacity: 0 }
        }
        transition={
          reducedMotion || letterLine.appearing
            ? { duration: 0 }
            : { type: "tween", duration: 0.16, ease: "easeOut" }
        }
      />
      {editableField ? (
        <EditableField
          inputRef={inputRef}
          value={typed}
          onChange={onChange}
          onPaste={onPaste}
          disabled={disabled}
          className="pointer-events-none absolute inset-0 cursor-text overflow-hidden opacity-0 outline-none"
          label={
            obscureUntyped
              ? t.typing.typeMissingWord
              : t.typing.typeThisSentence.replace("{sentence}", target)
          }
        />
      ) : (
        <SharedInput
          inputRef={inputRef}
          value={typed}
          onChange={onChange}
          onPaste={onPaste}
          className="pointer-events-none absolute inset-0 cursor-text opacity-0"
          dir="ltr"
          disabled={disabled}
          // A literal "off" is explicitly special-cased and ignored by Chrome
          // for its own autofill/password-manager heuristics (a deliberate,
          // documented Chrome decision — not something any page can override,
          // confirmed both in Chromium's own bug tracker and by Chrome's help
          // forum threads about this exact keyboard-accessory strip). An
          // unrecognized, unique token here is an unofficial but low-risk
          // workaround some sites use to fall outside those hard-coded
          // heuristics — worth trying since it can only help, but Chrome's own
          // stance means this is not guaranteed to suppress the strip.
          autoComplete="sentencestep-no-suggestions"
          // Chrome's "previously typed values" suggestion dropdown is keyed by
          // this field's `name` (falling back to `id`, which this input also
          // doesn't set), scoped to origin + that exact string — NOT to the
          // DOM node, the page, or the signed-in account. Earlier attempts
          // here gave the field a name unique per mount or per sentence text,
          // but every fix that keeps *some* stable name still leaves one gap:
          // retyping the literal same sentence text resurfaces whatever was
          // saved under that name before — including another account's (or an
          // earlier session's) own correct answer, which is exactly what
          // happens on First Steps, the one sentence every single account
          // types first. This input is never part of a submitted `<form>`
          // (state is fully controlled via `typed`/`onChange`), so `name` has
          // no functional purpose here — omitting it entirely leaves Chrome
          // nothing to key a saved value on, for any sentence, closing the gap
          // for good rather than choosing a new name to collide on.
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          // obscureUntyped's whole point is that target isn't visible yet —
          // spelling it out here would still hand it to a screen reader or
          // anyone inspecting the accessibility tree, so this is the one
          // spot in the component that must not just default to `target`.
          aria-label={
            obscureUntyped
              ? t.typing.typeMissingWord
              : t.typing.typeThisSentence.replace("{sentence}", target)
          }
        />
      )}
    </div>
  );
}

/**
 * The double-click highlight's "someone quickly dragged a highlighter
 * across it by hand" mark — a single absolutely-positioned layer sitting
 * behind the word (negative z-index within the word span's own stacking
 * context — the span forces one unconditionally via `isolate`, so this
 * always resolves the same way regardless of hover), never touching the
 * letters' own DOM nodes or layout. A quick scaleX sweep from
 * the word's own left edge (the English word is always LTR-rendered, even
 * inside an RTL interface — see TypingText's outer `dir="ltr"` wrapper — so
 * "left" here is unconditionally the sweep's true start, no RTL branch
 * needed) plus a fixed slight rotation and asymmetric corner radii is what
 * keeps it reading as hand-drawn rather than a perfect CSS rectangle,
 * without an SVG path or any animation library beyond the framer-motion
 * this file already depends on. `reducedMotion` skips the sweep and shows
 * the mark in its settled state immediately, matching every other animated
 * element in this file.
 */
function HighlightMark({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={reducedMotion ? false : { scaleX: 0, opacity: 0.3, rotate: -0.6 }}
      animate={{ scaleX: 1, opacity: 1, rotate: -0.6 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.22, ease: easeOut }}
      style={{ transformOrigin: "left center", borderRadius: "3px 8px 4px 7px / 6px 3px 7px 4px" }}
      className="bg-accent/45 pointer-events-none absolute -inset-x-[0.18em] -inset-y-[0.05em] -z-10"
    />
  );
}

/**
 * A single word's translation, revealed on click — Book Reading's word-by-
 * word translation interaction (addition 1). Positioned relative to the
 * word's own span (not the whole sentence), so it's correctly placed above
 * that exact word regardless of where the word falls in the line-wrapped
 * sentence, with no shared-position measurement needed the way the typing
 * cursor underline requires. `dir` governs only this popover's own text
 * (the translation) — the English word underneath is unaffected, exactly
 * like every other translation label in this codebase (see CurrentWordLabel,
 * BookSentenceReader's supportText paragraph).
 */
/**
 * The word-meaning bubble (permission wordTapMeaning; approved mock-up
 * reports/word-meaning-and-resume-audio-mockup-2026-12-13.html): above the word,
 * the meaning large, then the English word, a speaker and the save star. On a
 * phone (below sm) it is one line — meaning, speaker, star — so it covers less of
 * the line above. Kept inside the screen: moved sideways when the word sits near
 * an edge. Presses inside never take focus from the typing field, and never reach
 * the word itself (which would close it again).
 */
function WordMeaningBubble({
  word,
  meaning,
  dir,
  sayLabel,
  onSay,
  save,
  reducedMotion,
}: {
  word: string;
  meaning: string;
  dir: "rtl" | "ltr";
  sayLabel: string;
  onSay: () => void;
  save?: WordSave;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const margin = 8;
    const viewport = document.documentElement.clientWidth;
    if (box.right > viewport - margin) setShift(viewport - margin - box.right);
    else if (box.left < margin) setShift(margin - box.left);
  }, []);
  const clean = word.replace(/[^\p{L}\p{N}'’-]/gu, "");
  const stop = (event: { stopPropagation: () => void; preventDefault: () => void }) => {
    event.stopPropagation();
    event.preventDefault();
  };
  return (
    <span
      ref={ref}
      role="dialog"
      aria-label={`${clean}: ${meaning}`}
      onMouseDown={stop}
      onClick={(event) => event.stopPropagation()}
      onDoubleClick={(event) => event.stopPropagation()}
      style={{ translate: `calc(-50% + ${shift}px) 0` }}
      className="absolute bottom-full left-1/2 z-30 mb-3 font-sans tracking-normal whitespace-nowrap select-none max-sm:mb-2"
    >
      <motion.span
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.15, ease: easeOut }}
        className="border-border bg-card text-foreground relative flex cursor-default flex-col items-center rounded-xl border px-3 pt-2.5 pb-2 shadow-[0_10px_30px_rgba(0,0,0,0.45)] max-sm:flex-row max-sm:gap-1.5 max-sm:rounded-lg max-sm:py-1 max-sm:ps-3 max-sm:pe-1.5"
      >
        <span dir={dir} className="text-xl leading-snug font-bold max-sm:text-[17px]">
          {meaning}
        </span>
        <span className="border-border mt-2 flex items-center gap-2.5 border-t pt-1.5 max-sm:mt-0 max-sm:gap-0.5 max-sm:border-s max-sm:border-t-0 max-sm:ps-1.5 max-sm:pt-0">
          <span
            dir="ltr"
            className="text-muted-foreground text-[13px] font-semibold tracking-wide max-sm:hidden"
          >
            {clean}
          </span>
          <button
            type="button"
            onClick={onSay}
            aria-label={sayLabel}
            title={sayLabel}
            className="text-muted-foreground hover:bg-muted hover:text-foreground flex size-7 items-center justify-center rounded-lg"
          >
            <Volume2 className="size-4" aria-hidden="true" />
          </button>
          {save && (
            <button
              type="button"
              onClick={save.onToggle}
              aria-pressed={save.saved}
              aria-label={save.label}
              title={save.label}
              // Permission microMotion: the star gives one small pulse as it fills (MicroMotionStyle).
              data-pop=""
              className={cn(
                "hover:bg-muted hover:text-foreground flex size-7 items-center justify-center rounded-lg",
                save.saved ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <Star className={cn("size-4", save.saved && "fill-current")} aria-hidden="true" />
            </button>
          )}
        </span>
        {/* The small arrow down to the word (two triangles: border, then fill). */}
        <span
          aria-hidden="true"
          className="border-t-border absolute top-full left-1/2 -ml-2 size-0 border-x-8 border-t-8 border-x-transparent"
          style={{ marginLeft: `${-8 - shift}px` }}
        />
        <span
          aria-hidden="true"
          className="border-t-card absolute top-full left-1/2 size-0 border-x-[7px] border-t-[7px] border-x-transparent"
          style={{ marginLeft: `${-7 - shift}px` }}
        />
      </motion.span>
    </span>
  );
}

function WordTranslationPopover({ text, dir }: { text: string; dir: "rtl" | "ltr" }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, y: 4, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.15, ease: easeOut }}
      dir={dir}
      className="border-border/60 bg-card text-foreground pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 max-w-[min(70vw,180px)] -translate-x-1/2 rounded-md border px-2 py-1 text-center text-xs font-medium shadow-lg shadow-black/20"
    >
      {text}
    </motion.span>
  );
}

/**
 * Measures the current *character's* real rendered box relative to its
 * container and re-measures whenever the typing state changes, the viewport
 * resizes, the container's own box changes size (a ResizeObserver catches
 * webfont-swap reflow that neither event fires for), or the document's
 * fonts finish loading (the first measurement can otherwise land against
 * fallback-font metrics a few pixels off from the final font). Never
 * derives position from character counts/widths, which is what keeps it
 * correct across line-wrapping and the clamp()-based responsive font size.
 *
 * This is the moving accent-colored indicator — the only underline the
 * sentence renders; there is no static baseline underneath the text itself,
 * so this bar is the sole visual cue for typing position. It tracks the
 * single current character (including a space, which is a real character
 * position with its own box) one at a time; it is not tied
 * to which word the learner is on, which is a completely independent
 * concept driven by getCurrentWordIndex in TypingSentence for the
 * translation card. See that component's doc comment for the distinction.
 *
 * Looks the current element up by a data attribute selector (`[data-current]`
 * for the character, `[data-current-word]` for the word-level underline
 * below) via a fresh `querySelector` on every measurement rather than
 * holding a React ref that gets handed from one element to the next — a ref
 * handed off between sibling elements this way depends on framer-motion's
 * own ref merging running before this effect does, which isn't guaranteed,
 * and empirically it stayed pointed at whichever element had last held the
 * ref instead of moving to the new one. Querying the live DOM after each
 * commit has no such ordering dependency. Both the character and word
 * indicators share this one measuring implementation so they can never
 * drift into different positioning logic.
 */
const GEOMETRY_PROPERTIES = new Set(["transform", "scale", "translate", "rotate"]);
/** A transition that never reports its end stops being followed after this long. */
const FOLLOW_LIMIT_MS = 1200;

export function useUnderlinePosition(
  containerRef: RefObject<HTMLDivElement | null>,
  selector: string,
  yOffset: number,
  deps: readonly unknown[],
): UnderlineRect | null {
  const [rect, setRect] = useState<UnderlineRect | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;

    function measure() {
      const containerEl = containerRef.current;
      const targetEl = containerEl?.querySelector<HTMLElement>(selector);
      if (!containerEl || !targetEl) {
        setRect(null);
        return;
      }
      const containerBox = containerEl.getBoundingClientRect();
      const targetBox = targetEl.getBoundingClientRect();
      const next = {
        x: targetBox.left - containerBox.left,
        y: targetBox.bottom - containerBox.top + yOffset,
        width: targetBox.width,
      };
      setRect((previous) =>
        previous &&
        Math.abs(previous.x - next.x) < 0.01 &&
        Math.abs(previous.y - next.y) < 0.01 &&
        Math.abs(previous.width - next.width) < 0.01
          ? previous
          : next,
      );
    }

    // A word grows by 4.5% under the pointer (and stays grown on a phone after a tap), so the
    // letter under the line moves after it was measured. While any transform transition runs
    // inside the text, the line is measured on every frame (and once more when it ends);
    // otherwise it stayed where the letter had been and jumped on the next key.
    let frame = 0;
    let running = 0;
    let followingSince = 0;
    function loop() {
      if (running > 0 && performance.now() - followingSince > FOLLOW_LIMIT_MS) running = 0;
      measure();
      frame = running > 0 ? requestAnimationFrame(loop) : 0;
    }
    function transformStarted(event: TransitionEvent) {
      if (!GEOMETRY_PROPERTIES.has(event.propertyName)) return;
      if (running === 0) followingSince = performance.now();
      running += 1;
      if (!frame) frame = requestAnimationFrame(loop);
    }
    function transformEnded(event: TransitionEvent) {
      if (!GEOMETRY_PROPERTIES.has(event.propertyName)) return;
      running = Math.max(0, running - 1);
      measure();
    }

    measure();

    const resizeObserver = container ? new ResizeObserver(measure) : null;
    if (container) resizeObserver?.observe(container);
    container?.addEventListener("transitionrun", transformStarted);
    container?.addEventListener("transitionend", transformEnded);
    container?.addEventListener("transitioncancel", transformEnded);
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure).catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      container?.removeEventListener("transitionrun", transformStarted);
      container?.removeEventListener("transitionend", transformEnded);
      container?.removeEventListener("transitioncancel", transformEnded);
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return rect;
}

/**
 * TypingText's `steady`: a line with nowhere to stand keeps its last place (it fades there instead of
 * running back to the start), and one that has just been given a place is put there without moving.
 */
function useSteadyLine(rect: UnderlineRect | null, steady: boolean) {
  const lastRef = useRef<UnderlineRect | null>(null);
  const wasHiddenRef = useRef(true);
  const last = lastRef.current;
  const wasHidden = wasHiddenRef.current;
  useEffect(() => {
    if (rect) lastRef.current = rect;
    wasHiddenRef.current = rect === null;
  }, [rect]);
  return {
    rect: rect ?? (steady ? last : null),
    appearing: steady && rect !== null && wasHidden,
  };
}

/**
 * How the sentence breaks into lines (permission lessonLook): true at three lines or more, whose meanings then stand
 * closer. A space that would start a line is hung at the end of the one before, so every line starts at the edge.
 */
function useLongSentence(
  containerRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  text: string,
): boolean {
  const [long, setLong] = useState(false);
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;
    function count() {
      const parts = [
        ...(container!.querySelector("[data-word]")?.parentElement?.children ?? []),
      ].filter((part): part is HTMLElement => part instanceof HTMLElement);
      const spaces = parts.filter((part, index) => index > 0 && !part.hasAttribute("data-word"));
      for (const space of spaces) space.style.marginRight = "";
      const hung = spaces.filter((space) => {
        const before = space.previousElementSibling as HTMLElement;
        return space.offsetTop - before.offsetTop > before.offsetHeight / 2;
      });
      for (const space of hung) space.style.marginRight = `${-space.offsetWidth}px`;
      const tops = new Set<number>();
      container!.querySelectorAll<HTMLElement>("[data-word]").forEach((word) => {
        tops.add(word.offsetTop);
      });
      setLong(tops.size > 2);
    }
    count();
    const observer = new ResizeObserver(count);
    observer.observe(container);
    document.fonts?.ready?.then(count).catch(() => {});
    return () => observer.disconnect();
  }, [containerRef, enabled, text]);
  return long;
}

function Letter({
  state,
  display,
  blank = false,
  sized = false,
  peek = null,
  reveal = false,
  still = false,
  reducedMotion,
  highlight = false,
  pressed = null,
}: {
  state: LetterState;
  display: string;
  /** Render a placeholder tick instead of `display` — the character is still hidden. */
  blank?: boolean;
  /** The blank takes its own letter's width (see writtenWords). */
  sized?: boolean;
  /** A sized blank whose letter is being shown for help: the letter's place in its word. */
  peek?: number | null;
  /**
   * Word Lists' gap only: pop each letter in as it's confirmed correct,
   * rather than just recoloring already-visible text — since the glyph
   * itself is appearing for the first time here (see obscureUntyped), the
   * reveal deserves its own motion, not just a color transition. Keyed by
   * `state` so it replays exactly once per transition into "correct" (a
   * genuine remount, not a re-animated shared element) and never touches
   * the other lesson modes, where every character is visible from the
   * start and a color fade is all a completed letter needs.
   */
  reveal?: boolean;
  /** With reveal: written before the learner came, so it does not pop in. */
  still?: boolean;
  reducedMotion: boolean;
  /** Fix Your Mistakes' red-letter hint (see TypingText's highlightIndex) — only ever changes anything while `state` is still "pending"/"current"; a "correct" or transient "error" letter already has its own color and ignores this. */
  highlight?: boolean;
  /** Permission lessonLook: the key pressed at this letter, while its mistake shows. */
  pressed?: string | null;
}) {
  const content =
    sized && reveal && state === "error" ? (
      <RejectedBlank char={display} />
    ) : !blank ? (
      display
    ) : sized ? (
      <SizedBlank
        current={state === "current"}
        char={display}
        peek={peek}
        reducedMotion={reducedMotion}
      />
    ) : (
      <BlankTick current={state === "current"} />
    );
  const highlightPending = highlight && (state === "current" || state === "pending");

  return (
    <motion.span
      data-current={state === "current" ? "true" : undefined}
      data-error-letter={pressed !== null ? "" : undefined}
      animate={
        !reducedMotion && state === "error"
          ? { x: pressed !== null ? [0, -4, 0, 4, 0] : [0, -3, 3, -2, 2, 0] }
          : { x: 0 }
      }
      transition={{ duration: pressed !== null ? 0.2 : 0.3 }}
      className={cn(
        "relative inline-block transition-colors duration-150",
        state === "correct" && "text-[var(--lesson-letter-correct)]",
        state === "error" && "text-[var(--lesson-letter-wrong)]",
        (state === "current" || state === "pending") &&
          !blank &&
          (highlightPending
            ? "text-[var(--lesson-letter-wrong)]"
            : "text-[var(--lesson-letter-pending)]"),
      )}
    >
      {reveal && !blank ? (
        <motion.span
          key={state}
          initial={
            !reducedMotion && !still && state === "correct" ? { scale: 0.4, opacity: 0 } : false
          }
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="inline-block"
        >
          {content}
        </motion.span>
      ) : (
        content
      )}
      {pressed !== null && <PressedKey char={pressed} />}
    </motion.span>
  );
}

/**
 * The gap's blank placeholder for a not-yet-typed letter — a fixed-width
 * tick rather than the real glyph recolored, so letter *shape* (an "i" vs
 * an "m") never leaks the answer either, and rather than an actual "_"
 * character, so it can't be selected/copied as text. Every blank renders
 * identically regardless of the real letter underneath; only the moving
 * accent underline (see useUnderlinePosition) marks which one is current.
 */
function BlankTick({ current }: { current: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-[0.05em] mb-[0.14em] inline-block h-[2px] w-[0.6em] rounded-full align-baseline transition-colors duration-150",
        current ? "bg-[var(--lesson-underline)]" : "bg-[var(--lesson-letter-pending)]",
      )}
    />
  );
}

/** The thickness of a sized blank's line, and of the cursor that lies on it. */
const BLANK_LINE_PX = 3;

/**
 * A blank exactly as wide as the letter it hides (the day's scene), with the line of Stories'
 * Dictation: the letter holds the room, unseen. The current one's own line steps aside for the
 * cursor, which glides onto it.
 */
function SizedBlank({
  current,
  char,
  peek,
  reducedMotion,
}: {
  current: boolean;
  char: string;
  peek: number | null;
  reducedMotion: boolean;
}) {
  return (
    <span aria-hidden="true" className="relative inline-block">
      <span className="invisible">{char}</span>
      {/* Show the word: the letter rises onto its line and later floats away (see peek-glyph.ts). */}
      <AnimatePresence>
        {peek !== null && (
          <motion.span
            data-peek=""
            className={cn("absolute inset-0 text-center", PEEK_LIT_CLASS)}
            initial={reducedMotion ? false : GLYPH_HIDDEN}
            animate={GLYPH_SHOWN}
            exit={
              reducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { ...GLYPH_PEEK_OUT, transition: peekOutTransition(peek) }
            }
            transition={reducedMotion ? { duration: 0 } : peekInTransition(peek)}
          >
            {char}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="pointer-events-none absolute inset-x-0 bottom-[0.17em] flex h-[3px] justify-center">
        <span
          data-blank-line=""
          className={cn(
            "block h-full w-[max(calc(100%-0.16em),0.3em)] rounded-full bg-[var(--lesson-letter-pending)]",
            peek !== null && "bg-[var(--lesson-primary)]",
            current && "opacity-0",
          )}
        />
      </span>
    </span>
  );
}

/** A wrong key at a sized blank: what was typed, in red over the blank's red line, in the blank's own room. */
function RejectedBlank({ char }: { char: string }) {
  return (
    <span aria-hidden="true" className="relative inline-block min-w-[0.5em]">
      <span className="block text-center">{char === " " ? NBSP : char}</span>
      <span className="absolute inset-x-[0.08em] bottom-[0.17em] h-[3px] rounded-full bg-[var(--lesson-letter-wrong)]" />
    </span>
  );
}
