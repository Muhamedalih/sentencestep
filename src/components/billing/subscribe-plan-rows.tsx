"use client";

import type { ReactNode } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import type { SubscribeReminderStrings } from "@/lib/billing/subscribe-reminder-strings";
import { cn } from "@/lib/utils";

export const PLAN_NAME_KEYS = { "1m": "plan1m", "3m": "plan3m", "6m": "plan6m" } as const;

/** The gold of Home's Premium strip: the badge and the picked plan only, so black and white stay the ground. */
export const GOLD = "var(--th-gold,#f2c94c)";

/** The three plans of the subscribe reminder in order (1 month, 3 months «Most chosen», 6 months «Recommended»), each with its real saving. */
export function SubscribePlanRows({
  plans,
  selectedId,
  onSelect,
  s,
  subline,
}: {
  plans: PlanView[];
  selectedId: PlanId;
  onSelect: (plan: PlanId) => void;
  s: SubscribeReminderStrings;
  /** The small line under the plan's name. */
  subline: (plan: PlanView) => ReactNode;
}) {
  const { t } = useLocale();
  return (
    <div role="radiogroup" aria-label={s.plansLabel} className="grid gap-2.5 pt-1">
      {plans.map((plan) => {
        const checked = plan.id === selectedId;
        const tag =
          plan.id === "6m"
            ? { text: s.recommended, className: "bg-[#ff4d3d] text-white" }
            : plan.id === "3m"
              ? {
                  text: s.mostChosen,
                  className:
                    "bg-[color:var(--th-chosen,#6f7dff)] text-[color:var(--th-chosen-ink,#fff)]",
                }
              : null;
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
                ? "border-[rgba(var(--th-gold-rgb,242,201,76),0.55)] shadow-[inset_0_0_0_1px_rgba(var(--th-gold-rgb,242,201,76),0.55)]"
                : "border-[#2a2a36] hover:border-[#44445a]",
            )}
          >
            {tag && (
              <span
                dir="auto"
                className={cn(
                  "absolute start-3 -top-2.5 rounded-full px-2.5 py-px text-[11px] font-semibold",
                  tag.className,
                )}
              >
                {tag.text}
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full border-[1.5px]",
                checked ? "" : "border-[#6b6b80]",
              )}
              style={checked ? { borderColor: GOLD, backgroundColor: GOLD } : undefined}
            >
              {checked && <span className="size-2 rounded-full bg-[#0d0d12]" />}
            </span>
            <span className="min-w-0 flex-1">
              <span dir="auto" className="block text-sm font-semibold">
                {t.premium[PLAN_NAME_KEYS[plan.id]]}
              </span>
              <span dir="auto" className="block text-[11.5px] text-[#a3a3b3]">
                {subline(plan)}
              </span>
            </span>
            <span dir="ltr" className="flex shrink-0 items-baseline gap-2">
              {plan.savingsPercent !== null && (
                <span className="rounded-full border border-[rgba(62,207,142,0.35)] px-[7px] py-px text-[11px] font-semibold text-[#3ecf8e]">
                  -{plan.savingsPercent}%
                </span>
              )}
              {plan.was && (
                <span className="text-xs text-[#a3a3b3] line-through">{plan.was.price}</span>
              )}
              <span className="text-xl font-bold">{plan.price}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
