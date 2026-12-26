"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Loader2, Volume2 } from "lucide-react";
import { useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useAudioClip } from "@/hooks/use-audio-clip";
import { useSpeech } from "@/hooks/use-speech";
import { isSpeechFailure } from "@/lib/opener/help";
import { cn } from "@/lib/utils";
import type { VoiceAudioContentType } from "@/lib/voice/voice-audio";

/**
 * Plays a sentence's pronunciation. Priority order: (1) a real recorded
 * clip (sentence.audioUrl) when one exists — never regenerated or
 * second-guessed, exactly as before Kokoro existed; (2) the lesson's
 * resolved Kokoro voice (kokoroVoiceId), resolved on demand and cached
 * server-side (see resolvePronunciationAudioAction — cache hit plays
 * immediately, a miss generates once and every learner after that gets the
 * cache hit); (3) the browser's speech synthesis (useSpeech), the original
 * fallback, now also what a failed/unavailable Kokoro resolution degrades
 * to — UNLESS `disableSpeechFallback` is set (see that prop's own doc
 * comment), in which case step (3) never happens at all. The rest of the
 * learner UI never needs to know which source was used. Renders nothing if
 * no source is available at all, so it never leaves a dead control on
 * screen.
 */
/** Imperative handle exposed via ref — see `stop`'s own doc comment below for why this exists at all. */
export interface PronunciationButtonHandle {
  /**
   * Stops this button's own clip immediately, without touching whatever
   * source it was playing from — used by BookSentenceReader to silence the
   * sentence's narration the instant the learner clicks a word for its own
   * pronunciation (see that component's `sentenceAudioRef`). Before this,
   * the two were two entirely independent Audio elements with no shared
   * "only one voice at a time" rule, so a word click while the sentence was
   * still narrating produced two clips audibly overlapping — confirmed live
   * in Books. A no-op if nothing is currently playing.
   */
  stop: () => void;
  /** Plays the sentence again from the top, exactly as a click on the button or the Shift shortcut would — Dictation's "Try again" uses it so the learner hears the audio afresh. */
  replay: () => void;
  /**
   * The lesson's «من موضعي» (permission listenFromHere): plays the sentence from
   * the word starting at `charIndex` to its end — from `seconds` into the clip
   * when the word's real start is known (word timings), else from the same share
   * of the clip as the word's share of the text. The browser voice, when it is
   * all there is, says the rest of the text from that word.
   */
  playFrom: (from: { charIndex: number; seconds?: number }) => void;
  /** Whether a clip is loading or anything is playing right now (the automatic replay waits for silence). */
  isBusy: () => boolean;
}

/** What a `headless` PronunciationButton reports about itself — see `onStatusChange`. */
export interface PronunciationStatus {
  /** False when no audio source exists at all (no clip, no voice, no speech synthesis) — the same condition under which a visible button renders nothing. */
  supported: boolean;
  /** A clip is being resolved or is still loading. */
  loading: boolean;
  /** Audio (a clip or the browser voice) is playing right now. */
  playing: boolean;
}

