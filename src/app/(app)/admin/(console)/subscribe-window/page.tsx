import type { Metadata } from "next";

import { ChipLink, Figures, MUTED, Page, Panel, PanelHead } from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isAdmin } from "@/lib/admin/access";
import {
  dayStart,
  percentText,
  weekStartOf,
  WEEKS_SHOWN,
  windowFigures,
  type WindowDay,
  type WindowFigures,
} from "@/lib/admin/subscribe-window";
import { getStaffIds, getWindowDays } from "@/lib/admin/subscribe-window-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "نافذة الاشتراك" };

const number = (value: number) => value.toLocaleString("en-US");

function dayText(key: string, weekday: boolean): string {
  return new Date(dayStart(key)).toLocaleDateString("ar-IQ-u-nu-latn", {
    ...(weekday ? { weekday: "long" as const } : {}),
    day: "numeric",
    month: "long",
    timeZone: "Asia/Baghdad",
  });
}

interface Line {
  key: string;
  name: string;
  note?: string;
  figures: WindowFigures;
}

/** One day or one week per line: how many pressed, out of how many, and the share as a bar. */
function Lines({ lines }: { lines: readonly Line[] }) {
  const top = Math.max(0.0001, ...lines.map((line) => share(line.figures)));
  return (
    <div>
      {lines.map(({ key, name, note, figures }) => (
        <div key={key} className="border-border border-t py-3 first:border-t-0">
          <div className="flex items-baseline gap-3">
            <p className="min-w-0 flex-1 font-semibold">
              {name}
              {note && <span className="text-muted-foreground font-normal"> · {note}</span>}
            </p>
            <p className="shrink-0">
              <b className="text-lg tabular-nums">{number(figures.pressed)}</b>{" "}
              <span className="text-muted-foreground text-sm">من {number(figures.users)}</span>
            </p>
            <b className="w-14 shrink-0 text-right tabular-nums">
              {percentText(figures.pressed, figures.users)}
            </b>
          </div>
          <div aria-hidden="true" className="bg-muted my-1.5 h-1.5 overflow-hidden rounded-full">
            <div
              className="bg-primary h-full rounded-full"
              style={{ width: `${(share(figures) / top) * 100}%` }}
            />
          </div>
          <p className={MUTED}>
            ظهرت النافذة لـ {number(figures.shown)} · ضغط «اشترك الآن» {number(figures.button)} ·
            فتحها بنفسه {number(figures.opened)}
            {figures.guestPresses > 0 && ` · ضغطات الزوار ${number(figures.guestPresses)}`}
          </p>
        </div>
      ))}
    </div>
  );
}

const share = (figures: WindowFigures) =>
  figures.users === 0 ? 0 : figures.pressed / figures.users;

function weeksOf(days: readonly WindowDay[]): { start: string; days: WindowDay[] }[] {
  const weeks: { start: string; days: WindowDay[] }[] = [];
  for (const day of days) {
    const start = weekStartOf(day.key);
    const last = weeks.at(-1);
    if (last?.start === start) last.days.push(day);
    else weeks.push({ start, days: [day] });
  }
  return weeks;
}

/** Every day and every week of the subscribe window, behind Home's counter. */
export default async function AdminSubscribeWindowPage({
  searchParams,
}: {
  searchParams: Promise<{ by?: string }>;
}) {
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;
  // The middleware already keeps this to admins; the service-role read checks again.
  if (!(await isAdmin())) return null;

  const weekly = (await searchParams).by === "week";
  const [days, staff] = await Promise.all([getWindowDays(WEEKS_SHOWN * 7), getStaffIds()]);
  const today = windowFigures(days.slice(0, 1), staff);
  const seven = windowFigures(days.slice(0, 7), staff);
  const sevenBefore = days.length >= 14 ? windowFigures(days.slice(7, 14), staff) : null;

  const lines: Line[] = weekly
    ? weeksOf(days).map((week, index) => ({
        key: week.start,
        name: `${dayText(week.days.at(-1)!.key, false)} – ${dayText(week.days[0]!.key, false)}`,
        note:
          index === 0 ? "هذا الأسبوع حتى الآن" : week.days.length < 7 ? "أسبوع ناقص" : undefined,
        figures: windowFigures(week.days, staff),
      }))
    : days.map((day, index) => ({
        key: day.key,
        name: dayText(day.key, true),
        note: index === 0 ? "اليوم حتى الآن" : index === 1 ? "أمس" : undefined,
        figures: windowFigures([day], staff),
      }));

  return (
    <Page title="نافذة الاشتراك">
      <Figures
        items={[
          { label: `ضغطوا اليوم من ${number(today.users)}`, value: today.pressed },
          { label: "نسبة اليوم", value: percentText(today.pressed, today.users) },
          { label: `آخر 7 أيام من ${number(seven.users)}`, value: seven.pressed },
          {
            label: sevenBefore
              ? `نسبة آخر 7 أيام، وقبلها ${percentText(sevenBefore.pressed, sevenBefore.users)}`
              : "نسبة آخر 7 أيام",
            value: percentText(seven.pressed, seven.users),
          },
        ]}
      />
      <Panel>
        <PanelHead title={weekly ? "كل أسبوع" : "كل يوم"} />
        <div className="mb-2 flex flex-wrap gap-2">
          <ChipLink href="/admin/subscribe-window" active={!weekly}>
            يومي
          </ChipLink>
          <ChipLink href="/admin/subscribe-window?by=week" active={weekly}>
            أسبوعي
          </ChipLink>
        </div>
        <Lines lines={lines} />
      </Panel>
      <div className={cn(MUTED, "grid gap-1.5")}>
        <p>
          المستخدمون: كل من دخل بحسابه وفعل شيئًا في الموقع ذلك اليوم. كل شخص يُحسب مرة واحدة في
          اليوم، ومرة واحدة في الأسبوع.
        </p>
        <p>
          الضغط: من ضغط «اشترك الآن» داخل النافذة، أو فتحها بنفسه من درس مقفل أو زر الاشتراك. ظهورها
          وحدها لا يُحسب ضغطًا.
        </p>
        <p>
          الزوار بدون حساب لا يمكن عدّهم كأشخاص، لذلك ضغطاتهم مكتوبة وحدها. حسابك وحسابات المحررين
          والتجربة غير محسوبة. اليوم بتوقيت بغداد.
        </p>
      </div>
    </Page>
  );
}
