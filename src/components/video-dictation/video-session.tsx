"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  EyeOff,
  Gauge,
  ListOrdered,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import { GlowFinish } from "@/components/glow-finish/glow-finish";
import { glowStrings } from "@/components/glow-finish/strings";
import { pickTargetWords } from "@/components/glow-finish/words";
import { CurrentWordLabel } from "@/components/learning/current-word-label";
import { TypingText } from "@/components/learning/typing-text";
import { useLocale } from "@/components/providers/locale-provider";
import { buttonVariants } from "@/components/ui/button";
import { useKeySoundMuted } from "@/hooks/use-key-sound-muted";
import { useSpeech } from "@/hooks/use-speech";
import { useTypingEngine } from "@/hooks/use-typing-engine";
import { trackVideoAction } from "@/lib/analytics/track-actions";
import { isMistakeWorthTracking, normalizeMistakeWord } from "@/lib/mistakes/normalize";
import { solveFitZoom } from "@/lib/today/fit-zoom";
import { getCurrentWordIndex, locateWordAtCharIndex } from "@/lib/typing";
import { cn } from "@/lib/utils";
import { watchUrl } from "@/lib/video-dictation/content";
import { rememberOpenedVideo } from "@/lib/video-dictation/opened";
import {
  initialLead,
  isAppleWebKit,
  platformBias,
  resumePosition,
  isSameVideo,
  isSilentGap,
  LEAD_STORAGE_KEY,
  nextLead,
  nextRate,
  POLL_MS,
  replayPosition,
  segmentTick,
  SETTLE_MS,
  START_LEAD_SECONDS,
  stopTime,
} from "@/lib/video-dictation/segments";
import {
  meaningInSentence,
  buildTrainingWords,
  pickReviewWords,
  recordMissedWord,
  wordsInVideo,
  type MissedWord,
} from "@/lib/video-dictation/finish-summary";
import {
  clampOffset,
  OFFSET_STORAGE_KEY,
  sendsDeviceReport,
} from "@/lib/video-dictation/device-diag";
import { playVideoMistakeSound } from "@/lib/video-dictation/mistake-sound";
import { fill, videoStrings } from "@/lib/video-dictation/strings";
import {
  DONE_STORAGE_PREFIX,
  flowIndexAt,
  MODE_STORAGE_KEY,
  nextIndex,
  nextMode,
  availableModes,
  parseMode,
  parseStoredPart,
  PART_STORAGE_PREFIX,
  partOf,
  recordSeconds,
  splitParts,
  spokenMinutes,
  type PracticeMode,
} from "@/lib/video-dictation/shadow";
import { shadowStrings } from "@/lib/video-dictation/shadow-strings";
import { smoothClock } from "@/lib/video-dictation/word-times";
import {
  keepBestReading,
  listenFinishSummary,
  readFinishSummary,
  type ReadAttempt,
} from "@/lib/video-dictation/mode-finish";
import type { VideoLesson, VideoSentence } from "@/lib/video-dictation/types";

import { useYouTubePlayer, type PlayerControls } from "./use-youtube-player";
import { VideoFinishRecorder } from "./video-finish-recorder";
import { VideoFinishLook } from "./video-finish-look";
import { VideoFinishScreen } from "./video-finish-screen";
import { SilenceWave } from "./silence-wave";
import { VideoRatingPrompt } from "./video-rating-prompt";
import { useDeviceReport } from "./use-device-report";
import { useStopsAutosave } from "./use-stops-autosave";
import { VideoStopsEditor } from "./video-stops-editor";
import { useLineFollow } from "./use-line-follow";
import { usePhoneViewport, type PhoneViewport } from "./use-phone-viewport";
import { VideoFrame } from "./video-frame";
import { LaptopFit, ShadowCard } from "./video-shadow-card";
import {
  FlowPanel,
  HardButton,
  ModeChooser,
  ModeIcon,
  modeLabel,
  PartFinish,
  SpeakCheck,
  TranscriptSheet,
} from "./video-shadow";
import {
  LaptopBar,
  ListenBar,
  ListenList,
  ListenTabs,
  ListenTopBar,
  WriteBar,
} from "./video-listen";
import { PLAYER_STATE } from "./youtube-api";

/** The learner's choice to hide the words, remembered per browser: a convenience, never the source of truth for anything. */
const HIDE_WORDS_KEY = "sentencestep:video-hide-words";

type Phase = "armed" | "listening" | "typing" | "done";

/** What the page tells the learner once the last sentence is typed. */
interface Summary {
  accuracy: number;
  words: string[];
  /** For the new finish screen ("videoFinish"): one entry per sentence, true when a wrong letter was typed in it. */
  sentenceMistakes: boolean[];
  /** For the new finish screen: up to four mistyped words with their meaning (see pickReviewWords). */
  reviewWords: MissedWord[];
  /** Every word mistyped on this visit (the training round asks them first). */
  missedWords: string[];
}

/** A button of the phone bar: round and a little larger, easy to hit with a thumb above the keyboard. */
const BAR_BUTTON =
  "text-foreground grid size-11 shrink-0 place-items-center rounded-full transition-colors disabled:opacity-40";

const ICON_BUTTON =
  "border-border text-foreground grid size-9 shrink-0 place-items-center rounded-xl border transition-colors disabled:opacity-40 pointer-coarse:size-11";

/**
 * Video dictation's practice screen: YouTube's own player on top, and under it the sentence the video
 * has just played, typed the way Stories are typed (the whole sentence shown faded, turning white as it
 * is typed, the word being typed with its meaning above it, a tap on any word for its meaning). The page
 * stops the video at the end of each sentence and carries on by itself once the sentence is typed.
 * The first play is YouTube's own play button, so the view counts for the channel.
 */
