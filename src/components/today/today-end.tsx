"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { GlowFinish } from "@/components/glow-finish/glow-finish";
import { glowStrings } from "@/components/glow-finish/strings";
import { SessionEnd } from "@/components/learning/session-end";
import type { DayDoneEpisode } from "@/components/tomorrow/day-done";
import { useReturnPlan } from "@/components/learning/use-return-plan";
import type { ReturnPlanData } from "@/components/learning/use-return-plan";
import { Logo } from "@/components/layout/logo";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { fetchReturnHookAction } from "@/lib/return-loop/actions";
import { todayLocalISODate } from "@/lib/progress/streak";
import { SENTENCE_REVIEW_MINUTES } from "@/lib/sentence-bank/review";
import type { SessionEndAction } from "@/lib/session-end/action-names";
import { REMINDER_HOURS, reminderTimeFor } from "@/lib/session-end/reminder";
import { setSessionReminderAction } from "@/lib/session-end/reminder-actions";
import { trackSessionEndAction } from "@/lib/session-end/track-actions";
import { completeTodaySessionAction, fetchTodayTomorrowAction } from "@/lib/today/actions";
import { WORDS_MINUTES } from "@/lib/today/plan";
import { readTodayReview, readTodayWords } from "@/lib/today/run-state";
import type { TodayRun } from "@/lib/today/run-state";

// Loaded only where the permission tomorrowPicture shows it.
const DayDone = dynamic(
  () => import("@/components/tomorrow/day-done").then((module) => module.DayDone),
  { ssr: false },
);

/** The finish page's way on, and its words test (the small button in the words box). */
const NEXT: Record<string, { episode: string; stop: string; test: string }> = {
  en: { episode: "Next episode", stop: "On to the next stop", test: "Test" },
  ar: { episode: "الحلقة القادمة", stop: "انتقل إلى المحطة القادمة", test: "اختبر" },
  es: { episode: "Siguiente episodio", stop: "A la siguiente parada", test: "Prueba" },
  tr: { episode: "Sonraki bölüm", stop: "Sonraki durağa geç", test: "Sına" },
};

/**
 * The finish screen of Today's session (the /learn/today/end route): the lesson ending's calm
 * SessionEnd with this session's numbers — how many of the words were typed right the first time
 * (kept in sessionStorage by the words step), what comes back tomorrow, the reminder card when
 * reminders are on — and five more words as the extra button. Reaching it records the day.
 */
