import type { Metadata } from "next";
import Link from "next/link";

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
import { CloseOrderButton } from "@/components/admin/egypt-wallet-forms";
import {
  AutomaticRateButton,
  RefreshRateButton,
  SetRateForm,
} from "@/components/admin/egypt-wallet-rate-forms";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { agoAr, answerAr, dateTimeAr, daysAr } from "@/lib/admin/arabic";
import { getEgyptWalletOverview } from "@/lib/admin/egypt-wallet-queries";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { PLANS } from "@/lib/billing/plans";
import { quotePrice } from "@/lib/billing/pricing";
import { isEgyptWalletConfigured } from "@/lib/billing/provider-registry";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "فودافون كاش" };

export const dynamic = "force-dynamic";

const RECENT_ROWS = 12;

const STATUS = {
  linked: { label: "مربوط", tone: "ok" },
  new: { label: "غير مربوط", tone: "red" },
  ignored: { label: "متجاهَل", tone: undefined },
} as const;

const METHOD = {
  phone: "من رقم المرسل",
  reference: "من رقم العملية",
  manual: "بيد الأدمن",
} as const;

/**
 * Learners in Egypt send the plan's price in pounds from the number they wrote; Vodafone's text reaches
 * the site through the wallet's phone and activates Premium by itself. Anything else waits on top.
 */
