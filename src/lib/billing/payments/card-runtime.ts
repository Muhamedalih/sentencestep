import { isAdmin } from "@/lib/admin/access";
import { usesNassCard } from "@/lib/billing/nass-card";
import { getNassProvider } from "@/lib/billing/provider-registry";
import { getEffectiveFeatures } from "@/lib/features/queries";

import { getNassRuntime, getPaymentRuntime } from "./runtime";
import type { PaymentRuntime } from "./runtime";

/** Whether this visitor's card button leads to Nass (see nass-card.ts). False whenever Nass is not configured. */
export async function cardGoesToNass(): Promise<boolean> {
  const environment = getNassProvider()?.environment ?? null;
  // Nothing more is asked while Nass is not configured, so nothing changes for anyone.
  if (environment === null) return false;
  const open = (await getEffectiveFeatures()).rollouts.nassCard;
  return usesNassCard({ open, environment, isAdmin: open && (await isAdmin()) });
}

/** The company behind the card button for this visitor: Nass where it is open, Wayl for everyone else. */
export async function getCardRuntime(): Promise<PaymentRuntime | null> {
  return (await cardGoesToNass()) ? getNassRuntime() : getPaymentRuntime();
}
