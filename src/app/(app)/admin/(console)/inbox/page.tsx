import type { Metadata } from "next";

import { InboxPage, InboxViews } from "@/components/admin/console/inbox-page";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { replySubjectFor } from "@/lib/admin/inbox-items";
import { listInboundEmails } from "@/lib/admin/inbox-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "الرسائل" };

/** What learners answered to the emails they were sent, as plain text. */
export default async function AdminInboxPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  const view = (await searchParams).view === "closed" ? "closed" : "open";
  const messages = await listInboundEmails(view === "closed" ? "archived" : "active");

  return (
    <InboxPage
      kind="mail"
      toolbar={<InboxViews kind="mail" view={view} />}
      empty={view === "closed" ? "لا توجد رسائل مؤرشفة." : "لا توجد رسائل."}
      items={messages.map((message) => ({
        id: message.id,
        email: message.fromEmail,
        name: message.fromName,
        at: message.receivedAt,
        status: message.status,
        context: [
          message.subject || "بدون عنوان",
          message.fromName,
          message.toEmail && `إلى ${message.toEmail}`,
          message.attachmentNames.length > 0 &&
            `مرفقات لا تُعرض: ${message.attachmentNames.join("، ")}`,
        ]
          .filter(Boolean)
          .join(" · "),
        body: message.bodyText,
        replySubject: replySubjectFor(message.subject),
      }))}
    />
  );
}
