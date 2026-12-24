import type { Metadata } from "next";

import {
  OperationsPanel,
  PaymentsFigures,
  PaymentsTabs,
  WaitingPanel,
} from "@/components/admin/console/payments-parts";
import { DataTable, Fold, MUTED, Page, Tag } from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { dateTimeAr, daysAr } from "@/lib/admin/arabic";
import { listCardReviews } from "@/lib/admin/payments-feed";
import { getPaymentsOverview, PAYMENTS_ORDER_SCAN_LIMIT } from "@/lib/admin/payments-queries";
import type { OrderStage } from "@/lib/billing/payments/funnel";
import { formatUsd } from "@/lib/billing/pricing";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "البطاقات" };

export const dynamic = "force-dynamic";

const STAGES: Record<OrderStage, { label: string; tone?: "ok" | "red" }> = {
  paid: { label: "مدفوع", tone: "ok" },
  needs_review: { label: "يحتاج مراجعة", tone: "red" },
  link_failed: { label: "لم يُفتح رابط الدفع" },
  waiting: { label: "ينتظر" },
  left_at_payment: { label: "ترك عند الدفع" },
  left_before_form: { label: "ترك قبل النموذج" },
};

const RECENT_ROWS = 12;

function percent(part: number, whole: number): string {
  return whole === 0 ? "—" : `${Math.round((part / whole) * 100)}%`;
}

/** Card payments through Wayl. "Reached the form" means Wayl said the learner sent their details. */
export default async function AdminCardPaymentsPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const [{ funnel, testerOrders, scanned, orders }, reviews] = await Promise.all([
    getPaymentsOverview(),
    listCardReviews(),
  ]);
  const { totals } = funnel;
  const counts = (row: typeof totals) => [
    row.links,
    `${row.reachedForm} (${percent(row.reachedForm, row.links)})`,
    `${row.paid} (${percent(row.paid, row.reachedForm)})`,
    row.waiting,
    row.left,
  ];

  return (
    <Page title="الدفع">
      <PaymentsTabs active="card" />
      <PaymentsFigures tab="card" />
      <WaitingPanel cards={reviews} />
      <OperationsPanel
        rows={orders.slice(0, RECENT_ROWS).map((order) => ({
          key: order.id,
          who: order.email ?? "حساب محذوف",
          detail: `${daysAr(order.premiumDays)} · ${formatUsd(order.usdCents)}${
            order.country ? ` · ${order.country.toUpperCase()}` : ""
          }${order.isTester ? " · حساب تجربة" : ""}`,
          status: <Tag tone={STAGES[order.stage].tone}>{STAGES[order.stage].label}</Tag>,
          at: order.createdAt,
        }))}
      />
      <Fold title="أين يتوقف الناس قبل الدفع">
        <DataTable
          head={["الفئة", "الدولة", "روابط", "وصلوا للنموذج", "دفعوا", "ينتظرون", "تركوا"]}
          rows={[
            { key: "totals", cells: [<b key="t">الكل</b>, "", ...counts(totals)] },
            ...funnel.rows.map((row) => ({
              key: `${row.tier}-${row.country ?? "none"}`,
              cells: [row.tier, row.country?.toUpperCase() ?? "غير معروفة", ...counts(row)],
            })),
          ]}
          empty="لا توجد روابط دفع بعد."
        />
        <p className={MUTED}>
          الرابط المنتظر ما زال داخل مدته (70 دقيقة).
          {testerOrders > 0 && ` استُبعد ${testerOrders} من طلبات حساباتك التجريبية.`}
          {totals.linkFailed > 0 && ` ${totals.linkFailed} طلبات لم يُفتح لها رابط ولم تُحسب.`}
          {scanned >= PAYMENTS_ORDER_SCAN_LIMIT &&
            ` يُقرأ آخر ${PAYMENTS_ORDER_SCAN_LIMIT} طلب فقط.`}
        </p>
      </Fold>
      <Fold title="تفاصيل آخر 50 طلبًا">
        <DataTable
          head={[
            "الوقت",
            "المستخدم",
            "الدولة",
            "الاشتراك",
            "أين انتهى",
            "الطريقة",
            "حالة Wayl",
            "ملاحظة",
          ]}
          rows={orders.map((order) => ({
            key: order.id,
            cells: [
              <span key="at" className="whitespace-nowrap">
                {dateTimeAr(order.createdAt)}
              </span>,
              `${order.email ?? "حساب محذوف"}${order.isTester ? " (تجربة)" : ""}`,
              `${order.country?.toUpperCase() ?? "—"} (${order.tier})`,
              `${daysAr(order.premiumDays)} · ${formatUsd(order.usdCents)}`,
              `${STAGES[order.stage].label}${
                order.stage === "waiting" && order.reachedForm ? " · أرسل النموذج" : ""
              }`,
              order.method ?? "—",
              order.providerStatus ?? "—",
              order.failureReason ?? "",
            ],
          }))}
          empty="لا يوجد شيء بعد."
        />
      </Fold>
    </Page>
  );
}
