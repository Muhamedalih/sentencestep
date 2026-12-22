"use client";

import type { ReactNode } from "react";

import { GOLD, SubscribePlanRows } from "@/components/billing/subscribe-plan-rows";
import { useLocale } from "@/components/providers/locale-provider";
import { subscribeReminderStrings } from "@/lib/billing/subscribe-reminder-strings";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";

/**
 * Step one of the subscribe reminder (permission subscribeReminder): the Black Friday pop-up's frame
 * at the visitor's normal prices. A gold PREMIUM badge, the 6-month plan's price per day, the real
 * rating line, what Premium opens, the three plans in order (1 month, 3 months «Most chosen», 6
 * months «Recommended», picked at first) with each plan's real saving against paying month by month,
 * and a small line beside the usual price of the well-known language apps. Its button opens the
 * pop-up's payment step (only the way to pay); a visitor who is not signed in gets a sign-in link.
 */
export function SubscribeReminderOffer({
  plans,
  titleId,
  selectedId,
  onSelect,
  rating,
  cta,
  onLater,
}: {
  plans: PlanView[];
  titleId: string;
  /** The plan the learner picked here; step two pays for it. */
  selectedId: PlanId;
  onSelect: (plan: PlanId) => void;
  /** The real rating line (the same as the upgrade pop-up's), or null when it is switched off. */
  rating: ReactNode;
  /** The button (or the sign-in link) that leads on. */
  cta: (label: { signedIn: string; guest: string }) => ReactNode;
  onLater: () => void;
}) {
  const { locale, displayLocale } = useLocale();
  const s = subscribeReminderStrings(locale ?? displayLocale);
  const longest = plans.find((plan) => plan.id === "6m") ?? plans.at(-1)!;
  const lowestPerMonth = longest.perMonth;

  return (
    <div className="relative flex flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-52 bg-[radial-gradient(closest-side,rgba(var(--th-gold-rgb,242,201,76),0.07),transparent_75%)]"
      />
      <div className="relative grid justify-items-center gap-1 text-center">
        <span
          className="rounded-md px-2.5 py-[3px] text-[11px] font-bold tracking-[0.16em] text-[#1d1608]"
          style={{ backgroundColor: GOLD }}
        >
          PREMIUM
        </span>
        <p
          dir="ltr"
          className="mt-1.5 text-[42px] leading-[0.95] font-semibold tracking-tight text-[#e9eaf2]"
        >
          {longest.perDay}
          <span className="ms-1 text-lg font-medium text-[#a3a3b3]">{s.perDayUnit}</span>
        </p>
        <h2 id={titleId} dir="auto" className="mt-1 text-lg font-bold text-balance">
          {s.heading}
        </h2>
        <p dir="auto" className="text-[13px] text-[#a3a3b3]">
          {s.subheading.replace("{amount}", longest.perDay)}
        </p>
        {rating}
      </div>

      <div className="relative mt-3.5 mb-3 grid grid-cols-3 gap-1.5">
        {s.unlocks.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[#2a2a36] bg-[#16161e] px-1 pt-2 pb-1.5 text-center"
          >
            <b dir="auto" className="block text-[13px] font-semibold">
              {item.title}
            </b>
            <span dir="auto" className="text-[10.5px] text-[#a3a3b3]">
              {item.sub}
            </span>
          </div>
        ))}
      </div>

      <SubscribePlanRows
        plans={plans}
        selectedId={selectedId}
        onSelect={onSelect}
        s={s}
        subline={(plan) => s.perMonthLine.replace("{amount}", plan.perMonth)}
      />

      <p dir="auto" className="mt-3 text-center text-xs leading-relaxed text-[#a3a3b3]">
        <span>
          {s.compareOthers}{" "}
          <span className="line-through decoration-[#ff4d3d]">{s.compareOthersPrice}</span>
        </span>
        <span aria-hidden="true"> · </span>
        <span className="inline-block">
          {s.compareUs.split("{amount}")[0]}
          <b dir="ltr" className="font-semibold" style={{ color: GOLD }}>
            {lowestPerMonth}
          </b>
          {s.compareUs.split("{amount}")[1]}
        </span>
      </p>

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
