"use client";

import { useEffect, useRef } from "react";

import type { StopReason } from "@/lib/billing/binance/stop-reasons";

/** Sends the answer the learner pressed in the email, once, when the page that thanks them is drawn. */
export function SaveStopAnswer({
  reference,
  reason,
  token,
}: {
  reference: string;
  reason: StopReason;
  token: string;
}) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void fetch("/api/payments/binance/stop-reason", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, reason, token }),
      keepalive: true,
    }).catch(() => {});
  }, [reference, reason, token]);
  return null;
}
