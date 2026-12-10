import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnnouncementControls } from "@/components/admin/announcement-controls";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isAdmin } from "@/lib/admin/access";
import {
  countAnnouncementSent,
  getAnnouncementRecipients,
  isSeriesOpenToEveryone,
} from "@/lib/admin/announcement-queries";
import { SUPPORT_LOCALES } from "@/lib/i18n/locales";
import { SERIES_ANNOUNCEMENT } from "@/lib/push/announcement";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Announcement",
};

export default async function AdminAnnouncementPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  // The service role reads every learner's devices below, so full admins only.
  if (!(await isAdmin())) notFound();

  const [recipients, alreadySent, seriesOpen] = await Promise.all([
    getAnnouncementRecipients(),
    countAnnouncementSent(),
    isSeriesOpenToEveryone(),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Announcement</h1>
        <p className="text-muted-foreground mt-1 max-w-3xl">
          The «four new series» push to everyone who turned the bell on. Each person gets it once,
          in their own language, and tapping it opens the series page. A sent notification cannot be
          recalled.
        </p>
        <p className="mt-2 text-sm">
          Bell on: <strong>{recipients.length}</strong> people. Already received this one:{" "}
          <strong>{alreadySent}</strong>.
        </p>
      </div>

      <section className="grid gap-3 md:grid-cols-3">
        {SUPPORT_LOCALES.map((locale) => (
          <div
            key={locale}
            className="border-border rounded-xl border p-4"
            dir="auto"
            lang={locale}
          >
            <p className="font-semibold">{SERIES_ANNOUNCEMENT[locale].title}</p>
            <p className="text-muted-foreground mt-1 text-sm">{SERIES_ANNOUNCEMENT[locale].body}</p>
          </div>
        ))}
      </section>

      <AnnouncementControls people={recipients.length} seriesOpen={seriesOpen} />
    </div>
  );
}
