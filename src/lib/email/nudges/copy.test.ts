// Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  abandonedCheckoutEmail,
  dayOneNudgeEmail,
  nudgeLanguage,
  reminderEmail,
  sessionReminderEmail,
  waitingOrderEmail,
} from "./copy";
import type { NudgeLanguage } from "./copy";

const LANGUAGES: NudgeLanguage[] = ["ar", "es", "tr", "en"];
const ORIGIN = "https://sentencestep.com";

// Nothing that promises what the product does not do: refunds, a countdown, scarcity, a free trial.
const FORBIDDEN =
  /refund|money-back|last chance|hurry|only today|ends soon|free trial|reembols|devoluci|última oportunidad|iade|son şans|استرجاع|استرداد|آخر فرصة/i;

test("nudgeLanguage: the learner's own language, English for anything else", () => {
  assert.equal(nudgeLanguage("ar"), "ar");
  assert.equal(nudgeLanguage("tr"), "tr");
  assert.equal(nudgeLanguage("fr"), "en");
  assert.equal(nudgeLanguage(null), "en");
});

test("dayOneNudgeEmail: every language is complete, points at /learn and carries the preferences link", () => {
  for (const language of LANGUAGES) {
    const email = dayOneNudgeEmail({ origin: ORIGIN, displayName: "Sara", language });
    assert.ok(email.subject.length > 5, language);
    assert.match(
      email.html,
      new RegExp(`<html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}">`),
      language,
    );
    assert.ok(email.html.includes(`${ORIGIN}/learn"`), `${language} cta`);
    assert.ok(email.html.includes(`${ORIGIN}/learn/settings`), `${language} preferences`);
    assert.ok(email.text.includes(`${ORIGIN}/learn`), `${language} text`);
    assert.ok(email.html.includes("Sara"), `${language} name`);
    assert.equal(FORBIDDEN.test(email.html), false, language);
    assert.equal(/\{[a-z]+\}/i.test(email.html), false, `${language} unfilled placeholder`);
  }
});

test("dayOneNudgeEmail: a missing name greets without one, and a name is escaped", () => {
  const noName = dayOneNudgeEmail({ origin: ORIGIN, displayName: null, language: "en" });
  assert.match(noName.text, /^Hi,/);
  const hostile = dayOneNudgeEmail({
    origin: ORIGIN,
    displayName: '<img src=x onerror="a">',
    language: "en",
  });
  assert.equal(hostile.html.includes("<img"), false);
});

test("abandonedCheckoutEmail: short, about their own plan and price, in every language", () => {
  for (const language of LANGUAGES) {
    const email = abandonedCheckoutEmail({
      origin: ORIGIN,
      displayName: "Sara",
      language,
      plan: "3m",
      priceCents: 400,
      offer: { days: 10 },
    });
    assert.ok(email.html.includes(`${ORIGIN}/upgrade"`), `${language} cta`);
    // Arabic writes the price in words ("4 دولارات"): a "$" inside right-to-left text gets reordered.
    assert.ok(
      language === "ar" ? email.html.includes("4 دولارات") : email.html.includes("$4"),
      `${language} their price`,
    );
    assert.ok(email.html.includes("10"), `${language} their gift days`);
    assert.ok(email.subject.includes("10"), `${language} subject names the gift`);
    assert.ok(email.html.includes("Sara"), `${language} name`);
    assert.equal(FORBIDDEN.test(email.html), false, language);
    assert.equal(/\{[a-z]+\}/i.test(email.html), false, `${language} unfilled placeholder`);
    // Short: a greeting, three sentences, one button.
    assert.ok(email.text.split("\n").filter((l) => l.trim()).length <= 7, `${language} is short`);
  }
});

test("abandonedCheckoutEmail: never talks about a failed payment, a reply address or Binance Pay", () => {
  for (const language of LANGUAGES) {
    const email = abandonedCheckoutEmail({
      origin: ORIGIN,
      displayName: null,
      language,
      plan: "1m",
      priceCents: 200,
      offer: null,
    });
    assert.equal(
      /Binance|reply|responde|yanıt|ردّ|ردّ|went wrong|salió mal|sorun|مشكلة/i.test(email.html),
      false,
      language,
    );
  }
});

