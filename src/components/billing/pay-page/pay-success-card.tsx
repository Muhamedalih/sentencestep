"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Check, Mail } from "lucide-react";

import type { PaySummaryStrings } from "@/lib/billing/pay-page/strings";
import { fill } from "@/lib/billing/pay-page/strings";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import { useLocalTime } from "./pay-bits";
import styles from "./pay-page.module.css";

function TimelineRow({
  text,
  at,
  locale,
}: {
  text: ReactNode;
  at: string | null;
  locale: SupportLocale | null;
}) {
  const time = useLocalTime(at, locale);
  return (
    <li>
      <span className={styles.tlDot}>
        <Check aria-hidden="true" />
      </span>
      <span>{text}</span>
      <time dateTime={at ?? undefined}>{time ?? ""}</time>
    </li>
  );
}

/** Puts a value, isolated left-to-right, where a {placeholder} is in a sentence. */
function withValue(template: string, key: string, value: string): ReactNode {
  const [before, after = ""] = template.split(`{${key}}`);
  return (
    <>
      {before}
      <bdi dir="ltr">{value}</bdi>
      {after}
    </>
  );
}

/**
 * The paid screen of the new order pages (permission payPagesV2), in place of the pay card: a tick
 * that grows once, "Paid, and Premium is on", until when, where the receipt went, the three moments
 * of the order with their times (in the learner's own clock) and the way back to learning.
 */
export function PaySuccessCard({
  s,
  dir,
  locale,
  endDate,
  email,
  orderNumber,
  arrivedTemplate,
  arrivedValue,
  createdAt,
  paidAt,
  fulfilledAt,
  continueHref,
  continueLabel,
  plan,
}: {
  s: PaySummaryStrings;
  dir: "rtl" | "ltr";
  locale: SupportLocale | null;
  endDate: string | null;
  email: string | null;
  orderNumber: string;
  /** "Your transfer of {amount} arrived". */
  arrivedTemplate: string;
  arrivedValue: string;
  createdAt: string;
  paidAt: string | null;
  fulfilledAt: string | null;
  continueHref: string;
  continueLabel: string;
  /** "Your first 30 days", after a first payment only. */
  plan: ReactNode;
}) {
  return (
    <section className={cn(styles.card, styles.doneCard)} dir={dir}>
      <div className={styles.bigcheck}>
        <Check aria-hidden="true" />
      </div>
      <h1 className={styles.doneTitle} role="status" aria-live="polite">
        {s.successTitle}
      </h1>
      {endDate && <p className={styles.until}>{fill(s.successUntil, { date: endDate })}</p>}
      {email && (
        <p className={styles.mailto}>
          <Mail aria-hidden="true" />
          <span>{withValue(s.successMailed, "email", email)}</span>
        </p>
      )}
      <ol className={styles.timeline}>
        <TimelineRow
          text={withValue(s.timelineCreated, "order", orderNumber)}
          at={createdAt}
          locale={locale}
        />
        <TimelineRow
          text={withValue(arrivedTemplate, "amount", arrivedValue)}
          at={paidAt ?? fulfilledAt}
          locale={locale}
        />
        <TimelineRow text={s.timelineActivated} at={fulfilledAt} locale={locale} />
      </ol>
      <Link href={continueHref} className={cn(styles.btn, styles.wide)}>
        {continueLabel}
      </Link>
      {plan && <div className={styles.plan}>{plan}</div>}
    </section>
  );
}
