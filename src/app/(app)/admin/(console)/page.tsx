import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CircleDollarSign,
  CreditCard,
  Flag,
  Lightbulb,
  Mail,
  Smartphone,
  Star,
  type LucideIcon,
} from "lucide-react";

import { GrantPanel } from "@/components/admin/console/grant-panel";
import { WindowCounter, WindowCounterWaiting } from "@/components/admin/console/window-counter";
import { ToolsList } from "@/components/admin/console/tools-list";
import {
  LINK,
  MUTED,
  Page,
  Pair,
  Panel,
  PanelHead,
  ROW,
  ROW_NAME,
  Tag,
} from "@/components/admin/console/ui";
import { VideoQuickAdd } from "@/components/admin/console/video-quick-add";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { isAdmin } from "@/lib/admin/access";
import { daysAr } from "@/lib/admin/arabic";
import { PAY_METHOD_LABEL, PAY_METHODS, type PayMethod } from "@/lib/admin/home-domain";
import {
  getAccountFigures,
  getInboxCounts,
  getInboxPace,
  getPaidFigures,
  getPaymentsWaiting,
  listRecentGrants,
} from "@/lib/admin/home-queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";
import { readFactoryHeadline } from "@/lib/video-dictation/factory-admin";
import { FACTORY_STATE_AR } from "@/lib/video-dictation/factory-state-label";

export const metadata: Metadata = { title: "الأدمن" };

const PAY_ICON: Record<PayMethod, LucideIcon> = {
  vodafone: Smartphone,
  binance: CircleDollarSign,
  card: CreditCard,
};
const PAY_HREF: Record<PayMethod, string> = {
  vodafone: "/admin/egypt-wallet",
  binance: "/admin/binance-pay",
  card: "/admin/payments/cards",
};

/** One part of Home that cannot be read shows a dash; it never takes the rest of the page down. */
async function orNull<T>(read: Promise<T>, what: string): Promise<T | null> {
  try {
    return await read;
  } catch (error) {
    console.error(`[admin-home] could not read ${what}`, error);
    return null;
  }
}

const show = (value: number | null | undefined) =>
  value === null || value === undefined ? "—" : value.toLocaleString("en-US");

function Counter({
  label,
  value,
  lines,
}: {
  label: string;
  value: number | null | undefined;
  lines: readonly { value: number | null | undefined; text: string; plus?: boolean }[];
}) {
  return (
    <Panel>
      <p className="text-[15px] font-semibold">{label}</p>
      <b className="block text-[33px] leading-[1.12] tracking-[-0.02em] tabular-nums lg:text-[46px]">
        {show(value)}
      </b>
      <div className="mt-1 grid gap-x-[18px] gap-y-px lg:flex lg:flex-wrap">
        {lines.map((line) => (
          <p key={line.text} className={MUTED}>
            <bdi dir="ltr" className="text-foreground font-bold tabular-nums">
              {line.plus && line.value ? "+" : ""}
              {show(line.value)}
            </bdi>{" "}
            {line.text}
          </p>
        ))}
      </div>
    </Panel>
  );
}

