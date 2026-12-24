import type { ReactNode } from "react";
import { CircleDollarSign, CreditCard, Smartphone, type LucideIcon } from "lucide-react";

import { IgnoreTransferButton, LinkTransferButton } from "@/components/admin/binance-pay-forms";
import { GivePremiumButton } from "@/components/admin/console/give-premium-button";
import {
  Figures,
  MUTED,
  Panel,
  PanelHead,
  ROW,
  ROW_NAME,
  Tabs,
  Tag,
} from "@/components/admin/console/ui";
import {
  CloseOrderButton,
  IgnoreMessageButton,
  LinkMessageButton,
} from "@/components/admin/egypt-wallet-forms";
import { agoAr, answerAr } from "@/lib/admin/arabic";
import type { AdminBinanceOverview } from "@/lib/admin/binance-pay-queries";
import type { AdminEgyptOverview } from "@/lib/admin/egypt-wallet-queries";
import {
  isUnansweredClaim,
  PAY_METHOD_LABEL,
  PAY_METHODS,
  type PayMethod,
} from "@/lib/admin/home-domain";
import { getPaidFigures, getPaymentsWaiting } from "@/lib/admin/home-queries";
import type { CardReview } from "@/lib/admin/payments-feed";

const ICON: Record<PayMethod, LucideIcon> = {
  vodafone: Smartphone,
  binance: CircleDollarSign,
  card: CreditCard,
};

type PaymentsTab = "all" | PayMethod;

export function PaymentsTabs({ active }: { active: PaymentsTab }) {
  return (
    <Tabs
      label="طرق الدفع"
      items={[
        { href: "/admin/payments", label: "الكل", active: active === "all" },
        {
          href: "/admin/egypt-wallet",
          label: PAY_METHOD_LABEL.vodafone,
          active: active === "vodafone",
        },
        {
          href: "/admin/binance-pay",
          label: PAY_METHOD_LABEL.binance,
          active: active === "binance",
        },
        { href: "/admin/payments/cards", label: PAY_METHOD_LABEL.card, active: active === "card" },
      ]}
    />
  );
}

/** The four figures on top, the same ones Home counts with. */
export async function PaymentsFigures({ tab }: { tab: PaymentsTab }) {
  const [paid, waiting] = await Promise.all([getPaidFigures(), getPaymentsWaiting()]);
  const methods: readonly PayMethod[] = tab === "all" ? PAY_METHODS : [tab];
  const sum = (key: "all" | "last7d" | "last24h") =>
    methods.reduce((total, method) => total + paid.methods[method][key], 0);
  const waits = methods.map((method) => waiting[method]);
  return (
    <Figures
      items={[
        { label: "دفعة ناجحة كليًا", value: sum("all") },
        { label: "آخر 7 أيام", value: sum("last7d") },
        { label: "آخر 24 ساعة", value: sum("last24h") },
        {
          label: "ينتظرك",
          value: waits.some((count) => count === null)
            ? null
            : waits.reduce<number>((total, count) => total + (count ?? 0), 0),
        },
      ]}
    />
  );
}

interface Wait {
  key: string;
  method: PayMethod;
  who: string;
  text: string;
  actions: ReactNode;
}

function vodafoneWaits(overview: AdminEgyptOverview, now: number): Wait[] {
  const loose = overview.transfers.filter((transfer) => transfer.status === "new");
  const transfers = loose.map((transfer) => ({
    key: transfer.id,
    method: "vodafone" as const,
    who: transfer.payerPhone ?? transfer.payerName ?? "رقم غير ظاهر",
    text: `وصل ${transfer.amount} جنيه ${agoAr(transfer.receivedAt, now)}. ${answerAr(transfer.reason ?? "")}`,
    actions: (
      <>
        {transfer.suggestions.map((order) => (
          <LinkMessageButton
            key={order.orderId}
            messageId={transfer.id}
            orderId={order.orderId}
            label={`اربطه بـ ${order.email ?? order.referenceId} (${order.chargeAmount} جنيه)`}
          />
        ))}
        <IgnoreMessageButton messageId={transfer.id} />
      </>
    ),
  }));
  const claims = overview.waiting
    .filter((order) => isUnansweredClaim(order.claimedPaidAt, now))
    .map((order) => ({
      key: order.orderId,
      method: "vodafone" as const,
      who: order.email ?? "حساب محذوف",
      text: `قال إنه دفع ${order.chargeAmount} جنيه ${agoAr(order.claimedPaidAt as string, now)}${
        order.payerPhone ? ` من ${order.payerPhone}` : ""
      }، ولم تصل رسالة التحويل.${
        order.notReceivedEmailAt
          ? ` أُرسل له إيميل «لم يصلنا المبلغ» ${agoAr(order.notReceivedEmailAt, now)}.`
          : ""
      }`,
      actions: (
        <>
          {loose
            .filter((transfer) => Number(transfer.amount) >= order.chargeAmount)
            .slice(0, 3)
            .map((transfer) => (
              <LinkMessageButton
                key={transfer.id}
                messageId={transfer.id}
                orderId={order.orderId}
                label={`اربط تحويل ${transfer.amount} جنيه من ${transfer.payerPhone ?? "رقم غير ظاهر"}`}
              />
            ))}
          <CloseOrderButton orderId={order.orderId} />
        </>
      ),
    }));
  return [...claims, ...transfers];
}

