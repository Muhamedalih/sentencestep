import type { CSSProperties, ReactNode } from "react";
import { Cairo } from "next/font/google";
import Link from "next/link";
import { Check, Lock } from "lucide-react";

import { ClarityPaymentDone } from "@/components/app/clarity-moments";
import { PaymentStatusRefresh } from "@/components/billing/payment-status-refresh";
import { ReportPaymentProblem } from "@/components/billing/report-payment-problem";
import { LogoMark } from "@/components/layout/logo";
import {
  SPARK_BODY,
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_PINK,
  SPARK_VIEWBOX,
  type SparkFace,
} from "@/components/spark/geometry";
import { SparkEyes } from "@/components/spark/spark-shape";
import { premiumShelf, type ShelfStep } from "@/lib/billing/after-payment-shelf";
import { afterPaymentStrings, type AfterPaymentStrings } from "@/lib/billing/after-payment-strings";
import type { PaymentReportCategory, PaymentReportContext } from "@/lib/billing/payment-report";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { formatLongDate } from "@/lib/i18n/format-date";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { TargetLanguage } from "@/lib/learn-language";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { thirtyDayPlan } from "@/lib/progress/thirty-day-plan";
import { getLibraryTotals } from "@/lib/stats/library-counts-queries";

import css from "./after-payment.module.css";

/** Arabic letters come after Inter, which has none (as phone-visual/style.tsx does inside the app). */
const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
const FONT = `var(--font-inter),${cairo.style.fontFamily},ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif`;

/** What the payment turned out to be. */
export type AfterPaymentState =
  | {
      kind: "paid";
      /** The learner's first payment, or days added to a plan; null when that could not be read. */
      first: boolean | null;
      premiumUntil: string | null;
      /** The lesson they were stopped at, already checked (safeLessonPath). */
      backTo: string | null;
    }
  | { kind: "pending" | "review" | "failed" | "missing" };

const fill = (text: string, key: string, value: string | number) =>
  text.replace(`{${key}}`, String(value));

/**
 * The page after paying, the same one for every way to pay: the staircase of the subscribe page, whose
 * steps are what a plan opens. Once the payment is confirmed «شرارة» climbs it and each step she lands
 * on opens and says how much it holds; until then the steps stay locked. It only draws the state the
 * calling page has already decided (verifyAndFulfill); nothing here can change an order.
 */
export async function AfterPaymentPage({
  state,
  locale,
  homeLabel,
  reportContext = "default",
}: {
  state: AfterPaymentState;
  locale: SupportLocale | null;
  /** The logo's link, for a screen reader. */
  homeLabel: string;
  reportContext?: PaymentReportContext;
}) {
  const [language, totals, road, features] = await Promise.all([
    getLearnLanguage(),
    getLibraryTotals(),
    getWordsRoad(),
    getEffectiveFeatures(),
  ]);
  return (
    <AfterPaymentView
      state={state}
      locale={locale}
      homeLabel={homeLabel}
      reportContext={reportContext}
      language={language}
      shelf={premiumShelf({
        language,
        totals,
        roadWords: features.rollouts.core1000 ? road.words.length : null,
      })}
    />
  );
}

export function AfterPaymentView({
  state,
  locale,
  homeLabel,
  reportContext,
  language,
  shelf,
}: {
  state: AfterPaymentState;
  locale: SupportLocale | null;
  homeLabel: string;
  reportContext: PaymentReportContext;
  language: TargetLanguage;
  shelf: readonly ShelfStep[];
}) {
  const s = afterPaymentStrings(locale);
  const paid = state.kind === "paid";
  const { title, lead, face } = headOf(state, s, locale);
  // Days added to a plan open nothing new, so nothing climbs.
  const motion = !paid
    ? state.kind === "pending"
      ? "wait"
      : "shut"
    : state.first === false
      ? "open"
      : "climb";

  return (
    <main
      className={css.page}
      data-motion={motion}
      dir={locale === "ar" ? "rtl" : "ltr"}
      style={{ "--n": shelf.length, fontFamily: FONT } as CSSProperties}
    >
      {paid && <ClarityPaymentDone />}
      {state.kind === "pending" && <PaymentStatusRefresh />}
      <div className={css.card}>
        <section className={css.stage}>
          <Link href="/learn" className={css.logo} dir="ltr" aria-label={homeLabel}>
            <LogoMark eyes={false} />
            SentenceStep
          </Link>
          <div className={css.head}>
            <h1 role="status" aria-live="polite">
              {title}
            </h1>
            {lead && <p>{lead}</p>}
          </div>
          <div className={css.stairs} dir="ltr">
            <ol>
              {shelf.map((step, index) => (
                <Step key={step.key} step={step} index={index} open={paid} s={s} locale={locale} />
              ))}
            </ol>
            <Climber face={face} paid={paid} steps={shelf.length} />
          </div>
        </section>
        <section className={css.panel}>
          <Panel state={state} s={s} german={language === "de"} reportContext={reportContext} />
        </section>
      </div>
    </main>
  );
}

