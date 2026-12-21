import Link from "next/link";
import { cookies } from "next/headers";
import { Check, Flame } from "lucide-react";

import { getDraftLessonSummaries } from "@/lib/content";
import { getDraftWordGroupSummaries } from "@/lib/word-lists";
import { fetchPassageProgress, fetchGermanPassageSummaries } from "@/lib/passages/queries";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import { fetchWordProgressAction } from "@/lib/word-progress/actions";
import { ALL_DE_RULES } from "@/lib/daily-rule/levels";
import { GERMAN_ID_PREFIX } from "@/lib/learn-language";
import { fetchLearnerRuleStates } from "@/lib/supabase/queries/learner-rules";
import type { SupportLocale } from "@/lib/i18n/locales";

type Row = { href: string; title: string; subtitle?: string; done: number; total: number };

function pickNext<T extends { id: string }>(items: T[], doneIds: Set<string>): T | undefined {
  return items.find((item) => !doneIds.has(item.id)) ?? items[0];
}

/**
 * Home for a learner of German (permission germanTrack, Admins only for now): the next lesson, story,
 * word list and passage of the German track, each with how many are done. German content is separate
 * from English by id ("de-…"), so the progress it reads is already its own: every count below is the
 * German track's alone (lessons, stories, words, passages). The streak and the daily goal are one habit
 * for the whole account, so they are shared with English on purpose (any typing day keeps the streak).
 * The strip at the top is the German Today plan: a lesson, a story and a passage, ticked when done today.
 */
