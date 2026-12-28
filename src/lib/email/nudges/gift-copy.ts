import type { NudgeLanguage, UnsubscribeLinks } from "@/lib/email/nudges/copy";
import { nudgeFooter } from "@/lib/email/nudges/copy";
import {
  WHATSAPP_PHONE,
  WHATSAPP_PHONE_TEXT,
  WHATSAPP_URL,
} from "@/lib/email/nudges/owner-whatsapp";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

/**
 * The personal email to someone who opened a payment and did not finish it, in the owner's name and with
 * his WhatsApp number (text approved by him on 2026-12-24). In the learner's language, with the English
 * under it; an English reader gets the English alone. The gift it names is real: see
 * src/lib/billing/checkout-gift.ts, whose days (7 / 15 / 30) these lines must match.
 */
interface GiftCopy {
  subject: string;
  preview: string;
  heading: string;
  greeting: (name: string | null) => string;
  intro: string;
  help: string;
  giftTitle: string;
  gifts: readonly [plan: string, days: string][];
  ask: string;
  /** The one word they send, filled in for them by the link. */
  word: string;
  button: string;
  close: string;
  sender: string;
}

export const GIFT_COPY: Record<NudgeLanguage, GiftCopy> = {
  ar: {
    subject: "اشتراكك لم يكتمل، وهديتك بانتظارك 🎁",
    preview: "أخبرني أين توقفت، ونكمله معاً",
    heading: "اشتراكك لم يكتمل، وهديتك بانتظارك",
    greeting: (name) => (name ? `أهلاً ${name}،` : "أهلاً،"),
    intro:
      "أنا محمد علي من SentenceStep. لاحظت أنك بدأت الاشتراك في Premium ولم يكتمل الدفع، فأحببت أن أكتب لك بنفسي.",
    help: "أحياناً يكون السبب البطاقة أو البنك، وأحياناً مجرد سؤال لم يجد جواباً. مهما كان السبب، يسعدني أن أساعدك.",
    giftTitle: "وهذه هديتنا لك عند إكمال اشتراكك:",
    gifts: [
      ["شهر واحد", "7 أيام هدية"],
      ["3 أشهر", "15 يوماً هدية"],
      ["6 أشهر", "30 يوماً هدية"],
    ],
    ask: "راسلني على واتساب بكلمة «هدية»، ونكمل الاشتراك معاً خطوة بخطوة:",
    word: "هدية",
    button: "راسلني على واتساب",
    close:
      "الدفع مرة واحدة، بلا تجديد تلقائي. وإن لم يكن الوقت مناسباً الآن، فلا بأس، تقدّمك محفوظ.",
    sender: "محمد علي",
  },
  es: {
    subject: "Tu suscripción quedó a medias y tu regalo te espera 🎁",
    preview: "Dime dónde te quedaste y la terminamos juntos",
    heading: "Tu suscripción quedó a medias y tu regalo te espera",
    greeting: (name) => (name ? `Hola ${name},` : "Hola,"),
    intro:
      "Soy Mohammed Ali, de SentenceStep. Vi que empezaste a suscribirte a Premium y el pago no se completó, así que quise escribirte yo mismo.",
    help: "A veces es la tarjeta o el banco, y a veces solo una pregunta sin respuesta. Sea lo que sea, con gusto te ayudo.",
    giftTitle: "Nuestro regalo al completar tu suscripción:",
    gifts: [
      ["1 mes", "7 días de regalo"],
      ["3 meses", "15 días de regalo"],
      ["6 meses", "30 días de regalo"],
    ],
    ask: "Escríbeme «regalo» por WhatsApp y la terminamos juntos, paso a paso:",
    word: "regalo",
    button: "Escríbeme por WhatsApp",
    close:
      "Un solo pago, sin renovación automática. Si ahora no es buen momento, no pasa nada: tu progreso está guardado.",
    sender: "Mohammed Ali",
  },
  tr: {
    subject: "Aboneliğiniz tamamlanmadı, hediyeniz sizi bekliyor 🎁",
    preview: "Nerede kaldığınızı yazın, birlikte tamamlayalım",
    heading: "Aboneliğiniz tamamlanmadı, hediyeniz sizi bekliyor",
    greeting: (name) => (name ? `Merhaba ${name},` : "Merhaba,"),
    intro:
      "Ben SentenceStep'ten Mohammed Ali. Premium aboneliğine başladığınızı ama ödemenin tamamlanmadığını gördüm ve size kendim yazmak istedim.",
    help: "Bazen sorun kart ya da bankadır, bazen de yanıtsız kalan bir sorudur. Sebep ne olursa olsun, yardımcı olmaktan memnuniyet duyarım.",
    giftTitle: "Aboneliğinizi tamamladığınızda hediyemiz:",
    gifts: [
      ["1 ay", "7 gün hediye"],
      ["3 ay", "15 gün hediye"],
      ["6 ay", "30 gün hediye"],
    ],
    ask: "WhatsApp'tan bana «hediye» yazın, adım adım birlikte tamamlayalım:",
    word: "hediye",
    button: "WhatsApp'tan yazın",
    close:
      "Tek ödeme, otomatik yenileme yok. Şu an uygun değilse sorun değil, ilerlemeniz kayıtlı.",
    sender: "Mohammed Ali",
  },
  en: {
    subject: "Your subscription isn't finished, and your gift is waiting 🎁",
    preview: "Tell me where you stopped and we'll finish it together",
    heading: "Your subscription isn't finished, and your gift is waiting",
    greeting: (name) => (name ? `Hi ${name},` : "Hi,"),
    intro:
      "I'm Mohammed Ali from SentenceStep. I noticed you started a Premium subscription but the payment didn't go through, so I wanted to write to you myself.",
    help: "Sometimes it's the card or the bank. Sometimes it's just an unanswered question. Whatever it was, I'm happy to help.",
    giftTitle: "Our gift when you complete your subscription:",
    gifts: [
      ["1 month", "7 days free"],
      ["3 months", "15 days free"],
      ["6 months", "30 days free"],
    ],
    ask: 'Send me the word "gift" on WhatsApp and we\'ll finish it together, step by step:',
    word: "gift",
    button: "Message me on WhatsApp",
    close:
      "One payment, no auto-renewal. If now isn't the right time, that's fine. Your progress is saved.",
    sender: "Mohammed Ali",
  },
};

