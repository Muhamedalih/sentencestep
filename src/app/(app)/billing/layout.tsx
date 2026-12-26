import type { ReactNode } from "react";

import { ClarityIdentity } from "@/components/app/clarity-moments";
import { getCurrentUser } from "@/lib/supabase/auth";

/** Around every payment page: nothing on screen, only the tie between the recording and the account. */
export default async function BillingLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return (
    <>
      <ClarityIdentity userId={user?.id ?? null} />
      {children}
    </>
  );
}