export function VideoSession({
  lesson,
  nextLessonId,
  nextLessonTitle = null,
  newFinish = false,
  finishLook = false,
  glowFinish = false,
  canEditStops = false,
  silenceWave = false,
  wordClips = {},
  playerV2 = false,
  shadowing = false,
  microphone = false,
  mistakeSound = false,
  laptopLook = false,
  laptopLitWord = false,
  modeFinish = false,
  shadowLook = false,
  laptopFit = false,
  writeSlide = false,
}: {
  /** The "videoWriteSlide" permission: on a laptop, in Type, a bigger video and the bar hidden behind a thin line until the mouse comes near. */
  writeSlide?: boolean;
  /** The "videoLaptopFit" permission: on a laptop, Listen and Read aloud get a larger video and every sentence box is no wider than it. */
  laptopFit?: boolean;
  /** The "videoShadowLook" permission: the competitor's colours (page, sentence box, lit word) and Shadow's steps (Listen first, Stop, the result card). */
  shadowLook?: boolean;
  /** The "videoLaptopLitWord" permission: on a laptop, a brand-colour pill on the word being said (Listen, Shadow). */
  laptopLitWord?: boolean;
  /** The "videoModeFinish" permission: Read aloud and Listen end on the typing finish page's look (VideoFinishLook). */
  modeFinish?: boolean;
  /** The "videoLaptopLook" permission: on a laptop the phone's bar (ways, play, Slow, Subtitles), a large video in every way, and the chooser as cards. */
  laptopLook?: boolean;
  lesson: VideoLesson;
  nextLessonId: string | null;
  /** The next video's title, named above "Next video" on the new finish screen. */
  nextLessonTitle?: string | null;
  /** The "videoFinish" permission: the finish screen in the lesson finish screen's look (VideoFinishScreen). */
  newFinish?: boolean;
  /** The "videoFinishLook" permission: the finish screen in the look of the Words and Stories finish pages (VideoFinishLook). */
  finishLook?: boolean;
  /** Permission glowFinish: the finish page as «لحظة التوهّج». */
  glowFinish?: boolean;
  /** An Admin can move where each sentence starts and where the video stops (see VideoStopsEditor). */
  canEditStops?: boolean;
  /** The "videoSilence" permission: a quiet wave stands in for the sentence while the speakers are silent. */
  silenceWave?: boolean;
  /** The Word Lists voice's (Emma) clip of each word of the video, word -> URL: the finish screen's words play these. */
  wordClips?: Record<string, string>;
  /** The "videoPlayerV2" permission: smaller YouTube writing, a Short that fills its box, and on a phone the bar above the keyboard. */
  playerV2?: boolean;
  /** The "videoShadowing" permission: Read aloud (microphone) / Non-stop / Write, parts, transcript. */
  shadowing?: boolean;
  /** The "videoMic" permission: the Read aloud (microphone) way. */
  microphone?: boolean;
  /** The "videoMistakeSound" permission: a soft sound when a wrong letter is typed. */
  mistakeSound?: boolean;
}) {
  const { locale } = useLocale();
  const strings = videoStrings(locale);
  const shadowCopy = shadowStrings(locale);
  // The sentences' times are state only so an Admin can move them by hand and test them at once.
  const [sentences, setSentences] = useState<VideoSentence[]>(lesson.sentences);
  const [editingStops, setEditingStops] = useState(false);
  // The times an Admin moves are saved for everyone by themselves; `stops.state` says whether this screen and everyone else's agree.
  const stops = useStopsAutosave({
    enabled: canEditStops,
    videoId: lesson.id,
    sentences,
    savedSentences: lesson.sentences,
  });

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("armed");
  const [rate, setRate] = useState(1);
  const [hideWords, setHideWords] = useState(false);
  const [adPlaying, setAdPlaying] = useState(false);
  // True while the next sentence is a second or more away and the video plays on: the wave shows, the sentence waits.
  const [quiet, setQuiet] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [focusTick, setFocusTick] = useState(0);
  const [summary, setSummary] = useState<Summary | null>(null);

  // Shadowing ("videoShadowing"): how the learner practises, the part of a long video, the sentences
  // marked hard, and Non-stop's own state. Without the permission: Write, one part.
  const modes = availableModes(microphone);
  const [mode, setMode] = useState<PracticeMode>(shadowing ? (modes[0] ?? "write") : "write");
  const parts = useMemo(
    () => (shadowing ? splitParts(sentences.length) : [{ start: 0, end: sentences.length }]),
    [sentences.length, shadowing],
  );
  const [partAt, setPartAt] = useState(0);
  const [only, setOnly] = useState<number[] | null>(null);
  const [hard, setHard] = useState<Set<number>>(() => new Set());
  // Read aloud: changes each time a sentence has just been heard, which opens the microphone.
  const [micKey, setMicKey] = useState(0);
  // Non-stop: the video plays on (true) or the learner paused it; what they chose to do while paused;
  // and whether the sentence is being heard once (Listen while reading it), which stops at its end.
  const [flowPlaying, setFlowPlaying] = useState(false);
  const [flowTask, setFlowTask] = useState<"type" | "say" | null>(null);
  const [flowListening, setFlowListening] = useState(false);
  const flowOnceRef = useRef(false);
  // Listen on a phone: Repeat keeps playing the sentence in hand from its start until it is turned off.
  const [repeatOn, setRepeatOn] = useState(false);
  const repeatRef = useRef(false);
  repeatRef.current = repeatOn;
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  // The end reached: of a part, of the hard sentences, or of the whole video (said); null while practising.
  const [ending, setEnding] = useState<null | { kind: "part" | "hard" | "video"; count: number }>(
    null,
  );
  const shadowLive = useRef({ mode, partAt, only, spoken: 0 });
  shadowLive.current.mode = mode;
  shadowLive.current.partAt = partAt;
  shadowLive.current.only = only;

  // What the player's own callbacks and the timers read: always the latest, never a stale render.
  const live = useRef<{ index: number; phase: Phase }>({ index: 0, phase: "armed" });
  const controlsRef = useRef<PlayerControls | null>(null);
  const pollRef = useRef<number | null>(null);
  // Non-stop also reads the playhead on every frame: a browser may run the interval late (seen 1-3 s late),
  // and then the sentence on screen, and its lit word, would lag behind the voice.
  const flowFrameRef = useRef<number | null>(null);
  const resumeRef = useRef<number | null>(null);
  // How much earlier than a sentence's end the stop is asked for, learned from this device's own delay
  // (see nextLead), and the end of the sentence the page has just stopped at, until the pause is measured.
  const leadRef = useRef(START_LEAD_SECONDS);
  // The same number, for the Admin's editor to show (what this device has learned about how late it stops).
  const [deviceLead, setDeviceLead] = useState(START_LEAD_SECONDS);
  // The Admin's own offset for this device, by ear (set in the editor), added to the learned delay.
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  // The fixed lead of this browser's kind: Apple's sound runs ahead of the player's clock (see APPLE_AUDIO_AHEAD_SECONDS).
  const biasRef = useRef(0);
  // What fired the stop that has just been made, until the video's resting place is read.
  const pendingStopRef = useRef<{
    end: number;
    lead: number;
    trigger: number;
    maxGapMs: number;
    devPlus: number;
    devMinus: number;
    pauseAskedAt: number;
  } | null>(null);
  // Whether this device sends the numbers behind its stops (every Apple browser, an Admin's device, one visit in ten of the others).
  const [sendsReport, setSendsReport] = useState(false);
  const rateRef = useRef(1);
  rateRef.current = rate;
  // When the page asked the player to play, until the player says "playing" (see useDeviceReport).
  const playAskedRef = useRef<number | null>(null);
  const report = useDeviceReport({
    enabled: sendsReport,
    videoId: lesson.id,
    expectedDuration: lesson.durationSeconds,
    getContext: () => ({ learnedLead: leadRef.current, offset: offsetRef.current }),
  });
  const stopEndRef = useRef<number | null>(null);
  const stats = useRef({
    correct: 0,
    total: 0,
    words: new Set<string>(),
    // For the new finish screen: each mistyped word with its meaning, and the sentences typed with a wrong letter.
    missed: new Map<string, MissedWord>(),
    mistakeSentences: new Set<number>(),
  });

  // Analytics: the video was opened (VIDEO_STARTED), once per video shown; a reload counts again.
  const reportedOpen = useRef<string | null>(null);
  useEffect(() => {
    if (reportedOpen.current === lesson.id) return;
    reportedOpen.current = lesson.id;
    trackVideoAction({ event: "started", videoId: lesson.id }).catch(() => undefined);
    rememberOpenedVideo(lesson.id);
  }, [lesson.id]);

  const move = useCallback((next: { index?: number; phase?: Phase }) => {
    if (next.index !== undefined) {
      live.current.index = next.index;
      setIndex(next.index);
    }
    if (next.phase !== undefined) {
      live.current.phase = next.phase;
      setPhase(next.phase);
    }
  }, []);

  const stopPolling = useCallback(() => {
    if (pollRef.current !== null) window.clearInterval(pollRef.current);
    pollRef.current = null;
    if (flowFrameRef.current !== null) cancelAnimationFrame(flowFrameRef.current);
    flowFrameRef.current = null;
  }, []);

  /** Reads the playhead until it reaches the end of the sentence, then pauses the video and hands over to typing. */
  const startPolling = useCallback(
    (endSeconds: number, startSeconds: number) => {
      stopPolling();
      setQuiet(false);
      let sawBefore = false;
      // Decided once, at the first reading: a wait of a second or more before the first word is a silence.
      let silent: boolean | null = null;
      // The longest wait between two readings: a busy device reads late, and its stop lands late with it.
      let lastTickMs = performance.now();
      let maxGapMs = 0;
      // How far the reading moves against the time that really passed between two readings: the player's own estimate between its messages.
      let lastTime: number | null = null;
      let devPlus = 0;
      let devMinus = 0;
      pollRef.current = window.setInterval(() => {
        const nowMs = performance.now();
        const passed = (nowMs - lastTickMs) / 1000;
        maxGapMs = Math.max(maxGapMs, nowMs - lastTickMs);
        lastTickMs = nowMs;
        const player = controlsRef.current;
        if (!player) return;
        if (!isSameVideo(player.getDuration(), lesson.durationSeconds)) {
          report.ad(player.getDuration());
          setAdPlaying(true);
          return;
        }
        setAdPlaying(false);
        const time = player.getTime();
        if (lastTime !== null && player.getState() === PLAYER_STATE.PLAYING) {
          const dev = time - lastTime - passed * rateRef.current;
          if (Math.abs(dev) <= 1) {
            devPlus = Math.max(devPlus, dev);
            devMinus = Math.min(devMinus, dev);
          }
        }
        lastTime = time;
        if (silenceWave) {
          if (silent === null) silent = isSilentGap(startSeconds, time);
          setQuiet(silent && time < startSeconds);
        }
        const lead = leadRef.current + offsetRef.current + biasRef.current;
        const tick = segmentTick(sawBefore, time, stopTime(startSeconds, endSeconds, lead));
        sawBefore = tick.sawBefore;
        if (!tick.stop) return;
        stopPolling();
        stopEndRef.current = endSeconds;
        pendingStopRef.current = {
          end: endSeconds,
          lead,
          trigger: time,
          maxGapMs: Math.round(maxGapMs),
          devPlus,
          devMinus,
          pauseAskedAt: performance.now(),
        };
        player.pause();
        setQuiet(false);
        move({ phase: "typing" });
        setFocusTick((n) => n + 1);
      }, POLL_MS);
    },
    [lesson.durationSeconds, move, report, silenceWave, stopPolling],
  );

  /** Non-stop: reads where the video is and shows the sentence being said; never stops the video. */
  const startFlow = useCallback(() => {
    stopPolling();
    setQuiet(false);
    // A seek takes a moment to show in the reported time: one repeat seek, not one per frame.
    let seekedAt = -Infinity;
    const tick = () => {
      const player = controlsRef.current;
      if (!player) return;
      if (!isSameVideo(player.getDuration(), lesson.durationSeconds)) {
        setAdPlaying(true);
        return;
      }
      setAdPlaying(false);
      const time = player.getTime();
      const held = sentences[live.current.index];
      if (repeatRef.current && held && time >= held.endSeconds) {
        if (performance.now() - seekedAt > 400) {
          seekedAt = performance.now();
          player.seekTo(replayPosition(held.startSeconds));
        }
        return;
      }
      const at = flowIndexAt(sentences, time);
      if (at >= 0 && at !== live.current.index) move({ index: at });
    };
    pollRef.current = window.setInterval(tick, POLL_MS);
    const frame = () => {
      tick();
      flowFrameRef.current = requestAnimationFrame(frame);
    };
    flowFrameRef.current = requestAnimationFrame(frame);
  }, [lesson.durationSeconds, move, sentences, stopPolling]);

  /** Non-stop: goes to a sentence's start and plays on from there. */
  const flowSeek = useCallback(
    (at: number) => {
      const player = controlsRef.current;
      const target = sentences[at];
      if (!player || !target) return;
      flowOnceRef.current = false;
      setFlowListening(false);
      setFlowTask(null);
      move({ index: at });
      player.seekTo(replayPosition(target.startSeconds));
      if (player.getState() !== PLAYER_STATE.PLAYING) {
        playAskedRef.current = performance.now();
        player.play();
      }
    },
    [move, sentences],
  );

  const replay = useCallback(() => {
    const player = controlsRef.current;
    const sentence = sentences[live.current.index];
    if (!player || !sentence || live.current.phase === "armed" || live.current.phase === "done")
      return;
    if (shadowing && shadowLive.current.mode === "flow") {
      flowSeek(live.current.index);
      return;
    }
    stopPolling();
    setNeedsTap(false);
    player.seekTo(replayPosition(sentence.startSeconds));
    playAskedRef.current = performance.now();
    player.play();
    move({ phase: "listening" });
    startPolling(sentence.endSeconds, sentence.startSeconds);
  }, [flowSeek, move, sentences, shadowing, startPolling, stopPolling]);

  /** The Admin's "Test": plays one sentence from its replay start to its stop with the times as they are now. */
  const previewSentence = useCallback(
    (at: number) => {
      const player = controlsRef.current;
      const target = sentences[at];
      if (!player || !target) return;
      stopPolling();
      setNeedsTap(false);
      move({ index: at, phase: "listening" });
      player.seekTo(replayPosition(target.startSeconds));
      playAskedRef.current = performance.now();
      player.play();
      startPolling(target.endSeconds, target.startSeconds);
    },
    [move, sentences, startPolling, stopPolling],
  );

  const handleState = useCallback(
    (state: number) => {
      // Non-stop: the video plays on; a pause (the page's button or YouTube's own) is the learner's.
      if (shadowing && shadowLive.current.mode === "flow" && live.current.phase !== "done") {
        if (flowOnceRef.current) {
          // Listen while reading the sentence: it plays once and stops at its end (startPolling), then the
          // microphone opens again.
          if (state === PLAYER_STATE.PAUSED && stopEndRef.current !== null) {
            stopEndRef.current = null;
            pendingStopRef.current = null;
            flowOnceRef.current = false;
            setFlowListening(false);
            setMicKey((key) => key + 1);
          }
          return;
        }
        if (state === PLAYER_STATE.PLAYING) {
          if (playAskedRef.current !== null) {
            report.played(Math.round(performance.now() - playAskedRef.current));
            playAskedRef.current = null;
          }
          const { phase: current, index: at } = live.current;
          const sentence = sentences[at];
          const player = controlsRef.current;
          // A long video carried on from a later part: go to its first sentence instead of the video's start.
          if (
            current === "armed" &&
            player &&
            sentence &&
            at > 0 &&
            player.getTime() < sentence.startSeconds - 2
          ) {
            player.seekTo(replayPosition(sentence.startSeconds));
          }
          setFlowTask(null);
          setFlowPlaying(true);
          setNeedsTap(false);
          move({ phase: "listening" });
          startFlow();
          return;
        }
        if (state === PLAYER_STATE.PAUSED && live.current.phase === "listening") {
          stopPolling();
          setFlowPlaying(false);
          move({ phase: "typing" });
          return;
        }
        if (state === PLAYER_STATE.ENDED) {
          const player = controlsRef.current;
          if (!player || !isSameVideo(player.getDuration(), lesson.durationSeconds)) return;
          stopPolling();
          setFlowPlaying(false);
          report.send();
          try {
            window.localStorage.removeItem(`${PART_STORAGE_PREFIX}${lesson.id}`);
            window.localStorage.setItem(`${DONE_STORAGE_PREFIX}${lesson.id}`, "flow");
          } catch {
            // Not remembered.
          }
          setEnding({ kind: "video", count: sentences.length });
          move({ phase: "done" });
        }
        return;
      }
      if (state === PLAYER_STATE.PAUSED && stopEndRef.current !== null) {
        // The page's own stop: where the video really rests tells how late this device answers. It is read a moment
        // later, because right at the event a player may still report the time from before the pause, which hides
        // the delay (Safari did, and let the next sentence's first sound out).
        const end = stopEndRef.current;
        const fired = pendingStopRef.current;
        // What the player says the moment it reports "paused", and how long it took to say it.
        const atEvent = controlsRef.current?.getTime() ?? Number.NaN;
        const pauseMs = fired ? performance.now() - fired.pauseAskedAt : 0;
        stopEndRef.current = null;
        pendingStopRef.current = null;
        window.setTimeout(() => {
          const player = controlsRef.current;
          if (!player || player.getState() !== PLAYER_STATE.PAUSED) return;
          const rest = player.getTime();
          if (fired) {
            report.stop({
              end: fired.end,
              lead: fired.lead,
              trigger: fired.trigger,
              event: atEvent,
              rest,
              maxGapMs: fired.maxGapMs,
              pauseMs,
              devPlus: fired.devPlus,
              devMinus: fired.devMinus,
            });
          }
          // The Admin's own offset is a stop asked for earlier on purpose, so the delay is measured against the end minus it.
          const learned = nextLead(
            leadRef.current,
            rest,
            end - offsetRef.current - biasRef.current,
          );
          leadRef.current = learned;
          setDeviceLead(learned);
          try {
            window.localStorage.setItem(LEAD_STORAGE_KEY, learned.toFixed(3));
          } catch {
            // Not remembered: the next video learns it again from its first stops.
          }
        }, SETTLE_MS);
        return;
      }
      if (state === PLAYER_STATE.ENDED && live.current.phase === "listening") {
        // The video itself ended while a sentence played: the last sentence can run to the very end of a video
        // (YouTube may even report a whole second more than the picture lasts), so the playhead never reaches
        // its stop. The end of the video is the stop. An ad's end is not.
        const player = controlsRef.current;
        if (!player || !isSameVideo(player.getDuration(), lesson.durationSeconds)) return;
        stopPolling();
        stopEndRef.current = null;
        setQuiet(false);
        move({ phase: "typing" });
        setFocusTick((n) => n + 1);
        return;
      }
      if (state !== PLAYER_STATE.PLAYING) return;
      if (playAskedRef.current !== null) {
        report.played(Math.round(performance.now() - playAskedRef.current));
        playAskedRef.current = null;
      }
      const { phase: current, index: at } = live.current;
      const sentence = sentences[at];
      if (current === "armed" && sentence) {
        // A long video carried on from a later part: go to its first sentence instead of the video's start.
        const player = controlsRef.current;
        if (player && at > 0 && player.getTime() < sentence.startSeconds - 2) {
          player.seekTo(replayPosition(sentence.startSeconds));
        }
        move({ phase: "listening" });
        startPolling(sentence.endSeconds, sentence.startSeconds);
        // Started with the mouse on YouTube's own button: the keyboard belongs to the sentence again.
        setFocusTick((n) => n + 1);
      } else if (current === "typing") {
        // The learner pressed YouTube's own play button while typing: hear this sentence again, then stop.
        replay();
        setFocusTick((n) => n + 1);
      }
    },
    [
      lesson.durationSeconds,
      lesson.id,
      move,
      replay,
      report,
      sentences,
      shadowing,
      startFlow,
      startPolling,
      stopPolling,
    ],
  );

  const { hostRef, failure, controls } = useYouTubePlayer({
    youtubeId: lesson.youtubeId,
    startSeconds: lesson.clipStartSeconds,
    onState: handleState,
  });
  controlsRef.current = controls;

  useEffect(
    () => () => {
      if (pollRef.current !== null) window.clearInterval(pollRef.current);
      if (flowFrameRef.current !== null) cancelAnimationFrame(flowFrameRef.current);
      if (resumeRef.current !== null) window.clearTimeout(resumeRef.current);
    },
    [],
  );

  // Shift pressed alone (not as part of a capital letter) plays the sentence, and again replays it from its start.
  useEffect(() => {
    let lone = false;
    const onDown = (event: KeyboardEvent) => {
      if (event.key === "Shift") {
        if (!event.repeat) lone = true;
      } else {
        lone = false;
      }
    };
    const onUp = (event: KeyboardEvent) => {
      if (event.key !== "Shift" || !lone) return;
      lone = false;
      const { phase: current } = live.current;
      if (current === "done") return;
      if (current === "armed") {
        playAskedRef.current = performance.now();
        controlsRef.current?.play();
      } else replay();
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [replay]);

  useEffect(() => {
    try {
      setHideWords(window.localStorage.getItem(HIDE_WORDS_KEY) === "1");
    } catch {
      // Storage is blocked: the words stay shown.
    }
  }, []);

  // How late this device stops: what it learned on earlier videos, else the start for its kind of browser (Apple's answer late).
  useEffect(() => {
    let stored: number | null = null;
    try {
      const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
      stored = raw === null ? null : Number(raw);
    } catch {
      // Storage is blocked: the start for the browser's kind is used.
    }
    const lead = initialLead(stored);
    biasRef.current = platformBias(isAppleWebKit(navigator.userAgent, navigator.maxTouchPoints));
    leadRef.current = lead;
    setDeviceLead(lead);
    setSendsReport(
      sendsDeviceReport(
        isAppleWebKit(navigator.userAgent, navigator.maxTouchPoints),
        canEditStops,
        Math.random(),
      ),
    );
    let storedOffset = 0;
    try {
      const raw = window.localStorage.getItem(OFFSET_STORAGE_KEY);
      storedOffset = raw === null ? 0 : clampOffset(Number(raw));
    } catch {
      // Storage is blocked: no offset.
    }
    offsetRef.current = storedOffset;
    setOffset(storedOffset);
  }, [canEditStops]);

  /** The Admin's by-ear offset for this device: how much earlier than the learned delay it stops. Kept on the device for every video. */
  const changeOffset = useCallback((seconds: number) => {
    const next = clampOffset(seconds);
    offsetRef.current = next;
    setOffset(next);
    try {
      window.localStorage.setItem(OFFSET_STORAGE_KEY, String(next));
    } catch {
      // Not remembered: it is lost when the page closes.
    }
  }, []);

  const toggleHideWords = () => {
    setHideWords((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(HIDE_WORDS_KEY, next ? "1" : "0");
      } catch {
        // Not remembered, which only costs the learner one more tap next time.
      }
      return next;
    });
    setFocusTick((n) => n + 1);
  };

  const cycleRate = () => {
    const next = nextRate(rate);
    controls.setRate(next);
    setRate(next);
    setFocusTick((n) => n + 1);
  };

  /** The sentence is typed whole: on to the next one, or the end. */
  const handleSentenceDone = useCallback(() => {
    const player = controlsRef.current;
    const current = live.current.index;
    const { partAt: partNow, only: onlyNow, mode: modeNow } = shadowLive.current;
    const found = shadowing
      ? nextIndex(current, parts[partNow] ?? { start: 0, end: sentences.length }, onlyNow)
      : current + 1 < sentences.length
        ? current + 1
        : null;
    if (shadowing && found === null) {
      const lastPart = partNow >= parts.length - 1;
      const kind = onlyNow ? "hard" : lastPart ? "video" : "part";
      // Written to the end the old way: the typing finish screen, as before.
      if (!(kind === "video" && modeNow === "write")) {
        stopPolling();
        player?.pause();
        report.send();
        const part = parts[partNow];
        try {
          if (kind === "part") {
            window.localStorage.setItem(`${PART_STORAGE_PREFIX}${lesson.id}`, String(partNow + 1));
          } else if (kind === "video") {
            window.localStorage.removeItem(`${PART_STORAGE_PREFIX}${lesson.id}`);
            window.localStorage.setItem(`${DONE_STORAGE_PREFIX}${lesson.id}`, modeNow);
          }
        } catch {
          // Not remembered: the next visit starts at the first part.
        }
        setEnding({
          kind,
          count: onlyNow ? onlyNow.length : part ? part.end - part.start : sentences.length,
        });
        move({ phase: "done" });
        return;
      }
      try {
        window.localStorage.removeItem(`${PART_STORAGE_PREFIX}${lesson.id}`);
        window.localStorage.setItem(`${DONE_STORAGE_PREFIX}${lesson.id}`, "write");
      } catch {
        // Not remembered.
      }
    }
    const next = found ?? sentences.length;
    if (next >= sentences.length || found === null) {
      stopPolling();
      player?.pause();
      report.send();
      const { correct, total, words, missed, mistakeSentences } = stats.current;
      setSummary({
        accuracy: total > 0 ? Math.round((correct / total) * 100) : 100,
        words: [...words].slice(0, 8),
        sentenceMistakes: sentences.map((_, at) => mistakeSentences.has(at)),
        reviewWords: pickReviewWords(missed.values()),
        missedWords: [...missed.keys()],
      });
      move({ phase: "done" });
      return;
    }
    const sentence = sentences[next];
    if (!sentence) return;
    setNeedsTap(false);
    move({ index: next, phase: "listening" });
    // Not the sentence right after (only the hard ones): go to it first.
    if (player && next !== current + 1) player.seekTo(replayPosition(sentence.startSeconds));
    if (player && player.getState() !== PLAYER_STATE.PLAYING) {
      // Apple's sound comes back late after a plain pause but at once after a seek: put the video a little before the sentence's first word.
      const back = resumePosition(sentence.startSeconds, player.getTime(), biasRef.current > 0);
      if (back !== null) player.seekTo(back);
      playAskedRef.current = performance.now();
      player.play();
      // A phone can refuse to start a video that no tap started: the button below is then the tap.
      if (resumeRef.current !== null) window.clearTimeout(resumeRef.current);
      resumeRef.current = window.setTimeout(() => {
        if (live.current.phase === "listening" && player.getState() !== PLAYER_STATE.PLAYING) {
          setNeedsTap(true);
          report.needsTap();
        }
      }, 1200);
    }
    startPolling(sentence.endSeconds, sentence.startSeconds);
  }, [lesson.id, move, parts, report, sentences, shadowing, startPolling, stopPolling]);

  // The "videoMistakeSound" permission: a soft sound on a wrong letter, unless the learner muted the typing sounds.
  const { muted: keySoundMuted } = useKeySoundMuted();
  const playMistake = mistakeSound && !keySoundMuted;
  const handleKeystroke = useCallback(
    (correct: boolean) => {
      stats.current.total += 1;
      if (correct) stats.current.correct += 1;
      else {
        stats.current.mistakeSentences.add(live.current.index);
        if (playMistake) playVideoMistakeSound();
      }
    },
    [playMistake],
  );

  const handleMistakeWord = useCallback((word: string, meaning: string) => {
    stats.current.words.add(word);
    recordMissedWord(stats.current.missed, word, meaning);
  }, []);

  // The playhead for lighting the word being said: carried forward smoothly between the player's reports.
  const spokenClock = useRef(smoothClock());
  const getSpokenTime = useCallback(() => {
    const time = controlsRef.current?.getTime();
    return time === undefined
      ? undefined
      : spokenClock.current(time, performance.now(), rateRef.current);
  }, []);

  const tapToContinue = () => {
    setNeedsTap(false);
    controls.play();
  };

  // The way chosen last time and the part reached in this video, remembered in this browser.
  useEffect(() => {
    if (!shadowing) return;
    try {
      const stored = parseMode(window.localStorage.getItem(MODE_STORAGE_KEY));
      if (stored && modes.includes(stored)) setMode(stored);
      const at = parseStoredPart(
        window.localStorage.getItem(`${PART_STORAGE_PREFIX}${lesson.id}`),
        parts.length,
      );
      const start = parts[at]?.start ?? 0;
      if (at > 0 && live.current.phase === "armed") {
        setPartAt(at);
        move({ index: start });
      }
    } catch {
      // Storage is blocked: Shadow, from the first part.
    }
    // Read once when the video opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, shadowing]);

  const chooseMode = useCallback(
    (next: PracticeMode) => {
      const before = shadowLive.current.mode;
      setMode(next);
      shadowLive.current.mode = next;
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Not remembered.
      }
      setFocusTick((n) => n + 1);
      // Switched in the middle of the video: the sentence in hand starts again the new way.
      const { phase: current, index: at } = live.current;
      if (current === "armed" || current === "done" || before === next) return;
      stopPolling();
      stopEndRef.current = null;
      pendingStopRef.current = null;
      flowOnceRef.current = false;
      setFlowListening(false);
      setFlowTask(null);
      setFlowPlaying(false);
      if (next === "flow") {
        controlsRef.current?.pause();
        move({ phase: "typing" });
      } else {
        previewSentence(at);
      }
    },
    [move, previewSentence, stopPolling],
  );

  const startFromChooser = () => {
    playAskedRef.current = performance.now();
    controls.play();
  };

  // Read aloud's finish page (videoModeFinish): the best checked reading of each sentence on this visit.
  const readBest = useRef(new Map<number, ReadAttempt>());
  // The last score of each sentence read on this visit, for the marks in the list (videoShadowLook).
  const [readScores, setReadScores] = useState<Record<number, number>>({});
  const addScore = useCallback((result: ReadAttempt) => {
    const at = live.current.index;
    keepBestReading(readBest.current, at, result);
    setReadScores((was) => (was[at] === result.score ? was : { ...was, [at]: result.score }));
  }, []);

  /** Seconds of the learner's own voice, for "minutes spoken". */
  const addVoice = useCallback((seconds: number) => {
    shadowLive.current.spoken += Math.max(0, seconds);
  }, []);

  // Read aloud: each time the video stops after a sentence, the microphone opens.
  useEffect(() => {
    if (shadowing && mode === "shadow" && phase === "typing") setMicKey((key) => key + 1);
  }, [index, mode, phase, shadowing]);

  /** Non-stop: play on from where the video is. */
  const flowPlay = useCallback(() => {
    flowOnceRef.current = false;
    setFlowListening(false);
    setFlowTask(null);
    playAskedRef.current = performance.now();
    controlsRef.current?.play();
  }, []);

  const flowPause = useCallback(() => {
    controlsRef.current?.pause();
  }, []);

  /** Non-stop, while reading the paused sentence: hear it once more, then the microphone opens again. */
  const flowListenOnce = useCallback(() => {
    const player = controlsRef.current;
    const target = sentences[live.current.index];
    if (!player || !target) return;
    flowOnceRef.current = true;
    setFlowListening(true);
    player.seekTo(replayPosition(target.startSeconds));
    playAskedRef.current = performance.now();
    player.play();
    startPolling(target.endSeconds, target.startSeconds);
  }, [sentences, startPolling]);

  const chooseFlowTask = useCallback((task: "type" | "say") => {
    setFlowTask(task);
    if (task === "say") setMicKey((key) => key + 1);
    else setFocusTick((n) => n + 1);
  }, []);

  const toggleHard = useCallback((at: number) => {
    setHard((current) => {
      const next = new Set(current);
      if (next.has(at)) next.delete(at);
      else next.add(at);
      return next;
    });
  }, []);

  /** Goes to one sentence (the transcript, Redo hard, the next part) and plays it from the first step. */
  const goTo = useCallback(
    (at: number) => {
      setTranscriptOpen(false);
      setEnding(null);
      setSummary(null);
      const nextPart = partOf(parts, at);
      setPartAt(nextPart);
      shadowLive.current.partAt = nextPart;
      if (shadowLive.current.mode === "flow") {
        flowSeek(at);
        return;
      }
      previewSentence(at);
    },
    [flowSeek, parts, previewSentence],
  );

  const playHardOnly = useCallback(
    (list: number[]) => {
      const sorted = [...list].sort((a, b) => a - b);
      const first = sorted[0];
      if (first === undefined) return;
      setOnly(sorted);
      shadowLive.current.only = sorted;
      goTo(first);
    },
    [goTo],
  );

  const playAll = useCallback(() => {
    setOnly(null);
    shadowLive.current.only = null;
    setTranscriptOpen(false);
  }, []);

  const sentence = sentences[index];
  const reducedMotion = useReducedMotion() ?? false;
  // How far the playhead is from the first word of the sentence, read by the wave on every frame.
  const secondsToSpeech = useCallback(() => {
    const start = sentences[live.current.index]?.startSeconds;
    const time = controlsRef.current?.getTime();
    return start === undefined || time === undefined ? Infinity : start - time;
  }, [sentences]);
  const part = parts[partAt] ?? { start: 0, end: sentences.length };
  const partSize = Math.max(1, part.end - part.start);
  const progress = phase === "done" ? 100 : (Math.max(0, index - part.start) / partSize) * 100;
  const viewport = usePhoneViewport(playerV2);
  // The phone layout: the video edge to edge on top, the sentence, and the buttons in a bar at the foot of
  // what is visible (right above the keyboard while it is open).
  const phoneLayout = playerV2 && viewport.phone && phase !== "done";
  // The phone look copied from the owner's reference (2026-12-02): top row, tabs, sentence card and list, floating bar.
  const listenLayout = shadowing && phoneLayout;
  const litPill = (laptopLitWord || shadowLook) && !phoneLayout;
  // Type on a phone: no top row (the back button and the counter sit on the video), a slightly lower video,
  // and the sentence a little higher, so a whole sentence shows between the video and the bar.
  const writeOnly = listenLayout && mode === "write";
  const portrait = playerV2 && lesson.portrait === true;
  // A laptop (or any screen without the phone layout) with "videoLaptopLook": the bar at the foot carries the
  // ways and the player's buttons, and the video keeps the same large size in every way.
  const laptopBar = laptopLook && shadowing && !phoneLayout && phase !== "done";
  // "videoWriteSlide": in Type the bar hides behind a thin line, and the room it leaves goes to the video.
  const slideBar = writeSlide && laptopBar && mode === "write";
  const counterLine = fill(strings.progress, {
    n: Math.min(phase === "done" ? partSize : index - part.start + 1, partSize),
    total: partSize,
  });
  // Phone layout: the video and the page never move; only the sentence's own box scrolls, one line up
  // each time the letter being typed reaches a new line (see useLineFollow).
  const sentenceAreaRef = useRef<HTMLDivElement>(null);
  useLineFollow(sentenceAreaRef, phoneLayout, reducedMotion);
  const counter =
    parts.length > 1
      ? `${fill(shadowCopy.partProgress, { n: partAt + 1, total: parts.length })} · ${counterLine}`
      : counterLine;
  // The sentence in hand is read aloud (Read aloud), or the video plays on (Non-stop); a panel of its own
  // stands in for the typed sentence then.
  const spoken = shadowing && mode === "shadow";
  const flowing = shadowing && mode === "flow";
  const panel = (spoken || flowing) && phase !== "armed";

  // Listen plays the whole video on, so its list and counter are the whole video; the other ways keep the part.
  const listRange = flowing ? { start: 0, end: sentences.length } : part;
  const showList = listenLayout && mode !== "write";
  const listenPlaying = flowing ? flowPlaying && phase === "listening" : phase === "listening";
  const jumpTo = (at: number) => {
    if (flowing) flowSeek(at);
    else goTo(at);
  };
  const listenPlayPause = () => {
    if (phase === "armed") startFromChooser();
    else if (flowing) {
      if (listenPlaying) flowPause();
      else flowPlay();
    } else if (phase === "listening") {
      stopPolling();
      stopEndRef.current = null;
      pendingStopRef.current = null;
      controlsRef.current?.pause();
      move({ phase: "typing" });
      setFocusTick((n) => n + 1);
    } else replay();
  };
  const listenNext = () => {
    if (flowing || phase === "armed") {
      if (index + 1 < listRange.end) jumpTo(index + 1);
    } else handleSentenceDone();
  };

  /** The buttons of the header (laptop) or of the phone bar: the same actions, two sizes. */
  const toolButtons = (inBar: boolean, slim = false) => {
    const base = inBar ? BAR_BUTTON : ICON_BUTTON;
    const on = inBar ? "bg-primary text-primary-foreground" : "bg-brand-muted border-transparent";
    const icon = inBar ? "size-5" : "size-4";
    // In the bar a tap must not take the focus off the sentence: the keyboard stays open.
    const keepFocus = inBar
      ? { onMouseDown: (event: React.MouseEvent) => event.preventDefault() }
      : {};
    return (
      <>
        {canEditStops && (
          <button
            type="button"
            {...keepFocus}
            onClick={() => setEditingStops((open) => !open)}
            aria-pressed={editingStops}
            aria-label={strings.stopsOpen}
            title={strings.stopsOpen}
            className={cn(base, "relative", editingStops && on)}
          >
            <SlidersHorizontal className={icon} aria-hidden="true" />
            {stops.state !== "saved" && (
              <span
                className="bg-destructive absolute -top-0.5 -right-0.5 size-2.5 rounded-full"
                aria-hidden="true"
              />
            )}
          </button>
        )}
        {shadowing && !slim && (
          <button
            type="button"
            {...keepFocus}
            onClick={() => chooseMode(nextMode(mode, modes))}
            aria-label={fill(shadowCopy.switchMode, { mode: modeLabel(mode, shadowCopy) })}
            title={fill(shadowCopy.switchMode, { mode: modeLabel(mode, shadowCopy) })}
            className={cn(base, on)}
          >
            <ModeIcon mode={mode} className={icon} />
          </button>
        )}
        {shadowing && (
          <button
            type="button"
            {...keepFocus}
            onClick={() => setTranscriptOpen(true)}
            aria-label={shadowCopy.transcript}
            title={shadowCopy.transcript}
            className={cn(base, (transcriptOpen || only) && on)}
          >
            <ListOrdered className={icon} aria-hidden="true" />
          </button>
        )}
        {!slim && (
          <button
            type="button"
            {...keepFocus}
            onClick={replay}
            disabled={phase === "armed"}
            aria-label={strings.replay}
            title={strings.replay}
            className={base}
          >
            <RotateCcw className={icon} aria-hidden="true" />
          </button>
        )}
        {!slim && (
          <button
            type="button"
            {...keepFocus}
            onClick={cycleRate}
            aria-label={strings.slow}
            title={strings.slow}
            className={cn(base, rate !== 1 && on)}
          >
            {rate === 1 ? (
              <Gauge className={icon} aria-hidden="true" />
            ) : (
              <span
                className={cn("font-semibold tabular-nums", inBar ? "text-[12px]" : "text-[11px]")}
              >
                {rate}×
              </span>
            )}
          </button>
        )}
        {!slim && (
          <button
            type="button"
            {...keepFocus}
            onClick={toggleHideWords}
            aria-pressed={hideWords}
            aria-label={hideWords ? strings.showWords : strings.hideWords}
            title={hideWords ? strings.showWords : strings.hideWords}
            className={cn(base, hideWords && on)}
          >
            {hideWords ? (
              <EyeOff className={icon} aria-hidden="true" />
            ) : (
              <Eye className={icon} aria-hidden="true" />
            )}
          </button>
        )}
      </>
    );
  };

  if (failure) {
    return (
      <Shell>
        <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="text-2xl font-semibold" dir="auto">
            {strings.unavailableTitle}
          </h1>
          <p className="text-muted-foreground" dir="auto">
            {failure === "blocked" ? strings.blockedBody : strings.unavailableBody}
          </p>
          <Link href="/learn/video" className={buttonVariants({ variant: "outline" })}>
            <span dir="auto">{strings.backToLibrary}</span>
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell
      look={shadowLook}
      fit={laptopFit}
      stage={phase !== "done"}
      makeRoom={canEditStops && editingStops && phase !== "done"}
      phone={phoneLayout ? viewport : null}
    >
      {listenLayout && !writeOnly && (
        <ListenTopBar
          backLabel={strings.back}
          progress={
            ((index - listRange.start + 1) / Math.max(1, listRange.end - listRange.start)) * 100
          }
          n={Math.min(index - listRange.start + 1, listRange.end - listRange.start)}
          total={listRange.end - listRange.start}
          tools={
            canEditStops ? (
              <button
                type="button"
                onClick={() => setEditingStops((open) => !open)}
                aria-pressed={editingStops}
                aria-label={strings.stopsOpen}
                className="bg-muted relative grid size-9 shrink-0 place-items-center rounded-full"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                {stops.state !== "saved" && (
                  <span
                    className="bg-destructive absolute -top-0.5 -right-0.5 size-2.5 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            ) : null
          }
        />
      )}
      {!phoneLayout && (
        <>
          <header className="mx-auto flex w-full max-w-[640px] items-center gap-3 px-4 pt-3 pb-2 lg:max-w-[1000px]">
            <Link href="/learn/video" aria-label={strings.back} className={ICON_BUTTON}>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[15px] font-semibold" dir="ltr">
                {lesson.title}
              </p>
              <p className="text-muted-foreground text-[11px] tabular-nums" dir="auto">
                {counter}
              </p>
            </div>
            {phase !== "done" && (
              <div className="flex gap-1.5">{toolButtons(false, laptopBar)}</div>
            )}
          </header>
          <div className="bg-muted/70 h-[3px] w-full">
            <div
              className="bg-primary h-full transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </>
      )}

      <main
        className={cn(
          "mx-auto flex w-full max-w-[640px] flex-1 flex-col px-4 pt-3 pb-8",
          phoneLayout && "min-h-0 overflow-hidden pt-0 pb-2",
          listenLayout && "px-0 pb-0",
          // Laptop and wider: one screen without scrolling (see FitArea): the video is sized from the window's height and the sentence fills what is left.
          phase !== "done" && "lg:min-h-0 lg:max-w-[1000px] lg:items-center lg:pt-2 lg:pb-3",
          // Room at the foot for the thin line of the hidden bar.
          slideBar && "lg:max-w-[1100px] lg:pb-7",
        )}
      >
        {/* The player stays mounted on the finish screen too, only hidden, so the video is never reloaded. */}
        <div
          className={cn(
            phase === "done" ? "hidden" : "lg:flex lg:justify-center",
            phoneLayout && "shrink-0",
          )}
        >
          <div className={cn("lg:w-fit lg:max-w-full", phoneLayout && !listenLayout && "-mx-4")}>
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-xl bg-black lg:w-auto",
                // A said sentence needs more room under the video (the steps, the ring, the buttons).
                // The hidden bar leaves its room to the video: about 15% bigger than with the bar.
                slideBar && !panel
                  ? "lg:h-[max(11rem,min(55svh,calc(100svh-300px)))]"
                  : laptopBar
                    ? panel
                      ? laptopFit
                        ? "lg:h-[max(10rem,min(48svh,calc(100svh-420px)))]"
                        : "lg:h-[max(10rem,min(48svh,calc(100svh-460px)))]"
                      : "lg:h-[max(11rem,min(48svh,calc(100svh-400px)))]"
                    : panel
                      ? "lg:h-[max(10rem,min(40svh,calc(100svh-480px)))]"
                      : "lg:h-[max(11rem,min(48svh,calc(100svh-340px)))]",
                // An upright Short gets a square box (a 16:9 one on a phone while the keyboard is open).
                portrait && !(phoneLayout && (viewport.keyboard || panel))
                  ? "aspect-square"
                  : writeOnly
                    ? "aspect-[16/8]"
                    : "aspect-video",
                phoneLayout && "rounded-none",
              )}
            >
              {playerV2 ? (
                <VideoFrame hostRef={hostRef} portrait={portrait} />
              ) : (
                <div ref={hostRef} className="absolute inset-0 [&_iframe]:size-full" />
              )}
              {phoneLayout && (!listenLayout || writeOnly) && (
                <Link
                  href="/learn/video"
                  aria-label={strings.back}
                  className="absolute top-2.5 left-2.5 grid size-9 place-items-center rounded-full bg-black/55 text-white"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </Link>
              )}
              {writeOnly && (
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5" dir="ltr">
                  <span className="rounded-full bg-black/55 px-2.5 py-1 text-[13px] font-semibold text-white tabular-nums">
                    {Math.min(index - listRange.start + 1, listRange.end - listRange.start)}/
                    {listRange.end - listRange.start}
                  </span>
                  {canEditStops && (
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setEditingStops((open) => !open)}
                      aria-pressed={editingStops}
                      aria-label={strings.stopsOpen}
                      className="relative grid size-8 place-items-center rounded-full bg-black/55 text-white"
                    >
                      <SlidersHorizontal className="size-4" aria-hidden="true" />
                      {stops.state !== "saved" && (
                        <span
                          className="bg-destructive absolute -top-0.5 -right-0.5 size-2.5 rounded-full"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
            {phoneLayout && !listenLayout && (
              <div className="bg-muted/70 h-[3px] w-full">
                <div
                  className="bg-primary h-full transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
            <div
              className={cn(
                "text-muted-foreground mt-2 flex items-center justify-between gap-2 text-xs",
                phoneLayout && "mt-1.5 px-4 text-[11px]",
                listenLayout && "hidden",
              )}
              dir="ltr"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                {phoneLayout && (
                  <span className="text-foreground shrink-0 font-semibold tabular-nums">
                    {counter}
                  </span>
                )}
                {phoneLayout && <span aria-hidden="true">·</span>}
                <a
                  href={lesson.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate hover:underline"
                >
                  {lesson.channel}
                </a>
              </span>
              <a
                href={watchUrl(lesson.youtubeId)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary inline-flex shrink-0 items-center gap-1 hover:underline"
              >
                {strings.watchOnYouTube}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {phase === "done" && ending && modeFinish && (mode === "shadow" || mode === "flow") ? (
          <ModeFinish
            lesson={lesson}
            sentences={sentences}
            kind={mode === "shadow" ? "read" : "listen"}
            ending={ending}
            indices={
              ending.kind === "part"
                ? range(part.start, part.end)
                : ending.kind === "hard"
                  ? (only ?? [])
                  : range(0, sentences.length)
            }
            progressPercent={
              ending.kind === "part"
                ? Math.round((part.end / Math.max(1, sentences.length)) * 100)
                : 100
            }
            readBest={readBest.current}
            hard={hard}
            hardList={[...hard]
              .filter((at) => ending.kind !== "part" || (at >= part.start && at < part.end))
              .sort((a, b) => a - b)}
            onRedoHard={playHardOnly}
            primary={
              ending.kind === "hard"
                ? {
                    label: shadowCopy.allSentences,
                    onClick: () => {
                      setOnly(null);
                      shadowLive.current.only = null;
                      goTo(part.start);
                    },
                  }
                : ending.kind === "part"
                  ? {
                      label: fill(shadowCopy.nextPart, { n: partAt + 2 }),
                      onClick: () => {
                        const start = parts[partAt + 1]?.start;
                        if (start !== undefined) goTo(start);
                      },
                    }
                  : undefined
            }
            nextLessonId={nextLessonId}
            nextLessonTitle={nextLessonTitle}
            wordClips={wordClips}
          />
        ) : phase === "done" && ending ? (
          <PartFinish
            title={
              ending.kind === "hard"
                ? shadowCopy.hardListDone
                : ending.kind === "video"
                  ? shadowCopy.videoDone
                  : fill(shadowCopy.partDone, { n: partAt + 1 })
            }
            subtitle={lesson.title}
            minutes={spokenMinutes(shadowLive.current.spoken)}
            count={ending.count}
            hardSentences={[...hard]
              .filter((at) => ending.kind !== "part" || (at >= part.start && at < part.end))
              .sort((a, b) => a - b)
              .map((at) => sentences[at])
              .filter((item): item is VideoSentence => item !== undefined)}
            strings={shadowCopy}
            onRedoHard={() =>
              playHardOnly(
                [...hard].filter(
                  (at) => ending.kind !== "part" || (at >= part.start && at < part.end),
                ),
              )
            }
            nextLabel={
              ending.kind === "hard"
                ? shadowCopy.allSentences
                : ending.kind === "part"
                  ? fill(shadowCopy.nextPart, { n: partAt + 2 })
                  : nextLessonId
                    ? shadowCopy.nextVideo
                    : null
            }
            onNext={
              ending.kind === "hard"
                ? () => {
                    setOnly(null);
                    shadowLive.current.only = null;
                    goTo(part.start);
                  }
                : ending.kind === "part"
                  ? () => {
                      const start = parts[partAt + 1]?.start;
                      if (start !== undefined) goTo(start);
                    }
                  : null
            }
            nextHref={nextLessonId ? `/learn/video/${nextLessonId}` : null}
          />
        ) : phase === "done" && summary ? (
          <Finish
            lesson={lesson}
            summary={summary}
            nextLessonId={nextLessonId}
            nextLessonTitle={nextLessonTitle}
            newFinish={newFinish}
            finishLook={finishLook}
            glowFinish={glowFinish}
            wordClips={wordClips}
            wordsTyped={wordsInVideo(sentences)}
            count={sentences.length}
          />
        ) : (
          sentence && (
            <>
              {listenLayout && mode !== "write" && (
                <ListenTabs mode={mode} modes={modes} strings={shadowCopy} onChange={chooseMode} />
              )}
              <FitArea
                watch={`${sentence.id}:${phase === "armed"}:${mode}:${flowTask}:${flowPlaying}`}
                areaRef={sentenceAreaRef}
                phone={phoneLayout}
                compact={writeOnly}
                refit={(shadowLook && spoken) || (flowing && flowTask === "say")}
              >
                <div className="lg:hidden">
                  {phase === "armed" && !shadowing && (
                    <p className="mb-3 text-center text-[15px]" dir="auto">
                      {strings.pressPlay}
                      <span className="text-muted-foreground mt-1 block text-[13px]">
                        {strings.pressPlayHint}
                      </span>
                    </p>
                  )}
                  {adPlaying && (
                    <p className="text-muted-foreground mb-3 text-center text-[13px]" dir="auto">
                      {strings.adPlaying}
                    </p>
                  )}
                </div>
                <div
                  className={cn(
                    "relative",
                    listenLayout && !showList && (writeOnly ? "px-4 pb-16" : "px-4 pb-24"),
                  )}
                >
                  {/* While the speakers are silent the sentence keeps its place (so nothing jumps) but is not seen. */}
                  <div
                    className={cn(
                      "transition-opacity",
                      quiet
                        ? "pointer-events-none opacity-0 duration-300 select-none"
                        : "opacity-100 duration-150",
                    )}
                    aria-hidden={quiet || undefined}
                  >
                    {showList ? (
                      <ListenList
                        sentences={sentences}
                        from={listRange.start}
                        to={listRange.end}
                        current={index}
                        playing={listenPlaying && flowing}
                        hideWords={hideWords}
                        getTime={getSpokenTime}
                        onJump={jumpTo}
                        look={shadowLook}
                        scores={spoken && shadowLook ? readScores : undefined}
                        card={
                          spoken && phase !== "armed" && shadowLook ? (
                            <ShadowCard
                              sentence={sentence}
                              listening={phase === "listening"}
                              getTime={getSpokenTime}
                              maxSeconds={recordSeconds(sentence.startSeconds, sentence.endSeconds)}
                              strings={shadowCopy}
                              onListen={replay}
                              onNext={handleSentenceDone}
                              onVoice={addVoice}
                              onScore={addScore}
                            />
                          ) : spoken && phase !== "armed" ? (
                            <SpeakCheck
                              pill={litPill}
                              getTime={getSpokenTime}
                              sentence={sentence}
                              listening={phase === "listening"}
                              startKey={micKey}
                              hideWords={hideWords}
                              maxSeconds={recordSeconds(sentence.startSeconds, sentence.endSeconds)}
                              strings={shadowCopy}
                              nextLabel={shadowCopy.next}
                              autoNext
                              card
                              extra={
                                <HardButton
                                  hard={hard.has(index)}
                                  strings={shadowCopy}
                                  onToggle={() => toggleHard(index)}
                                />
                              }
                              onListen={replay}
                              onNext={handleSentenceDone}
                              onVoice={addVoice}
                              onScore={addScore}
                            />
                          ) : undefined
                        }
                      />
                    ) : shadowing && phase === "armed" && !listenLayout ? (
                      <ModeChooser
                        mode={mode}
                        modes={modes}
                        partLine={
                          parts.length > 1
                            ? fill(shadowCopy.partLine, {
                                n: partAt + 1,
                                total: parts.length,
                                count: partSize,
                              })
                            : null
                        }
                        strings={shadowCopy}
                        onChange={chooseMode}
                        onStart={startFromChooser}
                        cards={laptopBar}
                      />
                    ) : spoken && shadowLook ? (
                      <ShadowCard
                        wide
                        sentence={sentence}
                        listening={phase === "listening"}
                        getTime={getSpokenTime}
                        maxSeconds={recordSeconds(sentence.startSeconds, sentence.endSeconds)}
                        strings={shadowCopy}
                        onListen={replay}
                        onNext={handleSentenceDone}
                        onVoice={addVoice}
                        onScore={addScore}
                      />
                    ) : spoken ? (
                      <SpeakCheck
                        pill={litPill}
                        getTime={getSpokenTime}
                        sentence={sentence}
                        listening={phase === "listening"}
                        startKey={micKey}
                        hideWords={hideWords}
                        maxSeconds={recordSeconds(sentence.startSeconds, sentence.endSeconds)}
                        strings={shadowCopy}
                        nextLabel={shadowCopy.next}
                        autoNext
                        extra={
                          <HardButton
                            hard={hard.has(index)}
                            strings={shadowCopy}
                            onToggle={() => toggleHard(index)}
                          />
                        }
                        onListen={replay}
                        onNext={handleSentenceDone}
                        onVoice={addVoice}
                        onScore={addScore}
                      />
                    ) : flowing ? (
                      <FlowPanel
                        sentence={sentence}
                        playing={flowPlaying && phase === "listening"}
                        task={flowTask}
                        hideWords={hideWords}
                        strings={shadowCopy}
                        getTime={getSpokenTime}
                        onPlay={flowPlay}
                        onPause={flowPause}
                        onPrevious={() => flowSeek(Math.max(0, index - 1))}
                        onNextSentence={() => flowSeek(Math.min(sentences.length - 1, index + 1))}
                        onTask={chooseFlowTask}
                        bare={laptopBar}
                        pill={litPill}
                        look={shadowLook}
                        steady={laptopFit && laptopBar}
                        typer={
                          <SentenceTyper
                            key={sentence.id}
                            sentence={sentence}
                            hideWords={hideWords}
                            dim={false}
                            focusTick={focusTick}
                            onKeystroke={handleKeystroke}
                            onMistakeWord={handleMistakeWord}
                            onComplete={flowPlay}
                            editableField={playerV2}
                            stickyLabel={phoneLayout}
                          />
                        }
                        speak={
                          <SpeakCheck
                            pill={litPill}
                            getTime={getSpokenTime}
                            sentence={sentence}
                            listening={flowListening}
                            startKey={micKey}
                            hideWords={hideWords}
                            maxSeconds={recordSeconds(sentence.startSeconds, sentence.endSeconds)}
                            strings={shadowCopy}
                            nextLabel={shadowCopy.resume}
                            autoNext
                            look={shadowLook}
                            bare={laptopFit && laptopBar}
                            onListen={flowListenOnce}
                            onNext={flowPlay}
                            onVoice={addVoice}
                          />
                        }
                      />
                    ) : (
                      <>
                        <SentenceTyper
                          key={sentence.id}
                          sentence={sentence}
                          hideWords={hideWords}
                          dim={phase === "armed"}
                          focusTick={focusTick}
                          onKeystroke={handleKeystroke}
                          onMistakeWord={handleMistakeWord}
                          onComplete={handleSentenceDone}
                          editableField={playerV2}
                          stickyLabel={phoneLayout}
                          compact={writeOnly}
                        />
                      </>
                    )}
                  </div>
                  {silenceWave && (
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity",
                        quiet ? "opacity-100 duration-500" : "opacity-0 duration-150",
                      )}
                      aria-hidden="true"
                    >
                      {quiet && (
                        <>
                          <SilenceWave
                            secondsToSpeech={secondsToSpeech}
                            reducedMotion={reducedMotion}
                          />
                          <span className="text-muted-foreground text-[13px]" dir="auto">
                            {strings.listeningHint}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
                <div className="lg:hidden">
                  {phase === "listening" && !needsTap && !adPlaying && index > 0 && !panel && (
                    <p className="text-muted-foreground mt-3 text-center text-[13px]" dir="auto">
                      {strings.resumingSoon}
                    </p>
                  )}
                  {needsTap && (
                    <div className="mt-4 flex justify-center">
                      <button
                        type="button"
                        onClick={tapToContinue}
                        className={buttonVariants({ variant: "outline" })}
                      >
                        <Play className="size-4" aria-hidden="true" />
                        <span dir="auto">{strings.continueNow}</span>
                      </button>
                    </div>
                  )}
                </div>
              </FitArea>
              {/* Laptop and wider: the one-line hints live in a strip of their own, so they never change the size of the sentence above. */}
              <div
                className={cn(
                  "hidden h-9 shrink-0 items-center justify-center gap-2 text-center text-[13px] lg:flex",
                  panel && "lg:hidden",
                )}
                dir="auto"
              >
                {phase === "armed" && shadowing && laptopBar ? null : phase === "armed" &&
                  shadowing ? (
                  <span className="text-muted-foreground">{strings.pressPlayHint}</span>
                ) : phase === "armed" ? (
                  <span>
                    <span className="text-[15px]">{strings.pressPlay}</span>
                    <span className="text-muted-foreground"> · {strings.pressPlayHint}</span>
                  </span>
                ) : adPlaying ? (
                  <span className="text-muted-foreground">{strings.adPlaying}</span>
                ) : needsTap ? (
                  <button
                    type="button"
                    onClick={tapToContinue}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    <Play className="size-4" aria-hidden="true" />
                    <span dir="auto">{strings.continueNow}</span>
                  </button>
                ) : phase === "listening" && index > 0 ? (
                  <span className="text-muted-foreground">{strings.resumingSoon}</span>
                ) : null}
              </div>
            </>
          )
        )}
      </main>
      {laptopBar && phase !== "armed" && (
        <SlideAway on={slideBar} rightRoom={canEditStops && editingStops}>
          <LaptopBar
            mode={mode}
            modes={modes}
            strings={shadowCopy}
            rate={rate}
            subtitles={!hideWords}
            playing={listenPlaying}
            canPrevious={index > listRange.start}
            canNext={index + 1 < listRange.end || !flowing}
            onMode={chooseMode}
            onSlow={cycleRate}
            onSubtitles={toggleHideWords}
            onPrevious={() => jumpTo(Math.max(listRange.start, index - 1))}
            onPlayPause={listenPlayPause}
            onNext={listenNext}
            // Reading the paused sentence in Listen: the bar hears it once more (the panel has no button row then).
            onRepeat={
              laptopFit && flowing && flowTask === "say" && !listenPlaying
                ? flowListenOnce
                : undefined
            }
            repeating={flowListening}
            calm={laptopFit}
          />
        </SlideAway>
      )}
      {listenLayout && mode === "write" && (
        <WriteBar
          mode={mode}
          modes={modes}
          strings={shadowCopy}
          rate={rate}
          subtitles={!hideWords}
          playing={listenPlaying}
          canPrevious={index > listRange.start}
          canNext={index + 1 < listRange.end || phase !== "armed"}
          onMode={chooseMode}
          onSlow={cycleRate}
          onSubtitles={toggleHideWords}
          onPrevious={() => jumpTo(Math.max(listRange.start, index - 1))}
          onPlayPause={listenPlayPause}
          onNext={listenNext}
        />
      )}
      {listenLayout && mode !== "write" && (
        <ListenBar
          strings={shadowCopy}
          rate={rate}
          subtitles={!hideWords}
          playing={listenPlaying}
          repeatOn={flowing && repeatOn}
          canPrevious={index > listRange.start}
          canNext={index + 1 < listRange.end || !flowing}
          onSlow={cycleRate}
          onSubtitles={toggleHideWords}
          onPrevious={() => jumpTo(Math.max(listRange.start, index - 1))}
          onPlayPause={listenPlayPause}
          onNext={listenNext}
          onRepeat={() => (flowing ? setRepeatOn((on) => !on) : replay())}
        />
      )}
      {phoneLayout && !listenLayout && (
        <div className="shrink-0 px-4 pt-1.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="border-border bg-muted/60 mx-auto flex max-w-[440px] items-center justify-around rounded-full border px-2 py-1.5 backdrop-blur">
            {toolButtons(true)}
          </div>
        </div>
      )}
      {shadowing && transcriptOpen && (
        <TranscriptSheet
          sentences={sentences}
          from={only ? 0 : part.start}
          to={only ? sentences.length : part.end}
          current={index}
          hard={hard}
          onlyHard={only !== null}
          strings={shadowCopy}
          onJump={goTo}
          onToggleHard={toggleHard}
          onHardOnly={() =>
            playHardOnly([...hard].filter((at) => at >= part.start && at < part.end))
          }
          onAll={playAll}
          onClose={() => setTranscriptOpen(false)}
        />
      )}
      {canEditStops && editingStops && phase !== "done" && (
        <VideoStopsEditor
          videoId={lesson.id}
          sentences={sentences}
          deviceLead={deviceLead}
          offset={offset}
          onOffset={changeOffset}
          saveState={stops.state}
          saveError={stops.error}
          onSaveNow={stops.saveNow}
          current={index}
          getTime={() => controlsRef.current?.getTime()}
          onChange={setSentences}
          onTest={previewSentence}
          onClose={() => setEditingStops(false)}
        />
      )}
    </Shell>
  );
}

/**
 * Where the typed sentence sits. Below laptop width it is a plain block (nothing changes). From laptop width
 * up it takes all the height the video leaves and sets one number, `--stage-zoom`, the largest at which the
 * sentence and its translation (their font sizes are multiplied by it) still fit, so a long sentence gets a
 * smaller type and a short one a bigger type and nothing ever scrolls. It is a font size, not CSS `zoom`: the
 * typing underline is placed from the letters' measured positions, which a zoomed parent would throw off.
 * It measures again when the sentence or the window changes.
 */
function FitArea({
  children,
  watch,
  areaRef,
  phone = false,
  compact = false,
  refit = false,
}: {
  children: ReactNode;
  watch: string;
  /** Fit again whenever the content changes size (Shadow's card in videoShadowLook grows into its result). */
  refit?: boolean;
  /** The phone layout's scrolling sentence box (see useLineFollow). */
  areaRef?: RefObject<HTMLDivElement | null>;
  /** The phone layout ("videoPlayerV2"): this box is the only thing that scrolls, the video above stays put. */
  phone?: boolean;
  /** Type on a phone: the sentence starts a little closer to the video. */
  compact?: boolean;
}) {
  const blockRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const block = blockRef.current;
    const measure = measureRef.current;
    if (!block || !measure) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    let frame = 0;

    const fit = () => {
      if (!wide.matches) {
        block.style.removeProperty("--stage-zoom");
        return;
      }
      const zoom = solveFitZoom(
        (candidate) => {
          block.style.setProperty("--stage-zoom", String(candidate));
          return measure.getBoundingClientRect().height;
        },
        block.clientHeight,
        { min: 0.5, max: 1.25 },
      );
      block.style.setProperty("--stage-zoom", String(zoom));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };

    fit();
    const observer = new ResizeObserver(schedule);
    observer.observe(block);
    if (refit) observer.observe(measure);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [watch, refit]);

  return (
    <div
      ref={(node) => {
        blockRef.current = node;
        if (areaRef) (areaRef as MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      className={cn(
        "mt-4 flex-1 lg:mt-1 lg:flex lg:min-h-0 lg:w-full lg:items-center lg:justify-center",
        phone && "mt-2 min-h-0 overflow-y-auto overscroll-contain",
        compact && "mt-1",
      )}
    >
      <div ref={measureRef} className="lg:w-full">
        {children}
      </div>
    </div>
  );
}

/**
 * "videoWriteSlide" on a laptop: the bar waits below the screen with only a thin line showing. The mouse near
 * the line (or the keyboard tabbing into the bar) slides it up; it slides away a moment after the mouse leaves,
 * so a mouse that slips off does not lose it. Off, the bar sits where it always did.
 */
function SlideAway({
  on,
  rightRoom,
  children,
}: {
  on: boolean;
  /** The Admin's stops editor is open at the right edge: the line stays centred on what is left. */
  rightRoom: boolean;
  children: ReactNode;
}) {
  if (!on) return <>{children}</>;
  return (
    <div
      className={cn(
        "group fixed inset-x-0 bottom-0 z-30 flex h-24 items-end justify-center",
        rightRoom && "lg:right-[410px]",
      )}
    >
      <div
        aria-hidden="true"
        className="bg-foreground/30 absolute bottom-3 h-1 w-24 rounded-full transition-opacity duration-200 group-focus-within:opacity-0 group-hover:opacity-0"
      />
      <div className="translate-y-full opacity-0 transition-[translate,opacity] delay-300 duration-300 ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:delay-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-0 motion-reduce:translate-y-0 motion-reduce:transition-opacity">
        {children}
      </div>
    </div>
  );
}

function Shell({
  children,
  look = false,
  fit = false,
  stage = false,
  makeRoom = false,
  phone = null,
}: {
  children: ReactNode;
  /** The "videoLaptopFit" permission, handed to the sentence boxes inside (LaptopFit). */
  fit?: boolean;
  /** The "videoShadowLook" colours: the page and its boxes in the competitor's greys (see .video-look in globals.css). */
  look?: boolean;
  stage?: boolean;
  /** The Admin's stops editor is open at the right edge (laptop and wider): the screen leaves its width free. */
  makeRoom?: boolean;
  /** The phone layout ("videoPlayerV2"): the screen is exactly the visible part, so its foot sits on the keyboard. */
  phone?: PhoneViewport | null;
}) {
  return (
    <div
      className={cn(
        "lesson-shell bg-background text-foreground flex min-h-svh flex-col",
        look && "video-look",
        // The practice screen on a laptop is one screen: exactly the window's height, nothing scrolls.
        stage && "lg:h-svh lg:overflow-hidden",
        makeRoom && "lg:pr-[410px]",
        phone && "fixed inset-x-0 min-h-0 overflow-hidden",
      )}
      style={
        phone
          ? { top: phone.offsetTop, height: phone.height ? `${phone.height}px` : "100svh" }
          : undefined
      }
    >
      <LaptopFit.Provider value={fit}>{children}</LaptopFit.Provider>
    </div>
  );
}

/** One sentence typed the Stories way: its own typing engine, remounted for every sentence (keyed by its id). */
function SentenceTyper({
  sentence,
  hideWords,
  dim,
  focusTick,
  onKeystroke,
  onMistakeWord,
  onComplete,
  editableField,
  stickyLabel,
  compact = false,
}: {
  sentence: VideoSentence;
  hideWords: boolean;
  /** Before the first play: the sentence is there but nothing is asked yet. */
  dim: boolean;
  focusTick: number;
  onKeystroke: (correct: boolean) => void;
  /** A mistyped word (normalised) and its meaning in this sentence ("" when the file has none). */
  onMistakeWord: (word: string, meaning: string) => void;
  onComplete: () => void;
  /** The typing field is not a form field (see EditableField): no autofill strip above a phone's keyboard. */
  editableField: boolean;
  /** Phone layout: the word label stays at the top of the sentence box while the lines move up under it. */
  stickyLabel: boolean;
  /** Type on a phone: a slightly lower word label, so the sentence sits a little higher. */
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const { speakWord } = useSpeech();
  const engine = useTypingEngine({
    target: sentence.en,
    resetKey: sentence.id,
    onComplete: () => onComplete(),
    onCorrectChar: () => onKeystroke(true),
    onErrorChar: () => onKeystroke(false),
    // The space after each right word is typed for the learner.
    autoSpace: true,
  });
  const { inputRef, errorIndex } = engine;

  // After the video stops, or a button was pressed, the keyboard goes back to the sentence.
  useEffect(() => {
    if (focusTick === 0) return;
    // After a click on YouTube's player the keyboard sits inside its iframe: take it back first.
    const active = document.activeElement;
    if (active instanceof HTMLIFrameElement) active.blur();
    window.focus();
    inputRef.current?.focus();
  }, [focusTick, inputRef]);

  // A word with a wrong letter is remembered once per letter hit, to be offered again at the end.
  useEffect(() => {
    if (errorIndex === null) return;
    const located = locateWordAtCharIndex(sentence.en, errorIndex);
    if (located && isMistakeWorthTracking(located.word)) {
      const word = normalizeMistakeWord(located.word);
      onMistakeWord(word, meaningInSentence(sentence, word));
    }
  }, [errorIndex, onMistakeWord, sentence]);

  const glosses = useMemo(
    () => sentence.wordTranslations.map((word) => ({ en: word.en, text: word.ar })),
    [sentence.wordTranslations],
  );
  const current = glosses[getCurrentWordIndex(sentence.en, engine.typed.length)];
  const label = current
    ? {
        en: hideWords ? "•".repeat(Math.min(current.en.length, 8)) : current.en,
        text: current.text,
      }
    : undefined;

  return (
    <div className={cn("transition-opacity", dim && "opacity-60")}>
      <div
        data-line-follow-label={stickyLabel ? "" : undefined}
        className={cn(
          "mb-1 min-h-[3.25rem] lg:flex lg:justify-center",
          stickyLabel && "bg-background sticky top-0 z-10",
          compact && "mb-0 min-h-[2.75rem]",
        )}
      >
        <CurrentWordLabel word={label} dir="rtl" />
      </div>
      <TypingText
        target={sentence.en}
        typed={engine.typed}
        letterStates={engine.letterStates}
        inputRef={inputRef}
        onChange={engine.handleChange}
        onPaste={engine.handlePaste}
        reducedMotion={reducedMotion}
        textClassName="font-serif text-[1.75rem] sm:text-[2.5rem] lg:text-[calc(3.3rem*var(--stage-zoom,1))] lg:leading-[1.2] lg:text-center lesson-sentence"
        onWordClick={(word) => speakWord(word.replace(/[^\p{L}\p{N}']/gu, ""))}
        wordTranslations={glosses}
        translationDir="rtl"
        obscureUntyped={hideWords}
        errorChar={engine.errorChar}
        autoFocus={false}
        editableField={editableField}
      />
      <p
        className="mt-4 text-lg text-[var(--lesson-subtitle)] select-none sm:text-xl lg:text-center lg:text-[calc(1.7rem*var(--stage-zoom,1))]"
        dir="rtl"
      >
        {sentence.ar}
      </p>
    </div>
  );
}

function range(from: number, to: number): number[] {
  return Array.from({ length: Math.max(0, to - from) }, (_, at) => from + at);
}

/**
 * The end of Read aloud or Listen (a part, the hard sentences or the whole video) in the typing finish
 * page's look (permission videoModeFinish): Read aloud shows the pronunciation's accuracy and the words
 * said wrong; Listen shows no accuracy, only the sentences and words heard and how much of the video is done.
 */
function ModeFinish({
  lesson,
  sentences,
  kind,
  ending,
  indices,
  progressPercent,
  readBest,
  hard,
  hardList,
  onRedoHard,
  primary,
  nextLessonId,
  nextLessonTitle,
  wordClips,
}: {
  lesson: VideoLesson;
  sentences: readonly VideoSentence[];
  kind: "read" | "listen";
  ending: { kind: "part" | "hard" | "video"; count: number };
  indices: readonly number[];
  progressPercent: number;
  readBest: ReadonlyMap<number, ReadAttempt>;
  hard: ReadonlySet<number>;
  hardList: number[];
  onRedoHard: (list: number[]) => void;
  primary?: { label: string; onClick: () => void };
  nextLessonId: string | null;
  nextLessonTitle: string | null;
  wordClips: Record<string, string>;
}) {
  // Worked out once when the page opens: a later reading must not change the numbers shown.
  const [summary] = useState(() =>
    kind === "read"
      ? readFinishSummary(sentences, indices, readBest)
      : listenFinishSummary(sentences, indices, hard),
  );
  const finishedVideo = ending.kind === "video";
  return (
    <>
      {finishedVideo && <VideoFinishRecorder videoId={lesson.id} />}
      {finishedVideo && <VideoRatingPrompt videoId={lesson.id} />}
      <VideoFinishLook
        kind={kind}
        summary={{
          accuracy: summary.accuracy ?? 0,
          sentenceMistakes: [],
          reviewWords: summary.reviewWords,
          wordsTyped: summary.words,
        }}
        cleanWords={summary.cleanWords}
        sentencesHeard={ending.count}
        barPercent={kind === "listen" ? progressPercent : undefined}
        youtubeId={lesson.youtubeId}
        nextLessonId={nextLessonId}
        nextLessonTitle={nextLessonTitle}
        primary={primary}
        redoHard={
          hardList.length > 0
            ? { count: hardList.length, onClick: () => onRedoHard(hardList) }
            : undefined
        }
        // Only words with a recorded Emma clip are asked: a word with no sound would be a silent test.
        trainingWords={buildTrainingWords(
          indices.map((at) => sentences[at]).filter((item): item is VideoSentence => !!item),
          summary.missedWords,
          undefined,
          wordClips,
        )}
        wordClips={wordClips}
      />
    </>
  );
}

function Finish({
  lesson,
  summary,
  nextLessonId,
  nextLessonTitle,
  newFinish,
  finishLook,
  glowFinish,
  wordClips,
  wordsTyped,
  count,
}: {
  lesson: VideoLesson;
  summary: Summary;
  nextLessonId: string | null;
  nextLessonTitle: string | null;
  newFinish: boolean;
  finishLook: boolean;
  glowFinish: boolean;
  wordClips: Record<string, string>;
  wordsTyped: number;
  count: number;
}) {
  const { locale } = useLocale();
  const strings = videoStrings(locale);
  // Analytics: this finish screen was reached (VIDEO_FINISHED), every time, a repeat too.
  const reportedFinish = useRef(false);
  useEffect(() => {
    if (reportedFinish.current) return;
    reportedFinish.current = true;
    trackVideoAction({
      event: "finished",
      videoId: lesson.id,
      accuracy: summary.accuracy / 100,
    }).catch(() => undefined);
  }, [lesson.id, summary.accuracy]);
  // Permission glowFinish: «لحظة التوهّج», the one finish page of every section. The target words
  // are the words mistyped here (with their meaning), else the longest words of the video.
  if (glowFinish) {
    const gs = glowStrings(locale);
    const targets =
      summary.reviewWords.length > 0
        ? summary.reviewWords
            .slice(0, 4)
            .map((word) => ({ text: word.word, meaning: word.meaning || undefined }))
        : pickTargetWords(lesson.sentences.map((sentence) => sentence.en)).map((text) => ({
            text,
          }));
    const clean = summary.sentenceMistakes.filter((mistake) => !mistake).length;
    return (
      <>
        <VideoFinishRecorder videoId={lesson.id} />
        <VideoRatingPrompt videoId={lesson.id} />
        <GlowFinish
          emblem="camera"
          title={strings.finishTitle}
          sub={`${lesson.title} · ${lesson.channel}`}
          tiles={[
            { label: gs.sentences, tone: "ice", icon: "task", value: clean, suffix: `/${count}` },
            {
              label: gs.accuracy,
              tone: "mint",
              icon: "acc",
              value: summary.accuracy,
              suffix: "%",
              best: summary.accuracy >= 90,
            },
            { label: gs.words, tone: "pink", icon: "words", value: wordsTyped },
          ]}
          words={targets.map((word) => {
            const clip = wordClips[word.text.toLowerCase()];
            return clip
              ? {
                  ...word,
                  onSay: () => {
                    void new Audio(clip).play().catch(() => undefined);
                  },
                }
              : word;
          })}
          primary={
            nextLessonId
              ? { label: strings.nextVideo, href: `/learn/video/${nextLessonId}` }
              : { label: strings.backToLibrary, href: "/learn/video" }
          }
          side={
            nextLessonId
              ? { icon: "home", label: strings.backToLibrary, href: "/learn/video" }
              : null
          }
          footer={<span>{fill(strings.videoFrom, { channel: lesson.channel })}</span>}
        />
      </>
    );
  }
  // The "videoFinishLook" permission: the finish screen in the look of the Words and Stories pages.
  if (finishLook)
    return (
      <>
        <VideoFinishRecorder videoId={lesson.id} />
        <VideoRatingPrompt videoId={lesson.id} />
        <VideoFinishLook
          summary={{
            accuracy: summary.accuracy,
            sentenceMistakes: summary.sentenceMistakes,
            reviewWords: summary.reviewWords,
            wordsTyped,
          }}
          youtubeId={lesson.youtubeId}
          nextLessonId={nextLessonId}
          nextLessonTitle={nextLessonTitle}
          // Only words with a recorded Emma clip are asked: a word with no sound would be a silent test.
          trainingWords={buildTrainingWords(
            lesson.sentences,
            summary.missedWords,
            undefined,
            wordClips,
          )}
          wordClips={wordClips}
          cleanWords={Math.max(0, wordsTyped - summary.missedWords.length)}
        />
      </>
    );
  // The "videoFinish" permission: the same recording and rating card, in the lesson finish screen's look.
  if (newFinish)
    return (
      <>
        <VideoFinishRecorder videoId={lesson.id} />
        <VideoRatingPrompt videoId={lesson.id} />
        <VideoFinishScreen
          summary={{
            accuracy: summary.accuracy,
            sentenceMistakes: summary.sentenceMistakes,
            reviewWords: summary.reviewWords,
            wordsTyped,
          }}
          youtubeId={lesson.youtubeId}
          nextLessonId={nextLessonId}
          nextLessonTitle={nextLessonTitle}
        />
      </>
    );
  return (
    <div className="flex flex-1 flex-col gap-5 pt-4">
      <VideoFinishRecorder videoId={lesson.id} />
      <VideoRatingPrompt videoId={lesson.id} />
      <div>
        <h1 className="text-2xl font-bold" dir="auto">
          {strings.finishTitle}
        </h1>
        <p className="text-muted-foreground mt-1 text-sm" dir="ltr">
          {lesson.title} · {lesson.channel}
        </p>
      </div>
      <div className="border-border/60 bg-muted/30 rounded-2xl border p-5">
        <p className="text-5xl font-bold tabular-nums">{summary.accuracy}%</p>
        <p className="text-muted-foreground mt-2" dir="auto">
          {fill(strings.accuracyLine, { percent: summary.accuracy, count })}
        </p>
        <div className="bg-muted mt-4 h-1 overflow-hidden rounded-full">
          <div className="bg-primary h-full" style={{ width: `${summary.accuracy}%` }} />
        </div>
      </div>
      {summary.words.length > 0 && (
        <div>
          <p className="text-muted-foreground mb-2 text-[13px] font-semibold" dir="auto">
            {strings.reviewWords}
          </p>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {summary.words.map((word) => (
              <span key={word} className="border-border rounded-full border px-3 py-1 text-[13px]">
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="mt-auto flex flex-col gap-3 pt-6">
        {nextLessonId && (
          <Link
            href={`/learn/video/${nextLessonId}`}
            className={cn(buttonVariants({ size: "lg" }), "w-full")}
          >
            <span dir="auto">{strings.nextVideo}</span>
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        )}
        <a
          href={watchUrl(lesson.youtubeId)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
        >
          <span dir="auto">{strings.watchFull}</span>
          <ExternalLink className="size-5" aria-hidden="true" />
        </a>
        <Link href="/learn/video" className={cn(buttonVariants({ variant: "ghost" }), "w-full")}>
          <span dir="auto">{strings.backToLibrary}</span>
        </Link>
        <p className="text-muted-foreground text-center text-xs" dir="auto">
          {fill(strings.videoFrom, { channel: lesson.channel })}
        </p>
      </div>
    </div>
  );
}
