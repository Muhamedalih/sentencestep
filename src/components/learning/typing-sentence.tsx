"use client";

import { foldsDiacritics, languageOfContentId } from "@/lib/learn-language";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { CurrentWordLabel } from "@/components/learning/current-word-label";
import { LessonSettings } from "@/components/learning/lesson-settings";
import { ConversationBubble, StoryHeaderRow } from "@/components/learning/sentence-chrome";
import { TypingStats } from "@/components/learning/typing-stats";
import { LaptopLessonNumbers } from "@/components/laptop-visual/lesson/numbers";
import { LessonBar } from "@/components/lesson-look/bar";
import lookStyles from "@/components/lesson-look/look.module.css";
import { useSpokenWord } from "@/components/lesson-look/voice-walk";
import { usePhoneLesson } from "@/components/phone-visual/lesson/context";
import phoneStyles from "@/components/phone-visual/lesson/lesson.module.css";
import { ToolsRow } from "@/components/phone-visual/lesson/tools-row";
import { TypingText } from "@/components/learning/typing-text";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import { useLessonFontSettings } from "@/components/providers/lesson-font-settings-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useAudioClip } from "@/hooks/use-audio-clip";
import { useListenFromHere } from "@/hooks/use-listen-from-here";
import type { PronunciationButtonHandle } from "@/components/learning/pronunciation-button";
import type { WordCardsApi } from "@/hooks/use-saved-cards";
import { useTypingEngine } from "@/hooks/use-typing-engine";
import { resolveSectionFontFamily } from "@/lib/admin/lesson-font-settings";
import {
  isMistakeWorthTracking,
  isTrackableWord,
  isWordWorthSaving,
  normalizeMistakeWord,
  savableWordIndices,
} from "@/lib/mistakes/normalize";
import { sentenceLength } from "@/lib/lesson-look/sentence";
import { shownText } from "@/lib/lessons/shown-text";
import { getCurrentWordIndex, locateWordAtCharIndex, type LetterState } from "@/lib/typing";
import type { LearningMode, Sentence } from "@/types/content";

