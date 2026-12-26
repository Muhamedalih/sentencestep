"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useClarityLesson } from "@/components/app/clarity-moments";
import { pickTargetWords } from "@/components/glow-finish/words";
import { useAnnounceLessonFinished } from "@/lib/billing/lesson-finished";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  Image as ImageIcon,
  List as ListIcon,
  X as CloseIcon,
} from "lucide-react";

import type { DictationOutcome, DictationProgress } from "@/components/learning/dictation-sentence";
import { LessonIllustration } from "@/components/learning/lesson-illustration";
import { AudioFailedNote, KeyboardHint } from "@/components/learning/opener-notes";
import { Logo } from "@/components/layout/logo";
import {
  StoryPreviousSentences,
  type CompletedStorySentence,
} from "@/components/learning/story-previous-sentences";
import { PhoneToolsLeadProvider } from "@/components/learning/phone-tools-lead";
import { SharedInputHost, SharedInputProvider } from "@/components/learning/shared-input";
import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { SavedWordsNotice } from "@/components/words/saved-words-notice";
import { TypingSentence } from "@/components/learning/typing-sentence";
import { LaptopLessonHead } from "@/components/laptop-visual/lesson/head";
import laptopStyles from "@/components/laptop-visual/lesson/lesson.module.css";
import { LaptopLessonPast } from "@/components/laptop-visual/lesson/past";
import { useLessonFilm } from "@/components/lesson-look/film";
import { flySentence, takeSentence, type TakenSentence } from "@/components/lesson-look/flight";
import lookStyles from "@/components/lesson-look/look.module.css";
import { SentenceQuestion } from "@/components/lesson-look/question";
import { readPastHidden, rememberPastHidden } from "@/lib/laptop-visual/past-hidden";
import { Progress } from "@/components/ui/progress";
import { PhoneLessonProvider } from "@/components/phone-visual/lesson/context";
import {
  PhoneLessonHead,
  PhoneLessonPast,
  PhoneLessonTools,
  lessonStyles,
  type PhoneLessonHeadHandle,
} from "@/components/phone-visual/lesson/lesson";
import { useWide } from "@/components/core-1000/use-words-home";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { isAppRatingDue } from "@/lib/feedback/app-rating-due";
import { transitions } from "@/lib/motion";
import {
  trackAudioPlayedAction,
  trackLessonViewAction,
  trackOpenerStepAction,
} from "@/lib/analytics/track-actions";
import { rememberSkippedOpener } from "@/hooks/use-skipped-openers";
import {
  INITIAL_KEYBOARD_HINT,
  advanceKeyboardHint,
  type KeyboardHintKey,
  type KeyboardHintState,
} from "@/lib/opener/help";
import { openerSceneCopy, openerSceneDir, type OpenerSceneView } from "@/lib/opener/scenes";
import type { OpenerStep, OpenerVariant } from "@/lib/opener/shared";
import { MOBILE_MEDIA_QUERY, useIsMobileViewport } from "@/hooks/use-is-mobile-viewport";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useSavedCards } from "@/hooks/use-saved-cards";
import { useMistakes } from "@/hooks/use-mistakes";
import { useFlameFirst } from "@/hooks/use-flame-first";
import { useProgress } from "@/hooks/use-progress";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { advanceDictationGift, type DictationGiftState } from "@/lib/features/dictation";
import { buildFromMemoryItems } from "@/lib/features/from-memory";
import { recordFeatureUsageAction } from "@/lib/features/usage-actions";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import { clearLessonResume, getLessonResume, saveLessonResume } from "@/lib/progress/lesson-resume";
import { GERMAN_OPENING_LESSON_ID, OPENING_LESSON_ID } from "@/lib/progress/starting-level";
import type { StoryWordQuizQuestion } from "@/lib/content/story-word-quiz";
import { askedWordIndex } from "@/lib/lesson-look/sentence";
import type { PackedWordTimes } from "@/lib/lesson-look/word-times";
import { advanceAutoSkip, isValidPrefixEdit } from "@/lib/typing";
import {
  lessonUsesSessionEnd,
  storyWordsStepApplies,
  type StoryWordOutcomes,
} from "@/lib/story-words";
import { todayLocalISODate } from "@/lib/progress/streak";
import { holdStreakFlame } from "@/lib/streak-flame/signal";
import { recordBankWordAction } from "@/lib/word-bank/actions";
import { storyBankAnswers } from "@/lib/word-bank/feed";
import { getLearnerLevel, learnerLevelSupportLabel } from "@/lib/progress/learner-level";
import { isTodayRunUrl } from "@/lib/today/run-state";
import { cn } from "@/lib/utils";
import type { WordAudioWindowRequest } from "@/lib/voice/word-audio-preloader";
import type { Lesson, NextLessonRef } from "@/types/content";

const GERMAN_OPENING_IDS = new Set<string>(Object.values(GERMAN_OPENING_LESSON_ID));
const OPENING_LESSON_IDS = new Set<string>([
  ...Object.values(OPENING_LESSON_ID),
  ...GERMAN_OPENING_IDS,
]);

/**
 * The phone's sentence is longer than its part of the screen: the word being typed is brought back into view.
 * With lessonLook its meaning over it comes along (it stands in the word's own top margin), and so does the room
 * under it for a wrong key; a laptop's row of tools covers the foot of the page.
 */
function keepWordInView(box: HTMLElement | null, look = false) {
  const word = box?.querySelector("[data-current-word]");
  if (!box || !word) return;
  const frame = box.getBoundingClientRect();
  const at = word.getBoundingClientRect();
  const above = look ? 8 + (parseFloat(getComputedStyle(word).marginTop) || 0) : 8;
  const bar = look ? box.querySelector("[data-look-bar]")?.getBoundingClientRect() : undefined;
  const floor = bar && bar.height > 0 ? bar.top : frame.bottom;
  const over = at.bottom + (look ? 36 : 12) - floor;
  const under = frame.top + above - at.top;
  if (over > 0) box.scrollTop += over;
  else if (under > 0) box.scrollTop -= under;
}

/** The learner's last Dictation on/off choice, remembered per browser so it survives lesson changes (a per-viewer convenience, so localStorage — never the source of truth for anything that matters). */
// Screens that only appear after the typing (or on request) load on demand: together they were a large share of the
// lesson page's first download. They are fetched in the background shortly after the lesson opens (see below), so
// they still show up instantly when needed.
const DictationSentence = dynamic(() =>
  import("@/components/learning/dictation-sentence").then((m) => m.DictationSentence),
);
const FixYourMistakesSession = dynamic(() =>
  import("@/components/learning/fix-your-mistakes-session").then((m) => m.FixYourMistakesSession),
);
const FromMemorySession = dynamic(() =>
  import("@/components/learning/from-memory-session").then((m) => m.FromMemorySession),
);
const LessonCompletion = dynamic(() =>
  import("@/components/learning/lesson-completion").then((m) => m.LessonCompletion),
);
const OpenerSceneEnd = dynamic(() =>
  import("@/components/learning/opener-scene-end").then((m) => m.OpenerSceneEnd),
);
const OpeningLessonEnd = dynamic(() =>
  import("@/components/learning/opening-lesson-end").then((m) => m.OpeningLessonEnd),
);
const RatingPrompt = dynamic(() =>
  import("@/components/learning/rating-prompt").then((m) => m.RatingPrompt),
);
const SessionEndFlow = dynamic(() =>
  import("@/components/learning/session-end-flow").then((m) => m.SessionEndFlow),
);
const TodayStepDone = dynamic(() =>
  import("@/components/today/today-step-done").then((m) => m.TodayStepDone),
);
const StoryWordsPanel = dynamic(() =>
  import("@/components/learning/story-words-panel").then((m) => m.StoryWordsPanel),
);
const StoryWordQuiz = dynamic(() =>
  import("@/components/learning/story-word-quiz").then((m) => m.StoryWordQuiz),
);

const StoryCover = dynamic(() =>
  import("@/components/phone-visual/story-cover").then((m) => m.StoryCover),
);
const LessonStart = dynamic(() =>
  import("@/components/lesson-look/start").then((m) => m.LessonStart),
);

const DICTATION_PREFERENCE_KEY = "sentencestep:dictation-on";

