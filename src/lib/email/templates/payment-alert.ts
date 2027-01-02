import { PAYMENT_REPORT_CATEGORY_LABELS } from "@/lib/billing/payment-report";
import type { PaymentReportCategory } from "@/lib/billing/payment-report";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

const SUBJECT_LENGTH = 120;
const PUSH_BODY_LENGTH = 120;

function truncate(value: string, max: number): string {
  return value.length > max ? `${value.slice(0, max).trimEnd()}…` : value;
}

const MESSAGE_BOX_STYLE =
  "white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.5;background-color:#f4f4f8;border-radius:8px;padding:12px;margin:0 0 12px 0;color:#1a1a2e;";

export interface PaymentReportAlertInput {
  origin: string;
  userEmail: string;
  category: PaymentReportCategory;
  /** The full stored report text (see buildPaymentReportMessage) — the account and order lines are already in it. */
  message: string;
  /** Filed from a Binance Pay screen: the advice and the link are Binance Pay's, not Wayl's. */
  binance?: boolean;
}

/**
 * The "a learner is having trouble paying" notice sent to admins the moment a
 * payment report is filed. Unlike the Inbox alert it carries the whole report,
 * because everything in it is either the learner's short note or facts the
 * server wrote, and the point is to be able to act without opening anything.
 * Every learner-supplied value is escaped; dir="auto" lets an Arabic note read
 * right-to-left.
 */
export function paymentReportAlertEmail({
  origin,
  userEmail,
  category,
  message,
  binance = false,
}: PaymentReportAlertInput): EmailContent {
  const label = PAYMENT_REPORT_CATEGORY_LABELS[category];
  const reportsUrl = `${origin}/admin/reports`;
  const recheckUrl = `${origin}/billing/return`;

  if (binance) {
    // A Binance Pay problem is read and answered where the transfers are: Admin > Binance Pay.
    const binanceUrl = `${origin}/admin/binance-pay`;
    const advice =
      "Look for their transfer under Incoming transfers and for the order under Orders waiting; the page shows when they opened the payment page, how long they stayed and what they copied. If a transfer is there, link it to the order and Premium is activated at once.";
    const bodyHtml = `
    <p style="margin:0 0 12px 0;"><strong>${escapeHtml(userEmail)}</strong> reported a Binance Pay problem:</p>
    <pre dir="auto" style="${MESSAGE_BOX_STYLE}">${escapeHtml(message)}</pre>
    <p style="margin:0 0 8px 0;">${escapeHtml(advice)}</p>
    <p style="margin:0;">Reply from Admin &gt; Binance Pay (or Admin &gt; Reports); the reply goes to the learner's account email.</p>
  `;
    return {
      subject: truncate(`Binance Pay problem: ${label} — ${userEmail}`, SUBJECT_LENGTH),
      html: renderEmailLayout({
        previewText: `${userEmail}: ${label}`,
        heading: "Binance Pay problem reported",
        bodyHtml,
        ctaLabel: "Open Binance Pay",
        ctaUrl: binanceUrl,
      }),
      text: `${userEmail} reported a Binance Pay problem:\n\n${message}\n\n${advice}\n\nReply from Admin > Binance Pay: ${binanceUrl}`,
    };
  }

  const bodyHtml = `
    <p style="margin:0 0 12px 0;"><strong>${escapeHtml(userEmail)}</strong> reported a payment problem:</p>
    <pre dir="auto" style="${MESSAGE_BOX_STYLE}">${escapeHtml(message)}</pre>
    <p style="margin:0 0 8px 0;">Reply from Admin &gt; Reports; the reply goes to the learner's account email.</p>
    <p style="margin:0;">If they say they paid, ask them to open <a href="${escapeHtml(recheckUrl)}" style="color:#5b45e0;">${escapeHtml(recheckUrl)}</a> while signed in. It asks the payment company again and grants Premium if the payment went through.</p>
  `;

  return {
    subject: truncate(`Payment problem: ${label} — ${userEmail}`, SUBJECT_LENGTH),
    html: renderEmailLayout({
      previewText: `${userEmail}: ${label}`,
      heading: "Payment problem reported",
      bodyHtml,
      ctaLabel: "Open Reports",
      ctaUrl: reportsUrl,
    }),
    text: `${userEmail} reported a payment problem:\n\n${message}\n\nReply from Admin > Reports: ${reportsUrl}\n\nIf they say they paid, ask them to open ${recheckUrl} while signed in. It asks the payment company again and grants Premium if the payment went through.`,
  };
}

/** The push body for a payment report: who and what, short enough for a lock screen. */
export function paymentReportPushBody(userEmail: string, category: PaymentReportCategory): string {
  return truncate(`${userEmail}: ${PAYMENT_REPORT_CATEGORY_LABELS[category]}`, PUSH_BODY_LENGTH);
}

export interface PaymentAlertExplanation {
  title: string;
  meaning: string;
  action: string;
}

