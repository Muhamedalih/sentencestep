"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Eye, Gauge, RotateCcw, X } from "lucide-react";

import { CurrentWordLabel } from "@/components/learning/current-word-label";
import { DictationHelp } from "@/components/learning/dictation-help";
import {
  PronunciationButton,
  type PronunciationButtonHandle,
  type PronunciationStatus,
} from "@/components/learning/pronunciation-button";
import { SeriesRatingPrompt } from "@/components/passages/series-rating-prompt";
import { SharedInputHost, SharedInputProvider } from "@/components/learning/shared-input";
import { ShiftReplayHint } from "@/components/learning/shift-replay-hint";
import { TapToStartOverlay } from "@/components/learning/typing-sentence";
import { TypingStats } from "@/components/learning/typing-stats";
import { TypingText } from "@/components/learning/typing-text";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLessonFontSettings } from "@/components/providers/lesson-font-settings-provider";
import { useLocale } from "@/components/providers/locale-provider";
import {
  PRONUNCIATION_SPEED_STEPS,
  usePronunciationSettings,
} from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useAudioClip } from "@/hooks/use-audio-clip";
import { useIsMobileViewport } from "@/hooks/use-is-mobile-viewport";
import { useTypingEngine } from "@/hooks/use-typing-engine";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { resolveSectionFontFamily } from "@/lib/admin/lesson-font-settings";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import {
  advanceDictationGift,
  dictationMissStarsLost,
  dictationStarCapacity,
  dictationStars,
} from "@/lib/features/dictation";
import { foldsDiacritics, languageOfContentId } from "@/lib/learn-language";
import { isTrackableWord, normalizeMistakeWord } from "@/lib/mistakes/normalize";
import { episodeOf, episodeStripFor, seriesLabels, type EpisodeInfo } from "@/lib/passages/series";
import { DEFAULT_SCENE_ACCENT, SERIES_ACCENT } from "@/lib/passages/series-art";
import { episodeTone } from "@/lib/passages/series-tone";
import { todayLocalISODate } from "@/lib/progress/streak";
import {
  bareWord,
  givenRanges,
  nameWordIndexes,
  passageNames,
  stageRows,
  targetWordIndexes,
  typedWords,
} from "@/lib/today/scene";
import type { Scene, SceneStep, StageRow } from "@/lib/today/scene";
import { makeSceneWordClipAction, recordSceneLinesAction } from "@/lib/today/scene-actions";
import { sceneStrings } from "@/lib/today/scene-strings";
import type { SceneStrings } from "@/lib/today/scene-strings";
import { locateWordAtCharIndex } from "@/lib/typing";
import { SceneLook, SceneLookBody, SceneLookButtons } from "./scene-look";
import lookStyles from "./scene-look.module.css";
import {
  KeyboardTools,
  ScriptBar,
  ScriptCard,
  ScriptHeader,
  ScriptRow,
  WordTip,
} from "./scene-script";
import { cn } from "@/lib/utils";
import { termOf } from "@/lib/word-ladder/options";

/** The same light buzz a lesson's keys give. */
function vibrateLightly(): void {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(10);
}

/** The same rules as Stories' help: it comes after this many wrong letters at one blank. */
const HELP_AFTER_MISSES = 2;
/** How long a shown word stays up (the same as Dictation's). */
const PEEK_MS = 1500;

/** The slide from one line to the next: the typing cursor waits for it to end. */
const SLIDE_MS = 750;

/** The size of every line but the current one, whose own is set in CSS (px, wide screen / phone). */
const SIZES = {
  wide: { prev: 22, old: 15, next: 22, far: 18, gap: 36, anchor: 76, firstAnchor: 12 },
  phone: { prev: 17, old: 12, next: 17, far: 15, gap: 22, anchor: 64, firstAnchor: 8 },
} as const;

type LineRole = "cur" | "prev" | "old" | "next" | "far";

const ROLE_CLASS: Record<LineRole, string> = {
  cur: "opacity-100",
  prev: "opacity-[.34] saturate-[.4]",
  old: "opacity-[.13]",
  next: "opacity-[.38] blur-[.4px]",
  far: "opacity-0",
};

const roleOf = (distance: number): LineRole =>
  distance === 0
    ? "cur"
    : distance === -1
      ? "prev"
      : distance < -1
        ? "old"
        : distance === 1
          ? "next"
          : "far";

/** A name is written for the learner; the day's word stands out. */
const NAME_TEXT = "text-[#5a66a8] dark:text-[#7d87b8]";
const TARGET_TEXT = "text-[#3d46c9] dark:text-[#a9adff]";
/** On the line being typed the colours go through the letters' own variables (see TypingText). */
const NAME_WORD =
  "[--lesson-letter-correct:#5a66a8] [--lesson-letter-pending:#5a66a8] dark:[--lesson-letter-correct:#7d87b8] dark:[--lesson-letter-pending:#7d87b8]";
const TARGET_WORD =
  "[--lesson-letter-correct:#3d46c9] [--lesson-letter-pending:#9aa0e8] dark:[--lesson-letter-correct:#a9adff] dark:[--lesson-letter-pending:#555a9c]";

/**
 * The second step of the day's scene (permission dailyScene): a stage. The line to be typed stands in
 * the middle, large; the line before it shrinks and fades above it, the one before that almost
 * vanishes, and the next one waits faintly below. The line itself is typed exactly as a Stories
 * sentence is (the same text, engine, underlines, sounds, translation and numbers); only the names are
 * written already and the day's words have their own colour. A wrong letter says that one word. The
 * scene's words stand beside it with their meanings, the current one level with its sentence. After
 * the last line the day's second task is recorded and the way on is the words.
 */