function binanceWaits(overview: AdminBinanceOverview, now: number): Wait[] {
  return overview.unlinked.map((transfer) => ({
    key: transfer.id,
    method: "binance" as const,
    who: transfer.payerName ?? transfer.payerBinanceId ?? "مرسل غير معروف",
    text: `وصل ${Number(transfer.amount)} ${transfer.currency} ${agoAr(transfer.transactedAt, now)}. ${answerAr(
      transfer.reason,
    )}${transfer.note ? ` الملاحظة: ${transfer.note}` : ""}`,
    actions: (
      <>
        {transfer.suggestions.map((order) => (
          <LinkTransferButton
            key={order.orderId}
            transferId={transfer.id}
            orderId={order.orderId}
            label={`اربط وفعّل ${order.orderCode} (${order.chargeAmount} USDT)`}
          />
        ))}
        <IgnoreTransferButton transferId={transfer.id} />
      </>
    ),
  }));
}

function cardWaits(reviews: readonly CardReview[], now: number): Wait[] {
  return reviews.map((order) => ({
    key: order.id,
    method: "card" as const,
    who: order.email ?? "حساب محذوف",
    text: `دفع لم يتطابق مع الطلب، ${agoAr(order.at, now)}.${order.reason ? ` ${order.reason}` : ""}`,
    actions: order.email ? <GivePremiumButton email={order.email} /> : null,
  }));
}

/** What needs the owner, on top of every payments page. */
export function WaitingPanel({
  vodafone,
  binance,
  cards,
}: {
  vodafone?: AdminEgyptOverview;
  binance?: AdminBinanceOverview;
  cards?: readonly CardReview[];
}) {
  const now = Date.now();
  const waits = [
    ...(vodafone ? vodafoneWaits(vodafone, now) : []),
    ...(binance ? binanceWaits(binance, now) : []),
    ...(cards ? cardWaits(cards, now) : []),
  ];
  if (waits.length === 0) {
    return (
      <Panel>
        <p className={MUTED}>لا يوجد دفع ينتظرك.</p>
      </Panel>
    );
  }
  return (
    <Panel wait>
      <PanelHead title="ينتظرك" />
      {waits.map((wait) => {
        const Icon = ICON[wait.method];
        return (
          <div key={wait.key} className={`${ROW} flex-wrap`}>
            <Icon aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
            <div className="min-w-0 flex-[1_1_220px]">
              <div className={ROW_NAME}>{wait.who}</div>
              <p className={MUTED}>
                {PAY_METHOD_LABEL[wait.method]}: {wait.text}
              </p>
            </div>
            <div className="flex max-w-full flex-wrap gap-2">{wait.actions}</div>
          </div>
        );
      })}
    </Panel>
  );
}

const STATUS: Record<string, { label: string; tone?: "ok" | "red" }> = {
  fulfilled: { label: "مدفوع", tone: "ok" },
  needs_review: { label: "يحتاج مراجعة", tone: "red" },
  created: { label: "ينتظر" },
  pending: { label: "ينتظر" },
};

export function OrderStatusTag({ status }: { status: string }) {
  const shown = STATUS[status] ?? { label: "لم يكمل" };
  return <Tag tone={shown.tone}>{shown.label}</Tag>;
}

export interface Operation {
  key: string;
  who: string;
  detail: string;
  status: ReactNode;
  at: string;
}

export function OperationsPanel({ rows }: { rows: readonly Operation[] }) {
  const now = Date.now();
  return (
    <Panel>
      <PanelHead title="آخر العمليات" />
      {rows.length === 0 && <p className={MUTED}>لا توجد عمليات بعد.</p>}
      {rows.map((row) => (
        <div key={row.key} className={ROW}>
          <div className="min-w-0 flex-1">
            <div className={ROW_NAME}>{row.who}</div>
            <p className={MUTED}>{row.detail}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-0.5">
            {row.status}
            <p className={MUTED}>{agoAr(row.at, now)}</p>
          </div>
        </div>
      ))}
    </Panel>
  );
}