const MISMATCH: PaymentAlertExplanation = {
  title: "A payment doesn't match its order",
  meaning:
    "Wayl reports a completed payment whose amount, currency or id differs from the order, so Premium was NOT granted.",
  action:
    "Open the payment in the Wayl dashboard and compare it with the order below. If the payment is genuine the order needs a manual fix; keep the reference handy.",
};

const KNOWN_ALERTS: Record<string, PaymentAlertExplanation> = {
  checkout_link_creation_failed: {
    title: "Wayl didn't create a payment link",
    meaning: "A learner pressed pay but Wayl could not create the link, so nothing was charged.",
    action:
      "Check Wayl's status and that the API key is still valid. The learner saw an error and can try again.",
  },
  paid_without_completion_time: {
    title: "Wayl says paid but gave no completion time",
    meaning: "Premium is held back until Wayl reports when the payment completed.",
    action: "Look the payment up in the Wayl dashboard; the next check usually settles it.",
  },
  reconcile_batch_lookup_failed: {
    title: "The background re-check couldn't reach Wayl",
    meaning:
      "Open orders were not re-checked this time; learners who paid are still covered by the webhook and the return page.",
    action: "If this repeats, check Wayl's status and the API key.",
  },
  unknown_provider_status: {
    title: "Wayl returned a status we don't recognise",
    meaning: "The order is left waiting, and nobody is charged or granted anything because of it.",
    action: "Look the payment up in the Wayl dashboard to see what its status means.",
  },
  user_not_found: {
    title: "Paid, but the account no longer exists",
    meaning:
      "The learner deleted their account after paying, so there was nobody to grant Premium to.",
    action: "Decide whether to contact them; the payment itself is real.",
  },
  needs_review: {
    title: "An order is waiting for review",
    meaning: "The payment system stopped on this order instead of guessing.",
    action: "Compare the order below with the payment in the Wayl dashboard.",
  },
  binance_transfer_needs_match: {
    title: "A Binance Pay transfer could not be matched to an order",
    meaning:
      "Someone sent USDT with an order code in the note, but the transfer was not activated by itself (the amount is lower than the price, the order was closed or already paid, or the code belongs to no order). Nothing was granted.",
    action:
      "Open Admin > Binance Pay, read the reason next to the transfer, and either link it to the right order or ignore it. If the learner underpaid, ask them for the difference.",
  },
  binance_relay_offline: {
    title: "The Binance Pay relay is not reporting in",
    meaning:
      "A learner is waiting to pay with Binance Pay, but the relay server (Frankfurt) has not asked for work for several minutes, so a transfer would not be seen.",
    action:
      "Check the relay server: `sudo systemctl status looma-relay` and `journalctl -u looma-relay -n 50` on it. Transfers are not lost, they are picked up when it comes back.",
  },
  binance_relay_error: {
    title: "The Binance Pay relay cannot read Binance",
    meaning:
      "The relay is running but its last look at the Binance Pay history failed, while a learner is waiting. A transfer would not be seen until this is fixed.",
    action:
      "Read the error in Admin > Binance Pay. Typical causes: the API key was deleted or its IP restriction no longer matches the relay's address, or Binance is down.",
  },
  egypt_wallet_paid_not_activated: {
    title: "A learner says they paid by Vodafone Cash, but nothing arrived",
    meaning:
      'A learner pressed "I sent the money" on the Vodafone Cash page, and no matching transfer message has reached the site after several minutes. Nothing was granted yet.',
    action:
      'Open Admin > Vodafone Cash. Check the wallet\'s phone is on and online and the forwarding app is running; if the text is there, it is forwarded when the phone is back. If the learner sent from another number or another amount, the transfer shows there as "Not linked": link it to their order by hand.',
  },
  egypt_wallet_message_needs_match: {
    title: "A Vodafone Cash transfer could not be matched to an order",
    meaning:
      "A transfer arrived but was not activated by itself (a different amount from the price, a number nobody is paying from, a closed or already paid order, or past the allowed time). Nothing was granted.",
    action:
      "Open Admin > Vodafone Cash, read the reason next to the transfer, and either link it to the right order or ignore it.",
  },
  egypt_wallet_unreadable_message: {
    title: "A text about money from the Vodafone Cash phone could not be read",
    meaning:
      "The wallet's phone forwarded a text that looks like a transfer in a shape the reader does not know, so it was only saved. If it is a real payment, the learner is waiting.",
    action:
      "Open Admin > Vodafone Cash > Unread messages, read the text, and link the order by hand if it is a payment. The reader may need updating for the new wording.",
  },
  egypt_wallet_rate_stale: {
    title: "The dollar rate for Vodafone Cash could not be refreshed",
    meaning:
      "The daily USD/EGP reading failed for two days (or never worked), so Vodafone Cash prices use the last stored rate, or the built-in fallback if none was ever stored. Orders are still created and paid normally.",
    action:
      "Open Admin > Vodafone Cash > Dollar rate. Try Refresh now, or set the rate by hand. If it keeps failing, the rate service may be down or blocked.",
  },
  egypt_wallet_rate_refused: {
    title: "A new dollar rate for Vodafone Cash was refused",
    meaning:
      "The rate service gave a number that is outside the sane range or more than 10% away from the stored rate, so it was not used. Prices stay on the stored rate.",
    action:
      "Open Admin > Vodafone Cash > Dollar rate. If the market really moved that much, set the new rate by hand; otherwise ignore it.",
  },
  egypt_wallet_balance_mismatch: {
    title: "The Vodafone Cash balance does not match the texts",
    meaning:
      "Each text from Vodafone says what the wallet's balance was after it. After the previous text and what it explains (money received, money sent out and its fee), this text's balance is different, so some money moved that no text we have explains: a text that never reached the site, or an operation of a kind the reader does not know (a payment, a recharge, a cash withdrawal).",
    action:
      "Open Admin > Vodafone Cash > Money out and balance check. Read the two operations and the amount, and ask the wallet's owner what happened. Nothing was granted or taken back by this alert.",
  },
  egypt_wallet_untrusted_sender: {
    title: "A fake Vodafone Cash text was refused",
    meaning:
      "A message that looks like a transfer came from an ordinary number, not from Vodafone, so it was kept and not trusted. Nothing was granted.",
    action:
      "Nothing is needed unless it repeats. If you did send yourself a test text, ignore this.",
  },
  fulfillment_mismatch: MISMATCH,
  amount_mismatch: MISMATCH,
  currency_mismatch: MISMATCH,
  reference_mismatch: MISMATCH,
  provider_payment_id_mismatch: MISMATCH,
  mismatch: MISMATCH,
};

