"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useStageSounds } from "@/components/passages/series-stage";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { countdown, readGuess } from "@/lib/passages/series-guess";
import { setSeriesReminderAction } from "@/lib/passages/series-guess-actions";
import type { TomorrowEpisode } from "@/lib/passages/tomorrow";
import { tomorrowStrings } from "@/lib/passages/tomorrow-strings";
import { GO_ON_SOURCE } from "@/lib/premium-strip/source";
import { subscribeAndSave } from "@/lib/push/subscribe-and-save";
import {
  clockLabel,
  parseClock,
  reminderTimeAt,
  suggestedReminders,
} from "@/lib/session-end/reminder";

import { CoveredPicture, Night, nightStyles as styles } from "./night";

export interface DayDoneEpisode extends TomorrowEpisode {
  /** It opens at midnight; false when it is open already. */
  tomorrow: boolean;
  /** It is Premium and this learner has no subscription. */
  locked: boolean;
  /** A subscriber may open it without waiting. */
  subscriber: boolean;
  canRemind: boolean;
  /** Days in a row, today included. */
  streak: number;
}

/**
 * The end of the day's three tasks (permission tomorrowPicture): the whole picture, the day's numbers,
 * the sealed guess, when the next episode opens and a reminder for it. The only finish page of the day.
 */
