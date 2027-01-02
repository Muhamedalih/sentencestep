"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Check } from "lucide-react";

import { BinanceMark } from "@/components/billing/binance-mark";
import { useBinanceVisit } from "@/components/billing/binance-visit";
import { VodafoneTile } from "@/components/billing/payment-logos";
import { ReportPaymentProblem } from "@/components/billing/report-payment-problem";
import type { BinanceClarityStrings } from "@/lib/billing/binance/clarity-strings";
import { egyptStrings } from "@/lib/billing/egypt-wallet/strings";
import {
  groupEgyptNumber,
  vodafoneDialHref,
  vodafoneTransferCode,
} from "@/lib/billing/pay-page/order-view";
import type { SimplePayStrings } from "@/lib/billing/pay-page/simple-strings";
import type {
  BinancePageStrings,
  EgyptPageStrings,
  PaySummaryStrings,
} from "@/lib/billing/pay-page/strings";
import { fill } from "@/lib/billing/pay-page/strings";
import type { PlanId } from "@/lib/billing/plans";
import { giftChipText } from "@/lib/billing/wallet-gift";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import { CardWayOutForm, useBinanceOrderMarks } from "./binance-clarity";
import type { NassWayOutNote } from "./binance-clarity";
import { ClaimForm, OperationForm, PhoneStep } from "./egypt-pay-card";
import { CopyButton, LateStatus, StepNumber } from "./pay-bits";
import styles from "./pay-page.module.css";
import simple from "./pay-simple.module.css";

/** What permission binanceClarity adds under the title of a Binance Pay order. */
export interface BinanceClarity {
  strings: BinanceClarityStrings;
  /** The card payment of the same plan; null when there is none to offer. */
  card: { plan: PlanId; line: string; next: string | null; nass: NassWayOutNote | null } | null;
  /** The order page's address for the phone (laptop only). */
  qr: { path: string; size: number } | null;
}

/** A template with one {key} replaced by a node (a number kept left-to-right, a link). */
function withNode(template: string, key: string, node: ReactNode): ReactNode {
  const [before, after = ""] = template.split(`{${key}}`);
  return (
    <>
      {before}
      {node}
      {after}
    </>
  );
}

/** A line with **bold** parts. */
function rich(text: string): ReactNode {
  return text.split("**").map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : part));
}

/** A sub-line with the gift chip after its first part (the days): "195 يوماً من Premium [+15 يوماً هدية] · …". */
function withGift(sub: string, gift: string | undefined): ReactNode {
  if (!gift) return sub;
  const [first, ...rest] = sub.split(" · ");
  return (
    <>
      {first}
      <span className={simple.gift}>{gift}</span>
      {rest.length > 0 && <span className={simple.subRest}>{rest.join(" · ")}</span>}
    </>
  );
}

function Head({
  tile,
  title,
  sub,
  subPhone,
  gift,
}: {
  tile: ReactNode;
  title: string;
  sub: string;
  subPhone?: string;
  gift?: string;
}) {
  return (
    <div className={simple.head}>
      {tile}
      <div>
        <h1 className={simple.title}>{title}</h1>
        <p className={simple.sub}>
          {subPhone ? (
            <>
              <span className={styles.laptopOnly}>{withGift(sub, gift)}</span>
              <span className={styles.phoneOnly}>{withGift(subPhone, gift)}</span>
            </>
          ) : (
            withGift(sub, gift)
          )}
        </p>
      </div>
    </div>
  );
}

function Wait({ title, tail }: { title: string; tail: string }) {
  return (
    <div className={simple.wait} role="status" aria-live="polite">
      <span className={simple.dot} aria-hidden="true" />
      <span>
        {title}
        <span className={cn(simple.waitTail, styles.laptopOnly)}> · {tail}</span>
      </span>
    </div>
  );
}

function Qr({
  qr,
  title,
  body,
}: {
  qr: { path: string; size: number };
  title: string;
  body: string;
}) {
  return (
    <div className={cn(simple.qr, styles.laptopOnly)}>
      <svg
        viewBox={`0 0 ${qr.size} ${qr.size}`}
        className={simple.qrCode}
        shapeRendering="crispEdges"
        role="img"
        aria-label={title}
      >
        <path d={qr.path} fill="#111" />
      </svg>
      <div>
        <b className={simple.qrTitle}>{title}</b>
        <span>{body}</span>
      </div>
    </div>
  );
}

