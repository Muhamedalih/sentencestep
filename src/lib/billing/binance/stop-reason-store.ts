import { track } from "@/lib/analytics/track";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

import { BINANCE_PAY_PROVIDER } from "./constants";
import { verifyStopToken } from "./stop-reason-link";
import type { StopReasonDeps } from "./stop-reason-service";
import { STOP_REASON_EVENT, latestReasonByOrder } from "./stop-reasons";
import type { StopReason } from "./stop-reasons";

type ServiceRoleClient = ReturnType<typeof createServiceRoleClient>;

const ORDER_ID = "event_properties->>orderId";

/** The real dependencies of handleStopReason: the answers are rows of analytics_events, so no table of their own is needed. */
export function getStopReasonDeps(
  supabase: ServiceRoleClient = createServiceRoleClient(),
): StopReasonDeps {
  return {
    async getUser() {
      const user = await getCurrentUser();
      return user ? { id: user.id } : null;
    },

    async findOrder(reference, userId) {
      let query = supabase
        .from("payment_orders")
        .select("id, user_id")
        .eq("reference_id", reference)
        .eq("provider", BINANCE_PAY_PROVIDER);
      if (userId !== null) query = query.eq("user_id", userId);
      const { data, error } = await query.maybeSingle();
      if (error) throw error;
      return data ? { id: data.id, userId: data.user_id } : null;
    },

    verifyToken: (reference, token) =>
      verifyStopToken(reference, token, process.env.SUPABASE_SERVICE_ROLE_KEY),

    async countAnswers(orderId) {
      const { count, error } = await supabase
        .from("analytics_events")
        .select("id", { count: "exact", head: true })
        .eq("event_name", STOP_REASON_EVENT)
        .eq(ORDER_ID, orderId);
      if (error) throw error;
      return count ?? 0;
    },

    async saveAnswer({ orderId, userId, reason, via }) {
      await track(
        { name: STOP_REASON_EVENT, category: "PREMIUM", properties: { orderId, reason, via } },
        userId,
      );
    },
  };
}

/** The answer given for each of these orders (Admin > Binance Pay). A failed read shows no answers, never a broken page. */
export async function readStopReasons(
  supabase: ServiceRoleClient,
  orderIds: string[],
): Promise<Map<string, StopReason>> {
  if (orderIds.length === 0) return new Map();
  const { data, error } = await supabase
    .from("analytics_events")
    .select("event_properties, created_at")
    .eq("event_name", STOP_REASON_EVENT)
    .in(ORDER_ID, orderIds);
  if (error) {
    console.error("[binance] could not read why learners stopped", error);
    return new Map();
  }
  return latestReasonByOrder(data ?? []);
}