interface TypingSentenceProps {
  sentence: Sentence;
  mode: LearningMode;
  /** Called with this sentence's final WPM once its completion delay elapses. Permission lessonLook also says whether the sentence's sound was already asked for (`onClosing`), and the letter the learner went on with before the delay was over. */
  onComplete: (wpm: number, sounded?: boolean, nextChar?: string) => void;
  onCorrectLetter: () => void;
  /** Called with the wrong character the learner's keyboard produced. */
  onErrorLetter?: (char: string) => void;
  onAudioPlay?: () => void;
  /**
   * Fired once, right before onComplete, only when at least one word in
   * this sentence had a wrong keystroke — never per keystroke or per error
   * (see the ref below): "Fix Your Mistakes" registers a word the moment
   * the sentence it was mistyped in is finished, not on every wrong
   * character, which is what keeps this from becoming a database write per
   * keystroke. Words are raw (un-normalized) tokens; normalization happens
   * server-side (see recordSentenceMistakesAction). `errorIndexes` are every
   * distinct wrong-keystroke position within that raw word token itself
   * (not the whole sentence) — what Fix Your Mistakes' red-letter hint is
   * keyed on (see record_mistake's error_indexes column).
   */
  onSentenceMistakes?: (
    sentenceId: string,
    words: { word: string; errorIndexes: number[] }[],
  ) => void;
  /** This lesson's already-resolved voice (lesson.voiceId ?? globalDefaultVoiceId) — see resolveVoiceId. Null means no Kokoro voice applies; PronunciationButton behaves exactly as it always has. */
  resolvedVoiceId?: string | null;
  /** Conversation-mode speaker -> voice_id overrides (see lesson_speaker_voices) — empty/undefined for every other mode, in which case sentenceVoiceId below always falls through to resolvedVoiceId. */
  speakerVoiceMap?: Record<string, string>;
  /** Stories mode only — the lesson's own title, shown in the header row so a learner mid-story still sees which one they're in (previously only screen-reader-only, via LessonSession's own <h1>). Unused by every other mode. */
  storyTitle?: string;
  /** Stories mode only — 1-based position and lesson total, merged into this component's own header row instead of LessonSession's separate counter row (see that component's doc comment). Also drives the small progress ring around the book icon. */
  sentenceNumber?: number;
  totalSentences?: number;
  /** Stories mode only — LessonSession's pre-formatted "~n min left" string (see its own storyTimeRemainingLabel), already localized; this component never computes or formats it itself. */
  storyTimeRemainingLabel?: string;
  /** Server-side pre-resolved `{contentId: audioUrl}` for this sentence's trackable words (LessonSession passes this only for the lesson's first sentence — see its own doc comment and LessonPage's lookupCachedWordAudioUrls call). Registered into the shared resolved-audio cache on mount so a word click here skips the resolve round trip entirely, closing the one gap the next-sentence word prefetch below can't: the very first sentence has no PREVIOUS sentence to have prefetched its words during. undefined for every other sentence, which behaves exactly as before. */
  wordAudioUrls?: Record<string, string>;
  /**
   * Whether this lesson session has already been started (LessonSession
   * owns this, not local state here, precisely because it must survive
   * this component's own per-sentence remount — see the `key={sentence.id}`
   * on every caller). Gates the input's focus-on-mount and the narration's
   * autoPlay — never the overlay's own presence in the DOM, see
   * `showTapToStart`'s doc comment for why those two had to be split.
   * Normal/Stories only: Conversation never gates on it. Undefined behaves
   * as already-started (every other caller, and the admin preview, keeps
   * today's immediate-autofocus/autoplay behavior unchanged).
   */
  hasStarted?: boolean;
  /**
   * Whether to render TapToStartOverlay at all — deliberately NOT derived
   * from `hasStarted` (which folds in a client-only "is this actually a
   * mobile viewport" check LessonSession can't know during SSR). A value
   * that mismatches between the server-rendered HTML and the client's first
   * render is exactly what a hydration mismatch is, and for a WHOLE EXTRA
   * ELEMENT (not just an attribute), that reliably left the overlay never
   * actually appearing in the committed DOM at all in testing — the
   * server's "no overlay" version won even once the client "corrected"
   * itself. `showTapToStart` instead reflects only `tapped` (LessonSession's
   * own plain `useState(false)`, identical on server and client, so there's
   * nothing to reconcile), and relies purely on TapToStartOverlay's own
   * `tap-gate` CSS class — evaluated by the browser at paint time, not
   * baked into the markup one way or the other — to stay invisible on
   * tablet/desktop. Undefined behaves as "never show it" (every caller that
   * doesn't pass it, including Conversation and the admin preview).
   */
  showTapToStart?: boolean;
  /** Normal mode only («مشهدك»): the tools row keeps only a visible sound button — no speed, no settings. */
  minimalTools?: boolean;
  /** Fired once, the first time the learner taps the mobile-only "tap to start" overlay below — see `showTapToStart`'s own doc comment. */
  onStart?: () => void;
  /** Personal word cards (admin feature): when present, the current-word label shows a save star. null/undefined = the feature is off here. */
  wordCards?: WordCardsApi | null;
  /** Stories mode only — steps back one sentence (LessonSession owns the actual state change). Rendered as a small button beside the counter only when provided AND sentenceNumber > 1; every other mode gets its own copy of this button from LessonSession's separate counter row instead. */
  onGoBack?: () => void;
  /** Stories mode only — steps forward again, one sentence. LessonSession only ever passes this when sentenceNumber is still behind maxSentenceIndexReached (see its own doc comment) — undefined otherwise, which is what hides the button entirely rather than this component re-deriving that condition itself. */
  onGoForward?: () => void;
  /** Normal mode only (the opening lesson's helps, permission openerHelp): drawn right under the translation line, never over the sentence. */
  belowTranslation?: ReactNode;
  /** Normal mode only: every existing way of hearing this sentence failed (see PronunciationButton's onAllAudioFailed). */
  onAudioFailed?: () => void;
  /** Dictation handing a half-typed sentence back (the learner gave up, or switched Dictation off): the part already typed correctly, as the keystroke engine's own buffer. Read once, when this sentence mounts. */
  initialTyped?: string;
  /** The words that already had wrong letters in that dictation attempt, folded into this sentence's own mistakes so Fix Your Mistakes hears about them once, when the sentence is finished. Read once, on mount. */
  initialMistakes?: { word: string; errorIndexes: number[] }[];
  /** Permission lessonLook: the sentence was finished, and closes on the screen for a moment first. Its sound belongs here. */
  onClosing?: () => void;
  /** Permission lessonLook: a word question follows this sentence, so typing on does not skip its ending. */
  questionFollows?: boolean;
  /** Permission lessonLook: the word question asked inside this sentence, in its translation's place. The sentence stands finished. */
  question?: {
    word: number;
    answered: boolean;
    body: ReactNode;
    /** The sentence was written in Dictation, whose screen has gone: this one only shows it, silent, with that try's numbers. */
    shown: { wpm: number; accuracy: number } | null;
  } | null;
}

/** Permission lessonLook: how long a finished sentence stays before the next one, or before its question. */
const CLOSE_MS = 900;
const CLOSE_BEFORE_QUESTION_MS = 850;
/** When the sentence's sound comes after the last letter: where it always came. */
const SOUND_MS = 350;
/** How long a wrong key stays marked, long enough to read it. */
const MISTAKE_MS = 620;

