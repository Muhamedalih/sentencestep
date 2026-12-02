import type { Metadata } from "next";

import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { formatAdminDateTime } from "@/lib/admin/format-date-time";
import { getPopupCounter } from "@/lib/admin/black-friday-queries";
import {
  SUBSCRIBE_REMINDER_SINCE,
  SUBSCRIBE_REMINDER_SOURCE,
} from "@/lib/billing/subscribe-reminder";
import { formatUsd } from "@/lib/billing/pricing";
import { BLACK_FRIDAY_FOLLOW_DAYS, type BfOutcome } from "@/lib/black-friday/readout";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Subscribe reminder",
};

const OUTCOME_LABELS: Record<BfOutcome, string> = {
  paid: "Paid",
  pay_pressed: "Pressed pay, not paid",
  pressed: "Pressed the button only",
};

function Figure({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="border-border rounded-xl border p-4">
      <p className="text-muted-foreground text-xs font-medium" dir="auto">
        {label}
      </p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {note && <p className="text-muted-foreground mt-1 text-xs">{note}</p>}
    </div>
  );
}

export default async function AdminSubscribeReminderPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const counter = await getPopupCounter(SUBSCRIBE_REMINDER_SOURCE, SUBSCRIBE_REMINDER_SINCE);
  const ofShown = (n: number) =>
    counter.shown.members === 0 ? "—" : `${Math.round((n / counter.shown.members) * 100)}%`;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Subscribe reminder</h1>
        <p className="text-muted-foreground mt-1 max-w-3xl">
          The subscribe reminder pop-up (permission subscribeReminder): how many saw it, pressed its
          button, pressed pay in it, and paid. Counted since{" "}
          {formatAdminDateTime(SUBSCRIBE_REMINDER_SINCE)} (Baghdad time). Admins and editors are
          left out.
          {counter.staffRows > 0
            ? ` Your own and editors' openings and presses, not counted below: ${counter.staffRows}.`
            : ""}
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Step by step (members, each counted once)</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Figure
            label="Saw the pop-up"
            value={counter.shown.members}
            note={`${counter.shown.total} openings in all`}
          />
          <Figure
            label="Pressed «اشترك الآن»"
            value={counter.pressed.members}
            note={`${ofShown(counter.pressed.members)} of those who saw it`}
          />
          <Figure
            label="Pressed pay in the pop-up"
            value={counter.payPressed.members}
            note={`${ofShown(counter.payPressed.members)} of those who saw it`}
          />
          <Figure
            label="Paid"
            value={counter.paidPeople}
            note={`${formatUsd(counter.paidCents)} · ${ofShown(counter.paidPeople)} of those who saw it`}
          />
        </div>
        <p className="text-muted-foreground max-w-3xl text-xs">
          “Paid” means a completed payment by the same person within {BLACK_FRIDAY_FOLLOW_DAYS} days
          after their first press on the pop-up, even if they finished it from the plans page.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Visitors without an account</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Figure label="Openings of the pop-up" value={counter.shown.guests} />
          <Figure
            label="Presses on «سجّل الدخول واشترك»"
            value={counter.pressed.guests}
            note="Presses, not people; they go to sign-in"
          />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">For comparison</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Figure
            label="All payments since then"
            value={counter.allSalePaid.orders}
            note={`${formatUsd(counter.allSalePaid.cents)}, from the pop-up or any other way in`}
          />
        </div>
      </section>

      {counter.people.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">The people who pressed</h2>
          <div className="border-border overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="text-muted-foreground text-xs">
                <tr className="border-border border-b">
                  <th className="px-4 py-2 font-medium">First press (Baghdad)</th>
                  <th className="px-4 py-2 font-medium">Account</th>
                  <th className="px-4 py-2 font-medium">Country</th>
                  <th className="px-4 py-2 font-medium">Result</th>
                  <th className="px-4 py-2 font-medium">Plan</th>
                  <th className="px-4 py-2 font-medium">Paid</th>
                </tr>
              </thead>
              <tbody>
                {counter.people.slice(0, 100).map((person) => (
                  <tr key={person.userId} className="border-border/60 border-b last:border-0">
                    <td className="px-4 py-2 whitespace-nowrap">
                      {formatAdminDateTime(person.firstPressAt)}
                    </td>
                    <td className="px-4 py-2">{counter.emails.get(person.userId) ?? "—"}</td>
                    <td className="px-4 py-2 uppercase">{person.country ?? "—"}</td>
                    <td className="px-4 py-2">{OUTCOME_LABELS[person.outcome]}</td>
                    <td className="px-4 py-2">
                      {person.plan
                        ? `${person.plan}${person.method ? ` · ${person.method}` : ""}`
                        : "—"}
                    </td>
                    <td className="px-4 py-2 tabular-nums">
                      {person.paidCents > 0 ? formatUsd(person.paidCents) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
