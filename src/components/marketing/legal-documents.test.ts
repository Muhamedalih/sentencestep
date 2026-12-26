// Run with `npm run test:i18n`.

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  GOOGLE_PRIVACY_URL,
  LEGAL_BACK_LABEL,
  MICROSOFT_PRIVACY_URL,
  PRIVACY,
  SUPPORT_EMAIL,
  TERMS,
  legalHomeHref,
  legalLanguage,
  splitLegalLinks,
  YOUTUBE_TERMS_URL,
} from "./legal-documents";
import type { LegalDocument } from "./legal-documents";

function everyText(document: LegalDocument): string[] {
  return [
    document.title,
    document.updated,
    document.intro,
    ...document.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
    ]),
  ];
}

function fullText(document: LegalDocument): string {
  return everyText(document).join("\n");
}

test("legalLanguage: Arabic and Spanish get their own text, every other visitor the English", () => {
  assert.equal(legalLanguage("ar"), "ar");
  assert.equal(legalLanguage("es"), "es");
  for (const other of ["tr", "en", "", null, undefined]) {
    assert.equal(legalLanguage(other), "en", String(other));
  }
});

test("Back: the label is in the language of the text, and with nowhere to go back to it leads to the visitor's own home page", () => {
  assert.equal(LEGAL_BACK_LABEL.en, "Back");
  assert.equal(LEGAL_BACK_LABEL.ar, "رجوع");
  assert.equal(LEGAL_BACK_LABEL.es, "Volver");
  assert.equal(legalHomeHref("ar"), "/ar");
  assert.equal(legalHomeHref("es"), "/es");
  assert.equal(legalHomeHref("tr"), "/tr");
  for (const other of ["en", "", "fr", "ar/terms", null, undefined]) {
    assert.equal(legalHomeHref(other), "/", String(other));
  }
});

test("every language of each document have the same shape, so one can't silently lose a section", () => {
  for (const pair of [TERMS, PRIVACY]) {
    for (const translated of [pair.ar, pair.es]) {
      assert.equal(pair.en.sections.length, translated.sections.length);
      pair.en.sections.forEach((section, index) => {
        const other = translated.sections[index]!;
        assert.equal(
          section.paragraphs?.length ?? 0,
          other.paragraphs?.length ?? 0,
          `paragraphs of section ${index + 1}`,
        );
        assert.equal(
          section.bullets?.length ?? 0,
          other.bullets?.length ?? 0,
          `bullets of section ${index + 1}`,
        );
      });
    }
  }
});

test("nothing is empty and nothing is left as a placeholder", () => {
  for (const pair of [TERMS, PRIVACY]) {
    for (const document of [pair.en, pair.ar, pair.es]) {
      for (const text of everyText(document)) {
        assert.ok(text.trim().length > 0);
        assert.equal(/TODO|TBD|XXX|lorem|\[\s*\]/i.test(text), false, text);
      }
    }
  }
});

test("neither document still says payments are not available", () => {
  for (const pair of [TERMS, PRIVACY]) {
    const english = fullText(pair.en);
    assert.equal(
      /not yet available|does not process payments yet|still being written/i.test(english),
      false,
    );
  }
});

test("the terms say what was decided: one-time, no auto-renewal, all sales final", () => {
  const english = fullText(TERMS.en);
  assert.match(english, /one-time purchase/i);
  assert.match(english, /does not renew automatically/i);
  assert.match(english, /all purchases are final/i);
  assert.match(english, /Wayl/);
  assert.match(english, /Iraqi dinars/);

  const arabic = fullText(TERMS.ar);
  assert.match(arabic, /لمرة واحدة/);
  assert.match(arabic, /لا تتجدد تلقائيًا/);
  assert.match(arabic, /نهائية/);
  assert.match(arabic, /Wayl/);
  assert.match(arabic, /الدينار العراقي/);
});

test("the terms promise no refund, and leave the payment itself to Wayl", () => {
  const english = fullText(TERMS.en);
  assert.match(english, /does not offer refunds/i);
  assert.equal(/we will return|return that payment|will refund|we refund/i.test(english), false);
  assert.match(english, /Wayl, not SentenceStep, processes your payment/);
  assert.match(english, /duplicate charges/i);
  assert.match(english, /chargebacks/i);

  const arabic = fullText(TERMS.ar);
  assert.match(arabic, /SentenceStep استرجاع/);
  assert.equal(/سنعيد|نعيد لك/.test(arabic), false);
  assert.match(arabic, /تعالج Wayl/);
  assert.match(arabic, /الخصم المكرر/);
});

