import { alertAdmins, withinTime } from "@/lib/admin/alert-admins";
import { getSiteUrl } from "@/lib/site-url";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

import { transferArrivalAlert } from "./arrival";
import type { TransferArrival } from "./arrival";

/** The relay waits 25 seconds for its answer; a slow email provider must stay well under that. */
const DEADLINE_MS = 8_000;

/** The account behind each order. Only a nicety: without it the message still goes out. */
async function learnerEmails(arrivals: readonly TransferArrival[]): Promise<Map<string, string>> {
  const emails = new Map<string, string>();
  const references = arrivals.flatMap((arrival) => arrival.referenceId ?? []);
  if (references.length === 0) return emails;
  try {
    const db = createServiceRoleClient();
    const { data, error } = await db
      .from("payment_orders")
      .select("reference_id, user_id")
      .in("reference_id", references);
    if (error) throw error;
    for (const order of data) {
      const { data: found } = await db.auth.admin.getUserById(order.user_id);
      if (found.user?.email) emails.set(order.reference_id, found.user.email);
    }
  } catch (error) {
    console.error("[binance] could not read who the transfer is from", error);
  }
  return emails;
}

/** An email to every admin, and a notification on every admin device that enabled them. Never throws, never waits long. */
export async function notifyAdminsOfTransfers(arrivals: TransferArrival[]): Promise<void> {
  if (arrivals.length === 0) return;
  try {
    await withinTime(
      learnerEmails(arrivals).then((learners) =>
        alertAdmins(transferArrivalAlert(getSiteUrl(), arrivals, learners), {
          logTag: "binance-arrival",
        }),
      ),
      DEADLINE_MS,
    );
  } catch (error) {
    console.error("[binance] couldn't announce a transfer", error);
  }
}