export function TypingSentence({
  sentence,
  mode,
  onComplete,
  onCorrectLetter,
  onErrorLetter,
  onAudioPlay,
  onSentenceMistakes,
  resolvedVoiceId,
  speakerVoiceMap,
  storyTitle,
  sentenceNumber,
  totalSentences,
  storyTimeRemainingLabel,
  wordAudioUrls,
  hasStarted = true,
  showTapToStart = false,
  minimalTools = false,
  onStart,
  onGoBack,
  onGoForward,
  wordCards,
  belowTranslation,
  onAudioFailed,
  initialTyped,
  initialMistakes,
  onClosing,
  questionFollows = false,
  question = null,
}: TypingSentenceProps) {
  // This exact sentence's voice: a Conversation speaker's assigned voice
  // when one exists, otherwise the lesson-wide resolvedVoiceId (unchanged
  // behavior for Normal/Stories, and for a Conversation speaker with no
  // assignment yet). Named distinctly from the `kokoroVoiceId` prop below
  // it feeds — that prop name predates ElevenLabs and is now misleading
  // (it's "the resolved voice for this sentence, whichever provider"), but
  // is left as-is to keep this diff small.
  const sentenceVoiceId =
    (mode === "conversation" && sentence.speaker && speakerVoiceMap?.[sentence.speaker]) ||
    resolvedVoiceId;
  const reducedMotion = useReducedMotion() ?? false;
  const { dir, t } = useLocale();
  // The phone lesson screen (permission mobilePhoneUx): tools row at the start, a 32px sentence, the numbers kept in view above the keyboard.
  const featureRollouts = useFeatures().rollouts;
  const phoneUx = featureRollouts.mobilePhoneUx && mode === "normal";
  // Approved mock-up reports/word-meaning-and-resume-audio-mockup-2026-12-13.html:
  // a tapped word shows its meaning (wordTapMeaning), and the sentence plays again
  // from the word being typed (listenFromHere; Normal lessons and Stories). The meaning
  // bubble is for Stories alone: few Normal lessons have word-by-word meanings.
  const wordTapMeaning = featureRollouts.wordTapMeaning && mode === "stories";
  // listenFromHere is switched off for everyone, Admins included (owner, 2026-12-18:
  // learners heard the sentence replay by itself). The permission row stays so it
  // can be brought back on purpose later.
  const listenFromHereOn = false as boolean;
  // Admin -> Fonts' per-section override (see resolveSectionFontFamily) —
  // `mode` is exactly a LearningSection value ("normal"/"stories"/
  // "conversation"), so this reads directly off it. undefined (no admin
  // override for this section) leaves every mode's font exactly as it was
  // before this setting existed, Stories' own font-serif utility included.
  const sectionFontFamily = resolveSectionFontFamily(useLessonFontSettings(), mode);
  const textStyle = sectionFontFamily ? { fontFamily: sectionFontFamily } : undefined;
  // The support-language translation for the CURRENT locale, resolved
  // server-side (see fetchLessons'/fetchLessonById's optional `locale`
  // param and Sentence.supportText's doc comment in types/content.ts).
  // Falls back to the English sentence itself — NEVER to `sentence.ar` —
  // when no translation exists yet for the active locale (e.g. Spanish
  // content not authored yet): showing Arabic under a Spanish-selected UI
  // would be silently wrong, whereas English is always literally true and
  // the fetch layer already logs a dev-only warning for this exact case.
  const supportText = sentence.supportText ?? shownText(sentence);
  // What stands on the screen and is typed over; the sounds are found by `sentence.en`.
  const shown = shownText(sentence);
  // A fresh Map per TypingSentence instance — this component remounts once
  // per sentence (see its `key={sentence.id}` in LessonSession), so no
  // explicit reset-on-resetKey-change is needed; a brand new ref is exactly
  // "this sentence attempt's mistakes so far," keyed on the raw word token
  // with every distinct word-relative wrong-keystroke position seen this
  // attempt (a Set, since retyping the same wrong position twice — e.g.
  // after a shake-and-retry — must still only count once).
  const mistakeWordsRef = useRef<Map<string, Set<number>>>(new Map());
  useEffect(() => {
    // Mount-only: mistakes a dictation attempt at this same sentence already
    // made. (An effect, not the ref's initial value, so Strict Mode's second
    // run merges into the same sets instead of doubling anything.)
    for (const { word, errorIndexes } of initialMistakes ?? []) {
      const positions = mistakeWordsRef.current.get(word) ?? new Set<number>();
      for (const index of errorIndexes) positions.add(index);
      mistakeWordsRef.current.set(word, positions);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Permission lessonLook, in a story.
  const lessonLook = usePhoneLesson()?.look ?? null;
  const look = mode === "stories" ? lessonLook : null;
  const soundedRef = useRef(false);
  const nextCharRef = useRef<string | undefined>(undefined);

  function handleComplete(wpm: number) {
    if (mistakeWordsRef.current.size > 0) {
      onSentenceMistakes?.(
        sentence.id,
        [...mistakeWordsRef.current.entries()].map(([word, indexes]) => ({
          word,
          errorIndexes: [...indexes].sort((a, b) => a - b),
        })),
      );
    }
    if (look) onComplete(wpm, soundedRef.current, nextCharRef.current);
    else onComplete(wpm);
  }

  const engine = useTypingEngine({
    target: shown,
    resetKey: sentence.id,
    onComplete: handleComplete,
    onCorrectChar: onCorrectLetter,
    onErrorChar: onErrorLetter,
    ...(look
      ? {
          completeDelayMs: questionFollows ? CLOSE_BEFORE_QUESTION_MS : CLOSE_MS,
          errorDelayMs: MISTAKE_MS,
          // The learner is already on the next sentence's first letter: it comes at once, with the letter.
          onExtraChar: (char: string) => {
            if (questionFollows || question) return;
            nextCharRef.current = char;
            engine.finishNow();
          },
        }
      : {}),
    // The actual root cause of the keyboard opening before the mobile "tap
    // to start" gate was tapped: this hook refocuses the input on every
    // resetKey change independently of TypingText's own autoFocus prop
    // (which only ever covered TypingText's OWN mount-time focus call) —
    // both need to read the same gate.
    autoFocus: hasStarted,
    initialTyped,
    // German (permission germanTrack): the plain letter stands in for ä, ö, ü, ß, see german-typing.ts.
    foldDiacritics: foldsDiacritics(languageOfContentId(sentence.id)),
  });

  // Fires once per genuinely new wrong keystroke (errorIndex transitions
  // null → a position, including a repeat wrong attempt at the same
  // position once the engine's own error flash has cleared it back to
  // null) — every distinct wrong position for a word is added to that
  // word's own Set, so a word mistyped at more than one letter this attempt
  // is remembered at all of them, not just the first.
  useEffect(() => {
    if (engine.errorIndex === null) return;
    const located = locateWordAtCharIndex(shown, engine.errorIndex);
    if (!located || !isMistakeWorthTracking(located.word)) return;
    const positions = mistakeWordsRef.current.get(located.word) ?? new Set<number>();
    positions.add(engine.errorIndex - located.startOffset);
    mistakeWordsRef.current.set(located.word, positions);
  }, [engine.errorIndex, shown]);
  // Permission lessonLook: the finished sentence closes on the screen, with its sound; Enter goes on at once.
  const closing = Boolean(look) && engine.isComplete && !question;
  const onClosingRef = useRef(onClosing);
  onClosingRef.current = onClosing;
  const { finishNow } = engine;
  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => {
      soundedRef.current = true;
      onClosingRef.current?.();
    }, SOUND_MS);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" || event.repeat || questionFollows) return;
      event.preventDefault();
      finishNow();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closing, questionFollows, finishNow]);
  // On a phone the question needs more room than the translation it replaces, so the sentence has to go up a
  // little: it slides there. (On a laptop it does not move, see SentenceQuestion.)
  const groupRef = useRef<HTMLDivElement>(null);
  const closedTopRef = useRef<number | null>(null);
  const asking = Boolean(question);
  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group || !(closing || asking)) return;
    const top = group.getBoundingClientRect().top;
    const from = closedTopRef.current;
    closedTopRef.current = asking ? null : top;
    if (!asking || from === null || Math.abs(from - top) < 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    group.animate?.([{ transform: `translateY(${from - top}px)` }, { transform: "none" }], {
      duration: 300,
      easing: "cubic-bezier(.22,1,.36,1)",
    });
  }, [closing, asking]);
  const [voiceOn, setVoiceOn] = useState(false);
  const spokenWord = useSpokenWord({
    text: sentence.en,
    playing: Boolean(look) && voiceOn && !question,
    times: look?.wordTimes?.[sentence.id],
  });
  // Under its question the sentence stands whole, whoever wrote it (Dictation has no typed letters to show).
  const shownTyped = question ? shown : engine.typed;
  const shownStates = useMemo<LetterState[]>(
    () => (question ? Array.from(shown, () => "correct" as LetterState) : engine.letterStates),
    [question, shown, engine.letterStates],
  );

  const wordClip = useAudioClip(undefined, { shared: true });
  const { resolveSentenceWord, registerResolvedAudio } = usePronunciationSettings();
  // Only the latest click plays: a slow earlier word must not start after a later, faster one.
  const wordRequestRef = useRef(0);

  // Feeds LessonPage's server-side pre-resolution (see wordAudioUrls' own
  // doc comment) into the SAME shared cache resolveAudio itself checks
  // first — a word click below is then a synchronous cache hit, not just a
  // faster network call. Effect (not read during render) because
  // registerResolvedAudio writes to a ref, never triggers a re-render, and
  // only needs to happen once when this data arrives.
  useEffect(() => {
    if (!wordAudioUrls) return;
    for (const [contentId, url] of Object.entries(wordAudioUrls)) {
      registerResolvedAudio(contentId, url);
    }
  }, [wordAudioUrls, registerResolvedAudio]);

  /**
   * A word click's real voice, same rule as PronunciationButton's own
   * `kokoroVoiceId` prop (sentenceVoiceId, computed above) — never a
   * different provider/voice than the sentence it's part of. Normally a
   * synchronous cache hit, already downloaded into memory: LessonSession's
   * word-audio window loads this sentence's words the moment the lesson opens
   * and the next sentence's while this one is being typed (see
   * WordAudioPreloader). Only a click that beats that preload joins it — moved
   * to the front of the queue — instead of starting its own request. A
   * paid-provider sentence voice (Cartesia for Normal lessons, ElevenLabs for
   * Stories) gets a gender-matched free Edge-TTS substitute for just this one
   * word (see resolvePronunciationAudioAction's own doc comment) — the
   * sentence's own paid voice is never touched, only this isolated word is
   * spoken by a different (free) voice.
   *
   * The word-timing "play a slice of the sentence's own clip" path
   * (2026-09-11) was tried here and pulled back the same day: it never
   * reproduced cleanly for the user despite fixing every issue found in
   * testing (see git history on this function for that whole arc) — kept as
   * standalone, unused infrastructure (word-timing.ts, the
   * sentence_word_timings table) rather than deleted, in case it's revisited
   * later, but this call site never calls resolveWordTimings or slice-plays.
   */
  async function handleWordClick(word: string) {
    if (!sentenceVoiceId || !isTrackableWord(word)) return;
    const request = ++wordRequestRef.current;
    const url = await resolveSentenceWord({
      sentenceId: sentence.id,
      text: sentence.en,
      voiceId: sentenceVoiceId,
      key: normalizeMistakeWord(word),
    });
    if (url && request === wordRequestRef.current) wordClip.play(url);
  }

  // Permission phoneVisual, on a phone: the replay and the settings go to the row above the keyboard,
  // and the line above the sentence hears how much of it is typed.
  const phoneLesson = usePhoneLesson(shownTyped.length / Math.max(1, shown.length));
  const settingsRef = useRef<PronunciationButtonHandle>(null);
  const listen = useListenFromHere({
    enabled: listenFromHereOn,
    sentenceId: sentence.id,
    text: sentence.en,
    voiceId: sentenceVoiceId,
    typedLength: engine.typed.length,
    complete: engine.isComplete,
    started: hasStarted,
    handleRef: settingsRef,
  });
  const fromHere = listenFromHereOn
    ? {
        onPress: listen.playFromHere,
        autoResume: listen.autoResume,
        onToggleAutoResume: listen.toggleAutoResume,
      }
    : undefined;
  const listenTag = listen.tag && (
    <span
      role="status"
      dir={dir}
      className="border-border/60 bg-card text-foreground pointer-events-none absolute top-full left-1/2 z-20 mt-2 flex -translate-x-1/2 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shadow-sm"
    >
      <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-current" />
      {(listen.tag.auto
        ? t.lessonSettings.replayingFromAuto
        : t.lessonSettings.replayingFrom
      ).replace("{word}", listen.tag.word)}
    </span>
  );

  const currentWordIndex = getCurrentWordIndex(shown, engine.typed.length);
  const currentWord = sentence.supportWordTranslations?.[currentWordIndex];
  // The current word's save star (Personal word cards) — only for a real
  // word (never a bare punctuation token), and only when the feature is open.
  const currentWordKey = currentWord ? normalizeMistakeWord(currentWord.en) : "";
  const currentWordSave =
    wordCards && currentWord && isWordWorthSaving(currentWord.en)
      ? {
          saved: wordCards.isSaved(currentWordKey),
          label: wordCards.isSaved(currentWordKey) ? t.myCards.removeWord : t.myCards.saveWord,
          onToggle: () => {
            wordCards.toggle({
              word: currentWordKey,
              meaning: currentWord.text,
              wordIndex: currentWordIndex,
              sentenceId: sentence.id,
              sentenceEn: sentence.en,
            });
            engine.inputRef.current?.focus();
          },
        }
      : undefined;

  function saveForWord(wordIndex: number) {
    const word = sentence.supportWordTranslations?.[wordIndex];
    if (!wordCards || !word || !isWordWorthSaving(word.en)) return undefined;
    const key = normalizeMistakeWord(word.en);
    const saved = wordCards.isSaved(key);
    return {
      saved,
      label: saved ? t.myCards.removeWord : t.myCards.saveWord,
      onToggle: () => {
        wordCards.toggle({
          word: key,
          meaning: word.text,
          wordIndex,
          sentenceId: sentence.id,
          sentenceEn: sentence.en,
        });
        engine.inputRef.current?.focus();
      },
    };
  }

  // No enter/exit animation here (initial: false, no exit prop) —
  // animating this element on mount/unmount, combined with
  // AnimatePresence's exit-then-enter sequencing, reliably produced a
  // stuck render in testing (the next sentence's content committed to the
  // DOM but never painted, sometimes for several seconds) once this
  // component grew a second useSpeech() instance and a layout-effect-
  // driven underline sharing the same animating subtree. Rendering the
  // next sentence instantly, with no transition to wait on, sidesteps it
  // entirely and is more important here than the transition polish.
  const enterExit = {
    initial: false as const,
  };

  // Story Vocabulary feature (see src/lib/content/story-vocabulary.ts) —
  // only stories-mode sentences ever carry targetVocabularyIndices, but the
  // mode check here is what keeps this scoped to Stories even if that ever
  // changed; normal/conversation rendering is completely unaffected.
  const targetVocabularyIndices =
    mode === "stories" && sentence.targetVocabularyIndices
      ? new Set(sentence.targetVocabularyIndices)
      : undefined;

  // Personal word cards: only some words can be saved (see isWordWorthSaving),
  // so in Normal lessons those words carry a dotted underline — the learner
  // can see at a glance which words are worth a star instead of wondering
  // about every one. Stories keeps its own vocabulary marks untouched.
  const savableIndices = useMemo(
    () => (wordCards && mode === "normal" ? savableWordIndices(shown) : undefined),
    [wordCards, mode, shown],
  );

  function renderText(sizeClass: string, enableWordClick = false) {
    return (
      <TypingText
        target={shown}
        typed={shownTyped}
        letterStates={shownStates}
        inputRef={engine.inputRef}
        onChange={question ? ignoreTyping : engine.handleChange}
        onPaste={engine.handlePaste}
        reducedMotion={reducedMotion}
        textClassName={cn(
          sizeClass,
          "lesson-sentence",
          look
            ? lookStyles.words
            : cn(
                phoneLesson?.phone && phoneStyles.words,
                phoneLesson?.phone && mode === "stories" && phoneStyles.serif,
              ),
        )}
        textStyle={textStyle}
        // A word that is being asked about does not tell its meaning.
        onWordClick={
          enableWordClick && !question ? (word) => void handleWordClick(word) : undefined
        }
        targetVocabularyIndices={targetVocabularyIndices}
        savableWordIndices={savableIndices}
        autoFocus={hasStarted}
        {...(look
          ? {
              look: {
                meanings: sentence.supportWordTranslations,
                meaningDir: dir,
                spokenWord,
                pressed: engine.errorChar,
                asked: question && { word: question.word, answered: question.answered },
              },
            }
          : {})}
        {...(wordTapMeaning && enableWordClick && !question && sentence.supportWordTranslations
          ? {
              wordTranslations: sentence.supportWordTranslations,
              translationDir: dir,
              meaningBubble: { sayLabel: t.lessonSettings.sayWord, getSave: saveForWord },
            }
          : {})}
      />
    );
  }

  if (mode === "conversation") {
    return (
      <ConversationBubble speaker={sentence.speaker}>
        {showTapToStart && (
          <TapToStartOverlay
            heading={t.lesson.tapToStartHeading}
            body={t.lesson.tapToStartBody}
            onStart={() => {
              engine.inputRef.current?.focus();
              onStart?.();
            }}
          />
        )}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:gap-2">
          <div className="min-w-0 flex-1">
            {renderText("text-[clamp(1.5rem,1.1rem+2.2vw,2.75rem)]")}
          </div>
          <div className="flex shrink-0 items-center gap-2 max-sm:self-end">
            <LessonSettings
              text={sentence.en}
              audioUrl={sentence.audioUrl}
              onPlay={onAudioPlay}
              autoPlay={hasStarted}
              resetKey={sentence.id}
              inputRef={engine.inputRef}
              kokoroVoiceId={sentenceVoiceId}
              contentType="sentence"
              contentId={sentence.id}
            />
          </div>
        </div>
        <p
          data-own-dir=""
          className="mt-4 text-lg text-[var(--lesson-subtitle)] select-none"
          dir={dir}
        >
          {supportText}
        </p>
      </ConversationBubble>
    );
  }

  // Shared by normal/stories below: on desktop this column is stretched to
  // the full illustration-row height (see LessonSession's items-stretch),
  // but a plain block child only ever grows to its own content's height —
  // nothing was claiming the leftover. lg:h-full + lg:flex-col here, plus
  // the flex-1 spacer placed before the translation line, hands that
  // leftover space to the gap between the sentence and its
  // translation/stats — using the space through container sizing instead
  // of inflating the sentence's own font/line-height (which is
  // width-calibrated to keep line-wrapping predictable; growing it was
  // tried and it changed real sentences from 2 lines to 3). When content is
  // already tall enough to fill or exceed the row (long Story sentences),
  // the spacer simply resolves to 0 height — verified live, byte-for-byte
  // identical layout to before.
  const spacer = <div aria-hidden="true" className="lg:flex-1" />;

  if (mode === "stories") {
    return (
      <motion.div
        {...enterExit}
        className={cn("relative lg:flex lg:h-full lg:flex-col", look && lookStyles.fill)}
      >
        {showTapToStart && (
          <TapToStartOverlay
            heading={t.lesson.tapToStartHeading}
            body={t.lesson.tapToStartBody}
            onStart={() => {
              engine.inputRef.current?.focus();
              onStart?.();
            }}
          />
        )}
        <StoryHeaderRow
          storyTitle={storyTitle}
          sentenceNumber={sentenceNumber}
          totalSentences={totalSentences}
          storyTimeRemainingLabel={storyTimeRemainingLabel}
          onGoBack={onGoBack}
          onGoForward={onGoForward}
          className={cn(phoneLesson?.phone && "max-md:hidden", phoneLesson?.laptop && "md:hidden")}
        />
        <ToolsRow tag={listenTag}>
          {/* autoPlay is gated on hasStarted — mobile only (see its own doc
              comment): a guest who hasn't tapped the "tap to start" overlay
              yet shouldn't hear the first sentence narrate itself before
              they've even engaged with the lesson. Every sentence after the
              first, and every desktop/tablet session, keeps the original
              always-autoPlay behavior. */}
          <LessonSettings
            ref={settingsRef}
            fromHere={fromHere}
            text={sentence.en}
            audioUrl={sentence.audioUrl}
            onPlay={onAudioPlay}
            autoPlay={hasStarted && !question?.shown}
            resetKey={sentence.id}
            inputRef={engine.inputRef}
            kokoroVoiceId={sentenceVoiceId}
            contentType="sentence"
            contentId={sentence.id}
            onPlaying={look ? setVoiceOn : undefined}
          />
        </ToolsRow>
        {/* Centers this group (word label through stats) within whatever
            leftover height sits below the header row above — mirrors the
            "normal" branch's identical wrapper further down this file. Kept
            separate from the header on purpose: LessonSession's own column
            now top-aligns this whole component (see its own doc comment) so
            the header sits right under the progress bar, and this wrapper is
            what still centers the rest exactly as it always looked.
            Deliberately does NOT include the shared `spacer` (lg:flex-1) the
            "normal" branch below uses: that spacer only ever did anything
            once this wrapper actually had leftover height to give it (which
            it didn't until the header was pulled out above), and once it
            does, a flex-grow child inside a `justify-center` parent consumes
            ALL of that leftover space for itself, leaving nothing for
            justify-center to distribute — collapsing word label + sentence
            to the very top and shoving translation + stats to the very
            bottom instead of centering the group. Omitting it here is what
            keeps this group reading as one centered block, same as before
            the header was split out. */}
        <div
          className={cn(
            "lg:flex lg:flex-1 lg:flex-col lg:justify-center",
            look && lookStyles.group,
          )}
          ref={groupRef}
          data-look-group={look ? "" : undefined}
          data-len={look ? sentenceLength(shown) : undefined}
        >
          {/* Permission lessonLook: the meaning stands over the word itself (TypingText's look). */}
          {!look && (
            <div className={cn("mb-1", phoneLesson?.phone && phoneStyles.cue)}>
              <CurrentWordLabel word={currentWord} dir={dir} save={currentWordSave} />
            </div>
          )}
          {/* lg:text-[68px] (not clamp-scaled, unlike every other mode's
              renderText call): sized specifically for the narrow fixed-width
              Stories left column (see LessonSession's "content" grid) rather
              than as a share of the row's remaining width, so it no longer
              needs to shrink/grow with that column. Below lg:, where Stories'
              left column collapses to a plain stacked spacer, the original
              clamp() keeps governing size exactly as it always has.
              font-serif here (not on the translation line below, which is
              Arabic/Spanish/Turkish support text a Latin-serif stack doesn't
              actually cover) is deliberately scoped to only this mode's own
              English sentence text — the one place a "storybook" feel reads as
              intentional rather than just a random font swap. */}
          {renderText(
            "font-serif max-sm:text-[2rem] text-[clamp(3rem,1.4rem+4.5vw,7rem)] lg:text-[68px]",
            true,
          )}
          {question ? (
            // The translation keeps its room, unseen: the sentence stays where it was.
            <div className={lookStyles.line}>
              <p
                className={lookStyles.translation}
                data-own-dir=""
                data-unseen=""
                aria-hidden="true"
                dir={dir}
              >
                {supportText}
              </p>
              {question.body}
            </div>
          ) : (
            <p
              data-own-dir=""
              className={cn(
                look
                  ? cn("select-none", lookStyles.translation)
                  : "mt-6 text-xl text-[var(--lesson-subtitle)] select-none sm:text-2xl",
                !look && phoneLesson?.phone && phoneStyles.meaning,
              )}
              data-mistake={look && engine.errorIndex !== null ? "" : undefined}
              data-closed={closing ? "" : undefined}
              dir={dir}
            >
              {supportText}
            </p>
          )}
          {phoneLesson?.laptop && !look && (
            <div className="max-md:hidden">
              <LaptopLessonNumbers wpm={engine.wpm} accuracy={engine.accuracy} />
            </div>
          )}
          {!(phoneLesson?.laptop && phoneLesson.phone) && (
            <div
              className={cn(
                "compact-hide",
                phoneLesson?.phone && "max-md:hidden",
                phoneLesson?.laptop && "md:hidden",
              )}
            >
              <div className="compact-hide">
                <TypingStats wpm={engine.wpm} accuracy={engine.accuracy} centered />
              </div>
            </div>
          )}
        </div>
        {look && !phoneLesson?.laptop?.film?.on && (
          <LessonBar
            look={look}
            wpm={question?.shown?.wpm ?? engine.wpm}
            accuracy={question?.shown?.accuracy ?? engine.accuracy}
            asking={Boolean(question)}
            onReplay={() => {
              settingsRef.current?.replay();
              engine.inputRef.current?.focus();
            }}
          />
        )}
      </motion.div>
    );
  }

  return (
    <motion.div {...enterExit} className="relative lg:flex lg:h-full lg:flex-col">
      {showTapToStart && (
        <TapToStartOverlay
          heading={t.lesson.tapToStartHeading}
          body={t.lesson.tapToStartBody}
          onStart={() => {
            engine.inputRef.current?.focus();
            onStart?.();
          }}
        />
      )}
      <ToolsRow
        tag={listenTag}
        className={phoneUx ? "max-md:mb-3 max-md:justify-start" : undefined}
      >
        {/* autoPlay gated on hasStarted — see the Stories branch's identical comment above. */}
        <LessonSettings
          ref={settingsRef}
          fromHere={fromHere}
          text={sentence.en}
          audioUrl={sentence.audioUrl}
          onPlay={onAudioPlay}
          autoPlay={hasStarted}
          resetKey={sentence.id}
          inputRef={engine.inputRef}
          kokoroVoiceId={sentenceVoiceId}
          contentType="sentence"
          contentId={sentence.id}
          onAllAudioFailed={onAudioFailed}
          minimal={minimalTools}
        />
      </ToolsRow>
      {/* The current-word translation now lives INSIDE this centered group,
          immediately before the sentence it belongs to — not as a sibling
          before the group (an earlier version tried that, top-anchored
          "matching Stories mode's placement"). On a tall viewport, lg:flex-1
          + lg:justify-center centers this whole group within whatever
          column height is left, which pushed the sentence well down the
          page while the label stayed pinned at the very top — the two read
          as unrelated, with a huge gap between them, even though the actual
          margin between them was tiny. Being part of the same centered
          group is what keeps it snug against the sentence at every
          viewport height, not just the short ones this was ever actually
          tested against. */}
      <div className="lg:flex lg:flex-1 lg:flex-col lg:justify-center">
        <div className={cn("mb-1", phoneLesson && phoneStyles.cue)}>
          <CurrentWordLabel word={currentWord} dir={dir} save={currentWordSave} />
        </div>
        {/* A fixed, smaller size below sm: (the illustration panel above is
            hidden there too — see LessonSession — so this no longer needs to
            share the screen with it) instead of the same fluid clamp every
            other viewport uses, which sat at a flat 44px floor on any phone
            width and read as oversized/inconsistent from one phone to the
            next. sm:+ keeps the exact original clamp, untouched. */}
        {renderText(
          cn(
            "text-3xl sm:text-[clamp(2.75rem,1.5rem+3.7vw,6rem)]",
            phoneUx && "max-md:text-[2rem] max-md:leading-[1.2]",
          ),
          true,
        )}
        <p
          data-own-dir=""
          className={cn(
            "mt-6 text-lg text-[var(--lesson-subtitle)] select-none",
            phoneLesson && phoneStyles.meaning,
          )}
          dir={dir}
        >
          {supportText}
        </p>
        {belowTranslation}
        {phoneLesson?.laptop ? (
          <div className="max-md:hidden">
            <LaptopLessonNumbers wpm={engine.wpm} accuracy={engine.accuracy} />
          </div>
        ) : (
          <div
            className={cn(
              phoneUx ? "md-compact-hide" : "compact-hide",
              phoneLesson && "max-md:hidden",
            )}
          >
            <TypingStats wpm={engine.wpm} accuracy={engine.accuracy} centered phoneRow={phoneUx} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

/** Nothing is typed into a sentence that stands under its question. */
function ignoreTyping() {}

/**
 * Mobile-only (see .tap-gate in globals.css) gate shown once per lesson, before the learner has
 * tapped anything yet: dims the sentence behind it and asks for a deliberate
 * tap before the keyboard opens, rather than the keyboard trying to appear
 * on its own the instant the lesson loads (unreliable on a phone — most
 * mobile browsers only open the soft keyboard in response to a real user
 * gesture, never a programmatic autoFocus) with no explanation of what's
 * about to happen. Tapping anywhere in it (not just the small card) both
 * focuses the underlying input and tells the caller (LessonSession, via
 * `hasStarted`) that this lesson is now underway, so it never reappears on
 * a later sentence in the same session. Absent on tablet/desktop, where the
 * sentence was always click-to-focus already (see TypingText's own
 * container onClick) and there's no keyboard-appearing surprise to soften.
 *
 * `fixed inset-0` (not `absolute`, despite living inside a `relative`
 * parent): that parent only grows as tall as the audio row/word card/
 * sentence/translation actually are on mobile (no lg:h-full below that
 * breakpoint), so an absolutely-positioned overlay centered on IT lands
 * wherever that content happens to end — routinely nowhere near the middle
 * of the actual screen. Anchoring to the viewport instead is what reliably
 * centers the card in the middle of the screen, a little below the
 * sentence, matching the reference layout this was built from. A light
 * dim (bg-background/45, no blur) — not the earlier heavy 85%-opacity/
 * blurred version — is deliberate too: the sentence should still read as
 * present and legible-ish behind the card, not obscured.
 */
export function TapToStartOverlay({
  heading,
  body,
  onStart,
}: {
  heading: string;
  body: string;
  onStart: () => void;
}) {
  const { t } = useLocale();
  const { rollouts } = useFeatures();
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onStart}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onStart();
      }}
      className="tap-gate bg-background/45 fixed inset-0 z-20 flex cursor-pointer items-center justify-center"
    >
      <div className="border-border/60 bg-card/95 mx-6 flex flex-col items-center gap-1.5 rounded-2xl border px-7 py-5 text-center shadow-xl shadow-black/30">
        <span className="text-foreground text-base font-semibold">
          {rollouts.mobilePath ? t.mobilePath.startTyping : heading}
        </span>
        <span className="text-muted-foreground text-sm">{body}</span>
      </div>
    </div>
  );
}
