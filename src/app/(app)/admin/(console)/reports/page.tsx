import type { Metadata } from "next";

import { InboxPage, InboxViews } from "@/components/admin/console/inbox-page";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isClosed, paymentsFirst } from "@/lib/admin/inbox-items";
import { listProblemReports } from "@/lib/admin/reports-queries";
import { isPaymentReportPath, paymentReportOriginalPath } from "@/lib/billing/payment-report";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "التبليغات" };

/** Problems learners reported. Unread payment problems first: someone may be waiting for what they paid for. */
export default async function AdminReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  const view = (await searchParams).view === "closed" ? "closed" : "open";
  const reports = await listProblemReports();

  return (
    <InboxPage
      kind="reports"
      toolbar={<InboxViews kind="reports" view={view} />}
      empty={view === "closed" ? "لا توجد تبليغات منتهية." : "لا توجد تبليغات مفتوحة."}
      items={paymentsFirst(
        reports
          .filter((report) => isClosed("reports", report.status) === (view === "closed"))
          .map((report) => ({
            id: report.id,
            email: report.userEmail,
            name: null,
            at: report.createdAt,
            status: report.status,
            // The marks keep the path left-to-right inside the Arabic line.
            context: `الصفحة: \u2066${paymentReportOriginalPath(report.pagePath)}\u2069`,
            body: report.message,
            payment: isPaymentReportPath(report.pagePath),
            replySubject: "Re: your SentenceStep report",
          })),
      )}
    />
  );
}
