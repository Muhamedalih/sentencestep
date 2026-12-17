"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Clock, Copy, LifeBuoy } from "lucide-react";

import { canGoBackInSite } from "@/components/layout/back-button";
import { ReportPaymentProblem } from "@/components/billing/report-payment-problem";
import type { PaymentReportContext } from "@/lib/billing/payment-report";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import styles from "./pay-page.module.css";

/** Copies text and falls back to a hidden textarea where the async clipboard is not allowed (older in-app browsers). */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(field);
      return copied;
    } catch {
      return false;
    }
  }
}

/** "نسخ" → "تم النسخ" in green for two seconds; `onCopied` runs once per copy. */
export function CopyButton({
  value,
  label,
  copyText: copyWord,
  copiedText,
  onCopied,
  className,
}: {
  value: string;
  /** What is copied, for screen readers ("Copy: Binance ID"). */
  label: string;
  copyText: string;
  copiedText: string;
  onCopied?: () => void;
  /** Extra classes (the simpler page's small inline copy). */
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    if (!(await copyText(value))) return;
    onCopied?.();
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2_000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${copyWord}: ${label}`}
      className={cn(styles.copy, copied && styles.copyOk, className)}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? copiedText : copyWord}</span>
    </button>
  );
}

const TIME_TAG: Record<SupportLocale, string> = { ar: "ar-u-nu-latn", es: "es", tr: "tr" };

/**
 * A time of day in the learner's own clock ("10:42 م"). Only the browser knows its time zone, so it
 * is written after the page has loaded (null until then).
 */
export function useLocalTime(iso: string | null, locale: SupportLocale | null): string | null {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    if (!iso) return;
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return;
    setText(
      new Intl.DateTimeFormat(locale ? TIME_TAG[locale] : "en", {
        hour: "numeric",
        minute: "2-digit",
      }).format(date),
    );
  }, [iso, locale]);
  return text;
}

/** The green pulsing dot with what the page is waiting for. */
export function LiveStatus({ title, body }: { title: string; body: string }) {
  return (
    <div className={styles.status} role="status" aria-live="polite">
      <span className={styles.live} aria-hidden="true" />
      <div>
        <b className={styles.statusTitle}>{title}</b>
        <span className={styles.statusBody}>{body}</span>
      </div>
    </div>
  );
}

/** The hour is over: what still counts, and a way to start again. */
export function LateStatus({
  title,
  body,
  newOrder,
}: {
  title: string;
  body: string;
  newOrder: string;
}) {
  return (
    <div className={styles.status} role="status">
      <span className={styles.statusIcon}>
        <Clock className={styles.icon} aria-hidden="true" />
      </span>
      <div>
        <b className={styles.statusTitle}>{title}</b>
        <span className={styles.statusBody}>{body}</span>
        <div style={{ marginTop: 10 }}>
          <Link href="/upgrade" className={styles.btn2}>
            {newOrder}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** "The order is open until 10:42 pm · if you are late, …" (written once the browser's clock is known). */
export function OpenUntil({
  expiresAt,
  locale,
  openUntil,
  tail,
}: {
  expiresAt: string | null;
  locale: SupportLocale | null;
  /** With {time}. */
  openUntil: string;
  tail: string;
}) {
  const time = useLocalTime(expiresAt, locale);
  if (!time) return null;
  return (
    <div className={styles.valid}>
      <Clock aria-hidden="true" />
      <span>
        {openUntil.split("{time}")[0]}
        <bdi dir="ltr">{time}</bdi>
        {openUntil.split("{time}")[1] ?? ""} · {tail}
      </span>
    </div>
  );
}

/** The QR code of this page, for opening it on the phone (laptop only). */
export function QrBlock({
  path,
  size,
  title,
  body,
}: {
  path: string;
  size: number;
  title: string;
  body: string;
}) {
  return (
    <div className={cn(styles.qr, styles.laptopOnly)}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className={styles.qrCode}
        shapeRendering="crispEdges"
        role="img"
        aria-label={title}
      >
        <path d={path} fill="#111" />
      </svg>
      <div>
        <b className={styles.qrTitle}>{title}</b>
        <span className={styles.qrBody}>{body}</span>
      </div>
    </div>
  );
}

/** The header's "Back": a real link to /upgrade that goes back in the site when it can. */
export function PayBackLink({ label }: { label: string }) {
  const router = useRouter();
  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    if (!canGoBackInSite()) return;
    event.preventDefault();
    router.back();
  }
  return (
    <Link
      href="/upgrade"
      onClick={goBack}
      prefetch={false}
      className={styles.headLink}
      aria-label={label}
    >
      <ArrowLeft className={styles.icon} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}

/** The header's "Help" (an icon alone on a phone): opens the payment problem report. */
export function PayHelpButton({
  label,
  context,
}: {
  label: string;
  context: PaymentReportContext;
}) {
  return (
    <ReportPaymentProblem
      variant="bare"
      context={context}
      defaultCategory="paid_not_active"
      className={cn(styles.headLink, styles.headHelp)}
      ariaLabel={label}
    >
      <LifeBuoy className={styles.icon} aria-hidden="true" />
      <span>{label}</span>
    </ReportPaymentProblem>
  );
}

/** "Problem with your payment? Tell us and we'll fix it · …" under the cards. */
export function PayHelpLine({
  line,
  link,
  context,
  dir,
}: {
  /** With {link}. */
  line: string;
  link: string;
  context: PaymentReportContext;
  dir: "rtl" | "ltr";
}) {
  const [before, after = ""] = line.split("{link}");
  return (
    <p className={styles.help} dir={dir}>
      {before}
      <ReportPaymentProblem
        variant="bare"
        context={context}
        defaultCategory="paid_not_active"
        className={styles.helpLink}
      >
        {link}
      </ReportPaymentProblem>
      {after}
    </p>
  );
}

export function StepNumber({ n, done }: { n: number; done: boolean }): ReactNode {
  return <span className={styles.num}>{done ? <Check aria-hidden="true" /> : n}</span>;
}