export function SceneLines({
  scene,
  title,
  passageId,
  wordClips,
  wordMeanings = {},
}: {
  scene: Scene;
  title: string;
  passageId: string;
  /** word (normalized), or "<line id>:<word>" in a series -> its recorded clip. */
  wordClips: Record<string, string>;
  /** The screenplay (permission sceneScript): line id -> word -> its meaning in the learner's language. */
  wordMeanings?: Record<string, Record<string, string>>;
}) {
  const { locale, t } = useLocale();
  const strings = sceneStrings(locale);
  const reducedMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState<number | null>(null);
  /** The sentence is written out, to be typed over. The first line starts hidden. */
  const [shown, setShown] = useState(false);
  /**
   * Permission sceneTypedPart: the learner's own choice with the «show the sentence» button, kept for
   * every line after it until they press it again. Giving up a line shows that line alone.
   */
  const keepShownRef = useRef(false);
  const [audio, setAudio] = useState<PronunciationStatus>({
    supported: true,
    loading: false,
    playing: false,
  });
  const totalsRef = useRef({ clean: 0, mistakes: 0 });
  const lineMistakesRef = useRef(0);
  const recordedRef = useRef(false);
  /** Stories' gift: lines in a row without using a star earn extra ones. */
  const giftRef = useRef({ gifts: 0, run: 0 });
  const [capacity, setCapacity] = useState(() => dictationStarCapacity(0));
  const inputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<PronunciationButtonHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobileViewport();
  const [tapped, setTapped] = useState(false);
  // The server draws no tap gate: it appears only after the first client render.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const hasStarted = mounted && (!isMobile || tapped);
  const { speedIndex, setSpeed } = usePronunciationSettings();
  // The screenplay look (permission sceneScript), in the series' own calm colour.
  const { rollouts } = useFeatures();
  const script = rollouts.sceneScript;
  // Permission sceneKeyboard: with the phone keyboard open, the buttons go to the top strip, the line
  // follows the cursor in a two-line window and the stars stand right above the keyboard.
  const fitKeyboard = script && rollouts.sceneKeyboard;
  /** Permission sceneContext: no box, and the start of a half-typed sentence stays in view. */
  const showContext = script && rollouts.sceneContext;
  /** sceneKeyboard: the stars' place right above the keyboard (the foot of the visible screen). */
  const [helpSlot, setHelpSlot] = useState<HTMLDivElement | null>(null);
  const series = useMemo(
    () => (script ? episodeStripFor(passageId, title, []) : null),
    [script, passageId, title],
  );
  /** Permission seriesLook: a series episode's own writing screen (SceneLook), in its clear tone. */
  const look = rollouts.seriesLook ? series : null;
  const accent = look
    ? episodeTone(passageId)
    : (series && SERIES_ACCENT[series.seriesId]) || DEFAULT_SCENE_ACCENT;
  const [accuracy, setAccuracy] = useState<number | null>(null);

  const total = scene.steps.length;
  const step = scene.steps[index];
  const allDone = index >= total;

  const names = useMemo(() => passageNames(scene.lines), [scene]);

  const soundSettings = useTypingSoundSettings();
  const { play, playSentenceComplete } = useTypingSound({
    pack: soundSettings.soundPack,
    enabled: soundSettings.enabled,
    volume: soundSettings.volume,
    sentenceCompleteSound: soundSettings.sentenceCompleteSound,
  });

  // One word, from a recording: the line's narration stops for it.
  const wordClip = useAudioClip(undefined, { shared: true });
  const madeRef = useRef<Record<string, string>>({});
  const askedRef = useRef(0);
  const lastWordRef = useRef<string | null>(null);
  const sayWord = useCallback(
    async (word: string) => {
      if (!isTrackableWord(word)) return;
      const key = normalizeMistakeWord(word);
      // A word already being said is left to finish.
      if (lastWordRef.current === key && wordClip.status === "playing") return;
      lastWordRef.current = key;
      const request = ++askedRef.current;
      audioRef.current?.stop();
      let url =
        wordClips[`${step?.line.id}:${key}`] ?? wordClips[key] ?? madeRef.current[key] ?? null;
      if (!url) {
        url = await makeSceneWordClipAction(key).catch(() => null);
        if (url) madeRef.current[key] = url;
      }
      if (url && request === askedRef.current) wordClip.play(url);
    },
    [wordClips, wordClip, step],
  );

  // The cursor is measured on screen, so it appears once the line has arrived.
  useEffect(() => {
    const timer = window.setTimeout(() => setSettledIndex(index), reducedMotion ? 0 : SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, reducedMotion]);

  // The last line is in: the day's second task is done.
  useEffect(() => {
    if (!allDone || recordedRef.current) return;
    recordedRef.current = true;
    void recordSceneLinesAction({
      todayISO: todayLocalISODate(),
      lines: total,
      clean: totalsRef.current.clean,
      mistakes: Math.min(2000, totalsRef.current.mistakes),
    }).catch(() => {});
  }, [allDone, total]);

  /** Puts the lines where they belong (the CSS slides them there) and the current word beside its sentence. */
  const arrange = useCallback(() => {
    const stage = stageRef.current;
    // The screenplay places its lines in the page's own flow.
    if (!stage || script) return;
    const sizes = window.matchMedia("(min-width: 768px)").matches ? SIZES.wide : SIZES.phone;
    const base = parseFloat(getComputedStyle(stage).fontSize) || 29;
    const items = [...stage.querySelectorAll<HTMLElement>("[data-stage-line]")].map((node) => {
      const distance = Number(node.dataset.distance);
      const role = roleOf(distance);
      const scale = role === "cur" ? 1 : sizes[role] / base;
      node.style.width = `${100 / scale}%`;
      return { node, distance, scale };
    });
    const heights = items.map((item) => item.node.offsetHeight * item.scale);
    const current = items.findIndex((item) => item.distance === 0);
    if (current < 0) return;
    const currentHeight = heights[current]!;
    // High on the screen, and higher still with no line above; always in view above a phone keyboard.
    const wanted = items.some((item) => item.distance < 0) ? sizes.anchor : sizes.firstAnchor;
    const anchor = Math.max(8, Math.min(wanted, stage.clientHeight - currentHeight - 16));
    const tops: number[] = [];
    tops[current] = anchor;
    for (let i = current - 1, y: number = anchor; i >= 0; i--) {
      y -= heights[i]! + sizes.gap / (i === current - 1 ? 1 : 2.5);
      tops[i] = y;
    }
    for (let i = current + 1, y = anchor + currentHeight + sizes.gap; i < items.length; i++) {
      tops[i] = y;
      y += heights[i]! + sizes.gap / 2;
    }
    items.forEach(({ node, scale }, i) => {
      const placed = node.dataset.placed === "1";
      // A line seen for the first time appears where it belongs instead of flying there.
      if (!placed) node.style.transition = "none";
      node.style.transform = `translateY(${tops[i]}px) scale(${scale})`;
      if (!placed) {
        void node.offsetHeight;
        node.style.transition = "";
        node.dataset.placed = "1";
      }
    });

    // The word's card is always centred on the middle of the sentence being typed.
    const rail = railRef.current;
    const sentence = items[current]!.node.querySelector<HTMLElement>("[data-scene-sentence]");
    const cards = rail?.querySelectorAll<HTMLElement>("[data-current-card]");
    if (!rail || !sentence || !cards || cards.length === 0) return;
    const first = cards[0]!;
    const last = cards[cards.length - 1]!;
    const sentenceMiddle = anchor + sentence.offsetTop + sentence.offsetHeight / 2;
    const cardsMiddle = (first.offsetTop + last.offsetTop + last.offsetHeight) / 2;
    rail.style.transform = `translateY(${sentenceMiddle - cardsMiddle}px)`;
  }, [script]);

  useLayoutEffect(() => {
    arrange();
  });
  // The line's own height changes while it is typed (a wrap, the word's label), without a render here.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(arrange);
    observer.observe(stage);
    const current = stage.querySelector("[data-stage-line][data-distance='0']");
    if (current) observer.observe(current);
    document.fonts?.ready?.then(arrange).catch(() => {});
    return () => observer.disconnect();
  }, [arrange, allDone, index]);

  function finishLine(usedStar: boolean) {
    giftRef.current = advanceDictationGift(giftRef.current, usedStar);
    setCapacity(dictationStarCapacity(giftRef.current.gifts));
    playSentenceComplete(resolveSectionSentenceCompleteSound(soundSettings, "stories"));
    if (lineMistakesRef.current === 0) totalsRef.current.clean += 1;
    lineMistakesRef.current = 0;
    setShown(keepShownRef.current);
    setAccuracy(null);
    setIndex((current) => current + 1);
  }

  function toggleSentence() {
    if (rollouts.sceneTypedPart) keepShownRef.current = !shown;
    setShown(!shown);
    inputRef.current?.focus();
  }

  function replay() {
    audioRef.current?.replay();
    inputRef.current?.focus();
  }

  function cycleSpeed() {
    setSpeed((speedIndex + 1) % PRONUNCIATION_SPEED_STEPS.length);
    inputRef.current?.focus();
  }

  const rows = allDone ? [] : stageRows(scene, index);

  /** The line being typed: the same on the stage and in the screenplay. */
  const renderCurrent = () =>
    step ? (
      <CurrentLine
        // Permission sceneTypedPart: every line starts with its own stars. The screenplay kept one
        // line's lost stars (all of them, once a sentence was shown) for the rest of the lesson.
        key={rollouts.sceneTypedPart ? step.line.id : undefined}
        step={step}
        names={names}
        inputRef={inputRef}
        hasStarted={hasStarted}
        // The screenplay's lines do not slide, so there is nothing to wait for: a new line stands complete at once.
        settled={(script && rollouts.sceneTypedPart) || settledIndex === index}
        steady={rollouts.sceneTypedPart}
        shown={shown}
        capacity={capacity}
        isMobile={isMobile}
        onGiveUp={() => {
          setShown(true);
          inputRef.current?.focus();
        }}
        reducedMotion={reducedMotion}
        onCorrect={() => {
          play("letter");
          vibrateLightly();
        }}
        onWrong={(word) => {
          totalsRef.current.mistakes += 1;
          lineMistakesRef.current += 1;
          play("error");
          vibrateLightly();
          if (word) void sayWord(word);
        }}
        onWordClick={(word) => {
          lastWordRef.current = null;
          void sayWord(word);
        }}
        onComplete={finishLine}
        script={script}
        fitKeyboard={fitKeyboard}
        showContext={showContext}
        helpSlot={helpSlot}
        meanings={wordMeanings[step.line.id]}
        onAccuracy={setAccuracy}
        look={look !== null}
      />
    ) : null;
  const words = scene.steps.flatMap((entry, position) =>
    entry.words.map((word) => ({
      word,
      current: !allDone && position === index,
      done: position < index,
    })),
  );

  const buttons = {
    listenLabel: strings.listen,
    showLabel: strings.showSentence,
    speedLabel: t.lessonSettings.speedTitle,
    speed: `${PRONUNCIATION_SPEED_STEPS[speedIndex]?.multiplier}×`,
    shown,
    playing: audio.playing,
    onListen: replay,
    onShow: toggleSentence,
    onSpeed: cycleSpeed,
  };
  const accuracyText = accuracy === null ? null : `${t.lesson.accuracyLabel} ${accuracy}%`;
  const doneScreen = (
    <SceneDone
      strings={strings}
      reducedMotion={reducedMotion}
      episode={episodeOf(passageId, locale)}
      nextLabel={
        // The season's last episode says «the end», not «next episode».
        episodeOf(passageId, locale)?.number === episodeOf(passageId, locale)?.total
          ? seriesLabels(locale).end
          : seriesLabels(locale).next
      }
      look={look !== null}
    />
  );

  return (
    <SharedInputProvider>
      <div
        className="h-app relative flex w-full flex-col overflow-hidden"
        dir="ltr"
        style={
          script
            ? ({ "--scene-accent": accent, "--lesson-underline": accent } as CSSProperties)
            : undefined
        }
      >
        <SharedInputHost plainBox={fitKeyboard} />
        {/* The screenplay's «Listen» button shows the Shift key itself. */}
        {!allDone && !script && <ShiftReplayHint />}
        {/* A series episode's lines are written: the series is rated here, before its words. */}
        {allDone && episodeOf(passageId, locale) && <SeriesRatingPrompt passageId={passageId} />}
        {mounted && !hasStarted && !allDone && (
          <TapToStartOverlay
            heading={t.lesson.tapToStartHeading}
            body={t.lesson.tapToStartBody}
            onStart={() => {
              inputRef.current?.focus();
              setTapped(true);
            }}
          />
        )}
        {step && (
          <PronunciationButton
            ref={audioRef}
            text={step.line.en}
            audioUrl={step.line.audioUrl}
            startAt={step.startAt}
            autoPlay={hasStarted}
            resetKey={step.line.id}
            inputRef={inputRef}
            contentType="sentence"
            contentId={step.line.id}
            noBrowserVoice
            headless
            onStatusChange={setAudio}
          />
        )}

        {look ? (
          <SceneLook
            series={look}
            title={title}
            exitLabel={strings.exit}
            wordsLabel={strings.sideTitle}
            words={words.map((entry) => ({
              id: entry.word.id,
              word: entry.word.word,
              done: entry.done,
              current: entry.current,
            }))}
            shown={shown}
            done={index}
            total={total}
            place={allDone ? null : strings.place(index + 1, total)}
            accuracy={accuracyText}
            tools={fitKeyboard && !allDone ? <SceneLookButtons small {...buttons} /> : undefined}
          >
            {allDone ? (
              doneScreen
            ) : (
              <SceneLookBody
                above={rows.filter((row) => row.distance < 0).slice(-2)}
                renderText={(row) => <StageText row={row} names={names} plain />}
                speaker={step?.line.speaker ?? undefined}
                onTap={() => inputRef.current?.focus()}
                actions={<SceneLookButtons {...buttons} />}
              >
                {renderCurrent()}
              </SceneLookBody>
            )}
          </SceneLook>
        ) : (
          <>
            {script ? (
              <ScriptHeader
                series={series}
                title={title}
                position={strings.position(Math.min(index + 1, total), total)}
                exitLabel={strings.exit}
                tools={fitKeyboard && !allDone ? <KeyboardTools {...buttons} /> : undefined}
              />
            ) : (
              <header className="flex shrink-0 items-center gap-2.5 px-3.5 pt-3 md:gap-3.5 md:px-7 md:pt-4">
                <Link
                  href="/learn"
                  aria-label={strings.exit}
                  className="text-muted-foreground hover:text-foreground focus-visible:ring-ring grid size-8 shrink-0 place-items-center rounded-lg outline-none focus-visible:ring-2"
                >
                  <X className="size-[22px]" aria-hidden="true" />
                </Link>
                <span className="flex min-w-0 flex-col leading-[1.4]">
                  <small
                    className="text-muted-foreground truncate text-left text-[11px] md:text-[13px]"
                    dir="auto"
                  >
                    {strings.position(Math.min(index + 1, total), total)}
                  </small>
                  <b className="truncate text-[15px] md:text-[17px]">{title}</b>
                </span>
                {!allDone && (
                  <div className="bg-foreground/6 ml-auto flex shrink-0 items-center gap-0.5 rounded-2xl p-1">
                    <ToolButton
                      label={strings.showSentence}
                      icon={<Eye className="size-4" aria-hidden="true" />}
                      pressed={shown}
                      onClick={toggleSentence}
                    />
                    <ToolButton
                      label={t.lessonSettings.speedTitle}
                      icon={<Gauge className="size-4" aria-hidden="true" />}
                      onClick={cycleSpeed}
                    >
                      <span className="min-w-[2.2rem] text-left tabular-nums">
                        {PRONUNCIATION_SPEED_STEPS[speedIndex]?.multiplier}×
                      </span>
                    </ToolButton>
                    <ToolButton
                      label={strings.replay}
                      icon={<RotateCcw className="size-4" aria-hidden="true" />}
                      active={audio.playing}
                      onClick={replay}
                    />
                  </div>
                )}
              </header>
            )}

            <div className="mx-3.5 mt-2.5 flex shrink-0 gap-1.5 md:mx-7 md:mt-3" aria-hidden="true">
              {scene.steps.map((entry, position) => (
                <i
                  key={entry.line.id}
                  className={cn(
                    "h-1 flex-1 rounded-[3px] transition-colors duration-400",
                    script
                      ? position < index
                        ? "bg-[var(--scene-accent)]"
                        : position === index
                          ? "bg-[var(--scene-accent)] opacity-45"
                          : "bg-foreground/12"
                      : position < index
                        ? "bg-brand"
                        : position === index
                          ? "bg-brand/45"
                          : "bg-foreground/12",
                  )}
                />
              ))}
            </div>

            {/* On a phone the words of this line stand under the progress line. */}
            {!allDone && !script && (
              <ul className="mx-3.5 mt-2 flex shrink-0 flex-col gap-1.5 md:hidden">
                {words
                  .filter((entry) => entry.current)
                  .map((entry) => (
                    <li
                      key={entry.word.id}
                      className="border-brand/70 bg-brand/14 flex items-center justify-between gap-3 rounded-[14px] border px-3.5 py-2"
                    >
                      <span className="text-[19px] font-semibold tracking-[.02em]" lang="en">
                        {shown ? entry.word.word : blanks(entry.word.word)}
                      </span>
                      <span className="text-foreground text-[17px] dark:text-[#e6e7ff]" dir="auto">
                        {termOf(entry.word.hintAr)}
                      </span>
                    </li>
                  ))}
              </ul>
            )}

            <div className="mx-auto mt-[18px] flex min-h-0 w-full max-w-[1280px] flex-1 gap-6 px-[18px] pb-2 md:mt-[26px] md:pr-7 md:pl-8 lg:gap-[46px] lg:pl-14 [html[data-keyboard]_&]:mt-1.5">
              {allDone ? (
                <div className="flex min-h-0 flex-1 overflow-y-auto">{doneScreen}</div>
              ) : script && step ? (
                <SceneScriptBody
                  onTap={() => inputRef.current?.focus()}
                  tight={fitKeyboard}
                  bare={showContext}
                  rows={rows}
                  names={names}
                  speaker={step.line.speaker ?? undefined}
                  bar={
                    <ScriptBar
                      {...buttons}
                      words={words.map((entry) => ({
                        id: entry.word.id,
                        done: entry.done,
                        current: entry.current,
                      }))}
                      wordsLabel={strings.wordsCount(
                        words.filter((entry) => entry.done).length,
                        words.length,
                      )}
                      accuracy={accuracyText}
                      hideWithKeyboard={fitKeyboard}
                    />
                  }
                >
                  {renderCurrent()}
                </SceneScriptBody>
              ) : (
                <div
                  ref={stageRef}
                  onClick={() => inputRef.current?.focus()}
                  className="relative max-w-[900px] min-w-0 flex-1 overflow-hidden text-[length:clamp(29px,3.75vw,48px)]"
                >
                  {rows.map((row) => {
                    const role = roleOf(row.distance);
                    return (
                      <div
                        key={row.line.id}
                        data-stage-line=""
                        data-distance={row.distance}
                        className={cn(
                          "font-quote absolute top-0 left-0 w-full origin-top-left leading-[1.5] font-medium [transition:transform_.7s_cubic-bezier(.22,.8,.2,1),opacity_.6s,filter_.6s] motion-reduce:[transition:none]",
                          ROLE_CLASS[role],
                          role !== "cur" && "overflow-hidden text-ellipsis whitespace-nowrap",
                        )}
                        lang="en"
                      >
                        {row.role !== "locked" && row.line.speaker && (
                          <span className="mb-1 block font-sans text-[15px] font-semibold tracking-[.02em] text-[#6b6f80] dark:text-[#8f93a5]">
                            {row.line.speaker}
                          </span>
                        )}
                        {row.role === "current" && row.step ? (
                          renderCurrent()
                        ) : (
                          <StageText row={row} names={names} />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              {!allDone && !script && (
                <SceneWordRail words={words} shown={shown} strings={strings} railRef={railRef} />
              )}
            </div>
          </>
        )}
        {fitKeyboard && !allDone && (
          <div
            ref={setHelpSlot}
            className="hidden shrink-0 px-3 pb-2 empty:pb-0 [html[data-keyboard]_&]:max-md:block"
          />
        )}
      </div>
    </SharedInputProvider>
  );
}

/**
 * The line being typed, drawn as TypingSentence draws a Stories sentence: the word's meaning above
 * (for the day's words, the ones with a written meaning), the sentence with its moving underlines,
 * the translation and the live numbers below. Its letters are hidden until typed, unless the
 * learner asks to see the sentence; names and punctuation are always written.
 */
function CurrentLine({
  step,
  names,
  inputRef,
  hasStarted,
  settled,
  steady,
  shown,
  capacity,
  isMobile,
  onGiveUp,
  reducedMotion,
  onCorrect,
  onWrong,
  onWordClick,
  onComplete,
  script = false,
  fitKeyboard = false,
  showContext = false,
  helpSlot = null,
  onAccuracy,
  meanings,
  look = false,
}: {
  step: SceneStep;
  names: ReadonlySet<string>;
  inputRef: RefObject<HTMLInputElement | null>;
  hasStarted: boolean;
  /** The line has finished sliding in. */
  settled: boolean;
  /** Permission sceneTypedPart: the line opens as it will stand (see TypingText's own `steady`). */
  steady: boolean;
  shown: boolean;
  /** The line's stars at its start (three, plus any gift stars). */
  capacity: number;
  isMobile: boolean;
  /** Stories' "give up": the sentence is written out to be typed over. */
  onGiveUp: () => void;
  reducedMotion: boolean;
  onCorrect: () => void;
  onWrong: (word: string | null) => void;
  onWordClick: (word: string) => void;
  /** Told whether the line cost a star. */
  onComplete: (usedStar: boolean) => void;
  /** The screenplay look (permission sceneScript): the word's meaning over the word, smaller type. */
  script?: boolean;
  /**
   * Permission sceneKeyboard: while the phone keyboard is open the line stands in a window two lines
   * tall that follows the cursor, and the stars go to `helpSlot` (right above the keyboard).
   */
  fitKeyboard?: boolean;
  /** Permission sceneContext: the sentence's untyped start stays shown (small) with the keyboard open. */
  showContext?: boolean;
  helpSlot?: HTMLDivElement | null;
  /** The screenplay shows the live accuracy in its bar (whole percent, from the first key). */
  onAccuracy?: (accuracy: number | null) => void;
  /** The screenplay: each word of this line (lowercase, bare) -> its meaning in the learner's language. */
  meanings?: Record<string, string>;
  /** Permission seriesLook: a series episode's own writing screen (see SceneLook). */
  look?: boolean;
}) {
  const { dir, locale, t } = useLocale();
  /** typingHelpV2: on a phone the help bar is one tidy row (stars, Show the word, Give up). */
  const tidyHelp = useFeatures().rollouts.typingHelpV2;
  const font = resolveSectionFontFamily(useLessonFontSettings(), "stories");
  const targets = useMemo(() => targetWordIndexes(step.typed, step.words), [step]);
  const given = useMemo(() => {
    const found = [...nameWordIndexes(step.typed, names)].filter((word) => !targets.has(word));
    // A line made only of names is typed whole: there would be nothing to do.
    return new Set(found.length < typedWords(step.typed).length ? found : []);
  }, [step, names, targets]);
  const ranges = useMemo(() => givenRanges(step.typed, given), [step, given]);

  // Where the cursor stands now, for the wrong-letter callback.
  const positionRef = useRef(0);

  // Stories' help, by the same rules: stars lost to repeated misses and to each word shown.
  const [streak, setStreak] = useState<{ position: number; count: number } | null>(null);
  const [missStarsLost, setMissStarsLost] = useState(0);
  const [helps, setHelps] = useState(0);
  const [spent, setSpent] = useState(false);
  const [peekWord, setPeekWord] = useState<number | null>(null);
  const missesByBlankRef = useRef<Map<number, number>>(new Map());
  const peekTimerRef = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(peekTimerRef.current), []);
  // A line seen whole keeps no stars.
  if (shown && !spent) setSpent(true);
  const liveStars = dictationStars(capacity, missStarsLost + helps, spent);
  const stuck = !shown && (streak?.count ?? 0) >= HELP_AFTER_MISSES;

  function clearPeek() {
    window.clearTimeout(peekTimerRef.current);
    setPeekWord(null);
  }
  const engine = useTypingEngine({
    target: step.typed,
    resetKey: step.line.id,
    inputRef,
    autoFocus: hasStarted,
    givenRanges: ranges,
    filledFromStart: steady,
    foldDiacritics: foldsDiacritics(languageOfContentId(step.line.id)),
    // A hidden sentence is typed as Dictation is: the space after a word writes itself.
    autoSpace: !shown,
    onComplete: () => onComplete(spent || missStarsLost + helps > 0),
    onCorrectChar: () => {
      // The next letter is in: whatever was holding the learner up is over.
      setStreak(null);
      clearPeek();
      onCorrect();
    },
    onErrorChar: () => {
      const position = positionRef.current;
      missesByBlankRef.current.set(position, (missesByBlankRef.current.get(position) ?? 0) + 1);
      setMissStarsLost(dictationMissStarsLost(missesByBlankRef.current.values()));
      setStreak((current) =>
        current?.position === position
          ? { position, count: current.count + 1 }
          : { position, count: 1 },
      );
      onWrong(locateWordAtCharIndex(step.typed, position)?.word ?? null);
    },
  });
  positionRef.current = engine.typed.length;

  const accuracyNow = engine.typed.length > 0 ? Math.round(engine.accuracy) : null;
  useEffect(() => {
    onAccuracy?.(accuracyNow);
  }, [onAccuracy, accuracyNow]);
  const sentenceRef = useRef<HTMLDivElement>(null);

  // sceneKeyboard: the window keeps the line being typed as its last visible line, with the one
  // before it above (and the word's meaning over the word). Measured on the cursor itself, so any
  // length of line, size of type or width of phone follows it.
  const windowRef = useRef<HTMLDivElement>(null);
  const [windowMoved, setWindowMoved] = useState(false);
  /** How far the line is moved up inside the window (a transform, so no browser scrolling fights it). */
  const shiftRef = useRef(0);
  useLayoutEffect(() => {
    const box = windowRef.current;
    if (!fitKeyboard || !box) return;
    const root = document.documentElement;
    const sentence = box.querySelector<HTMLElement>("[data-scene-sentence]");
    const move = (shift: number, animate: boolean) => {
      if (!sentence) return;
      sentence.style.transition =
        animate && !reducedMotion ? "transform .28s cubic-bezier(.22,.8,.2,1)" : "none";
      sentence.style.transform = shift ? `translateY(${-shift}px)` : "";
      shiftRef.current = shift;
    };
    const follow = () => {
      // The window never scrolls itself (a focused field can make a browser try).
      box.scrollTop = 0;
      if (!root.hasAttribute("data-keyboard")) {
        box.style.height = "";
        move(0, false);
        setWindowMoved(false);
        return;
      }
      // Two lines tall, measured on the words themselves (their spacing includes the room left for
      // the meaning over the word), plus the room above the first line for its meaning.
      const words = [...(box.querySelector(".lesson-sentence")?.children ?? [])];
      const tops = [...new Set(words.map((word) => Math.round(word.getBoundingClientRect().top)))];
      tops.sort((a, b) => a - b);
      const pitch =
        tops.length > 1
          ? tops[1]! - tops[0]!
          : (words[0]?.getBoundingClientRect().height ?? 40) + 14;
      const room = sentence ? parseFloat(getComputedStyle(sentence).paddingTop) || 0 : 0;
      box.style.height = `${Math.ceil(room + 2 * pitch + 4)}px`;
      const cursor =
        box.querySelector<HTMLElement>('[data-current="true"]') ??
        box.querySelector<HTMLElement>("[data-scene-sentence]");
      if (!cursor) return;
      // Where the cursor's line ends inside the line's own box (the line stands at the window's top):
      // both are moved together, so this reads the same during and after a move.
      const bottom =
        cursor.getBoundingClientRect().bottom - (sentence ?? box).getBoundingClientRect().top;
      const next = Math.max(0, Math.ceil(bottom + 12 - box.clientHeight));
      if (Math.abs(next - shiftRef.current) > 1) move(next, true);
      setWindowMoved(next > 0);
    };
    follow();
    const resized = new ResizeObserver(follow);
    resized.observe(box);
    const opened = new MutationObserver(follow);
    opened.observe(root, { attributes: true, attributeFilter: ["data-keyboard"] });
    return () => {
      resized.disconnect();
      opened.disconnect();
    };
  }, [fitKeyboard, engine.typed.length, shown, settled, step.line.id, reducedMotion]);

  // A new array when the line arrives or is shown, so the underline is measured again where it now stands.
  const letterStates = useMemo(
    () => (settled || shown ? [...engine.letterStates] : engine.letterStates),
    [engine.letterStates, settled, shown],
  );

  const currentIndex =
    typedWords(step.typed).findLast((word) => word.start <= engine.typed.length)?.index ?? 0;
  const labelled = targets.has(currentIndex)
    ? step.words.find(
        (word) =>
          normalizeMistakeWord(word.word) ===
          bareWord(typedWords(step.typed)[currentIndex]!.text).toLowerCase(),
      )
    : undefined;

  // The screenplay's tip. With the line's word meanings: the meaning of the word being typed, over it
  // (none over a name). Without them: the day's word the cursor has reached, kept over it to the line's end.
  const hasMeanings = meanings !== undefined && Object.keys(meanings).length > 0;
  const tipIndex = hasMeanings
    ? given.has(currentIndex)
      ? undefined
      : currentIndex
    : [...targets].filter((word) => word <= currentIndex).sort((a, b) => b - a)[0];
  const tipBare =
    tipIndex === undefined
      ? ""
      : bareWord(typedWords(step.typed)[tipIndex]?.text ?? "").toLowerCase();
  const tipWord =
    tipIndex !== undefined && targets.has(tipIndex)
      ? step.words.find((word) => normalizeMistakeWord(word.word) === tipBare)
      : undefined;
  // The day's word keeps its written Arabic hint for an Arabic reader; everyone else reads the line's own meaning.
  const tipText =
    (tipWord && (locale === "ar" || !meanings?.[tipBare]) ? termOf(tipWord.hintAr) : null) ??
    (tipBare ? (meanings?.[tipBare] ?? null) : null);

  function showWord() {
    setHelps((count) => count + 1);
    // The word shown at the last star spends it.
    if (liveStars <= 1) setSpent(true);
    window.clearTimeout(peekTimerRef.current);
    setPeekWord(currentIndex);
    peekTimerRef.current = window.setTimeout(() => setPeekWord(null), PEEK_MS);
    // Said as well as shown.
    onWordClick(typedWords(step.typed)[currentIndex]!.text);
    inputRef.current?.focus();
  }

  const helpBox = (showPrompt: boolean) =>
    stuck && (
      <DictationHelp
        dir={dir}
        prompt={t.dictation.stuckPrompt}
        showPrompt={showPrompt}
        tidy={tidyHelp}
        stars={liveStars}
        maxStars={capacity}
        showStakes
        starsLabel={t.dictation.starsLabel}
        lastStarCosts
        stablePrice
        keepFocus
        noStarsLabel={t.dictation.noStars}
        onShowWord={showWord}
        showWordLabel={t.dictation.help}
        showWordTitle={t.dictation.helpTitle}
        showingWord={peekWord !== null}
        costLabel={t.dictation.costLabel}
        costRecorded={t.dictation.costRecorded}
        onGiveUp={() => {
          clearPeek();
          setStreak(null);
          onGiveUp();
        }}
        giveUpLabel={t.dictation.giveUp}
        giveUpTitle={t.dictation.giveUpTitle}
      />
    );
  const help = stuck && (
    <div
      className={cn(
        "mt-4 flex justify-center font-sans text-base font-normal",
        look && "md:justify-start",
      )}
    >
      {helpBox(true)}
    </div>
  );
  /** sceneKeyboard: the same help as one row right above the keyboard: the stars and the two buttons. */
  const keyboardHelp = (
    <div className="flex justify-center font-sans text-base font-normal">{helpBox(false)}</div>
  );

  return (
    <div>
      {step.before.trim() && (
        <p
          className={cn(
            look ? lookStyles.read : "text-muted-foreground mb-3 leading-[1.7] dark:text-[#6f7382]",
            look
              ? null
              : showContext
                ? "text-[14px] md:text-[16px] [html[data-keyboard]_&]:mb-0 [html[data-keyboard]_&]:line-clamp-2 [html[data-keyboard]_&]:text-[13px] [html[data-keyboard]_&]:leading-[1.5]"
                : cn(
                    "[html[data-keyboard]_&]:hidden",
                    script ? "text-[16px] md:text-[18px]" : "text-[clamp(16px,2vw,24px)]",
                  ),
          )}
        >
          {step.before.trim()}
        </p>
      )}
      {!script && (
        <div className="mb-1 min-h-9 font-sans sm:min-h-[52px] [html[data-keyboard]_&]:hidden">
          <CurrentWordLabel
            word={
              labelled
                ? { en: shown ? labelled.word : "", text: termOf(labelled.hintAr) }
                : undefined
            }
            dir={dir}
          />
        </div>
      )}
      <div
        ref={windowRef}
        className={cn(
          fitKeyboard && "[html[data-keyboard]_&]:overflow-hidden",
          fitKeyboard &&
            windowMoved &&
            "[html[data-keyboard]_&]:[mask-image:linear-gradient(180deg,transparent_0,#000_22px)]",
        )}
      >
        <div
          ref={sentenceRef}
          data-scene-sentence=""
          className={cn(
            !settled && "[--lesson-underline:transparent]",
            look
              ? lookStyles.sentence
              : script && "relative pt-9 md:pt-10 [html[data-keyboard]_&]:pt-8",
          )}
        >
          {script && (
            <WordTip
              boxRef={sentenceRef}
              text={tipText}
              watch={`${engine.typed.length}|${shown}|${settled}`}
              look={look ? lookStyles.tip : undefined}
            />
          )}
          <TypingText
            target={step.typed}
            typed={engine.typed}
            letterStates={letterStates}
            inputRef={engine.inputRef}
            onChange={engine.handleChange}
            onPaste={engine.handlePaste}
            reducedMotion={reducedMotion}
            obscureUntyped={!shown}
            writtenWords={given}
            steady={steady}
            peekWord={peekWord}
            errorChar={engine.errorChar}
            textClassName={
              look
                ? cn("font-serif lesson-sentence", lookStyles.typed)
                : script
                  ? "font-serif lesson-sentence text-[26px] leading-[1.85] md:text-[clamp(30px,1.15rem+1.9vw,42px)] max-md:[html[data-keyboard]_&]:text-[22px]"
                  : cn(
                      "font-serif max-sm:text-[2rem] lesson-sentence max-md:[html[data-keyboard]_&]:text-[24px]",
                      SENTENCE_SIZE[sentenceSize(step.typed)],
                    )
            }
            textStyle={font ? { fontFamily: font } : undefined}
            onWordClick={settled ? onWordClick : undefined}
            wordClassName={(word) =>
              script
                ? // Room between the lines for the meaning over the word being typed.
                  cn(!look && "my-[7px]", word === tipIndex && "scene-target")
                : targets.has(word)
                  ? TARGET_WORD
                  : given.has(word)
                    ? NAME_WORD
                    : undefined
            }
            autoFocus={hasStarted}
          />
        </div>
      </div>
      {/* On a phone the help stands right under the sentence, above the keyboard. With sceneKeyboard
          and the keyboard open it stands in its own place right above the keyboard instead. */}
      {isMobile &&
        stuck &&
        (fitKeyboard ? (
          <>
            <div className="[html[data-keyboard]_&]:hidden">{help}</div>
            {helpSlot && createPortal(keyboardHelp, helpSlot)}
          </>
        ) : (
          help
        ))}
      {step.after.trim() && (
        <p
          className={
            look
              ? cn(lookStyles.read, lookStyles.after)
              : cn(
                  "text-muted-foreground mt-3 leading-[1.7] dark:text-[#6f7382] [html[data-keyboard]_&]:hidden",
                  script ? "text-[16px] md:text-[18px]" : "text-[clamp(16px,2vw,24px)]",
                )
          }
        >
          {step.after.trim()}
        </p>
      )}
      <p
        className={
          look
            ? cn(lookStyles.translation, "select-none")
            : cn(
                "font-sans font-normal text-[var(--lesson-subtitle)] select-none [html[data-keyboard]_&]:text-base",
                fitKeyboard &&
                  (showContext
                    ? "[html[data-keyboard]_&]:mt-1 [html[data-keyboard]_&]:line-clamp-2"
                    : "[html[data-keyboard]_&]:mt-1 [html[data-keyboard]_&]:line-clamp-1"),
                script ? "mt-2.5 text-[17px] md:text-[18px]" : "mt-4 text-xl sm:text-2xl",
              )
        }
        dir={look ? undefined : dir}
      >
        {step.line.ar}
      </p>
      {!script && (
        <div className="compact-hide font-sans text-base font-normal">
          <TypingStats wpm={engine.wpm} accuracy={engine.accuracy} centered />
        </div>
      )}
      {!isMobile && help}
    </div>
  );
}

/**
 * The sentence's size from tablet up: a short line keeps the big 68px, a longer one steps down so
 * it stays within two or three lines and the help under it stays on screen.
 */
const SENTENCE_SIZE = {
  short: "text-[clamp(3rem,1.4rem+4.5vw,7rem)] lg:text-[68px]",
  medium: "text-[clamp(2.5rem,1.2rem+3.4vw,4rem)] lg:text-[54px]",
  long: "text-[clamp(2.25rem,1rem+2.8vw,3.25rem)] lg:text-[44px]",
} as const;

function sentenceSize(typed: string): keyof typeof SENTENCE_SIZE {
  if (typed.length <= 42) return "short";
  if (typed.length <= 64) return "medium";
  return "long";
}

/** A word still to be written: a blank for each letter. */
const blanks = (word: string) => Array.from(word, () => "_").join(" ");

/** One of the corner toolbar's buttons (as in the passage reader); a phone keeps only the icon. */
function ToolButton({
  label,
  icon,
  children,
  pressed,
  active,
  disabled,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  /** Shown instead of the label, on every screen (the speed). */
  children?: ReactNode;
  /** A switch: drawn lifted while it is on. */
  pressed?: boolean;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      className={cn(
        "focus-visible:ring-ring flex h-8 items-center gap-1.5 rounded-xl px-2.5 text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 disabled:opacity-50 md:px-3 pointer-coarse:h-10",
        pressed
          ? "bg-background text-brand shadow-[0_1px_2px_rgba(0,0,0,.28),0_0_0_1px_rgba(124,131,240,.38)] dark:bg-black"
          : "text-muted-foreground hover:bg-foreground/6 hover:text-foreground",
        active && "text-brand",
      )}
    >
      {icon}
      {children ?? (
        <span className="max-md:hidden" dir="auto">
          {label}
        </span>
      )}
    </button>
  );
}

/** Any line but the one being typed: what was written, the passage around it, or only a bar. */
function StageText({
  row,
  names,
  plain = false,
}: {
  row: StageRow;
  names: ReadonlySet<string>;
  /** The screenplay: no colour for names and words, only the text. */
  plain?: boolean;
}) {
  if (row.role === "locked") {
    return (
      <span
        aria-hidden="true"
        className="bg-foreground/10 inline-block h-[.45em] w-[70%] rounded-md align-middle"
      />
    );
  }
  const targets = new Set(row.step?.words.map((word) => normalizeMistakeWord(word.word)));
  const text = row.step ? row.step.typed : row.line.en;
  return (
    <>
      {text.split(/(\s+)/).map((piece, position) => {
        const bare = bareWord(piece);
        const tone = plain
          ? null
          : targets.has(bare.toLowerCase())
            ? TARGET_TEXT
            : names.has(bare)
              ? NAME_TEXT
              : null;
        return tone ? (
          <span key={position} className={tone}>
            {piece}
          </span>
        ) : (
          piece
        );
      })}
      {row.role === "done" && <span className="text-success ml-[.3em] text-[.6em]">✓</span>}
    </>
  );
}

/**
 * The screenplay (permission sceneScript): the last lines in grey above (one on a phone, none while
 * its keyboard is up), the line being typed in its card, the next one below (dots while it is still
 * to be typed), then the buttons. The card, the next line and the buttons stay together near the middle.
 */
function SceneScriptBody({
  rows,
  names,
  speaker,
  bar,
  onTap,
  tight = false,
  bare = false,
  children,
}: {
  rows: StageRow[];
  names: ReadonlySet<string>;
  speaker?: string;
  bar: ReactNode;
  onTap: () => void;
  /** Permission sceneKeyboard: the card is tighter while the phone keyboard is open. */
  tight?: boolean;
  /** Permission sceneContext: the line without its box. */
  bare?: boolean;
  children: ReactNode;
}) {
  const above = rows.filter((row) => row.distance < 0).slice(-2);
  const below = rows.find((row) => row.distance > 0);
  return (
    <div
      onClick={onTap}
      className="mx-auto flex min-h-0 w-full max-w-[960px] min-w-0 flex-1 flex-col"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-3.5 overflow-hidden pb-3.5 [html[data-keyboard]_&]:hidden">
        {above.map((row, position) => (
          <div
            key={row.line.id}
            className={position < above.length - 1 ? "max-md:hidden" : undefined}
          >
            <ScriptRow row={row}>
              <StageText row={row} names={names} plain />
            </ScriptRow>
          </div>
        ))}
      </div>
      <ScriptCard speaker={speaker} tight={tight} bare={bare}>
        {children}
      </ScriptCard>
      <div className="shrink-0 pt-3.5 [html[data-keyboard]_&]:hidden">
        {below && (
          <ScriptRow row={below}>
            <StageText row={below} names={names} plain />
          </ScriptRow>
        )}
      </div>
      {bar}
      {/* The free height is shared above and below, so the card stays near the middle. */}
      <div className="min-h-0 flex-1 [html[data-keyboard]_&]:hidden" />
    </div>
  );
}

/**
 * On a wide screen: the scene's words with their meanings; the current one large, each written one
 * ticked. The whole list is moved so the current card is centred on its sentence (see arrange).
 */
function SceneWordRail({
  words,
  shown,
  strings,
  railRef,
}: {
  words: {
    word: { id: string; word: string; hintAr: string };
    current: boolean;
    done: boolean;
  }[];
  /** The current line is written out, so its word may be too. */
  shown: boolean;
  strings: SceneStrings;
  railRef: RefObject<HTMLDivElement | null>;
}) {
  const { dir } = useLocale();
  return (
    <aside className="relative ml-auto hidden w-[220px] shrink-0 overflow-hidden px-2.5 md:block lg:w-[270px]">
      <div
        ref={railRef}
        className="absolute inset-x-2.5 top-0 flex flex-col gap-2.5 [transition:transform_.7s_cubic-bezier(.22,.8,.2,1)] motion-reduce:[transition:none]"
      >
        <h5 className="text-muted-foreground text-sm font-semibold" dir={dir}>
          {strings.sideTitle}
        </h5>
        <ul className="contents">
          {words.map(({ word, current, done }) => {
            const english = done || (current && shown) ? word.word : blanks(word.word);
            return (
              <li
                key={word.id}
                data-current-card={current ? "" : undefined}
                className={cn(
                  "flex flex-col gap-0.5 rounded-[14px] border",
                  current
                    ? "border-brand/70 bg-brand/14 px-4 py-[18px]"
                    : "bg-card px-3.5 py-[9px] dark:bg-[#0c0c0f]",
                  !current &&
                    (done ? "border-success/35 opacity-[.62]" : "border-foreground/9 opacity-45"),
                )}
              >
                <span
                  className={cn(
                    "overflow-hidden font-semibold tracking-[.02em] whitespace-nowrap",
                    current ? "text-[30px] leading-[1.3]" : "text-[15px]",
                    done && "text-[#1f7a4d] dark:text-[#bfeccf]",
                  )}
                  // The blanks of a long word are drawn smaller so they all fit.
                  style={
                    current && !shown && word.word.length > 8
                      ? { fontSize: 250 / word.word.length }
                      : undefined
                  }
                  lang="en"
                >
                  {done ? "✓ " : ""}
                  {english}
                </span>
                <span
                  className={cn(
                    current
                      ? "text-foreground text-[21px] dark:text-[#e6e7ff]"
                      : "text-[13px] text-[#4a4f8f] dark:text-[#a3a6d6]",
                  )}
                  dir="auto"
                >
                  {termOf(word.hintAr)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

/** After the last line: one calm mark and one button to the words. */
function SceneDone({
  strings,
  reducedMotion,
  episode,
  nextLabel,
  look = false,
}: {
  strings: SceneStrings;
  reducedMotion: boolean;
  /** A series episode ends on the question the next one answers. */
  episode: EpisodeInfo | null;
  nextLabel: string;
  /** Permission seriesLook: the site's own cream button. */
  look?: boolean;
}) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="m-auto flex w-full max-w-[460px] flex-col items-center py-4 text-center"
    >
      <span className="border-success/40 bg-success/15 text-success grid size-[84px] place-items-center rounded-full border">
        <Check className="size-11" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-[28px] leading-snug font-bold md:text-[34px]" dir="auto">
        {strings.doneTitle}
      </h1>
      <p className="text-muted-foreground mt-2 text-[17px] md:text-[19px]" dir="auto">
        {strings.doneBody}
      </p>
      {episode && (
        <div
          className={cn(
            "mt-8 w-full rounded-2xl px-6 py-5",
            look ? "bg-[var(--pv-sf2)]" : "border-primary/25 bg-primary/10 border",
          )}
        >
          <span className="text-muted-foreground block text-[15px]" dir="auto">
            {nextLabel}
          </span>
          <b className="mt-2 block text-[20px] leading-relaxed md:text-[22px]" dir="auto">
            {episode.next}
          </b>
        </div>
      )}
      <Link
        href="/learn/today/go?step=words"
        className={cn(
          "focus-visible:ring-ring inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl text-[18px] font-bold outline-none focus-visible:ring-2",
          look
            ? "bg-[var(--pv-cream)] text-[var(--pv-cream-ink)]"
            : "bg-slate-900 text-white dark:bg-white dark:text-slate-900",
          episode ? "mt-4" : "mt-8",
        )}
      >
        <span dir="auto">{strings.toWords}</span>
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
