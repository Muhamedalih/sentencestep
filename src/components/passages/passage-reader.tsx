"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, Play, Trophy } from "lucide-react";

import { PassageBackdrop } from "@/components/passages/passage-backdrop";
import { PassageButton, PassageLinkButton } from "@/components/passages/passage-button";
import { PassageCompletion } from "@/components/passages/passage-completion";
import { PassageControls } from "@/components/passages/passage-controls";
import { PassageExam } from "@/components/passages/passage-exam";
import { PassageListenStage } from "@/components/passages/passage-listen-stage";
import { PassageQuestionDock } from "@/components/passages/passage-question-dock";
import type { PassageAnswer } from "@/components/passages/passage-question-dock";
import { PassageRatingPrompt } from "@/components/passages/passage-rating-prompt";
import { SeriesRatingPrompt } from "@/components/passages/series-rating-prompt";
import { PassageText } from "@/components/passages/passage-text";
import { EpisodeStrip, type EpisodeStripInfo } from "@/components/passages/episode-strip";
import { PassageTips } from "@/components/passages/passage-tips";
import { PassageListenDisc, PassageListenWave } from "@/components/passages/passage-listen-wave";
import { SeriesIntro } from "@/components/passages/series-intro";
import { ENVELOPE_PICTURES } from "@/components/passages/guess-envelope";
import { SeriesGuessStage, SeriesReveal } from "@/components/passages/series-stage";
import type { PassageSeriesStages } from "@/components/passages/series-stage-props";
import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { FAN_ACCENT } from "@/components/passages/passage-finish-fan";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { usePassageAudio } from "@/hooks/use-passage-audio";
import { usePassageChime } from "@/hooks/use-passage-chime";
import { usePassageWrong } from "@/hooks/use-passage-wrong";
import {
  readTipsSeen,
  usePassagePreferences,
  writeTipsSeen,
} from "@/hooks/use-passage-preferences";
import { episodeOf, seriesSectionLabels } from "@/lib/passages/series";
import { questTitle } from "@/lib/features/quest-labels";
import { ENVELOPE_SOUNDS } from "@/lib/passages/envelope-sound";
import { savePassageProgressAction } from "@/lib/passages/actions";
import { keyWordMatcher } from "@/lib/passages/key-words";
import { posterArtFor } from "@/lib/passages/art";
import { readGuess, writeGuess, type StoredGuess } from "@/lib/passages/series-guess";
import { guessStrings } from "@/lib/passages/series-guess-strings";
import type { PassageRewards } from "@/lib/passages/engagement";
import type { PauseMark } from "@/lib/passages/narration-pauses";
import type { SeasonEnd } from "@/lib/passages/season-two";
import { todayLocalISODate } from "@/lib/progress/streak";
import { announceStreakLit, type StreakLitDetail } from "@/lib/streak-flame/signal";
import { useFlameFirst } from "@/hooks/use-flame-first";
import type { Passage, PassageQuestion, PassageSection } from "@/lib/passages/types";
import { cn } from "@/lib/utils";
import { calmSpring } from "@/lib/motion/calm-spring";

/**
 * The passage reader. A part has two moments: first the TEXT — set as a page, so
 * the whole part fits one screen, read aloud with the speaking sentence lit — and
 * only when the learner has read it and presses "Check yourself" the QUESTION,
 * which rises over the text as a card. After the last part comes the full exam
 * (five new questions beside the whole text, see PassageExam) when the passage
 * has one, and then the score and the passage's words, on one screen. Nothing is typed here: this is the
 * comprehension counterpart to the typing lessons.
 *
 * Listen-only hides the text during the first moment (the learner has to
 * understand by ear) and reveals it once the question is answered. The whole
 * passage is loaded once by the page, so moving between parts costs no request;
 * the only traffic is a small progress save after each part.
 */

export interface PassageReaderProps {
  passage: Passage;
  /** The full exam asked after the last part: five new questions about the whole text. Empty when the passage has none, or the exam is not open to this viewer; the end screen then follows the last part directly. */
  exam?: PassageQuestion[];
  /** The part to open on — the first unfinished one for a passage in progress, else 0. */
  initialSectionIndex: number;
  /** Arabic translations exist, and this learner's support language is Arabic. */
  translationAvailable: boolean;
  /** The next passage in the list, for the end screen; null on the last one. */
  nextPassage: { id: string; title: string } | null;
  /** Today's session ("Today's session (new Home)"): where the end screen's one big button goes — on to the story — instead of the next passage. */
  todayNext?: { href: string; scene?: boolean } | null;
  /** The taste of the day (see lib/hybrid): set when this passage is it, so the end screen offers the full plan. Counts: how many Premium passages and stories it opens. */
  hybridMoment?: { passages: number; stories: number } | null;
  /** Where "Practice these words" goes, and whether it is the real Word Lists page or the admin-only preview of a lesson that is not published yet. Null when the passage has no word lesson. */
  wordsLink: { href: string; adminPreview: boolean } | null;
  /** Where the narrator will pause, by sentence id — passed only to an admin, who sees it as small dots in the text; a learner is never given it. */
  pauseMarks?: Record<string, PauseMark>;
  /** A series episode with «What happens next?» (permission seriesGuess); null otherwise. */
  series?: PassageSeriesStages | null;
  /** A series episode's number while the first-visit explanation may show (permission seriesIntro). */
  introEpisode?: number | null;
  /** A series episode's strip of its cover at the top of the page (permission episodeStrip); null otherwise. */
  episodeStrip?: EpisodeStripInfo | null;
  /** The last episode of a season (permission seasonEnd): what its finish page says about the season. */
  seasonEnd?: SeasonEnd | null;
  /** An admin's look at the finish page (?preview=finish): the reader opens on it. */
  startComplete?: boolean;
}

