"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { Flame } from "@/components/core-1000/desk/flame";
import { PvIcon } from "@/components/phone-visual/icons";
import { PvLink } from "@/components/phone-visual/pv-link";
import { pv } from "@/components/phone-visual/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { dayName } from "@/lib/phone-visual/week";
import { setWeeklyGoalAction } from "@/lib/progress-page/actions";
import type { ProgressPageData } from "@/lib/progress-page/load";
import { comingMedals, nearestMedal, shownMedals, type Medal } from "@/lib/progress-page/medals";
import { progressPageStrings } from "@/lib/progress-page/strings";
import { GOAL_CHOICES, minutesOf, type GoalChoice } from "@/lib/progress-page/week";

import styles from "./progress-page.module.css";

const format = (value: number) => value.toLocaleString("en-US");
/** The tallest bar stands for ten minutes at least, so a day of two minutes does not look like a long one. */
const TALLEST_FROM = 600;
const TOAST_MS = 3200;

/**
 * «تقدّمي» (permission progressPage): the week and its goal, what was learned so far and the achievements,
 * one column on a phone and two on a laptop. The values are the approved mock-up's
 * (reports/progress-challenge-mockup-2026-12-31.html).
 */
export function ProgressPage({ data }: { data: ProgressPageData }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (window.history.length < 2) return;
    event.preventDefault();
    router.back();
  }

  return (
    <div dir="ltr" className={styles.frame}>
      <header className={styles.head}>
        <Link href="/learn" onClick={goBack} aria-label={s.back}>
          <PvIcon name="back" size={24} width={2.1} />
        </Link>
        <h1 data-own-dir="">{s.title}</h1>
      </header>
      <div className={styles.cols}>
        <div>
          {data.renew && <Renew renew={data.renew} />}
          <Week data={data} say={setToast} />
          {data.next && <Next next={data.next} />}
        </div>
        <div>
          <Totals totals={data.totals} />
          <Medals medals={data.medals} />
        </div>
      </div>
      <div role="status" className={styles.toastPlace}>
        {toast && (
          <p data-own-dir="" className={styles.toast}>
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}

function Week({ data, say }: { data: ProgressPageData; say: (words: string) => void }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  const router = useRouter();
  const { days, today, compare } = data;
  const [selected, setSelected] = useState(
    () => days.findLast((day) => day.seconds > 0 && day.iso <= today)?.iso ?? today,
  );
  const [choosing, setChoosing] = useState(false);
  const [saving, startSaving] = useTransition();

  const done = days.filter((day) => day.state === "done").length;
  const left = data.goal - done;
  const tallest = Math.max(TALLEST_FROM, ...days.map((day) => day.seconds));
  const compared =
    compare.kind === "more"
      ? s.more(compare.minutes)
      : compare.kind === "last"
        ? s.last(compare.minutes)
        : compare.kind === "same"
          ? s.same
          : compare.kind === "counting"
            ? s.counting
            : data.week.start === today
              ? s.firstDay
              : s.firstWeek;

  function choose(goal: GoalChoice) {
    startSaving(async () => {
      const saved = await setWeeklyGoalAction(goal).catch(() => null);
      setChoosing(false);
      if (!saved) return say(s.goalFailed);
      if (saved.next) say(s.goalLater(saved.next));
      // The next story, shown once the goal is reached, comes from the server.
      startSaving(() => router.refresh());
    });
  }

  return (
    <section className={styles.card}>
      <div className={styles.goal}>
        <span className={styles.flame}>
          <Flame face={left <= 0 ? "happy" : "idle"} />
        </span>
        <div>
          <h2 data-own-dir="">{left <= 0 ? s.complete : s.left(left)}</h2>
          <p data-own-dir="">{s.ofGoal(done, data.goal)}</p>
        </div>
        {days.some((day) => day.state === "today") && (
          <PvLink href="/learn" className={pv.btn} data-small="">
            <span dir="auto">{s.practise}</span>
          </PvLink>
        )}
      </div>

      <div
        className={styles.week}
        data-low={data.renew ? "" : undefined}
        data-empty={data.seconds === 0 ? "" : undefined}
        // An Arabic week reads from the right.
        dir={locale === "ar" ? "rtl" : "ltr"}
        role="group"
        aria-label={s.week}
      >
        {days.map((day) => {
          const minutes = minutesOf(day.seconds);
          return (
            <button
              key={day.iso}
              type="button"
              className={styles.day}
              aria-pressed={day.iso === selected}
              aria-label={`${dayName(locale, day.weekday, "long")}: ${
                minutes > 0 ? s.minutes(minutes) : day.state === "done" ? s.practised : s.noPractice
              }`}
              onClick={() => setSelected(day.iso)}
            >
              <span className={styles.box}>
                {minutes > 0 && (
                  <>
                    <em dir="auto">{s.short(minutes)}</em>
                    <i style={{ "--share": day.seconds / tallest } as CSSProperties} />
                  </>
                )}
              </span>
              <span className={styles.dot} data-s={day.state}>
                {day.state === "done" && <PvIcon name="tick" size={16} width={3.3} />}
              </span>
              {dayName(locale, day.weekday)}
            </button>
          );
        })}
      </div>

      <div className={styles.time}>
        <div>
          <b data-own-dir="">{s.thisWeekMinutes(minutesOf(data.seconds))}</b>
          <span data-own-dir="">{compared}</span>
        </div>
        <button
          type="button"
          className={pv.btn}
          data-small=""
          data-quiet=""
          aria-haspopup="dialog"
          onClick={() => setChoosing(true)}
        >
          <span dir="auto">{s.changeGoal}</span>
        </button>
      </div>

      {choosing && (
        <Sheet title={s.goalQuestion} onClose={() => setChoosing(false)}>
          <div className={styles.pick} aria-busy={saving}>
            {GOAL_CHOICES.map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={choice === data.goal}
                disabled={saving}
                onClick={() => choose(choice)}
              >
                <b>{choice}</b>
                <span dir="auto">{s.goalUnit}</span>
              </button>
            ))}
          </div>
          <p data-own-dir="" className={styles.hint}>
            {data.nextGoal ? s.goalLater(data.nextGoal) : s.goalHint}
          </p>
        </Sheet>
      )}
    </section>
  );
}