test("the terms keep the one promise that stays ours: activating the days that were paid for", () => {
  assert.match(fullText(TERMS.en), /activate the days you paid for/i);
  assert.match(fullText(TERMS.ar), /الأيام التي دفعت ثمنها/);
});

test("the terms say which law applies and ask minors to use SentenceStep with a parent's permission", () => {
  assert.match(fullText(TERMS.en), /governed by the laws of Iraq/);
  assert.match(fullText(TERMS.ar), /لقوانين العراق/);
  assert.match(fullText(TERMS.en), /under 18/);
  assert.match(fullText(TERMS.ar), /أقل من 18/);
});

test("the privacy policy names the services that touch personal data, in both languages", () => {
  for (const document of [PRIVACY.en, PRIVACY.ar, PRIVACY.es]) {
    const text = fullText(document);
    for (const service of ["Supabase", "DigitalOcean", "Cloudflare", "Wayl", "Resend"]) {
      assert.ok(text.includes(service), service);
    }
  }
});

test("the privacy policy discloses the usage events the app stores, and that Wayl is independent", () => {
  assert.match(fullText(PRIVACY.en), /simple events about what you do in the app/i);
  assert.match(fullText(PRIVACY.en), /Wayl is an independent company/);
  assert.match(fullText(PRIVACY.ar), /أحداث بسيطة/);
  assert.match(fullText(PRIVACY.ar), /Wayl شركة مستقلة/);
});

