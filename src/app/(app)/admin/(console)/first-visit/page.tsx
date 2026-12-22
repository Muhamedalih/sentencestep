import type { Metadata } from "next";

import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { formatAdminDateTime } from "@/lib/admin/format-date-time";
import { FIRST_VISIT_SINCE } from "@/lib/first-visit/baseline";
import { AFTER_DAYS, ENOUGH, percent, type Row, type Share } from "@/lib/first-visit/report";
import { getFirstVisitReport } from "@/lib/first-visit/report-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Before and after",
};

const show = (share: Share) => {
  const value = percent(share);
  return value === null ? "—" : `${value.toFixed(value < 10 ? 1 : 0)}%`;
};
const counted = (share: Share) =>
  `${share.n.toLocaleString("en")} من ${share.of.toLocaleString("en")}`;

function change({ before, after, verdict }: Row): string {
  if (verdict === "waiting") return "ننتظر أعداداً أكثر";
  if (verdict === "same") return "لا فرق واضح";
  const points = Math.abs(percent(after)! - percent(before)!).toFixed(1);
  return verdict === "up" ? `أعلى بـ${points} نقطة` : `أقل بـ${points} نقطة`;
}

/** One question of the report: the share before and the share since, drawn to the same scale. */
function Compared({ row }: { row: Row }) {
  const scale = Math.max(percent(row.before) ?? 0, percent(row.after) ?? 0, 1);
  const bar = (share: Share) => `${((percent(share) ?? 0) / scale) * 100}%`;
  return (
    <li className="border-border grid gap-3 border-t py-4 first:border-t-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_10rem] md:items-center md:gap-6">
      <p className="text-[15px] font-medium">{row.label}</p>
      <div className="grid gap-1.5 text-sm">
        {(
          [
            ["قبل", row.before, "bg-muted-foreground/50"],
            ["بعد", row.after, "bg-primary"],
          ] as const
        ).map(([name, share, colour]) => (
          <div
            key={name}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)_3.5rem] items-center gap-3"
          >
            <span className="text-muted-foreground">{name}</span>
            <span className="bg-muted h-2.5 overflow-hidden rounded-full">
              <span
                className={cn("block h-full rounded-full", colour)}
                style={{ width: bar(share) }}
              />
            </span>
            <span className="font-semibold tabular-nums" title={counted(share)}>
              {show(share)}
            </span>
          </div>
        ))}
        <p className="text-muted-foreground text-xs">
          قبل: {counted(row.before)}. بعد: {counted(row.after)}.
        </p>
      </div>
      <p
        className={cn(
          "text-sm font-semibold",
          row.verdict === "up" && "text-emerald-500",
          row.verdict === "down" && "text-red-500",
          (row.verdict === "same" || row.verdict === "waiting") && "text-muted-foreground",
        )}
      >
        {change(row)}
      </p>
    </li>
  );
}

export default async function AdminFirstVisitPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  const report = await getFirstVisitReport();
  const opened = report.steps[0]?.visitors ?? 0;

  return (
    <div dir="rtl" lang="ar" className="flex flex-col gap-8 text-start">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">قبل أول زيارة الجديدة وبعدها</h1>
        <p className="text-muted-foreground mt-2 max-w-3xl leading-relaxed">
          «بعد» تبدأ من {formatAdminDateTime(FIRST_VISIT_SINCE)} بتوقيت بغداد، وتُحسب فيها الأيام
          الكاملة فقط، حتى {AFTER_DAYS} يوماً.{" "}
          {report.until
            ? `آخر ما حُسب: ${formatAdminDateTime(report.until)}.`
            : "ستظهر أرقامها بعد انتهاء أول يوم."}{" "}
          تتحدّث الصفحة كل نصف ساعة.
        </p>
      </div>

      <section>
        <h2 className="text-lg font-semibold">الزوار الجدد</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          من كل من رأى الشاشة الأولى. «قبل» هي من 8 إلى 21 كانون الأول.
        </p>
        <ul className="mt-2">
          {report.visitors.map((row) => (
            <Compared key={row.id} row={row} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold">الحسابات الجديدة</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          من كل حساب جديد، بعد أن يمرّ وقت السؤال كاملاً. «قبل» هي من 1 إلى 18 كانون الأول.
        </p>
        <ul className="mt-2">
          {report.accounts.map((row) => (
            <Compared key={row.id} row={row} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold">أين يتوقف الزائر في الرحلة الجديدة؟</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          كل زائر منذ الافتتاح، واليوم معهم. الوقت محسوب من لحظة فتح الموقع.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-start text-sm">
            <thead className="text-muted-foreground text-xs">
              <tr className="border-border border-b">
                <th className="py-2 text-start font-medium">الخطوة</th>
                <th className="py-2 text-start font-medium">وصلوا إليها</th>
                <th className="py-2 text-start font-medium">من الشاشة الأولى</th>
                <th className="py-2 text-start font-medium">نصفهم وصل خلال</th>
              </tr>
            </thead>
            <tbody>
              {report.steps.map((step) => (
                <tr key={step.id} className="border-border/60 border-b last:border-0">
                  <td className="py-2.5 font-medium">{step.label}</td>
                  <td className="py-2.5 tabular-nums">{step.visitors.toLocaleString("en")}</td>
                  <td className="py-2.5 tabular-nums">{show({ n: step.visitors, of: opened })}</td>
                  <td className="py-2.5 tabular-nums">
                    {step.seconds === null ? "—" : `${Math.round(step.seconds)} ثانية`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="text-muted-foreground max-w-3xl text-sm leading-relaxed">
        <h2 className="text-foreground text-lg font-semibold">كيف تُقرأ؟</h2>
        <p className="mt-1">
          هذه مقارنة بين فترتين، لا بين مجموعتين في الوقت نفسه. فيديو انتشر أو إعلان جديد يغيّر نوع
          الزوار، فيغيّر الأرقام أيضاً. «لا فرق واضح» تعني أن الفرق أصغر من التذبذب المعتاد، ولا
          يُحكم على أي رقم قبل {ENOUGH} شخصاً. حسابات المشرفين والمحررين غير محسوبة في الحسابات
          الجديدة.
        </p>
      </section>
    </div>
  );
}
