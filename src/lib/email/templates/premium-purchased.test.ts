// Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { premiumPurchasedEmail } from "./premium-purchased";

const BASE = {
  origin: "https://sentencestep.com",
  days: 90,
  premiumUntil: "2027-02-02T12:09:22.24761+00:00",
  priceUsdCents: 400,
  reference: "ss_0123456789abcdef0123456789abcdef",
};

test("premiumPurchasedEmail: says when Premium ends and shows the plan, price in dollars and reference", () => {
  const email = premiumPurchasedEmail(BASE);

  assert.equal(email.subject, "Your SentenceStep Premium is active");
  assert.match(email.html, /active until February 2, 2027/);
  assert.match(email.html, /90 days of Premium/);
  assert.match(email.html, /\$4/);
  assert.match(email.html, /ss_0123456789abcdef0123456789abcdef/);
  assert.match(email.text, /Plan: 90 days of Premium/);
  assert.match(email.text, /Price: \$4/);
  assert.match(email.text, /Reference: ss_0123456789abcdef0123456789abcdef/);
});

test("premiumPurchasedEmail: never shows dinars, only the dollar price the learner saw", () => {
  const email = premiumPurchasedEmail(BASE);

  assert.equal(/IQD|dinar|6,?080/i.test(email.html + email.text), false);
});

test("premiumPurchasedEmail: the button takes the learner to their lessons", () => {
  const email = premiumPurchasedEmail(BASE);

  assert.match(email.html, /href="https:\/\/sentencestep\.com\/learn"/);
  assert.match(email.html, /Start learning/);
  assert.match(email.text, /Start learning: https:\/\/sentencestep\.com\/learn/);
});

test("premiumPurchasedEmail: it is an account notice with its own footer, not a preferences footer", () => {
  const email = premiumPurchasedEmail(BASE);

  assert.match(email.html, /This confirms your purchase on SentenceStep/);
  assert.equal(email.html.includes("Manage email preferences"), false);
});

test("premiumPurchasedEmail: fractional dollars keep their cents", () => {
  assert.match(premiumPurchasedEmail({ ...BASE, priceUsdCents: 250 }).text, /Price: \$2\.50/);
});

test("premiumPurchasedEmail: an unknown end date is left out rather than guessed", () => {
  for (const premiumUntil of [null, "not a date"]) {
    const email = premiumPurchasedEmail({ ...BASE, premiumUntil });

    assert.match(email.html, /Your Premium access is active\./);
    assert.equal(email.html.includes("active until"), false);
  }
});

test("premiumPurchasedEmail: the plan counts bonus days like any other days", () => {
  assert.match(premiumPurchasedEmail({ ...BASE, days: 97 }).html, /97 days of Premium/);
});

test("premiumPurchasedEmail: nothing in it can inject markup", () => {
  const email = premiumPurchasedEmail({ ...BASE, reference: "<script>alert(1)</script>" });

  assert.equal(email.html.includes("<script>"), false);
  assert.match(email.html, /&lt;script&gt;/);
});

