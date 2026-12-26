"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Bell } from "lucide-react";

import { UpgradeModal, startUpgradeModalLoad } from "@/components/billing/upgrade-modal";
import type { UpgradeModalRequest } from "@/components/billing/upgrade-modal";
import {
  GuessEnvelope,
  OpeningEnvelope,
  type EnvelopeStep,
  type OpeningStep,
} from "@/components/passages/guess-envelope";
import envelopeStyles from "@/components/passages/guess-envelope.module.css";
import type { EpisodeSale } from "@/components/passages/series-stage-props";
import styles from "@/components/passages/series-stage.module.css";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { BlockedHelp } from "@/components/push-ask/blocked-help";
import { PullCord } from "@/components/push-ask/pull-cord";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import type { GuessOption, SeriesGuess } from "@/data/passages/series-guesses";
import {
  ENVELOPE_LOUDNESS,
  loadEnvelopeSounds,
  playEnvelopeSound,
  type EnvelopeMove,
} from "@/lib/passages/envelope-sound";
import { countdown, readGuess, writeGuess } from "@/lib/passages/series-guess";
import { todayLocalISODate } from "@/lib/progress/streak";
import {
  recordEpisodeLockShownAction,
  recordSeriesGuessAction,
  setSeriesReminderAction,
} from "@/lib/passages/series-guess-actions";
import { EPISODE_LOCK_SOURCE, GO_ON_SOURCE } from "@/lib/premium-strip/source";
import { guessStrings } from "@/lib/passages/series-guess-strings";
import { episodeTone } from "@/lib/passages/series-tone";
import { trackPushAskAction } from "@/lib/push/ask-actions";
import { pushAskStrings } from "@/lib/push/ask-strings";
import {
  pushPermissionState,
  subscribeAndSave,
  type PushPermissionState,
} from "@/lib/push/subscribe-and-save";
import {
  clockLabel,
  parseClock,
  reminderTimeAt,
  suggestedReminders,
} from "@/lib/session-end/reminder";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";
import { cn } from "@/lib/utils";

/**
 * «What happens next?» (permission seriesGuess): the night stage at the end of a series episode.
 * The question over the red book; the chosen guess goes straight into an envelope and is sealed;
 * then the wait: the countdown to midnight, a line of the next episode with its answer hidden, and
 * the shop's bell for a reminder. SeriesReveal is the other end: the next episode opening the guess.
 */

export interface SeasonPlace {
  title: string;
  /** Episodes finished or being read. */
  number: number;
  total: number;
}

// --- Sounds, made in the browser -------------------------------------------

