import { NextResponse } from "next/server";

import { handleStopReason } from "@/lib/billing/binance/stop-reason-service";
import { getStopReasonDeps } from "@/lib/billing/binance/stop-reason-store";
import { MAX_VISIT_BODY_BYTES } from "@/lib/billing/binance/visits";

export const dynamic = "force-dynamic";

/**
 * POST /api/payments/binance/stop-reason — one answer to "what stopped you?", from the order page (the
 * signed-in learner's own order) or from a signed link of the reminder email. For the admin only: the
 * payment never depends on it, so any failure is answered quietly.
 */
export async function POST(request: Request): Promise<NextResponse> {
  const answer = (status: number) =>
    new NextResponse(null, { status, headers: { "Cache-Control": "no-store" } });

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_VISIT_BODY_BYTES) return answer(413);
  let body: unknown = null;
  try {
    const text = await request.text();
    if (text.length <= MAX_VISIT_BODY_BYTES) body = JSON.parse(text);
  } catch {
    body = null;
  }

  try {
    return answer(await handleStopReason(getStopReasonDeps(), body));
  } catch (error) {
    console.error("[binance] stop reason: storage is not configured", error);
    return answer(503);
  }
}