export interface PronunciationButtonProps {
  text: string;
  audioUrl?: string | null;
  /**
   * Seconds into the recorded clip where every play of it starts: the automatic one, Replay and
   * Shift. The day's scene passes it for a line only partly typed, so the narrator starts at the
   * words to type. Absent (every other caller): the whole clip.
   */
  startAt?: number;
  /** Fired once per successful play press, regardless of source — lets a caller record a lightweight "pronunciation was used" signal without this component knowing about analytics. */
  onPlay?: () => void;
  className?: string;
  /** When set, renders as a labeled icon+text button (e.g. Word Lists' Learn view "Replay" control) instead of the default icon-only ghost button. The click/playback/shortcut-registration logic is identical either way. */
  label?: string;
  variant?: "ghost" | "outline" | "secondary";
  size?: "icon" | "sm" | "default";
  /** Pronounce the full text once automatically, the moment `resetKey` changes — the same play logic the manual click uses, so auto-play and replay can never drift apart. */
  autoPlay?: boolean;
  /** Required when autoPlay is set — pass the sentence id, not the text, so re-renders of the same sentence never re-trigger it. */
  resetKey?: string;
  /**
   * The typing session's hidden input. Clicking this button (a real
   * `<button>`) moves DOM focus to it in Chrome/Edge on Windows, so without
   * this the very next keystroke would go nowhere and the learner would
   * have to click the sentence again to keep typing. Refocusing the input
   * right after the click closes that gap — replay and typing stay
   * independent concerns instead of replay silently pausing typing.
   */
  inputRef?: RefObject<HTMLInputElement | null>;
  /** This content's resolved voice (see resolveVoiceId) — null/undefined means no Kokoro voice applies, and behavior is identical to before this prop existed. Ignored entirely when `audioUrl` is already set. */
  kokoroVoiceId?: string | null;
  /** Required alongside kokoroVoiceId — identifies which real sentence/word to resolve audio for server-side (see resolvePronunciationAudioAction's doc comment for why this is a content reference, never raw text). */
  contentType?: VoiceAudioContentType;
  contentId?: string;
  /**
   * Books-only requirement (explicit product decision, 2026-09-11): a book's
   * sentences must only ever be heard in the one ElevenLabs voice actually
   * generated for that book — never the browser's speech synthesis, which
   * used to fill in silently (and audibly jarringly) whenever a clip briefly
   * failed to play or hadn't resolved yet. When set, every speech-synthesis
   * fallback below is skipped entirely: a resolution/playback failure is
   * silent rather than substituting a different voice. Paired with
   * useAudioClip's retry option (see the `clip` below) so a genuinely
   * transient playback error gets a couple of silent retries on the SAME
   * clip before ever giving up, rather than reaching for a fallback voice at
   * the first hiccup. Defaults to false — every other lesson type keeps the
   * original browser-speech fallback unchanged.
   */
  disableSpeechFallback?: boolean;
  /**
   * Today's words step only: a word is only ever heard in a recorded voice. The browser's speech
   * synthesis is never used for it — a word whose clip is missing or fails to play stays silent (the
   * Replay control tries it again) instead of being spoken in the browser's own, very different
   * voice. Unlike disableSpeechFallback (Books) it changes nothing else: the page-wide audio
   * element stays, and so does the rest of the playback. Defaults to false.
   */
  noBrowserVoice?: boolean;
  /**
   * Fired at the very start of every play attempt (auto-play, Replay click,
   * or a Shift-triggered replay) — before this button resolves or plays
   * anything itself. BookSentenceReader uses this to stop its own word-click
   * clip first, so a sentence that starts narrating can never overlap a word
   * pronunciation the learner just triggered. Optional; every other caller
   * simply doesn't pass it and nothing changes for them.
   */
  onBeforePlay?: () => void;
  /**
   * Fired when this sentence's own clip finishes playing on its own — Books'
   * Listen Mode (BookReadingSession) uses this to auto-advance to the next
   * sentence, reusing the exact same real narration this button already
   * autoplays rather than any new audio. Never fires for the browser-speech
   * fallback (Books always sets disableSpeechFallback, the only caller that
   * passes this) or for a caller with no audio source at all.
   */
  onEnded?: () => void;
  /**
   * Keeps all the playback behavior (auto-play, the Shift shortcut's replay,
   * the imperative handle) but draws nothing — for a caller that offers
   * replay from its own control (LessonSettings' panel) instead of this
   * button. Pair it with `onStatusChange`, since the button's own
   * loading/playing styling is gone.
   */
  headless?: boolean;
  /** Called whenever `supported`/`loading`/`playing` change (and once on mount). Optional. */
  onStatusChange?: (status: PronunciationStatus) => void;
  /**
   * Fired when EVERY existing way of hearing this sentence has failed: no clip could be found or
   * made, or the clip would not play, and then the browser's voice was not allowed or not available
   * or reported an error of its own (a cut-off utterance or one blocked until a tap is not a failure).
   * Only the opening lesson passes it (its audio-failed note); absent, nothing changes anywhere.
   */
  onAllAudioFailed?: () => void;
}

