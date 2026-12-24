import type { Metadata } from "next";

import { ToolsList } from "@/components/admin/console/tools-list";
import { Page } from "@/components/admin/console/ui";
import { isAdmin } from "@/lib/admin/access";

export const metadata: Metadata = { title: "باقي الأدوات" };

export default async function AdminToolsPage() {
  return (
    <Page title="باقي الأدوات">
      <ToolsList fullAdmin={await isAdmin()} />
    </Page>
  );
}