export async function GermanHome({
  userId,
  locale,
}: {
  userId: string | null;
  locale: SupportLocale | null;
}) {
  const say = (ar: string, en: string, es: string) =>
    locale === "ar" ? ar : locale === "es" ? es : en;
  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const learnerToday = localISODateInTimeZone(timeZone);
  const [lessons, stories, groups, passages, progress, passageProgress, wordProgress, ruleStates] =
    await Promise.all([
      getDraftLessonSummaries("normal", locale ?? undefined, "de").catch(() => []),
      getDraftLessonSummaries("stories", locale ?? undefined, "de").catch(() => []),
      getDraftWordGroupSummaries(locale ?? undefined, "de"),
      fetchGermanPassageSummaries(),
      userId ? fetchProgressCached(todayLocalISODate()).catch(() => undefined) : undefined,
      userId ? fetchPassageProgress(userId) : Promise.resolve([]),
      userId ? fetchWordProgressAction().catch(() => ({ completedWordIds: [] })) : undefined,
      // The German rules the learner has met (the rule table also holds their English ones: ids start with "de-").
      userId ? fetchLearnerRuleStates(userId).catch(() => []) : Promise.resolve([]),
    ]);
  // Words typed correctly in the German lists only: German word ids all start with "de-".
  const doneWords = new Set(
    (wordProgress?.completedWordIds ?? []).filter((id) => id.startsWith(GERMAN_ID_PREFIX)),
  );
  const groupDone = (group: (typeof groups)[number]) =>
    group.wordIds.filter((id) => doneWords.has(id)).length;
  const finishedGroups = groups.filter((g) => g.wordCount > 0 && groupDone(g) >= g.wordCount);
  const germanCompletions = (progress?.completions ?? []).filter((c) =>
    c.lessonId.startsWith(GERMAN_ID_PREFIX),
  );
  const doneToday = (iso: string) =>
    learnerToday !== null && localISODateInTimeZone(timeZone, new Date(iso)) === learnerToday;
  const lessonToday = germanCompletions.some(
    (c) => c.mode === "normal" && doneToday(c.completedAt),
  );
  const storyToday = germanCompletions.some(
    (c) => c.mode === "stories" && doneToday(c.completedAt),
  );
  const passageToday = passageProgress.some((p) => p.completedAt && doneToday(p.completedAt));
  const plan = [
    { label: say("درس", "Lesson", "Lección"), done: lessonToday },
    { label: say("قصة", "Story", "Historia"), done: storyToday },
    { label: say("قراءة", "Passage", "Texto"), done: passageToday },
  ];
  const streak = progress?.streak.currentStreak ?? 0;
  const doneLessons = new Set((progress?.completions ?? []).map((entry) => entry.lessonId));
  const donePassages = new Set(
    passageProgress.filter((entry) => entry.completedAt).map((entry) => entry.passageId),
  );

  const nextLesson = pickNext(lessons, doneLessons);
  const nextStory = pickNext(stories, doneLessons);
  const nextPassage = pickNext(passages, donePassages);
  const nextGroup = groups.find((g) => !finishedGroups.includes(g)) ?? groups[0];

  const metRules = ruleStates.filter((row) => row.ruleId.startsWith(GERMAN_ID_PREFIX)).length;

  const rows: { label: string; row: Row | undefined }[] = [
    {
      label: say("الدرس التالي", "Next lesson", "Siguiente lección"),
      row: nextLesson && {
        href: `/learn/normal/${nextLesson.id}`,
        title: nextLesson.title,
        subtitle: nextLesson.supportTitle ?? nextLesson.titleAr,
        done: lessons.filter((l) => doneLessons.has(l.id)).length,
        total: lessons.length,
      },
    },
    {
      label: say("القصة التالية", "Next story", "Siguiente historia"),
      row: nextStory && {
        href: `/learn/stories/${nextStory.id}`,
        title: nextStory.title,
        subtitle: nextStory.supportTitle ?? nextStory.titleAr,
        done: stories.filter((l) => doneLessons.has(l.id)).length,
        total: stories.length,
      },
    },
    {
      label: say("قائمة كلمات", "Word list", "Lista de palabras"),
      row: nextGroup && {
        href: `/learn/word-lists/${nextGroup.id}`,
        title: nextGroup.title,
        subtitle: nextGroup.supportTitle ?? nextGroup.titleAr,
        done: finishedGroups.length,
        total: groups.length,
      },
    },
    {
      label: say("القاعدة اليومية", "Rule of the day", "Regla del día"),
      row: {
        href: "/learn/today/rule?daily=1",
        title: "Regel des Tages",
        subtitle: say(
          "قاعدة جديدة كل يوم بالشرح، ثم تمرين قصير",
          "One new rule a day, then a short practice",
          "Una regla nueva al día y una práctica corta",
        ),
        done: metRules,
        total: ALL_DE_RULES.length,
      },
    },
    {
      label: say("قواعدي", "My rules", "Mis reglas"),
      row: {
        href: "/learn/rules",
        title: "Grammatik",
        subtitle: say(
          "كل قواعد الألمانية الـ150 في مكان واحد",
          "All 150 German rules in one place",
          "Las 150 reglas de alemán en un solo lugar",
        ),
        done: metRules,
        total: ALL_DE_RULES.length,
      },
    },
    {
      label: say("قراءة", "Passage", "Texto"),
      row: nextPassage && {
        href: `/learn/passages/${nextPassage.id}`,
        title: nextPassage.title,
        subtitle: nextPassage.summary,
        done: passages.filter((p) => donePassages.has(p.id)).length,
        total: passages.length,
      },
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <h1 className="text-2xl font-semibold" dir="ltr">
        Heute
      </h1>
      <p className="text-muted-foreground mt-1 text-sm" dir="auto">
        {say(
          "مسار الألمانية: درس وقصة وكلمات وقراءة. غيّر اللغة من الشريحة في الأعلى.",
          "The German track: a lesson, a story, words and a passage. Switch language with the chip above.",
          "El curso de alemán: una lección, una historia, palabras y un texto. Cambia de idioma con el botón de arriba.",
        )}
      </p>
      {userId && (
        <div className="border-border bg-card mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border px-5 py-4">
          <span className="flex items-center gap-2 font-semibold tabular-nums" dir="ltr">
            <Flame className="text-primary size-5" aria-hidden="true" />
            {streak}
            <span className="text-muted-foreground text-xs font-medium" dir="auto">
              {say("يوم متتالي", "day streak", "días seguidos")}
            </span>
          </span>
          <ul
            className="flex flex-wrap items-center gap-2"
            aria-label={say("خطة اليوم", "Today's plan", "Plan de hoy")}
          >
            {plan.map((step) => (
              <li
                key={step.label}
                className={
                  step.done
                    ? "border-primary bg-primary text-primary-foreground flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm"
                    : "border-border text-muted-foreground flex items-center gap-1.5 rounded-full border border-dashed px-3 py-1 text-sm"
                }
                dir="auto"
              >
                {step.done && <Check className="size-3.5" aria-hidden="true" />}
                {step.label}
              </li>
            ))}
          </ul>
          <span className="text-muted-foreground ms-auto text-xs tabular-nums" dir="auto">
            {say(
              `كلمات ألمانية: ${doneWords.size}`,
              `German words: ${doneWords.size}`,
              `Palabras en alemán: ${doneWords.size}`,
            )}
          </span>
        </div>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {rows.map(({ label, row }) =>
          row ? (
            <Link
              key={label}
              href={row.href}
              className="border-border bg-card hover:bg-muted/40 focus-visible:ring-ring flex flex-col gap-1.5 rounded-2xl border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span
                className="text-muted-foreground text-xs font-medium tracking-wide uppercase"
                dir="auto"
              >
                {label}
              </span>
              <span className="text-lg font-semibold" dir="ltr">
                {row.title}
              </span>
              {row.subtitle && (
                <span className="text-muted-foreground line-clamp-2 text-sm" dir="auto">
                  {row.subtitle}
                </span>
              )}
              <span className="text-muted-foreground mt-2 text-xs tabular-nums" dir="ltr">
                {row.done} / {row.total}
              </span>
            </Link>
          ) : (
            <div
              key={label}
              className="border-border text-muted-foreground rounded-2xl border border-dashed p-5 text-sm"
              dir="auto"
            >
              {label}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
