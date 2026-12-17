"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Phone } from "lucide-react";

import { VodafoneTile } from "@/components/billing/payment-logos";
import {
  claimPaid,
  savePayerPhone,
  submitOperationNumber,
} from "@/lib/billing/egypt-wallet/actions";
import type { EgyptActionState } from "@/lib/billing/egypt-wallet/actions";
import { egyptStrings } from "@/lib/billing/egypt-wallet/strings";
import {
  groupEgyptNumber,
  vodafoneDialHref,
  vodafoneTransferCode,
} from "@/lib/billing/pay-page/order-view";
import type { EgyptPageStrings, PaySummaryStrings } from "@/lib/billing/pay-page/strings";
import { fill } from "@/lib/billing/pay-page/strings";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import { CopyButton, LateStatus, LiveStatus, OpenUntil, QrBlock, StepNumber } from "./pay-bits";
import styles from "./pay-page.module.css";

/** After a form succeeds the server page is read again, so the next step (or the receipt) appears. */
function useRefreshOnSuccess(state: EgyptActionState | null, onDone?: () => void) {
  const router = useRouter();
  useEffect(() => {
    if (!state?.ok) return;
    onDone?.();
    router.refresh();
    // onDone is a fresh function each render; only a new result matters here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, router]);
}

export function PhoneStep({
  reference,
  initial,
  e,
  onDone,
}: {
  reference: string;
  initial: string;
  e: EgyptPageStrings;
  onDone: () => void;
}) {
  const [state, action, pending] = useActionState(savePayerPhone, null);
  useRefreshOnSuccess(state, onDone);
  return (
    <li className={styles.step}>
      <StepNumber n={1} done={false} />
      <form action={action}>
        <input type="hidden" name="reference" value={reference} />
        <label className={styles.flabel} htmlFor="pay-phone">
          {e.phoneLabel}
        </label>
        <div className={styles.inrow}>
          <input
            id="pay-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            defaultValue={initial}
            placeholder="01XXXXXXXXX"
            required
            aria-invalid={state?.error ? true : undefined}
            className={styles.input}
          />
          <button type="submit" className={styles.btn} disabled={pending}>
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {e.phoneContinue}
          </button>
        </div>
        {state?.error ? (
          <p role="alert" className={styles.error}>
            {state.error}
          </p>
        ) : (
          <div className={styles.fhint}>{e.phoneHint}</div>
        )}
      </form>
    </li>
  );
}

export function ClaimForm({
  reference,
  button,
  hint,
}: {
  reference: string;
  button: string;
  hint: string;
}) {
  const [state, action, pending] = useActionState(claimPaid, null);
  useRefreshOnSuccess(state);
  return (
    <form action={action} className={styles.claim}>
      <input type="hidden" name="reference" value={reference} />
      <button type="submit" className={styles.btn2} disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {button}
      </button>
      <span className={styles.claimHint} role={state?.error ? "alert" : undefined}>
        {state?.error ?? hint}
      </span>
    </form>
  );
}

export function OperationForm({
  reference,
  locale,
}: {
  reference: string;
  locale: SupportLocale | null;
}) {
  const t = egyptStrings(locale);
  const [state, action, pending] = useActionState(submitOperationNumber, null);
  useRefreshOnSuccess(state);
  return (
    <form action={action} className={styles.otherForm}>
      <input type="hidden" name="reference" value={reference} />
      <div className={styles.fhint}>{t.otherHelp}</div>
      <div className={styles.inrow}>
        <input
          name="operation"
          type="text"
          inputMode="numeric"
          dir="ltr"
          placeholder={t.otherPlaceholder}
          required
          aria-invalid={state?.error ? true : undefined}
          className={styles.input}
        />
        <button type="submit" className={styles.btn2} style={{ height: 52 }} disabled={pending}>
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {t.otherSubmit}
        </button>
      </div>
      {state?.error && (
        <p role="alert" className={styles.error}>
          {state.error}
        </p>
      )}
    </form>
  );
}

/**
 * The right column of the Vodafone Cash order page (permission payPagesV2), in two steps. First the
 * number the learner sends from (their transfer is recognised by it, so no photo or receipt). Then
 * the transfer: on an Android phone one button opens the dialler with Vodafone Cash's transfer code
 * already written (*9*7*wallet*amount#), with the wallet and amount below it for the Ana Vodafone
 * app; elsewhere the wallet, the amount and the code to dial, each to copy. Then what the page is
 * waiting for, "I sent the money" for when it takes a while, on a laptop the QR code of this page,
 * and a quiet way to give an operation number for a transfer from another number.
 */
export function EgyptPayCard({
  reference,
  walletNumber,
  amount,
  payerPhone,
  claimedPaid,
  expiresAt,
  expired,
  auto,
  lateHours,
  canDial,
  locale,
  dir,
  qr,
  s,
  e,
}: {
  reference: string;
  walletNumber: string;
  amount: number;
  payerPhone: string | null;
  claimedPaid: boolean;
  expiresAt: string | null;
  expired: boolean;
  auto: boolean;
  lateHours: number;
  /** True on Android, where a tel: link with * and # opens the dialler. */
  canDial: boolean;
  locale: SupportLocale | null;
  dir: "rtl" | "ltr";
  qr: { path: string; size: number } | null;
  s: PaySummaryStrings;
  e: EgyptPageStrings;
}) {
  // "I sent the money" and its note are the current page's own words (egypt-wallet/strings.ts).
  const t = egyptStrings(locale);
  const [editing, setEditing] = useState(false);
  const [otherOpen, setOtherOpen] = useState(false);
  const saved = payerPhone !== null && !editing;
  const code = vodafoneTransferCode(walletNumber, amount);
  const amountText = String(amount);

  const pair = (
    <div className={styles.pair}>
      <div className={styles.mini}>
        <span className={styles.miniLabel}>{e.walletLabel}</span>
        <div className={styles.fval}>
          <span className={styles.fvalValue}>
            <bdi dir="ltr">{groupEgyptNumber(walletNumber)}</bdi>
          </span>
          <CopyButton
            value={walletNumber.replace(/\s/g, "")}
            label={e.walletLabel}
            copyText={s.copy}
            copiedText={s.copied}
          />
        </div>
      </div>
      <div className={styles.mini}>
        <span className={styles.miniLabel}>{e.amountLabel}</span>
        <div className={styles.fval}>
          <span className={styles.fvalValue}>
            <bdi dir="ltr">{amountText}</bdi>
            <small>{e.unit}</small>
          </span>
          <CopyButton
            value={amountText}
            label={e.amountLabel}
            copyText={s.copy}
            copiedText={s.copied}
          />
        </div>
      </div>
    </div>
  );

  const [sendBefore, sendAfter = ""] = e.sendLabel.split("{amount}");
  const sendLabel = (
    <div className={styles.flabel}>
      <span>
        {sendBefore}
        <bdi dir="ltr">{amountText}</bdi>
        {sendAfter}
      </span>
    </div>
  );

  return (
    <section className={styles.card} dir={dir}>
      <div className={styles.payHead}>
        <VodafoneTile className={styles.tile} />
        <div>
          <h1>{e.title}</h1>
          <p>{auto ? e.intro : e.introManual}</p>
        </div>
      </div>

      <ol className={styles.steps}>
        {saved ? (
          <li className={cn(styles.step, styles.stepDone)}>
            <StepNumber n={1} done />
            <div className={styles.saved}>
              <span>
                {e.phoneSaved.split("{phone}")[0]}
                <bdi dir="ltr">{groupEgyptNumber(payerPhone)}</bdi>
                {e.phoneSaved.split("{phone}")[1] ?? ""}
              </span>
              <button type="button" className={styles.link} onClick={() => setEditing(true)}>
                {e.phoneChange}
              </button>
            </div>
          </li>
        ) : (
          <PhoneStep
            reference={reference}
            initial={payerPhone ?? ""}
            e={e}
            onDone={() => setEditing(false)}
          />
        )}

        {saved ? (
          <li className={styles.step}>
            <StepNumber n={2} done={false} />
            <div>
              {sendLabel}
              {canDial ? (
                <>
                  <a href={vodafoneDialHref(walletNumber, amount)} className={styles.dial}>
                    <Phone aria-hidden="true" />
                    <span className={styles.dialText}>
                      <b>{e.dial}</b>
                      <small>{e.dialSub}</small>
                    </span>
                  </a>
                  <div className={styles.fhint}>{e.dialHint}</div>
                  <div className={styles.or}>{e.orApp}</div>
                  {pair}
                </>
              ) : (
                <>
                  {pair}
                  <div className={styles.codebox}>
                    <div className={styles.codeLead}>{e.codeLead}</div>
                    <div className={styles.codeRow}>
                      <span className={styles.code}>{code}</span>
                      <CopyButton
                        value={code}
                        label={code}
                        copyText={s.copy}
                        copiedText={s.copied}
                      />
                    </div>
                  </div>
                </>
              )}
              <div className={styles.fhint}>{e.fee}</div>
            </div>
          </li>
        ) : (
          <li className={cn(styles.step, styles.stepDim)}>
            <StepNumber n={2} done={false} />
            <div>
              {sendLabel}
              <div className={styles.fhint}>{e.sendLocked}</div>
            </div>
          </li>
        )}
      </ol>

      {saved && (
        <>
          {expired ? (
            <LateStatus
              title={s.lateTitle}
              body={fill(auto ? e.lateBody : e.lateBodyManual, { hours: lateHours })}
              newOrder={s.newOrder}
            />
          ) : (
            <>
              <LiveStatus title={e.waitTitle} body={auto ? e.waitBody : e.waitBodyManual} />
              <OpenUntil
                expiresAt={expiresAt}
                locale={locale}
                openUntil={s.openUntil}
                tail={e.lateTail}
              />
            </>
          )}
          {claimedPaid ? (
            <p className={styles.claimed}>
              <Check aria-hidden="true" />
              <span>{t.claimedNote}</span>
            </p>
          ) : (
            <ClaimForm reference={reference} button={t.claimButton} hint={e.claimHint} />
          )}
          {qr && <QrBlock path={qr.path} size={qr.size} title={e.qrTitle} body={e.qrBody} />}
          <div className={styles.other}>
            {e.otherAsk}{" "}
            <button
              type="button"
              className={styles.link}
              aria-expanded={otherOpen}
              onClick={() => setOtherOpen((open) => !open)}
            >
              {e.otherLink}
            </button>
            {otherOpen && <OperationForm reference={reference} locale={locale} />}
          </div>
        </>
      )}
    </section>
  );
}
