"use client";

import { createContext, useActionState, useContext, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";

import { NassNoteLine } from "@/components/billing/nass-card-note";
import { canGoBackInSite } from "@/components/layout/back-button";
import type { BinanceClarityStrings } from "@/lib/billing/binance/clarity-strings";
import { STOP_REASONS } from "@/lib/billing/binance/stop-reasons";
import type { StopReason } from "@/lib/billing/binance/stop-reasons";
import { startCheckout } from "@/lib/billing/checkout-actions";
import type { CheckoutActionState } from "@/lib/billing/checkout-actions";
import { nassCardStrings } from "@/lib/billing/nass-card-strings";
import { BINANCE_ORDER_CARD_SOURCE } from "@/lib/billing/pay-methods";
import type { PlanId } from "@/lib/billing/plans";
import type { SupportLocale } from "@/lib/i18n/locales";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";
import { cn } from "@/lib/utils";

import styles from "./pay-page.module.css";
import simple from "./pay-simple.module.css";

/** How long the pressed answer shows its tick before the page goes back. */
const ANSWER_SHOWN_MS = 250;

type Mark = "id" | "code" | "asked";

interface OrderMarks {
  has(mark: Mark): boolean;
  add(mark: Mark): void;
}

const MarksContext = createContext<OrderMarks | null>(null);

/**
 * What this browser already did on this order: copied the ID, copied the note, was asked. Kept in the
 * browser (not only in memory), because a phone often reloads the page after the trip to Binance's app.
 */
export function BinanceOrderMarks({
  reference,
  children,
}: {
  reference: string;
  children: ReactNode;
}) {
  const inMemory = useRef(new Set<Mark>());
  const key = (mark: Mark) => `ss_binance_${mark}:${reference}`;
  const marks: OrderMarks = {
    has(mark) {
      if (inMemory.current.has(mark)) return true;
      try {
        return window.localStorage.getItem(key(mark)) !== null;
      } catch {
        return false;
      }
    },
    add(mark) {
      inMemory.current.add(mark);
      try {
        window.localStorage.setItem(key(mark), "1");
      } catch {
        // Storage is off (a private window): remembered until the page closes.
      }
    },
  };
  return <MarksContext.Provider value={marks}>{children}</MarksContext.Provider>;
}

/** The order's marks, or null where the page has no question (permission closed, or Vodafone Cash). */
export function useBinanceOrderMarks(): OrderMarks | null {
  return useContext(MarksContext);
}

/** Sent so that it still arrives while the page is being left; the answer is never worth an error on screen. */
function sendAnswer(reference: string, reason: StopReason): void {
  const url = "/api/payments/binance/stop-reason";
  const body = JSON.stringify({ reference, reason });
  try {
    if (navigator.sendBeacon?.(url, new Blob([body], { type: "application/json" }))) return;
    void fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Nothing to do: the learner goes on.
  }
}

/**
 * The header's "Back" on an unpaid Binance Pay order: the first press asks "What stopped you?", once per
 * order, and one tap (or Skip) goes on back. Whoever copied both the ID and the note is on the way to
 * paying and is never asked; Escape or a press outside the question stays on the order.
 */
export function AskingBackLink({
  label,
  reference,
  dir,
  strings,
}: {
  label: string;
  reference: string;
  dir: "rtl" | "ltr";
  strings: BinanceClarityStrings;
}) {
  const router = useRouter();
  const marks = useBinanceOrderMarks();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<StopReason | null>(null);

  useEffect(() => (open ? lockBodyScroll() : undefined), [open]);

  function leave() {
    dialog.current?.close();
    if (canGoBackInSite()) router.back();
    else router.push("/upgrade");
  }

  function press(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    const box = dialog.current;
    const onTheWay = marks?.has("id") && marks.has("code");
    if (!box || typeof box.showModal !== "function" || onTheWay || marks?.has("asked")) {
      leave();
      return;
    }
    marks?.add("asked");
    box.showModal();
    setOpen(true);
  }

  function answer(reason: StopReason) {
    if (picked) return;
    setPicked(reason);
    sendAnswer(reference, reason);
    window.setTimeout(leave, ANSWER_SHOWN_MS);
  }

  return (
    <>
      <Link
        href="/upgrade"
        onClick={press}
        prefetch={false}
        className={styles.headLink}
        aria-label={label}
      >
        <ArrowLeft className={styles.icon} aria-hidden="true" />
        <span>{label}</span>
      </Link>
      <dialog
        ref={dialog}
        className={simple.askVeil}
        aria-labelledby="ask-stop-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={simple.askSheet} dir={dir}>
          <h2 id="ask-stop-title">{strings.askTitle}</h2>
          <p>{strings.askBody}</p>
          {STOP_REASONS.map((reason) => (
            <button
              key={reason}
              type="button"
              onClick={() => answer(reason)}
              className={cn(simple.askOption, picked === reason && simple.askOptionOn)}
            >
              <span>{strings.answers[reason]}</span>
              <Check aria-hidden="true" />
            </button>
          ))}
          <button type="button" onClick={leave} className={simple.askSkip}>
            {strings.skip}
          </button>
        </div>
      </dialog>
    </>
  );
}

const initialState: CheckoutActionState | null = null;

/** What the buyer is told when this card button leads to Nass: the same words as above the other pay buttons. */
export interface NassWayOutNote {
  locale: SupportLocale | null;
  dinars: string;
  price: string;
}

/** "No USDT? By card: $7 for 195 days": opens the card payment of the same plan straight away. */
export function CardWayOutForm({
  plan,
  line,
  next,
  nass,
  strings,
}: {
  plan: PlanId;
  /** The price and the days, already written. */
  line: string;
  /** The lesson the learner was stopped at, so the page after paying still leads back to it. */
  next: string | null;
  nass: NassWayOutNote | null;
  strings: BinanceClarityStrings;
}) {
  const [state, action, pending] = useActionState(startCheckout, initialState);
  return (
    <form action={action} className={simple.wayOut}>
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="method" value="card" />
      <input type="hidden" name="src" value={BINANCE_ORDER_CARD_SOURCE} />
      {next && <input type="hidden" name="next" value={next} />}
      <div>
        <b>{strings.cardTitle}</b>
        <small>{line}</small>
        {nass && (
          <small>
            <NassNoteLine
              text={nassCardStrings(nass.locale).noteTitle}
              slot="{dinars}"
              value={nass.dinars}
            />
            {". "}
            <NassNoteLine
              text={nassCardStrings(nass.locale).noteText}
              slot="{price}"
              value={nass.price}
            />
          </small>
        )}
        {state?.error && (
          <small role="alert" dir="auto" className={simple.wayOutError}>
            {state.error}
          </small>
        )}
      </div>
      <button type="submit" disabled={pending} className={styles.btn2}>
        {strings.cardButton}
      </button>
    </form>
  );
}
