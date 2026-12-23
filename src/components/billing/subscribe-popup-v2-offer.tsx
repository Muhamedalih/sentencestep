"use client";

import { Fragment } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { Check, Lock } from "lucide-react";

import { VodafoneTile } from "@/components/billing/payment-logos";
import { GOLD, PLAN_NAME_KEYS, SubscribePlanRows } from "@/components/billing/subscribe-plan-rows";
import { useLocale } from "@/components/providers/locale-provider";
import type { WordsResult } from "@/lib/billing/lesson-finished";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import { subscribePopupV2Strings } from "@/lib/billing/subscribe-popup-v2-strings";
import { subscribeReminderStrings } from "@/lib/billing/subscribe-reminder-strings";
import type { SubscribePopupV2Data } from "@/lib/billing/upgrade-modal-data";
import type { GateProgress } from "@/lib/progress/honest-numbers";
import { cn } from "@/lib/utils";

const GREEN = "#3ecf8e";
const LATER =
  "mx-auto mt-2 px-2.5 py-1 text-[13px] text-[#a3a3b3] underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-white";

/** The same words with each {name} replaced by a node, so an amount keeps its own left-to-right direction. */
export function PopupText({ text, values }: { text: string; values: Record<string, ReactNode> }) {
  return (
    <>
      {text.split(/(\{\w+\})/).map((part, index) => {
        const name = /^\{(\w+)\}$/.exec(part)?.[1];
        return (
          <Fragment key={index}>
            {name && name in values ? <bdi>{values[name]}</bdi> : part}
          </Fragment>
        );
      })}
    </>
  );
}

/** What was locked: the words before its title («You tapped:», «Premium lesson:») and the title itself. */
export interface LockedThing {
  label: string;
  title: string;
}

/**
 * What the learner has just done, or has done so far, then what they pressed that is locked: the first
 * thing the offer says. Nothing for a newcomer who pressed nothing.
 */
