import type { ReactNode } from "react";

import { InboxBoard, MarkAllSeen } from "@/components/admin/console/inbox-board";
import { ChipLink, Page, Tabs } from "@/components/admin/console/ui";
import { getInboxCounts } from "@/lib/admin/home-queries";
import {
  INBOX_HREF,
  INBOX_KINDS,
  INBOX_LABEL,
  type InboxItem,
  type InboxKind,
} from "@/lib/admin/inbox-items";

export type InboxViewName = "open" | "closed";

/** The two views the reports, the mail and the suggestions have. */
export function InboxViews({ kind, view }: { kind: InboxKind; view: InboxViewName }) {
  return (
    <div className="flex flex-wrap gap-2">
      <ChipLink href={INBOX_HREF[kind]} active={view === "open"}>
        المفتوحة
      </ChipLink>
      <ChipLink href={`${INBOX_HREF[kind]}?view=closed`} active={view === "closed"}>
        المنتهية
      </ChipLink>
    </div>
  );
}

/** One of the four tabs of the admin inbox: the same tabs, list and reply box around each table. */
export async function InboxPage({
  kind,
  items,
  empty,
  toolbar,
  unread,
  children,
}: {
  kind: InboxKind;
  items: readonly InboxItem[];
  empty: string;
  toolbar: ReactNode;
  /** How many "mark all" would mark; the tab's own count when left out. */
  unread?: number;
  /** What comes under the list (the pager, the settings). */
  children?: ReactNode;
}) {
  const counts = await getInboxCounts();
  const now = new Date();
  return (
    <div className="group/inbox">
      <Page title="الوارد">
        {/* On a phone an open item has the screen to itself. */}
        <div className="grid gap-3 *:min-w-0 max-lg:group-has-[[data-item-open]]/inbox:hidden lg:gap-3.5">
          <Tabs
            label="الوارد"
            items={INBOX_KINDS.map((each) => ({
              href: INBOX_HREF[each],
              label: INBOX_LABEL[each],
              active: each === kind,
              count: counts[each],
            }))}
          />
          <div className="flex flex-wrap items-center gap-2">
            {toolbar}
            <MarkAllSeen
              kind={kind}
              count={unread ?? counts[kind] ?? 0}
              shownAt={now.toISOString()}
            />
          </div>
        </div>
        <InboxBoard kind={kind} items={items} now={now.getTime()} empty={empty} />
        {children && (
          <div className="grid gap-3 *:min-w-0 max-lg:group-has-[[data-item-open]]/inbox:hidden lg:gap-3.5">
            {children}
          </div>
        )}
      </Page>
    </div>
  );
}