const ARABIC = { ...BASE, language: "ar" };
/** The words a reader sees, without the markup. */
const visible = (html: string) =>
  html
    .replace(/<title>.*?<\/title>/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ");

test("premiumPurchasedEmail: an Arabic learner reads the same facts in Arabic", () => {
  const email = premiumPurchasedEmail(ARABIC);

  assert.equal(email.subject, "تم تفعيل اشتراكك في SentenceStep");
  for (const words of [visible(email.html), visible(email.text)]) {
    assert.ok(words.includes("اشتراكك في Premium مفعّل حتى 2 فبراير 2027."));
    assert.ok(words.includes("90 يوماً من Premium"));
    assert.ok(words.includes("4 دولارات"));
    assert.ok(words.includes(BASE.reference));
    assert.ok(words.includes("تُضاف بعد الأيام المتبقية لك، ولا شيء يتجدد تلقائياً"));
    assert.ok(words.includes("اكتب إلى support@sentencestep.com واذكر رقم الطلب"));
    assert.ok(words.includes("ابدأ التعلم"));
  }
  assert.ok(email.text.includes(`رقم الطلب: ${BASE.reference}`));
  assert.ok(email.text.includes("ابدأ التعلم: https://sentencestep.com/learn"));
  assert.equal(email.html.split('href="https://sentencestep.com/learn"').length - 1, 1);
});

test("premiumPurchasedEmail: no English sentence is left in the Arabic", () => {
  for (const premiumUntil of [BASE.premiumUntil, null]) {
    const email = premiumPurchasedEmail({ ...ARABIC, premiumUntil });
    for (const words of [email.subject, visible(email.html), email.text]) {
      const latin = words
        .replace(/support@sentencestep\.com|https:\/\/\S+|ss_[0-9a-f]+|SentenceStep|Premium/g, "")
        .replace(/ S /g, " ");
      assert.doesNotMatch(latin, /[A-Za-z]/);
    }
  }
});

test("premiumPurchasedEmail: the Arabic is right to left, also where a mail app drops the page's direction", () => {
  const { html } = premiumPurchasedEmail(ARABIC);

  assert.ok(html.includes('<html lang="ar" dir="rtl">'));
  const block = /<div lang="ar" dir="rtl" style="text-align:right;">([\s\S]*?)<\/div>/.exec(html);
  assert.ok(block, "the message is in a right-to-left block of its own");
  for (const part of ["شكراً لدعمك", BASE.reference, "support@", "/learn"]) {
    assert.ok(block[1]!.includes(part), part);
  }
  // Outside the block nothing mixes the two directions: the footer has no Latin word.
  const footer = visible(html.slice(html.lastIndexOf("<p "))).trim();
  assert.equal(footer, "وصلتك هذه الرسالة تأكيداً لعملية الشراء");
});

test("premiumPurchasedEmail: the numbers stay readable inside the Arabic", () => {
  const { html, text } = premiumPurchasedEmail(ARABIC);

  assert.ok(
    html.includes(`<span dir="ltr" style="word-break:break-all;">${BASE.reference}</span>`),
  );
  assert.doesNotMatch(html + text, /\$/, 'a "$" is reordered next to digits in right-to-left text');
  assert.doesNotMatch(html + text, /[٠-٩]/, "Latin digits, like the rest of the site");
  assert.ok(html.includes("2\u00a0فبراير\u00a02027"), "the date is never split over two lines");
});

test("premiumPurchasedEmail: Arabic counts take the right shape", () => {
  const plan = (days: number) => premiumPurchasedEmail({ ...ARABIC, days }).text;
  assert.ok(plan(1).includes("الباقة: يوم واحد من Premium"));
  assert.ok(plan(2).includes("الباقة: يومان من Premium"));
  assert.ok(plan(7).includes("الباقة: 7 أيام من Premium"));
  assert.ok(plan(30).includes("الباقة: 30 يوماً من Premium"));
  assert.ok(plan(100).includes("الباقة: 100 يوم من Premium"));
  assert.ok(plan(105).includes("الباقة: 105 أيام من Premium"));

  const price = (priceUsdCents: number) => premiumPurchasedEmail({ ...ARABIC, priceUsdCents }).text;
  assert.ok(price(100).includes("السعر: دولار واحد\n"));
  assert.ok(price(200).includes("السعر: دولاران\n"));
  assert.ok(price(250).includes("السعر: 2.50 دولار\n"));
  assert.ok(price(1000).includes("السعر: 10 دولارات\n"));
  assert.ok(price(1200).includes("السعر: 12 دولاراً\n"));
});

test("premiumPurchasedEmail: the Arabic leaves out an unknown end date and cannot be injected into", () => {
  for (const premiumUntil of [null, "not a date"]) {
    const { html } = premiumPurchasedEmail({ ...ARABIC, premiumUntil });
    assert.ok(html.includes("اشتراكك في Premium مفعّل."));
    assert.equal(html.includes("مفعّل حتى"), false);
  }
  const { html } = premiumPurchasedEmail({ ...ARABIC, reference: "<script>alert(1)</script>" });
  assert.equal(html.includes("<script>"), false);
});

test("premiumPurchasedEmail: Spanish keeps its own text, and any other language reads the English", () => {
  const spanish = premiumPurchasedEmail({ ...BASE, language: "es" });
  assert.equal(spanish.subject, "Tu Premium de SentenceStep está activo");
  assert.ok(spanish.html.includes('<html lang="es" dir="ltr">'));
  assert.ok(spanish.text.includes("Precio: $4"));

  const english = premiumPurchasedEmail(BASE);
  assert.ok(english.html.includes('<html lang="en" dir="ltr">'));
  for (const language of ["en", "tr", "xx", "", null, undefined]) {
    assert.deepEqual(premiumPurchasedEmail({ ...BASE, language }), english, String(language));
  }
});