export const PronunciationButton = forwardRef<PronunciationButtonHandle, PronunciationButtonProps>(
  function PronunciationButton(
    {
      text,
      audioUrl,
      startAt,
      onPlay,
      className,
      autoPlay = false,
      resetKey,
      inputRef,
      kokoroVoiceId,
      contentType,
      contentId,
      label,
      variant = "ghost",
      size = "icon",
      disableSpeechFallback = false,
      noBrowserVoice = false,
      onBeforePlay,
      onEnded,
      headless = false,
      onStatusChange,
      onAllAudioFailed,
    },
    ref,
  ) {
    const reducedMotion = useReducedMotion() ?? false;
    // The latest callback via a ref, so the browser voice's own error handler (set when an utterance
    // starts) always reaches the current one.
    const onAllAudioFailedRef = useRef(onAllAudioFailed);
    onAllAudioFailedRef.current = onAllAudioFailed;
    const speech = useSpeech({
      onError: (error) => {
        if (isSpeechFailure(error)) onAllAudioFailedRef.current?.();
      },
    });
    const browserVoiceAllowed = !disableSpeechFallback && !noBrowserVoice;
    const { t } = useLocale();
    const {
      speedMultiplier,
      registerReplay,
      getResolvedAudio,
      registerResolvedAudio,
      resolveAudio,
    } = usePronunciationSettings();
    // Resolved once per resetKey and reused for both auto-play and every
    // subsequent replay click on the same sentence — a second resolution
    // call for content that's already resolved would just re-hit the same
    // cache row for no benefit.
    const [kokoroUrl, setKokoroUrl] = useState<string | null>(null);
    const [isResolvingKokoro, setIsResolvingKokoro] = useState(false);
    const resolvedForKeyRef = useRef<string | undefined>(undefined);
    const clip = useAudioClip(audioUrl ?? kokoroUrl, {
      ...(disableSpeechFallback ? { maxRetries: 2, retryDelayMs: 400 } : {}),
      // Books (disableSpeechFallback) keep their own audio elements; everything else shares one.
      shared: !disableSpeechFallback,
      onEnded,
    });

    // Root-cause fix for audible overlap when quickly navigating back and
    // forth between sentences in Books (e.g. sentence 3 -> back to 2 ->
    // forward to 3 again): this component fully unmounts when its sentence
    // stops being active (see BookSentenceReader's `{!readOnly && (...)}`),
    // but `playAuto`'s own `await resolveAudio(...)` — a real server round
    // trip whenever a sentence's clip isn't pre-generated yet — can still be
    // in flight at that moment. Nothing previously stopped that orphaned
    // `playAuto` call from finishing later and calling `clip.play(url)` on
    // its OWN Audio element regardless of whether this instance was still
    // mounted — confirmed live as two sentences audibly playing at once
    // (the orphaned one, resolving late, plus whichever sentence had since
    // become active). useAudioClip's own retry-invalidation (see its
    // `invalidate`) only protects a clip already past its first `play()`
    // call; it can't help here since play() itself was never reached yet.
    // `mountedRef` closes this by making both playAuto/playReplay bail out
    // immediately after their await if the component is no longer mounted.
    const mountedRef = useRef(true);
    useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
      };
    }, []);

    // The word/sentence this button is on right now, readable from a play that
    // started for an earlier one. A button that stays mounted across words
    // (Word Lists keeps one in the page header) can have a resolve still in
    // flight when the learner moves on — Server Actions run one at a time, so a
    // clip can be seconds late — and without this check that clip would play
    // when it finally arrived, saying a word that is no longer on screen (and
    // stopping the right one), and would be remembered as the new word's clip.
    const currentKeyRef = useRef(resetKey);
    currentKeyRef.current = resetKey;

    useEffect(() => {
      setKokoroUrl(null);
      setIsResolvingKokoro(false);
      resolvedForKeyRef.current = undefined;
    }, [resetKey]);

    // A pre-resolved audioUrl (page-load pre-resolution — see LessonPage) is
    // known the moment this mounts; feeding it into the shared cache too
    // means it's available under contentId for anything else that looks it
    // up this session, not just this one component instance.
    useEffect(() => {
      if (audioUrl && contentId) registerResolvedAudio(contentId, audioUrl);
      // eslint-disable-next-line react-hooks/exhaustive-deps -- only re-run when this content's own audioUrl/contentId actually changes
    }, [audioUrl, contentId]);

    /**
     * Returns a playable URL. Priority: (1) a static recorded clip; (2) this
     * component instance's own already-resolved kokoroUrl; (3) the shared,
     * session-wide resolved-audio cache (see PronunciationSettingsProvider) —
     * a synchronous hit here means this exact sentence/word was already
     * resolved earlier in the session, whether by a previous visit,
     * prefetchPronunciation having warmed it in the background while the
     * learner was on the previous sentence, or the page's own server-side
     * pre-resolution; (4) only if all three miss, resolveAudio's actual
     * on-demand round trip — the SAME function prefetchPronunciation uses, so
     * if a background prefetch for this content is still in flight, this
     * joins that existing request instead of starting a second, duplicate
     * one, rather than a raw call to resolvePronunciationAudioAction here.
     * Its result is cached automatically for every future caller. Null means
     * "fall back to speech synthesis."
     */
    async function resolvePlaybackUrl(): Promise<string | null> {
      if (audioUrl) return audioUrl;
      // Guarded by resolvedForKeyRef (not just `if (kokoroUrl)`) to close a
      // real race: on a resetKey change, the reset effect below and the
      // autoPlay effect both fire in the same commit. The reset effect's
      // setKokoroUrl(null) is only *scheduled*, not yet applied, when the
      // autoPlay effect's closure reads `kokoroUrl` moments later in that same
      // flush — so without this guard, a fresh word/sentence's very first
      // auto-play could read and play the PREVIOUS word's still-stale kokoroUrl
      // state (confirmed live: Word Lists autoplay spoke the prior word, and
      // only a manual replay click — safely after the state had actually
      // settled — played the correct one). resolvedForKeyRef, in contrast, is a
      // ref: its reset to `undefined` on line below is synchronous and already
      // visible to this same-flush read, so comparing it against the current
      // resetKey reliably tells a genuinely-current kokoroUrl apart from a
      // stale one left over from the word/sentence this button just moved on
      // from.
      if (kokoroUrl && resolvedForKeyRef.current === resetKey) return kokoroUrl;
      if (!kokoroVoiceId || !contentType || !contentId) return null;

      const shared = getResolvedAudio(contentId);
      if (shared) {
        if (mountedRef.current) setKokoroUrl(shared);
        return shared;
      }

      if (resolvedForKeyRef.current === resetKey && !kokoroUrl) return null; // already tried and failed for this content — don't hammer the server on every replay click

      resolvedForKeyRef.current = resetKey;
      if (mountedRef.current) setIsResolvingKokoro(true);
      // Books-only diagnostic (disableSpeechFallback is exclusively true
      // there today): logs how long the actual server round trip took
      // whenever it's slow enough to be audible, so a reported "this
      // sentence lagged" can be matched to real numbers in the browser
      // console instead of guessed at — this is the one client→server
      // round trip in the whole playback path that current code can't
      // shorten further (see fetchSectionAfterAction/uploadVoiceClip's own
      // fixes for the two causes already found and closed this way).
      const startedAt = disableSpeechFallback ? performance.now() : 0;
      try {
        const url = await resolveAudio({ contentType, contentId, voiceId: kokoroVoiceId });
        if (disableSpeechFallback) {
          const elapsedMs = Math.round(performance.now() - startedAt);
          if (elapsedMs > 250) {
            console.debug(
              `[book-audio] slow resolve (${elapsedMs}ms) for ${contentId}${url ? "" : " — no cached clip found"}`,
            );
          }
        }
        // Only the word still on screen keeps what it found (see currentKeyRef).
        if (url && mountedRef.current && currentKeyRef.current === resetKey) setKokoroUrl(url);
        return url;
      } finally {
        if (mountedRef.current && currentKeyRef.current === resetKey) setIsResolvingKokoro(false);
      }
    }

    // Every switch to the browser's own voice says why, in the console: it is
    // the one thing a learner hears as "the wrong voice", and without a reason
    // on record there is no telling a missing clip from a failed one.
    function warnBrowserVoiceFallback(reason: string) {
      console.warn(`[pronunciation] using the browser voice for "${text}": ${reason}`, {
        contentType: contentType ?? null,
        contentId: contentId ?? null,
        voiceId: kokoroVoiceId ?? null,
        hadClipUrl: Boolean(audioUrl),
      });
    }

    async function playAuto() {
      onBeforePlay?.();
      const url = await resolvePlaybackUrl();
      if (!mountedRef.current || currentKeyRef.current !== resetKey) return;
      if (url) {
        clip.play(url, speedMultiplier, undefined, startAt ? { seconds: startAt } : undefined);
      } else {
        if (browserVoiceAllowed) {
          warnBrowserVoiceFallback("no clip could be found or made for it");
          speech.speakSentence(text, speedMultiplier);
        }
        // Neither a clip nor the browser voice can be used here: every way has failed.
        if (!browserVoiceAllowed || !speech.isSupported) onAllAudioFailed?.();
      }
      onPlay?.();
    }

    async function playReplay() {
      onBeforePlay?.();
      const url = await resolvePlaybackUrl();
      if (!mountedRef.current || currentKeyRef.current !== resetKey) return;
      if (url) {
        clip.play(url, speedMultiplier, undefined, startAt ? { seconds: startAt } : undefined);
      } else {
        if (browserVoiceAllowed) {
          warnBrowserVoiceFallback("no clip could be found or made for it");
          speech.replaySentence(text, speedMultiplier);
        }
        if (!browserVoiceAllowed || !speech.isSupported) onAllAudioFailed?.();
      }
      onPlay?.();
    }

    async function playFrom(from: { charIndex: number; seconds?: number }) {
      if (from.charIndex <= 0) {
        await playReplay();
        return;
      }
      onBeforePlay?.();
      const url = await resolvePlaybackUrl();
      if (!mountedRef.current || currentKeyRef.current !== resetKey) return;
      if (url) {
        clip.play(
          url,
          speedMultiplier,
          undefined,
          from.seconds !== undefined
            ? { seconds: from.seconds }
            : { fraction: from.charIndex / Math.max(1, text.length) },
        );
      } else if (browserVoiceAllowed) {
        speech.replaySentence(text.slice(from.charIndex), speedMultiplier);
      }
      onPlay?.();
    }
    const playFromRef = useRef(playFrom);
    playFromRef.current = playFrom;
    const busyRef = useRef(false);

    // Keeps the global Shift shortcut (see PronunciationSettingsProvider)
    // replaying whichever sentence/word this button instance represents, at
    // whatever speed is currently selected — always reads the latest
    // playReplay via the ref rather than re-registering on every render, so
    // this effect only needs to run once per mount/unmount (each new
    // sentence/word is a fresh PronunciationButton instance — see the
    // `key={sentence.id}` / `key={word.id}` on their parents).
    const playReplayRef = useRef(playReplay);
    playReplayRef.current = playReplay;
    useEffect(
      () =>
        registerReplay(() => {
          void playReplayRef.current();
        }),
      [registerReplay],
    );

    // If the recorded/resolved clip fails, fall back to speech synthesis. Every click
    // starts a fresh Audio element (see useAudioClip), so status always
    // passes back through "loading" first — this fires again on every
    // subsequent replay attempt, not just the first, so a permanently broken
    // clip never leaves the learner without pronunciation. Skipped entirely
    // when disableSpeechFallback is set (Books) — useAudioClip's own retries
    // (see the `clip` above) already got a couple of silent shots at the SAME
    // clip first, so reaching "error" here means genuinely giving up rather
    // than substituting a different voice.
    useEffect(() => {
      if (clip.status === "error" && browserVoiceAllowed) {
        warnBrowserVoiceFallback("its clip failed to play (see the [audio] line above)");
        speech.speakSentence(text);
      }
      // The clip would not play and the browser voice cannot be used either: every way has failed.
      if (clip.status === "error" && (!browserVoiceAllowed || !speech.isSupported)) {
        onAllAudioFailed?.();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps -- only re-run when the clip's own status changes
    }, [clip.status]);

    useImperativeHandle(
      ref,
      () => ({
        stop: () => clip.stop(),
        replay: () => void playReplayRef.current(),
        playFrom: (from) => void playFromRef.current(from),
        isBusy: () => busyRef.current,
      }),
      [clip],
    );

    // Guards against React Strict Mode's dev-only double-invoke of effects
    // (mount → cleanup → mount again), which would otherwise call playAuto()
    // twice in a row for the same resetKey. Tracking the last-played key in a
    // ref — set synchronously, before speech even starts — means the second
    // invocation sees it's already played this key and no-ops, regardless of
    // how fast the two invocations fire.
    const lastPlayedKeyRef = useRef<string | undefined>(undefined);
    useEffect(() => {
      if (!autoPlay || resetKey === undefined) return;
      if (lastPlayedKeyRef.current === resetKey) return;
      // Neither a recorded clip nor a Kokoro voice depends on browser voices
      // at all — only the speech-synthesis fallback (no audioUrl AND no
      // kokoroVoiceId) needs to wait for the voice list to settle (see
      // useSpeech's voicesReady doc comment — speaking before Chrome has
      // resolved any voices is a known way for speak() to silently do
      // nothing). Gating on voicesReady even when Kokoro will actually serve
      // the audio was a real bug: it added up to ~1s of pure waiting (see
      // useSpeech's 1000ms fallback timer) before the cache/generation
      // pipeline even started, for content that was never going to touch
      // speech synthesis in the first place. This effect re-runs once
      // voicesReady flips true, so nothing is lost while waiting; the ref is
      // only set once playback actually starts, not while still waiting.
      if (!audioUrl && !kokoroVoiceId && !speech.voicesReady) return;
      lastPlayedKeyRef.current = resetKey;
      void playAuto();
      // eslint-disable-next-line react-hooks/exhaustive-deps -- fire exactly once per resetKey change (plus once more if voicesReady flips true mid-wait), not on every prop change
    }, [autoPlay, resetKey, audioUrl, kokoroVoiceId, speech.voicesReady]);

    const hasAudioSource = Boolean(audioUrl) || Boolean(kokoroVoiceId);
    const isSupported = hasAudioSource || (browserVoiceAllowed && speech.isSupported);
    const isLoading = clip.status === "loading" || isResolvingKokoro;
    const isPlaying = clip.status === "playing" || speech.isSpeaking;
    busyRef.current = isLoading || isPlaying;

    // Latest callback via a ref so a caller passing an inline function never
    // re-runs the effect below on every render — only a real status change does.
    const onStatusChangeRef = useRef(onStatusChange);
    onStatusChangeRef.current = onStatusChange;
    useEffect(() => {
      onStatusChangeRef.current?.({
        supported: isSupported,
        loading: isLoading,
        playing: isPlaying,
      });
    }, [isSupported, isLoading, isPlaying]);

    if (!isSupported || headless) return null;

    function handleClick() {
      void playReplay();
      // Give the browser's own post-click focus handling a chance to land on
      // this button first, then take focus back — a same-tick refocus can
      // otherwise be clobbered by the click's default focus behavior.
      requestAnimationFrame(() => inputRef?.current?.focus());
    }

    return (
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={handleClick}
        // Only guards the new on-demand-generation path — a clip already
        // loading from a static audioUrl stays clickable exactly as before,
        // since that repeat-click behavior was never a problem this needed
        // to solve.
        disabled={isResolvingKokoro}
        aria-label={
          label ? undefined : isPlaying ? t.pronunciation.replayLabel : t.pronunciation.playLabel
        }
        className={cn(
          "text-muted-foreground shrink-0",
          isPlaying && "text-[var(--lesson-icon)]",
          className,
        )}
      >
        {isLoading ? (
          <Loader2
            className={cn(size === "icon" ? "size-5" : "size-4", !reducedMotion && "animate-spin")}
            aria-hidden="true"
          />
        ) : (
          <Volume2
            className={cn(
              size === "icon" ? "size-5" : "size-4",
              isPlaying && !reducedMotion && "animate-pulse",
            )}
            aria-hidden="true"
          />
        )}
        {label && <span>{label}</span>}
      </Button>
    );
  },
);

PronunciationButton.displayName = "PronunciationButton";
