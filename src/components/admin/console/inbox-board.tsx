"use client";

import { useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { GivePremiumButton } from "@/components/admin/console/give-premium-button";
import { BTN2, BTN2_FILL, INPUT, MUTED, Panel } from "@/components/admin/console/ui";
import { RatingDisplaySeconds } from "@/components/admin/rating-display-seconds";
import { agoAr, answerAr } from "@/lib/admin/arabic";
import {
  replyToAppRating,
  replyToInboundEmail,
  replyToProblemReport,
  replyToSuggestion,
  type AdminEmailActionResult,
} from "@/lib/admin/email-actions";
import {
  ADMIN_EMAIL_MESSAGE_MAX_LENGTH,
  ADMIN_EMAIL_SUBJECT_MAX_LENGTH,
} from "@/lib/admin/email-validation";
import { markAllSeen, setInboxStatus } from "@/lib/admin/inbox-board-actions";
import {
  CLOSED_STATUS,
  INBOX_STATUSES,
  isClosed,
  type InboxItem,
  type InboxKind,
} from "@/lib/admin/inbox-items";
import { setAppRatingPublic } from "@/lib/admin/ratings-actions";
import { cn } from "@/lib/utils";

type Reply = (id: string, subject: string, message: string) => Promise<AdminEmailActionResult>;

const REPLY: Record<InboxKind, Reply> = {
  reports: replyToProblemReport,
  mail: replyToInboundEmail,
  suggestions: replyToSuggestion,
  ratings: replyToAppRating,
};

const GUEST = "زائر";

function Stars({ value }: { value: number }) {
  return (
    <span
      role="img"
      aria-label={`${value} من 5`}
      className="text-primary text-sm tracking-[1px] whitespace-nowrap"
    >
      {"★".repeat(value)}
      <span className="text-border">{"★".repeat(5 - value)}</span>
    </span>
  );
}

function PaymentTag({ children }: { children: string }) {
  return (
    <span className="bg-danger/15 text-danger rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap">
      {children}
    </span>
  );
}

function Detail({
  kind,
  item,
  now,
  onClosed,
}: {
  kind: InboxKind;
  item: InboxItem;
  now: number;
  onClosed: () => void;
}) {
  const [subject, setSubject] = useState(item.replySubject);
  const [reply, setReply] = useState("");
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const closed = isClosed(kind, item.status);

  function fail(error: string) {
    setMessage({ text: answerAr(error), isError: true });
  }

  function change(status: string) {
    setMessage(null);
    startTransition(async () => {
      const result = await setInboxStatus(kind, item.id, status);
      if (result.error) fail(result.error);
      else if (isClosed(kind, status) !== closed) onClosed();
    });
  }

  function send() {
    if (!window.confirm(`إرسال هذا الرد إلى ${item.email}؟`)) return;
    setMessage(null);
    startTransition(async () => {
      const result = await REPLY[kind](item.id, subject, reply);
      if (result.error) {
        fail(result.error);
        return;
      }
      setReply("");
      setMessage({ text: answerAr(result.success ?? "Saved."), isError: false });
      // The e-mail has gone out: a state that could not be written is said, never as a failed send.
      const done = await setInboxStatus(kind, item.id, CLOSED_STATUS[kind]);
      if (done.error) setMessage({ text: "أُرسل الرد، لكن لم تُغلق الرسالة.", isError: true });
      else onClosed();
    });
  }

  function togglePublic() {
    setMessage(null);
    startTransition(async () => {
      const result = await setAppRatingPublic(item.id, !item.isPublic);
      if (result.error) fail(result.error);
    });
  }

  return (
    <Panel>
      <div className="mb-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h2 className="min-w-0 text-base font-bold break-all">
          {item.email ?? item.name ?? GUEST}
        </h2>
        {item.stars !== undefined && <Stars value={item.stars} />}
        {item.payment && <PaymentTag>مشكلة دفع</PaymentTag>}
        <span className={cn(MUTED, "rt ms-auto")}>{agoAr(item.at, now)}</span>
      </div>
      <p className={cn(MUTED, "break-words")}>{item.context}</p>
      <div className={cn("adm-msg my-3.5", item.payment ? "text-sm" : "text-[17px]")}>
        {item.body || <span className="text-muted-foreground">بدون كلام مكتوب.</span>}
      </div>
      {item.images && item.images.length > 0 && (
        <div className="mb-3.5 flex flex-wrap gap-2">
          {item.images.map((url) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element -- a short-lived signed link to a private bucket */}
              <img
                src={url}
                alt="صورة مع الاقتراح"
                className="border-border size-28 rounded-lg border object-cover"
              />
            </a>
          ))}
        </div>
      )}

      {item.email ? (
        <>
          <textarea
            rows={3}
            dir="auto"
            value={reply}
            maxLength={ADMIN_EMAIL_MESSAGE_MAX_LENGTH}
            onChange={(event) => setReply(event.target.value)}
            aria-label="الرد"
            placeholder="اكتب الرد، يصل إلى إيميله"
            className={cn(INPUT, "block h-auto resize-y py-2.5")}
          />
          <details className="mt-2">
            <summary className={cn(MUTED, "cursor-pointer")}>عنوان الإيميل</summary>
            <input
              dir="auto"
              value={subject}
              maxLength={ADMIN_EMAIL_SUBJECT_MAX_LENGTH}
              onChange={(event) => setSubject(event.target.value)}
              aria-label="عنوان الإيميل"
              className={cn(INPUT, "mt-2 h-11 lg:h-[38px]")}
            />
          </details>
        </>
      ) : (
        <p className={MUTED}>زائر بدون إيميل، فلا يمكن الرد عليه.</p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {item.email && (
          <button
            type="button"
            onClick={send}
            disabled={pending || reply.trim() === "" || subject.trim() === ""}
            className={BTN2_FILL}
          >
            <span>{pending ? "لحظة…" : "أرسل الرد"}</span>
          </button>
        )}
        {kind === "ratings" && (
          <button
            type="button"
            onClick={togglePublic}
            disabled={pending}
            aria-pressed={item.isPublic}
            className={BTN2}
          >
            <span>{item.isPublic ? "أخفه من الموقع" : "اعرضه في الموقع"}</span>
          </button>
        )}
        {item.email && kind !== "ratings" && <GivePremiumButton email={item.email} />}
        {!closed && (
          <button
            type="button"
            onClick={() => change(CLOSED_STATUS[kind])}
            disabled={pending}
            className={BTN2}
          >
            <span>{kind === "reports" ? "تم الحل" : "أرشفة"}</span>
          </button>
        )}
        <select
          aria-label="الحالة"
          value={item.status}
          disabled={pending}
          onChange={(event) => change(event.target.value)}
          className="border-border bg-background min-h-11 rounded-[10px] border px-2.5 text-sm font-semibold lg:min-h-[38px]"
        >
          {INBOX_STATUSES[kind].map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {kind === "ratings" && item.isPublic && item.body && (
        <div className="mt-3">
          <RatingDisplaySeconds
            id={item.id}
            comment={item.body}
            initialSeconds={item.displaySeconds ?? null}
          />
        </div>
      )}
      {message && (
        <p
          role={message.isError ? "alert" : "status"}
          className={cn("mt-3 text-sm", message.isError ? "text-danger" : "text-success")}
        >
          {message.text}
        </p>
      )}
    </Panel>
  );
}

/**
 * The list and the open item. The open one lives in the address (`?open=`), changed without asking the
 * server again, so it opens at once and the phone's own back gesture closes it. A laptop shows both side
 * by side (the first one is open to begin with); a phone shows one or the other.
 */
export function InboxBoard({
  kind,
  items,
  now,
  empty,
}: {
  kind: InboxKind;
  items: readonly InboxItem[];
  now: number;
  empty: string;
}) {
  const pathname = usePathname();
  const search = useSearchParams();
  const openId = search.get("open");
  const opened = items.find((item) => item.id === openId) ?? null;
  const shown = opened ?? items[0] ?? null;

  function address(id: string | null): string {
    const query = new URLSearchParams(search);
    if (id) query.set("open", id);
    else query.delete("open");
    const text = query.toString();
    return text ? `${pathname}?${text}` : pathname;
  }

  function open(id: string) {
    window.history.pushState(null, "", address(id));
    if (window.matchMedia("(max-width: 1023px)").matches) window.scrollTo(0, 0);
  }

  if (items.length === 0) {
    return (
      <Panel>
        <p className={MUTED}>{empty}</p>
      </Panel>
    );
  }

  return (
    <div
      data-item-open={opened ? "" : undefined}
      className="grid items-start gap-3.5 *:min-w-0 lg:grid-cols-[350px_minmax(0,1fr)]"
    >
      <div
        className={cn(
          "bg-card border-border overflow-hidden rounded-2xl border",
          opened && "max-lg:hidden",
        )}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => open(item.id)}
            aria-current={item.id === shown?.id ? "true" : undefined}
            className={cn(
              "border-border focus-visible:ring-ring block w-full border-t px-4 py-3 text-left outline-none first:border-t-0 focus-visible:ring-2 focus-visible:ring-inset",
              item.id === shown?.id && "lg:bg-muted",
            )}
          >
            <div className={cn(MUTED, "flex items-center gap-2")}>
              {item.status === "new" && (
                <span aria-label="جديد" className="bg-primary size-2 shrink-0 rounded-full" />
              )}
              <b className="text-foreground min-w-0 flex-1 truncate">
                {item.email ?? item.name ?? GUEST}
              </b>
              {item.payment && <PaymentTag>دفع</PaymentTag>}
              {item.stars !== undefined && <Stars value={item.stars} />}
              <bdi className="shrink-0">{agoAr(item.at, now)}</bdi>
            </div>
            <div className="adm-msg mt-[3px] line-clamp-2 text-sm">
              {item.body || <span className="text-muted-foreground">بدون كلام مكتوب</span>}
            </div>
          </button>
        ))}
      </div>
      {shown && (
        <div className={cn("lg:sticky lg:top-[22px]", !opened && "max-lg:hidden")}>
          <Detail
            key={shown.id}
            kind={kind}
            item={shown}
            now={now}
            onClosed={() => window.history.replaceState(null, "", address(null))}
          />
        </div>
      )}
    </div>
  );
}

/** "اعتبر الكل مقروءًا": what was waiting when the page opened stops counting as new; nothing is deleted. */
export function MarkAllSeen({
  kind,
  count,
  shownAt,
}: {
  kind: InboxKind;
  /** Everything unread, which for ratings is far more than the ones with a comment. */
  count: number;
  shownAt: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  if (count === 0) return null;
  return (
    <div className="ms-auto flex items-center gap-2">
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}
      <button
        type="button"
        disabled={pending}
        className={BTN2}
        onClick={() => {
          const total = count.toLocaleString("en-US");
          if (!window.confirm(`اعتبار ${total} مقروءة؟ تبقى في القائمة ولا يُحذف شيء.`)) return;
          setError(null);
          startTransition(async () => {
            const result = await markAllSeen(kind, shownAt);
            if (result.error) setError(answerAr(result.error));
          });
        }}
      >
        <span>{pending ? "لحظة…" : "اعتبر الكل مقروءًا"}</span>
      </button>
    </div>
  );
}