function useStageSounds() {
  const enabled = useTypingSoundSettings().enabled;
  /** The envelope sounds of paper and wax (permission envelopeSound) in place of the low thump. */
  const paper = useFeatures().rollouts.envelopeSound;
  const context = useRef<AudioContext | null>(null);
  const tone = useCallback(
    (frequency: number, seconds: number, volume: number, type: OscillatorType, when: number) => {
      if (!enabled) return;
      try {
        const audio = (context.current ??= new AudioContext());
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const start = audio.currentTime + when;
        oscillator.type = type;
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(volume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(start);
        oscillator.stop(start + seconds);
      } catch {
        // No sound in this browser: the stage plays on.
      }
    },
    [enabled],
  );
  useEffect(
    () => () => {
      void context.current?.close().catch(() => {});
      context.current = null;
    },
    [],
  );
  // The paper's sounds are read in before the first tap, so each one starts with its move.
  useEffect(() => {
    if (!enabled || !paper) return;
    try {
      loadEnvelopeSounds((context.current ??= new AudioContext()));
    } catch {
      // No sound in this browser: the stage plays on.
    }
  }, [enabled, paper]);
  const move = useCallback(
    (name: EnvelopeMove) => {
      const audio = context.current;
      if (enabled && paper && audio) playEnvelopeSound(audio, name);
    },
    [enabled, paper],
  );
  return {
    paper,
    /** Called in the tap itself: a browser keeps a page silent until one. */
    wake: useCallback(() => {
      const audio = context.current;
      if (audio && audio.state !== "running") void audio.resume().catch(() => undefined);
    }, []),
    /** The card going into the envelope. */
    paperIn: useCallback(() => move("paperIn"), [move]),
    /** The flap closing, and the wax pressed when it lands, 0.8 s later. */
    close: useCallback(() => move("close"), [move]),
    /** The whole opening: the wax, the flap and the card. */
    open: useCallback(() => move("open"), [move]),
    thump: useCallback(
      (when = 0) => {
        tone(90, 0.35, 0.3, "sine", when);
        tone(55, 0.5, 0.25, "sine", when);
      },
      [tone],
    ),
    bell: useCallback(
      (loudness = 1) => {
        for (const when of [0, 0.16]) {
          [1568, 2093, 3136].forEach((f, i) =>
            tone(f, 1.3 - i * 0.3, (0.09 * loudness) / (i + 1), "sine", when),
          );
        }
      },
      [tone],
    ),
  };
}

// --- Shared pieces ----------------------------------------------------------

function Overlay({
  label,
  episode,
  onClose,
  children,
}: {
  label: string;
  /** The episode the guess was made after: its series gives the envelope its colour. */
  episode: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [dust] = useState(() =>
    Array.from({ length: 26 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${20 + Math.random() * 80}%`,
      animationDuration: `${6 + Math.random() * 9}s`,
      animationDelay: `-${Math.random() * 9}s`,
    })),
  );
  useEffect(() => {
    setMounted(true);
    return lockBodyScroll();
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const envelope = useFeatures().rollouts.guessEnvelope;
  if (!mounted) return null;
  // On the body: the reader's own moving panels would otherwise hold a "fixed" layer inside them.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={cn(styles.overlay, envelope && envelopeStyles.page)}
      style={envelope ? ({ "--accent": episodeTone(episode) } as CSSProperties) : undefined}
      dir="ltr"
    >
      {!envelope && (
        <div className={styles.dust} aria-hidden="true">
          {dust.map((style, index) => (
            <i key={index} style={style} />
          ))}
        </div>
      )}
      {children}
    </div>,
    document.body,
  );
}

function Stage({ children }: { children: ReactNode }) {
  return <div className={styles.stage}>{children}</div>;
}

function Season({ place }: { place: SeasonPlace }) {
  return (
    <div className={styles.season}>
      {Array.from({ length: place.total }, (_, index) => (
        <b
          key={index}
          aria-hidden="true"
          className={cn(
            index < place.number && styles.done,
            index === place.number && styles.coming,
          )}
        />
      ))}
      <span>
        {place.title} · {place.number} / {place.total}
      </span>
    </div>
  );
}

/** The season's dots over the envelope; `coming` marks the episode that is waited for. */
function EnvelopeSeason({ place, coming }: { place: SeasonPlace; coming?: boolean }) {
  return (
    <div className={envelopeStyles.season}>
      {Array.from({ length: place.total }, (_, index) => (
        <i
          key={index}
          aria-hidden="true"
          data-is={
            index < place.number ? "done" : coming && index === place.number ? "next" : undefined
          }
        />
      ))}
      <span>{place.title}</span>
    </div>
  );
}

function Support({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn(styles.support, className)} dir="auto">
      {children}
    </span>
  );
}

function Book({ open }: { open?: boolean }) {
  return (
    <div className={cn(styles.book, open && styles.open)} aria-hidden="true">
      <div className={styles.halo} />
      <div className={styles.pages} />
      <div className={styles.cover}>
        <em>?</em>
      </div>
    </div>
  );
}

// --- The guess --------------------------------------------------------------

type Scene = "ask" | "sealed" | "wait";

export function SeriesGuessStage({
  userId,
  guess,
  place,
  question,
  questionSupport,
  tomorrow,
  canRemind,
  closeLabel,
  onClose,
  onOpenNext,
  waitOnly,
  sale,
  adminOpenNow,
  goOnNow,
  todayFirst,
  freeGoOn,
  fresh = false,
}: {
  userId: string;
  guess: SeriesGuess;
  place: SeasonPlace;
  question: string;
  /** The question in the learner's language; null for an English interface. */
  questionSupport: string | null;
  /** The next episode opens at midnight (it is open at once when this one was finished earlier). */
  tomorrow: boolean;
  canRemind: boolean;
  closeLabel: string;
  onClose: () => void;
  onOpenNext: () => void;
  /** The closed episode's own screen: only the wait, with nothing to guess. */
  waitOnly?: boolean;
  /** The next episode is Premium for this learner: its first page instead of the wait. */
  sale?: EpisodeSale | null;
  /** An admin: «Open now» next to the wait. */
  adminOpenNow?: boolean;
  /** A subscriber: «Continue to episode N now» under the wait (see SeriesAsk.goOnNow). */
  goOnNow?: boolean;
  /**
   * Permission seriesWaitTodayFirst, at the end of an episode: «Continue» (the rest of today's lesson)
   * is the big button and «Continue to episode N now» the small link under it.
   */
  todayFirst?: boolean;
  /**
   * Permission seriesFreeGoOn: a free learner (no goOnNow, no sale) also gets the small «Continue to
   * episode N now» link, which opens the upgrade pop-up.
   */
  freeGoOn?: boolean;
  /** Start at the question even when a guess is already sealed (permission seriesAskAgain). */
  fresh?: boolean;
}) {
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  const sounds = useStageSounds();
  const [scene, setScene] = useState<Scene>(() =>
    waitOnly || (!fresh && readGuess(userId, guess.after)) ? "wait" : "ask",
  );
  const [picked, setPicked] = useState<GuessOption | null>(null);
  const envelope = useFeatures().rollouts.guessEnvelope;
  const [step, setStep] = useState<EnvelopeStep>(scene === "wait" ? 5 : 0);
  const timers = useRef<number[]>([]);
  const later = useCallback((run: () => void, ms: number) => {
    timers.current.push(window.setTimeout(run, ms));
  }, []);
  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);
  // While the upgrade pop-up is open over the stage, Escape closes the pop-up only.
  const paying = useRef(false);
  const close = useCallback(() => {
    if (!paying.current) onClose();
  }, [onClose]);

  /** Choosing is the whole move: the answer is kept at once and goes into the envelope. */
  const pick = (option: GuessOption) => {
    if (picked) return;
    setPicked(option);
    writeGuess(userId, guess.after, {
      word: option.word,
      lead: option.lead,
      sealedAt: new Date().toISOString(),
      revealed: false,
    });
    void recordSeriesGuessAction(guess.after, option.word).catch(() => undefined);
    if (envelope) {
      sounds.wake();
      setStep(1);
      later(() => {
        setStep(2);
        sounds.paperIn();
      }, 550);
      later(() => {
        setStep(3);
        setScene("sealed");
        sounds.close();
      }, 1350);
      later(() => {
        setStep(4);
        if (!sounds.paper) sounds.thump();
      }, 2150);
      later(() => {
        setStep(5);
        setScene("wait");
      }, 4700);
      return;
    }
    sounds.thump();
    later(() => {
      setScene("sealed");
      // The seal lands when the flap has closed.
      sounds.thump(2.2);
    }, 900);
    later(() => setScene("wait"), 4900);
  };

  const wait = (
    <Wait
      guess={guess}
      tomorrow={tomorrow}
      canRemind={canRemind}
      closeLabel={closeLabel}
      onClose={onClose}
      onOpenNext={onOpenNext}
      ring={sounds.bell}
      adminOpenNow={adminOpenNow}
      goOnNumber={goOnNow ? place.number + 1 : null}
      todayFirst={todayFirst}
      premiumNumber={freeGoOn && !goOnNow && !adminOpenNow ? place.number + 1 : null}
      paying={paying}
      guessed={!waitOnly || Boolean(readGuess(userId, guess.after))}
    />
  );

  if (envelope && !(scene === "wait" && sale)) {
    return (
      <Overlay label={question} episode={guess.after} onClose={close}>
        <div className={envelopeStyles.column}>
          <EnvelopeSeason place={place} coming />
          <GuessEnvelope step={step} written={picked?.label ?? null} />
          {scene === "ask" && (
            <div className={envelopeStyles.block} data-leaving={picked ? "" : undefined}>
              <h1 className={envelopeStyles.title}>{question}</h1>
              {questionSupport && (
                <p className={envelopeStyles.sub} dir="auto">
                  {questionSupport}
                </p>
              )}
              <div className={envelopeStyles.options}>
                {guess.options.map((option) => (
                  <button key={option.word} type="button" onClick={() => pick(option)}>
                    <b>{option.label}</b>
                    {locale && <span dir="auto">{option.support[locale]}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          {scene === "sealed" && step >= 4 && (
            <div className={envelopeStyles.block} role="status">
              <p className={cn(envelopeStyles.title, envelopeStyles.sealed)}>Sealed.</p>
              <p className={envelopeStyles.sub} dir="auto">
                {sale
                  ? strings.sealedSale.replace("{n}", String(sale.number))
                  : strings.envelopeSealed}
              </p>
            </div>
          )}
          {scene === "wait" && wait}
        </div>
      </Overlay>
    );
  }

  return (
    <Overlay label={question} episode={guess.after} onClose={close}>
      <Stage>
        <Season place={place} />

        {scene === "ask" && (
          <>
            <h1 className={styles.title}>
              {question}
              {questionSupport && <Support>{questionSupport}</Support>}
            </h1>
            <Book open={picked !== null} />
            <div className={styles.guesses}>
              {guess.options.map((option, index) => (
                <button
                  key={option.word}
                  type="button"
                  className={styles.guess}
                  style={{ animationDelay: `${0.5 + index * 0.18}s` }}
                  onClick={() => pick(option)}
                >
                  {option.label}
                  {locale && <Support>{option.support[locale]}</Support>}
                </button>
              ))}
            </div>
          </>
        )}

        {scene === "sealed" && picked && (
          <>
            <div className={styles.envelope} aria-hidden="true">
              <div className={styles.sheet}>
                <b>{picked.label}</b>
              </div>
              <div className={styles.pocket} />
              <div className={styles.flap} />
              <div className={styles.wax}>?</div>
            </div>
            <h1 className={cn(styles.title, styles.late)}>
              Sealed.
              <Support>
                {sale
                  ? strings.sealedSale.replace("{n}", String(sale.number))
                  : tomorrow && !goOnNow
                    ? strings.sealedTomorrow
                    : strings.sealedNext}
              </Support>
            </h1>
          </>
        )}

        {scene === "wait" && sale && (
          <SalePage
            sale={sale}
            guess={guess}
            userId={userId}
            question={question}
            questionSupport={questionSupport}
            onClose={onClose}
            paying={paying}
            adminOpenNow={adminOpenNow}
          />
        )}

        {scene === "wait" && !sale && wait}
      </Stage>
    </Overlay>
  );
}

function Wait({
  guess,
  tomorrow,
  canRemind,
  closeLabel,
  onClose,
  onOpenNext,
  ring,
  adminOpenNow,
  goOnNumber,
  todayFirst,
  premiumNumber,
  paying,
  guessed,
}: {
  guess: SeriesGuess;
  tomorrow: boolean;
  canRemind: boolean;
  closeLabel: string;
  onClose: () => void;
  onOpenNext: () => void;
  ring: () => void;
  adminOpenNow?: boolean;
  /** The next episode's number, when this learner may open it now; null to wait. */
  goOnNumber: number | null;
  todayFirst?: boolean;
  /** A free learner (permission seriesFreeGoOn): the next episode's number, whose link opens the upgrade pop-up. */
  premiumNumber: number | null;
  /** Set while the upgrade pop-up is open, so Escape closes the pop-up only. */
  paying: { current: boolean };
  /** A guess of this learner is in the envelope (permission guessEnvelope: what the countdown says). */
  guessed: boolean;
}) {
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  // Tonight's midnight, fixed once: past it the book is open, not a day away again.
  const [midnight] = useState(() => new Date().setHours(24, 0, 0, 0));
  const [now, setNow] = useState(() => Date.now());
  const [rings, setRings] = useState(0);
  /** The time the reminder is set for, as written on screen. */
  const [setFor, setSetFor] = useState<string | null>(null);
  const [manual, setManual] = useState(false);
  const [typed, setTyped] = useState("18:30");
  const [problem, setProblem] = useState<string | null>(null);
  const closed = tomorrow && now < midnight;
  const ask = pushAskStrings(locale);
  // The browser's answer about notifications when the stage came (read in the browser only), and
  // whether this device now takes them (the reminder then goes as a notification, not an email).
  const [permission, setPermission] = useState<PushPermissionState | null>(null);
  const [pushReady, setPushReady] = useState(false);
  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? null;
  useEffect(() => setPermission(pushPermissionState()), []);
  const asking = Boolean(vapidPublicKey) && permission === "default";
  useEffect(() => {
    if (closed && canRemind && asking) void trackPushAskAction("series", "shown").catch(() => {});
    // Counted once, when the stage comes with the question still open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asking]);

  /** The cord was pulled: the times show, and the browser is asked (or its yes is put to use). */
  const pulled = async () => {
    setRings((count) => count + 1);
    setSetFor(null);
    setManual(false);
    setProblem(null);
    ring();
    if (!vapidPublicKey || (permission !== "default" && permission !== "granted")) return;
    const result = await subscribeAndSave(vapidPublicKey);
    setPushReady(result === "ok");
    if (permission === "default") {
      const answer = result === "ok" ? "granted" : result === "denied" ? "denied" : "error";
      void trackPushAskAction("series", answer).catch(() => {});
      if (result === "denied") setPermission("denied");
    }
  };

  useEffect(() => {
    if (!tomorrow) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [tomorrow]);

  const remind = async (at: Date) => {
    setProblem(null);
    const result = await setSeriesReminderAction(
      guess.next,
      at.toISOString(),
      pushReady ? "push" : "email",
    ).catch(() => ({
      ok: false as const,
      reason: "error" as const,
    }));
    if (result.ok) {
      setSetFor(clockLabel(at));
      ring();
    } else {
      setProblem(result.reason === "unverified" ? strings.unverified : strings.failed);
    }
  };
  const captions = { same: strings.sameTime, evening: strings.evening, noon: strings.noon };
  const rtl = locale === "ar" ? "rtl" : "ltr";
  const picked = parseClock(typed);
  // Permission seriesWaitFit: a small book beside the countdown, so the wait fits one phone screen.
  const features = useFeatures();
  const fit = features.rollouts.seriesWaitFit;
  // The next episode's number on the small link: a subscriber opens it, a free learner meets the plans.
  const linkNumber = goOnNumber ?? premiumNumber;
  const [upgrade, setUpgrade] = useState<{
    request: UpgradeModalRequest;
    data: ReturnType<typeof startUpgradeModalLoad>;
  } | null>(null);
  const openPlans = (number: number) => {
    const href = `/upgrade?src=${GO_ON_SOURCE}&next=${encodeURIComponent(`/learn/passages/${guess.next}`)}`;
    if (!features.rollouts.upgradeModal) {
      window.location.assign(href);
      return;
    }
    const request: UpgradeModalRequest = {
      search: href.slice("/upgrade".length),
      next: `/learn/passages/${guess.next}`,
      title: null,
      fallbackHref: href,
      heading: strings.goOnPremium.replace("{n}", String(number)),
      startAt: "pay",
    };
    paying.current = true;
    setUpgrade({ request, data: startUpgradeModalLoad(request) });
  };
  const closePlans = () => {
    setUpgrade(null);
    // After this key press has also reached the stage's own Escape (on the window), which it must not close.
    window.setTimeout(() => {
      paying.current = false;
    }, 0);
  };

  // The reminder's times, or its «done» line, once it was asked for.
  const reminder = closed && rings > 0 && (
    <div aria-live="polite">
      {setFor ? (
        <p className={styles.said} dir={rtl}>
          {strings.doneBefore}
          <bdi dir="ltr">{setFor}</bdi>
          {strings.doneAfter}{" "}
          <button type="button" className={styles.change} onClick={() => setSetFor(null)}>
            {strings.change}
          </button>
        </p>
      ) : (
        <>
          <div className={styles.times} dir={rtl}>
            {suggestedReminders().map(({ key, at }) => (
              <button
                key={key}
                type="button"
                className={styles.time}
                onClick={() => void remind(at)}
              >
                <b dir="ltr">{clockLabel(at)}</b>
                <span>{captions[key]}</span>
              </button>
            ))}
            <button
              type="button"
              className={cn(styles.time, manual && styles.on)}
              aria-expanded={manual}
              onClick={() => setManual((open) => !open)}
            >
              <b aria-hidden="true">···</b>
              <span>{strings.otherTime}</span>
            </button>
          </div>
          {manual && (
            <div className={styles.manual} dir={rtl}>
              <input
                type="time"
                dir="ltr"
                value={typed}
                aria-label={strings.otherTime}
                onChange={(event) => setTyped(event.target.value)}
              />
              <button
                type="button"
                className={styles.set}
                disabled={!picked}
                onClick={() => picked && void remind(reminderTimeAt(picked.hour, picked.minute))}
              >
                {strings.setReminder}
              </button>
            </div>
          )}
          {problem && <Support>{problem}</Support>}
        </>
      )}
    </div>
  );

  if (features.rollouts.guessEnvelope) {
    const goOn =
      linkNumber === null
        ? null
        : () =>
            goOnNumber !== null
              ? window.location.assign(`/learn/passages/${guess.next}?open=now`)
              : openPlans(linkNumber);
    const goOnLabel = strings.goOnNow.replace("{n}", String(linkNumber));
    // Not at the end of today's lesson step (the closed episode's own page): going on is the big button.
    const goOnFirst = closed && goOnNumber !== null && !todayFirst && goOn !== null;
    const links: { label: string; run: () => void; bell?: boolean }[] = [];
    if (closed && canRemind && rings === 0)
      links.push({ label: strings.remindTomorrow, run: () => void pulled(), bell: true });
    if (!closed) links.push({ label: strings.openNow, run: onOpenNext });
    else if (goOnFirst) links.push({ label: closeLabel, run: onClose });
    else if (goOn && todayFirst) links.push({ label: goOnLabel, run: goOn });
    return (
      <div className={cn(envelopeStyles.block, envelopeStyles.wait)}>
        {closed && (
          <>
            <div className={envelopeStyles.clock} role="timer">
              {countdown(midnight, now)}
            </div>
            <p className={envelopeStyles.sub} dir="auto">
              {guessed ? strings.guessOpensIn : strings.episodeOpensIn}
            </p>
          </>
        )}
        {/* Choosing the reminder's time takes the line's place, so the screen never grows. */}
        {!reminder && (
          <>
            <p className={envelopeStyles.line}>
              “{guess.teaser.before}
              <s aria-label="hidden word" />
              {guess.teaser.after}”
            </p>
            <p className={envelopeStyles.sub} dir="auto">
              {closed ? strings.teaserTomorrow : strings.teaserNext}
            </p>
          </>
        )}
        <div className={envelopeStyles.foot}>
          {closed && canRemind && permission === "denied" && vapidPublicKey && rings > 0 && (
            <BlockedHelp strings={ask} open tone="night" />
          )}
          {reminder && <div className={envelopeStyles.times}>{reminder}</div>}
          <button
            type="button"
            className={envelopeStyles.button}
            onClick={goOnFirst ? goOn : onClose}
          >
            <span dir="auto">
              {goOnFirst ? goOnLabel : closed && todayFirst ? strings.continueToday : closeLabel}
            </span>
          </button>
          {links.length > 0 && (
            <div className={envelopeStyles.links} dir={rtl}>
              {links.map(({ label, run, bell }) => (
                <button key={label} type="button" onClick={run}>
                  {bell && <Bell size={17} aria-hidden="true" />}
                  <span dir="auto">{label}</span>
                </button>
              ))}
            </div>
          )}
          {closed && adminOpenNow && goOnNumber === null && <AdminOpenNow next={guess.next} />}
        </div>
        {upgrade && (
          <UpgradeModal request={upgrade.request} dataPromise={upgrade.data} onClose={closePlans} />
        )}
      </div>
    );
  }

  return (
    <>
      {fit && closed ? (
        <div className={styles.fitHead}>
          <Book />
          <div className={styles.fitCount}>
            <div className={styles.count} role="timer">
              {countdown(midnight, now)}
            </div>
            <Support>{strings.opensIn}</Support>
          </div>
        </div>
      ) : (
        <Book />
      )}
      {fit && closed ? null : closed ? (
        <>
          <div className={styles.count} role="timer">
            {countdown(midnight, now)}
          </div>
          <Support>{strings.opensIn}</Support>
        </>
      ) : (
        <button type="button" className={styles.link} onClick={onOpenNext}>
          <span dir="auto">{strings.openNow}</span>
        </button>
      )}
      <p className={styles.teaser}>
        “{guess.teaser.before}
        <mark aria-label="hidden word" />
        {guess.teaser.after}”
      </p>
      <Support>{closed ? strings.teaserTomorrow : strings.teaserNext}</Support>
      {closed && canRemind && (
        <PullCord
          label={ask.pull}
          doneText={null}
          phase={setFor ? "done" : rings > 0 ? "busy" : "idle"}
          sound={false}
          onPulled={() => void pulled()}
        />
      )}
      {closed && canRemind && permission === "denied" && vapidPublicKey && (
        <BlockedHelp strings={ask} open={rings > 0} tone="night" />
      )}
      {reminder}
      {closed && linkNumber !== null && todayFirst ? (
        // Today's lesson first: «Continue» is the big button, the next episode the small link.
        <>
          <BigButton label={closeLabel} onClick={onClose} />
          <button
            type="button"
            className={styles.link}
            onClick={() =>
              goOnNumber !== null
                ? window.location.assign(`/learn/passages/${guess.next}?open=now`)
                : openPlans(linkNumber)
            }
          >
            <span dir="auto">{strings.goOnNow.replace("{n}", String(linkNumber))}</span>
          </button>
          {upgrade && (
            <UpgradeModal
              request={upgrade.request}
              dataPromise={upgrade.data}
              onClose={closePlans}
            />
          )}
        </>
      ) : (
        <>
          {closed && goOnNumber !== null ? (
            <GoOnNow next={guess.next} number={goOnNumber} />
          ) : (
            closed && adminOpenNow && <AdminOpenNow next={guess.next} />
          )}
          <button type="button" className={styles.link} onClick={onClose}>
            <span dir="auto">{closeLabel}</span>
          </button>
        </>
      )}
    </>
  );
}

/**
 * Admins only: the next episode at once, without waiting for midnight. It opens as a learner meets it
 * the next day (the envelope, then the episode); the wait itself stays exactly as a learner sees it.
 */
function AdminOpenNow({ next }: { next: string }) {
  return (
    <button
      type="button"
      className={styles.adminNow}
      onClick={() => window.location.assign(`/learn/passages/${next}?open=now`)}
    >
      افتح الآن · للأدمن
    </button>
  );
}

/**
 * A subscriber need not wait: the next episode at once, under the wait, which stays the main thing on
 * the screen. The page lets `?open=now` through only for someone who can open it (see the passage page).
 */
function GoOnNow({ next, number }: { next: string; number: number }) {
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  return (
    <BigButton
      label={strings.goOnNow.replace("{n}", String(number))}
      hint={strings.goOnLater}
      onClick={() => window.location.assign(`/learn/passages/${next}?open=now`)}
    />
  );
}

/** The round button with an arrow under the wait, and an optional small line under it. */
function BigButton({
  label,
  hint,
  onClick,
}: {
  label: string;
  hint?: string;
  onClick: () => void;
}) {
  const { locale } = useLocale();
  const rtl = locale === "ar";
  return (
    <div className={styles.goOn}>
      <button type="button" dir={rtl ? "rtl" : "ltr"} onClick={onClick}>
        {label}
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d={rtl ? "M13 8H3M7 4L3 8l4 4" : "M3 8h10M9 4l4 4-4 4"} />
        </svg>
      </button>
      {hint && <small dir="auto">{hint}</small>}
    </div>
  );
}

// --- The first page of a Premium next episode --------------------------------

/**
 * The next episode's first page, for a learner who cannot open it yet (permission episodeLockSale):
 * two of its lines, a third fading, the rest blurred under the seal that holds the guess; then the
 * question, the guess, and one button that opens the upgrade pop-up straight at its plans (or the plans
 * page, where the pop-up is closed). The press is counted where it lands, by the `src` it carries.
 */
function SalePage({
  sale,
  guess,
  userId,
  question,
  questionSupport,
  onClose,
  paying,
  adminOpenNow,
}: {
  sale: EpisodeSale;
  guess: SeriesGuess;
  userId: string;
  question: string;
  questionSupport: string | null;
  onClose: () => void;
  paying: { current: boolean };
  adminOpenNow?: boolean;
}) {
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  const modalOpen = useFeatures().rollouts.upgradeModal;
  const [stored] = useState(() => readGuess(userId, guess.after));
  const picked = stored ? guess.options.find((option) => option.word === stored.word) : undefined;
  const [opened, setOpened] = useState<{
    request: UpgradeModalRequest;
    data: ReturnType<typeof startUpgradeModalLoad>;
  } | null>(null);
  const rtl = locale === "ar" ? "rtl" : "ltr";
  const number = String(sale.number);

  // Counted once per showing: how many met the page, next to how many pressed (Admin > Episode lock).
  useEffect(() => {
    void recordEpisodeLockShownAction(guess.next).catch(() => undefined);
  }, [guess.next]);

  const href = `/upgrade?src=${EPISODE_LOCK_SOURCE}&next=${encodeURIComponent(sale.next)}`;
  const open = () => {
    if (!modalOpen) {
      window.location.assign(href);
      return;
    }
    const request: UpgradeModalRequest = {
      search: href.slice("/upgrade".length),
      next: sale.next,
      title: null,
      fallbackHref: href,
      heading: strings.saleHeading.replace("{n}", number).replace("{title}", sale.titleSupport),
      startAt: "pay",
    };
    paying.current = true;
    setOpened({ request, data: startUpgradeModalLoad(request) });
  };
  const closeModal = useCallback(() => {
    setOpened(null);
    // After this key press has also reached the stage's own Escape (on the window), which it must not close.
    window.setTimeout(() => {
      paying.current = false;
    }, 0);
  }, [paying]);

  return (
    <div className={styles.sale}>
      <div className={styles.page}>
        <div className={styles.epNo}>Episode {number}</div>
        <div className={styles.epTitle}>{sale.title}</div>
        <div className={styles.lines}>
          {sale.lines.map((line, index) => (
            <div
              key={index}
              className={cn(styles.line, index === sale.lines.length - 1 && styles.fade)}
              style={{ animationDelay: `${0.7 + index * 0.8}s` }}
            >
              <p>
                {line.who && <em>{line.who}</em>}
                {line.text}
              </p>
              {line.support && <small dir="auto">{line.support}</small>}
            </div>
          ))}
        </div>
        <div className={styles.blur} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.seal} aria-hidden="true">
          ?
        </div>
      </div>
      <div className={styles.side}>
        <h1 className={styles.saleQ}>
          {question}
          {questionSupport && <Support>{questionSupport}</Support>}
        </h1>
        {picked && (
          <p className={styles.mine} dir={rtl}>
            {strings.salePicked} <b>{locale ? picked.support[locale] : picked.label}</b> ·{" "}
            {strings.saleAnswerHere}
          </p>
        )}
        <button type="button" autoFocus className={styles.cta} onClick={open}>
          <span dir="auto">{strings.saleOpen.replace("{n}", number)}</span>
        </button>
        <p className={styles.fine} dir={rtl}>
          {strings.saleFine.split("{price}")[0]}
          <bdi dir="ltr">{sale.price}</bdi>
          {strings.saleFine.split("{price}")[1]}
        </p>
        <button type="button" className={styles.later} onClick={onClose}>
          <span dir="auto">{strings.saleLater}</span>
        </button>
        {adminOpenNow && <AdminOpenNow next={guess.next} />}
      </div>
      {opened && (
        <UpgradeModal request={opened.request} dataPromise={opened.data} onClose={closeModal} />
      )}
    </div>
  );
}

// --- The reveal -------------------------------------------------------------

/** The line with its telling words lit. */
function lit(line: string, words: readonly string[]): ReactNode[] {
  const pattern = new RegExp(`\\b(${words.join("|")})\\b`, "g");
  return line.split(pattern).map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}

interface RevealProps {
  guess: SeriesGuess;
  place: SeasonPlace;
  /** An admin opened this episode at once («Open now»): worded as a learner reads it the next day. */
  asIfTomorrow?: boolean;
  /** The word the learner wrote after the last episode. */
  written: string;
  /** When it was sealed (ISO). */
  sealedAt: string;
  line: string;
  lineSupport: string | null;
  onClose: () => void;
}

/** The guess was sealed yesterday (or is shown as if it was). */
function fromYesterday({ asIfTomorrow, sealedAt }: RevealProps): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    Boolean(asIfTomorrow) ||
    (Boolean(sealedAt) && todayLocalISODate(new Date(sealedAt)) === todayLocalISODate(yesterday))
  );
}

export function SeriesReveal(props: RevealProps) {
  const envelope = useFeatures().rollouts.guessEnvelope;
  return envelope ? <EnvelopeReveal {...props} /> : <StageReveal {...props} />;
}

/** The envelope as it was left; one tap breaks the wax, and the result is written on the sheet. */
function EnvelopeReveal(props: RevealProps) {
  const { guess, place, written, line, lineSupport, onClose } = props;
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  const sounds = useStageSounds();
  const [step, setStep] = useState<OpeningStep>(0);
  const [yesterday] = useState(() => fromYesterday(props));
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);
  const right = written === guess.answer;
  /** The answers as they stood on the question's buttons. */
  const label = (word: string) =>
    guess.options.find((option) => option.word === word)?.label ?? word;

  const open = () => {
    if (step > 0) return;
    setStep(1);
    sounds.wake();
    if (sounds.paper) sounds.open();
    else sounds.thump();
    const later = (run: () => void, ms: number) => timers.current.push(window.setTimeout(run, ms));
    later(() => setStep(2), 450);
    later(() => setStep(3), 1000);
    later(() => {
      setStep(4);
      if (right) sounds.bell(sounds.paper ? ENVELOPE_LOUDNESS : 1);
    }, 1900);
  };

  return (
    <Overlay label={strings.openEnvelope} episode={guess.after} onClose={onClose}>
      <div className={envelopeStyles.column}>
        <EnvelopeSeason place={place} />
        <OpeningEnvelope
          step={step}
          written={label(written)}
          answer={right ? null : label(guess.answer)}
          onOpen={open}
        />
        {step < 4 ? (
          <div className={envelopeStyles.block} data-leaving={step > 0 ? "" : undefined}>
            <h1 className={envelopeStyles.title}>
              {yesterday ? "Your guess from yesterday" : "Your last guess"}
            </h1>
            <p className={envelopeStyles.sub} dir="auto">
              {yesterday ? strings.revealYesterday : strings.revealEarlier}
            </p>
            <div className={envelopeStyles.foot}>
              <button type="button" autoFocus className={envelopeStyles.button} onClick={open}>
                <span dir="auto">{strings.openEnvelope}</span>
              </button>
            </div>
          </div>
        ) : (
          <div key="result" className={envelopeStyles.block}>
            <div role="status">
              <p className={cn(envelopeStyles.title, envelopeStyles.verdict)}>
                {right ? "You knew it." : "The story fooled you."}
              </p>
              {locale && (
                <p className={envelopeStyles.sub} dir="auto">
                  {right ? strings.knew : strings.fooled}
                </p>
              )}
              <p className={envelopeStyles.line}>“{lit(line, guess.reveal.light)}”</p>
              {lineSupport && (
                <p className={envelopeStyles.sub} dir="auto">
                  {lineSupport}
                </p>
              )}
            </div>
            <div className={envelopeStyles.foot}>
              <button type="button" autoFocus className={envelopeStyles.button} onClick={onClose}>
                <span dir="auto">{strings.continueEpisode}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </Overlay>
  );
}

function StageReveal(props: RevealProps) {
  const { guess, place, written, line, lineSupport, onClose } = props;
  const { locale } = useLocale();
  const strings = guessStrings(locale);
  const sounds = useStageSounds();
  const right = written === guess.answer;
  const heading = fromYesterday(props) ? strings.youWroteYesterday : strings.youWrote;
  const { thump, bell } = sounds;

  useEffect(() => {
    thump();
    if (!right) return;
    const timer = window.setTimeout(bell, 3000);
    return () => window.clearTimeout(timer);
  }, [bell, right, thump]);

  return (
    <Overlay label={heading} episode={guess.after} onClose={onClose}>
      <Stage>
        <Season place={place} />
        <Support>{heading}</Support>
        <div className={styles.yours}>“{written}”</div>
        <p className={styles.truth}>
          {line.split(/(?<=\.)\s+/).map((sentence) => (
            <span key={sentence} className={styles.sentence}>
              {lit(sentence, guess.reveal.light)}
            </span>
          ))}
          {lineSupport && <Support>{lineSupport}</Support>}
        </p>
        <div className={styles.verdict}>
          {right ? "✓ You knew it." : "The story fooled you."}
          {locale && <Support>{right ? strings.knew : strings.fooled}</Support>}
        </div>
        <button type="button" autoFocus className={styles.link} onClick={onClose}>
          {locale ? (
            <>
              Continue · <span dir="auto">{strings.continueEpisode}</span>
            </>
          ) : (
            strings.continueEpisode
          )}
        </button>
      </Stage>
    </Overlay>
  );
}