export function DayDone({
  episode,
  accuracy,
  words,
}: {
  episode: DayDoneEpisode;
  /** Percent of the day's words right the first time; null when this browser does not know it. */
  accuracy: number | null;
  words: number;
}) {
  const { locale } = useLocale();
  const strings = tomorrowStrings(locale);
  const { bell } = useStageSounds();
  const userId = useAuthUserId();
  const n = (text: string) => text.replace("{n}", String(episode.number));

  const [guessed, setGuessed] = useState<string | null>(null);
  useEffect(() => {
    const stored = userId ? readGuess(userId, episode.after) : null;
    setGuessed(episode.guesses.find((guess) => guess.word === stored?.word)?.label ?? null);
  }, [episode, userId]);

  // Tonight's midnight, fixed once: past it the episode is open, not a day away again.
  const [midnight] = useState(() => new Date().setHours(24, 0, 0, 0));
  const [now, setNow] = useState(() => Date.now());
  const waits = episode.tomorrow && !episode.locked && now < midnight;
  useEffect(() => {
    if (!waits) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [waits]);

  const plans = `/upgrade?src=${GO_ON_SOURCE}&next=${encodeURIComponent(`/learn/passages/${episode.next}`)}`;
  const read = `/learn/passages/${episode.next}`;
  const tiles = [
    ...(accuracy === null ? [] : [{ value: `${accuracy}%`, label: strings.accuracy }]),
    ...(words > 0 ? [{ value: words, label: strings.words }] : []),
    ...(episode.streak > 0 ? [{ value: episode.streak, label: strings.streak }] : []),
  ];

  return (
    <Night
      label={episode.title}
      tasks={3}
      place={{ title: episode.seriesTitle, number: episode.number - 1, total: episode.total }}
    >
      <CoveredPicture src={episode.picture} shown={3} small onReveal={bell} />
      <h1 className={styles.title}>{episode.title}</h1>
      <p className={styles.sub} dir="auto">
        {n(episode.locked ? strings.subscribers : waits ? strings.opensIn : strings.openNow)}{" "}
        {waits && (
          <bdi className={styles.clock} dir="ltr" role="timer">
            {countdown(midnight, now)}
          </bdi>
        )}
      </p>
      {tiles.length > 0 && (
        <div className={styles.tiles}>
          {tiles.map((tile) => (
            <div key={tile.label}>
              <b>{tile.value}</b>
              <span dir="auto">{tile.label}</span>
            </div>
          ))}
        </div>
      )}
      {guessed && (
        <p className={styles.note} dir="auto">
          {strings.sealedGuess} <bdi dir="ltr">{guessed}</bdi>
        </p>
      )}
      <div className={styles.foot}>
        {waits && episode.canRemind ? (
          <Reminder next={episode.next} onSet={bell} />
        ) : waits ? (
          <Link className={styles.button} href="/learn">
            <span dir="auto">{strings.finish}</span>
          </Link>
        ) : (
          <Link className={styles.button} href={episode.locked ? plans : read}>
            <span dir="auto">{n(episode.locked ? strings.open : strings.goOn)}</span>
          </Link>
        )}
        {waits ? (
          <Link
            className={styles.link}
            href={episode.subscriber ? `${read}?open=now` : plans}
            prefetch={false}
          >
            <span dir="auto">{n(strings.goOn)}</span>
          </Link>
        ) : (
          <Link className={styles.link} href="/learn">
            <span dir="auto">{strings.finish}</span>
          </Link>
        )}
      </div>
    </Night>
  );
}

/** «Remind me tomorrow»: the browser is asked for notifications (else an email), then one tap on a time. */
function Reminder({ next, onSet }: { next: string; onSet: () => void }) {
  const { locale } = useLocale();
  const strings = tomorrowStrings(locale);
  const [step, setStep] = useState<"idle" | "times" | "manual" | "done">("idle");
  const [byPush, setByPush] = useState(false);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [setFor, setSetFor] = useState("");
  const [typed, setTyped] = useState("18:30");
  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? null;

  const start = async () => {
    setStep("times");
    if (vapidPublicKey) {
      setByPush((await subscribeAndSave(vapidPublicKey).catch(() => "error")) === "ok");
    }
  };
  const remind = async (at: Date) => {
    setProblem(null);
    setSaving(true);
    const result = await setSeriesReminderAction(
      next,
      at.toISOString(),
      byPush ? "push" : "email",
    ).catch(() => ({ ok: false as const, reason: "error" as const }));
    setSaving(false);
    if (result.ok) {
      setSetFor(clockLabel(at));
      setStep("done");
      onSet();
    } else {
      setProblem(result.reason === "unverified" ? strings.unverified : strings.failed);
    }
  };

  if (step === "idle") {
    return (
      <button type="button" className={styles.button} onClick={() => void start()}>
        <span dir="auto">{strings.remind}</span>
      </button>
    );
  }
  if (step === "done") {
    return (
      <>
        <p className={styles.sub} style={{ marginBottom: 12 }} role="status" dir="auto">
          {strings.doneBefore} <bdi dir="ltr">{setFor}</bdi>{" "}
          {byPush ? strings.byPush : strings.byEmail}
        </p>
        <Link className={styles.button} href="/learn">
          <span dir="auto">{strings.finish}</span>
        </Link>
      </>
    );
  }
  const clock = parseClock(typed);
  const names = { same: strings.sameTime, evening: strings.evening, noon: strings.noon };
  return (
    <>
      {step === "times" ? (
        <div className={styles.times}>
          {suggestedReminders().map(({ key, at }) => (
            <button key={key} type="button" disabled={saving} onClick={() => void remind(at)}>
              <b dir="ltr">{clockLabel(at)}</b>
              <span dir="auto">{names[key]}</span>
            </button>
          ))}
          <button type="button" disabled={saving} onClick={() => setStep("manual")}>
            <b aria-hidden="true">···</b>
            <span dir="auto">{strings.otherTime}</span>
          </button>
        </div>
      ) : (
        <div className={styles.manual}>
          <input
            type="time"
            dir="ltr"
            value={typed}
            aria-label={strings.otherTime}
            onChange={(event) => setTyped(event.target.value)}
          />
          <button
            type="button"
            className={styles.button}
            disabled={!clock || saving}
            onClick={() => clock && void remind(reminderTimeAt(clock.hour, clock.minute))}
          >
            <span dir="auto">{strings.set}</span>
          </button>
        </div>
      )}
      {problem && (
        <p className={styles.note} data-tone="bad" role="alert" dir="auto">
          {problem}
        </p>
      )}
    </>
  );
}
