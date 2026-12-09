import type { Metadata } from "next";

import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { Badge } from "@/components/ui/badge";
import { isAdmin } from "@/lib/admin/access";
import { formatAdminDateTime } from "@/lib/admin/format-date-time";
import { SUGGESTION_BUCKET } from "@/lib/feature-suggestions/images";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

export const metadata: Metadata = {
  title: "Suggestions",
};

export const dynamic = "force-dynamic";

/** Postgres' "undefined table": the suggestions migration has not been applied to this database yet. */
const MISSING_TABLE = "42P01";

interface SuggestionRow {
  id: string;
  user_email: string;
  message: string;
  image_paths: string[];
  locale: string | null;
  status: string;
  created_at: string;
}

/**
 * «Add a feature» (permission profileV2): what learners asked for, newest first, with their pictures.
 * The pictures sit in a private bucket and are shown through links that stop working after an hour.
 */
export default async function AdminSuggestionsPage() {
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;
  // The console layout and the middleware already keep this to admins; the service-role read checks again.
  if (!(await isAdmin())) return null;

  const service = createServiceRoleClient();
  const { data, error } = await service
    .from("feature_suggestions")
    .select("id, user_email, message, image_paths, locale, status, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error?.code === MISSING_TABLE) {
    return (
      <p className="text-muted-foreground">
        Suggestions aren&apos;t set up on this database yet (migration
        20250366000000_feature_suggestions.sql).
      </p>
    );
  }
  if (error) throw error;
  const rows = (data ?? []) as SuggestionRow[];

  const paths = rows.flatMap((row) => row.image_paths ?? []);
  const links = new Map<string, string>();
  if (paths.length) {
    const { data: signed } = await service.storage
      .from(SUGGESTION_BUCKET)
      .createSignedUrls(paths, 60 * 60);
    for (const item of signed ?? []) {
      if (item.path && item.signedUrl) links.set(item.path, item.signedUrl);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="flex items-center gap-3 text-3xl font-semibold tracking-tight">
          Suggestions
          {rows.length > 0 && <Badge variant="secondary">{rows.length}</Badge>}
        </h1>
        <p className="text-muted-foreground mt-1">
          Features learners asked for from «Add a feature» in the phone menu, newest first. Click a
          picture to open it full size (links last an hour; reload for new ones).
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="text-muted-foreground rounded-xl border border-dashed px-4 py-12 text-center text-sm">
          No suggestions yet.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.id} className="border-border rounded-xl border p-4">
              <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="text-foreground font-medium">{row.user_email}</span>
                <span>{formatAdminDateTime(row.created_at)}</span>
                {row.locale && <Badge variant="muted">{row.locale}</Badge>}
              </div>
              <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap" dir="auto">
                {row.message}
              </p>
              {(row.image_paths ?? []).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {row.image_paths.map((path) => {
                    const url = links.get(path);
                    return url ? (
                      <a key={path} href={url} target="_blank" rel="noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element -- a short-lived signed link to a private bucket */}
                        <img
                          src={url}
                          alt=""
                          className="border-border size-28 rounded-lg border object-cover"
                        />
                      </a>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