test("abandonedCheckoutEmail: the gift line is there only while an offer runs, with the plan's own days", () => {
  for (const language of LANGUAGES) {
    const base = {
      origin: ORIGIN,
      displayName: null,
      language,
      plan: "1m",
      priceCents: 200,
    } as const;
    const withOffer = abandonedCheckoutEmail({ ...base, offer: { days: 7 } });
    const generic = abandonedCheckoutEmail({ ...base, offer: { days: null } });
    const none = abandonedCheckoutEmail({ ...base, offer: null });
    assert.ok(withOffer.text.includes("7"), `${language} specific days`);
    assert.equal(none.text.includes("7"), false, `${language} no gift without an offer`);
    assert.notEqual(withOffer.subject, none.subject, language);
    assert.notEqual(generic.html, none.html, language);
    assert.notEqual(generic.html, withOffer.html, language);
  }
});

test("abandonedCheckoutEmail: with no known plan it is generic and never invents one", () => {
  const email = abandonedCheckoutEmail({
    origin: ORIGIN,
    displayName: null,
    language: "en",
    plan: null,
    priceCents: null,
    offer: null,
  });
  assert.equal(email.subject, "Your Premium is one step away");
  assert.equal(/plan \(/.test(email.html), false);
});

test("abandonedCheckoutEmail with help: says the payment did not complete, offers the other way, invites a reply, in every language", () => {
  const base = {
    origin: ORIGIN,
    displayName: "Sara",
    plan: "3m",
    priceCents: 400,
    offer: { days: 17 },
  } as const;
  for (const language of LANGUAGES) {
    const vodafone = abandonedCheckoutEmail({
      ...base,
      language,
      help: { method: "vodafone", egp: 216 },
    });
    const binance = abandonedCheckoutEmail({ ...base, language, help: { method: "binance" } });
    assert.ok(/فودافون|Vodafone/.test(vodafone.html), `${language} names Vodafone Cash`);
    assert.ok(vodafone.html.includes("216"), `${language} the plan's price in pounds`);
    assert.equal(/Binance/.test(vodafone.html), false, `${language} one other way only`);
    assert.ok(binance.html.includes("Binance Pay"), `${language} binance`);
    assert.equal(/Vodafone|فودافون/.test(binance.html), false, `${language} one other way only`);
    for (const email of [vodafone, binance]) {
      assert.ok(email.html.includes(`${ORIGIN}/upgrade"`), `${language} cta`);
      assert.ok(email.html.includes("Sara"), `${language} name`);
      // It invites a reply and does not repeat the plain reminder's offer or price pitch.
      assert.ok(
        /ردّ على هذه الرسالة|reply to this email|responde a este correo|yanıtlayın/.test(
          email.html,
        ),
        `${language} reply`,
      );
      assert.equal(email.html.includes("17"), false, `${language} no gift days`);
      assert.equal(email.html.includes("4 دولارات") || email.html.includes("$4"), false, language);
      assert.equal(FORBIDDEN.test(email.html), false, language);
      assert.equal(/\{[a-z]+\}/i.test(email.html), false, `${language} unfilled placeholder`);
      assert.ok(email.text.includes(`${ORIGIN}/upgrade`), `${language} text`);
    }
    assert.notEqual(vodafone.subject, binance.subject, language);
    // A learner without a known pound price still gets the wording, without a figure.
    const noPrice = abandonedCheckoutEmail({
      ...base,
      language,
      help: { method: "vodafone", egp: null },
    });
    assert.equal(
      /\(\s*(EGP|جنيه)|\d+ (EGP|جنيه)/.test(noPrice.html),
      false,
      `${language} no figure`,
    );
  }
});

test("abandonedCheckoutEmail without help is the plain reminder exactly as before", () => {
  const plain = abandonedCheckoutEmail({
    origin: ORIGIN,
    displayName: null,
    language: "en",
    plan: "3m",
    priceCents: 400,
    offer: null,
  });
  const nullHelp = abandonedCheckoutEmail({
    origin: ORIGIN,
    displayName: null,
    language: "en",
    plan: "3m",
    priceCents: 400,
    offer: null,
    help: null,
  });
  assert.equal(plain.html, nullHelp.html);
  assert.equal(plain.subject, "Your 3-month Premium plan is one step away");
});

test("abandonedCheckoutEmail: Arabic counts days properly", () => {
  const days = (n: number) =>
    abandonedCheckoutEmail({
      origin: ORIGIN,
      displayName: null,
      language: "ar",
      plan: "1m",
      priceCents: 200,
      offer: { days: n },
    }).subject;
  assert.match(days(7), /7 أيام/);
  assert.match(days(10), /10 أيام/);
  assert.match(days(15), /15 يوماً/);
});

test("reminderEmail: complete in every language, and the offer line only while an offer runs", () => {
  for (const language of LANGUAGES) {
    const plain = reminderEmail({
      origin: ORIGIN,
      displayName: "Sara",
      language,
      showOffer: false,
    });
    const offer = reminderEmail({ origin: ORIGIN, displayName: "Sara", language, showOffer: true });
    assert.ok(plain.subject.length > 5, language);
    assert.ok(plain.html.includes(`${ORIGIN}/learn"`), `${language} cta`);
    assert.equal(plain.html.includes(`${ORIGIN}/upgrade`), false, `${language} no offer link`);
    assert.ok(offer.html.includes(`${ORIGIN}/upgrade"`), `${language} offer link`);
    assert.ok(offer.text.includes(`${ORIGIN}/upgrade`), `${language} offer link in text`);
    assert.ok(offer.html.length > plain.html.length, language);
    assert.equal(FORBIDDEN.test(offer.html), false, language);
    assert.equal(/\{[a-z]+\}/i.test(offer.html), false, `${language} unfilled placeholder`);
  }
});

test("nudge emails: with an unsubscribe link the footer uses it and the one-click headers are sent", () => {
  const unsubscribe = {
    pageUrl: `${ORIGIN}/unsubscribe?u=1&t=2`,
    headers: {
      "List-Unsubscribe": `<${ORIGIN}/api/email/unsubscribe?u=1&t=2>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
  for (const language of LANGUAGES) {
    const email = reminderEmail({
      origin: ORIGIN,
      displayName: null,
      language,
      showOffer: false,
      unsubscribe,
    });
    assert.ok(email.html.includes(`${ORIGIN}/unsubscribe?u=1&amp;t=2`), `${language} footer link`);
    assert.ok(email.text.includes(`${ORIGIN}/unsubscribe?u=1&t=2`), `${language} text footer`);
    assert.equal(email.headers?.["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  }
  const day = dayOneNudgeEmail({ origin: ORIGIN, displayName: null, language: "en", unsubscribe });
  assert.ok(day.headers?.["List-Unsubscribe"]);
  const without = dayOneNudgeEmail({ origin: ORIGIN, displayName: null, language: "en" });
  assert.equal(without.headers, undefined);
  assert.ok(without.html.includes(`${ORIGIN}/learn/settings`));
});

test("sessionReminderEmail: every language is complete, says it is the only message and points at /learn", () => {
  const ONLY_MESSAGE = {
    ar: /الوحيدة/,
    es: /único mensaje/,
    tr: /tek mesaj/,
    en: /only message/,
  } as const;
  for (const language of LANGUAGES) {
    const email = sessionReminderEmail({ origin: ORIGIN, displayName: "Sara", language });
    assert.ok(email.subject.length > 5, language);
    assert.ok(email.html.includes(`${ORIGIN}/learn"`), `${language} cta`);
    assert.ok(email.html.includes(`${ORIGIN}/learn/settings`), `${language} preferences`);
    assert.ok(email.html.includes("Sara"), `${language} name`);
    assert.match(email.html, ONLY_MESSAGE[language], `${language} honest about being the only one`);
    assert.equal(FORBIDDEN.test(email.html), false, language);
    assert.equal(/{[a-z]+}/i.test(email.html), false, `${language} unfilled placeholder`);
  }
});

test("sessionReminderEmail: carries the one-click unsubscribe link and headers when it has them", () => {
  const email = sessionReminderEmail({
    origin: ORIGIN,
    displayName: null,
    language: "en",
    unsubscribe: {
      pageUrl: `${ORIGIN}/unsubscribe?token=abc`,
      headers: { "List-Unsubscribe": "<https://sentencestep.com/api/unsubscribe?token=abc>" },
    },
  });
  assert.ok(email.html.includes(`${ORIGIN}/unsubscribe?token=abc`));
  assert.equal(
    email.headers?.["List-Unsubscribe"],
    "<https://sentencestep.com/api/unsubscribe?token=abc>",
  );
  assert.match(email.text, /^Hi,/);
});

test("waitingOrderEmail: names the plan, the amount and only the way the learner chose, in every language", () => {
  for (const language of LANGUAGES) {
    const make = (method: "vodafone" | "binance", amount: string | null) =>
      waitingOrderEmail({
        origin: ORIGIN,
        displayName: null,
        language,
        order: { method, plan: "6m", amount },
      });
    const vodafone = make("vodafone", "378");
    const binance = make("binance", "7");
    for (const email of [vodafone, binance]) {
      assert.ok(email.subject.length > 5 && email.subject.length < 70, language);
      assert.ok(email.html.includes(`${ORIGIN}/upgrade`), language);
      assert.ok(email.text.includes(`${ORIGIN}/upgrade`), language);
      assert.ok(!FORBIDDEN.test(email.text), language);
      assert.ok(
        !/بطاقة|\bcard\b|tarjeta|\bkart/i.test(email.text),
        `${language} never blames a card`,
      );
    }
    assert.match(vodafone.text, /378 (EGP|جنيه)/);
    assert.ok(!/Binance|USDT/.test(vodafone.text), language);
    assert.match(binance.text, /7 USDT/);
    assert.match(binance.text, /Note|note/);
    assert.ok(!/Vodafone|فودافون/.test(binance.text), language);
    assert.ok(!/null|undefined/.test(make("binance", null).text), language);
  }
  const ar = waitingOrderEmail({
    origin: ORIGIN,
    displayName: null,
    language: "ar",
    order: { method: "binance", plan: "6m", amount: "7" },
  });
  assert.ok(!/تقدر|بدأتِ|بدأت |تحبين/.test(ar.text), "no gendered address");
});

test("waitingOrderEmail: with the answer links, Binance's asks what stopped them instead of asking for a reply", () => {
  for (const language of LANGUAGES) {
    const make = (method: "vodafone" | "binance", linked: boolean) =>
      waitingOrderEmail({
        origin: ORIGIN,
        displayName: null,
        language,
        order: {
          method,
          plan: "6m",
          amount: "7",
          stopLink: linked ? (reason) => `${ORIGIN}/payment-question?r=${reason}&t=a` : null,
        },
      });
    const before = make("binance", false);
    const after = make("binance", true);
    assert.equal(before.html.match(/payment-question/g), null, language);
    assert.equal(after.html.match(/payment-question/g)?.length, 5, language);
    assert.equal(after.text.match(/payment-question/g)?.length, 5, language);
    assert.ok(after.html.includes("&amp;t=a"), "the address is escaped");
    // The answers come after the button, and the "reply to this email" line is gone.
    assert.ok(after.html.indexOf("/upgrade") < after.html.indexOf("payment-question"), language);
    const reply = before.text.split("\n\n").find((line) => !after.text.includes(line));
    assert.ok(reply && reply.length > 20, language);
    // Vodafone Cash keeps its own line whatever it is given.
    assert.equal(make("vodafone", true).html, make("vodafone", false).html, language);
  }
});
