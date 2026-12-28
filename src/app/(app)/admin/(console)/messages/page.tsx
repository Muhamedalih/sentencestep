import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { MessageTabs } from "@/components/admin/console/message-tabs";
import { MUTED, Page, Panel, PanelHead, ROW, ROW_NAME } from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isAdmin } from "@/lib/admin/access";
import { MESSAGE_BOXES, type KindCount } from "@/lib/admin/sent-messages";
import { getSentCounts } from "@/lib/admin/sent-messages-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";

export const metadata: Metadata = { title: "الرسائل المرسلة" };

const number = (value: number) => value.toLocaleString("en-US");

function note(count: KindCount | null): string {
  if (!count) return "تعذّرت القراءة";
  const week = `آخر 7 أيام: ${number(count.last7d)}`;
  return count.people ? `${week} · دفع بعدها ${number(count.paidAfter ?? 0)}` : week;
}

/** Everything the site sent the learners, a box for each subject and a line for each kind. */
export default async function AdminMessagesPage() {
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;
  // The middleware already keeps this to admins; the service-role read checks again.
  if (!(await isAdmin())) return null;
  const counts = await getSentCounts();

  return (
    <Page title="الرسائل المرسلة">
      <MessageTabs active="all" />
      <div className="grid gap-3 *:min-w-0 lg:grid-cols-2 lg:gap-3.5">
        {MESSAGE_BOXES.map((box) => (
          <Panel key={box.id}>
            <PanelHead title={box.label} />
            {box.kinds.map((kind) => {
              const count = counts.get(`${box.id}/${kind.id}`) ?? null;
              return (
                <Link
                  key={kind.id}
                  href={`/admin/messages/${box.id}?kind=${kind.id}`}
                  className={`${ROW} hover:text-primary focus-visible:ring-ring outline-none focus-visible:ring-2`}
                >
                  <div className="min-w-0 flex-1">
                    <p className={ROW_NAME}>{kind.label}</p>
                    <p className={MUTED}>{note(count)}</p>
                  </div>
                  <b className="shrink-0 text-lg tabular-nums">{count ? number(count.all) : "—"}</b>
                  <ChevronRight
                    aria-hidden="true"
                    className="text-muted-foreground size-4 shrink-0"
                  />
                </Link>
              );
            })}
          </Panel>
        ))}
      </div>
      <p className={MUTED}>
        تُحسب الرسائل التي خرجت من الموقع فعلًا. رسائل تأكيد الحساب وكلمة المرور لا تُسجَّل هنا،
        وحسابات التجربة غير محسوبة في خانات الدفع.
      </p>
    </Page>
  );
}
