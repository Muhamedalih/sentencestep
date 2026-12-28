"use client";

import type { CSSProperties, ReactNode } from "react";
import { Check, X } from "lucide-react";

import { VodafoneTile } from "@/components/billing/payment-logos";
import { PopupText } from "@/components/billing/subscribe-popup-v2-offer";
import { PLAN_NAME_KEYS } from "@/components/billing/subscribe-plan-rows";
import { useLocale } from "@/components/providers/locale-provider";
import { Spark } from "@/components/spark/spark";
import type { WordsResult } from "@/lib/billing/lesson-finished";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import { subscribePopupV2Strings } from "@/lib/billing/subscribe-popup-v2-strings";
import { subscribeReminderStrings } from "@/lib/billing/subscribe-reminder-strings";
import type { SubscribePopupV2Data } from "@/lib/billing/upgrade-modal-data";
import { cn } from "@/lib/utils";

import { stageClass, stageCss as css, useTextDir } from "./stage";

/** The road drawn small: nine steps, the first two climbed. */
const STEPS = 9;
const CLIMBED = 2;
const after = (index: number) => ({ "--after": `${index * 110}ms` }) as CSSProperties;

/**
 * The subscribe page after a word round (permission wordActs): the same offer as the pop-up (its figures,
 * plans and words), drawn as one page of the quiet stage. The way to pay stays the usual window.
 */
export function StageSubscribe({
  plans,
  popup,
  result,
  egpUnit,
  titleId,
  selectedId,
  onSelect,
  onLater,
  closeLabel,
  cta,
}: {
  plans: PlanView[];
  popup: SubscribePopupV2Data;
  result: WordsResult | null;
  /** The word for Egyptian pounds. */
  egpUnit: string;
  titleId: string;
  selectedId: PlanId;
  onSelect: (plan: PlanId) => void;
  onLater: () => void;
  closeLabel: string;
  cta: (label: { signedIn: ReactNode; guest: string }, className: string) => ReactNode;
}) {
  const { t, locale, displayLocale } = useLocale();
  const dir = useTextDir();
  const language = locale ?? displayLocale;
  const s = subscribePopupV2Strings(language);
  const sr = subscribeReminderStrings(language);
  const selected = plans.find((plan) => plan.id === selectedId) ?? plans.at(-1)!;
  const { counts, progress } = popup;
  const done = result
    ? result.saved >= result.total
      ? s.topicDone(result.title)
      : s.savedWords(result)
    : progress && s.wroteSentences(progress.sentences, progress.days);

  return (
    <div className={stageClass()}>
      <div className={css.top} dir="ltr">
        <button type="button" className={css.leave} aria-label={closeLabel} onClick={onLater}>
          <X strokeWidth={2.1} aria-hidden="true" />
        </button>
      </div>
      <div className={css.subscribe} dir={dir}>
        <div>
          {done && (
            <p className={cn(css.result, css.soft)}>
              <Check strokeWidth={3} aria-hidden="true" />
              <span>{done}</span>
            </p>
          )}
          <h2 id={titleId} className={css.soft} style={after(1)}>
            {sr.heading}
          </h2>
          <div className={cn(css.climb, css.soft)} style={after(2)} dir="ltr" aria-hidden="true">
            {Array.from({ length: STEPS }, (_, index) => (
              <i
                key={index}
                data-on={index < CLIMBED ? "" : undefined}
                style={{ height: `${16 + index * 10.5}%` }}
              />
            ))}
            <Spark face="happy" still />
          </div>
          <div className={cn(css.boxes, css.soft)} style={after(3)}>
            {counts
              ? [
                  { count: counts.words, label: s.words },
                  { count: counts.lessons, label: s.lessons },
                  { count: counts.texts, label: s.texts },
                ].map((box) => (
                  <div key={box.label}>
                    <b dir="ltr">{box.count.all}</b>
                    <span>{box.label}</span>
                    <small>
                      <PopupText text={s.free} values={{ count: box.count.free }} />
                    </small>
                  </div>
                ))
              : sr.unlocks.map((item) => (
                  <div key={item.title}>
                    <span>{item.title}</span>
                    <small>{item.sub}</small>
                  </div>
                ))}
          </div>
        </div>

        <div className={css.soft} style={after(4)}>
          <div className={css.plans} role="radiogroup" aria-label={sr.plansLabel}>
            {plans.map((plan) => {
              const tag =
                plan.id === "6m" ? sr.recommended : plan.id === "3m" ? sr.mostChosen : null;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="radio"
                  aria-checked={plan.id === selectedId}
                  onClick={() => onSelect(plan.id)}
                >
                  {tag && <em>{tag}</em>}
                  <i aria-hidden="true" />
                  <span>
                    <b>{t.premium[PLAN_NAME_KEYS[plan.id]]}</b>
                    <small>
                      <PopupText
                        text={plan.id === "6m" ? s.monthAndDay : sr.perMonthLine}
                        values={{
                          amount: plan.perMonth,
                          month: plan.perMonth,
                          day: plan.perDay,
                        }}
                      />
                    </small>
                  </span>
                  <strong dir="ltr">
                    {plan.was && <s>{plan.was.price}</s>}
                    {plan.price}
                  </strong>
                </button>
              );
            })}
          </div>
          {popup.egypt && (
            <p className={css.wallet}>
              <VodafoneTile className="size-8 shrink-0 overflow-hidden rounded-[9px]" />
              <span>
                <b>{s.egyptTitle}</b>
                <small>
                  <PopupText text={s.egyptNote} values={{ amount: `${selected.egp} ${egpUnit}` }} />
                </small>
              </span>
            </p>
          )}
          {cta(
            {
              signedIn: (
                <>
                  <PopupText
                    text={s.cta}
                    values={{ plan: t.premium[PLAN_NAME_KEYS[selected.id]] }}
                  />
                  {" · "}
                  <bdi dir="ltr">{selected.price}</bdi>
                </>
              ),
              guest: s.signInCta,
            },
            cn(css.btn, css.cta),
          )}
          <p className={css.once}>{s.once}</p>
          <button type="button" className={css.later} onClick={onLater}>
            {s.laterGoOn}
          </button>
        </div>
      </div>
    </div>
  );
}
