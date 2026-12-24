import type { ReactNode } from "react";

import { ConsoleFrame } from "@/components/admin/console/console-frame";
import { isAdmin } from "@/lib/admin/access";
import { getInboxCounts, getPaymentsWaiting } from "@/lib/admin/home-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";

/**
 * The admin console: the menu and the page frame around every admin PAGE. The access check,
 * `force-dynamic` and noindex live one level up (admin/layout.tsx) and cover every route under /admin;
 * this layout is only for the pages that are part of the console. The previews of a draft lesson, book
 * section or word group sit in the sibling `(preview)` group instead, because they are the learner's
 * screen and must not carry the admin menu.
 */
export default async function AdminConsoleLayout({ children }: { children: ReactNode }) {
  const fullAdmin = await isAdmin();
  // A badge is never worth taking the whole console down over: a count that cannot be read comes back
  // as null (see orNull) and simply isn't shown. Editors have neither section, so nothing is read for them.
  const [inbox, payments] = await Promise.all([
    fullAdmin && isSupabaseConfigured() ? getInboxCounts() : null,
    fullAdmin && isServiceRoleConfigured() ? getPaymentsWaiting() : null,
  ]);

  return (
    <ConsoleFrame
      fullAdmin={fullAdmin}
      counts={{
        payments: (payments?.vodafone ?? 0) + (payments?.binance ?? 0) + (payments?.card ?? 0),
        inbox: (inbox?.reports ?? 0) + (inbox?.mail ?? 0) + (inbox?.suggestions ?? 0),
      }}
    >
      {children}
    </ConsoleFrame>
  );
}
