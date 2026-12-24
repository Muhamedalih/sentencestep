import type { Metadata } from "next";

import { InboxPage, InboxViews } from "@/components/admin/console/inbox-page";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isAdmin } from "@/lib/admin/access";
import { isClosed } from "@/lib/admin/inbox-items";
import { SUGGESTION_BUCKET } from "@/lib/feature-suggestions/images";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

export const metadata: Metadata = { title: "الاقتراحات" };

export const dynamic = "force-dynamic";

const LIMIT = 200;
const LINK_SECONDS = 60 * 60;

/**
 * «Add a feature»: what learners asked for, newest first, with their pictures. The pictures sit in a
 * private bucket and are shown through links that stop working after an hour.
 */
export default async function AdminSuggestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;
  // The console layout and the middleware already keep this to admins; the service-role read checks again.
  if (!(await isAdmin())) return null;

  const view = (await searchParams).view === "closed" ? "closed" : "open";
  const service = createServiceRoleClient();
  const { data, error } = await service
    .from("feature_suggestions")
    .select("id, user_email, message, image_paths, locale, status, created_at")
    .order("created_at", { ascending: false })
    .limit(LIMIT);
  if (error) throw error;
  const rows = (data ?? []).filter(
    (row) => isClosed("suggestions", row.status) === (view === "closed"),
  );

  const paths = rows.flatMap((row) => row.image_paths);
  const links = new Map<string, string>();
  if (paths.length > 0) {
    const { data: signed } = await service.storage
      .from(SUGGESTION_BUCKET)
      .createSignedUrls(paths, LINK_SECONDS);
    for (const item of signed ?? []) {
      if (item.path && item.signedUrl) links.set(item.path, item.signedUrl);
    }
  }

  return (
    <InboxPage
      kind="suggestions"
      toolbar={<InboxViews kind="suggestions" view={view} />}
      empty={view === "closed" ? "لا توجد اقتراحات منتهية." : "لا توجد اقتراحات مفتوحة."}
      items={rows.map((row) => ({
        id: row.id,
        email: row.user_email,
        name: null,
        at: row.created_at,
        status: row.status,
        context: ["اقتراح ميزة", row.locale?.toUpperCase(), row.image_paths.length > 0 && "مع صورة"]
          .filter(Boolean)
          .join(" · "),
        body: row.message,
        images: row.image_paths.flatMap((path) => links.get(path) ?? []),
        replySubject: "Re: your SentenceStep suggestion",
      }))}
    />
  );
}
