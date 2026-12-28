import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MessageTabs } from "@/components/admin/console/message-tabs";
import {
  ChipLink,
  Fold,
  MUTED,
  Page,
  Panel,
  PanelHead,
  ROW,
  ROW_NAME,
  Tag,
} from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { PaginationControls } from "@/components/admin/pagination-controls";
import { isAdmin } from "@/lib/admin/access";
import { agoAr } from "@/lib/admin/arabic";
import { messageBox, messageKind, type PayOutcome } from "@/lib/admin/sent-messages";
import { getSentCounts, listSent, SENT_PAGE_SIZE } from "@/lib/admin/sent-messages-queries";
import { messageTexts } from "@/lib/admin/sent-messages-texts";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";

export const metadata: Metadata = { title: "الرسائل المرسلة" };

const OUTCOME: Record<PayOutcome, { label: string; tone?: "ok" | "red" } | null> = {
  receipt: { label: "أُرسل الإيصال", tone: "ok" },
  receipt_failed: { label: "لم يُرسل الإيصال", tone: "red" },
  receipt_unknown: null,
  paid_after: { label: "دفع بعدها", tone: "ok" },
  unpaid: { label: "لم يدفع" },
};

const number = (value: number) => value.toLocaleString("en-US");

/** One box of the sent messages: its kinds as chips, the text they carry, and who got each one. */
export default async function AdminMessageBoxPage({
  params,
  searchParams,
}: {
  params: Promise<{ box: string }>;
  searchParams: Promise<{ kind?: string; page?: string }>;
}) {
  if (!isSupabaseConfigured() || !isServiceRoleConfigured()) return <NotConfiguredNotice />;
  // The middleware already keeps this to admins; the service-role read checks again.
  if (!(await isAdmin())) return null;

  const box = messageBox((await params).box);
  if (!box) notFound();
  const query = await searchParams;
  const kind = messageKind(box, query.kind);
  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const [counts, { rows, total }] = await Promise.all([
    getSentCounts([box.id]),
    listSent(kind.source, page),
  ]);
  const count = counts.get(`${box.id}/${kind.id}`);
  const texts = messageTexts(box, kind);
  const now = Date.now();

  return (
    <Page title="الرسائل المرسلة">
      <MessageTabs active={box.id} />
      <div className="flex flex-wrap gap-2">
        {box.kinds.map((each) => {
          const all = counts.get(`${box.id}/${each.id}`)?.all;
          return (
            <ChipLink
              key={each.id}
              href={`/admin/messages/${box.id}?kind=${each.id}`}
              active={each.id === kind.id}
            >
              {each.label}
              {all === undefined ? "" : ` · ${number(all)}`}
            </ChipLink>
          );
        })}
      </div>
      {texts.length > 0 && (
        <Fold title="نص الرسالة">
          {texts.map((text) => (
            <div
              key={text.name}
              className="border-border border-t pt-3 first:border-t-0 first:pt-0"
            >
              <p className={MUTED}>{text.name}</p>
              <p className="mt-1 font-bold">{text.title}</p>
              <p className="mt-1.5 text-sm wrap-anywhere whitespace-pre-line">{text.body}</p>
            </div>
          ))}
        </Fold>
      )}
      <Panel>
        <PanelHead title={`${box.label}: ${kind.label}`} />
        {count?.people ? (
          <p className={`${MUTED} mb-2`}>
            عدد من وصلتهم: {number(count.people)}، ودفع منهم بعدها: {number(count.paidAfter ?? 0)}
          </p>
        ) : null}
        {kind.id === "paid" && total > 0 && (
          <p className={`${MUTED} mb-2`}>
            كل من يدفع يرسل له الموقع إيصالًا بالإيميل. ما بلا علامة دُفع قبل أن يبدأ تسجيل
            الإيصالات.
          </p>
        )}
        {rows.length === 0 && (
          <p className={MUTED}>{page > 1 ? "لا توجد صفحة بهذا الرقم." : kind.empty}</p>
        )}
        {rows.map((row) => {
          const outcome = row.outcome && OUTCOME[row.outcome];
          return (
            <div key={row.id} className={ROW}>
              <div className="min-w-0 flex-1">
                <div className={ROW_NAME}>{row.email ?? "حساب محذوف"}</div>
                <p className={MUTED}>{row.detail}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-0.5">
                {outcome && <Tag tone={outcome.tone}>{outcome.label}</Tag>}
                <p className={MUTED}>{agoAr(row.at, now)}</p>
              </div>
            </div>
          );
        })}
      </Panel>
      <PaginationControls
        page={page}
        pageSize={SENT_PAGE_SIZE}
        totalCount={total}
        basePath={`/admin/messages/${box.id}`}
        searchParams={{ kind: kind.id }}
        arabic
      />
    </Page>
  );
}