const whatsappUrl = (word: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(word)}`;

function blockHtml(language: NudgeLanguage, name: string | null): string {
  const c = GIFT_COPY[language];
  const rtl = language === "ar";
  const p = (html: string, margin = 12) => `<p style="margin:0 0 ${margin}px 0;">${html}</p>`;
  const url = escapeHtml(whatsappUrl(c.word));
  return `<div lang="${language}" dir="${rtl ? "rtl" : "ltr"}" style="text-align:${rtl ? "right" : "left"};">
    ${p(escapeHtml(c.greeting(name)))}
    ${p(escapeHtml(c.intro))}
    ${p(escapeHtml(c.help))}
    ${p(`<strong>${escapeHtml(c.giftTitle)}</strong>`, 6)}
    ${p(c.gifts.map(([plan, days]) => `🎁 ${escapeHtml(plan)}: <strong>${escapeHtml(days)}</strong>`).join("<br />"), 16)}
    ${p(escapeHtml(c.ask))}
    ${p(`<a href="${url}" style="display:inline-block;background-color:#5b45e0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 24px;border-radius:10px;">${escapeHtml(c.button)}</a>`, 8)}
    ${p(`<a href="${url}" style="color:#1a1a2e;text-decoration:none;font-weight:600;"><span dir="ltr">${WHATSAPP_PHONE}</span></a>`, 16)}
    ${p(escapeHtml(c.close))}
    ${p(`${escapeHtml(c.sender)}<br />SentenceStep`, 0)}
    </div>`;
}

function blockText(language: NudgeLanguage, name: string | null): string {
  const c = GIFT_COPY[language];
  return [
    c.greeting(name),
    c.intro,
    c.help,
    [c.giftTitle, ...c.gifts.map(([plan, days]) => `🎁 ${plan}: ${days}`)].join("\n"),
    c.ask,
    `${WHATSAPP_PHONE_TEXT}\n${whatsappUrl(c.word)}`,
    c.close,
    `${c.sender}\nSentenceStep`,
  ].join("\n\n");
}

export function checkoutGiftEmail(input: {
  origin: string;
  displayName: string | null;
  language: NudgeLanguage;
  unsubscribe?: UnsubscribeLinks | null;
}): EmailContent {
  const { language, displayName, unsubscribe } = input;
  const c = GIFT_COPY[language];
  const footer = nudgeFooter(language, input.origin, unsubscribe);
  const withEnglish = language !== "en";
  return {
    subject: c.subject,
    html: renderEmailLayout({
      previewText: c.preview,
      heading: c.heading,
      bodyHtml:
        blockHtml(language, displayName) +
        (withEnglish
          ? `<hr style="border:0;border-top:1px solid #e5e5ef;margin:28px 0;" />${blockHtml("en", displayName)}`
          : ""),
      unsubscribeUrl: footer.url,
      lang: language,
      preferences: { text: footer.text, linkLabel: footer.label },
    }),
    text: [
      blockText(language, displayName),
      ...(withEnglish ? ["---", blockText("en", displayName)] : []),
      `${footer.text} ${footer.label}: ${footer.url}`,
    ].join("\n\n"),
    ...(unsubscribe ? { headers: unsubscribe.headers } : {}),
  };
}
