import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { MUTED } from "@/components/admin/console/ui";
import { percentText, windowFigures, type WindowFigures } from "@/lib/admin/subscribe-window";
import { getStaffIds, getWindowDays } from "@/lib/admin/subscribe-window-queries";
import { cn } from "@/lib/utils";

const CARD =
  "bg-card border-border flex min-h-[92px] items-center gap-3 rounded-2xl border px-4 py-3.5 lg:px-5";

const number = (value: number) => value.toLocaleString("en-US");

function Before({ label, figures }: { label: string; figures: WindowFigures }) {
  return (
    <p className={MUTED}>
      {label} <b className="text-foreground tabular-nums">{number(figures.pressed)}</b> من{" "}
      {number(figures.users)} · {percentText(figures.pressed, figures.users)}
    </p>
  );
}

export function WindowCounterWaiting() {
  return (
    <div className={CARD}>
      <p className={MUTED}>نافذة الاشتراك: جارٍ العد…</p>
    </div>
  );
}

/** Home's third counter: how many people pressed the subscribe window today, out of how many. */
export async function WindowCounter() {
  let week: Awaited<ReturnType<typeof getWindowDays>>;
  let staff: Set<string>;
  try {
    [week, staff] = await Promise.all([getWindowDays(7), getStaffIds()]);
  } catch (error) {
    console.error("[admin-home] could not read the subscribe window", error);
    return (
      <div className={CARD}>
        <p className={MUTED}>تعذّرت قراءة عدّاد نافذة الاشتراك. حدّث الصفحة.</p>
      </div>
    );
  }
  const today = windowFigures(week.slice(0, 1), staff);
  return (
    <Link href="/admin/subscribe-window" className={cn(CARD, "hover:border-muted-foreground")}>
      <div className="grid min-w-0 flex-1 gap-x-6 gap-y-1.5 *:min-w-0 lg:flex lg:items-center">
        <div className="lg:flex-1">
          <p className="text-[15px] font-semibold">ضغطوا على نافذة الاشتراك اليوم</p>
          <div className="flex items-baseline gap-2.5">
            <b className="text-[33px] leading-[1.12] tracking-[-0.02em] tabular-nums">
              {number(today.pressed)}
            </b>
            <p className={MUTED}>من {number(today.users)} مستخدم اليوم</p>
            <b className="text-lg tabular-nums">{percentText(today.pressed, today.users)}</b>
          </div>
        </div>
        <div className="grid gap-y-0.5">
          {week[1] && <Before label="أمس" figures={windowFigures(week.slice(1, 2), staff)} />}
          <Before label="آخر 7 أيام" figures={windowFigures(week, staff)} />
        </div>
      </div>
      <ChevronRight aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
    </Link>
  );
}