/** The card alerts are written for Wayl; an alert from another card company names that one instead. */
export function describePaymentAlert(code: string, company = "Wayl"): PaymentAlertExplanation {
  const { title, meaning, action } = explanationOf(code);
  const named = (text: string) => text.replaceAll("Wayl", company);
  return { title: named(title), meaning: named(meaning), action: named(action) };
}

function explanationOf(code: string): PaymentAlertExplanation {
  return (
    KNOWN_ALERTS[code] ?? {
      title: `Payment alert: ${code}`,
      meaning: "The payment system flagged something unusual.",
      action:
        "Look the order up with the query below and compare it with the payment in the Wayl dashboard.",
    }
  );
}

export interface PaymentSystemAlertInput {
  code: string;
  referenceId: string;
  detail?: string;
  company?: string;
}

/** A reference that came from an order we created, so it is safe to put in the lookup query shown to the admin. */
function isOrderReference(referenceId: string): boolean {
  return /^ss_[0-9a-f]{32}$/.test(referenceId);
}

/**
 * Sent when the payment system itself notices something it cannot settle on
 * its own (a payment taken but not granted, a mismatch, Wayl failing) — so a
 * problem reaches the admins even when nobody has reported it.
 */
export function paymentSystemAlertEmail({
  code,
  referenceId,
  detail,
  company,
}: PaymentSystemAlertInput): EmailContent {
  const explanation = describePaymentAlert(code, company);
  const lookup = isOrderReference(referenceId)
    ? `select * from payment_orders where reference_id = '${referenceId}';`
    : null;

  const facts = [
    `Code: ${code}`,
    referenceId === "batch" ? null : `Order reference: ${referenceId}`,
    detail ? `Detail: ${detail}` : null,
  ].filter((line): line is string => line !== null);

  const bodyHtml = `
    <p style="margin:0 0 12px 0;font-weight:600;color:#1a1a2e;">${escapeHtml(explanation.title)}</p>
    <p style="margin:0 0 12px 0;">${escapeHtml(explanation.meaning)}</p>
    <p style="margin:0 0 12px 0;"><strong>What to do:</strong> ${escapeHtml(explanation.action)}</p>
    <pre style="${MESSAGE_BOX_STYLE}">${escapeHtml(facts.join("\n"))}${lookup ? `\n\nSupabase SQL editor:\n${escapeHtml(lookup)}` : ""}</pre>
  `;

  return {
    subject: truncate(`Payment needs attention: ${explanation.title}`, SUBJECT_LENGTH),
    html: renderEmailLayout({
      previewText: explanation.meaning,
      heading: "A payment needs attention",
      bodyHtml,
    }),
    text: `${explanation.title}\n\n${explanation.meaning}\n\nWhat to do: ${explanation.action}\n\n${facts.join("\n")}${lookup ? `\n\nSupabase SQL editor:\n${lookup}` : ""}`,
  };
}

/** The push body for a system alert: the plain-English title, short enough for a lock screen. */
export function paymentSystemAlertPushBody(code: string, company?: string): string {
  return truncate(describePaymentAlert(code, company).title, PUSH_BODY_LENGTH);
}