export default async function AdminHomePage() {
  // An editor has none of these sections, only the content pages.
  if (!(await isAdmin())) {
    return (
      <Page>
        <ToolsList fullAdmin={false} />
      </Page>
    );
  }
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;

  const [paid, accounts, waiting, inbox, pace, grants, video] = await Promise.all([
    orNull(getPaidFigures(), "payments"),
    orNull(getAccountFigures(), "accounts"),
    getPaymentsWaiting(),
    getInboxCounts(),
    orNull(getInboxPace(), "inbox pace"),
    orNull(listRecentGrants(1), "grants"),
    orNull(readFactoryHeadline(), "video factory"),
  ]);
  const lastGrant = grants?.[0];

  const tiles = [
    {
      href: "/admin/reports",
      label: "التبليغات",
      Icon: Flag,
      count: inbox.reports,
      note: inbox.reports ? "جديدة" : "لا جديد",
    },
    {
      href: "/admin/inbox",
      label: "الرسائل",
      Icon: Mail,
      count: inbox.mail,
      note: inbox.mail ? "جديدة" : "لا جديد",
    },
    {
      href: "/admin/suggestions",
      label: "الاقتراحات",
      Icon: Lightbulb,
      count: inbox.suggestions,
      note: `${show(pace?.suggestions7d)} هذا الأسبوع`,
    },
    {
      href: "/admin/ratings",
      label: "التقييمات",
      Icon: Star,
      count: inbox.ratings,
      note: `بتعليق · ${show(pace?.ratings24h)} اليوم`,
    },
  ];

  return (
    <Page>
      <div className="grid grid-cols-2 gap-2.5 *:min-w-0 lg:gap-3.5">
        <Counter
          label="المشتركون"
          value={paid?.subscribers.all}
          lines={[
            { value: paid?.active, text: "فعّال الآن" },
            { value: paid?.subscribers.last7d, text: "آخر 7 أيام", plus: true },
            { value: paid?.subscribers.last24h, text: "آخر 24 ساعة", plus: true },
          ]}
        />
        <Counter
          label="الحسابات المسجلة"
          value={accounts?.all}
          lines={[
            { value: accounts?.last7d, text: "آخر 7 أيام", plus: true },
            { value: accounts?.last24h, text: "آخر 24 ساعة", plus: true },
          ]}
        />
      </div>

      <Suspense fallback={<WindowCounterWaiting />}>
        <WindowCounter />
      </Suspense>

      <Pair>
        <GrantPanel
          link={
            <Link href="/admin/premium" className={LINK}>
              <span>إلغاء بريميوم والسجل</span>
            </Link>
          }
          footer={
            lastGrant && (
              <div className="border-border mt-3.5 hidden items-center gap-3 border-t pt-3 lg:flex">
                <p className={`${MUTED} flex-1`}>آخر إعطاء</p>
                <span className={`${MUTED} truncate`}>{lastGrant.email}</span>
                <Tag>{daysAr(lastGrant.days)}</Tag>
              </div>
            )
          }
        />
        <Panel>
          <PanelHead
            title="الدفع"
            link={
              <Link href="/admin/payments" className={LINK}>
                <span>كل العمليات</span>
              </Link>
            }
          />
          {PAY_METHODS.map((method) => {
            const Icon = PAY_ICON[method];
            const waits = waiting[method] ?? 0;
            return (
              <Link key={method} href={PAY_HREF[method]} className={ROW}>
                <Icon aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className={`${ROW_NAME} rt`}>{PAY_METHOD_LABEL[method]}</div>
                  <p className={MUTED}>{show(paid?.methods[method].last24h)} آخر 24 ساعة</p>
                </div>
                {waits > 0 && <Tag tone="red">{waits} ينتظرك</Tag>}
                <div className="shrink-0">
                  <span className="block text-right text-xl font-bold tabular-nums">
                    {show(paid?.methods[method].last7d)}
                  </span>
                  <p className={MUTED}>آخر 7 أيام</p>
                </div>
              </Link>
            );
          })}
        </Panel>
      </Pair>

      <Pair>
        <Panel>
          <PanelHead
            title="الوارد"
            link={
              <Link href="/admin/reports" className={LINK}>
                <span>افتح الوارد</span>
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {tiles.map(({ href, label, Icon, count, note }) => (
              <Link
                key={href}
                href={href}
                className="bg-muted hover:outline-muted-foreground rounded-xl px-3.5 py-3 hover:outline"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Icon aria-hidden="true" className="text-muted-foreground size-[18px] shrink-0" />
                  {label}
                </div>
                <b className="block text-[26px] leading-tight tabular-nums">{show(count)}</b>
                <p className={MUTED}>{note}</p>
              </Link>
            ))}
          </div>
        </Panel>
        <Panel>
          <PanelHead
            title="صناعة الفيديو"
            link={
              // eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load on purpose: only /admin/video is served with YouTube in its CSP
              <a href="/admin/video/factory" className={LINK}>
                <span>افتح المصنع</span>
              </a>
            }
          />
          <VideoQuickAdd />
          {video && (
            <a href={`/admin/video/factory?open=${video.id}`} className={`${ROW} mt-1.5 pb-0`}>
              <div className={`${ROW_NAME} min-w-0 flex-1`}>{video.title}</div>
              <Tag tone={FACTORY_STATE_AR[video.status].tone}>
                {FACTORY_STATE_AR[video.status].label}
              </Tag>
            </a>
          )}
        </Panel>
      </Pair>
    </Page>
  );
}
