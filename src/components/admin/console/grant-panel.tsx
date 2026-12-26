"use client";

import { useEffect, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { takeEmail } from "@/components/admin/console/prefill-email";
import {
  BTN,
  BTN2,
  chipClass,
  INPUT,
  MUTED,
  Panel,
  PanelHead,
} from "@/components/admin/console/ui";
import { answerAr, dateAr, daysAr } from "@/lib/admin/arabic";
import {
  MAX_GRANT_DAYS,
  MIN_GRANT_DAYS,
  parseGrantDays,
  type AccountPremium,
} from "@/lib/admin/premium-grant";
import { grantPremiumByEmail, readAccountPremium } from "@/lib/admin/premium-grant-actions";
import { cn } from "@/lib/utils";

const PRESETS = [
  { days: 30, label: "شهر" },
  { days: 90, label: "3 أشهر" },
  { days: 180, label: "6 أشهر" },
  { days: 365, label: "سنة" },
] as const;

const EMAIL = /^\S+@\S+\.\S+$/;
const LOOKUP_DELAY_MS = 450;
const DAY_MS = 24 * 60 * 60 * 1000;

function endAfter(account: AccountPremium, days: number): string {
  const from =
    account.state === "premium" && account.until ? Date.parse(account.until) : Date.now();
  return dateAr(new Date(from + days * DAY_MS).toISOString());
}

/** The line that says what the account has now and what it will have, before anything is given. */
function AccountLine({ account, days }: { account: AccountPremium | null; days: number | null }) {
  if (!account) return <span className={cn(MUTED, "rt")}>جارٍ قراءة الحساب…</span>;
  if (account.state === "not_found")
    return <b className="text-danger rt">لا يوجد حساب بهذا الإيميل. يجب أن يسجّل أولًا.</b>;
  if (account.state === "error")
    return <span className="text-danger rt">تعذّرت قراءة الحساب. حاول مرة أخرى.</span>;
  if (account.state === "premium" && account.until === null)
    return <b className="rt">لديه بريميوم بلا نهاية، فلا شيء يُضاف.</b>;
  return (
    <>
      <b className="rt">
        {account.state === "free"
          ? "مجاني الآن"
          : `بريميوم الآن حتى ${dateAr(account.until as string)}`}
      </b>
      {days !== null && (
        <span className={cn(MUTED, "rt")}>بعد الإعطاء: بريميوم حتى {endAfter(account, days)}</span>
      )}
    </>
  );
}

/** The account's random number, which finds its recordings in Clarity (Filters, Custom user ID). */
function CopyRecordingId({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={BTN2}
      onClick={() => {
        navigator.clipboard.writeText(id).then(
          () => setCopied(true),
          () => setCopied(false),
        );
      }}
    >
      <span>{copied ? "تم النسخ" : "انسخ رقم التسجيل"}</span>
    </button>
  );
}

/** Gives free Premium days to an account by its email (grantPremiumByEmail: admin-only, audit-logged). */
export function GrantPanel({ link, footer }: { link?: ReactNode; footer?: ReactNode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [daysText, setDaysText] = useState("30");
  const [found, setFound] = useState<{ email: string; account: AccountPremium } | null>(null);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  useEffect(() => {
    const handed = takeEmail();
    if (handed) setEmail(handed);
  }, []);

  const typed = email.trim().toLowerCase();
  const isEmail = EMAIL.test(typed);
  const parsed = parseGrantDays(daysText.trim() === "" ? Number.NaN : Number(daysText));
  const days = parsed.ok ? parsed.days : null;

  // The account is read once the typing rests; an answer for an email that has changed since is dropped.
  useEffect(() => {
    if (!isEmail) return;
    let stale = false;
    const timer = window.setTimeout(async () => {
      const account = await readAccountPremium(typed).catch(() => ({ state: "error" }) as const);
      if (!stale) setFound({ email: typed, account });
    }, LOOKUP_DELAY_MS);
    return () => {
      stale = true;
      window.clearTimeout(timer);
    };
  }, [typed, isEmail]);

  const account = found?.email === typed ? found.account : null;
  const nothingToGive =
    account?.state === "not_found" || (account?.state === "premium" && account.until === null);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (days === null) return;
    setMessage(null);
    startTransition(async () => {
      const result = await grantPremiumByEmail(typed, days);
      if (result.error) {
        setMessage({ text: answerAr(result.error), isError: true });
        return;
      }
      setMessage({ text: answerAr(result.success ?? "Saved."), isError: false });
      setEmail("");
      setFound(null);
      router.refresh();
    });
  }

  return (
    <Panel>
      <PanelHead title="إعطاء بريميوم" link={link} />
      <form onSubmit={submit} className="grid gap-3.5 *:min-w-0">
        <input
          type="email"
          inputMode="email"
          autoComplete="off"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage(null);
          }}
          aria-label="إيميل المستخدم"
          placeholder="name@example.com"
          className={INPUT}
        />
        <div className="grid grid-cols-4 gap-2 lg:flex lg:flex-wrap">
          {PRESETS.map((preset) => (
            <button
              key={preset.days}
              type="button"
              aria-pressed={days === preset.days}
              onClick={() => setDaysText(String(preset.days))}
              className={cn(chipClass(days === preset.days), "max-lg:px-1")}
            >
              <span>{preset.label}</span>
            </button>
          ))}
          <label className={cn(MUTED, "hidden items-center gap-2.5 lg:flex")}>
            أو
            <input
              type="number"
              min={MIN_GRANT_DAYS}
              max={MAX_GRANT_DAYS}
              step={1}
              value={daysText}
              onChange={(event) => setDaysText(event.target.value)}
              aria-label="عدد الأيام"
              className={cn(INPUT, "text-foreground h-[38px] w-[92px]")}
            />
            يوم
          </label>
        </div>
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div
            aria-live="polite"
            className="bg-muted flex min-h-11 flex-1 flex-wrap items-center gap-x-2.5 rounded-[11px] px-3.5 py-[9px] text-sm"
          >
            {message ? (
              <b className={cn("rt", message.isError ? "text-danger" : "text-success")}>
                {message.text}
              </b>
            ) : isEmail ? (
              <>
                <AccountLine account={account} days={days} />
                {account && "id" in account && <CopyRecordingId key={account.id} id={account.id} />}
              </>
            ) : (
              <span className={cn(MUTED, "rt")}>اكتب الإيميل ليظهر وضع الحساب قبل أن تعطيه</span>
            )}
          </div>
          <button
            type="submit"
            disabled={pending || !isEmail || days === null || nothingToGive}
            className={BTN}
            title={days ? daysAr(days) : undefined}
          >
            {pending ? "جارٍ الإعطاء…" : "إعطاء"}
          </button>
        </div>
      </form>
      {footer}
    </Panel>
  );
}