function headOf(
  state: AfterPaymentState,
  s: AfterPaymentStrings,
  locale: SupportLocale | null,
): { title: string; lead: string | null; face: SparkFace } {
  switch (state.kind) {
    case "paid":
      return {
        title: state.first === false ? s.renewedTitle : s.paidTitle,
        lead: state.premiumUntil
          ? fill(s.activeUntil, "date", formatLongDate(state.premiumUntil, locale))
          : s.active,
        face: "happy",
      };
    case "pending":
      return { title: s.pendingTitle, lead: s.pendingLead, face: "idle" };
    case "review":
      return { title: s.reviewTitle, lead: s.reviewLead, face: "idle" };
    case "failed":
      return { title: s.failedTitle, lead: s.failedLead, face: "miss" };
    case "missing":
      return { title: s.missingTitle, lead: null, face: "think" };
  }
}

function Step({
  step,
  index,
  open,
  s,
  locale,
}: {
  step: ShelfStep;
  index: number;
  open: boolean;
  s: AfterPaymentStrings;
  locale: SupportLocale | null;
}) {
  const name = s.section[step.key];
  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <li style={{ "--i": index } as CSSProperties}>
      <span className={css.mark}>
        {open && <b>{step.count ?? <Check strokeWidth={3} aria-hidden="true" />}</b>}
        <Lock className={css.lock} strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className={css.name} dir={dir}>
        {open && <small>{step.count === null ? name : s.unit(step.key, step.count)}</small>}
        <small className={css.closed} aria-hidden={open || undefined}>
          {name}
        </small>
      </span>
    </li>
  );
}

/** «شرارة»: on the first step while the way is shut, and up to the last one once it opens. */
function Climber({ face, paid, steps }: { face: SparkFace; paid: boolean; steps: number }) {
  return (
    <svg
      viewBox={SPARK_VIEWBOX}
      className={css.spark}
      style={{ "--at": paid ? steps - 1 : 0 } as CSSProperties}
      data-steps={steps}
      aria-hidden="true"
    >
      <path d={SPARK_BODY.front} fill={SPARK_PINK} />
      <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.45} />
      {paid && (
        <g className={css.before}>
          <SparkEyes face="idle" blink={false} />
        </g>
      )}
      <g className={paid ? css.after : undefined}>
        <SparkEyes face={face} blink={false} />
      </g>
    </svg>
  );
}

function Panel({
  state,
  s,
  german,
  reportContext,
}: {
  state: AfterPaymentState;
  s: AfterPaymentStrings;
  german: boolean;
  reportContext: PaymentReportContext;
}) {
  const report = (category: PaymentReportCategory | null) => (
    <ReportPaymentProblem
      variant="bare"
      className={css.link}
      context={reportContext}
      defaultCategory={category}
    >
      {s.report}
    </ReportPaymentProblem>
  );

  switch (state.kind) {
    case "paid": {
      // «Your first 30 days» is made of Today's sessions, which the German course does not have.
      const plan = state.first && !german ? thirtyDayPlan() : null;
      const start = plan && fill(s.startNote, "n", plan.minutesPerSession);
      return (
        <>
          {plan && <FirstDays plan={plan} s={s} />}
          {state.first === false && <p className={css.note}>{s.renewedNote}</p>}
          {state.backTo ? (
            <>
              <Go href={state.backTo} note={s.resumeNote}>
                {s.resume}
              </Go>
              {plan && (
                <Link href="/learn" className={css.link}>
                  {s.start}
                </Link>
              )}
            </>
          ) : (
            <Go href="/learn" note={start}>
              {plan ? s.start : s.goOn}
            </Go>
          )}
        </>
      );
    }
    case "pending":
    case "review":
      return (
        <>
          <p className={css.note}>{state.kind === "pending" ? s.pendingNote : s.reviewNote}</p>
          <Go href="/learn" quiet>
            {s.back}
          </Go>
          {report("paid_not_active")}
        </>
      );
    case "failed":
    case "missing":
      return (
        <>
          <p className={css.note}>{state.kind === "failed" ? s.failedNote : s.missingNote}</p>
          <Go href="/upgrade">{s.retry}</Go>
          {report(state.kind === "failed" ? "payment_failed" : null)}
        </>
      );
  }
}

function Go({
  href,
  note,
  quiet,
  children,
}: {
  href: string;
  note?: string | null;
  quiet?: boolean;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={css.go} data-quiet={quiet ? "" : undefined}>
      <span>{children}</span>
      {note && <small>{note}</small>}
    </Link>
  );
}

/** What thirty of Today's sessions make available, in counts only: never a level or a promise. */
function FirstDays({
  plan,
  s,
}: {
  plan: ReturnType<typeof thirtyDayPlan>;
  s: AfterPaymentStrings;
}) {
  const title = fill(s.planTitle, "days", plan.days);
  const figures = [
    [plan.passages, s.planTexts],
    [plan.stories, s.planStories],
    [plan.words, s.planWords],
    [plan.sentences, s.planSentences],
  ] as const;
  return (
    <section aria-label={title} className={css.plan}>
      <div className={css.planHead}>
        <h2>{title}</h2>
        <span>{s.planPace}</span>
      </div>
      <div className={css.days} dir="ltr" aria-hidden="true">
        {Array.from({ length: plan.days }, (_, day) => (
          <i key={day} style={{ "--day": day / (plan.days - 1) } as CSSProperties} />
        ))}
      </div>
      <ul className={css.figures}>
        {figures.map(([count, label]) => (
          <li key={label}>
            <b>{count}</b> <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