type Phase = "read" | "check";

/** One empty list for "no exam", so the default never looks like a new value to the hooks that depend on it. */
const NO_EXAM: PassageQuestion[] = [];
/** The screen's bottom the listen button takes (its 52px, the 24px under it) plus a little air above it. */
const LISTEN_WAVE_SPACE = 92;

export function PassageReader({
  passage,
  exam = NO_EXAM,
  initialSectionIndex,
  translationAvailable,
  nextPassage,
  todayNext,
  hybridMoment,
  wordsLink,
  pauseMarks,
  series,
  introEpisode = null,
  episodeStrip = null,
  seasonEnd = null,
  startComplete = false,
}: PassageReaderProps) {
  const { t, locale } = useLocale();
  const userId = useAuthUserId();
  const reducedMotion = useReducedMotion();
  const prefs = usePassagePreferences();

  const sectionCount = passage.sections.length;
  const [sectionIndex, setSectionIndex] = useState(() =>
    Math.min(Math.max(initialSectionIndex, 0), Math.max(sectionCount - 1, 0)),
  );
  const [phase, setPhase] = useState<Phase>("read");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [complete, setComplete] = useState(startComplete);
  const [pendingFlame, setPendingFlame] = useState<StreakLitDetail | null>(null);
  useEffect(() => {
    if (!complete || !pendingFlame) return;
    announceStreakLit(pendingFlame);
    setPendingFlame(null);
  }, [complete, pendingFlame]);
  /** The last part is done and the full exam is on screen (between the parts and the end screen). */
  const [examOpen, setExamOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, PassageAnswer>>({});
  /** The questions already answered this visit (read at once, unlike `answers`, which a second key could beat) — so a right answer chimes once. */
  const answeredRef = useRef<Set<string>>(new Set());
  const { playCorrect } = usePassageChime();
  // Permission passageWrongFeedback: a wrong pick gets the site's error sound and a short buzz.
  const playWrong = usePassageWrong(useFeatures().rollouts.passageWrongFeedback);
  const [evidenceIndex, setEvidenceIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  /** What finished parts have earned in the quests and badges so far this visit — shown on the end screen, and as a short notice the moment it happens. */
  const [rewards, setRewards] = useState<PassageRewards>({ quests: [], badges: [] });
  const [notice, setNotice] = useState<string | null>(null);
  /** How much of the screen's bottom the question card takes (its height and margin) — the page leaves that much room under the text. */
  const [dockSpace, setDockSpace] = useState(0);

  // «What happens next?»: the guess after this episode, and the last episode's guess opened here.
  const asks = userId ? (series?.after ?? null) : null;
  const [guessOpen, setGuessOpen] = useState(false);
  const [sealed, setSealed] = useState(false);
  const [revealing, setRevealing] = useState<StoredGuess | null>(null);
  /** The stage that opened by itself at the episode's end: the finish page waits until it is closed. */
  const [guessFirst, setGuessFirst] = useState(false);

  const section = passage.sections[sectionIndex] as PassageSection | undefined;
  const showTranslation = prefs.translation && translationAvailable;

  // The translation under the sentences (permission translationDock): the text is one centred column;
  // with the translation on, each chunk's Arabic sits under it. The episode's words are marked in the
  // text (the page loads them), and the play button with its sound wave stays at the bottom middle.
  const translationDock = useFeatures().rollouts.translationDock;
  /** The sealed envelope's pictures are here before it is (permission guessEnvelope). */
  const envelopeComes =
    useFeatures().rollouts.guessEnvelope && Boolean(userId && (series?.after || series?.answers));
  useEffect(() => {
    if (!envelopeComes) return;
    for (const src of ENVELOPE_PICTURES) {
      const picture = new Image();
      picture.fetchPriority = "low";
      picture.src = src;
    }
  }, [envelopeComes]);
  // Its paper and wax sounds too (permission envelopeSound), unless the sounds are off in Admin.
  const soundsOn = useTypingSoundSettings().enabled;
  const envelopeSounds = useFeatures().rollouts.envelopeSound && soundsOn && envelopeComes;
  useEffect(() => {
    if (!envelopeSounds) return;
    for (const src of ENVELOPE_SOUNDS) void fetch(src, { priority: "low" }).catch(() => undefined);
  }, [envelopeSounds]);
  // Permission seriesWaitTodayFirst: on the wait, «Continue» today's lesson is the big button.
  const waitTodayFirst = useFeatures().rollouts.seriesWaitTodayFirst;
  // Permission seriesFreeGoOn: a free learner's «Continue to episode N now» opens the upgrade pop-up.
  const freeGoOn = useFeatures().rollouts.seriesFreeGoOn;
  // Permission passageFinishFan: on the finish page the bars at the top take the lime of the big number.
  const fanFinish = useFeatures().rollouts.passageFinishFan;
  // Permission flameFirst: the end (the finish page, or a series episode's guess before it) waits for
  // the day's streak flame, which waits for the saves still on their way; so the flame comes first.
  const flameRollouts = useFeatures().rollouts;
  const [savesOnTheWay, setSavesOnTheWay] = useState(0);
  const endReady = useFlameFirst(
    complete,
    savesOnTheWay === 0,
    flameRollouts.flameFirst && flameRollouts.streakFlame && Boolean(userId),
  );
  const endHeld = complete && !endReady;
  const keyWords = useMemo(
    () => (translationDock ? keyWordMatcher(passage.words) : null),
    [translationDock, passage.words],
  );
  /** The sentence the page last followed: the one being read, or the last one heard in this part. */
  const [followIndex, setFollowIndex] = useState<number | null>(null);

  const audio = usePassageAudio(section?.sentences ?? [], prefs.rate);
  const { stop: stopAudio } = audio;

  useEffect(() => {
    if (audio.activeIndex !== null) setFollowIndex(audio.activeIndex);
  }, [audio.activeIndex]);
  // A new part starts from its top.
  useEffect(() => {
    setFollowIndex(null);
  }, [sectionIndex]);

  // The page follows the voice, the translation on or off: when the sentence being read reaches the
  // listen button at the bottom (or sits under the header), it is brought to about a third of the way
  // down; and the «Check yourself» button under the text is lifted above the listen button, as far as
  // keeps that sentence on screen. Only a new sentence moves the page, so the learner's own scrolling
  // is left alone until the voice moves on.
  useEffect(() => {
    if (!translationDock) return;
    const spans = [
      ...document.querySelectorAll<HTMLElement>(
        followIndex === null
          ? "#passage-text"
          : `#passage-text [data-sentence="${followIndex}"][lang="en"]`,
      ),
    ];
    if (spans.length === 0) return;
    const top = Math.min(...spans.map((span) => span.getBoundingClientRect().top));
    const bottom = Math.max(...spans.map((span) => span.getBoundingClientRect().bottom));
    const visibleBottom = window.innerHeight - LISTEN_WAVE_SPACE;
    let by = 0;
    if (followIndex !== null && (bottom > visibleBottom || top < 120)) {
      by = top - window.innerHeight * 0.3;
    }
    const check = document.getElementById("passage-check");
    if (check && followIndex !== null) {
      const overlap = check.getBoundingClientRect().bottom - by - visibleBottom;
      if (overlap > 0) by += Math.min(overlap, Math.max(0, top - by - 120));
    }
    if (Math.abs(by) > 4) window.scrollBy({ top: by, behavior: reducedMotion ? "auto" : "smooth" });
  }, [translationDock, followIndex, reducedMotion]);

  /** «Check yourself» is on screen (permission translationDock): the floating listen button steps aside. */
  const [checkInView, setCheckInView] = useState(false);
  useEffect(() => {
    setCheckInView(false);
    if (!translationDock || phase !== "read") return;
    const check = document.getElementById("passage-check");
    if (!check) return;
    const observer = new IntersectionObserver(([entry]) =>
      setCheckInView(Boolean(entry?.isIntersecting)),
    );
    observer.observe(check);
    return () => observer.disconnect();
  }, [translationDock, phase, sectionIndex, complete, examOpen]);

  // Listen-only needs a whole part's audio; until the question is answered the text stays hidden.
  const listenOnlyActive = prefs.listenOnly && audio.hasAudio && !revealed;

  // The series' first-visit explanation (permission seriesIntro) comes before anything else: the
  // tips card waits for it, and the keys behind it do nothing.
  const [introOpen, setIntroOpen] = useState(false);

  // The "before you begin" card is shown once, on the very first passage, not on every one.
  useEffect(() => {
    if (!readTipsSeen()) setShowTips(true);
  }, []);

  const dismissTips = useCallback(() => {
    writeTipsSeen();
    setShowTips(false);
  }, []);

  const speakers = useMemo(
    () => [
      ...new Set(
        passage.sections.flatMap((candidate) =>
          candidate.sentences
            .map((sentence) => sentence.speaker)
            .filter((name): name is string => Boolean(name)),
        ),
      ),
    ],
    [passage.sections],
  );

  const allQuestions = useMemo(
    // The exam's questions count in the final score like any other.
    () => [...passage.sections.flatMap((candidate) => candidate.questions), ...exam],
    [exam, passage.sections],
  );
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((answer) => answer.correct).length;

  const art = useMemo(
    () => posterArtFor(passage.tone, passage.order),
    [passage.tone, passage.order],
  );

  const lineForReward = useCallback(
    (reward: PassageRewards): string[] => [
      ...reward.quests.map((quest) =>
        t.quests.rewardCompleted
          .replace("{quest}", questTitle(t, quest.type))
          .replace("{xp}", String(quest.xp)),
      ),
      ...reward.badges.map((id) =>
        t.badges.rewardEarned.replace("{badge}", t.badges.items[id].name),
      ),
    ],
    [t],
  );

  const saveProgress = useCallback(
    async (
      sectionsDone: number,
      completed: boolean,
      // The score to save when it is not in this render's state yet (the exam's answers arrive all at once).
      score: { correct: number; total: number } = { correct: correctCount, total: answeredCount },
    ) => {
      if (!userId) return;
      setSavesOnTheWay((count) => count + 1);
      try {
        const payload = {
          passageId: passage.id,
          sectionsDone,
          correct: score.correct,
          total: score.total,
          completed,
          // The learner's own date: the streak and the daily quest are keyed on it.
          todayISO: todayLocalISODate(),
        };
        // One quiet retry: a dropped request must not leave a finished part unsaved.
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const result = await savePassageProgressAction(payload);
            if (result.ok || result.reason === "signed-out" || result.reason === "unavailable") {
              if (completed) setSaveFailed(false);
              if (result.rewards) {
                const earned = result.rewards;
                setRewards((current) => ({
                  quests: [...current.quests, ...earned.quests],
                  badges: [...current.badges, ...earned.badges],
                }));
                const lines = lineForReward(earned);
                if (lines.length > 0) setNotice(lines.join("  ·  "));
                // The streak flame waits for the finish page, so it never interrupts the reading.
                if (earned.streak) {
                  setPendingFlame({ ...earned.streak, todayISO: payload.todayISO });
                }
              }
              return;
            }
          } catch {
            // fall through to the retry
          }
          await new Promise((resolve) => setTimeout(resolve, 700));
        }
        if (completed) setSaveFailed(true);
      } finally {
        setSavesOnTheWay((count) => Math.max(0, count - 1));
      }
    },
    [answeredCount, correctCount, lineForReward, passage.id, userId],
  );

  // A reward notice is a moment, not a fixture: it goes away by itself.
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const resetPart = useCallback(() => {
    stopAudio();
    setPhase("read");
    setQuestionIndex(0);
    setEvidenceIndex(null);
    setRevealed(false);
  }, [stopAudio]);

  /** The part that answers the last guess is done: the envelope opens. */
  const openReveal = useCallback(
    (sectionsDone: number) => {
      const answered = series?.answers;
      if (!userId || !answered || sectionsDone <= answered.guess.reveal.section) return;
      const stored = readGuess(userId, answered.guess.after);
      if (stored && !stored.revealed) setRevealing(stored);
    },
    [series, userId],
  );

  const closeReveal = useCallback(() => {
    const answered = series?.answers;
    if (userId && answered && revealing) {
      writeGuess(userId, answered.guess.after, { ...revealing, revealed: true });
    }
    setRevealing(null);
  }, [revealing, series, userId]);

  const closeGuess = useCallback(() => {
    setGuessOpen(false);
    setGuessFirst(false);
    if (userId && asks) setSealed(readGuess(userId, asks.guess.after) !== null);
  }, [asks, userId]);

  /** The passage is over. A series episode with no guess yet goes to the question first, in the same
   * step, so the finish page is never on screen before it. */
  const showEnd = useCallback(() => {
    setComplete(true);
    if (!asks || !userId) return;
    const stored = readGuess(userId, asks.guess.after) !== null;
    const opens = asks.askAgain || !stored;
    setSealed(stored);
    setGuessFirst(opens);
    setGuessOpen(opens);
  }, [asks, userId]);

  /** The part is done: save it, and move to the next part or the end screen. */
  const finishPart = useCallback(() => {
    const isLast = sectionIndex >= sectionCount - 1;
    void saveProgress(sectionIndex + 1, isLast);
    resetPart();
    openReveal(sectionIndex + 1);
    // The passage is saved as finished here, exam or not: leaving during the exam costs nothing.
    if (isLast && exam.length > 0) setExamOpen(true);
    else if (isLast) showEnd();
    else setSectionIndex((current) => current + 1);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }, [
    exam.length,
    openReveal,
    reducedMotion,
    resetPart,
    saveProgress,
    sectionCount,
    sectionIndex,
    showEnd,
  ]);

  /** The exam is checked and "Continue" pressed: its answers join the others, and the end screen opens. */
  const finishExam = useCallback(
    (examAnswers: Record<string, PassageAnswer>) => {
      const merged = { ...answers, ...examAnswers };
      setAnswers(merged);
      setExamOpen(false);
      showEnd();
      const results = Object.values(merged);
      void saveProgress(sectionCount, true, {
        correct: results.filter((answer) => answer.correct).length,
        total: results.length,
      });
      window.scrollTo({ top: 0 });
    },
    [answers, saveProgress, sectionCount, showEnd],
  );

  /** "Check yourself": the text is read, the question rises. A part with no question simply moves on. */
  const handleCheck = useCallback(() => {
    if (!section || section.questions.length === 0) {
      finishPart();
      return;
    }
    stopAudio();
    setQuestionIndex(0);
    setPhase("check");
  }, [finishPart, section, stopAudio]);

  const handleAnswer = useCallback(
    (question: PassageQuestion, picked: number) => {
      // The first pick of a question is its answer; a right one is rewarded with the chime — once, even if a second key lands before the card has settled.
      const firstPick = !answeredRef.current.has(question.id);
      answeredRef.current.add(question.id);
      if (firstPick && picked === question.answer) playCorrect();
      else if (firstPick) playWrong();

      setAnswers((current) => {
        // One try per question: the first pick is the answer, so the score means something.
        if (current[question.id]) return current;
        return { ...current, [question.id]: { picked, correct: picked === question.answer } };
      });
      // A listen-only learner has heard it; now they may read it.
      setRevealed(true);
      if (picked !== question.answer && question.evidence >= 0) {
        setEvidenceIndex(question.evidence);
        // After the text has had a moment to appear (listen-only), bring the sentence to the top of
        // the screen — the question card covers the lower part, so the top is the place it stays seen.
        window.setTimeout(() => {
          document
            .getElementById(`sentence-${question.evidence}`)
            ?.scrollIntoView({ block: "start", behavior: reducedMotion ? "auto" : "smooth" });
        }, 160);
      }
    },
    [playCorrect, playWrong, reducedMotion],
  );

  const handleDockNext = useCallback(() => {
    if (!section) return;
    if (questionIndex < section.questions.length - 1) {
      setQuestionIndex((current) => current + 1);
      setEvidenceIndex(null);
      return;
    }
    finishPart();
  }, [finishPart, questionIndex, section, setQuestionIndex]);

  const handleReadAgain = useCallback(() => {
    resetPart();
    answeredRef.current.clear();
    setAnswers({});
    setComplete(false);
    setExamOpen(false);
    setSectionIndex(0);
    setSaveFailed(false);
    setRewards({ quests: [], badges: [] });
    setNotice(null);
    window.scrollTo({ top: 0 });
  }, [resetPart]);

  // Switching between "with the text" and "listen only" while a part is being read: the new mode
  // shows at once, and a reading that was under way starts again from the top in it (stopped and
  // back to zero, then going on). From the text the stage appears; from the stage the text does.
  const { setListenOnly: setListenOnlyPreference } = prefs;
  const { playAll } = audio;
  const handleSetListenOnly = useCallback(
    (next: boolean) => {
      const wasReading = audio.readingThrough && audio.activeIndex !== null && !audio.paused;
      stopAudio();
      // A part whose text was shown ("Show the text") goes back behind the stage when listen-only is asked for.
      if (next && phase === "read") setRevealed(false);
      setListenOnlyPreference(next);
      if (wasReading) playAll();
    },
    [
      audio.activeIndex,
      audio.paused,
      audio.readingThrough,
      phase,
      playAll,
      setListenOnlyPreference,
      stopAudio,
    ],
  );

  // Shift replays the audio — the same shortcut as in Word Lists and the typing lessons (the
  // provider answers a lone Shift press with whatever is registered): here the part is read again
  // from its first sentence. Only while the text or the stage is on screen, not under a question.
  const { registerReplay } = usePronunciationSettings();
  const shiftReplayEnabled =
    phase === "read" && !complete && !examOpen && !revealing && !introOpen && audio.hasAudio;
  useEffect(() => {
    if (!shiftReplayEnabled) return;
    return registerReplay(playAll);
  }, [playAll, registerReplay, shiftReplayEnabled]);

  // Enter does what the Check button does — the same shortcut the other check-then-continue screens
  // have (a focused button or sentence keeps its own Enter, and the tips card is not in the way).
  useEnterToContinue(
    phase === "read" && !complete && !examOpen && !showTips && !revealing && !introOpen,
    handleCheck,
  );

  // When the question card appears, make sure it is not sitting on the text: if the text runs
  // under it, the page scrolls just far enough to lift the text clear (the page keeps room for it).
  const checkingNow = phase === "check" && !complete && !examOpen;

  // Keep the page's bottom room as tall as the card is (it grows with a fourth choice or the
  // translation), so the text can always be scrolled fully clear of it. The observer reports the
  // size as soon as it starts watching and again whenever the card changes.
  useEffect(() => {
    if (!checkingNow) return;
    const dock = document.getElementById("passage-dock");
    if (!dock) return;
    const observer = new ResizeObserver(() => {
      setDockSpace(dock.offsetHeight + (parseFloat(getComputedStyle(dock).marginBottom) || 0));
    });
    observer.observe(dock);
    return () => observer.disconnect();
  }, [checkingNow, questionIndex, sectionIndex]);

  useEffect(() => {
    if (!checkingNow) return;
    // The card is in the page from this commit on. One frame later it has been laid out, so the text
    // is lifted at once and the two move together (instead of the text jumping after the card).
    const frame = requestAnimationFrame(() => {
      const text = document.getElementById("passage-text");
      const dock = document.getElementById("passage-dock");
      if (!text || !dock) return;
      // Where the card comes to rest — worked out from its size, not read from its position,
      // because while it is still rising its position is lower than its final one.
      const restingTop =
        window.innerHeight -
        dock.offsetHeight -
        (parseFloat(getComputedStyle(dock).marginBottom) || 0);
      const overlap = text.getBoundingClientRect().bottom - (restingTop - 24);
      if (overlap > 0) {
        window.scrollBy({ top: overlap, behavior: reducedMotion ? "auto" : "smooth" });
      }
    });
    return () => cancelAnimationFrame(frame);
    // dockSpace is a dependency on purpose: the card's size arrives a frame after it appears (and
    // changes with the translation), and the page only has room to scroll once that is known.
  }, [
    checkingNow,
    dockSpace,
    revealed,
    sectionIndex,
    questionIndex,
    showTranslation,
    reducedMotion,
  ]);

  if (!section) return null;

  const revealLine = series?.answers
    ? passage.sections[series.answers.guess.reveal.section]?.sentences[
        series.answers.guess.reveal.line
      ]
    : undefined;

  const activeQuestion = section.questions[questionIndex];
  const isLastQuestionOfPart = questionIndex >= section.questions.length - 1;
  const isLastPart = sectionIndex >= sectionCount - 1;
  const dockNextLabel = !isLastQuestionOfPart
    ? t.passages.nextQuestion
    : isLastPart
      ? t.passages.finish
      : t.passages.nextPart;

  const partOf = t.passages.partOf
    .replace("{n}", String(sectionIndex + 1))
    .replace("{total}", String(sectionCount));

  const readingThrough = audio.readingThrough && audio.activeIndex !== null;
  const readingActive = readingThrough && !audio.paused;
  const checking = phase === "check" && !complete && !examOpen;
  // The question is open and not yet answered: the text is blurred, so the answer comes from memory.
  // (Listen-only already has no text on screen, so there is nothing to blur there.)
  // The cover strip shows while the episode is read: not over the exam or the finish.
  const showStrip = episodeStrip !== null && !complete && !examOpen;
  const recalling = checking && Boolean(activeQuestion) && !answers[activeQuestion?.id ?? ""];

  // The listen button at the bottom: while the part is read, not over a question, the exam, the end
  // or listen-only (which has its own player). Once «Check yourself» is on screen it steps aside and
  // the small disc beside that button takes over.
  const listenAtHand = translationDock && audio.hasAudio && !listenOnlyActive;
  const waveShown = listenAtHand && !checking && !complete && !examOpen;
  const toggleReading = () => {
    if (readingActive) audio.pause();
    else if (readingThrough) audio.resume();
    else audio.playAll();
  };

  return (
    <div className="bg-background text-foreground relative isolate min-h-svh">
      <PassageBackdrop src={passage.backgroundUrl} />
      {introEpisode !== null && <SeriesIntro episode={introEpisode} onOpenChange={setIntroOpen} />}
      <header className="border-border/60 bg-background/90 sticky top-0 z-30 border-b backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2.5 sm:px-6">
          <PassageLinkButton
            href={episodeOf(passage.id, locale) ? "/learn/passages/series" : "/learn/passages"}
            variant="quiet"
            size="sm"
            className="-ms-1"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {episodeOf(passage.id, locale)
              ? seriesSectionLabels(locale).series
              : t.passages.backToAll}
          </PassageLinkButton>
          <div className="flex-1" />
          {!complete && (
            <PassageControls
              // The exam is read, not listened to: only the translation switch means something there.
              examOnly={examOpen}
              audioAvailable={audio.hasAudio}
              // What the part looks like, not what is stored: after "Show the text" the switch reads off.
              listenOnly={listenOnlyActive}
              listenOnlyLocked={checking}
              onToggleListenOnly={() => handleSetListenOnly(!listenOnlyActive)}
              rate={prefs.rate}
              onCycleRate={prefs.cycleRate}
              translationAvailable={translationAvailable}
              translation={prefs.translation}
              onToggleTranslation={prefs.toggleTranslation}
            />
          )}
        </div>
        <ProgressSegments
          total={sectionCount}
          current={complete || examOpen ? sectionCount : sectionIndex}
          currentAnswered={
            !complete && section.questions.every((question) => Boolean(answers[question.id]))
          }
          accent={complete && fanFinish && !seasonEnd ? FAN_ACCENT : null}
        />
      </header>

      {showStrip && <EpisodeStrip info={episodeStrip} />}

      {examOpen && !complete && (
        <PassageExam
          passage={passage}
          questions={exam}
          translationAvailable={translationAvailable}
          showTranslation={showTranslation}
          playCorrect={playCorrect}
          playWrong={playWrong}
          onContinue={finishExam}
        />
      )}

      <main
        hidden={examOpen && !complete}
        className={cn(
          "mx-auto px-4 sm:px-6",
          // The season finale (permission seasonEnd) is one laptop screen: wider, with less room around it.
          complete && seasonEnd ? "max-w-[88rem] lg:px-[60px]" : "max-w-6xl",
          complete && seasonEnd ? "pt-5 lg:pt-6" : showStrip ? "pt-4 sm:pt-5" : "pt-8 sm:pt-10",
          // Room under the text for the question card, so nothing is ever stuck behind it (the
          // measured room takes over from this first guess as soon as the card is on screen).
          checking ? "pb-[26rem]" : complete && seasonEnd ? "pb-10 lg:pb-6" : "pb-16",
        )}
        style={
          checking && dockSpace > 0
            ? { paddingBottom: dockSpace + 56 }
            : waveShown
              ? { paddingBottom: LISTEN_WAVE_SPACE + 24 }
              : undefined
        }
      >
        {endHeld ? (
          <div key="flame-first" className="min-h-[60svh]" aria-busy="true" />
        ) : complete && guessFirst ? null : complete ? (
          <motion.div
            key="complete"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <PassageCompletion
              passage={passage}
              answers={answers}
              allQuestions={allQuestions}
              meaningsAvailable={translationAvailable}
              signedIn={Boolean(userId)}
              saveFailed={saveFailed}
              rewardLines={lineForReward(rewards)}
              nextPassage={nextPassage}
              todayNext={todayNext ?? null}
              hybridMoment={hybridMoment ?? null}
              wordsLink={wordsLink}
              seasonEnd={seasonEnd}
              onReadAgain={handleReadAgain}
              guess={
                asks
                  ? {
                      label: sealed
                        ? guessStrings(locale).boxSealed
                        : guessStrings(locale).boxGuess,
                      onOpen: () => setGuessOpen(true),
                    }
                  : null
              }
            />
          </motion.div>
        ) : (
          <motion.div
            key={section.id}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className={cn(
                "mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-4",
                // With the translation bar the text is one centred column (the approved mock-up).
                translationDock && "mx-auto max-w-[45rem]",
              )}
            >
              <div className="min-w-0">
                <p
                  className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold tracking-[0.14em] uppercase"
                  dir="ltr"
                >
                  {/* With the strip, the series and the episode's title are already said above. */}
                  {!showStrip && (
                    <>
                      <span
                        aria-hidden="true"
                        className="size-2.5 rounded-full"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${art.from}, ${art.to})`,
                        }}
                      />
                      <span>{passage.title}</span>
                      <span className="opacity-40">·</span>
                    </>
                  )}
                  <bdi className="tracking-normal normal-case">{partOf}</bdi>
                </p>
                <h1
                  className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-[2.4rem]"
                  dir="ltr"
                >
                  {section.title}
                </h1>
                {showTranslation && (
                  <p className="text-muted-foreground mt-1 text-lg" dir="rtl" lang="ar">
                    {section.titleAr}
                  </p>
                )}
              </div>

              {/* With the listen button at the bottom (permission translationDock) this one is not needed. */}
              {audio.hasAudio && !listenOnlyActive && !translationDock && (
                <PassageButton
                  variant={readingActive ? "quiet" : "primary"}
                  size="lg"
                  className="min-w-40"
                  onClick={() => {
                    if (readingActive) audio.pause();
                    else if (readingThrough) audio.resume();
                    else audio.playAll();
                  }}
                >
                  {audio.loading && readingActive ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : readingActive ? (
                    // Three bars that dance while the voice is speaking.
                    <span className="flex h-4 items-center gap-[0.18rem]" aria-hidden="true">
                      <i className="passage-eq-bar" />
                      <i className="passage-eq-bar" />
                      <i className="passage-eq-bar" />
                    </span>
                  ) : (
                    <Play className="size-4" fill="currentColor" aria-hidden="true" />
                  )}
                  {readingActive ? t.passages.pause : t.passages.listen}
                </PassageButton>
              )}
            </div>

            {!audio.hasAudio && (
              <p className="text-muted-foreground bg-muted/60 mb-6 rounded-xl px-4 py-2.5 text-sm">
                {t.passages.audioMissing}
              </p>
            )}

            <div className={cn(translationDock && "mx-auto max-w-[45rem]")}>
              {listenOnlyActive ? (
                <PassageListenStage
                  sentences={section.sentences}
                  audio={audio}
                  onShowText={() => setRevealed(true)}
                />
              ) : (
                <motion.div
                  key={revealed && prefs.listenOnly ? "revealed" : "text"}
                  initial={
                    reducedMotion || !(revealed && prefs.listenOnly) ? false : { opacity: 0 }
                  }
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <PassageText
                    sentences={section.sentences}
                    speakers={speakers}
                    activeIndex={audio.activeIndex}
                    readingAloud={audio.readingThrough && audio.activeIndex !== null}
                    speaking={audio.playing && !audio.loading}
                    getProgress={audio.getProgress}
                    canPlay={audio.hasAudio}
                    onPlay={audio.playLine}
                    showTranslation={showTranslation}
                    evidenceIndex={evidenceIndex}
                    blurred={recalling}
                    pauseMarks={pauseMarks}
                    layout={translationDock && showTranslation ? "chunks" : "columns"}
                    keyWords={keyWords}
                  />
                </motion.div>
              )}
            </div>

            {phase === "read" && (
              <div id="passage-check" className="mt-12 flex items-center justify-center gap-3">
                {listenAtHand && (
                  <PassageListenDisc
                    reading={readingActive}
                    loading={audio.loading}
                    onToggle={toggleReading}
                    shown={checkInView}
                  />
                )}
                <PassageButton
                  size="lg"
                  keyHint="↵"
                  trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                  className="min-w-56"
                  onClick={handleCheck}
                >
                  {section.questions.length > 0 ? t.passages.checkYourself : t.passages.nextPart}
                </PassageButton>
              </div>
            )}
          </motion.div>
        )}
      </main>

      {checking && activeQuestion && (
        <PassageQuestionDock
          key={activeQuestion.id}
          question={activeQuestion}
          questionNumber={questionIndex + 1}
          questionTotal={section.questions.length}
          answer={answers[activeQuestion.id]}
          showTranslation={showTranslation}
          nextLabel={dockNextLabel}
          onAnswer={(picked) => handleAnswer(activeQuestion, picked)}
          onNext={handleDockNext}
        />
      )}

      {/* A quest or badge the part just earned. On the end screen the same lines are in the result card. */}
      {notice && !complete && !examOpen && (
        <motion.div
          role="status"
          initial={reducedMotion ? false : { opacity: 0, y: -14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={calmSpring({ type: "spring", stiffness: 380, damping: 26 })}
          className="pointer-events-none fixed inset-x-0 top-24 z-40 flex justify-center px-4"
        >
          <p className="border-border bg-card flex max-w-xl items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-sm font-medium shadow-lg">
            <Trophy className="text-primary size-4 shrink-0" aria-hidden="true" />
            <bdi>{notice}</bdi>
          </p>
        </motion.div>
      )}

      {waveShown && (
        <PassageListenWave
          reading={readingActive}
          loading={audio.loading}
          onToggle={toggleReading}
          hidden={phase === "read" && checkInView}
        />
      )}

      {/* "Shift — to replay the audio", on a laptop or a tablet (a phone has no Shift key). */}
      {shiftReplayEnabled && <ShiftReplayHint showOnTablet />}

      {showTips && !introOpen && <PassageTips onStart={dismissTips} />}

      {/* The first time a learner finishes a passage: a one-time "what do you think of Passages?" card.
          A series episode that does not go on to its lines asks about the series instead: the series
          card is otherwise only asked after those lines, which not every learner reaches. */}
      {episodeOf(passage.id, locale) && !todayNext?.scene ? (
        <SeriesRatingPrompt
          passageId={passage.id}
          show={complete && !endHeld && !guessOpen && !revealing}
          delayMs={1800}
        />
      ) : (
        <PassageRatingPrompt
          show={complete && !endHeld && !guessOpen && !revealing}
          passageId={passage.id}
        />
      )}

      {/* An envelope opening on the last part is seen first; the next question follows it. */}
      {guessOpen && !endHeld && !revealing && asks && userId && (
        <SeriesGuessStage
          userId={userId}
          {...asks}
          fresh={guessFirst && asks.askAgain}
          closeLabel={guessStrings(locale).continue}
          onClose={closeGuess}
          todayFirst={waitTodayFirst}
          freeGoOn={freeGoOn}
          onOpenNext={() => window.location.assign(`/learn/passages/${asks.guess.next}`)}
        />
      )}

      {revealing && series?.answers && (
        <SeriesReveal
          guess={series.answers.guess}
          place={series.answers.place}
          written={revealing.word}
          sealedAt={revealing.sealedAt}
          asIfTomorrow={series.answers.asIfTomorrow}
          line={revealLine?.en ?? ""}
          lineSupport={translationAvailable ? (revealLine?.ar ?? null) : null}
          onClose={closeReveal}
        />
      )}
    </div>
  );
}

function ProgressSegments({
  total,
  current,
  currentAnswered,
  accent = null,
}: {
  total: number;
  current: number;
  currentAnswered: boolean;
  /** A colour that replaces the primary one on the filled bars (the fan finish page's lime). */
  accent?: string | null;
}) {
  return (
    <div className="mx-auto flex max-w-6xl gap-1.5 px-4 pb-2.5 sm:px-6" aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1 flex-1 rounded-full transition-colors duration-500",
            index < current || (index === current && currentAnswered)
              ? accent
                ? null
                : "bg-primary"
              : index === current
                ? "bg-primary/35"
                : "bg-border",
          )}
          style={accent && index < current ? { background: accent } : undefined}
        />
      ))}
    </div>
  );
}
