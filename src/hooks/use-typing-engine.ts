"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type RefObject,
} from "react";

import {
  advanceAutoSkip,
  backspaceOverAutoSkips,
  calculateAccuracy,
  calculateWpm,
  getLetterStates,
  isCorrectChar,
  isValidPrefixEdit,
} from "@/lib/typing";
import { backspaceOverRanges, fillRanges, type GivenRange } from "@/lib/given-ranges";
import { isPlainStandIn, plainLetterFor, secondLetterToSwallow } from "@/lib/german-typing";
import type { LetterState } from "@/lib/typing";

/** How often the live WPM display re-computes while a sentence is actively being typed, purely to keep it ticking between keystrokes — see the effect below. */
const STATS_TICK_MS = 250;

interface UseTypingEngineOptions {
  /** German (permission germanTrack): accept the plain letter for ä, ö, ü, ß (and the spelled-out ae, oe, ue, ss) — see src/lib/german-typing.ts. Off by default: every other caller is unchanged. */
  foldDiacritics?: boolean;
  /** The sentence the learner is typing. */
  target: string;
  /** Changing this resets the engine — pass the sentence id, not the text. */
  resetKey: string;
  /** Called with this sentence's final WPM, computed from the same refs `wpm` below reads live — never a stale render-cycle value, since it fires from a timeout after `completeDelayMs`. */
  onComplete?: (wpm: number) => void;
  onCorrectChar?: () => void;
  /** Called with the wrong character that was typed (what the learner's keyboard produced), so a caller can tell a typo from a keyboard still on another language. */
  onErrorChar?: (char: string) => void;
  /** Delay before onComplete fires, so the final correct character is visible first. */
  completeDelayMs?: number;
  /**
   * A character typed after the sentence was finished, while its completion delay still runs (permission
   * lessonLook: the learner is already going on, see `finishNow`). Without it such input is dropped.
   */
  onExtraChar?: (char: string) => void;
  /** How long a wrong character stays visible (as `errorIndex`/`errorChar`) before the engine clears it and the learner can try again. */
  errorDelayMs?: number;
  /**
   * Supply this to hold a stable reference to the input from *outside* the
   * component that calls this hook — e.g. a parent that renders a replay
   * button and needs to refocus the input after the click steals focus
   * (see PronunciationButton's `inputRef` prop), when the engine itself is
   * owned by a child component that remounts (VocabularySentence, once per
   * word). Defaults to an internally-created ref, identical to today's
   * behavior, for every other caller.
   */
  inputRef?: RefObject<HTMLInputElement | null>;
  /**
   * Whether the reset-on-`resetKey`-change effect below should focus the
   * input. Defaults true (today's unconditional behavior, unchanged for
   * every caller that doesn't pass this) — LessonSession's mobile "tap to
   * start" gate is the one caller that passes false for the very first
   * sentence, until the learner taps. This is the ACTUAL root cause of the
   * soft keyboard opening before that tap: TypingText's own autoFocus prop
   * only ever covered its own mount-time focus call, but this hook
   * independently re-focuses the input every time `resetKey` changes
   * (i.e., mount too, since the effect fires on first run) — completely
   * bypassing whatever TypingText decided. Both now read the same gate.
   */
  autoFocus?: boolean;
  /**
   * Text the learner has already typed correctly before this engine took over —
   * Dictation handing a half-typed sentence back to the normal view. Only the
   * engine's first `resetKey` starts from it (a later sentence starts empty),
   * and only when it really is a prefix of `target`.
   */
  initialTyped?: string;
  /**
   * The space after a word is typed by the engine, the moment the word's last
   * letter is right: the learner goes straight on to the next word's first
   * letter. A space they press anyway is ignored (never a mistake), and a
   * backspace takes back the last letter, not the space. Off by default; the
   * Video section is the one caller that turns it on.
   */
  autoSpace?: boolean;
  /**
   * Stretches written for the learner (the names of the day's scene): filled in as soon as they come
   * next, never counted as keystrokes, and passed over by a backspace. Must be stable between renders.
   */
  givenRanges?: readonly GivenRange[];
  /**
   * What is written for the learner at the sentence's start (a name, an opening quote) is there on the
   * very first draw, not one draw later. For a caller that remounts for every sentence.
   */
  filledFromStart?: boolean;
}

