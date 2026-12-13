import type { Metadata } from "next";

import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { formatAdminDateTime } from "@/lib/admin/format-date-time";
import { getPushReadout, getTonightReadout, PUSH_DAYS } from "@/lib/admin/push-queries";
import { TONIGHT_KINDS, type TonightKind } from "@/lib/tonight/pick";
import { PUSH_ASK_PLACES, type PushAskPlace } from "@/lib/push/ask-events";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Notifications",
};

export const dynamic = "force-dynamic";

const PLACE_LABELS: Record<PushAskPlace, string> = {
  series: "Series episode end (pull the cord)",
  session: "End of a lesson, «Tomorrow» card (slide the bell)",
  opener: "End of the first lesson (slide the bell)",
  welcome: "Home after signing up (slide the bell)",
  settings: "Settings switch",
};

function Figure({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className="border-border rounded-xl border p-4">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {note && <p className="text-muted-foreground mt-1 text-xs">{note}</p>}
    </div>
  );
}

const pct = (part: number, whole: number) =>
  whole === 0 ? "—" : `${((part / whole) * 100).toFixed(part / whole < 0.1 ? 1 : 0)}%`;

/**
 * Admin > Notifications: how many learners take notifications, how many of last week's active
 * learners do, how many join a day, and what each ask (the bell's cord, the slide) brings.
 */
const TONIGHT_LABELS: Record<TonightKind, string> = {
  guess: "B · their guess",
  line: "A · a line of the next episode",
  locked: "E · the next episode is locked",
  word: "C · a word they got wrong",
  short: "D · a short sentence",
  back: "F · back after 14 days",
};

export default async function AdminNotificationsPage() {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;
  const [data, tonight] = await Promise.all([getPushReadout(), getTonightReadout()]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground mt-1 max-w-3xl">
          Learners who take notifications on at least one device, and what each ask brings. A
          learner with several devices counts once. Admins and editors are left out of the asks.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Who takes notifications</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Figure label="Learners now" value={data.subscribed} />
          <Figure
            label="Of last week’s active learners"
            value={pct(data.activeSubscribed7, data.active7)}
            note={`${data.activeSubscribed7} of ${data.active7} who did a lesson in 7 days`}
          />
          <Figure label="New in 7 days" value={`+${data.new7}`} note="First device added" />
          <Figure label="Today" value={`+${data.perDay[0]?.learners ?? 0}`} note="Baghdad date" />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">What each ask brings</h2>
        <p className="text-muted-foreground max-w-3xl text-sm">
          “Shown” counts an ask on screen while the browser had not been asked yet; “Allowed” and
          “Blocked” are the answers in the browser’s own window; “Not now” is the link under the
          slide.
          {data.asksSince
            ? ` Counting since ${formatAdminDateTime(data.asksSince)} (Baghdad time).`
            : " Nothing has been counted yet."}
        </p>
        <div className="border-border overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground text-xs">
              <tr className="border-border border-b">
                <th className="px-3 py-2 text-start font-medium">Place</th>
                <th className="px-3 py-2 text-end font-medium">Shown</th>
                <th className="px-3 py-2 text-end font-medium">Allowed</th>
                <th className="px-3 py-2 text-end font-medium">Allowed / shown</th>
                <th className="px-3 py-2 text-end font-medium">Blocked</th>
                <th className="px-3 py-2 text-end font-medium">Not now</th>
                <th className="px-3 py-2 text-end font-medium">Errors</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {PUSH_ASK_PLACES.filter((place) => place !== "settings").map((place) => {
                const row = data.asks[place];
                return (
                  <tr key={place} className="border-border border-b last:border-0">
                    <td className="px-3 py-2">{PLACE_LABELS[place]}</td>
                    <td className="px-3 py-2 text-end">{row.shown}</td>
                    <td className="px-3 py-2 text-end font-semibold">{row.granted}</td>
                    <td className="px-3 py-2 text-end">{pct(row.granted, row.shown)}</td>
                    <td className="px-3 py-2 text-end">{row.denied}</td>
                    <td className="px-3 py-2 text-end">{row.later}</td>
                    <td className="px-3 py-2 text-end">{row.error}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-muted-foreground text-xs">
          Before: the «Tomorrow» card’s old ask (a time pressed) was shown {data.returnLoop7.shown}{" "}
          times in the last 7 days and chose a notification {data.returnLoop7.push} times (
          {pct(data.returnLoop7.push, data.returnLoop7.shown)}).
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">«جملة الليلة», last {PUSH_DAYS} days</h2>
        <p className="text-muted-foreground max-w-3xl text-sm">
          One evening notification to learners who did not study that day (permission “Tonight’s
          sentence”). “Tapped” counts opens of the notification; “Studied that day” counts evenings
          the learner studied on the date it went, before or after it. Staff are included.
        </p>
        <div className="border-border overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground text-xs">
              <tr className="border-border border-b">
                <th className="px-3 py-2 text-start font-medium">Message</th>
                <th className="px-3 py-2 text-end font-medium">Sent</th>
                <th className="px-3 py-2 text-end font-medium">Tapped</th>
                <th className="px-3 py-2 text-end font-medium">Tapped / sent</th>
                <th className="px-3 py-2 text-end font-medium">Studied that day</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {TONIGHT_KINDS.map((kind) => {
                const row = tonight[kind];
                return (
                  <tr key={kind} className="border-border border-b last:border-0">
                    <td className="px-3 py-2">{TONIGHT_LABELS[kind]}</td>
                    <td className="px-3 py-2 text-end">{row.sent}</td>
                    <td className="px-3 py-2 text-end font-semibold">{row.opened}</td>
                    <td className="px-3 py-2 text-end">{pct(row.opened, row.sent)}</td>
                    <td className="px-3 py-2 text-end">{row.studied}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">New learners a day</h2>
        <div className="border-border max-w-md overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <tbody className="tabular-nums">
              {data.perDay.map(({ day, learners }) => (
                <tr key={day} className="border-border border-b last:border-0">
                  <td className="px-3 py-1.5">{day}</td>
                  <td className="px-3 py-1.5 text-end font-semibold">+{learners}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted-foreground text-xs">
          The last {PUSH_DAYS} days: learners whose first device was added that day.
        </p>
      </section>
    </div>
  );
}
