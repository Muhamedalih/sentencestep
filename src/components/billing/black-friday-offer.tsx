"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { blackFridayStrings } from "@/lib/billing/black-friday-strings";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import { cn } from "@/lib/utils";

const PLAN_NAME_KEYS = { "1m": "plan1m", "3m": "plan3m", "6m": "plan6m" } as const;

function left(endsAt: string): number {
  return Math.max(0, Math.floor((Date.parse(endsAt) - Date.now()) / 1000));
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

/** The time left until the sale ends, counted down every second from the fixed end time (the same for everyone). */
function Countdown({ endsAt }: { endsAt: string }) {
  const { locale, displayLocale } = useLocale();
  const s = blackFridayStrings(locale ?? displayLocale);
  const [seconds, setSeconds] = useState(() => left(endsAt));
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(left(endsAt)), 1000);
    return () => window.clearInterval(timer);
  }, [endsAt]);
  const units = [
    { value: Math.floor(seconds / 86400), label: s.days },
    { value: Math.floor((seconds % 86400) / 3600), label: s.hours },
    { value: Math.floor((seconds % 3600) / 60), label: s.minutes },
    { value: seconds % 60, label: s.seconds },
  ];
  return (
    <div dir="ltr" className="grid grid-cols-4 gap-1.5" role="timer" aria-live="off">
      {units.map((unit, index) => (
        <div
          key={unit.label}
          className="rounded-xl border border-[#2a2a36] bg-[#16161e] px-1 pt-2 pb-1.5 text-center"
        >
          <div
            className={cn(
              "text-[22px] leading-none font-bold tabular-nums",
              index === 3 && "text-[#ff4d3d]",
            )}
          >
            {pad(unit.value)}
          </div>
          <div dir="auto" className="mt-1 text-[10.5px] text-[#a3a3b3]">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Step one of the Black Friday pop-up (permission blackFriday): the sale, the countdown to its end and
 * the two plans on sale with the full price struck through, one of them picked by the learner (3 months
 * «Most chosen», 6 months «Recommended», picked at first). Its button opens the pop-up's payment step
 * (only the way to pay); a visitor who is not signed in gets a sign-in link instead.
 */
export function BlackFridayOffer({
  plans,
  percent,
  endsAt,
  titleId,
  selectedId,
  onSelect,
  cta,
  onLater,
}: {
  plans: PlanView[];
  percent: number;
  endsAt: string;
  titleId: string;
  /** The plan the learner picked here (3 or 6 months); step two pays for it. */
  selectedId: PlanId;
  onSelect: (plan: PlanId) => void;
  /** The button (or the sign-in link) that leads on. */
  cta: (label: { signedIn: string; guest: string }) => ReactNode;
  onLater: () => void;
}) {
  const { t, locale, displayLocale } = useLocale();
  const s = blackFridayStrings(locale ?? displayLocale);
  const onSale = plans.flatMap((plan) => (plan.was ? [{ ...plan, wasPrice: plan.was.price }] : []));

  return (
    <div className="relative flex flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(closest-side,rgba(255,77,61,0.28),transparent_70%)]"
      />
      <div className="relative grid justify-items-center gap-1 text-center">
        <span className="rounded-full border border-[#2a2a36] bg-[#16161e] px-3 py-1 text-[11px] font-bold tracking-[0.22em]">
          BLACK FRIDAY
        </span>
        <p
          dir="ltr"
          className="mt-1 bg-gradient-to-b from-white via-[#ff7a45] to-[#ff4d3d] bg-clip-text text-[56px] leading-[0.95] font-bold tracking-tight text-transparent"
        >
          -{percent}
          <span className="text-[28px]">%</span>
        </p>
        <h2 id={titleId} dir="auto" className="text-lg font-bold text-balance">
          {s.heading}
        </h2>
        <p dir="auto" className="text-[13px] text-[#a3a3b3]">
          {s.subheading}
        </p>
      </div>

      <div className="relative mt-3.5 mb-3 grid gap-1.5">
        <p dir="auto" className="text-center text-xs text-[#a3a3b3]">
          {s.endsIn}
        </p>
        <Countdown endsAt={endsAt} />
      </div>

      <div role="radiogroup" aria-label={s.heading} className="grid gap-2.5 pt-1">
        {onSale.map((plan) => {
          const checked = plan.id === selectedId;
          const tag =
            plan.id === "6m"
              ? { text: s.recommended, className: "bg-[#ff4d3d] text-white" }
              : { text: s.mostChosen, className: "bg-[#6f7dff] text-white" };
          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => onSelect(plan.id)}
              className={cn(
                "relative flex items-center gap-3 rounded-[14px] border bg-[#16161e] px-3 pt-3.5 pb-2.5 text-start transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white",
                checked
                  ? "border-white shadow-[inset_0_0_0_1px_#fff]"
                  : "border-[#2a2a36] hover:border-[#44445a]",
              )}
            >
              <span
                dir="auto"
                className={cn(
                  "absolute start-3 -top-2.5 rounded-full px-2.5 py-px text-[11px] font-semibold",
                  tag.className,
                )}
              >
                {tag.text}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full border-[1.5px]",
                  checked ? "border-white bg-white" : "border-[#6b6b80]",
                )}
              >
                {checked && <span className="size-2 rounded-full bg-[#0d0d12]" />}
              </span>
              <span className="min-w-0 flex-1">
                <span dir="auto" className="block text-sm font-semibold">
                  {t.premium[PLAN_NAME_KEYS[plan.id]]}
                </span>
                <span dir="auto" className="block text-[11.5px] text-[#a3a3b3]">
                  {s.perMonthLine.replace("{amount}", plan.perMonth)}
                </span>
              </span>
              <span dir="ltr" className="flex shrink-0 items-baseline gap-2">
                <span className="text-[13px] text-[#a3a3b3] line-through decoration-[#ff4d3d]">
                  {plan.wasPrice}
                </span>
                <span className="text-xl font-bold">{plan.price}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3.5">{cta({ signedIn: s.cta, guest: s.signInCta })}</div>
      <p dir="auto" className="mt-2.5 text-center text-[11px] text-[#8a8da1]">
        {s.footer}
      </p>
      <button
        type="button"
        onClick={onLater}
        className="mx-auto mt-1 text-xs text-[#a3a3b3] underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {s.later}
      </button>
    </div>
  );
}