export default async function AdminEgyptWalletPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const overview = await getEgyptWalletOverview();
  const { settings, lastMessageAt, waiting, transfers, unreadable, stats, activity, balance } =
    overview;
  const now = Date.now();
  const rate = effectiveRate(settings);
  const suspicious = unreadable.filter((message) => message.looksLikeTransfer).length;
  const when = (iso: string) => <span className="whitespace-nowrap">{dateTimeAr(iso)}</span>;
  const money = (amount: string | null) => (amount ? `${amount} جنيه` : "—");

  return (
    <Page title="الدفع">
      <PaymentsTabs active="vodafone" />
      <PaymentsFigures tab="vodafone" />
      {!isEgyptWalletConfigured() && <Alert>EGYPT_WALLET_SECRET غير مضبوط على هذا الخادم.</Alert>}
      {settings.walletNumber === "" && (
        <Alert>لا يوجد رقم محفظة، لذلك لا يظهر هذا الخيار للمستخدمين.</Alert>
      )}
      {balance.breaks.length > 0 && (
        <Alert>
          رصيد المحفظة لا يطابق الرسائل في {balance.breaks.length} من الخطوات. التفاصيل في «المحفظة
          وفحص الرصيد» بالأسفل.
        </Alert>
      )}
      {suspicious > 0 && (
        <Alert>{suspicious} من الرسائل عن المال لم تُقرأ. تجدها في «رسائل لم تُقرأ» بالأسفل.</Alert>
      )}
      <WaitingPanel vodafone={overview} />
      <OperationsPanel
        rows={transfers
          .filter((transfer) => transfer.status === "linked")
          .slice(0, RECENT_ROWS)
          .map((transfer) => ({
            key: transfer.id,
            who: transfer.email ?? transfer.payerPhone ?? "—",
            detail: `${transfer.amount} جنيه${
              transfer.premiumDays === null ? "" : ` · ${daysAr(transfer.premiumDays)}`
            }`,
            status:
              transfer.orderStatus === "fulfilled" ? (
                <Tag tone="ok">مدفوع</Tag>
              ) : (
                <Tag tone="red">لم يتفعل</Tag>
              ),
            at: transfer.receivedAt,
          }))}
      />

      <Fold title={`طلبات مفتوحة (${waiting.length})`}>
        <DataTable
          head={["فُتح", "المستخدم", "السعر", "يرسل من", "الحالة", ""]}
          rows={waiting.map((order) => ({
            key: order.orderId,
            cells: [
              when(order.createdAt),
              order.email ?? "—",
              `${order.chargeAmount} جنيه · ${daysAr(order.premiumDays)}`,
              order.payerPhone ?? "لم يكتب رقمه",
              order.claimedPaidAt
                ? `قال إنه دفع ${agoAr(order.claimedPaidAt, now)}`
                : order.status === "expired"
                  ? "انتهت ساعته، والتحويل المتأخر يُقبل"
                  : "ينتظر",
              <CloseOrderButton key="close" orderId={order.orderId} />,
            ],
          }))}
          empty="لا يوجد طلب ينتظر."
        />
        <p className={MUTED}>
          فُتح {stats.ordersLast24h} من {settings.dailyOrderCap} طلب في آخر 24 ساعة.
        </p>
      </Fold>

      <Fold title="سعر الدولار">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-2xl font-bold tabular-nums">{rate.rate}</span>
          <p className={MUTED}>جنيه لكل دولار</p>
          <Tag tone={settings.rateLocked ? undefined : "ok"}>
            {settings.rateLocked ? "مكتوب بيدك" : "تلقائي"}
          </Tag>
          <p className={MUTED}>
            {rate.updatedAt
              ? `${rate.source}، ${agoAr(rate.updatedAt, now)}`
              : "لا توجد قراءة بعد، ويُستعمل السعر الاحتياطي"}
          </p>
        </div>
        <p className="text-sm tabular-nums">
          {PLANS.map(
            (plan) =>
              `${daysAr(plan.days)} = ${quotePrice("A", "EGP", plan.id, 0, { ratePerUsd: rate.rate }).amount} جنيه`,
          ).join("  ·  ")}
        </p>
        <div className="flex flex-wrap items-start gap-4">
          {settings.rateLocked ? <AutomaticRateButton /> : <RefreshRateButton />}
          <SetRateForm current={rate.rate} />
        </div>
      </Fold>

      <Fold title="المحفظة وفحص الرصيد">
        <p className={MUTED}>
          المحفظة <bdi dir="ltr">{settings.walletNumber || "—"}</bdi> · آخر رسالة من الهاتف{" "}
          {lastMessageAt ? agoAr(lastMessageAt, now) : "لم تصل بعد"} · استُلم كليًا{" "}
          {stats.receivedPounds} جنيه، وآخر 7 أيام {stats.receivedLast7dPounds} جنيه
        </p>
        <p className={MUTED}>
          الرصيد في آخر رسالة: {money(balance.latest)}
          {balance.latestAt && ` (${dateTimeAr(balance.latestAt)})`} · دخل خلال 7 أيام{" "}
          {balance.inLast7d} جنيه، وخرج {balance.outLast7d} جنيه مع الأجور ·{" "}
          {balance.breaks.length === 0 ? "الرصيد يطابق الرسائل" : "الرصيد لا يطابق الرسائل"}
        </p>
        {balance.breaks.map((step) => (
          <Alert key={step.operation}>
            {Number(step.diff) < 0 ? "أقل" : "أكثر"} من المتوقع بـ{" "}
            {Math.abs(Number(step.diff)).toFixed(2)} جنيه: بعد العملية {step.after} يجب أن يكون
            الرصيد {step.expected}، لكن العملية {step.operation} ({dateTimeAr(step.at)}) تقول{" "}
            {step.actual}.
          </Alert>
        ))}
        <DataTable
          head={["الوقت", "المبلغ الخارج", "الأجور", "إلى", "الرصيد بعدها", "العملية"]}
          rows={activity.map((row) => ({
            key: row.id,
            cells: [
              when(row.occurredAt),
              row.amount ? `${row.amount} جنيه` : <span title={row.rawText}>نوع لا نقرؤه</span>,
              money(row.fee),
              row.toPhone ?? "—",
              money(row.balance),
              row.transactionId,
            ],
          }))}
          empty="لم يخرج مال من المحفظة بعد."
        />
      </Fold>

      <Fold title={`كل التحويلات الواردة (${transfers.length})`}>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/egypt-wallet/export" prefetch={false} className={BTN2}>
            <span>نزّل كل التحويلات (CSV)</span>
          </Link>
        </div>
        <DataTable
          head={["الوقت", "المبلغ", "من", "العملية", "الرصيد", "ماذا حدث"]}
          rows={transfers.map((transfer) => ({
            key: transfer.id,
            cells: [
              when(transfer.receivedAt),
              `${transfer.amount} جنيه`,
              <span key="from">
                {transfer.payerPhone ?? "—"}
                {transfer.payerName && (
                  <span dir="auto" className="text-muted-foreground block text-xs">
                    {transfer.payerName}
                  </span>
                )}
              </span>,
              transfer.transactionId,
              money(transfer.balance),
              <span key="what">
                <Tag tone={STATUS[transfer.status].tone}>{STATUS[transfer.status].label}</Tag>
                <span className="rt text-muted-foreground mt-1 block text-xs">
                  {transfer.status === "linked"
                    ? [
                        transfer.email,
                        transfer.premiumDays === null ? null : daysAr(transfer.premiumDays),
                        transfer.linkMethod ? METHOD[transfer.linkMethod] : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")
                    : transfer.status === "new" && transfer.reason
                      ? answerAr(transfer.reason)
                      : null}
                </span>
              </span>,
            ],
          }))}
          empty="لم يصل أي تحويل بعد."
        />
      </Fold>

      <Fold title={`رسائل لم تُقرأ (${unreadable.length})`}>
        {unreadable.length === 0 && <p className={MUTED}>لا يوجد.</p>}
        {unreadable.map((message) => (
          <div
            key={message.id}
            className={`rounded-xl border p-3 ${message.looksLikeTransfer ? "border-danger/45" : "border-border"}`}
          >
            <p className={MUTED}>
              {dateTimeAr(message.seenAt)}
              {message.sender && ` · من ${message.sender}`}
              {message.looksLikeTransfer && " · تشبه تحويلًا"}
            </p>
            <div className="adm-msg mt-1 text-sm">{message.rawText}</div>
          </div>
        ))}
      </Fold>

      <Link href="/admin/permissions" className={LINK}>
        <span>من يرى هذه الطريقة: الصلاحيات</span>
      </Link>
    </Page>
  );
}
