"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Keyboard,
  KeyboardOff,
  Loader2,
  Rabbit,
  Settings,
  Snail,
  Turtle,
  Volume2,
} from "lucide-react";

import {
  PronunciationButton,
  type PronunciationButtonHandle,
  type PronunciationButtonProps,
  type PronunciationStatus,
} from "@/components/learning/pronunciation-button";
import {
  PRONUNCIATION_SPEED_STEPS,
  usePronunciationSettings,
} from "@/components/providers/pronunciation-settings-provider";
import { usePhoneToolsLead } from "@/components/learning/phone-tools-lead";
import { LaptopLessonSettings, LaptopThree } from "@/components/laptop-visual/lesson/settings";
import { PvIcon } from "@/components/phone-visual/icons";
import { usePhoneLesson } from "@/components/phone-visual/lesson/context";
import phoneRowStyles from "@/components/phone-visual/lesson/lesson.module.css";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useKeySoundMuted } from "@/hooks/use-key-sound-muted";
import { useKeySoundTone } from "@/hooks/use-key-sound-tone";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { LEARNER_SOUND_TONES, isLearnerSoundTone } from "@/lib/typing-sound-packs";
import type { LearnerSoundTone } from "@/lib/typing-sound-packs";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { cn } from "@/lib/utils";

const SPEED_ICONS = [Rabbit, Turtle, Snail];

/**
 * The one control a lesson shows for everything about sound, in place of the
 * three separate buttons it used to (typing-sound mute, voice speed, replay):
 * a single settings button that opens a small panel, one row per option, each
 * with a title and a one-line explanation —
 *
 *  - Voice speed: Normal / Slow / Very slow (PronunciationSettingsProvider;
 *    a change replays the sentence at the new speed right away).
 *  - Replay the audio: plays the sentence again (and says the Shift shortcut
 *    does the same, wherever that shortcut is wired up).
 *  - Typing sounds: an on/off switch for the per-keystroke click
 *    (useKeySoundMuted), same as the old keyboard button, and — while it is
 *    on — a pick of three classic tones (useKeySoundTone). Choosing one plays
 *    it once so the learner hears what they are picking, and the choice stays
 *    until they pick another.
 *
 * Rows whose feature isn't available are left out rather than shown dead:
 * speed outside a PronunciationSettingsProvider (the Admin content preview),
 * typing sounds when the admin has keystroke sounds off or at volume 0, replay
 * when the sentence has no audio source at all. With no row left the button
 * itself is not drawn.
 *
 * It also owns the lesson's PronunciationButton — mounted `headless`, so the
 * sentence still auto-plays, still registers for the Shift shortcut and for
 * the speed-change replay, but the visible speaker button is gone. Its
 * status feeds the settings button (a small pulse while audio plays) and the
 * replay row (spinner/pulse).
 *
 * Pressing anything here must not leave the learner having to click the
 * sentence again to keep typing, so mouse presses never take focus from the
 * typing input (the same approach every control beside the sentence already
 * used) — a learner can change a setting and carry on typing with the panel
 * still open. The panel closes on Escape, on a press outside it, or when the
 * button is pressed again. Opened from the keyboard, focus moves into the
 * panel instead, and Escape hands it back to the button.
 */
export const LessonSettings = forwardRef<
  PronunciationButtonHandle,
  Omit<PronunciationButtonProps, "className" | "label" | "variant" | "size" | "headless"> & {
    className?: string;
    /** Whether a touch screen gets its own big replay button here. A screen with its own replay controls (the day's scene) leaves it out. */
    touchReplay?: boolean;
    /** Only a sound button, visible on every screen (the opening lesson's «مشهدك»): no speed, no settings. */
    minimal?: boolean;
    /** Permission phoneVisual on a phone: the settings button alone. The speed moves into the panel, and the replay button is the screen's own. */
    compact?: boolean;
    /**
     * Permission listenFromHere: a «من موضعي» button beside the others (plays the
     * sentence from the word being typed) and a settings row that turns the
     * automatic replay after a pause on or off. Absent: nothing changes.
     */
    fromHere?: { onPress: () => void; autoResume: boolean; onToggleAutoResume: () => void };
    /** Told when the sentence's own voice starts and stops (permission lessonLook lights the word it is on). */
    onPlaying?: (playing: boolean) => void;
  }
