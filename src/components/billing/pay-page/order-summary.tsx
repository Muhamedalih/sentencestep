import { Check, ChevronDown, LifeBuoy, Lock, Mail, Zap } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { LogoMark } from "@/components/layout/logo";
import type { PaySummaryStrings } from "@/lib/billing/pay-page/strings";
import { fill } from "@/lib/billing/pay-page/strings";
import { cn } from "@/lib/utils";

import styles from "./pay-page.module.css";
import simple from "./pay-simple.module.css";

export type TrustIcon = "zap" | "mail" | "lock" | "life";

export interface OrderSummaryProps {
  s: PaySummaryStrings;
  dir: "rtl" | "ltr";
  days: number;
  /** The day Premium will end, already written out ("30 June 2027"). */
  endDate: string;
  /** "m•••@gmail.com", or null when the account has no address. */
  email: string | null;
  /** SS-H4D9T or #4F2A9C. */
  orderNumber: string;
  amount: string;
  unit: string;
  /** "about 7 US dollars". */
  equivalent: string;
  /** The laptop's "one payment · …" line (the phone's is shorter, in the strings). */
  once: string;
  trust: ReadonlyArray<{ icon: TrustIcon; text: string }>;
  proof: { average: string; count: string } | null;
  paid: boolean;
}

const TRUST_ICONS = { zap: Zap, mail: Mail, lock: Lock, life: LifeBuoy } as const;

function PayingTo({ s }: { s: PaySummaryStrings }) {
  const [before, after = ""] = s.payingTo.split("{brand}");
  return (
    <div className={styles.eyebrow}>
      {before}
      <b>SentenceStep</b>
      {after}
    </div>
  );
}

function PaidTag({ s }: { s: PaySummaryStrings }) {
  return (
    <span className={styles.paid}>
      <Check aria-hidden="true" />
      {s.paid}
    </span>
  );
}

function Lines({
  s,
  endDate,
  email,
  orderNumber,
}: Pick<OrderSummaryProps, "s" | "endDate" | "email" | "orderNumber">) {
  return (
    <dl className={styles.lines}>
      <div>
        <dt>{s.endsOn}</dt>
        <dd>{endDate}</dd>
      </div>
      {email && (
        <div>
          <dt>{s.account}</dt>
          <dd>
            <bdi dir="ltr">{email}</bdi>
          </dd>
        </div>
      )}
      <div>
        <dt>{s.orderNumber}</dt>
        <dd>
          <bdi dir="ltr">{orderNumber}</bdi>
        </dd>
      </div>
    </dl>
  );
}

export function TrustList({ trust }: { trust: OrderSummaryProps["trust"] }) {
  return (
    <ul className={styles.trust}>
      {trust.map(({ icon, text }) => {
        const Icon = TRUST_ICONS[icon];
        return (
          <li key={text}>
            <Icon className={styles.icon} aria-hidden="true" />
            <span>{text}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Proof({ s, proof }: { s: PaySummaryStrings; proof: OrderSummaryProps["proof"] }) {
  if (!proof) return null;
  const [head = "", tail = ""] = s.proof.split("{average}");
  const before = fill(head, { count: proof.count });
  const after = fill(tail, { count: proof.count });
  return (
    <div className={styles.proof}>
      <span className={styles.stars} aria-hidden="true">
        ★★★★★
      </span>
      <span>
        {before}
        <b>{proof.average}</b>
        {after}
      </span>
    </div>
  );
}

/** The laptop's left column: like a receipt — who is paid, for what, until when, on which account, the total, and why it is safe. */
export function OrderSummary(props: OrderSummaryProps) {
  const { s, dir, days, amount, unit, equivalent, once, trust, proof, paid } = props;
  return (
    <aside className={cn(styles.card, styles.laptopOnly)} dir={dir}>
      <div className={styles.sumTop}>
        <LogoMark className={styles.sumMark} />
        <div className={styles.grow}>
          <PayingTo s={s} />
          <div className={styles.prod}>{fill(s.productFull, { days })}</div>
        </div>
      </div>
      <Lines {...props} />
      <div className={styles.rule} />
      <div className={styles.total}>
        <span className={styles.totalLabel}>
          {s.total} {paid && <PaidTag s={s} />}
        </span>
        <span className={styles.totalValue}>
          <bdi dir="ltr">{amount}</bdi>
          <small>{unit}</small>
        </span>
      </div>
      <div className={styles.equiv}>{equivalent}</div>
      <p className={styles.once}>{once}</p>
      <TrustList trust={trust} />
      <Proof s={s} proof={proof} />
    </aside>
  );
}

/** The phone's top card: the same order in one row, its details one tap away. */
export function OrderSummaryCompact(props: OrderSummaryProps) {
  const { s, dir, days, amount, unit, paid } = props;
  return (
    <section className={cn(styles.card, styles.phoneOnly)} dir={dir}>
      <div className={styles.sumcRow}>
        <LogoMark className={styles.sumcMark} />
        <div className={styles.grow}>
          <PayingTo s={s} />
          <div className={styles.sumcProd}>{fill(s.productCompact, { days })}</div>
        </div>
        {paid ? (
          <PaidTag s={s} />
        ) : (
          <span className={styles.sumcPrice}>
            <bdi dir="ltr">{amount}</bdi>
            <small>{unit}</small>
          </span>
        )}
      </div>
      <details className={styles.sumcDetails}>
        <summary className={styles.sumcSummary}>
          <span>{s.oncePhone}</span>
          <span className={styles.sumcMore}>
            {s.details}
            <ChevronDown aria-hidden="true" />
          </span>
        </summary>
        <Lines {...props} />
      </details>
    </section>
  );
}

/** The phone's last card: the same trust lines and rating as the laptop's summary. */
export function TrustCard({
  s,
  dir,
  trust,
  proof,
}: Pick<OrderSummaryProps, "s" | "dir" | "trust" | "proof">) {
  return (
    <section className={cn(styles.card, styles.trustCard, styles.phoneOnly)} dir={dir}>
      <TrustList trust={trust} />
      <Proof s={s} proof={proof} />
    </section>
  );
}

/** The page: header (back, logo, help), the two columns (one on a phone), and the help line under them. */
export function PayPageFrame({
  header,
  summary,
  compact,
  card,
  trustCard,
  helpLine,
  single = false,
}: {
  header: { back: ReactNode; help: ReactNode };
  summary: ReactNode;
  compact: ReactNode;
  card: ReactNode;
  trustCard: ReactNode;
  helpLine: ReactNode;
  /** The simpler page (payPagesSimple): one 520 px column, the header as narrow. */
  single?: boolean;
}) {
  return (
    <div className={styles.page}>
      <header className={cn(styles.head, single && simple.headNarrow)}>
        {header.back}
        <Link href="/learn" className={styles.logo} aria-label="SentenceStep">
          <LogoMark className={styles.logoMark} />
          SentenceStep
        </Link>
        {header.help}
      </header>
      <main className={single ? simple.main : styles.grid}>
        {summary}
        {compact}
        {card}
        {trustCard}
      </main>
      {helpLine}
    </div>
  );
}