function Totals({ totals }: { totals: ProgressPageData["totals"] }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  if (totals.length === 0) return null;
  return (
    <section className={styles.card}>
      <h2 data-own-dir="" className={styles.title}>
        {s.learned}
      </h2>
      <ul className={styles.totals}>
        {totals.map(({ key, value, fresh }) => (
          <li key={key}>
            <b>{format(value)}</b>
            <span data-own-dir="">{s.units[key](value)}</span>
            <small data-own-dir="">
              {fresh > 0 && (
                <>
                  <bdi dir="ltr">+{format(fresh)}</bdi> {s.fresh}
                </>
              )}
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MedalMark({ medal }: { medal: Medal }) {
  const share = medal.current / medal.target;
  return (
    <span className={styles.medal} data-tone={medal.earned ? medal.icon : undefined}>
      {!medal.earned && share > 0 && (
        <svg className={styles.ring} viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" />
          <circle cx="32" cy="32" r="30" pathLength="100" strokeDasharray={`${share * 100} 100`} />
        </svg>
      )}
      <PvIcon name={medal.icon} size={25} width={medal.earned ? 2 : 1.9} />
    </span>
  );
}

function Medals({ medals }: { medals: readonly Medal[] }) {
  const { t, locale } = useLocale();
  const s = progressPageStrings(locale);
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<Medal | null>(null);
  if (medals.length === 0) return null;

  const names = t.badges.items;
  const earned = medals.filter((medal) => medal.earned);
  const near = nearestMedal(medals);
  const reached = (medal: Medal) => s.reached(format(medal.current), format(medal.target));
  const show = (medal: Medal | null) => {
    setAsked(medal);
    setOpen(true);
  };
  const title = (
    <>
      {s.medals}
      <small>{s.medalCount(earned.length, medals.length)}</small>
    </>
  );
  const button = (medal: Medal) => (
    <button
      key={medal.id}
      type="button"
      className={styles.medalButton}
      data-locked={medal.earned ? undefined : ""}
      onClick={() => show(medal)}
    >
      <MedalMark medal={medal} />
      <span dir="auto">{names[medal.id].name}</span>
    </button>
  );

  return (
    <section className={styles.card}>
      <div className={styles.medalHead}>
        <h2 data-own-dir="" className={styles.title}>
          {title}
        </h2>
        <button type="button" aria-haspopup="dialog" onClick={() => show(null)}>
          <span dir="auto">{s.all}</span>
          <PvIcon name="right" size={16} width={2.2} />
        </button>
      </div>
      {near && (
        <button type="button" className={styles.near} onClick={() => show(near)}>
          <MedalMark medal={near} />
          <span>
            <b data-own-dir="">{names[near.id].name}</b>
            <span data-own-dir="">
              {names[near.id].description} {reached(near)}
            </span>
          </span>
        </button>
      )}
      <div className={styles.medals}>{shownMedals(medals).map(button)}</div>

      {open && (
        <Sheet title={title} onClose={() => setOpen(false)}>
          <div role="status" className={styles.about}>
            {asked && (
              <div>
                <b data-own-dir="">{names[asked.id].name}</b>
                <p data-own-dir="">
                  {names[asked.id].description} {asked.earned ? s.got : `${reached(asked)}.`}
                </p>
              </div>
            )}
          </div>
          {earned.length > 0 && (
            <>
              <h3 data-own-dir="">{s.earned}</h3>
              <div className={styles.grid}>{earned.map(button)}</div>
            </>
          )}
          {near && (
            <>
              <h3 data-own-dir="">{s.coming}</h3>
              <div className={styles.grid}>{comingMedals(medals).map(button)}</div>
            </>
          )}
        </Sheet>
      )}
    </section>
  );
}

function Next({ next }: { next: NonNullable<ProgressPageData["next"]> }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  const locked = next.kind === "locked";
  return (
    <section className={styles.card}>
      <div className={styles.next}>
        <span className={styles.medal} data-tone={locked ? undefined : "book"}>
          <PvIcon name={locked ? "lock" : "book"} size={22} />
        </span>
        <div>
          <h2 data-own-dir="">{s.nextReady}</h2>
          {locked ? (
            <p data-own-dir="">{s.nextLocked(next.ownLevel)}</p>
          ) : (
            <p dir="ltr">{next.title}</p>
          )}
        </div>
      </div>
      <PvLink
        href={locked ? "/upgrade" : `/learn/stories/${next.id}`}
        className={pv.btn}
        data-wide=""
      >
        <span dir="auto">{locked ? s.openAll : s.startStory}</span>
      </PvLink>
    </section>
  );
}

function Renew({ renew }: { renew: NonNullable<ProgressPageData["renew"]> }) {
  const { locale } = useLocale();
  const s = progressPageStrings(locale);
  const { daysLeft, learned } = renew;
  const sums: [number, string][] = learned
    ? [
        [learned.words, s.units.words(learned.words)],
        [learned.stories, s.units.stories(learned.stories)],
        [learned.days, s.studyDays(learned.days)],
      ]
    : [];
  return (
    <section className={styles.card}>
      <h2 data-own-dir="" className={styles.big}>
        {s.endsIn(daysLeft)}
      </h2>
      {learned && (
        <>
          <p data-own-dir="" className={styles.during}>
            {s.during}
          </p>
          <ul className={styles.sums}>
            {sums.map(([value, label], index) => (
              <li key={index}>
                <b>{format(value)}</b>
                <span dir="auto">{label}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <PvLink href="/upgrade" className={pv.btn} data-wide="">
        <span dir="auto">{s.renew}</span>
      </PvLink>
    </section>
  );
}

/** From the bottom on a phone, in the middle on a laptop. The browser keeps the keyboard inside it, and Escape closes it. */
function Sheet({
  title,
  onClose,
  children,
}: {
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  return (
    <dialog
      ref={ref}
      dir="ltr"
      className={styles.sheet}
      aria-labelledby="progress-sheet-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
    >
      <LockBodyScroll />
      <div>
        <div className={styles.sheetHead}>
          <h2 id="progress-sheet-title" data-own-dir="" className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            aria-label={progressPageStrings(locale).close}
            onClick={() => ref.current?.close()}
          >
            <PvIcon name="close" size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