/** The value box with its copy button (the same look as the full page's fields). */
function Value({
  value,
  shown,
  label,
  s,
  onCopied,
}: {
  value: string;
  shown?: string;
  label: string;
  s: PaySummaryStrings;
  onCopied?: () => void;
}) {
  return (
    <div className={cn(styles.fval, simple.field)}>
      <span className={styles.fvalValue}>
        <bdi dir="ltr">{shown ?? value}</bdi>
      </span>
      <CopyButton
        value={value}
        label={label}
        copyText={s.copy}
        copiedText={s.copied}
        onCopied={onCopied}
      />
    </div>
  );
}

/**
 * Vodafone Cash, steps only (permission payPagesSimple): ✓ the number they send from, then the
 * transfer — on an Android phone one dial button with the wallet as a small line under it, elsewhere
 * the wallet to copy with the dial code as a small line and, on a laptop, the QR code of this page —
 * then one waiting line. "Sent it and nothing changed?" under the card opens "I sent the money", the
 * operation number form and the problem report.
 */
export function SimpleEgyptCard({
  reference,
  walletNumber,
  amount,
  days,
  giftDays = 0,
  payerPhone,
  claimedPaid,
  expired,
  auto,
  lateHours,
  canDial,
  locale,
  dir,
  qr,
  s,
  e,
  x,
}: {
  reference: string;
  walletNumber: string;
  amount: number;
  /** The plan days; the wallet gift and any launch offer are in giftDays. */
  days: number;
  giftDays?: number;
  payerPhone: string | null;
  claimedPaid: boolean;
  expired: boolean;
  auto: boolean;
  lateHours: number;
  canDial: boolean;
  locale: SupportLocale | null;
  dir: "rtl" | "ltr";
  qr: { path: string; size: number } | null;
  s: PaySummaryStrings;
  e: EgyptPageStrings;
  x: SimplePayStrings;
}) {
  const t = egyptStrings(locale);
  const [editing, setEditing] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const saved = payerPhone !== null && !editing;
  const code = vodafoneTransferCode(walletNumber, amount);
  const wallet = walletNumber.replace(/\s/g, "");
  const amountNode = <bdi dir="ltr">{amount}</bdi>;

  return (
    <>
      <section className={cn(styles.card, simple.card)} dir={dir}>
        <Head
          tile={<VodafoneTile className={simple.tile} />}
          title={fill(x.title, { amount, unit: e.unit })}
          sub={fill(x.egyptSub, { days })}
          subPhone={fill(x.egyptSubPhone, { days })}
          gift={giftDays > 0 ? giftChipText(locale, giftDays) : undefined}
        />

        <ol className={cn(styles.steps, simple.steps)}>
          {saved ? (
            <li className={cn(styles.step, styles.stepDone)}>
              <StepNumber n={1} done />
              <div className={styles.saved}>
                <span>
                  <span className={styles.laptopOnly}>
                    {withNode(
                      e.phoneSaved,
                      "phone",
                      <bdi dir="ltr">{groupEgyptNumber(payerPhone)}</bdi>,
                    )}
                  </span>
                  <span className={styles.phoneOnly}>
                    {withNode(
                      x.fromPhone,
                      "phone",
                      <bdi dir="ltr">{groupEgyptNumber(payerPhone)}</bdi>,
                    )}
                  </span>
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

          <li className={cn(styles.step, !saved && styles.stepDim)}>
            <StepNumber n={2} done={false} />
            <div>
              {saved && canDial ? (
                <>
                  <div className={simple.label}>{x.dialLabel}</div>
                  <a
                    href={vodafoneDialHref(walletNumber, amount)}
                    className={cn(styles.dial, simple.dial)}
                  >
                    <b>{e.dial}</b>
                  </a>
                  <div className={simple.tiny}>{fill(x.egyptFactPhone, { amount })}</div>
                  <div className={simple.tiny}>
                    {withNode(
                      x.dialHint,
                      "wallet",
                      <>
                        <bdi dir="ltr" className={simple.mono}>
                          {groupEgyptNumber(walletNumber)}
                        </bdi>{" "}
                        <CopyButton
                          value={wallet}
                          label={e.walletLabel}
                          copyText={s.copy}
                          copiedText={s.copied}
                          className={simple.copyLink}
                        />
                      </>,
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className={simple.label}>{withNode(x.egyptSend, "amount", amountNode)}</div>
                  {saved ? (
                    <>
                      <Value
                        value={wallet}
                        shown={groupEgyptNumber(walletNumber)}
                        label={e.walletLabel}
                        s={s}
                      />
                      <ul className={simple.facts}>
                        {x.egyptFacts.map((line) => (
                          <li key={line}>
                            <span>{rich(fill(line, { amount }))}</span>
                          </li>
                        ))}
                        <li>
                          <span>
                            {withNode(
                              x.egyptAlt,
                              "code",
                              <bdi dir="ltr" className={simple.mono}>
                                {code}
                              </bdi>,
                            )}
                          </span>
                        </li>
                      </ul>
                      {qr && <Qr qr={qr} title={x.qrTitle} body={x.qrBody} />}
                    </>
                  ) : (
                    <div className={simple.tiny}>{e.sendLocked}</div>
                  )}
                </>
              )}
            </div>
          </li>
        </ol>

        {saved &&
          (expired ? (
            <div className={simple.late}>
              <LateStatus
                title={s.lateTitle}
                body={fill(auto ? e.lateBody : e.lateBodyManual, { hours: lateHours })}
                newOrder={s.newOrder}
              />
            </div>
          ) : (
            <Wait title={x.waitEgypt} tail={auto ? x.waitAuto : x.waitManual} />
          ))}

        {saved && helpOpen && (
          <div className={simple.helpPanel}>
            {claimedPaid ? (
              <p className={styles.claimed}>
                <Check aria-hidden="true" />
                <span>{t.claimedNote}</span>
              </p>
            ) : (
              <ClaimForm reference={reference} button={t.claimButton} hint={e.claimHint} />
            )}
            <OperationForm reference={reference} locale={locale} />
            <ReportPaymentProblem
              variant="bare"
              context="default"
              defaultCategory="paid_not_active"
              className={simple.footLink}
            >
              {x.reportLink}
            </ReportPaymentProblem>
          </div>
        )}
      </section>

      <div className={simple.foot} dir={dir}>
        <span>
          <span className={styles.laptopOnly}>{x.noPin}</span>
          <span className={styles.phoneOnly}>{x.noPinPhone}</span>
        </span>
        {saved ? (
          <button
            type="button"
            className={simple.footLink}
            aria-expanded={helpOpen}
            onClick={() => setHelpOpen((open) => !open)}
          >
            {x.notActive}
          </button>
        ) : (
          <ReportPaymentProblem
            variant="bare"
            context="default"
            defaultCategory="paid_not_active"
            className={simple.footLink}
          >
            {x.notActive}
          </ReportPaymentProblem>
        )}
      </div>
    </>
  );
}

/**
 * Binance Pay, steps only (permission payPagesSimple): the path in the app under the title, then
 * Binance ID (to copy), the amount (a line), the note (to copy, marked required), and one waiting
 * line. A copied step's number turns into a tick, and the copies are reported as on the full page.
 */
export function SimpleBinanceCard({
  reference,
  binanceId,
  displayName,
  amount,
  days,
  giftDays = 0,
  locale,
  orderCode,
  expired,
  auto,
  lateHours,
  dir,
  s,
  b,
  x,
  clarity = null,
}: {
  reference: string;
  binanceId: string;
  /** The name Binance shows for this ID (Admin > Binance Pay), so the learner knows it is us. */
  displayName: string;
  amount: number;
  days: number;
  giftDays?: number;
  locale: SupportLocale | null;
  orderCode: string;
  expired: boolean;
  auto: boolean;
  lateHours: number;
  dir: "rtl" | "ltr";
  s: PaySummaryStrings;
  b: BinancePageStrings;
  x: SimplePayStrings;
  clarity?: BinanceClarity | null;
}) {
  const { report } = useBinanceVisit(reference);
  const marks = useBinanceOrderMarks();
  const [copiedId, setCopiedId] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  // In Arabic the Latin runs are isolated (LRI … PDI) so "7 USDT" and the app path keep their
  // left-to-right order instead of being reordered around the Arabic words.
  const rtl = dir === "rtl";
  const path = rtl ? "⁦Pay → Send → Send to Binance User⁩" : "Pay → Send → Send to Binance User";
  const amountText = rtl ? `⁦${amount}` : String(amount);
  const unitText = rtl ? "USDT⁩" : "USDT";

  return (
    <>
      <section className={cn(styles.card, simple.card)} dir={dir}>
        <Head
          tile={
            <span className={cn(simple.tile, styles.tileBinance)}>
              <BinanceMark />
            </span>
          }
          title={fill(x.title, { amount: amountText, unit: unitText })}
          sub={fill(x.binanceSub, { days, path })}
          gift={giftDays > 0 ? giftChipText(locale, giftDays) : undefined}
        />
        {clarity && (clarity.card || clarity.qr) && (
          <div className={cn(simple.outs, clarity.card && clarity.qr && simple.outsTwo)}>
            {clarity.card && <CardWayOutForm {...clarity.card} strings={clarity.strings} />}
            {clarity.qr && (
              <Qr qr={clarity.qr} title={clarity.strings.qrTitle} body={clarity.strings.qrBody} />
            )}
          </div>
        )}
        <ol className={cn(styles.steps, simple.steps)}>
          <li className={cn(styles.step, copiedId && styles.stepDone)}>
            <StepNumber n={1} done={copiedId} />
            <div>
              <div className={simple.label}>Binance ID</div>
              <Value
                value={binanceId}
                label="Binance ID"
                s={s}
                onCopied={() => {
                  setCopiedId(true);
                  marks?.add("id");
                  report("copy_id");
                }}
              />
              {displayName.trim() !== "" && (
                <div className={simple.tiny}>
                  {withNode(x.binanceNameHint, "name", <bdi dir="ltr">{displayName}</bdi>)}
                </div>
              )}
              <div className={simple.tiny}>{rich(x.binanceIdHint)}</div>
            </div>
          </li>
          <li className={styles.step}>
            <StepNumber n={2} done={false} />
            <div>
              <div className={simple.label}>
                {withNode(x.binanceAmount, "amount", <bdi dir="ltr">{`${amount} USDT`}</bdi>)}
              </div>
              <div className={simple.tiny}>{fill(x.binanceAmountHint, { amount })}</div>
            </div>
          </li>
          <li className={cn(styles.step, styles.stepKey, copiedNote && styles.stepDone)}>
            <StepNumber n={3} done={copiedNote} />
            <div>
              <div className={simple.label}>{x.binanceNote}</div>
              <Value
                value={orderCode}
                label="Note"
                s={s}
                onCopied={() => {
                  setCopiedNote(true);
                  marks?.add("code");
                  report("copy_code");
                }}
              />
              <div className={simple.tiny}>
                <span className={styles.laptopOnly}>{x.binanceNoteHint}</span>
                <span className={styles.phoneOnly}>{x.binanceNoteHintPhone}</span>
              </div>
            </div>
          </li>
        </ol>
        {expired ? (
          <div className={simple.late}>
            <LateStatus
              title={s.lateTitle}
              body={fill(auto ? b.lateBody : b.lateBodyManual, { hours: lateHours })}
              newOrder={s.newOrder}
            />
          </div>
        ) : (
          <Wait title={x.waitBinance} tail={auto ? x.waitAuto : x.waitManual} />
        )}
      </section>
      <div className={simple.foot} dir={dir}>
        <span>{x.noSecrets}</span>
        <ReportPaymentProblem
          variant="bare"
          context="binance"
          defaultCategory="paid_not_active"
          className={simple.footLink}
        >
          {x.notActive}
        </ReportPaymentProblem>
      </div>
    </>
  );
}