const NO_RANGES: readonly GivenRange[] = [];

/** The completion delay of every caller that sets none. A longer one never lowers the sentence's WPM. */
const SETTLE_MS = 350;

/**
 * Reusable character-by-character typing engine shared by every lesson mode
 * (normal, stories, conversation). Compares input against `target` one
 * character at a time — a wrong keystroke is rejected outright (never
 * accepted into the buffer), so the correct-position never advances on bad
 * input. Backspace works naturally since it only ever shrinks a validated
 * prefix. Presentation lives entirely outside this hook.
 */
export function useTypingEngine({
  target,
  resetKey,
  onComplete,
  onCorrectChar,
  onErrorChar,
  onExtraChar,
  completeDelayMs = SETTLE_MS,
  errorDelayMs = 300,
  inputRef: externalInputRef,
  autoFocus = true,
  initialTyped,
  autoSpace = false,
  foldDiacritics = false,
  givenRanges = NO_RANGES,
  filledFromStart = false,
}: UseTypingEngineOptions) {
  const [typed, setTyped] = useState(() =>
    filledFromStart ? fillRanges(target, advanceAutoSkip(target, "", autoSpace), givenRanges) : "",
  );
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const [errorChar, setErrorChar] = useState<string | null>(null);
  const internalInputRef = useRef<HTMLInputElement>(null);
  const inputRef = externalInputRef ?? internalInputRef;
  const errorTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const completeTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const completedRef = useRef(false);
  // The second letter of a spelled-out ae/oe/ue/ss that the next keystroke may be (see secondLetterToSwallow).
  const swallowRef = useRef<string | null>(null);

  // Per-sentence WPM/accuracy — reset alongside everything else on resetKey
  // change, same as the rest of this hook's state (see the reset effect
  // below). startTimeRef is set lazily on the first keystroke, not on
  // mount, so time spent reading the sentence before typing never counts
  // against WPM.
  const startTimeRef = useRef<number | null>(null);
  const correctKeystrokesRef = useRef(0);
  const totalKeystrokesRef = useRef(0);
  /** When the last letter landed: the numbers stand still from then on. */
  const endedAtRef = useRef<number | null>(null);
  const finishRef = useRef<(() => void) | null>(null);
  const [, setStatsTick] = useState(0);
  // Kept with the key it was meant for, not consumed on first use: React may
  // run the reset effect twice on mount (Strict Mode), and both runs must
  // start from the same text.
  const seedRef = useRef({ key: resetKey, typed: initialTyped });

  // Reset cleanly whenever we move to a new sentence. A sentence can itself
  // start with punctuation (e.g. an opening quote), so the auto-skip pass
  // runs here too, not just after each accepted keystroke below.
  useEffect(() => {
    const seed = seedRef.current.key === resetKey ? (seedRef.current.typed ?? "") : "";
    const start = advanceAutoSkip(target, isValidPrefixEdit(target, seed) ? seed : "", autoSpace);
    setTyped(fillRanges(target, start, givenRanges));
    setErrorIndex(null);
    setErrorChar(null);
    completedRef.current = false;
    clearTimeout(errorTimeoutRef.current);
    clearTimeout(completeTimeoutRef.current);
    startTimeRef.current = null;
    endedAtRef.current = null;
    finishRef.current = null;
    correctKeystrokesRef.current = 0;
    totalKeystrokesRef.current = 0;
    if (autoFocus) inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a reset happens only for a new sentence
  }, [resetKey, inputRef, autoFocus]);

  useEffect(() => {
    return () => {
      clearTimeout(errorTimeoutRef.current);
      clearTimeout(completeTimeoutRef.current);
    };
  }, []);

  // Typing always wins the keyboard, no matter what was last clicked —
  // the replay button, a word (for its pronunciation), the speed control,
  // anything. Without this, a keystroke fired right after any of those
  // clicks lands on whatever element happens to still be focused (a
  // <button> swallows character keys silently) instead of the sentence
  // input, forcing an extra click back onto the input before typing can
  // continue — exactly the interruption this hook exists to avoid.
  // Listening at the document level (not on the input itself) is what lets
  // this reach regardless of which element the browser last focused.
  // Deliberately narrow about which keydowns it acts on: real character
  // keys and Backspace only (event.key.length === 1 covers letters,
  // digits, punctuation, and space — never "Enter"/"Tab"/"ArrowLeft"/etc,
  // whose length is > 1), skipping modifier combos (so Ctrl/Cmd shortcuts
  // like copy/paste/refresh still reach the browser) and IME composition
  // (isComposing) so this never fights an active East-Asian input method.
  // Refocusing during the keydown phase — before the browser's own default
  // action for that key runs — is what lets the very same keystroke that
  // triggered the refocus land in the input instead of being lost.
  useEffect(() => {
    function handleGlobalKeydown(event: KeyboardEvent) {
      if (completedRef.current) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      if (event.key.length !== 1 && event.key !== "Backspace") return;

      const active = document.activeElement;
      if (active === inputRef.current) return;
      // Never steal focus from a genuine text-entry control elsewhere on
      // the page (there isn't one on this screen today, but this is what
      // keeps that true if one is ever added nearby).
      if (
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        (active instanceof HTMLElement && active.isContentEditable)
      ) {
        return;
      }

      inputRef.current?.focus();
    }

    document.addEventListener("keydown", handleGlobalKeydown);
    return () => document.removeEventListener("keydown", handleGlobalKeydown);
  }, [inputRef]);

  // Forces a re-render every STATS_TICK_MS while the sentence is actively
  // being typed, purely so the WPM figure keeps visibly ticking between
  // keystrokes (elapsed time keeps moving even when typed doesn't) — not
  // needed for correctness, only for the live-feeling display.
  useEffect(() => {
    if (!startTimeRef.current || completedRef.current) return;
    const interval = setInterval(() => setStatsTick((n) => n + 1), STATS_TICK_MS);
    return () => clearInterval(interval);
  }, [typed]);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      // Once a sentence is done, ignore stray input until the next one resets us.
      if (completedRef.current) {
        const extra = event.target.value.charAt(typed.length);
        if (extra) onExtraChar?.(extra);
        return;
      }

      const value = event.target.value;
      if (startTimeRef.current === null) startTimeRef.current = Date.now();

      if (value.length <= typed.length) {
        // A trailing backspace always leaves a valid prefix of `target`, but a
        // native input also allows placing the cursor mid-string and deleting
        // there — which can produce a `value` that's no longer a prefix at
        // all. Only accept the edit when it still is; otherwise ignore it and
        // let the controlled input snap back to the last valid `typed` state,
        // so `typed.length` positions never silently stop matching `target`.
        if (isValidPrefixEdit(target, value)) {
          let next = value;
          if (autoSpace) {
            // The space after a word was never typed by the learner: the backspace that
            // removed it takes the word's last letter too. Never below the opening skips.
            next = backspaceOverAutoSkips(typed.slice(value.length), value);
            const opening = advanceAutoSkip(target, "", true);
            if (next.length < opening.length) next = opening;
          }
          swallowRef.current = null;
          if (givenRanges.length > 0) next = backspaceOverRanges(target, next, givenRanges);
          setTyped(next);
          setErrorIndex(null);
          setErrorChar(null);
        }
        return;
      }

      // Only ever examine the single next character — protects against
      // paste/autofill/IME handing us more than one new character at once.
      // `nextChar` is read from the <input>'s own resolved value, i.e. the
      // real character the learner's active keyboard layout generated —
      // see isCorrectChar's doc comment for why that's the only correct
      // thing to compare against a KeyboardEvent-derived value.
      const nextChar = value.charAt(typed.length);

      // Auto space: a space the learner presses out of habit is no mistake and no keystroke.
      if (autoSpace && /\s/.test(nextChar) && !/\s/.test(target.charAt(typed.length))) return;

      // German: the second letter of ae/oe/ue/ss after a special letter is no mistake and no keystroke.
      const pendingSwallow = swallowRef.current;
      swallowRef.current = null;
      if (foldDiacritics && pendingSwallow !== null && nextChar.toLowerCase() === pendingSwallow) {
        return;
      }

      totalKeystrokesRef.current += 1;

      if (isCorrectChar(target, typed.length, nextChar, foldDiacritics)) {
        correctKeystrokesRef.current += 1;
        const targetChar = target.charAt(typed.length);
        const standIn = foldDiacritics && isPlainStandIn(targetChar, nextChar);
        // A stand-in letter is stored as the sentence's own letter (ä, not a), so the typed text stays a prefix of the sentence.
        if (standIn && nextChar.toLowerCase() === plainLetterFor(targetChar)) {
          swallowRef.current = secondLetterToSwallow(targetChar, target.charAt(typed.length + 1));
        }
        const updated = fillRanges(
          target,
          advanceAutoSkip(target, typed + (standIn ? targetChar : nextChar), autoSpace),
          givenRanges,
        );
        setTyped(updated);
        setErrorIndex(null);
        setErrorChar(null);
        onCorrectChar?.();

        if (updated.length === target.length) {
          completedRef.current = true;
          const endedAt = Date.now();
          endedAtRef.current = endedAt;
          const finish = () => {
            if (finishRef.current !== finish) return;
            finishRef.current = null;
            clearTimeout(completeTimeoutRef.current);
            const finalElapsedMs = startTimeRef.current
              ? endedAt + Math.min(completeDelayMs, SETTLE_MS) - startTimeRef.current
              : 0;
            onComplete?.(calculateWpm(correctKeystrokesRef.current, finalElapsedMs));
          };
          finishRef.current = finish;
          completeTimeoutRef.current = setTimeout(finish, completeDelayMs);
        }
      } else {
        setErrorIndex(typed.length);
        setErrorChar(nextChar);
        clearTimeout(errorTimeoutRef.current);
        errorTimeoutRef.current = setTimeout(() => {
          setErrorIndex(null);
          setErrorChar(null);
        }, errorDelayMs);
        onErrorChar?.(nextChar);
      }
    },
    [
      typed,
      target,
      autoSpace,
      foldDiacritics,
      givenRanges,
      onCorrectChar,
      onErrorChar,
      onExtraChar,
      onComplete,
      completeDelayMs,
      errorDelayMs,
    ],
  );

  const handlePaste = useCallback((event: ClipboardEvent<HTMLInputElement>) => {
    // Typing is the point — block pasting the answer in wholesale.
    event.preventDefault();
  }, []);

  /** Ends the completion delay at once. Does nothing before the last letter, or after the delay. */
  const finishNow = useCallback(() => finishRef.current?.(), []);

  const focus = useCallback(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  const letterStates: LetterState[] = useMemo(
    () => getLetterStates(target, typed, errorIndex),
    [target, typed, errorIndex],
  );

  const elapsedMs = startTimeRef.current
    ? (endedAtRef.current ?? Date.now()) - startTimeRef.current
    : 0;
  const wpm = calculateWpm(correctKeystrokesRef.current, elapsedMs);
  const accuracy = calculateAccuracy(correctKeystrokesRef.current, totalKeystrokesRef.current);

  return {
    typed,
    errorIndex,
    errorChar,
    isComplete: typed.length === target.length,
    letterStates,
    inputRef,
    handleChange,
    handlePaste,
    focus,
    finishNow,
    wpm,
    accuracy,
  };
}