test("the privacy policy promises what the product actually does: no selling, no ads, card details never reach us", () => {
  assert.match(fullText(PRIVACY.en), /don't sell your personal data/i);
  assert.match(fullText(PRIVACY.en), /card details never pass through our servers/i);
  assert.match(fullText(PRIVACY.ar), /لا نبيع بياناتك الشخصية/);
  assert.match(fullText(PRIVACY.ar), /لا تمرّ بخوادمنا/);
});

test("the privacy policy says visits are recorded by Microsoft Clarity, in every language", () => {
  for (const document of [PRIVACY.en, PRIVACY.ar, PRIVACY.es]) {
    const text = fullText(document);
    assert.ok(text.includes("Microsoft Clarity"));
    assert.ok(text.includes(MICROSOFT_PRIVACY_URL));
  }
});

test("every document ends with a way to reach us", () => {
  for (const pair of [TERMS, PRIVACY]) {
    for (const document of [pair.en, pair.ar, pair.es]) {
      const last = document.sections.at(-1)!;
      assert.ok((last.paragraphs ?? []).some((paragraph) => paragraph.includes(SUPPORT_EMAIL)));
    }
  }
});

test("the privacy policy discloses the one-hour cookie that remembers the lesson during a payment", () => {
  const english = fullText(PRIVACY.en);
  assert.match(english, /a cookie that lasts one hour/);
  assert.match(english, /which lesson you were on when you started a payment/);

  const arabic = fullText(PRIVACY.ar);
  assert.match(arabic, /كوكي يدوم ساعة واحدة/);
});

test("the privacy policy says the connection's country is also read on locked lessons, and that a receipt is emailed", () => {
  assert.match(fullText(PRIVACY.en), /a locked lesson or word list/);
  assert.match(fullText(PRIVACY.en), /a receipt when you buy Premium/);
  assert.match(fullText(PRIVACY.ar), /مقفولة/);
  assert.match(fullText(PRIVACY.ar), /إيصال عند شراء/);
});

test("the privacy policy says what rating the app keeps, who it may be shown to, and that guests choose to leave an email", () => {
  const english = fullText(PRIVACY.en);
  assert.match(english, /Ratings: if you rate the app/);
  assert.match(english, /you can leave an email so we can answer you/);
  assert.match(english, /never with your name or email, and only after we have approved it/);
  assert.match(english, /saved in our database and, as a backup, in a spreadsheet/);

  const arabic = fullText(PRIVACY.ar);
  assert.match(arabic, /التقييمات: إذا قيّمت التطبيق/);
  assert.match(arabic, /فيمكنك ترك بريدك/);
  assert.match(arabic, /ولا نعرضه إلا بعد أن نوافق عليه/);
  assert.match(arabic, /في قاعدة بياناتنا/);
});

test("both documents say how Binance Pay works, what it keeps, and that the transfer is Binance's, not ours", () => {
  const terms = fullText(TERMS.en);
  assert.match(terms, /Binance Pay/);
  assert.match(terms, /USDT/);
  assert.match(terms, /order code/);
  assert.match(terms, /cannot be reversed with a chargeback/);
  assert.match(terms, /SentenceStep never sees your Binance password or wallet/);
  assert.match(terms, /such as Wayl, Binance, your bank or card issuer/);

  const privacy = fullText(PRIVACY.en);
  assert.match(privacy, /Binance: only if you pay with Binance Pay/);
  assert.match(privacy, /your Binance ID and display name as Binance reports them/);
  assert.match(privacy, /We never see your Binance password or wallet/);
  assert.match(privacy, /a small one in Germany/);

  const termsAr = fullText(TERMS.ar);
  assert.match(termsAr, /Binance Pay/);
  assert.match(termsAr, /USDT/);
  assert.match(termsAr, /لا يمكن عكسه/);
  assert.match(termsAr, /ولا تطّلع SentenceStep أبدًا على كلمة مرور Binance/);
  assert.match(termsAr, /Wayl أو Binance أو مصرفك/);

  const privacyAr = fullText(PRIVACY.ar);
  assert.match(privacyAr, /Binance: فقط إذا دفعت عبر Binance Pay/);
  assert.match(privacyAr, /معرّف Binance الخاص بك واسم العرض/);
  assert.match(privacyAr, /ولا نطّلع أبدًا على كلمة مرور Binance/);
  assert.match(privacyAr, /خادم صغير في ألمانيا/);
});

test("the terms no longer say that every payment is made on Wayl's page", () => {
  assert.equal(
    /Payments are made on the payment page of our payment partner/i.test(fullText(TERMS.en)),
    false,
  );
  assert.equal(/الدفع يتم عبر Wayl/.test(fullText(TERMS.ar)), false);
});

test("the terms show YouTube's Terms of Service, and the privacy policy says the Video section uses YouTube API Services and links the Google Privacy Policy, in both languages", () => {
  for (const document of [TERMS.en, TERMS.ar, TERMS.es]) {
    const text = fullText(document);
    assert.ok(text.includes(YOUTUBE_TERMS_URL), "the address of the YouTube Terms of Service");
    assert.match(text, /YouTube API Services/);
  }
  for (const document of [PRIVACY.en, PRIVACY.ar, PRIVACY.es]) {
    const text = fullText(document);
    assert.ok(text.includes(GOOGLE_PRIVACY_URL), "the address of the Google Privacy Policy");
    assert.match(text, /YouTube API Services/);
  }
});

test("the Spanish documents keep the promises of the English ones: one-time, no renewal, no refunds, no selling", () => {
  const terms = fullText(TERMS.es);
  assert.match(terms, /compra única/);
  assert.match(terms, /No se renueva automáticamente/);
  assert.match(terms, /no ofrece reembolsos/);
  assert.match(terms, /activaremos los días que pagaste/);
  assert.match(terms, /leyes de Irak/);
  assert.match(terms, /menos de 18 años/);
  assert.match(terms, /no se puede revertir con un contracargo/);
  assert.match(terms, /dinares iraquíes/);

  const privacy = fullText(PRIVACY.es);
  assert.match(privacy, /No vendemos tus datos personales/);
  assert.match(privacy, /nunca pasan por nuestros servidores/);
  assert.match(privacy, /una cookie que dura una hora/);
  assert.match(privacy, /No pedimos a YouTube ninguna información sobre ti/);
});

test("splitLegalLinks: the support address and the two YouTube-rule addresses become links, the rest stays text", () => {
  assert.deepEqual(splitLegalLinks("Nothing to link."), [{ text: "Nothing to link." }]);
  assert.deepEqual(splitLegalLinks(`Write to ${SUPPORT_EMAIL}.`), [
    { text: "Write to " },
    { text: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
    { text: "." },
  ]);
  assert.deepEqual(splitLegalLinks(`(${YOUTUBE_TERMS_URL}) and ${GOOGLE_PRIVACY_URL}`), [
    { text: "(" },
    { text: YOUTUBE_TERMS_URL, href: YOUTUBE_TERMS_URL },
    { text: ") and " },
    { text: GOOGLE_PRIVACY_URL, href: GOOGLE_PRIVACY_URL },
  ]);
});
