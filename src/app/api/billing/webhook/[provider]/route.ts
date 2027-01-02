import { NextResponse } from "next/server";

import { getNassRuntime, getPaymentRuntime, toWebhookDeps } from "@/lib/billing/payments/runtime";
import type { PaymentRuntime } from "@/lib/billing/payments/runtime";
import { handleProviderWebhook } from "@/lib/billing/payments/webhook-handler";
import { NASS_PROVIDER } from "@/lib/billing/providers/nass-contract";
import { readBytesCapped } from "@/lib/security/read-body";

/** A provider's webhook is a small JSON document; anything bigger is not one. */
const MAX_WEBHOOK_BYTES = 256 * 1024;

/**
 * Where the configured payment provider's webhooks land
 * (/api/billing/webhook/wayl, /api/billing/webhook/nass). 501s honestly — never fakes verification —
 * when no provider is configured. All the actual decisions live in
 * handleProviderWebhook: the signature is checked against the exact raw
 * bytes, and a webhook alone never grants premium (see that file).
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ provider: string }> },
): Promise<NextResponse> {
  const { provider: providerName } = await context.params;

  let runtime: PaymentRuntime | null;
  try {
    runtime = providerName === NASS_PROVIDER ? getNassRuntime() : getPaymentRuntime();
  } catch (error) {
    console.error("[payments] webhook: payment storage is not configured", error);
    return NextResponse.json({ error: "Payment storage is not configured." }, { status: 501 });
  }

  if (!runtime) {
    return NextResponse.json({ error: "No payment provider is configured yet." }, { status: 501 });
  }
  if (runtime.provider.name !== providerName) {
    return NextResponse.json({ error: "Unknown payment provider." }, { status: 404 });
  }

  const rawBody = await readBytesCapped(request, MAX_WEBHOOK_BYTES);
  if (rawBody === null) return NextResponse.json({ error: "too_large" }, { status: 413 });
  const { status, body } = await handleProviderWebhook(
    toWebhookDeps(runtime),
    rawBody,
    request.headers,
    request.url,
  );
  if (status >= 400) console.warn("[payments] webhook not accepted", { providerName, status });

  return NextResponse.json(body, { status });
}
