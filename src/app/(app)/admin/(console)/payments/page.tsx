import type { Metadata } from "next";

import {
  OperationsPanel,
  OrderStatusTag,
  PaymentsFigures,
  PaymentsTabs,
  WaitingPanel,
} from "@/components/admin/console/payments-parts";
import { Page } from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { daysAr } from "@/lib/admin/arabic";
import { getBinancePayOverview } from "@/lib/admin/binance-pay-queries";
import { getEgyptWalletOverview } from "@/lib/admin/egypt-wallet-queries";
import { PAY_METHOD_LABEL } from "@/lib/admin/home-domain";
import { listCardReviews, listPaymentFeed } from "@/lib/admin/payments-feed";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "الدفع" };

export const dynamic = "force-dynamic";

/** Every way to pay together: what waits for the owner first, then the newest orders. */
export default async function AdminPaymentsPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const [vodafone, binance, cards, feed] = await Promise.all([
    getEgyptWalletOverview(),
    getBinancePayOverview(),
    listCardReviews(),
    listPaymentFeed(),
  ]);

  return (
    <Page title="الدفع">
      <PaymentsTabs active="all" />
      <PaymentsFigures tab="all" />
      <WaitingPanel vodafone={vodafone} binance={binance} cards={cards} />
      <OperationsPanel
        rows={feed.map((order) => ({
          key: order.id,
          who: order.email ?? "حساب محذوف",
          detail: `${daysAr(order.premiumDays)} · ${PAY_METHOD_LABEL[order.method]}${
            order.isTester ? " · حساب تجربة" : ""
          }`,
          status: <OrderStatusTag status={order.status} />,
          at: order.at,
        }))}
      />
    </Page>
  );
}
