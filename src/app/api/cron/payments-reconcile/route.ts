import { NextResponse } from "next/server";

import { checkRelayHealth } from "@/lib/billing/binance/health";
import { createBinancePayStore } from "@/lib/billing/binance/store";
import { processBalanceChecks } from "@/lib/billing/egypt-wallet/balance-check";
import { getEgyptWalletDeps } from "@/lib/billing/egypt-wallet/deps";
import {
  processUnansweredClaims,
  processUnlinkedMessages,
} from "@/lib/billing/egypt-wallet/ingest";
import { refreshRate } from "@/lib/billing/egypt-wallet/rate";
import {
  getBinancePayRuntime,
  getEgyptWalletRuntime,
  getNassRuntime,
  getPaymentRuntime,
} from "@/lib/billing/payments/runtime";
import type { PaymentRuntime } from "@/lib/billing/payments/runtime";
import { reconcileOpenOrders } from "@/lib/billing/payments/reconcile";
import { isValidCronAuth } from "@/lib/cron/auth";

/**
 * Settles payment orders whose webhook never arrived or whose learner never
 * came back to the site, by asking the provider about every open order (see
 * reconcileOpenOrders). Wayl's summary is returned as before (the same fields at
 * the top level); Nass, when it is configured, is asked the same way; Binance Pay, when it is configured, is settled the same way
 * (its "provider" is our own database, so this closes orders that ran out of
 * time and fulfils one whose transfer was linked but not yet fulfilled) and its
 * relay is checked for being alive while someone is waiting. Mirrors the other
 * cron routes: same CRON_SECRET gate, same fail-closed 501 without it, same
 * GET+POST pair. Scheduled from .github/workflows/cron.yml.
 */
async function handlePaymentsReconcileCron(request: Request): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 501 });
  }

  const authHeader = request.headers.get("authorization") ?? "";
  if (!isValidCronAuth(authHeader, cronSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let runtime: PaymentRuntime | null;
  let nassRuntime: PaymentRuntime | null;
  let binanceRuntime: PaymentRuntime | null;
  let egyptRuntime: PaymentRuntime | null;
  try {
    runtime = getPaymentRuntime();
    nassRuntime = getNassRuntime();
    binanceRuntime = getBinancePayRuntime();
    egyptRuntime = getEgyptWalletRuntime();
  } catch (error) {
    console.error("[payments] reconcile: payment storage is not configured", error);
    return NextResponse.json({ error: "Payment storage is not configured." }, { status: 501 });
  }
  if (!runtime && !nassRuntime && !binanceRuntime && !egyptRuntime) {
    return NextResponse.json({ skipped: "No payment provider is configured." });
  }

  let failed = false;
  let summary: Record<string, unknown> = {};

  if (runtime) {
    try {
      summary = { ...(await reconcileOpenOrders(runtime)) };
    } catch (error) {
      console.error("[payments] reconcile failed", error);
      failed = true;
    }
  } else {
    summary = { skipped: "Wayl is not configured." };
  }

  if (nassRuntime) {
    try {
      summary = { ...summary, nass: await reconcileOpenOrders(nassRuntime) };
    } catch (error) {
      console.error("[payments] Nass reconcile failed", error);
      failed = true;
    }
  }

  if (binanceRuntime) {
    try {
      const binance = await reconcileOpenOrders(binanceRuntime);
      const relay = await checkRelayHealth({
        store: createBinancePayStore(),
        providerEnv: binanceRuntime.provider.environment,
        now: new Date(),
        report: binanceRuntime.report,
      });
      summary = { ...summary, binance: { ...binance, relay } };
    } catch (error) {
      console.error("[payments] Binance Pay reconcile failed", error);
      failed = true;
    }
  }

  if (egyptRuntime) {
    try {
      // Matches any transfer message still waiting (one that arrived before its learner wrote their
      // number, or that hit a database hiccup), then settles the orders like every other provider.
      const deps = getEgyptWalletDeps();
      const matched = deps
        ? await processUnlinkedMessages(deps, await deps.store.getSettings())
        : null;
      // The day's dollar rate: reaches out about once a day (see rate.ts), otherwise does nothing.
      const rate = deps
        ? await refreshRate({ store: deps.store, now: deps.now, report: deps.report })
        : null;
      // The wallet's balance against its texts: a step no text explains is reported once.
      const balance = deps ? await processBalanceChecks(deps) : null;
      const egypt = await reconcileOpenOrders(egyptRuntime);
      // A learner who said they paid and has waited long enough without a matching transfer: the admins are told.
      const claims = deps ? await processUnansweredClaims(deps) : null;
      summary = {
        ...summary,
        egyptWallet: {
          ...egypt,
          matched: matched?.linked ?? 0,
          claimAlerts: claims?.alerted ?? 0,
          rate,
          balanceAlerts: balance?.alerted ?? 0,
        },
      };
    } catch (error) {
      console.error("[payments] Vodafone Cash reconcile failed", error);
      failed = true;
    }
  }

  if (failed) return NextResponse.json({ error: "Reconciliation failed." }, { status: 502 });
  return NextResponse.json(summary);
}

export async function GET(request: Request): Promise<NextResponse> {
  return handlePaymentsReconcileCron(request);
}

export async function POST(request: Request): Promise<NextResponse> {
  return handlePaymentsReconcileCron(request);
}
