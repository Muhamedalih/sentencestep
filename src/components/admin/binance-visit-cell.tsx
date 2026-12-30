import { Badge } from "@/components/ui/badge";
import { dateTimeAr, durationAr } from "@/lib/admin/arabic";
import { STOP_REASON_ADMIN_TEXT } from "@/lib/billing/binance/stop-reasons";
import type { StopReason } from "@/lib/billing/binance/stop-reasons";
import {
  deviceLabel,
  placeLabel,
  stayedSeconds,
  summarizeVisits,
} from "@/lib/billing/binance/visits";
import type { VisitRecord } from "@/lib/billing/binance/visits";

const TIME_ZONE = "Asia/Baghdad";

function formatClock(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  });
}

function dayOf(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { timeZone: TIME_ZONE });
}

/** The clock time alone when it is the same day as `reference`, otherwise the date too. */
function clockOrDate(iso: string, reference: string): string {
  return dayOf(iso) === dayOf(reference) ? formatClock(iso) : dateTimeAr(iso);
}

function ActionChips({
  copiedId,
  copiedCode,
  openedGuide,
}: {
  copiedId: boolean;
  copiedCode: boolean;
  openedGuide: boolean;
}) {
  if (!copiedId && !copiedCode && !openedGuide) {
    return <span className="text-muted-foreground text-xs">لم ينسخ شيئًا</span>;
  }
  return (
    <span className="flex flex-wrap gap-1">
      {copiedId && <Badge variant="outline">نسخ الرقم</Badge>}
      {copiedCode && <Badge variant="outline">نسخ الرمز</Badge>}
      {openedGuide && <Badge variant="outline">فتح الشرح</Badge>}
    </span>
  );
}

function VisitLine({ visit, now }: { visit: VisitRecord; now: number }) {
  const open = now - Date.parse(visit.lastSeenAt) <= 90_000;
  return (
    <li className="flex flex-col gap-0.5 py-2 text-xs">
      <span className="font-medium tabular-nums">
        {dateTimeAr(visit.openedAt)}
        {open ? (
          <span className="text-success"> · مفتوحة الآن</span>
        ) : (
          <> → {clockOrDate(visit.lastSeenAt, visit.openedAt)}</>
        )}
        <span className="text-muted-foreground font-normal">
          {" "}
          · بقي {durationAr(stayedSeconds(visit))}
        </span>
      </span>
      <span className="text-muted-foreground">
        على الشاشة {durationAr(visit.visibleSeconds)} · خرج منها {visit.leaves} مرة
      </span>
      <span className="text-muted-foreground">
        {placeLabel(visit)} · {deviceLabel(visit)}
        {visit.source ? ` · من ${visit.source}` : ""}
      </span>
      <ActionChips
        copiedId={visit.copiedId}
        copiedCode={visit.copiedCode}
        openedGuide={visit.openedGuide}
      />
    </li>
  );
}

/**
 * What the learner did on the Binance Pay payment page for one order: when it
 * was opened, whether it is open right now or when it was left and how long it
 * stayed, where the visitor was and on what device, and whether they copied the
 * ID or the order code. Several visits show the newest, with the full list one
 * click away. `paidAt` (a paid order) adds how long after opening the transfer
 * arrived. `stopReason` is their answer to "what stopped you?", if they gave one.
 */
export function BinanceVisitCell({
  visits,
  now,
  paidAt = null,
  stopReason = null,
}: {
  visits: VisitRecord[];
  now: number;
  paidAt?: string | null;
  stopReason?: StopReason | null;
}) {
  const summary = summarizeVisits(visits, now);
  const reasonChip = stopReason && (
    <Badge variant="outline" className="self-start" dir="auto">
      السبب: {STOP_REASON_ADMIN_TEXT[stopReason]}
    </Badge>
  );
  if (!summary) {
    return (
      <div className="flex flex-col gap-1.5 text-xs">
        <span className="text-muted-foreground">لم يفتح الصفحة</span>
        {reasonChip}
      </div>
    );
  }
  const { first, last } = summary;
  const paidAfter = paidAt ? (Date.parse(paidAt) - Date.parse(first.openedAt)) / 1000 : null;
  const lastStay = durationAr(stayedSeconds(last));

  return (
    <div className="flex min-w-56 flex-col gap-1.5 text-xs">
      <div className="flex flex-col gap-0.5">
        {summary.count === 1 ? (
          <>
            <span className="font-medium tabular-nums">فتحها {dateTimeAr(first.openedAt)}</span>
            <span className="text-muted-foreground tabular-nums">
              {summary.openNow ? (
                <span className="text-success font-medium">مفتوحة الآن</span>
              ) : (
                <>خرج {clockOrDate(first.lastSeenAt, first.openedAt)}</>
              )}
              {" · "}
              بقي {lastStay}
            </span>
          </>
        ) : (
          <>
            <span className="font-medium tabular-nums">
              أول فتح {dateTimeAr(first.openedAt)} · {summary.count} زيارات
            </span>
            <span className="text-muted-foreground tabular-nums">
              آخر زيارة {clockOrDate(last.openedAt, first.openedAt)}
              {summary.openNow ? (
                <span className="text-success font-medium"> · مفتوحة الآن</span>
              ) : (
                <> → {clockOrDate(last.lastSeenAt, last.openedAt)}</>
              )}
              {" · "}
              بقي {lastStay}
            </span>
          </>
        )}
        <span className="text-muted-foreground">
          {placeLabel(last)} · {deviceLabel(last)}
          {last.source ? ` · من ${last.source}` : ""}
        </span>
      </div>
      <ActionChips
        copiedId={summary.copiedId}
        copiedCode={summary.copiedCode}
        openedGuide={summary.openedGuide}
      />
      {reasonChip}
      {paidAfter !== null && paidAfter >= 0 && (
        <span className="text-success">دفع بعد {durationAr(paidAfter)} من فتح الصفحة</span>
      )}
      {summary.count > 1 && (
        <details className="text-xs">
          <summary className="text-primary cursor-pointer underline underline-offset-2">
            كل الزيارات ({summary.count})
          </summary>
          <ul className="divide-border mt-1 divide-y">
            {[...summary.visits].reverse().map((visit) => (
              <VisitLine key={visit.id} visit={visit} now={now} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
