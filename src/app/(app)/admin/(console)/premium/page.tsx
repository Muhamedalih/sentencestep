import type { Metadata } from "next";

import { CancelPanel } from "@/components/admin/console/cancel-panel";
import { GrantPanel } from "@/components/admin/console/grant-panel";
import {
  MUTED,
  Page,
  Pair,
  Panel,
  PanelHead,
  ROW,
  ROW_NAME,
  Tag,
} from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { agoAr, daysAr } from "@/lib/admin/arabic";
import { listRecentGrants } from "@/lib/admin/home-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "البريميوم" };

const SHOWN_GRANTS = 10;

export default async function AdminPremiumPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  const grants = await listRecentGrants(SHOWN_GRANTS);
  const now = Date.now();

  return (
    <Page title="البريميوم">
      <GrantPanel />
      <Pair>
        <Panel>
          <PanelHead title="آخر ما أعطيته" />
          {grants.length === 0 && <p className={MUTED}>لم تعطِ أحدًا بعد.</p>}
          {grants.map((grant) => (
            <div key={grant.id} className={ROW}>
              <div className="min-w-0 flex-1">
                <div className={ROW_NAME}>{grant.email}</div>
                <p className={MUTED}>{agoAr(grant.at, now)}</p>
              </div>
              <Tag>{daysAr(grant.days)}</Tag>
            </div>
          ))}
        </Panel>
        <CancelPanel />
      </Pair>
    </Page>
  );
}
