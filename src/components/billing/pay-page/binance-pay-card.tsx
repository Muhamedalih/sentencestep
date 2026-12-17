"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";

import { BinanceMark } from "@/components/billing/binance-mark";
import { useBinanceVisit } from "@/components/billing/binance-visit";
import type { BinancePageStrings, PaySummaryStrings } from "@/lib/billing/pay-page/strings";
import { fill } from "@/lib/billing/pay-page/strings";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import { CopyButton, LateStatus, LiveStatus, OpenUntil, QrBlock, StepNumber } from "./pay-bits";
import styles from "./pay-page.module.css";

/** One field of Binance's Send screen: its name (and Binance's own English name), the value, a hint. */
function Field({
  n,
  done,
  label,
  en,
  tag,
  value,
  unit,
  copy,
  hint,
  isKey,
}: {
  n: number;
  done: boolean;
  label: string;
  en: string;
  tag?: string;
  value: string;
  unit?: string;
  copy?: ReactNode;
  hint: ReactNode;
  isKey?: boolean;
}) {
  return (
    <li className={cn(styles.step, done && styles.stepDone, isKey && styles.stepKey)}>
      <StepNumber n={n} done={done} />
      <div>
        <div className={styles.flabel}>
          {label}
          <span className={styles.en}>{en}</span>
          {tag && <span className={styles.tag}>{tag}</span>}
        </div>
        <div className={styles.fval}>
          <span className={styles.fvalValue}>
            <bdi dir="ltr">{value}</bdi>
            {unit && <small>{unit}</small>}
          </span>
          {copy}
        </div>
        <div className={styles.fhint}>{hint}</div>
      </div>
    </li>
  );
}

/**
 * The right column of the Binance Pay order page (permission payPagesV2): the three fields of
 * Binance's Pay > Send screen in their order (Binance ID, Amount, Note), each with its value; the
 * ID and the note can be copied, and a copied step's number turns into a tick. Then the one
 * warning, what the page is waiting for (or, after the order's hour, what still counts), and on a
 * laptop the QR code of this page. The server re-renders the page every few seconds (see
 * PaymentStatusRefresh), so the paid screen replaces this by itself.
 */
export function BinancePayCard({
  reference,
  binanceId,
  displayName,
  amount,
  orderCode,
  expiresAt,
  expired,
  auto,
  lateHours,
  locale,
  dir,
  qr,
  s,
  b,
}: {
  reference: string;
  binanceId: string;
  displayName: string;
  amount: number;
  orderCode: string;
  expiresAt: string | null;
  expired: boolean;
  /** False while the admins have turned automatic activation off. */
  auto: boolean;
  lateHours: number;
  locale: SupportLocale | null;
  dir: "rtl" | "ltr";
  qr: { path: string; size: number } | null;
  s: PaySummaryStrings;
  b: BinancePageStrings;
}) {
  const { report } = useBinanceVisit(reference);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const Sep = dir === "rtl" ? ChevronLeft : ChevronRight;
  const [hintBefore, hintAfter = ""] = b.idHint.split("{name}");

  return (
    <section className={styles.card} dir={dir}>
      <div className={styles.payHead}>
        <span className={cn(styles.tile, styles.tileBinance)}>
          <BinanceMark />
        </span>
        <div>
          <h1>{b.title}</h1>
          <p>{auto ? b.intro : b.introManual}</p>
        </div>
      </div>
      <div className={styles.path}>
        <span>{b.inApp}</span>
        <span className={styles.chip}>Pay</span>
        <span className={styles.pathGroup}>
          <Sep className={styles.pathSep} aria-hidden="true" />
          <span className={styles.chip}>Send</span>
        </span>
        <span className={styles.pathGroup}>
          <Sep className={styles.pathSep} aria-hidden="true" />
          <span className={styles.chip}>Send to Binance User</span>
        </span>
      </div>

      <ol className={styles.steps}>
        <Field
          n={1}
          done={copiedId}
          label={b.idLabel}
          en="Binance ID"
          value={binanceId}
          copy={
            <CopyButton
              value={binanceId}
              label="Binance ID"
              copyText={s.copy}
              copiedText={s.copied}
              onCopied={() => {
                setCopiedId(true);
                report("copy_id");
              }}
            />
          }
          hint={
            displayName ? (
              <>
                {hintBefore}
                <b dir="ltr">{displayName}</b>
                {hintAfter}
              </>
            ) : null
          }
        />
        <Field
          n={2}
          done={false}
          label={b.amountLabel}
          en="Amount"
          value={String(amount)}
          unit="USDT"
          hint={fill(b.amountHint, { amount })}
        />
        <Field
          n={3}
          done={copiedNote}
          isKey
          label={b.noteLabel}
          en="Note"
          tag={b.noteTag}
          value={orderCode}
          copy={
            <CopyButton
              value={orderCode}
              label="Note"
              copyText={s.copy}
              copiedText={s.copied}
              onCopied={() => {
                setCopiedNote(true);
                report("copy_code");
              }}
            />
          }
          hint={auto ? b.noteHint : b.noteHintManual}
        />
      </ol>

      <p className={styles.warn}>
        <Info aria-hidden="true" />
        <span>{b.warning}</span>
      </p>

      {expired ? (
        <LateStatus
          title={s.lateTitle}
          body={fill(auto ? b.lateBody : b.lateBodyManual, { hours: lateHours })}
          newOrder={s.newOrder}
        />
      ) : (
        <>
          <LiveStatus title={b.waitTitle} body={auto ? b.waitBody : b.waitBodyManual} />
          <OpenUntil
            expiresAt={expiresAt}
            locale={locale}
            openUntil={s.openUntil}
            tail={fill(b.lateTail, { hours: lateHours })}
          />
        </>
      )}

      {qr && <QrBlock path={qr.path} size={qr.size} title={b.qrTitle} body={b.qrBody} />}
    </section>
  );
}