function ResultStrip({
  result,
  progress,
  locked,
  besideClose,
}: {
  result: WordsResult | null;
  progress: GateProgress | null;
  locked: LockedThing | null;
  /** The pop-up's close button stands at the end of this line; a lock page has none. */
  besideClose: boolean;
}) {
  const { locale, displayLocale } = useLocale();
  const s = subscribePopupV2Strings(locale ?? displayLocale);
  const saved = result && result.saved > 0 && result.total > 0 ? result : null;
  if (!saved && !progress && !locked) return null;
  const left = saved ? saved.total - saved.saved : 0;
  const text = saved
    ? left > 0
      ? s.savedWords(saved)
      : s.topicDone(saved.title)
    : progress && s.wroteSentences(progress.sentences, progress.days);

  return (
    <div
      dir={(locale ?? displayLocale) === "ar" ? "rtl" : "ltr"}
      className={cn("mb-4 grid gap-[7px] text-start", besideClose && "mr-11")}
      data-popup-part="result"
    >
      {text && (
        <b className="flex items-center gap-2 text-[15px] leading-[1.45] font-[650]">
          <Check
            aria-hidden="true"
            className="size-4 shrink-0"
            strokeWidth={3}
            style={{ color: GREEN }}
          />
          <span className="min-w-0">{text}</span>
        </b>
      )}
      {saved && (
        <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-[3px] bg-[#24242e]">
          <span
            className="block h-full rounded-[3px]"
            style={{ width: `${(saved.saved / saved.total) * 100}%`, backgroundColor: GREEN }}
          />
        </span>
      )}
      {saved && left > 0 && (
        <span className="text-[12.5px] leading-normal text-[#a3a3b3]">{s.wordsLeft(left)}</span>
      )}
      {locked && (
        <span
          data-popup-part="locked"
          className="flex min-w-0 items-center gap-2 text-[13px] leading-normal text-[#a3a3b3]"
        >
          <Lock aria-hidden="true" className="size-4 shrink-0 p-px" />
          <span className="shrink-0">{locked.label}</span>
          <bdi className="truncate font-semibold text-white">{locked.title}</bdi>
        </span>
      )}
    </div>
  );
}

/**
 * Step one of the subscribe pop-up as redesigned from the research of 22 December 2026 (permission
 * subscribePopupV2): what the learner has just done, one heading, how much Premium opens beside how
 * much is free, the three plans, the real rating, one button that says what is bought and for how
 * much, and that nothing renews. In Egypt only, a row says that Vodafone Cash is there. The same offer
 * answers a press on something locked and is what a lock page shows, naming what is locked.
 */
export function SubscribePopupV2Offer({
  plans,
  popup,
  result,
  locked = null,
  heading = null,
  egpUnit,
  titleId,
  selectedId,
  onSelect,
  rating,
  cta,
  later,
}: {
  plans: PlanView[];
  popup: SubscribePopupV2Data;
  /** The word round that has just ended, when that is what opened the pop-up. */
  result: WordsResult | null;
  /** What the learner pressed, or the lock page they are on. */
  locked?: LockedThing | null;
  /** The caller's own heading (a series episode names itself); the usual one without it. */
  heading?: string | null;
  /** The word for Egyptian pounds. */
  egpUnit: string;
  titleId: string;
  selectedId: PlanId;
  onSelect: (plan: PlanId) => void;
  rating: ReactNode;
  cta: (label: { signedIn: ReactNode; guest: string }) => ReactNode;
  /** The quiet way out: closes the pop-up, or on a lock page leads back to the list. */
  later: (() => void) | { label: string; href: string };
}) {
  const { t, locale, displayLocale } = useLocale();
  const language = locale ?? displayLocale;
  const s = subscribePopupV2Strings(language);
  const sr = subscribeReminderStrings(language);
  const selected = plans.find((plan) => plan.id === selectedId) ?? plans.at(-1)!;
  const { counts } = popup;
  const boxes = counts
    ? [
        { count: counts.lessons, label: s.lessons },
        { count: counts.words, label: s.words },
        { count: counts.texts, label: s.texts },
      ]
    : null;

  return (
    <div className="flex flex-col">
      <ResultStrip
        result={result}
        progress={popup.progress}
        locked={locked}
        besideClose={typeof later === "function"}
      />

      <div className="grid justify-items-center text-center">
        <span
          className="rounded-md px-2.5 py-[3px] text-[11px] font-bold tracking-[0.16em] text-[#1d1608]"
          style={{ backgroundColor: GOLD }}
        >
          PREMIUM
        </span>
        <h2
          id={titleId}
          dir="auto"
          className="mt-[7px] text-[22px] leading-[1.4] font-bold text-balance"
        >
          {heading ?? sr.heading}
        </h2>
      </div>

      <div className="mt-3.5 mb-4 grid grid-cols-3 gap-1.5">
        {boxes
          ? boxes.map((box) => (
              <div
                key={box.label}
                className="rounded-xl border border-[#2a2a36] bg-[#16161e] px-1 pt-[9px] pb-2 text-center"
              >
                <b dir="ltr" className="block text-[21px] leading-tight font-bold tabular-nums">
                  {box.count.all}
                </b>
                <span dir="auto" className="block text-[12.5px] leading-normal font-semibold">
                  {box.label}
                </span>
                <span dir="auto" className="block text-[11px] leading-normal text-[#a3a3b3]">
                  <PopupText text={s.free} values={{ count: box.count.free }} />
                </span>
              </div>
            ))
          : sr.unlocks.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#2a2a36] bg-[#16161e] px-1 pt-[9px] pb-2 text-center"
              >
                <b dir="auto" className="block text-[12.5px] leading-normal font-semibold">
                  {item.title}
                </b>
                <span dir="auto" className="block text-[11px] leading-normal text-[#a3a3b3]">
                  {item.sub}
                </span>
              </div>
            ))}
      </div>

      <SubscribePlanRows
        plans={plans}
        selectedId={selectedId}
        onSelect={onSelect}
        s={sr}
        subline={(plan) => (
          <PopupText
            text={plan.id === "6m" ? s.monthAndDay : sr.perMonthLine}
            values={{ amount: plan.perMonth, month: plan.perMonth, day: plan.perDay }}
          />
        )}
      />

      {rating && <div className="mt-3.5">{rating}</div>}

      {popup.egypt && (
        <div
          data-popup-part="egypt"
          className="mt-3 flex items-center gap-2.5 rounded-[14px] border border-[#e60000]/45 bg-[#2a1214] px-3 py-2 text-start"
        >
          <VodafoneTile className="size-8 shrink-0 overflow-hidden rounded-[9px]" />
          <div className="min-w-0 flex-1">
            <p dir="auto" className="text-sm leading-snug font-bold text-white">
              {s.egyptTitle}
            </p>
            <p dir="auto" className="text-xs leading-normal text-[#f3b4b4]">
              <PopupText text={s.egyptNote} values={{ amount: `${selected.egp} ${egpUnit}` }} />
            </p>
          </div>
        </div>
      )}

      <div className="mt-3">
        {cta({
          signedIn: (
            <>
              <PopupText text={s.cta} values={{ plan: t.premium[PLAN_NAME_KEYS[selected.id]] }} />
              {" · "}
              <bdi>{selected.price}</bdi>
            </>
          ),
          guest: s.signInCta,
        })}
      </div>

      <p
        dir="auto"
        className="mt-3 flex items-center justify-center gap-[7px] text-center text-[13.5px] leading-normal text-[#dcdde6]"
      >
        <Check
          aria-hidden="true"
          className="size-4 shrink-0"
          strokeWidth={3}
          style={{ color: GREEN }}
        />
        {s.once}
      </p>
      {typeof later === "function" ? (
        <button type="button" onClick={later} className={LATER}>
          {sr.later}
        </button>
      ) : (
        <Link href={later.href} dir="auto" className={LATER}>
          {later.label}
        </Link>
      )}
    </div>
  );
}