export function TodayEnd({
  weekDays,
  nextTitle,
  next,
  practiceHref,
  moreWords,
  testHref,
  dayDone = null,
}: {
  weekDays: number;
  /** The title tomorrow starts with (the next passage, else the next story), or null. */
  nextTitle: string | null;
  /** What the learner's path opens next: the series' next episode, or the next stop's text. */
  next?: { href: string; episode: boolean } | null;
  /** A practice of the day's words (the small «اختبر» button in the words box), or null. */
  practiceHref?: string | null;
  /** The words step still has something to do (new words, or review words due). */
  moreWords: boolean;
  /** Where "Test yourself on today's lessons" goes when the learner has one waiting (it is optional: the day is finished without it), else null. */
  testHref: string | null;
  /** Permission tomorrowPicture: the episode whose picture the day has uncovered; null keeps the usual page. */
  dayDone?: DayDoneEpisode | null;
}) {
  const { t, locale } = useLocale();
  const userId = useAuthUserId();
  const features = useFeatures();
  const startedRef = useRef(false);
  const [review, setReview] = useState<TodayRun["review"]>(null);
  const [reviewWords, setReviewWords] = useState<number | null>(null);
  const [dayWords, setDayWords] = useState<{ text: string; meaning?: string }[]>([]);
  const [returnData, setReturnData] = useState<ReturnPlanData | null>(null);
  const returnPlan = useReturnPlan("session", returnData);
  const [reminderHour, setReminderHour] = useState<number | null>(null);
  const [reminderStatus, setReminderStatus] = useState<
    "idle" | "saving" | "saved" | "error" | "unavailable"
  >("idle");

  // Once, on the client: read the words step's result, record the day, ask what is due tomorrow.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const todayISO = todayLocalISODate();
    const result = readTodayReview(todayISO);
    setReview(result);
    setDayWords(readTodayWords(todayISO, dayDone ? 20 : 6));
    void completeTodaySessionAction({
      todayISO,
      reviewTotal: result?.total ?? 0,
      reviewClean: result?.clean ?? 0,
    }).catch(() => {});
    const tomorrowEnd = new Date();
    tomorrowEnd.setDate(tomorrowEnd.getDate() + 1);
    tomorrowEnd.setHours(23, 59, 59, 999);
    fetchTodayTomorrowAction(tomorrowEnd.toISOString())
      .then((answer) => setReviewWords(answer.reviewWords))
      .catch(() => setReviewWords(0));
    // The return loop's card: one more answer (can an email reach this learner, is push set up), only while it is open.
    if (userId && features.rollouts.returnLoop) {
      fetchReturnHookAction({})
        .then((hook) =>
          setReturnData(
            hook.enabled
              ? { canEmail: hook.canEmail, vapidPublicKey: hook.vapidPublicKey, next: null }
              : null,
          ),
        )
        .catch(() => {});
    }
    // Once per finished session, like the rest of this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleReminder(hour: number | null) {
    setReminderHour(hour);
    setReminderStatus("saving");
    setSessionReminderAction(hour === null ? null : reminderTimeFor(hour).toISOString())
      .then(({ ok, reason }) =>
        setReminderStatus(ok ? "saved" : reason === "unverified" ? "unavailable" : "error"),
      )
      .catch(() => setReminderStatus("error"));
  }

  function handleAction(action: SessionEndAction) {
    void trackSessionEndAction(action).catch(() => {});
  }

  if (dayDone) {
    return (
      <DayDone
        episode={dayDone}
        accuracy={review ? Math.round((review.clean * 100) / review.total) : null}
        words={new Set(dayWords.map((word) => word.text)).size}
      />
    );
  }

  // Permission glowFinish: «لحظة التوهّج», the one finish page of every section.
  if (features.rollouts.glowFinish) {
    const gs = glowStrings(locale);
    const nextText = NEXT[locale ?? "en"] ?? NEXT.en!;
    const testLabel = `${t.today.taskSentences} · ${t.today.minutes.replace("{n}", String(SENTENCE_REVIEW_MINUTES))}`;
    const extraLabel = t.today.extraWords.replace(
      "{time}",
      t.today.minutes.replace("{n}", String(WORDS_MINUTES)),
    );
    return (
      <GlowFinish
        emblem="flame"
        big
        title={t.sessionEnd.headingRegular}
        sub={nextTitle ? `${gs.tomorrow}: ${nextTitle}` : null}
        tiles={[
          ...(review
            ? [
                {
                  label: gs.correct,
                  tone: "mint" as const,
                  icon: "task" as const,
                  value: review.clean,
                  suffix: `/${review.total}`,
                },
              ]
            : []),
          { label: gs.thisWeek, tone: "pink", icon: "fire", value: weekDays, best: true },
          ...(reviewWords !== null && reviewWords > 0
            ? [
                {
                  label: gs.tomorrow,
                  tone: "ice" as const,
                  icon: "words" as const,
                  value: reviewWords,
                },
              ]
            : []),
        ]}
        words={dayWords}
        practice={practiceHref ? { label: nextText.test, href: practiceHref } : null}
        practiceText={nextText.test}
        primary={
          next
            ? {
                label: next.episode ? nextText.episode : nextText.stop,
                href: next.href,
                onClick: () => handleAction("finish"),
              }
            : testHref
              ? { label: testLabel, href: testHref }
              : moreWords
                ? {
                    label: extraLabel,
                    href: "/learn/today/words?more=1",
                    onClick: () => handleAction("extra_lesson"),
                  }
                : {
                    label: t.sessionEnd.finish,
                    href: "/learn",
                    onClick: () => handleAction("finish"),
                  }
        }
        side={
          next || testHref || moreWords
            ? { icon: "home", label: t.sessionEnd.finish, href: "/learn" }
            : null
        }
      />
    );
  }

  return (
    <div className="bg-background flex min-h-svh flex-col">
      <Link
        href="/learn"
        aria-label={t.marketing.dashboardLinkAriaLabel}
        className="flex shrink-0 items-center px-3 pt-2.5 pb-2"
      >
        <Logo size="sm" />
      </Link>
      <div className="flex min-h-0 flex-1 flex-col">
        <SessionEnd
          first={false}
          weekDays={weekDays}
          recall={review}
          isGuest={!userId}
          tomorrow={{
            ready: reviewWords !== null,
            reviewWords: reviewWords ?? 0,
            nextTitle,
            minutes: 0,
          }}
          extra={moreWords ? { href: "/learn/today/words?more=1", locked: false } : null}
          extraMinutes={WORDS_MINUTES}
          extraLabel={t.today.extraWords.replace(
            "{time}",
            t.today.minutes.replace("{n}", String(WORDS_MINUTES)),
          )}
          test={
            testHref
              ? {
                  href: testHref,
                  label: `${t.today.taskSentences} · ${t.today.minutes.replace("{n}", String(SENTENCE_REVIEW_MINUTES))}`,
                }
              : null
          }
          returnPlan={returnPlan}
          reminder={
            userId && features.rollouts.sessionReminders
              ? {
                  hours: REMINDER_HOURS,
                  selected: reminderHour,
                  status: reminderStatus,
                  onSelect: handleReminder,
                }
              : null
          }
          saveStatus="idle"
          onAction={handleAction}
        />
      </div>
    </div>
  );
}
