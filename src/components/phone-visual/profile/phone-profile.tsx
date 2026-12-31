"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { LanguageSwitcher } from "@/components/app/language-switcher";
import { phoneBarStrings } from "@/components/app/phone-bar/strings";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { Flame } from "@/components/core-1000/desk/flame";
import { canGoBackInSite } from "@/components/layout/back-button";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LevelRow } from "@/components/settings/profile-v2/level-row";
import { EditSheet, Picture, handleOf } from "@/components/settings/profile-v2/profile-view";
import { profileV2Strings } from "@/components/settings/profile-v2/strings";
import { useTheme } from "@/hooks/use-theme";
import { INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, contactStrings } from "@/lib/contact/instagram";
import { type StreakCalendarData } from "@/lib/features/calendar-actions";
import { addDays } from "@/lib/features/streak-freeze";
import { LOCALE_META } from "@/lib/i18n/locales";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { PROGRESS_HREF, progressPageStrings } from "@/lib/progress-page/strings";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import { dayName, firstWeekdayOf, streakDays, weekOf } from "@/lib/phone-visual/week";
import { liveStreakDays, todayLocalISODate } from "@/lib/progress/streak";
import type { StreakState } from "@/lib/progress/types";

import { PvIcon, type PvIconName } from "../icons";
import { PvLink } from "../pv-link";
import { pv } from "../ui";
import styles from "./profile.module.css";

export interface PhoneProfileCounts {
  stories: number;
  /** Null when the number cannot be read: it is then left out. */
  videos: number | null;
  sentences: number | null;
  words: number;
}

/**
 * The profile on a phone (permission phoneVisual): who you are, the streak with «شرارة» and this week,
 * four numbers of what was learned, then the choices as two plain lists. Each opens what it opens today.
 */
