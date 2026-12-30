import type { Metadata } from "next";
import Link from "next/link";

import { BinancePaySettingsForm, CloseOrderButton } from "@/components/admin/binance-pay-forms";
import { BinanceVisitCell } from "@/components/admin/binance-visit-cell";
import {
  OperationsPanel,
  PaymentsFigures,
  PaymentsTabs,
  WaitingPanel,
} from "@/components/admin/console/payments-parts";
import {
  Alert,
  BTN2,
  DataTable,
  Fold,
  LINK,
  MUTED,
  Page,
  Tag,
} from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { agoAr, dateTimeAr, daysAr } from "@/lib/admin/arabic";
import { getBinancePayOverview } from "@/lib/admin/binance-pay-queries";
import { RELAY_OFFLINE_AFTER_MS } from "@/lib/billing/binance/constants";
import { isBinancePayConfigured } from "@/lib/billing/provider-registry";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "باينانس" };

export const dynamic = "force-dynamic";

const RECENT_ROWS = 12;

const FEATURE = {
  off: "الزر مخفي عن الجميع",
  admin: "الزر ظاهر للأدمن فقط",
  on: "الزر ظاهر للجميع",
} as const;

/**
 * Learners send USDT with an order code in the note; a small relay reads the owner's Pay history. The
 * right code and enough USDT activates Premium by itself, and anything else waits on top.
 */
export default async function AdminBinancePayPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const overview = await getBinancePayOverview();
  const { settings, relay, waiting, recent, stats } = overview;
  const now = Date.now();
  const relayOnline =
    relay.lastPollAt !== null && now - Date.parse(relay.lastPollAt) < RELAY_OFFLINE_AFTER_MS;
  const ago = (iso: string | null) => (iso ? agoAr(iso, now) : "أبدًا");
  const when = (iso: string) => <span className="whitespace-nowrap">{dateTimeAr(iso)}</span>;

  return (
    <Page title="الدفع">
      <PaymentsTabs active="binance" />
      <PaymentsFigures tab="binance" />
      {!isBinancePayConfigured() && <Alert>BINANCE_RELAY_SECRET غير مضبوط على هذا الخادم.</Alert>}
      {!relayOnline && <Alert>الاتصال بباينانس منقطع. آخر سؤال: {ago(relay.lastPollAt)}.</Alert>}
      {relay.lastError && (
        <Alert>
          تعذّرت قراءة باينانس {ago(relay.lastErrorAt)}: {relay.lastError}
        </Alert>
      )}
      {stats.openReports > 0 && (
        <Alert>
          <Link href="/admin/reports" className="underline underline-offset-2">
            تبليغات دفع مفتوحة عن باينانس: {stats.openReports}. افتحها في الوارد
          </Link>
        </Alert>
      )}
      <WaitingPanel binance={overview} />
      <OperationsPanel
        rows={recent.slice(0, RECENT_ROWS).map((row) => ({
          key: row.transactionId,
          who: row.email ?? "—",
          detail: `${row.premiumDays ? `${daysAr(row.premiumDays)} · ` : ""}${row.amount} USDT`,
          status: <Tag tone="ok">مدفوع</Tag>,
          at: row.transactedAt,
        }))}
      />

      <Fold title={`طلبات مفتوحة (${waiting.length})`}>
        <DataTable
          head={["فُتح", "الرمز", "المستخدم", "الاشتراك", "الحالة", "صفحة الدفع", ""]}
          rows={waiting.map((order) => ({
            key: order.id,
            cells: [
              when(order.createdAt),
              order.orderCode ?? "—",
              <span key="who">
                {order.email ?? "حساب محذوف"}
                {order.hasOpenReport && (
                  <span className="mt-1 block">
                    <Tag tone="red">أبلغ عن مشكلة</Tag>
                  </span>
                )}
                {order.notReceivedEmailAt && (
                  <span className="mt-1 block">
                    <Tag>أُرسل له «لم يصلنا المبلغ»</Tag>
                  </span>
                )}
              </span>,
              `${daysAr(order.premiumDays)} · ${order.chargeAmount} USDT`,
              order.status !== "expired" &&
              (order.expiresAt === null || Date.parse(order.expiresAt) > now)
                ? "ينتظر"
                : "انتهت ساعته، والتحويل المتأخر يُقبل",
              <BinanceVisitCell
                key="visits"
                visits={order.visits}
                now={now}
                stopReason={order.stopReason}
              />,
              <CloseOrderButton key="close" orderId={order.id} />,
            ],
          }))}
          empty="لا يوجد طلب ينتظر."
        />
        <p className={MUTED}>
          فُتح {stats.ordersLast24h} من {settings.dailyOrderCap} طلب في آخر 24 ساعة.
        </p>
      </Fold>

      <Fold title="زيارات صفحة الدفع للعمليات الأخيرة">
        <div className="flex flex-wrap gap-2">
          {/* A file download from a route handler, not a page: a plain link is what a download needs. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/admin/binance-pay/export" className={BTN2}>
            <span>نزّل سجل المبيعات (CSV)</span>
          </a>
        </div>
        <DataTable
          head={["التحويل", "المبلغ", "الرمز", "المستخدم", "صفحة الدفع", "رُبط", "رقم التحويل"]}
          rows={recent.map((row) => ({
            key: row.transactionId,
            cells: [
              when(row.transactedAt),
              `${row.amount} USDT`,
              row.orderCode ?? "—",
              row.email ?? "—",
              <BinanceVisitCell
                key="visits"
                visits={row.visits}
                now={now}
                paidAt={row.transactedAt}
                stopReason={row.stopReason}
              />,
              row.linkMethod === "manual" ? "بيد الأدمن" : "من الرمز",
              row.transactionId,
            ],
          }))}
          empty="لا يوجد شيء بعد."
        />
      </Fold>

      <Fold title="الاتصال والإعدادات">
        <p className={MUTED}>
          {relayOnline ? "الاتصال يعمل" : "الاتصال منقطع"} · آخر سؤال {ago(relay.lastPollAt)} · آخر
          قراءة ناجحة {ago(relay.lastSuccessAt)} · آخر 7 أيام {stats.usdtLast7d} USDT
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <Tag>{FEATURE[overview.featureState]}</Tag>
          <Link href="/admin/features" className={LINK}>
            <span>غيّره من صفحة المزايا</span>
          </Link>
        </div>
        <BinancePaySettingsForm settings={settings} />
      </Fold>
    </Page>
  );
}