/** Permission lessonLook: how the next sentence comes in, rising into the place the last one left. */
const LOOK_ENTRANCE: Transition = { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

/**
 * A single short, light haptic tick per keystroke (correct or error alike —
 * this mirrors typingSoundSettings' own "a sound plays either way" design,
 * just felt instead of heard), mobile only: `navigator.vibrate` already
 * doesn't exist on desktop Chrome/Safari, but the explicit width check
 * keeps this consistent with every other mobile-only behavior on this
 * screen rather than relying on that absence. Best-effort — a browser that
 * blocks or lacks the Vibration API (iOS Safari never shipped it) just
 * silently does nothing, exactly as if this call were never made.
 */
function vibrateLightly(): void {
  if (typeof window === "undefined" || !window.matchMedia(MOBILE_MEDIA_QUERY).matches) return;
  try {
    navigator.vibrate?.(8);
  } catch {
    // Vibration is cosmetic feedback, never worth surfacing a failure for.
  }
}

export function LessonSession({
  unit,
  nextLesson,
  nextLessonLocked = false,
  hybridStar = null,
  previewMode = false,
  resolvedVoiceId,
  defaultVoiceId,
  storyNarratorVoiceId,
  speakerVoiceMap,
  firstSentenceWordAudio,
  wordQuiz,
  openerVariant,
  openerSkip = false,
  openerScene = null,
  startTapped = false,
  canReport = false,
  coverTitle,
  wordTimes,
}: {
  unit: Lesson;
  nextLesson?: NextLessonRef;
  /** The next lesson is Premium and this learner can't open it — the finish screen says so on its button (a lock, "Premium") instead of leading to a lock page by surprise. */
  nextLessonLocked?: boolean;
  /** Admin content preview (see src/app/admin/content/[lessonId]/preview) — reuses this exact component and the real typing engine, but never writes progress or fires analytics/email triggers for what isn't a real learner session. */
  previewMode?: boolean;
  /** Already resolved server-side (unit.voiceId ?? globalDefaultVoiceId — see resolveVoiceId) and passed straight through to TypingSentence/PronunciationButton; this component never re-derives it. */
  resolvedVoiceId?: string | null;
  /** The site-wide default Kokoro voice, independent of this lesson's own resolvedVoiceId — see FixYourMistakesSession's own doc comment for why it deliberately uses this instead. */
  defaultVoiceId?: string | null;
  /** This Story's actual ElevenLabs narrator voice (see resolveStoryNarratorVoice) — passed to StoryWordsPanel so its Replay button matches the story's own sentences instead of the older, separate tts_settings.default_voice_id defaultVoiceId resolves from. undefined/null (not computed for this lesson, or no ElevenLabs voice configured) falls back to defaultVoiceId inside StoryWordsPanel itself. */
  storyNarratorVoiceId?: string | null;
  /** Conversation-mode speaker -> voice_id overrides (empty for every other mode) — see TypingSentence's own resolution of resolvedVoiceId vs. a sentence's speaker-specific voice. */
  speakerVoiceMap?: Record<string, string>;
  /** Server-side pre-resolved `{contentId: audioUrl}` for the FIRST sentence's trackable words only (see LessonPage's own lookupCachedWordAudioUrls call and its doc comment for the measured root cause this fixes) — passed straight through to the first TypingSentence instance, which registers these into the shared resolved-audio cache on mount so its word clicks skip the resolve round trip entirely, the same way a pre-resolved sentence.audioUrl already does for that sentence's own narration. undefined for every sentence after the first, and for Conversation mode, where word click doesn't exist. */
  firstSentenceWordAudio?: Record<string, string>;
  /** Stories only — the lesson's "pick the meaning" questions (see buildStoryWordQuiz), each asked right after the sentence it names; absent/empty means this lesson asks none. The lesson page only builds them while the admin "Word quiz" switch is open for this visitor (see wordQuiz in src/lib/features/config.ts). */
  wordQuiz?: StoryWordQuizQuestion[];
  /** A story of today's taste (see lib/hybrid): the completion screen offers the full plan at 90% or more. Null for everything else. */
  hybridStar?: { passages: number; stories: number } | null;
  /** The three opening lessons only: which text this visitor was shown (the short one or the classic one) — what every opening-lesson measurement event carries. Undefined for every other lesson. */
  openerVariant?: OpenerVariant;
  /** The three opening lessons only: this visitor is in the group that gets the «تخطّي الدرس» button (permission openerSkip, decided on the server). */
  openerSkip?: boolean;
  /** «مشهدك» (permission openerScenes): the scene whose story is being typed — its photo as the band/picture, four dots, only the sound button, finished sentences gathered above, and its own finish. Null everywhere else. */
  openerScene?: OpenerSceneView | null;
  /** The lesson was started by a tap already (the scene card), so the phone's tap-to-start card is not shown. */
  startTapped?: boolean;
  /** This learner may report a problem from the lesson: on the phone's own row of tools (permission phoneVisual) the button stands there. */
  canReport?: boolean;
  /** A German story wears its English twin's drawing, which is kept under the English title. */
  coverTitle?: string;
  /** Permission lessonLook, stories only: when each word is said in its sentence's clip (see lib/lesson-look/word-times.ts). */
  wordTimes?: Record<string, PackedWordTimes>;
}) {
  // Never true in previewMode: an admin previewing content has no
  // "get started" flow underway, so the real dashboard pitch would be a
  // non-sequitur there — LessonCompletion (the ordinary stats recap) is
  // what preview should always show, same as every other lesson.
  const isOpeningLesson = !previewMode && OPENING_LESSON_IDS.has(unit.id);
  // Always starts at 0 — this is a Client Component that's still
  // server-rendered, and localStorage doesn't exist on the server, so
  // seeding this from getLessonResume() right here would render sentence 0
  // server-side and a different sentence client-side: a guaranteed
  // hydration mismatch (the exact class of bug just fixed on the typing
  // input's own name attribute — see that component's doc comment). The
  // resume effect right below applies the real checkpoint post-hydration
  // instead, same pattern, client-only timing on purpose.
  const [sentenceIndex, setSentenceIndex] = useState(0);
  // Permission microMotion (09 slide direction): the last step went back, so the sentence comes in
  // from the left instead of the right.
  const [slideBack, setSlideBack] = useState(false);
  const reduceMotion = useReducedMotion();
  // The furthest sentence this session has ever actually completed by
  // typing it — distinct from sentenceIndex, which can move BACKWARD (see
  // handleGoBackSentence) without this ever moving with it. This is what
  // the forward button below is allowed to step through: already-typed
  // ground the learner backed out of, never a sentence they haven't
  // actually finished yet (that still has to be typed, same as always).
  const [maxSentenceIndexReached, setMaxSentenceIndexReached] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isFixingMistakes, setIsFixingMistakes] = useState(false);
  const [isViewingWords, setIsViewingWords] = useState(false);
  // Stories only: how each of the story's words ended in the words step that follows the last
  // sentence (see StoryWordsPanel) — null until that step is done. The finish page shows the marks.
  const [storyWordOutcomes, setStoryWordOutcomes] = useState<StoryWordOutcomes | null>(null);
  const [finalAccuracy, setFinalAccuracy] = useState(1);
  const [finalWpm, setFinalWpm] = useState(0);
  // Stories only: the word question(s) being asked after the sentence just typed (see
  // StoryWordQuiz) — `questions` is that sentence's, `index` the one on screen. The lesson
  // doesn't move on until the last is answered. `answeredQuizRef` remembers what was asked so
  // stepping back and retyping a sentence doesn't ask for its word again.
  const [quiz, setQuiz] = useState<{ questions: StoryWordQuizQuestion[]; index: number } | null>(
    null,
  );
  const answeredQuizRef = useRef(new Set<string>());
  // Permission lessonLook: the question on screen has its answer, and what the sentence it stands in was
  // finished with, when that was Dictation.
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [dictatedNumbers, setDictatedNumbers] = useState<{ wpm: number; accuracy: number } | null>(
    null,
  );
  const quizBySentence = useMemo(() => {
    const bySentence = new Map<string, StoryWordQuizQuestion[]>();
    for (const question of wordQuiz ?? []) {
      const list = bySentence.get(question.sentenceId);
      if (list) list.push(question);
      else bySentence.set(question.sentenceId, [question]);
    }
    return bySentence;
  }, [wordQuiz]);
  // The running numbered transcript (see StoryPreviousSentences). Stories
  // mode always shows this in place of the topic illustration; Normal mode
  // collects the same data but only shows it when the learner opts into the
  // list view via illustrationView below (see the toggle in the render).
  // Harmless to hold for every mode — Conversation never renders it and
  // never appends to it.
  const [previousSentences, setPreviousSentences] = useState<CompletedStorySentence[]>([]);
  // Normal mode only — lets the learner swap the topic illustration for the
  // same running sentence transcript Stories mode shows permanently,
  // switching back and forth at will (unlike Stories, where the swap is
  // permanent for the whole lesson).
  const [illustrationView, setIllustrationView] = useState<"image" | "list">("image");
  // Stories mode only — the box always exists (see StoryPreviousSentences'
  // own doc comment) but the learner can shrink it to a thin rail via its
  // own toggle button. Lives here rather than inside that component because
  // LessonSession is what sizes its grid column (see the "content" grid
  // below); local state, not persisted, same as illustrationView above.
  // null = the learner hasn't touched the toggle: the box starts collapsed on a phone,
  // where its 16:9 shape would otherwise push the sentence being typed below the keyboard.
  const [storyPanelPref, setStoryPanelPref] = useState<boolean | null>(null);
  // Mobile-only "tap to start" gate (see TypingSentence's TapToStartOverlay)
  // — held here, not inside TypingSentence, specifically so it survives
  // that component's own per-sentence remount (key={sentence.id} below) and
  // the overlay only ever shows once per lesson session, not once per
  // sentence.
  const [tapped, setTapped] = useState(startTapped);
  const isMobileViewport = useIsMobileViewport();
  const wide = useWide();
  // Below lg the box stacks above the sentence (phones and tablets alike), so it starts collapsed there.
  const stacksAboveSentence = useMediaQuery("(max-width: 1023px)");
  const storyPanelCollapsed = storyPanelPref ?? stacksAboveSentence;
  // Dictation (admin feature, see /admin/features): hides the sentence and
  // grades a whole typed answer on Enter instead of per keystroke. Starts
  // off on both server and client (the remembered preference is applied in
  // an effect below, after hydration, for the same reason sentenceIndex
  // above does).
  const features = useFeatures();
  // «مشهدك» keeps only the sound button: no Dictation.
  const dictationAvailable = features.dictation.sections[unit.mode] && !openerScene;
  const [dictationOn, setDictationOn] = useState(false);
  // The sentence Dictation was just switched on for: only that one plays the
  // "letters dissolve into blanks" intro. Every later sentence (and a page
  // load with the remembered preference) starts hidden, never flashing its text.
  const [dictationIntroFor, setDictationIntroFor] = useState<string | null>(null);
  const dictationCountRef = useRef(0);
  // Letter-by-letter Dictation hands a sentence over to the normal typing view
  // in two cases — the learner gives up on it, or switches Dictation off in the
  // middle of it — and the typing view then carries on from what was typed.
  // `dictationProgressRef` is the latest answer the dictation view reported (a
  // ref: it changes every keystroke and nothing renders from it);
  // `carryOver` is the sentence handed over, read once when its typing view
  // mounts. Both only ever describe correct letters.
  const dictationProgressRef = useRef<DictationProgress | null>(null);
  const [carryOver, setCarryOver] = useState<DictationProgress | null>(null);
  // Letter-by-letter Dictation: sentences in a row finished without Show the
  // word. Shown as a chip from two; ended by showing the word, giving up, or
  // leaving Dictation.
  const [helpFreeStreak, setHelpFreeStreak] = useState(0);
  // Gift stars: every three sentences in a row finished without using a star
  // earn one more star for every sentence of this lesson (up to five in all).
  // They belong to the lesson, so only retrying the lesson clears them.
  const [giftState, setGiftState] = useState<DictationGiftState>({ gifts: 0, run: 0 });
  // Personal word cards (admin feature): the save star on the current-word
  // label. Never in the admin preview — an admin previewing a lesson isn't
  // building a real deck.
  const wordCards = useSavedCards({
    enabled: !previewMode && features.personalCards.saveSections[unit.mode],
    mode: unit.mode,
    lessonId: unit.id,
    lessonTitle: unit.title,
  });
  // The single value TypingSentence actually reads: true (no gate at all)
  // on desktop/tablet — they never show the overlay, and forcing it true here
  // is what keeps the input's autoFocus and the narration's autoPlay firing
  // immediately for them, exactly as before this feature existed. Every
  // mobile session (Normal, Stories and Conversation) starts this false,
  // gated on `tapped`.
  const hasStarted = !isMobileViewport || tapped;
  const {
    markComplete,
    streak,
    xp,
    xpEarned,
    learnerLevel,
    rewards,
    saveStatus,
    retryMarkComplete,
    completions,
    startingLevel,
  } = useProgress();
  // The one-time "rate the app" card's own eligibility check — never the
  // opening lesson (OpeningLessonEnd has its own dedicated pitch
  // screen instead), never mid fix-your-mistakes, and only once `saveStatus`
  // has actually settled to "saved": for a signed-in learner `completions`
  // only updates once recordCompletionAction resolves (see useProgress's own
  // doc comment), so reading `completions.length` any earlier would race a
  // stale value. `completions` is deduped by lessonId (one entry per
  // distinct lesson ever completed, not per attempt), so in English the second
  // lesson asks and later ones never do. Lessons are counted per learned
  // language (see isAppRatingDue).
  // RatingPrompt itself still gates on its own one-time localStorage flag on
  // top of this, so this only ever needs to be "roughly right," not perfect.
  const eligibleForRatingPrompt =
    !previewMode &&
    isComplete &&
    !isOpeningLesson &&
    !isFixingMistakes &&
    !isViewingWords &&
    saveStatus === "saved" &&
    isAppRatingDue(completions, unit.id);
  const mistakes = useMistakes({ skipCountFetch: unit.mode === "stories" });
  const typingSoundSettings = useTypingSoundSettings();
  const { play, playSentenceComplete, playLessonComplete } = useTypingSound({
    pack: typingSoundSettings.soundPack,
    enabled: typingSoundSettings.enabled,
    volume: typingSoundSettings.volume,
    sentenceCompleteSound: typingSoundSettings.sentenceCompleteSound,
    lessonEndSoundEnabled: typingSoundSettings.lessonEndSoundEnabled,
    lessonEndSound: typingSoundSettings.lessonEndSound,
  });
  const correctCountRef = useRef(0);
  const errorCountRef = useRef(0);
  const wpmSamplesRef = useRef<number[]>([]);
  const hasTrackedAudioRef = useRef(false);
  const { prefetchPronunciation, setWordWindow, replayCurrent } = usePronunciationSettings();
  const { t, locale } = useLocale();
  const dir = openerSceneDir(locale);
  const sceneCopy = openerSceneCopy(locale);
  const sceneTag = openerScene ? `${sceneCopy.tag} · ${sceneCopy.place[openerScene.id]}` : "";
  // The accuracy and the XP bar of the finish page of a daily lesson (permission sessionFinish).
  const previousLevel = getLearnerLevel(Math.max(0, xp - xpEarned));
  const sessionFinishStats = {
    accuracyPercent: Math.round(finalAccuracy * 100),
    levelLabel: learnerLevelSupportLabel(learnerLevel.level.name, t),
    fromPercent:
      previousLevel.level.name !== learnerLevel.level.name
        ? 0
        : Math.round(previousLevel.progress * 100),
    toPercent: Math.round(learnerLevel.progress * 100),
  };
  // The finish page's target words (permission glowFinish): the lesson's own word list, else the
  // longest words of its sentences.
  const glowWords =
    unit.vocabulary && unit.vocabulary.length > 0
      ? unit.vocabulary.slice(0, 4).map((word) => ({
          text: word.en,
          meaning: locale === "ar" ? word.ar : (word.supportText ?? word.ar),
        }))
      : pickTargetWords(unit.sentences.map((sentence) => sentence.en)).map((text) => ({ text }));
  const router = useRouter();

  // The opening lesson's measurement (counts only, never what was typed): the phone's "tap to start"
  // card, the first letter, each finished sentence, and a skip. Each is written at most once per
  // visit (per sentence for the last two), through one narrow server action that defers its write
  // until the response is sent. Never in the admin preview, never for any other lesson.
  const openerTracking = isOpeningLesson && !previewMode;
  const openerTrackedRef = useRef(new Set<string>());
  const lessonTyped = useClarityLesson(isComplete, !previewMode);
  function trackOpener(step: OpenerStep, n?: number) {
    if (!openerTracking) return;
    const key = n === undefined ? step : `${step}:${n}`;
    if (openerTrackedRef.current.has(key)) return;
    openerTrackedRef.current.add(key);
    trackOpenerStepAction(step, openerVariant ?? "classic", unit.id, n).catch((error: unknown) => {
      console.error("[analytics] trackOpenerStepAction failed", error);
    });
  }
  // The learner pressed "tap to start" on a phone (the only way this fires).
  function handleStart() {
    setTapped(true);
    trackOpener("tap");
  }

  // The opening lesson's two quiet helps (permission openerHelp), under the translation: a keyboard
  // hint after two wrong Arabic letters in a row, and a note when no way of hearing the sentence
  // worked. What each one WOULD do is worked out for every visitor and counted (keyboard_hint,
  // audio_failed: counts only); only a learner who has the permission is shown them.
  const showsOpenerHelp = openerTracking && features.rollouts.openerHelp;
  const keyboardHintRef = useRef<KeyboardHintState>(INITIAL_KEYBOARD_HINT);
  const [keyboardHint, setKeyboardHint] = useState<KeyboardHintState>(INITIAL_KEYBOARD_HINT);
  function noteHelpKey(key: KeyboardHintKey) {
    if (!openerTracking) return;
    const before = keyboardHintRef.current;
    const after = advanceKeyboardHint(before, key);
    if (after === before) return;
    keyboardHintRef.current = after;
    if (after.shown > before.shown) trackOpener("keyboard_hint", sentenceIndex + 1);
    // Only a change in what is drawn re-renders; the run counter alone does not.
    setKeyboardHint((current) => (current.visible === after.visible ? current : after));
  }
  const [audioFailed, setAudioFailed] = useState(false);
  function handleAudioFailed() {
    if (!openerTracking) return;
    trackOpener("audio_failed");
    setAudioFailed(true);
  }
  function handleRetryAudio() {
    setAudioFailed(false);
    replayCurrent();
  }
  // A new sentence starts with no note: it plays its own sound, which may or may not work.
  useEffect(() => {
    setAudioFailed(false);
  }, [sentenceIndex]);
  // «تخطّي الدرس»: leaves for Home. Not a finished lesson — markComplete is never called, so no XP,
  // no streak, no rating card and no starter lesson used — and the opening lesson is remembered as
  // skipped (a cookie the Home pick reads, signed in or not) and its resume point dropped, so Home
  // recommends the first real lesson instead of this one again.
  const openerSkippedRef = useRef(false);
  const showsSkipButton = openerSkip && isOpeningLesson && !isComplete;
  function handleSkipOpener() {
    if (openerSkippedRef.current) return;
    openerSkippedRef.current = true;
    trackOpener("skipped", sentenceIndex + 1);
    rememberSkippedOpener(unit.id);
    clearLessonResume(unit.mode, unit.id);
    router.push("/learn");
  }

  // From-memory (admin feature): an optional round offered on the completion
  // screen, asking this lesson's sentences back in the learner's own language.
  const [isPracticingFromMemory, setIsPracticingFromMemory] = useState(false);
  const fromMemoryItems = useMemo(
    () =>
      features.fromMemory.sections[unit.mode] ? buildFromMemoryItems(unit.sentences, locale) : [],
    [features.fromMemory.sections, unit.mode, unit.sentences, locale],
  );
  // The new lesson ending (admin feature "New lesson ending"): a recall round and a calm finish
  // screen in place of the stats screen. Never in the admin content preview, and Conversation
  // keeps its own screen (nothing links to it any more).
  // A step of Today's session (?today=1, "Today's session (new Home)"): when the story is done the
  // learner is offered the next step (the words) instead of the recall round and finish screen.
  // Read after mount, since the address is only known in the browser.
  const [todayStep, setTodayStep] = useState(false);
  useEffect(() => {
    if (features.rollouts.todaySession && isTodayRunUrl()) setTodayStep(true);
  }, [features.rollouts.todaySession]);
  // Stories never get its recall round: they end with their own words step and finish page.
  // «مشهدك» ends on its own finish (the story and today's episode), never the recall round.
  const usesSessionEnd = lessonUsesSessionEnd({
    enabled: features.rollouts.sessionEnd && !openerScene,
    previewMode,
    mode: unit.mode,
  });
  // Stories: the story's own words come up right after the last sentence, before the finish page,
  // and are not skippable (see StoryWordsPanel). The lesson was already recorded by then.
  const wordsStepApplies = storyWordsStepApplies({
    mode: unit.mode,
    vocabularyCount: unit.vocabulary?.length ?? 0,
    previewMode,
    isOpeningLesson,
    todayStep,
    usesSessionEnd,
  });
  const inWordsStep = isComplete && storyWordOutcomes === null && wordsStepApplies;
  // Permission flameFirst: what follows the lesson (its finish screen, or the recall round before it)
  // waits for the day's streak flame, so the flame comes first and is never seen landing on top of it.
  // A story's words step is not held: the flame already waits for it (see flameHoldRef below).
  const finishReady = useFlameFirst(
    isComplete && !inWordsStep,
    saveStatus !== "saving",
    features.rollouts.flameFirst && features.rollouts.streakFlame && !previewMode,
  );
  const finishHeld = isComplete && !inWordsStep && !finishReady;
  // The Black Friday pop-up (permission blackFriday) opens a moment after a finished lesson, story or word list.
  // Not after «مشهدك»: its finish leads to today's free episode, and a pop-up would cover it. Not under
  // the day's flame either (permission flameFirst): it waits for what follows the flame.
  useAnnounceLessonFinished(isComplete && !finishHeld && !previewMode && !openerScene);
  // Permission storyWordsTest: the save at the last sentence lights the streak, and the flame used to
  // cover the words test straight away. It is held back from that save (taken before markComplete,
  // so even a guest's at-once announcement waits) until the words step is over or the page is left.
  const flameHoldRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (inWordsStep) return;
    flameHoldRef.current?.();
    flameHoldRef.current = null;
  }, [inWordsStep]);
  useEffect(
    () => () => {
      flameHoldRef.current?.();
      flameHoldRef.current = null;
    },
    [],
  );
  const recallPool = useMemo(
    () => (usesSessionEnd ? buildFromMemoryItems(unit.sentences, locale) : []),
    [usesSessionEnd, unit.sentences, locale],
  );

  // Warms the on-demand screens above once the lesson is up, off the critical path.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import("@/components/learning/lesson-completion");
      void import("@/components/learning/rating-prompt");
      void import("@/components/learning/onboarding-lesson-complete");
      void import("@/components/learning/fix-your-mistakes-session");
      void import("@/components/learning/from-memory-session");
      void import("@/components/learning/story-words-panel");
      void import("@/components/learning/dictation-sentence");
      if (wordQuiz?.length) void import("@/components/learning/story-word-quiz");
    }, 3000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per lesson mount, like the loads above
  }, []);

  // Fix Your Mistakes, From memory and the words list are screens of their own, not
  // panels under the finish screen. The finish screen scrolls on a phone, so without
  // this the next screen would open at that scroll position instead of at its top.
  const dedicatedScreen = isFixingMistakes
    ? "mistakes"
    : isPracticingFromMemory
      ? "memory"
      : isViewingWords || inWordsStep
        ? "words"
        : null;
  const dedicatedScreenRef = useRef(dedicatedScreen);
  useEffect(() => {
    if (dedicatedScreenRef.current === dedicatedScreen) return;
    dedicatedScreenRef.current = dedicatedScreen;
    // The admin preview sits inside a normal admin page, which must not jump.
    if (!previewMode) window.scrollTo(0, 0);
  }, [dedicatedScreen, previewMode]);

  useEffect(() => {
    if (!dictationAvailable) return;
    try {
      if (window.localStorage.getItem(DICTATION_PREFERENCE_KEY) === "1") setDictationOn(true);
    } catch {
      // Storage can be blocked (private windows); the toggle just starts off.
    }
  }, [dictationAvailable]);

  function handleToggleDictation() {
    const next = !dictationOn;
    // Switching off in the middle of a letter-by-letter sentence keeps what was
    // typed; switching on always starts the sentence's dictation afresh.
    const progress = dictationProgressRef.current;
    dictationProgressRef.current = null;
    if (!next && progress && progress.sentenceId === unit.sentences[sentenceIndex]?.id) {
      setCarryOver(progress);
    } else if (next) {
      setCarryOver(null);
    }
    if (!next) {
      setHelpFreeStreak(0);
      setGiftState((state) => ({ ...state, run: 0 }));
    }
    setDictationOn(next);
    setDictationIntroFor(next ? (unit.sentences[sentenceIndex]?.id ?? null) : null);
    // Pressing the toggle is itself the deliberate tap the mobile "tap to
    // start" gate is waiting for.
    setTapped(true);
    try {
      window.localStorage.setItem(DICTATION_PREFERENCE_KEY, next ? "1" : "0");
    } catch {
      // Preference is a convenience only.
    }
  }

  // Applies this lesson's real checkpoint (see src/lib/progress/lesson-resume.ts)
  // exactly once, right after mount — deliberately not read into sentenceIndex's
  // own useState initializer above; see that state's doc comment for why
  // (hydration). Mount-only (empty deps): a fresh TypingText/lesson instance
  // per lesson (this whole component remounts on lessonId change via its
  // caller's key), so this never needs to re-fire mid-session.
  useEffect(() => {
    if (previewMode) return;
    const resumeIndex = getLessonResume(unit.mode, unit.id);
    if (resumeIndex === null) return;
    const clamped = Math.min(resumeIndex, Math.max(unit.sentences.length - 1, 0));
    if (clamped <= 0) return;
    setSentenceIndex(clamped);
    setMaxSentenceIndexReached(clamped);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persists this lesson's checkpoint on every sentence-index change (see
  // src/lib/progress/lesson-resume.ts) — the actual mechanism behind Home's
  // "continue where you left off" card. Never in previewMode, and not once
  // isComplete (the completion branch below clears the checkpoint instead;
  // re-saving sentenceIndex === total - 1 here right after would immediately
  // undo that clear). Also skipped on the very first render (sentenceIndex
  // still 0 before the resume effect above has had a chance to run), so a
  // fresh page load can't race its own resume application and clear a real
  // checkpoint before it's even applied.
  const resumeAppliedRef = useRef(false);
  useEffect(() => {
    if (previewMode || isComplete) return;
    if (!resumeAppliedRef.current) {
      resumeAppliedRef.current = true;
      return;
    }
    saveLessonResume(unit.mode, unit.id, sentenceIndex);
  }, [previewMode, isComplete, unit.mode, unit.id, sentenceIndex]);

  // Root-cause fix for "every sentence after the first still shows a
  // pronunciation loading delay": the learner spends real time typing the
  // CURRENT sentence, which is exactly the window in which the NEXT one's
  // audio can resolve in the background — by the time TypingSentence
  // actually mounts for it, its PronunciationButton finds the URL already
  // sitting in the shared cache (see PronunciationSettingsProvider) and
  // skips the resolve round trip entirely, same as a same-sentence replay
  // already did. Deliberately only ONE sentence ahead, never the whole
  // lesson — see prefetchPronunciation's own doc comment for why bulk
  // pre-resolving was avoided. (The sentence's individual WORDS are handled by
  // the word-audio window below, not here.)
  useEffect(() => {
    const nextSentence = unit.sentences[sentenceIndex + 1];
    if (!nextSentence) return;
    const voiceId =
      (nextSentence.speaker && speakerVoiceMap?.[nextSentence.speaker]) || resolvedVoiceId;
    if (!voiceId) return;
    prefetchPronunciation({
      contentType: "sentence",
      contentId: nextSentence.id,
      voiceId,
    });
  }, [sentenceIndex, unit.sentences, resolvedVoiceId, speakerVoiceMap, prefetchPronunciation]);

  // Word audio (the click-a-word pronunciations in the typing view and the
  // blanks of Dictation), loaded ahead of the learner as a rolling window: the
  // sentence they're on first, the next one right behind it while they type,
  // and — when they get there — that one promoted and the one after it started.
  // See WordAudioPreloader for how a sentence is loaded (one batched request,
  // then the clips into memory) and why this replaced a Server Action per word:
  // those ran one at a time and every word click queued behind them all, which
  // is what made the first sentence's words arrive seconds late. Normal/Stories
  // only — Conversation has no per-word audio at all.
  const firstSentenceId = unit.sentences[0]?.id;
  useEffect(() => {
    if (unit.mode !== "normal" && unit.mode !== "stories") return;
    if (!resolvedVoiceId) return;
    const requests: WordAudioWindowRequest[] = [];
    const current = unit.sentences[sentenceIndex];
    const next = unit.sentences[sentenceIndex + 1];
    if (current) {
      requests.push({
        sentenceId: current.id,
        text: current.en,
        voiceId: resolvedVoiceId,
        priority: "now",
        // The page already looked the first sentence's clips up while
        // rendering — no need to ask again for those.
        knownUrls: current.id === firstSentenceId ? firstSentenceWordAudio : undefined,
      });
    }
    if (next) {
      requests.push({
        sentenceId: next.id,
        text: next.en,
        voiceId: resolvedVoiceId,
        priority: "next",
      });
    }
    setWordWindow(requests);
  }, [
    unit.mode,
    unit.sentences,
    sentenceIndex,
    resolvedVoiceId,
    firstSentenceId,
    firstSentenceWordAudio,
    setWordWindow,
  ]);

  useEffect(() => {
    if (previewMode) return;
    // Fires once per real page visit — deliberately here (client mount),
    // not in the page's Server Component: free lessons are statically
    // pre-rendered, so a server-side call there would only ever run once,
    // at build time, not per visitor. Analytics is inherently best-effort
    // (see track()'s own doc comment) — but that only covers failures
    // *inside* the Server Action. Nothing awaits this call, so if the
    // request itself never reaches the server (dropped connection, or
    // aborted because the learner navigated on before it resolved — both
    // unremarkable here), the rejection needs somewhere to land or it
    // surfaces as an uncaught "Failed to fetch".
    trackLessonViewAction(unit.mode, unit.id, unit.level, unit.isFree).catch((error: unknown) => {
      console.error("[analytics] trackLessonViewAction failed", error);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only re-fire when navigating to a different lesson
  }, [unit.id, previewMode]);

  const total = unit.sentences.length;
  const sentence = unit.sentences[sentenceIndex];

  // Stories mode only — a rough "reading time left" cue for the header (see
  // TypingSentence's storyTimeRemainingLabel prop). Deliberately a coarse
  // estimate, not a measured one: 15 words/minute approximates this app's
  // typing pace (not silent-reading speed), counted from the CURRENT
  // sentence onward so it never counts sentences already completed.
  const storyTimeRemainingLabel =
    unit.mode === "stories"
      ? (() => {
          const wordsLeft = unit.sentences
            .slice(sentenceIndex)
            .reduce((sum, s) => sum + s.en.trim().split(/\s+/).length, 0);
          const minutesLeft = Math.max(1, Math.round(wordsLeft / 15));
          return t.lesson.storyTimeRemaining.replace("{n}", String(minutesLeft));
        })()
      : undefined;

  // One aggregate signal per real session ("pronunciation was used in this
  // lesson"), not one event per click/replay — see the Milestone 13 report
  // for why. Skipped entirely in previewMode, matching trackLessonViewAction.
  function handleAudioPlay() {
    if (previewMode || hasTrackedAudioRef.current) return;
    hasTrackedAudioRef.current = true;
    trackAudioPlayedAction(unit.mode).catch((error: unknown) => {
      console.error("[analytics] trackAudioPlayedAction failed", error);
    });
  }

  function handleSentenceMistakes(
    sentenceId: string,
    words: { word: string; errorIndexes: number[] }[],
  ) {
    mistakes.recordSentenceMistakes(sentenceId, words);
  }

  // A graded Dictation sentence folds into the lesson exactly like a typed
  // one: its letter tallies join the keystroke counters (so lesson accuracy
  // and the XP thresholds keep meaning the same thing), its wrong words go
  // to Fix Your Mistakes, and the shared completion path advances/finishes
  // the lesson.
  function handleDictationComplete(outcome: DictationOutcome) {
    // Letter-by-letter answers were already counted letter by letter.
    if (!outcome.lettersReported) {
      correctCountRef.current += outcome.correctChars;
      errorCountRef.current += outcome.errorChars;
    } else {
      setHelpFreeStreak((streak) => (outcome.helps === 0 ? streak + 1 : 0));
      setGiftState((state) => {
        const { gifts, run } = advanceDictationGift(state, outcome.usedStar);
        return { gifts, run };
      });
    }
    dictationCountRef.current += 1;
    if (sentence && !previewMode && outcome.mistakes.length > 0) {
      mistakes.recordSentenceMistakes(sentence.id, outcome.mistakes);
    }
    // An exact answer already played the sentence-complete sound when it was
    // checked (see playSentenceCompleteSound below); don't play it twice.
    setDictatedNumbers({ wpm: outcome.wpm, accuracy: outcome.accuracy * 100 });
    handleSentenceComplete(outcome.wpm, outcome.celebrated);
  }

  function playSentenceCompleteSound() {
    playSentenceComplete(resolveSectionSentenceCompleteSound(typingSoundSettings, unit.mode));
  }

  // The learner gave up on a letter-by-letter sentence: the typing view takes
  // it over from what was typed (this sentence only — the next one is dictation
  // again).
  function handleDictationGiveUp(progress: DictationProgress) {
    dictationProgressRef.current = null;
    setHelpFreeStreak(0);
    setGiftState((state) => ({ ...state, run: 0 }));
    setCarryOver(progress);
  }

  // Permission lessonLook: the sentence that was just finished goes to its place in the list.
  function noteFinishedSentence() {
    if (!sentence) return;
    if (lessonLook && wide && !filming && !pastHidden && !reduceMotion && sentenceIndex + 1 < total)
      takenRef.current = takeSentence(phoneScrollRef.current, sentence.en);
    setPreviousSentences((prev) => [
      ...prev,
      {
        id: sentence.id,
        number: prev.length + 1,
        text: sentence.en,
        // Same locale-resolution rule as TypingSentence's own supportText
        // (see its doc comment) — never falls back to `sentence.ar`.
        translation: sentence.supportText ?? sentence.en,
        // This sentence's own already-generated narration clip (the same
        // URL PronunciationButton just autoplayed above) — see
        // StoryPreviousSentences' own doc comment for why replaying THIS
        // is what makes a past entry's "read it again" sound like the
        // same narrator as the rest of the lesson, never a separate voice.
        audioUrl: sentence.audioUrl ?? undefined,
      },
    ]);
  }

  function handleSentenceComplete(wpm: number, silent = false, nextChar?: string) {
    trackOpener("sentence", sentenceIndex + 1);
    setCarryOver(null);
    dictationProgressRef.current = null;
    if (wpm > 0) wpmSamplesRef.current.push(wpm);
    if (!silent) playSentenceCompleteSound();

    // Stories only: a sentence holding one of the story's target words is followed by a quick
    // question about that word (see StoryWordQuiz), and the lesson moves on once it's answered.
    const questions =
      unit.mode === "stories" && sentence
        ? (quizBySentence.get(sentence.id) ?? []).filter(
            (question) => !answeredQuizRef.current.has(question.id),
          )
        : [];
    // With lessonLook the question is asked inside the sentence, which goes to the list only when it leaves.
    const asksHere = lessonLook && questions.length > 0;
    if ((unit.mode === "stories" || unit.mode === "normal") && !asksHere) noteFinishedSentence();
    if (questions.length > 0) {
      setQuizAnswered(false);
      setQuiz({ questions, index: 0 });
      return;
    }
    advanceFromSentence();
    if (nextChar) carryFirstLetter(nextChar);
  }

  // Permission lessonLook: the learner typed on while the finished sentence was still closing. That letter is
  // the next sentence's first one, if it is the right one.
  function carryFirstLetter(char: string) {
    const next = unit.sentences[sentenceIndex + 1];
    if (!next || dictationOn) return;
    const lead = advanceAutoSkip(next.en, "");
    if (!isValidPrefixEdit(next.en, lead + char)) return;
    setCarryOver({
      sentenceId: next.id,
      typed: next.en.slice(0, lead.length + 1),
      mistakes: [],
    });
    correctCountRef.current += 1;
    play("letter");
    vibrateLightly();
  }

  // The chime for a word question: the same ones a finished sentence and a mistyped letter use.
  function handleQuizResult(correct: boolean) {
    setQuizAnswered(true);
    if (correct) playSentenceCompleteSound();
    else play("error");
  }

  // The question on screen is done: on to the sentence's next question, or on with the lesson.
  function handleQuizDone() {
    const question = quiz?.questions[quiz.index];
    if (!quiz || !question) return;
    answeredQuizRef.current.add(question.id);
    if (quiz.index + 1 < quiz.questions.length) {
      setQuizAnswered(false);
      setQuiz({ ...quiz, index: quiz.index + 1 });
      return;
    }
    if (lessonLook) noteFinishedSentence();
    setQuiz(null);
    advanceFromSentence();
  }

  // What follows a finished sentence (and its word question, if it had one): the next sentence,
  // or the end of the lesson.
  function advanceFromSentence() {
    if (sentenceIndex + 1 < total) {
      const nextIndex = sentenceIndex + 1;
      setSlideBack(false);
      setSentenceIndex(nextIndex);
      setMaxSentenceIndexReached((max) => Math.max(max, nextIndex));
    } else {
      const attempts = correctCountRef.current + errorCountRef.current;
      const accuracy = attempts === 0 ? 1 : correctCountRef.current / attempts;
      const samples = wpmSamplesRef.current;
      const averageWpm =
        samples.length === 0
          ? 0
          : Math.round(samples.reduce((sum, value) => sum + value, 0) / samples.length);
      setFinalAccuracy(accuracy);
      setFinalWpm(averageWpm);
      if (!previewMode) {
        if (features.rollouts.storyWordsTest && wordsStepApplies && storyWordOutcomes === null) {
          flameHoldRef.current ??= holdStreakFlame();
        }
        markComplete(unit.mode, unit.id, accuracy, total, averageWpm);
        clearLessonResume(unit.mode, unit.id);
        // Optional-feature practice this lesson included (Dictation), so
        // daily quests can credit it. Fire-and-forget: nothing on this
        // screen waits on it, and it never throws (see the action).
        if (dictationCountRef.current > 0) {
          void recordFeatureUsageAction({ dictationSentences: dictationCountRef.current }).catch(
            (error: unknown) => console.error("[features] usage report failed", error),
          );
        }
      }
      setIsComplete(true);
      // Desktop/laptop only, by design — not a mobile-parity gap to fix,
      // this whole-lesson sound is deliberately scoped to non-mobile
      // viewports (see useIsMobileViewport above).
      if (!isMobileViewport) playLessonComplete();
    }
  }

  // Restarts this same lesson from its first sentence — LessonCompletion's
  // "Retry Lesson" secondary action. Resets every piece of per-attempt
  // state this component itself owns (position, the stories transcript,
  // and the cumulative accuracy/WPM counters handleSentenceComplete reads
  // from above) back to a fresh mount's starting point. Never touches
  // xp/streak/rewards itself — markComplete (see useProgress) already
  // handles a lesson being completed more than once (its own xpEarned=0
  // replay behavior), so a retry's eventual completion flows through
  // exactly the same path as the first attempt did.
  function handleRetryLesson() {
    setPreviousSentences([]);
    setSlideBack(false);
    setSentenceIndex(0);
    setMaxSentenceIndexReached(0);
    setFinalAccuracy(1);
    setFinalWpm(0);
    correctCountRef.current = 0;
    errorCountRef.current = 0;
    wpmSamplesRef.current = [];
    dictationCountRef.current = 0;
    dictationProgressRef.current = null;
    setCarryOver(null);
    setHelpFreeStreak(0);
    setGiftState({ gifts: 0, run: 0 });
    setQuiz(null);
    answeredQuizRef.current.clear();
    setIsPracticingFromMemory(false);
    setStoryWordOutcomes(null);
    setIsComplete(false);
  }

  // Steps back one sentence so a learner can reread/retype it — deliberately
  // narrow: it only rewinds position and the stories transcript this
  // component itself owns (previousSentences), never the cumulative
  // accuracy/WPM refs above, which stay exactly as already recorded. Never
  // called at sentenceIndex 0 (the button that triggers this isn't rendered
  // there), so no clamping needed.
  function handleGoBackSentence() {
    if (lessonLook) setQuiz(null);
    setCarryOver(null);
    dictationProgressRef.current = null;
    setPreviousSentences((prev) => prev.slice(0, -1));
    setSlideBack(true);
    setSentenceIndex((index) => index - 1);
  }

  // The forward counterpart — only ever called while sentenceIndex is
  // still behind maxSentenceIndexReached (the button below isn't rendered
  // otherwise), so this never advances into a sentence the learner hasn't
  // actually typed yet. previousSentences isn't touched here: stepping
  // forward re-mounts TypingSentence for that sentence exactly like
  // stepping back did, and retyping it is what naturally re-appends it via
  // handleSentenceComplete's own ordinary completion path above — the same
  // one every sentence normally goes through.
  function handleGoForwardSentence() {
    if (lessonLook) setQuiz(null);
    setCarryOver(null);
    dictationProgressRef.current = null;
    setSlideBack(false);
    setSentenceIndex((index) => index + 1);
  }

  /* lg:h-full (not lg:h-[...svh...]) deliberately: this component is reused
     by the admin content preview (src/app/admin/content/[lessonId]/preview),
     which embeds it inside the ordinary admin page flow with no definite
     height of its own — there, a percentage height simply resolves to auto
     (normal CSS behavior for a percentage height with no sized ancestor),
     so the preview keeps flowing naturally exactly as before. The real
     learner route instead wraps this component in an `h-svh` container
     (see src/app/learn/[mode]/[lessonId]/page.tsx) specifically so it can
     render truly full-viewport with no header/sidebar — giving this
     lg:h-full something concrete to fill there. Below lg:, no height is
     imposed at all (unchanged from before): mobile keeps its natural,
     content-driven scroll instead of being forced into a fixed box. */
  // The plain completion screen is a black one even in the light theme; its logo bar should not be a light strip above it.
  const showsPlainCompletion =
    isComplete &&
    !usesSessionEnd &&
    !isOpeningLesson &&
    !isFixingMistakes &&
    !(isPracticingFromMemory && fromMemoryItems.length > 0) &&
    !(isViewingWords && Boolean(unit.vocabulary?.length)) &&
    !inWordsStep;

  // The phone lesson screen (permission mobilePhoneUx, below md: only): one slim top bar with the
  // exit cross, the progress bar and the count, and the Dictation switch moved into the tools row.
  const phoneBar =
    features.rollouts.mobilePhoneUx &&
    !isComplete &&
    !previewMode &&
    !showsSkipButton &&
    !openerScene;
  // Permission phoneVisual: one line above the sentence with «شرارة» walking on it, what was typed so far,
  // and the tools in one row above the keyboard. Only the sentence's own part of the screen scrolls.
  const phoneLook =
    features.rollouts.phoneVisual && phoneBar && unit.mode !== "conversation" && Boolean(sentence);
  const phoneHeadRef = useRef<PhoneLessonHeadHandle>(null);
  const phoneScrollRef = useRef<HTMLDivElement>(null);
  const [phoneToolsSlot, setPhoneToolsSlot] = useState<HTMLElement | null>(null);
  // Permission laptopVisual, from md: up: one line above the sentence too, the sentences already typed as a
  // quiet list at the left, the two numbers always in view and one window of settings. Permission
  // storyLessonLaptop opens the same to a story alone: a phone then keeps the lesson it had, so every part
  // this look replaces is hidden from md: up only.
  const laptopLook =
    (phoneLook && features.rollouts.laptopVisual) ||
    (features.rollouts.storyLessonLaptop &&
      unit.mode === "stories" &&
      !isComplete &&
      !previewMode &&
      !showsSkipButton &&
      !openerScene &&
      Boolean(sentence));
  const laptopHeadRef = useRef<PhoneLessonHeadHandle>(null);
  const [laptopToolsSlot, setLaptopToolsSlot] = useState<HTMLElement | null>(null);
  // Shown in the first paint, as the server drew it; then as the learner left it in the last lesson, or hidden
  // where it would stand above the sentence.
  const [pastReady, setPastReady] = useState(false);
  useLayoutEffect(() => {
    if (!laptopLook) return;
    setStoryPanelPref((was) => was ?? readPastHidden());
    setPastReady(true);
  }, [laptopLook]);
  const pastHidden = storyPanelPref ?? (pastReady && stacksAboveSentence);
  // Permission lessonLook: the new inside of a story's lesson, drawn on top of the two looks above.
  const lessonLook =
    unit.mode === "stories" && phoneLook && laptopLook && features.rollouts.lessonLook;
  const film = useLessonFilm(lessonLook && wide && features.rollouts.lessonFilm);
  const filming = Boolean(film?.on);
  // The finished sentence's words, taken from the page just before the next one replaces them, and sent to the
  // list's newest line as soon as that is drawn.
  const takenRef = useRef<TakenSentence | null>(null);
  useLayoutEffect(() => {
    const taken = takenRef.current;
    takenRef.current = null;
    if (!taken) return;
    const lines = phoneScrollRef.current
      ?.closest("[data-lesson-look]")
      ?.querySelectorAll<HTMLElement>("[data-past-list] > li");
    flySentence(taken, lines?.[lines.length - 1] ?? null);
  }, [sentenceIndex]);
  const toggleDictationRef = useRef(handleToggleDictation);
  toggleDictationRef.current = handleToggleDictation;
  const dictationTitle = dictationOn ? t.dictation.toggleTitleOn : t.dictation.toggleTitleOff;
  const look = useMemo(
    () =>
      lessonLook
        ? {
            dictation: dictationAvailable
              ? {
                  on: dictationOn,
                  onToggle: () => toggleDictationRef.current(),
                  title: dictationTitle,
                }
              : null,
            wordTimes,
          }
        : null,
    [lessonLook, dictationAvailable, dictationOn, dictationTitle, wordTimes],
  );
  const phoneLesson = useMemo(
    () =>
      phoneLook || laptopLook
        ? {
            phone: phoneLook,
            slot: wide ? (laptopLook ? laptopToolsSlot : null) : phoneToolsSlot,
            wide,
            laptop: laptopLook
              ? {
                  past: {
                    shown: !pastHidden,
                    onToggle: () => {
                      rememberPastHidden(!pastHidden);
                      setStoryPanelPref(!pastHidden);
                    },
                  },
                  canReport,
                  film,
                }
              : null,
            look,
            onShare: (share: number) => {
              phoneHeadRef.current?.setShare(share);
              laptopHeadRef.current?.setShare(share);
              if (phoneLook || wide) keepWordInView(phoneScrollRef.current, Boolean(look));
            },
          }
        : null,
    [
      phoneLook,
      laptopLook,
      wide,
      phoneToolsSlot,
      laptopToolsSlot,
      pastHidden,
      canReport,
      film,
      look,
    ],
  );
  // The keyboard opening or closing changes the sentence's part of the screen: the word stays in view.
  useEffect(() => {
    const box = phoneScrollRef.current;
    if (!phoneLook || !box) return;
    const observer = new ResizeObserver(() => keepWordInView(box, lessonLook));
    observer.observe(box);
    return () => observer.disconnect();
  }, [phoneLook, lessonLook]);
  const phoneToggle =
    phoneBar && !phoneLook && dictationAvailable ? (
      <button
        type="button"
        role="switch"
        aria-checked={dictationOn}
        onMouseDown={(event) => event.preventDefault()}
        onClick={handleToggleDictation}
        title={dictationOn ? t.dictation.toggleTitleOn : t.dictation.toggleTitleOff}
        className={cn(
          "flex h-11 shrink-0 items-center gap-2 rounded-full border px-3 text-sm font-semibold transition-colors duration-200 active:scale-[0.97]",
          dictationOn
            ? "border-[var(--lesson-primary)] bg-[var(--lesson-secondary)] text-[var(--lesson-icon)]"
            : "border-border text-foreground/80",
        )}
      >
        <span>{t.dictation.toggleLabel}</span>
        <span
          aria-hidden="true"
          className={cn(
            "relative h-5 w-[34px] shrink-0 rounded-full transition-colors duration-200",
            dictationOn ? "bg-[var(--lesson-primary)]" : "bg-foreground/25",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 size-4 rounded-full bg-white shadow transition-all duration-200",
              dictationOn ? "left-[16px]" : "left-0.5",
            )}
          />
        </span>
      </button>
    ) : null;

  const sessionLabel = (
    <>
      {/* No visible back/exit link here by design — the browser's own Back
          control already returns a learner to wherever they came from,
          so this carries only the sentence counter. The title still gets
          a real (visually hidden) heading for screen readers and document
          structure, matching PremiumLocked/LessonCompletion's headings on
          the same route's other two states. */}
      <h1 className="sr-only">{unit.title}</h1>
      <p className="sr-only" aria-live="polite">
        {isComplete
          ? unit.mode === "stories"
            ? t.lesson.storyEnd.completeHeading
            : t.lesson.completeHeading
          : t.lesson.sentenceProgress
              .replace("{n}", String(sentenceIndex + 1))
              .replace("{total}", String(total))}
      </p>
    </>
  );

  return (
    // bg-background + min-h-full: the shell's own backdrop only spans one screen height,
    // so on a phone, where a screen can run taller than that, this keeps the black going
    // all the way down instead of showing the page behind it.
    <div
      className={cn(
        "bg-background flex min-h-full flex-col lg:h-full",
        openerScene && "relative",
        phoneLook && "max-md:h-full max-md:overflow-hidden",
      )}
      data-laptop-lesson={laptopLook ? "" : undefined}
      data-lesson-look={lessonLook ? "" : undefined}
      data-asking={lessonLook && quiz ? "" : undefined}
      data-film={filming ? "" : undefined}
    >
      {openerScene && (
        // «مشهدك» on a phone: the scene's photo as a band across the top, melting into the black,
        // under the logo row, with the scene's tag at its foot.
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-cover bg-center sm:hidden"
          style={{ backgroundImage: `url(${openerScene.image})` }}
        >
          <span className="absolute inset-0 bg-[linear-gradient(180deg,#00000066_0%,#0000_35%,#000_100%)]" />
          <span
            dir={dir}
            className="absolute top-[150px] right-5 rounded-full border border-[#ffffff33] bg-[#0009] px-3 py-[5px] text-[13px] text-white"
          >
            {sceneTag}
          </span>
        </div>
      )}
      {/* Kept as one persistent, invisible (sr-only has no layout footprint)
          sibling outside the screen switch below, rather than duplicated
          into each of its branches — one <h1> for the whole session. */}
      {sessionLabel}
      {/* With lessonLook the key stands on the replay button itself (LessonBar). */}
      {!isComplete && !lessonLook && <ShiftReplayHint />}
      {/* The learner's very first saved word: a one-time note saying it went to «كلماتي» → Saved words. */}
      {!isComplete && wordCards?.notice && <SavedWordsNotice onClose={wordCards.dismissNotice} />}

      {/* Corner-flush brand mark, always present regardless of mode/state —
          the one way back to /learn from a full-bleed lesson screen that
          otherwise has no visible exit link by design (see sessionLabel's
          own doc comment above: the browser's own Back was the only way out
          before this). Deliberately tiny: this is a quiet escape hatch, not
          a navigation bar competing with the sentence for attention. Sized
          by padding rather than a fixed height, with a touch more on top
          than bottom (pt-2.5 vs pb-2), so it reads as nudged down slightly
          from the viewport's true corner rather than pinned flush to it —
          still just above the illustration/sentence grid below. */}
      {showsSkipButton ? (
        // The opening lesson's «تخطّي الدرس» (permission openerSkip): the logo row with the button at
        // its top right, a real button: a 40px-tall bordered pill on the card colour (14px text on a
        // phone, 16px from lg) whose negative vertical margins keep the row exactly as tall as the
        // plain logo row; 12px from the screen's edge on a phone, 30px on a laptop.
        <div className="land-kb-hide relative z-10 flex shrink-0 items-center justify-between px-3 pt-2.5 pb-2">
          <Link href="/learn" aria-label={t.marketing.dashboardLinkAriaLabel} className="flex">
            <Logo size="sm" />
          </Link>
          <button
            type="button"
            onClick={handleSkipOpener}
            dir="auto"
            className="border-border bg-card text-foreground hover:bg-accent focus-visible:ring-ring -my-[7px] flex h-10 items-center rounded-full border px-4 text-[14px] font-medium whitespace-nowrap shadow-sm transition-[background-color,transform] duration-150 outline-none focus-visible:ring-2 active:scale-[0.97] lg:mr-[18px] lg:px-5 lg:text-base"
          >
            {t.lesson.skipOpener}
          </button>
        </div>
      ) : (
        <Link
          href="/learn"
          aria-label={t.marketing.dashboardLinkAriaLabel}
          className={cn(
            "land-kb-hide flex shrink-0 items-center px-3 pt-2.5 pb-2",
            openerScene && "relative z-10",
            showsPlainCompletion && "bg-black text-white",
            phoneBar && "max-md:hidden",
            laptopLook && "md:hidden",
          )}
        >
          <Logo size="sm" />
        </Link>
      )}

      {/* «مشهدك» on a phone: room for the band above, so the dots start at its foot. */}
      {openerScene && <div aria-hidden="true" className="h-[150px] shrink-0 sm:hidden" />}

      {phoneLook && (
        <div className="md:hidden">
          <PhoneLessonHead
            ref={phoneHeadRef}
            index={Math.min(sentenceIndex, total - 1)}
            total={total}
            onBack={unit.mode === "stories" ? handleGoBackSentence : undefined}
            onForward={
              unit.mode === "stories" && sentenceIndex < maxSentenceIndexReached
                ? handleGoForwardSentence
                : undefined
            }
          />
        </div>
      )}
      {laptopLook && (
        <div className="max-md:hidden">
          <LaptopLessonHead
            ref={laptopHeadRef}
            title={unit.title}
            sub={unit.supportTitle}
            cover={
              unit.mode !== "stories" ? undefined : phoneLook || wide ? (
                <StoryCover title={coverTitle ?? unit.title} level={unit.level} />
              ) : (
                // Its frame alone: a phone does not load the drawings for a line it never shows.
                <span />
              )
            }
            index={Math.min(sentenceIndex, total - 1)}
            total={total}
            onBack={handleGoBackSentence}
            onForward={
              sentenceIndex < maxSentenceIndexReached ? handleGoForwardSentence : undefined
            }
            onSlot={setLaptopToolsSlot}
            film={filming}
          />
        </div>
      )}
      {phoneBar && !phoneLook && (
        <div className="flex h-[52px] shrink-0 items-center gap-2 ps-1 pe-4 md:hidden">
          <Link
            href="/learn"
            aria-label={t.marketing.dashboardLinkAriaLabel}
            className="text-muted-foreground hover:text-foreground flex size-11 shrink-0 items-center justify-center rounded-full transition-colors"
          >
            <CloseIcon className="size-5" aria-hidden="true" />
          </Link>
          <Progress value={(sentenceIndex / total) * 100} className="h-1 flex-1" />
          {unit.mode !== "stories" && (
            <span
              dir="ltr"
              className="text-muted-foreground shrink-0 text-sm font-medium tabular-nums"
            >
              {Math.min(sentenceIndex + 1, total)} / {total}
            </span>
          )}
        </div>
      )}

      {/* isComplete switches the ENTIRE content region, not just the
          sentence side — completion is a full state transition (lesson
          content gone, completion experience in its place), not another
          thing squeezed into the sentence column while the illustration
          panel sits there unchanged beside it. flex-1 + lg:min-h-0 (not a
          plain flex-1 alone) is what lets every branch below's own lg:h-full
          resolve against a real, non-overflowing height now that the brand
          bar above takes a slice of the shell — without min-h-0 a flex
          child's own min-height:auto (its content's height) would win over
          flex-1 shrinking it, and lg:h-full inside would then measure against
          that inflated height instead. */}
      {/* Exactly one screen is ever mounted here — no exit animation holds the old screen
          in the page while the new one opens. Fix Your Mistakes, From memory and the words
          list are separate screens that replace the finish screen, never panels stacked
          under it. A flex column so those screens can fill what is left under the brand
          bar (flex-1) on a phone too, where nothing here has a fixed height. */}
      <div className={cn("flex flex-1 flex-col lg:min-h-0", phoneLook && "max-md:min-h-0")}>
        {finishHeld ? (
          <div key="flame-first" className="flex-1" aria-busy="true" />
        ) : isComplete && todayStep && !previewMode ? (
          <div key="today-step" className="flex min-h-0 flex-1 flex-col">
            <TodayStepDone
              step="story"
              accuracy={finalAccuracy}
              saveStatus={saveStatus}
              onRetrySave={retryMarkComplete}
              words={glowWords}
            />
          </div>
        ) : isComplete && usesSessionEnd ? (
          <div key="session-end" className="flex min-h-0 flex-1 flex-col">
            <SessionEndFlow
              unit={unit}
              items={recallPool}
              nextLesson={nextLesson}
              nextLessonLocked={nextLessonLocked}
              completions={completions}
              startingLevel={startingLevel}
              saveStatus={saveStatus}
              onRetrySave={retryMarkComplete}
              resolvedVoiceId={resolvedVoiceId}
              speakerVoiceMap={speakerVoiceMap}
              allowReveal={features.fromMemory.allowReveal}
              showFirstLetters={features.fromMemory.showFirstLetters}
              onMistakes={handleSentenceMistakes}
              finish={sessionFinishStats}
              glow={{
                accuracyPercent: sessionFinishStats.accuracyPercent,
                wpm: finalWpm,
                streak: streak.currentStreak,
                words: glowWords,
              }}
              endExtras={
                <RatingPrompt show={eligibleForRatingPrompt} lessonId={unit.id} mode={unit.mode} />
              }
            />
          </div>
        ) : isComplete && isOpeningLesson && openerScene ? (
          <OpenerSceneEnd
            key="opener-scene-end"
            scene={openerScene.id}
            tier={openerScene.tier}
            image={openerScene.image}
            sentences={unit.sentences}
            words={unit.sentences.reduce(
              (sum, sentence) => sum + sentence.en.trim().split(/\s+/).filter(Boolean).length,
              0,
            )}
            accuracy={finalAccuracy}
          />
        ) : isComplete && isOpeningLesson ? (
          <OpeningLessonEnd
            key="onboarding-complete"
            german={GERMAN_OPENING_IDS.has(unit.id)}
            targetWords={glowWords}
            // The lesson's words, counted the way Home's words stat counts them (countWords).
            words={unit.sentences.reduce(
              (sum, sentence) => sum + sentence.en.trim().split(/\s+/).filter(Boolean).length,
              0,
            )}
            accuracy={finalAccuracy}
          />
        ) : inWordsStep ? (
          <div key="story-words-step" className="flex min-h-0 flex-1 flex-col">
            <StoryWordsPanel
              lessonId={unit.id}
              title={unit.title}
              vocabulary={unit.vocabulary ?? []}
              sentences={unit.sentences}
              defaultVoiceId={defaultVoiceId}
              narratorVoiceId={storyNarratorVoiceId}
              onFinished={(outcomes) => {
                setStoryWordOutcomes(outcomes);
                // The story's target words join the learner's words bank («كلماتي»), each with how its first
                // answer went. Only this step records (opening it again from the finish page is practice),
                // only while the bank is open to this learner, and it never holds the finish page up.
                if (features.rollouts.wordBank) {
                  const todayISO = todayLocalISODate();
                  for (const answer of storyBankAnswers({
                    lessonId: unit.id,
                    title: unit.title,
                    vocabulary: unit.vocabulary ?? [],
                    sentences: unit.sentences,
                    outcomes,
                    locale,
                  })) {
                    void recordBankWordAction({ ...answer, todayISO }).catch(() => {});
                  }
                }
              }}
            />
          </div>
        ) : isComplete && isFixingMistakes ? (
          <div key="fix-mistakes" className="flex min-h-0 flex-1 flex-col">
            <FixYourMistakesSession
              lessonId={unit.id}
              defaultVoiceId={defaultVoiceId}
              nextLesson={nextLesson}
              nextLessonLocked={nextLessonLocked}
              onBack={() => setIsFixingMistakes(false)}
            />
          </div>
        ) : isComplete && isPracticingFromMemory && fromMemoryItems.length > 0 ? (
          <div key="from-memory" className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto">
            <FromMemorySession
              items={fromMemoryItems}
              mode={unit.mode}
              resolvedVoiceId={resolvedVoiceId}
              speakerVoiceMap={speakerVoiceMap}
              allowReveal={features.fromMemory.allowReveal}
              showFirstLetters={features.fromMemory.showFirstLetters}
              onMistakes={previewMode ? undefined : handleSentenceMistakes}
              onFinished={
                previewMode
                  ? undefined
                  : () => {
                      void recordFeatureUsageAction({ fromMemoryRounds: 1 }).catch(
                        (error: unknown) => console.error("[features] usage report failed", error),
                      );
                    }
              }
              onExit={() => setIsPracticingFromMemory(false)}
            />
          </div>
        ) : isComplete && isViewingWords && unit.vocabulary && unit.vocabulary.length > 0 ? (
          <div key="story-words" className="flex min-h-0 flex-1 flex-col">
            <StoryWordsPanel
              lessonId={unit.id}
              title={unit.title}
              vocabulary={unit.vocabulary}
              sentences={unit.sentences}
              defaultVoiceId={defaultVoiceId}
              narratorVoiceId={storyNarratorVoiceId}
              onExit={() => setIsViewingWords(false)}
              onFinished={(outcomes) => {
                setStoryWordOutcomes(outcomes);
                setIsViewingWords(false);
              }}
            />
          </div>
        ) : isComplete ? (
          <div key="complete" className="flex flex-col bg-black lg:h-full">
            {previewMode && (
              <div className="shrink-0 px-6 pt-4 lg:px-16 lg:pt-5">
                <div className="border-accent/40 bg-accent/10 text-accent-foreground mb-4 rounded-lg border px-4 py-2.5 text-sm font-medium">
                  {t.wordLists.previewModeNotice}
                </div>
              </div>
            )}
            {/* No centering/padding/max-width wrapper here — LessonCompletion
                is a full-bleed, full-screen experience by design (see its
                own doc comment) and owns its own internal layout. */}
            <div className="flex-1 lg:min-h-0">
              <LessonCompletion
                mode={unit.mode}
                // No row of stars in the admin preview: a tap there would send a real rating.
                lessonId={previewMode ? undefined : unit.id}
                accuracy={finalAccuracy}
                wpm={finalWpm}
                nextLesson={nextLesson}
                nextLessonLocked={nextLessonLocked}
                vocabulary={unit.vocabulary}
                wordOutcomes={storyWordOutcomes ?? undefined}
                wordsJoinedBank={features.rollouts.wordBank && !previewMode}
                streak={streak.currentStreak}
                xp={xp}
                xpEarned={previewMode ? 0 : xpEarned}
                learnerLevel={learnerLevel}
                rewards={previewMode ? [] : rewards}
                mistakeCount={previewMode ? 0 : mistakes.count}
                onFixMistakes={previewMode ? undefined : () => setIsFixingMistakes(true)}
                onViewWords={unit.mode === "stories" ? () => setIsViewingWords(true) : undefined}
                onPracticeFromMemory={
                  fromMemoryItems.length > 0 ? () => setIsPracticingFromMemory(true) : undefined
                }
                saveStatus={previewMode ? "saved" : saveStatus}
                onRetrySave={previewMode ? undefined : retryMarkComplete}
                onRetryLesson={handleRetryLesson}
                hybridStar={previewMode ? null : hybridStar}
                glowWords={glowWords}
              />
            </div>
            {/* A story's finish page asks for a rating itself, in a quiet row (see LessonCompletion), instead of this pop-up. */}
            <RatingPrompt
              show={eligibleForRatingPrompt && unit.mode !== "stories"}
              lessonId={unit.id}
              mode={unit.mode}
            />
          </div>
        ) : (
          // Illustration/transcript stays mounted for the whole session
          // (never keyed to the sentence) so it never reloads or flickers as
          // the learner advances — only the content on the right changes per
          // sentence. On mobile this stacks above the typing content instead
          // of beside it (see the lg:grid-cols-* breakpoint) so the
          // sentence — the primary task — is never squeezed. Non-stories
          // modes keep the 30/70 fr split (not 40/60): the illustration is
          // meant to read as a full-bleed photo/scene panel, not a boxed-in
          // thumbnail beside the real task, which is typing. Stories mode
          // instead gives its left column a fixed, narrow track (rather than
          // a fr share of the row) — StoryPreviousSentences is a compact
          // numbered transcript, not a full-bleed panel, so it doesn't need
          // (or want) 30% of the row's width the way a photo does; sizing it
          // via the grid track here, not via width classes on the component
          // itself, is what lets it stay a plain w-full fill of whatever
          // track it's handed. That track itself widens once there's
          // something to show (210px empty-spacer / 300px once the numbered
          // list has real entries and needs a bit more room), keyed off the
          // same `previousSentences` state StoryPreviousSentences itself
          // reads, so the two always agree on which width applies — or
          // shrinks to a 52px strip once the learner hides the box via its
          // own toggle button (storyPanelCollapsed above): the box itself is
          // gone then, and the strip only holds the small round handle that
          // brings it back. The width
          // itself is a CSS custom property rather than a plain arbitrary
          // class so the lg:transition-[grid-template-columns] below can
          // actually animate it — a class swap alone would jump instantly.
          <div
            key="content"
            className={cn(
              unit.mode === "stories" || laptopLook
                ? "grid gap-0 lg:h-full lg:grid-cols-[var(--story-col-w)_minmax(0,1fr)] lg:items-stretch lg:transition-[grid-template-columns] lg:duration-[420ms] lg:ease-[cubic-bezier(0.32,0.72,0,1)]"
                : "compact-one-col grid gap-4 lg:h-full lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:items-stretch",
              phoneLook && "max-md:flex max-md:min-h-0 max-md:flex-1 max-md:flex-col max-md:gap-0",
            )}
            style={
              laptopLook
                ? ({
                    "--story-col-w": filming
                      ? "0px"
                      : pastHidden || (unit.mode === "stories" && previousSentences.length === 0)
                        ? "84px"
                        : "308px",
                  } as CSSProperties)
                : unit.mode === "stories"
                  ? ({
                      "--story-col-w":
                        previousSentences.length === 0
                          ? "210px"
                          : storyPanelCollapsed
                            ? "52px"
                            : "300px",
                    } as CSSProperties)
                  : undefined
            }
          >
            {filming && <div aria-hidden="true" className="max-lg:hidden" />}
            {laptopLook && !filming && (
              <LaptopLessonPast
                sentences={previousSentences}
                picture={
                  unit.mode === "stories" ? undefined : (
                    <LessonIllustration
                      mode={unit.mode}
                      lessonId={unit.id}
                      title={unit.title}
                      illustrationUrl={unit.illustrationUrl}
                      className="absolute inset-0 size-full rounded-none border-0 shadow-none"
                    />
                  )
                }
                hidden={pastHidden}
                onToggle={() => phoneLesson?.laptop?.past.onToggle()}
                voiceId={resolvedVoiceId}
              />
            )}
            {laptopLook && (phoneLook || wide) ? null : unit.mode === "stories" ? (
              <StoryPreviousSentences
                className={cn(
                  "[html[data-keyboard]_&]:max-lg:hidden",
                  phoneLook && "max-md:hidden",
                  laptopLook && "md:hidden",
                )}
                sentences={previousSentences}
                resolvedVoiceId={resolvedVoiceId}
                collapsed={storyPanelCollapsed}
                onToggleCollapsed={() => setStoryPanelPref(!storyPanelCollapsed)}
              />
            ) : (
              <div
                className={cn(
                  "relative lg:h-full",
                  // Normal mode's topic illustration is a nice-to-have next to
                  // the real task (typing), but on a phone it eats the top of
                  // the screen before the learner even reaches the sentence —
                  // hidden below sm: (tablet and up keep it, unchanged) — and
                  // for Conversation too, whose 211px picture pushed the chat
                  // bubble below the on-screen keyboard. Also hidden while the
                  // keyboard is open or the screen is a short landscape one.
                  "compact-hide max-sm:hidden",
                  phoneLook && "max-md:hidden",
                )}
              >
                {openerScene ? (
                  // «مشهدك» on a laptop: the scene's photo in the picture's place, with its tag.
                  <>
                    <LessonIllustration
                      mode={unit.mode}
                      lessonId={unit.id}
                      title={sceneTag}
                      illustrationUrl={openerScene.image}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(0deg,#000a,#0000_40%)]"
                    />
                    <span
                      dir={dir}
                      className="absolute bottom-[22px] left-[22px] text-lg font-semibold text-white"
                    >
                      {sceneTag}
                    </span>
                  </>
                ) : illustrationView === "list" ? (
                  <StoryPreviousSentences
                    sentences={previousSentences}
                    resolvedVoiceId={resolvedVoiceId}
                  />
                ) : (
                  <LessonIllustration
                    mode={unit.mode}
                    lessonId={unit.id}
                    title={unit.title}
                    illustrationUrl={unit.illustrationUrl}
                  />
                )}
                {unit.mode === "normal" && !openerScene && (
                  <div className="border-border/60 bg-background/85 absolute end-3 top-3 z-10 flex items-center gap-1 rounded-full border p-1 shadow-sm backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setIllustrationView("image")}
                      aria-pressed={illustrationView === "image"}
                      aria-label={t.lesson.illustrationViewImage}
                      title={t.lesson.illustrationViewImage}
                      className={cn(
                        "flex size-7 items-center justify-center rounded-full transition-colors pointer-coarse:size-10",
                        illustrationView === "image"
                          ? "bg-[var(--lesson-secondary)] text-[var(--lesson-icon)]"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <ImageIcon className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIllustrationView("list")}
                      aria-pressed={illustrationView === "list"}
                      aria-label={t.lesson.illustrationViewList}
                      title={t.lesson.illustrationViewList}
                      className={cn(
                        "flex size-7 items-center justify-center rounded-full transition-colors pointer-coarse:size-10",
                        illustrationView === "list"
                          ? "bg-[var(--lesson-secondary)] text-[var(--lesson-icon)]"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <ListIcon className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* justify-center below lg: is fine either way — that breakpoint
                never stretches this column to the row's full height (see
                the grid above), so there's nothing extra to center within.
                At lg:+ this column becomes lg:h-full, matching whatever
                height the two-column row (illustration/transcript + sentence)
                is stretched to — routinely taller than a single sentence's
                own content. Normal and Stories modes both go lg:justify-center:
                the current sentence should sit in the middle of the leftover
                row height rather than pinned to the top with empty space
                below (Normal previously top-aligned against a fixed photo,
                but reads better centered like the rest of the lesson
                screen). Conversation alone stays lg:justify-start — its chat
                bubbles read top-down like a real conversation log, so the
                current line starts right under the lesson counter instead of
                drifting toward the middle of the row. */}
            <SharedInputProvider>
              <PhoneToolsLeadProvider value={phoneToggle}>
                <PhoneLessonProvider value={phoneLesson}>
                  <div
                    ref={phoneScrollRef}
                    className={cn(
                      "flex flex-col lg:h-full lg:overflow-y-auto",
                      unit.mode === "stories" && "relative",
                      phoneLook && lessonStyles.scroll,
                      laptopLook && laptopStyles.column,
                      lessonLook && lookStyles.column,
                    )}
                    data-look-column={lessonLook ? "" : undefined}
                  >
                    {lessonLook && !tapped && (
                      <LessonStart
                        title={unit.title}
                        sub={unit.supportTitle}
                        coverTitle={coverTitle ?? unit.title}
                        level={unit.level}
                        sentences={total}
                        onStart={handleStart}
                      />
                    )}
                    {filming && (
                      <div
                        aria-hidden="true"
                        dir="ltr"
                        className={lookStyles.site}
                        data-on=""
                        data-look-bar=""
                      >
                        sentencestep.com
                      </div>
                    )}
                    {/* Soft spotlight behind the sentence column, Stories mode only
                  — a still, off-center radial glow (not centered on the
                  column, which would visibly compete with the sentence text
                  sitting above/left of true center) that reads as ambient
                  depth against the mode's pure-black canvas rather than the
                  flat fill every other mode's illustration panel already
                  breaks up. pointer-events-none + -z-10 keep it purely
                  decorative and never in the way of the textbox/buttons
                  above it. */}
                    {unit.mode === "stories" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10"
                        style={{
                          background:
                            "radial-gradient(60% 50% at 50% 35%, color-mix(in oklch, var(--lesson-primary) 10%, transparent), transparent 70%)",
                        }}
                      />
                    )}
                    <div
                      className={cn(
                        unit.mode === "stories"
                          ? "shrink-0 px-6 pt-4 lg:px-12 lg:pt-5"
                          : "shrink-0 px-6 pt-4 lg:px-16 lg:pt-5",
                        phoneBar && "max-md:pt-0",
                        phoneLook && "max-md:hidden",
                      )}
                    >
                      {previewMode && (
                        <div className="border-accent/40 bg-accent/10 text-accent-foreground mb-4 rounded-lg border px-4 py-2.5 text-sm font-medium">
                          {t.wordLists.previewModeNotice}
                        </div>
                      )}
                      {/* Centered on this column's own width (matching the
                      counter/progress bar right below it), not the full
                      page width — the illustration column to the side isn't
                      part of what it's centered against. aria-hidden since
                      it restates the same title the sr-only <h1>
                      (sessionLabel, above) already gives assistive tech. */}
                      {openerScene && (
                        // «مشهدك»: four dots in place of the title, counter and bar; the sentences
                        // already typed gather above as the visitor's story; a short hint on the first.
                        <div className="mb-3">
                          <div className="flex gap-1.5" dir="ltr" aria-hidden="true">
                            {unit.sentences.map((entry, index) => (
                              <i
                                key={entry.id}
                                className={cn(
                                  "block h-1 flex-1 rounded",
                                  index <= sentenceIndex ? "bg-[#6e78f0]" : "bg-[#2a2a2e]",
                                )}
                              />
                            ))}
                          </div>
                          {sentenceIndex > 0 ? (
                            <p
                              dir="ltr"
                              className="mt-3 text-[16px] leading-[1.55] text-[#9d9ea5] lg:mt-6 lg:text-[26px]"
                            >
                              {unit.sentences.slice(0, sentenceIndex).map((entry, index) => (
                                <b key={entry.id} className="font-semibold text-[#c9c9ce]">
                                  {index > 0 && " "}
                                  {entry.en.trim().replace(/[.!?]*$/, ".")}
                                </b>
                              ))}
                            </p>
                          ) : (
                            <p
                              dir={dir}
                              className="mt-3 text-start text-[14px] text-[#8d8e95] lg:mt-6 lg:text-[19px]"
                            >
                              {sceneCopy.listen}
                              <span className="text-[#6f7077] max-lg:hidden">
                                {" "}
                                — {sceneCopy.aboutYou}
                              </span>
                            </p>
                          )}
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "compact-hide mb-1.5 text-center text-base font-semibold tracking-wide text-balance text-[var(--lesson-title)] sm:text-lg",
                          phoneBar && "max-md:hidden",
                          openerScene && "hidden",
                          laptopLook && "md:hidden",
                        )}
                      >
                        {unit.title}
                      </div>
                      <div
                        className={cn(
                          "land-kb-hide mb-3 flex flex-col gap-1.5",
                          phoneBar && "max-md:hidden",
                          openerScene && "hidden",
                          lessonLook && "hidden",
                        )}
                      >
                        {unit.mode !== "stories" && !laptopLook && (
                          <div className="flex items-center justify-end gap-1" dir="ltr">
                            {sentenceIndex > 0 && (
                              <button
                                type="button"
                                onClick={handleGoBackSentence}
                                aria-label={t.lesson.previousSentenceButton}
                                title={t.lesson.previousSentenceButton}
                                className="text-muted-foreground hover:text-foreground hover:bg-muted -my-1 flex size-6 shrink-0 items-center justify-center rounded-full transition-colors pointer-coarse:-my-2 pointer-coarse:size-11"
                              >
                                <ChevronLeft className="size-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <span className="text-muted-foreground shrink-0 text-sm font-medium">
                              {Math.min(sentenceIndex + 1, total)} / {total}
                            </span>
                            {sentenceIndex < maxSentenceIndexReached && (
                              <button
                                type="button"
                                onClick={handleGoForwardSentence}
                                aria-label={t.lesson.nextSentenceButton}
                                title={t.lesson.nextSentenceButton}
                                className="text-muted-foreground hover:text-foreground hover:bg-muted -my-1 flex size-6 shrink-0 items-center justify-center rounded-full transition-colors pointer-coarse:-my-2 pointer-coarse:size-11"
                              >
                                <ChevronRight className="size-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        )}
                        {/* How much of the lesson is already behind the learner —
                      complements the counter above rather than duplicating
                      it: the counter reads as "position," this reads as
                      "how far I've come." Deliberately thinner than the
                      shared Progress default (h-1 vs h-2) so it stays a
                      quiet, secondary cue beside the sentence, never
                      competing with it for attention. Stories mode moves the
                      counter itself into TypingSentence's own header row
                      (alongside the story label/reading time/sound button)
                      instead of duplicating it up here — this bar is all
                      that's left of the original counter row for that mode. */}
                        <Progress
                          value={(sentenceIndex / total) * 100}
                          className={cn("h-1", laptopLook && "md:hidden")}
                        />
                        {dictationAvailable && (
                          // Under the progress bar, big and labelled as a switch:
                          // Dictation is a different way to play the lesson, so it
                          // has to read as a clear on/off choice, not a tag.
                          <button
                            type="button"
                            role="switch"
                            aria-checked={dictationOn}
                            onClick={handleToggleDictation}
                            title={
                              dictationOn ? t.dictation.toggleTitleOn : t.dictation.toggleTitleOff
                            }
                            className={cn(
                              "kb-hide mt-2 flex h-11 w-fit items-center gap-3 self-center rounded-full border-2 pr-3 pl-4 text-sm font-semibold shadow-sm transition-all duration-200 active:scale-[0.97]",
                              dictationOn
                                ? "border-[var(--lesson-primary)] bg-[var(--lesson-secondary)] text-[var(--lesson-icon)] shadow-[var(--lesson-primary)]/20"
                                : "border-border bg-card/70 text-foreground/80 hover:bg-muted hover:border-[var(--lesson-primary)]/60",
                            )}
                          >
                            <Headphones className="size-5" aria-hidden="true" />
                            <span>{t.dictation.toggleLabel}</span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
                                dictationOn ? "bg-[var(--lesson-primary)]" : "bg-foreground/25",
                              )}
                            >
                              <span
                                className={cn(
                                  "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all duration-200",
                                  dictationOn ? "left-[22px]" : "left-0.5",
                                )}
                              />
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                    <div
                      className={cn(
                        unit.mode === "stories"
                          ? // justify-start (not justify-center, unlike every
                            // other mode here): Stories' own header row (story
                            // label + counter, see TypingSentence's stories
                            // branch) used to be part of this same centered
                            // block, which on a tall lg:+ viewport visibly
                            // floated it far below the progress bar right above
                            // it. That header now sits right after this div's
                            // own top edge; TypingSentence's stories branch
                            // recreates the centering ONLY for the word
                            // label/sentence/translation/stats group below its
                            // header (its own lg:flex-1 lg:justify-center
                            // wrapper), matching the "normal" branch's identical
                            // existing pattern for the same split.
                            "relative flex flex-1 flex-col justify-start px-6 pb-8 lg:px-12"
                          : unit.mode === "normal"
                            ? "relative flex flex-1 flex-col justify-center px-6 pb-8 lg:justify-center lg:px-16"
                            : "relative flex flex-1 flex-col justify-center px-6 pb-8 lg:justify-start lg:px-16",
                        phoneBar &&
                          (phoneLook
                            ? lessonStyles.column
                            : "max-md:justify-start max-md:pt-2 max-md:pb-4"),
                        lessonLook && lookStyles.page,
                      )}
                    >
                      {phoneLook && (
                        <PhoneLessonPast
                          sentences={unit.sentences}
                          index={sentenceIndex}
                          title={unit.title}
                          sub={unit.supportTitle}
                          picture={
                            unit.mode === "stories" ? (
                              <StoryCover title={coverTitle ?? unit.title} level={unit.level} />
                            ) : (
                              <LessonIllustration
                                mode={unit.mode}
                                lessonId={unit.id}
                                title={unit.title}
                                illustrationUrl={unit.illustrationUrl}
                                className="absolute inset-0 size-full rounded-none border-0 shadow-none"
                              />
                            )
                          }
                          voiceId={resolvedVoiceId}
                        />
                      )}
                      {/* The one typing input for every sentence (see shared-input.tsx). Before the sentences so it is attached first. */}
                      <SharedInputHost refocus={features.rollouts.typingHelpV2} />
                      {sentence &&
                        (() => {
                          const quizQuestion = quiz?.questions[quiz.index];
                          const handedOver =
                            carryOver?.sentenceId === sentence.id ? carryOver : null;
                          // Permission lessonLook: the question is asked inside its own sentence.
                          const askedWord =
                            lessonLook && quizQuestion
                              ? askedWordIndex(sentence.en, quizQuestion.word)
                              : -1;
                          const asksHere = askedWord >= 0;
                          const dictating = dictationAvailable && dictationOn && !handedOver;
                          const typingSentence =
                            dictating && !asksHere ? (
                              <DictationSentence
                                key={`dictation-${sentence.id}`}
                                sentence={sentence}
                                mode={unit.mode}
                                resolvedVoiceId={resolvedVoiceId}
                                speakerVoiceMap={speakerVoiceMap}
                                showWordBlanks={features.dictation.showWordBlanks}
                                playIntro={dictationIntroFor === sentence.id}
                                wordAudioUrls={
                                  sentenceIndex === 0 ? firstSentenceWordAudio : undefined
                                }
                                hasStarted={hasStarted}
                                onStart={handleStart}
                                onAudioPlay={handleAudioPlay}
                                onKeystroke={() => {
                                  lessonTyped();
                                  trackOpener("key");
                                  play("letter");
                                  vibrateLightly();
                                }}
                                onExact={playSentenceCompleteSound}
                                onComplete={handleDictationComplete}
                                letterByLetter={features.dictation.letterByLetter}
                                // A practice try (the retry button) sounds like any other but
                                // only the first try goes into the lesson's tallies.
                                onCorrectLetter={(counted) => {
                                  lessonTyped();
                                  trackOpener("key");
                                  if (counted) correctCountRef.current += 1;
                                  play("letter");
                                  vibrateLightly();
                                }}
                                onErrorLetter={(counted) => {
                                  lessonTyped();
                                  trackOpener("key");
                                  if (counted) errorCountRef.current += 1;
                                  play("error");
                                  vibrateLightly();
                                }}
                                helpFreeStreak={helpFreeStreak}
                                giftStars={giftState.gifts}
                                giftRun={giftState.run}
                                onGiveUp={handleDictationGiveUp}
                                onProgress={(progress) => {
                                  dictationProgressRef.current = progress;
                                  phoneLesson?.onShare(
                                    (progress?.typed.length ?? 0) / Math.max(1, sentence.en.length),
                                  );
                                }}
                                storyTitle={unit.title}
                                sentenceNumber={sentenceIndex + 1}
                                totalSentences={total}
                                storyTimeRemainingLabel={storyTimeRemainingLabel}
                                onGoBack={handleGoBackSentence}
                                onGoForward={
                                  sentenceIndex < maxSentenceIndexReached
                                    ? handleGoForwardSentence
                                    : undefined
                                }
                              />
                            ) : (
                              <TypingSentence
                                key={sentence.id}
                                sentence={sentence}
                                mode={unit.mode}
                                resolvedVoiceId={resolvedVoiceId}
                                speakerVoiceMap={speakerVoiceMap}
                                wordAudioUrls={
                                  sentenceIndex === 0 ? firstSentenceWordAudio : undefined
                                }
                                onComplete={handleSentenceComplete}
                                onCorrectLetter={() => {
                                  lessonTyped();
                                  trackOpener("key");
                                  noteHelpKey({ type: "correct" });
                                  correctCountRef.current += 1;
                                  play("letter");
                                  vibrateLightly();
                                }}
                                onErrorLetter={(char) => {
                                  lessonTyped();
                                  trackOpener("key");
                                  noteHelpKey({ type: "wrong", char });
                                  errorCountRef.current += 1;
                                  play("error");
                                  vibrateLightly();
                                }}
                                onAudioPlay={handleAudioPlay}
                                onSentenceMistakes={
                                  previewMode ? undefined : handleSentenceMistakes
                                }
                                storyTitle={unit.title}
                                sentenceNumber={sentenceIndex + 1}
                                totalSentences={total}
                                storyTimeRemainingLabel={storyTimeRemainingLabel}
                                hasStarted={hasStarted}
                                showTapToStart={!tapped && !lessonLook}
                                onClosing={playSentenceCompleteSound}
                                questionFollows={(quizBySentence.get(sentence.id) ?? []).some(
                                  (question) => !answeredQuizRef.current.has(question.id),
                                )}
                                question={
                                  asksHere && quizQuestion
                                    ? {
                                        word: askedWord,
                                        answered: quizAnswered,
                                        shown: dictating ? dictatedNumbers : null,
                                        body: (
                                          <SentenceQuestion
                                            key={quizQuestion.id}
                                            question={quizQuestion}
                                            voiceId={storyNarratorVoiceId ?? defaultVoiceId}
                                            onResult={handleQuizResult}
                                            onDone={handleQuizDone}
                                          />
                                        ),
                                      }
                                    : null
                                }
                                minimalTools={Boolean(openerScene)}
                                onStart={handleStart}
                                onAudioFailed={openerTracking ? handleAudioFailed : undefined}
                                belowTranslation={
                                  showsOpenerHelp && (keyboardHint.visible || audioFailed) ? (
                                    <>
                                      {keyboardHint.visible && (
                                        <KeyboardHint phone={isMobileViewport} />
                                      )}
                                      {audioFailed && (
                                        <AudioFailedNote onRetry={handleRetryAudio} />
                                      )}
                                    </>
                                  ) : null
                                }
                                wordCards={wordCards}
                                initialTyped={handedOver?.typed}
                                initialMistakes={handedOver?.mistakes}
                                onGoBack={handleGoBackSentence}
                                onGoForward={
                                  sentenceIndex < maxSentenceIndexReached
                                    ? handleGoForwardSentence
                                    : undefined
                                }
                              />
                            );
                          // Stories only: a plain mount-in transition (no
                          // AnimatePresence, no exit) so each new sentence visibly
                          // slides in from the right and settles at its normal
                          // position — see TypingSentence's own doc comment for
                          // why an exit animation on this subtree (two useSpeech
                          // instances plus a layout-effect-driven underline) is
                          // deliberately avoided.
                          // Permission microMotion (09 slide direction): a step back comes in from
                          // the left, a step on from the right; Normal lessons get the same slide.
                          const microMotion = features.rollouts.microMotion;
                          const slideX = microMotion && slideBack ? -28 : 28;
                          if (unit.mode !== "stories") {
                            if (!microMotion) return typingSentence;
                            return (
                              <motion.div
                                key={sentence.id}
                                initial={reduceMotion ? false : { opacity: 0, x: slideX }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={transitions.snappy}
                                className="lg:flex lg:h-full lg:flex-col"
                              >
                                {typingSentence}
                              </motion.div>
                            );
                          }
                          return (
                            <motion.div
                              key={sentence.id}
                              initial={
                                lessonLook
                                  ? reduceMotion
                                    ? false
                                    : { opacity: 0, y: 14 }
                                  : { opacity: 0, x: slideX }
                              }
                              animate={lessonLook ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 }}
                              transition={lessonLook ? LOOK_ENTRANCE : transitions.snappy}
                              // lg:flex lg:h-full lg:flex-col: without this, this
                              // plain wrapper has no height of its own at lg:+ (a
                              // flex child's height defaults to its content, not
                              // its flex-column parent's), which broke the
                              // percentage-based lg:h-full TypingSentence's own
                              // stories-branch root relies on to fill this row —
                              // silently collapsing that root to its own content
                              // height and, with it, the lg:flex-1/justify-center
                              // wrapper inside it (see that branch's own doc
                              // comment) that re-centers the word label/sentence/
                              // translation/stats group below the now top-pinned
                              // header. This class chain is what makes that
                              // height actually reach TypingSentence.
                              className="lg:flex lg:h-full lg:flex-col"
                            >
                              {quizQuestion && !asksHere ? (
                                <StoryWordQuiz
                                  key={quizQuestion.id}
                                  question={quizQuestion}
                                  voiceId={storyNarratorVoiceId ?? defaultVoiceId}
                                  number={
                                    (wordQuiz?.findIndex((q) => q.id === quizQuestion.id) ?? 0) + 1
                                  }
                                  total={wordQuiz?.length ?? 1}
                                  onResult={handleQuizResult}
                                  onDone={handleQuizDone}
                                />
                              ) : (
                                typingSentence
                              )}
                            </motion.div>
                          );
                        })()}
                    </div>
                  </div>
                </PhoneLessonProvider>
                {phoneLook && (!quiz || lessonLook) && (
                  <PhoneLessonTools
                    away={Boolean(quiz)}
                    dictation={
                      dictationAvailable
                        ? {
                            on: dictationOn,
                            onToggle: handleToggleDictation,
                            title: dictationOn
                              ? t.dictation.toggleTitleOn
                              : t.dictation.toggleTitleOff,
                          }
                        : null
                    }
                    onSlot={setPhoneToolsSlot}
                    canReport={canReport}
                  />
                )}
              </PhoneToolsLeadProvider>
            </SharedInputProvider>
          </div>
        )}
      </div>
    </div>
  );
}