export function PhoneProfile({
  userId,
  email,
  displayName,
  avatarUrl,
  bio,
  isPremium,
  chosenLevel,
  learnLanguage,
  streak,
  counts,
  editExtras,
}: {
  userId: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  isPremium: boolean;
  /** The level the learner chose (null or 0: not chosen); left out for a language without the choice. */
  chosenLevel?: number | null;
  learnLanguage: string;
  streak: StreakState | null;
  /** Null where they stand on «تقدّمي» (permission progressPage), which the streak box then opens. */
  counts: PhoneProfileCounts | null;
  /** The daily goal form (and the level form of a language without its own row), in the Edit sheet. */
  editExtras: ReactNode;
}) {
  const { t, locale } = useLocale();
  const { rollouts } = useFeatures();
  const all = phoneVisualStrings(locale);
  const s = all.profile;
  const old = profileV2Strings(locale);
  const router = useRouter();
  const { isDark, toggle } = useTheme();
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [flags, setFlags] = useState(false);
  // The learner's own calendar day is only known in the browser.
  const [today, setToday] = useState<string | null>(null);
  const [calendar, setCalendar] = useState<StreakCalendarData | null>(null);
  useEffect(() => {
    const day = todayLocalISODate();
    setToday(day);
    let on = true;
    quietCall("streakCalendar", addDays(day, -6), day, day)
      .then((data) => on && setCalendar(data))
      .catch(() => undefined);
    return () => {
      on = false;
    };
  }, []);

  const name = displayName?.trim() || email.split("@")[0] || email;
  const handle = `@${handleOf(email)}`;
  const days = streak && today ? liveStreakDays(streak, today) : 0;
  const doneToday = Boolean(streak && today && streak.lastActiveDate === today);
  const kept = today
    ? [
        ...(calendar ? calendar.days.map((day) => day.day) : streakDays(streak, today)),
        ...(doneToday ? [today] : []),
      ]
    : [];
  const learning =
    new Intl.DisplayNames([locale ?? "en"], { type: "language" }).of(learnLanguage) ??
    learnLanguage;

  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (canGoBackInSite()) {
      event.preventDefault();
      router.back();
    }
  }

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // A browser without clipboard access: nothing to report, the handle is on screen.
    }
  }

  const row = (icon: PvIconName, label: string, value?: ReactNode) => (
    <>
      <PvIcon name={icon} size={22} />
      <span className={pv.ar}>{label}</span>
      <em dir="auto">{value}</em>
      <PvIcon name="right" size={16} width={2.2} />
    </>
  );
  const numbers: [number | null, string][] = counts
    ? [
        [counts.stories, s.stories],
        [counts.videos, s.videos],
        [counts.sentences, s.sentences],
        [counts.words, s.words],
      ]
    : [];

  return (
    <div dir="ltr">
      <div className={styles.head}>
        <Link href="/learn" onClick={goBack} aria-label={phoneBarStrings(locale).back}>
          <PvIcon name="back" size={24} width={2.1} />
        </Link>
        <Link href="/learn/settings?tab=settings" aria-label={old.settings}>
          <PvIcon name="gear" size={23} />
        </Link>
      </div>
      <div className={styles.page}>
        <div className={styles.who}>
          <span>
            <Picture
              userId={userId}
              displayName={displayName}
              email={email}
              avatarUrl={avatarUrl}
            />
          </span>
          <div className="min-w-0">
            <h1 dir="auto" className="text-left">
              {name}
            </h1>
            <button
              type="button"
              onClick={copyHandle}
              className={styles.handle}
              aria-label={`${copied ? old.copied : old.copy} ${handle}`}
            >
              <span>{handle}</span>
              <PvIcon name={copied ? "tick" : "copy"} size={17} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className={pv.btn}
            data-small=""
            data-quiet=""
          >
            <span dir="auto">{old.edit}</span>
          </button>
        </div>
        {bio && (
          <p className={styles.bio} dir="auto">
            {bio}
          </p>
        )}

        <section className={styles.streak}>
          <div className={styles.now}>
            <span className={styles.flame}>
              <Flame face="idle" />
            </span>
            <div style={today ? undefined : { visibility: "hidden" }}>
              <b>{days}</b>
              <span className={pv.ar}>{s.days(days)}</span>
            </div>
            {today && !doneToday && (
              <Link href="/learn" className={pv.btn} data-small="">
                <span dir="auto">{all.stage.today}</span>
              </Link>
            )}
          </div>
          <div
            className={styles.week}
            dir={locale === "ar" ? "rtl" : "ltr"}
            role="group"
            aria-label={s.week}
          >
            {weekOf(today ?? "2024-01-06", firstWeekdayOf(locale), kept).map((day) => (
              <div key={day.weekday}>
                <i data-s={today ? day.state : undefined} aria-hidden="true">
                  {day.state === "done" && <PvIcon name="tick" size={17} width={3.4} />}
                </i>
                {dayName(locale, day.weekday)}
                {day.state === "done" && <span className="sr-only"> {s.dayDone}</span>}
              </div>
            ))}
          </div>
          {rollouts.progressPage && (
            <PvLink href={PROGRESS_HREF} warm className={styles.more}>
              <span className={pv.ar}>{progressPageStrings(locale).title}</span>
              <PvIcon name="right" size={16} width={2.2} />
            </PvLink>
          )}
        </section>

        {counts && (
          <dl className={styles.numbers}>
            {numbers.map(
              ([value, label]) =>
                value !== null && (
                  <div key={label}>
                    <dt dir="auto">{label}</dt>
                    <dd>{value.toLocaleString("en-US")}</dd>
                  </div>
                ),
            )}
          </dl>
        )}

        <ul className={styles.rows}>
          {chosenLevel !== undefined && (
            <li>
              <LevelRow
                startingLevel={chosenLevel}
                learning={learning}
                trigger={(open, value) => (
                  <button
                    type="button"
                    className={styles.row}
                    onClick={open}
                    aria-haspopup="dialog"
                  >
                    {row("level", s.level, value)}
                  </button>
                )}
              />
            </li>
          )}
          <li>
            <button
              type="button"
              className={styles.row}
              aria-expanded={flags}
              onClick={() => setFlags((open) => !open)}
            >
              {row("globe", s.language, locale ? LOCALE_META[locale].nativeLabel : undefined)}
            </button>
            {flags && (
              <div className={styles.flags}>
                <LanguageSwitcher bare />
              </div>
            )}
          </li>
          <li>
            <Link href="/learn/saved" className={styles.row}>
              {row("save", s.saved)}
            </Link>
          </li>
          <li>
            <Link href="/learn/settings?tab=notifications" className={styles.row}>
              {row("bell", s.reminder)}
            </Link>
          </li>
          <li>
            <button type="button" className={styles.row} onClick={toggle}>
              {row("moon", s.look, isDark ? s.dark : s.light)}
            </button>
          </li>
        </ul>

        <ul className={styles.rows}>
          <li>
            <Link href="/upgrade" className={styles.row}>
              {row("star", s.plan, isPremium ? old.extendPremium : t.common.freePlan)}
            </Link>
          </li>
          {rollouts.contactInstagram && (
            <li>
              <a
                href={INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.row}
                aria-label={contactStrings(locale).linkLabel}
              >
                {row("insta", contactStrings(locale).title, `@${INSTAGRAM_HANDLE}`)}
              </a>
            </li>
          )}
          <li>
            <ReportProblemButton
              variant="inline"
              trigger={(open) => (
                <button type="button" className={styles.row} onClick={open} aria-haspopup="dialog">
                  {row("warn", t.reportProblem.buttonLabel)}
                </button>
              )}
            />
          </li>
        </ul>
      </div>
      {editing && (
        <EditSheet
          initialName={displayName ?? ""}
          initialBio={bio ?? ""}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            router.refresh();
          }}
        >
          {editExtras}
        </EditSheet>
      )}
    </div>
  );
}