>(function LessonSettings(
  {
    inputRef,
    className,
    touchReplay = true,
    minimal = false,
    compact: compactProp = false,
    fromHere,
    onPlaying,
    ...pronunciation
  },
  ref,
) {
  // Permission phoneVisual, in the lesson's row above a phone's keyboard: the replay as a pill, the
  // settings button at the row's end, and the panel opening upwards.
  const lesson = usePhoneLesson();
  // Permission laptopVisual: in the line above the sentence, with its own button and window (LaptopLessonSettings).
  const laptop = lesson?.slot && lesson.wide ? lesson.laptop : null;
  const phoneRow = Boolean(lesson?.slot) && !laptop;
  const compact = compactProp || phoneRow;
  const { t, dir, locale } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;
  const { isActive, speedIndex, setSpeed } = usePronunciationSettings();
  const soundSettings = useTypingSoundSettings();
  const { muted, toggle: toggleMuted } = useKeySoundMuted();
  const { tone, setTone } = useKeySoundTone();
  // Its own instance, only ever asked to play the sample when a tone is picked
  // (named explicitly, so it doesn't matter which pack the lesson itself uses).
  const tonePreview = useTypingSound({
    enabled: true,
    volume: soundSettings.volume,
    keystrokesMuted: false,
  });

  const phoneUx = useFeatures().rollouts.mobilePhoneUx;
  const phoneToolsLead = usePhoneToolsLead();
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<PronunciationStatus>({
    supported: true,
    loading: false,
    playing: false,
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pronunciationRef = useRef<PronunciationButtonHandle>(null);
  // A laptop's lesson moves this into the line on top right after the first paint, which mounts it anew:
  // only the one that stays may start the sentence by itself, or it is heard starting twice.
  const [settled, setSettled] = useState(false);
  useEffect(() => setSettled(true), []);
  const autoPlay = pronunciation.autoPlay && (settled || !lesson?.laptop);
  // The same handle the visible PronunciationButton used to expose (see
  // Dictation's stop-on-type and replay-on-retry), passed straight through.
  useImperativeHandle(
    ref,
    () => ({
      stop: () => pronunciationRef.current?.stop(),
      replay: () => pronunciationRef.current?.replay(),
      playFrom: (from) => pronunciationRef.current?.playFrom(from),
      isBusy: () => pronunciationRef.current?.isBusy() ?? false,
    }),
    [],
  );

  const onPlayingRef = useRef(onPlaying);
  onPlayingRef.current = onPlaying;
  useEffect(() => onPlayingRef.current?.(status.playing), [status.playing]);
  useEffect(() => () => onPlayingRef.current?.(false), []);

  const showSpeed = isActive && !minimal;
  const showReplay = status.supported;
  const showKeySounds = soundSettings.enabled && soundSettings.volume > 0;
  const showAutoResume = Boolean(fromHere) && showReplay && !minimal;
  const hasAnyRow = !minimal && (showSpeed || showReplay || showKeySounds || showAutoResume);
  const audioBusy = status.loading || status.playing;

  // Closes on a press anywhere outside, and on Escape. Escape is only
  // consumed while the panel is open, so it never interferes with anything
  // else when it isn't.
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current?.contains(event.target as Node)) return;
      setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      if (panelRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      else inputRef?.current?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, inputRef]);

  // Keeps DOM focus where it is on a mouse press (the typing input), see the
  // doc comment above. Keyboard focus (Tab) is unaffected.
  function keepInputFocus(event: MouseEvent) {
    event.preventDefault();
  }

  function handleToggle(event: MouseEvent<HTMLButtonElement>) {
    const opening = !isOpen;
    setIsOpen(opening);
    // detail is 0 for a click made from the keyboard (Enter/Space): that
    // learner is heading into the panel, not back to typing.
    const fromKeyboard = event.detail === 0;
    if (opening && fromKeyboard) {
      window.requestAnimationFrame(() => panelRef.current?.querySelector("button")?.focus());
    } else {
      inputRef?.current?.focus();
    }
  }

  function handleReplay() {
    pronunciationRef.current?.replay();
    inputRef?.current?.focus();
  }

  function handleSpeed(index: number) {
    setSpeed(index);
    inputRef?.current?.focus();
  }

  function handleKeySounds() {
    toggleMuted();
    inputRef?.current?.focus();
  }

  function handleTone(next: LearnerSoundTone) {
    setTone(next);
    tonePreview.play("letter", next);
    inputRef?.current?.focus();
  }

  const SpeedIcon = SPEED_ICONS[speedIndex] ?? Rabbit;
  const speedOptions = [
    { value: 0, label: t.pronunciation.normalSpeed },
    { value: 1, label: t.pronunciation.slow },
    { value: 2, label: t.pronunciation.verySlow },
  ];
  const toneOptions = LEARNER_SOUND_TONES.map((value) => ({
    value,
    label: t.lessonSettings.keySoundsTones[value],
  }));
  // Until the learner picks, they hear the sound the app is set to — shown as
  // selected when it is one of the three on offer.
  const selectedTone =
    tone ?? (isLearnerSoundTone(soundSettings.soundPack) ? soundSettings.soundPack : null);

  if (laptop && !minimal)
    return (
      <div ref={rootRef} className="contents">
        <PronunciationButton
          {...pronunciation}
          autoPlay={autoPlay}
          ref={pronunciationRef}
          inputRef={inputRef}
          headless
          onStatusChange={setStatus}
        />
        <LaptopLessonSettings
          lesson={laptop}
          isOpen={isOpen}
          panelRef={panelRef}
          triggerRef={triggerRef}
          keepInputFocus={keepInputFocus}
          onToggle={handleToggle}
          onClose={() => {
            setIsOpen(false);
            inputRef?.current?.focus();
          }}
          busy={audioBusy}
          reducedMotion={reducedMotion}
          replay={
            showReplay ? { onPress: handleReplay, loading: status.loading, shift: isActive } : null
          }
          fromHere={
            fromHere && showReplay
              ? {
                  onPress: () => {
                    fromHere.onPress();
                    inputRef?.current?.focus();
                  },
                  autoResume: fromHere.autoResume,
                  onToggleAutoResume: () => {
                    fromHere.onToggleAutoResume();
                    inputRef?.current?.focus();
                  },
                }
              : null
          }
          speed={
            showSpeed
              ? {
                  label: t.lessonSettings.speedTitle,
                  options: speedOptions,
                  value: speedIndex,
                  onChange: handleSpeed,
                }
              : null
          }
          keySounds={
            showKeySounds
              ? {
                  on: !muted,
                  onToggle: handleKeySounds,
                  tones: (
                    <LaptopThree
                      label={t.lessonSettings.keySoundsToneLabel}
                      options={toneOptions}
                      value={selectedTone}
                      onChange={handleTone}
                    />
                  ),
                }
              : null
          }
        />
      </div>
    );

  return (
    <div
      ref={rootRef}
      className={cn(phoneRow ? "contents" : "relative flex shrink-0 items-center gap-2", className)}
    >
      <PronunciationButton
        {...pronunciation}
        autoPlay={autoPlay}
        ref={pronunciationRef}
        inputRef={inputRef}
        headless
        onStatusChange={setStatus}
      />

      {phoneRow && showReplay && (
        <button
          type="button"
          className={phoneRowStyles.tool}
          onMouseDown={keepInputFocus}
          onClick={handleReplay}
          disabled={status.loading}
        >
          <PvIcon name="replay" size={18} width={2} />
          <span dir={locale === "ar" ? "rtl" : "ltr"}>
            {phoneVisualStrings(locale).lesson.replay}
          </span>
        </button>
      )}

      {/* Touch devices have no Shift key, so the replay and speed controls live
          on the screen itself (one tap each) instead of behind the gear. Fine
          pointers keep the original gear-only layout. */}
      {showReplay && !compact && (touchReplay || minimal) && (
        <button
          type="button"
          onMouseDown={keepInputFocus}
          onClick={handleReplay}
          disabled={status.loading}
          aria-label={t.lessonSettings.replayTitle}
          title={t.lessonSettings.replayTitle}
          className={cn(
            "hidden size-14 shrink-0 items-center justify-center rounded-full bg-[var(--lesson-secondary)] text-[var(--lesson-icon)] shadow-sm transition-[transform,opacity] outline-none active:scale-95 disabled:opacity-60 pointer-coarse:flex",
            phoneUx && "max-md:size-11",
            minimal && "flex size-11",
          )}
        >
          {status.loading ? (
            <Loader2
              className={cn("size-6", !reducedMotion && "animate-spin")}
              aria-hidden="true"
            />
          ) : (
            <Volume2
              className={cn("size-6", status.playing && !reducedMotion && "animate-pulse")}
              aria-hidden="true"
            />
          )}
        </button>
      )}
      {fromHere && showReplay && !minimal && !compact && (
        <button
          type="button"
          onMouseDown={keepInputFocus}
          onClick={() => {
            fromHere.onPress();
            inputRef?.current?.focus();
          }}
          disabled={status.loading}
          aria-label={t.lessonSettings.fromHereTitle}
          title={t.lessonSettings.fromHereTitle}
          className={cn(
            "border-border/60 bg-background/85 text-muted-foreground flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-semibold shadow-sm backdrop-blur-md outline-none disabled:opacity-60",
            "hover:border-border hover:text-foreground transition-[transform,color,border-color] duration-200 active:scale-[0.97]",
            "focus-visible:ring-ring focus-visible:ring-2",
            "pointer-coarse:size-14 pointer-coarse:rounded-full pointer-coarse:border-0 pointer-coarse:bg-[var(--lesson-secondary)] pointer-coarse:px-0 pointer-coarse:text-[var(--lesson-icon)]",
            phoneUx && "max-md:pointer-coarse:size-11",
          )}
        >
          <FromHereIcon className="size-4 pointer-coarse:size-6" />
          <span className="pointer-coarse:hidden" dir={dir}>
            {t.lessonSettings.fromHereLabel}
          </span>
        </button>
      )}
      {showSpeed && !compact && (
        <button
          type="button"
          onMouseDown={keepInputFocus}
          onClick={() => handleSpeed((speedIndex + 1) % PRONUNCIATION_SPEED_STEPS.length)}
          aria-label={`${t.lessonSettings.speedTitle}: ${speedOptions[speedIndex]?.label}`}
          title={t.lessonSettings.speedTitle}
          dir="ltr"
          className={cn(
            "hidden h-12 min-w-14 shrink-0 items-center justify-center gap-1 rounded-full border border-[var(--lesson-primary)]/40 px-3 text-sm font-bold text-[var(--lesson-icon)] tabular-nums outline-none active:scale-95 pointer-coarse:flex",
            phoneUx && "max-md:h-11",
          )}
        >
          <SpeedIcon className="size-4" aria-hidden="true" />
          {PRONUNCIATION_SPEED_STEPS[speedIndex]?.multiplier}×
        </button>
      )}

      {phoneUx && phoneToolsLead && !minimal && !compact && (
        <div className="md:hidden">{phoneToolsLead}</div>
      )}

      {hasAnyRow && (
        <button
          ref={triggerRef}
          type="button"
          onMouseDown={keepInputFocus}
          onClick={handleToggle}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={t.lessonSettings.buttonLabel}
          title={t.lessonSettings.buttonLabel}
          className={cn(
            phoneRow && phoneRowStyles.gear,
            "border-border/60 bg-background/85 text-muted-foreground relative flex size-9 shrink-0 items-center justify-center rounded-lg border shadow-sm backdrop-blur-md pointer-coarse:size-12",
            phoneUx && "max-md:size-11 max-md:pointer-coarse:size-11",
            !showKeySounds && !showAutoResume && !compact && "pointer-coarse:hidden",
            compact && "border-0 bg-transparent shadow-none backdrop-blur-none",
            "transition-[transform,box-shadow,border-color,color] duration-200 ease-out",
            "hover:border-border hover:text-foreground hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.97]",
            "focus-visible:ring-ring focus-visible:ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            isOpen && "border-[var(--lesson-primary)]/60 text-[var(--lesson-icon)]",
          )}
        >
          {phoneRow ? (
            <PvIcon name="gear" size={22} />
          ) : (
            <Settings
              className={cn(
                "size-[18px] transition-transform duration-300 ease-out",
                isOpen && "rotate-45",
              )}
              aria-hidden="true"
            />
          )}
          {/* The old speaker button's "something is playing" cue, kept as a
              small corner dot now that the speaker itself lives in the panel. */}
          {audioBusy && !phoneRow && (
            <span aria-hidden="true" className="absolute -end-1 -top-1 flex size-2.5">
              <span
                className={cn(
                  "absolute inline-flex size-full rounded-full bg-[var(--lesson-primary)] opacity-60",
                  !reducedMotion && "animate-ping",
                )}
              />
              <span className="relative inline-flex size-2.5 rounded-full bg-[var(--lesson-primary)]" />
            </span>
          )}
        </button>
      )}

      <AnimatePresence>
        {isOpen && hasAnyRow && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-label={t.lessonSettings.title}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onMouseDown={keepInputFocus}
            // A fixed width capped to the viewport; anchored to the button's
            // right edge and growing leftward, where there is always room
            // (the controls sit at the right end of the sentence column).
            className={cn(
              "border-border bg-card text-card-foreground absolute z-50 w-[21rem] max-w-[calc(100vw-1.5rem)] rounded-2xl border p-1.5 shadow-2xl",
              phoneRow
                ? "right-2 bottom-full mb-1 max-h-[calc(var(--app-h,100svh)-72px)] origin-bottom-right overflow-y-auto"
                : "top-full right-0 mt-2 origin-top-right",
            )}
          >
            <div dir={dir}>
              <p className="text-muted-foreground px-3 pt-2 pb-1 text-xs font-semibold tracking-wide uppercase">
                {t.lessonSettings.title}
              </p>

              <div className="divide-border/60 flex flex-col divide-y">
                {showSpeed && (
                  <SettingRow
                    className={compact ? undefined : "pointer-coarse:hidden"}
                    icon={<SpeedIcon className="size-[18px]" aria-hidden="true" />}
                    title={t.lessonSettings.speedTitle}
                    description={t.lessonSettings.speedDescription}
                  >
                    <ChoiceGroup
                      label={t.lessonSettings.speedTitle}
                      options={speedOptions}
                      value={speedIndex}
                      onChange={handleSpeed}
                      reducedMotion={reducedMotion}
                    />
                  </SettingRow>
                )}

                {showReplay && (
                  <SettingRow
                    className="pointer-coarse:hidden"
                    icon={<Volume2 className="size-[18px]" aria-hidden="true" />}
                    title={t.lessonSettings.replayTitle}
                    description={
                      isActive
                        ? t.lessonSettings.replayDescriptionShift
                        : t.lessonSettings.replayDescription
                    }
                    action={
                      <button
                        type="button"
                        onClick={handleReplay}
                        disabled={status.loading}
                        className="focus-visible:ring-ring flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--lesson-secondary)] px-3 text-sm font-semibold text-[var(--lesson-icon)] transition-[transform,opacity] outline-none hover:opacity-90 focus-visible:ring-2 active:scale-[0.96] disabled:opacity-60"
                      >
                        {status.loading ? (
                          <Loader2
                            className={cn("size-4", !reducedMotion && "animate-spin")}
                            aria-hidden="true"
                          />
                        ) : (
                          <Volume2
                            className={cn(
                              "size-4",
                              status.playing && !reducedMotion && "animate-pulse",
                            )}
                            aria-hidden="true"
                          />
                        )}
                        {t.lessonSettings.replayAction}
                      </button>
                    }
                  />
                )}

                {showAutoResume && fromHere && (
                  <SettingRow
                    icon={<FromHereIcon className="size-[18px]" />}
                    title={t.lessonSettings.autoResumeTitle}
                    description={t.lessonSettings.autoResumeDescription}
                    action={
                      <button
                        type="button"
                        role="switch"
                        aria-checked={fromHere.autoResume}
                        aria-label={t.lessonSettings.autoResumeTitle}
                        onClick={() => {
                          fromHere.onToggleAutoResume();
                          inputRef?.current?.focus();
                        }}
                        className={cn(
                          "focus-visible:ring-ring relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 outline-none before:absolute before:-inset-3 before:content-[''] focus-visible:ring-2",
                          fromHere.autoResume ? "bg-[var(--lesson-primary)]" : "bg-foreground/25",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all duration-200",
                            fromHere.autoResume ? "left-[22px]" : "left-0.5",
                          )}
                        />
                      </button>
                    }
                  />
                )}

                {showKeySounds && (
                  <SettingRow
                    icon={
                      muted ? (
                        <KeyboardOff className="size-[18px]" aria-hidden="true" />
                      ) : (
                        <Keyboard className="size-[18px]" aria-hidden="true" />
                      )
                    }
                    title={t.lessonSettings.keySoundsTitle}
                    description={t.lessonSettings.keySoundsDescription}
                    action={
                      <button
                        type="button"
                        role="switch"
                        aria-checked={!muted}
                        aria-label={t.lessonSettings.keySoundsTitle}
                        onClick={handleKeySounds}
                        className={cn(
                          "focus-visible:ring-ring relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 outline-none before:absolute before:-inset-3 before:content-[''] focus-visible:ring-2",
                          muted ? "bg-foreground/25" : "bg-[var(--lesson-primary)]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all duration-200",
                            muted ? "left-0.5" : "left-[22px]",
                          )}
                        />
                      </button>
                    }
                  >
                    {/* The tone only matters while the sound is on, so the picker
                        folds away with the switch rather than sitting dead. */}
                    <AnimatePresence initial={false}>
                      {!muted && (
                        <motion.div
                          key="tones"
                          initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                          exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <ChoiceGroup
                            label={t.lessonSettings.keySoundsToneLabel}
                            options={toneOptions}
                            value={selectedTone}
                            onChange={handleTone}
                            reducedMotion={reducedMotion}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SettingRow>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

/** «من موضعي»: a bar (where you are) and a play triangle after it — the approved mock-up's icon. */
function FromHereIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 5v14" />
      <path d="M10 6l9 6-9 6z" fill="currentColor" />
    </svg>
  );
}

/**
 * A short list of choices (voice speed, typing-sound tone) as one row of
 * equal pills: plain text, with the selected one filled in the lesson's soft
 * brand tint and ringed in its brand color. The fill slides to the new choice
 * (not at all under reduced motion). Needs no icons or captions — the label is
 * the whole option — which keeps three choices readable at a glance in the
 * panel's narrow width, in any of the four languages.
 */
function ChoiceGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  reducedMotion,
}: {
  label: string;
  options: { value: T; label: string }[];
  /** null = none of the options is selected (e.g. the app plays a sound that isn't on offer). */
  value: T | null;
  onChange: (value: T) => void;
  reducedMotion: boolean;
}) {
  const indicatorId = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="border-border/60 bg-muted/40 mt-3 grid grid-cols-3 gap-1 rounded-xl border p-1"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "focus-visible:ring-ring relative h-9 min-w-0 rounded-lg px-2 text-sm transition-colors outline-none focus-visible:ring-2",
              selected
                ? "font-semibold text-[var(--lesson-icon)]"
                : "text-muted-foreground hover:text-foreground font-medium",
            )}
          >
            {selected && (
              <motion.span
                layoutId={indicatorId}
                aria-hidden="true"
                transition={
                  reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 40 }
                }
                className="absolute inset-0 rounded-lg bg-[var(--lesson-secondary)] ring-1 ring-[var(--lesson-primary)]/40"
              />
            )}
            <span className="relative block truncate">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** One row of the panel: a round icon, a title with its one-line explanation, and (optionally) a control at the end — or, for a row that needs more room, `children` beneath the text. */
function SettingRow({
  className,
  icon,
  title,
  description,
  action,
  children,
}: {
  className?: string;
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={cn("p-3", className)}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--lesson-secondary)] text-[var(--lesson-icon)]">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-foreground text-sm leading-tight font-semibold">{title}</p>
          <p className="text-muted-foreground mt-1 text-xs leading-snug">{description}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
