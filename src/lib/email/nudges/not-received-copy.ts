import type { NudgeLanguage } from "@/lib/email/nudges/copy";
import { GIFT_COPY } from "@/lib/email/nudges/gift-copy";
import type { PaidClaimMethod } from "@/lib/email/nudges/not-received-select";
import {
  WHATSAPP_PHONE,
  WHATSAPP_PHONE_TEXT,
  WHATSAPP_URL,
} from "@/lib/email/nudges/owner-whatsapp";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

/**
 * The email to someone who told us they paid (Vodafone Cash or Binance Pay) while no transfer reached us.
 * It says so plainly without calling anyone a liar: most of them believe the transfer went through. It
 * tells them how to check, and gives the owner's WhatsApp number if the money did leave their account.
 * It carries the same gift days as the unfinished-payment email (gift-copy.ts), when they are still open to
 * this learner. An answer to their own message about a payment, so it has no unsubscribe link.
 */
interface NotReceivedCopy {
  subject: string;
  preview: string;
  heading: string;
  greeting: (name: string | null) => string;
  method: Record<PaidClaimMethod, string>;
  amount: Record<PaidClaimMethod, (amount: number) => string>;
  intro: (amount: string, method: string) => string;
  meaning: string;
  checkTitle: string;
  checks: Record<PaidClaimMethod, readonly string[]>;
  notTaken: string;
  payAgain: string;
  taken: string;
  /** Filled in for them by the WhatsApp link, so the owner sees at once which order it is. */
  message: (method: string, reference: string) => string;
  button: string;
  sender: string;
  footer: string;
}

export const NOT_RECEIVED_COPY: Record<NudgeLanguage, NotReceivedCopy> = {
  ar: {
    subject: "لم يصلنا مبلغ اشتراكك",
    preview: "راجعنا التحويلات ولم نجد المبلغ. تأكد من أمرين بسيطين",
    heading: "لم يصلنا مبلغ اشتراكك",
    greeting: (name) => (name ? `أهلاً ${name}،` : "أهلاً،"),
    method: { vodafone: "فودافون كاش", binance: "باينانس" },
    amount: { vodafone: (n) => `${n} جنيه`, binance: (n) => `${n} USDT` },
    intro: (amount, method) =>
      `أنا محمد علي من SentenceStep. أخبرتنا أنك دفعت ${amount} عبر ${method}، لكننا راجعنا التحويلات الواصلة إلينا ولم نجد هذا المبلغ.`,
    meaning: "يبدو أن هناك التباساً وأن التحويل لم يكتمل، ولهذا لم يُفعَّل Premium في حسابك.",
    checkTitle: "تأكد من أمرين:",
    checks: {
      vodafone: [
        "افتح سجل العمليات في فودافون كاش، وتأكد أن التحويل ناجح وأن المبلغ خُصم من رصيدك.",
        "تأكد أن الرقم الذي حوّلت إليه هو نفسه الرقم الموجود في صفحة الدفع.",
      ],
      binance: [
        "افتح سجل Pay في باينانس، وتأكد أن التحويل مكتمل وأن المبلغ خُصم من رصيدك.",
        "تأكد أن معرّف باينانس الذي حوّلت إليه هو نفسه الموجود في صفحة الدفع، وأنك كتبت رمز الطلب في الملاحظة.",
      ],
    },
    notTaken: "إذا لم يُخصم المبلغ، فالدفع لم يتم، ويمكنك إكماله من هنا:",
    payAgain: "صفحة الاشتراك",
    taken:
      "إذا خُصم المبلغ أو واجهتك أي مشكلة، فلا تدفع مرة أخرى. راسلني على واتساب مع صورة التحويل، وسأحلها معك:",
    message: (method, reference) =>
      `مرحباً، دفعت عبر ${method} ولم يُفعَّل اشتراكي. رقم الطلب: ${reference}`,
    button: "راسلني على واتساب",
    sender: "محمد علي",
    footer: "وصلتك هذه الرسالة لأنك أخبرتنا أنك دفعت في SentenceStep.",
  },
  es: {
    subject: "No hemos recibido el pago de tu suscripción",
    preview: "Revisamos las transferencias y no lo encontramos. Comprueba dos cosas",
    heading: "No hemos recibido el pago de tu suscripción",
    greeting: (name) => (name ? `Hola ${name},` : "Hola,"),
    method: { vodafone: "Vodafone Cash", binance: "Binance" },
    amount: { vodafone: (n) => `${n} EGP`, binance: (n) => `${n} USDT` },
    intro: (amount, method) =>
      `Soy Mohammed Ali, de SentenceStep. Nos dijiste que pagaste ${amount} con ${method}, pero revisamos las transferencias recibidas y no encontramos ese importe.`,
    meaning:
      "Parece que hubo una confusión y la transferencia no se completó. Por eso Premium no está activo en tu cuenta.",
    checkTitle: "Comprueba dos cosas:",
    checks: {
      vodafone: [
        "Abre el historial de Vodafone Cash y confirma que la transferencia se completó y que el importe salió de tu saldo.",
        "Confirma que el número al que enviaste es el mismo que aparece en la página de pago.",
      ],
      binance: [
        "Abre el historial de Pay en Binance y confirma que la transferencia se completó y que el importe salió de tu saldo.",
        "Confirma que el Binance ID al que enviaste es el de la página de pago y que escribiste el código del pedido en la nota.",
      ],
    },
    notTaken: "Si el importe no salió de tu saldo, el pago no se hizo. Puedes completarlo aquí:",
    payAgain: "Página de suscripción",
    taken:
      "Si el importe sí salió, o tienes cualquier problema, no pagues otra vez. Escríbeme por WhatsApp con una captura de la transferencia y lo resolvemos:",
    message: (method, reference) =>
      `Hola, pagué con ${method} y mi suscripción no está activa. Pedido: ${reference}`,
    button: "Escríbeme por WhatsApp",
    sender: "Mohammed Ali",
    footer: "Recibes este mensaje porque nos dijiste que pagaste en SentenceStep.",
  },
  tr: {
    subject: "Abonelik ödemeniz bize ulaşmadı",
    preview: "Gelen transferlere baktık, tutarı bulamadık. İki şeyi kontrol edin",
    heading: "Abonelik ödemeniz bize ulaşmadı",
    greeting: (name) => (name ? `Merhaba ${name},` : "Merhaba,"),
    method: { vodafone: "Vodafone Cash", binance: "Binance" },
    amount: { vodafone: (n) => `${n} EGP`, binance: (n) => `${n} USDT` },
    intro: (amount, method) =>
      `Ben SentenceStep'ten Mohammed Ali. ${method} ile ${amount} ödediğinizi bildirdiniz, ancak bize gelen transferleri kontrol ettik ve bu tutarı bulamadık.`,
    meaning:
      "Bir karışıklık olmuş ve transfer tamamlanmamış görünüyor. Bu yüzden hesabınızda Premium açılmadı.",
    checkTitle: "İki şeyi kontrol edin:",
    checks: {
      vodafone: [
        "Vodafone Cash işlem geçmişini açın; transferin başarılı olduğundan ve tutarın bakiyenizden düştüğünden emin olun.",
        "Gönderdiğiniz numaranın ödeme sayfasındaki numarayla aynı olduğundan emin olun.",
      ],
      binance: [
        "Binance'te Pay geçmişini açın; transferin tamamlandığından ve tutarın bakiyenizden düştüğünden emin olun.",
        "Gönderdiğiniz Binance ID'nin ödeme sayfasındakiyle aynı olduğundan ve nota sipariş kodunu yazdığınızdan emin olun.",
      ],
    },
    notTaken: "Tutar bakiyenizden düşmediyse ödeme yapılmamıştır. Buradan tamamlayabilirsiniz:",
    payAgain: "Abonelik sayfası",
    taken:
      "Tutar düştüyse veya bir sorun yaşıyorsanız tekrar ödeme yapmayın. Transferin ekran görüntüsüyle bana WhatsApp'tan yazın, birlikte çözelim:",
    message: (method, reference) =>
      `Merhaba, ${method} ile ödedim ama aboneliğim açılmadı. Sipariş: ${reference}`,
    button: "WhatsApp'tan yazın",
    sender: "Mohammed Ali",
    footer: "Bu mesajı, SentenceStep'te ödeme yaptığınızı bildirdiğiniz için aldınız.",
  },
  en: {
    subject: "We haven't received your payment",
    preview: "We checked our incoming transfers and couldn't find it. Please check two things",
    heading: "We haven't received your payment",
    greeting: (name) => (name ? `Hi ${name},` : "Hi,"),
    method: { vodafone: "Vodafone Cash", binance: "Binance" },
    amount: { vodafone: (n) => `${n} EGP`, binance: (n) => `${n} USDT` },
    intro: (amount, method) =>
      `I'm Mohammed Ali from SentenceStep. You told us you paid ${amount} with ${method}, but we checked our incoming transfers and couldn't find that amount.`,
    meaning:
      "It looks like there was a mix-up and the transfer didn't go through, so Premium isn't active on your account.",
    checkTitle: "Please check two things:",
    checks: {
      vodafone: [
        "Open your Vodafone Cash history and make sure the transfer succeeded and the amount left your balance.",
        "Make sure the number you sent to is the one shown on the payment page.",
      ],
      binance: [
        "Open your Pay history in Binance and make sure the transfer is completed and the amount left your balance.",
        "Make sure the Binance ID you sent to is the one on the payment page, and that you wrote the order code in the note.",
      ],
    },
    notTaken:
      "If the amount didn't leave your balance, the payment wasn't made. You can finish it here:",
    payAgain: "Subscription page",
    taken:
      "If the amount did leave your balance, or anything went wrong, please don't pay again. Message me on WhatsApp with a screenshot of the transfer and I'll sort it out with you:",
    message: (method, reference) =>
      `Hi, I paid with ${method} and my subscription isn't active. Order: ${reference}`,
    button: "Message me on WhatsApp",
    sender: "Mohammed Ali",
    footer: "You're receiving this because you told us you paid on SentenceStep.",
  },
};

export interface NotReceivedEmailInput {
  origin: string;
  displayName: string | null;
  language: NudgeLanguage;
  method: PaidClaimMethod;
  /** What the order costs, in its own currency. */
  amount: number;
  reference: string;
  /** The checkout gift (7 / 15 / 30 days) is promised to this learner and not used yet. */
  gift: boolean;
}

function parts(input: NotReceivedEmailInput, language: NudgeLanguage) {
  const c = NOT_RECEIVED_COPY[language];
  const method = c.method[input.method];
  return {
    c,
    intro: c.intro(c.amount[input.method](input.amount), method),
    checks: c.checks[input.method],
    whatsapp: `${WHATSAPP_URL}?text=${encodeURIComponent(c.message(method, input.reference))}`,
    upgrade: `${input.origin}/upgrade`,
  };
}

function blockHtml(input: NotReceivedEmailInput, language: NudgeLanguage): string {
  const { c, intro, checks, whatsapp, upgrade } = parts(input, language);
  const gift = GIFT_COPY[language];
  const rtl = language === "ar";
  const p = (html: string, margin = 12) => `<p style="margin:0 0 ${margin}px 0;">${html}</p>`;
  const url = escapeHtml(whatsapp);
  return `<div lang="${language}" dir="${rtl ? "rtl" : "ltr"}" style="text-align:${rtl ? "right" : "left"};">
    ${p(escapeHtml(c.greeting(input.displayName)))}
    ${p(escapeHtml(intro))}
    ${p(escapeHtml(c.meaning))}
    ${p(`<strong>${escapeHtml(c.checkTitle)}</strong>`, 6)}
    ${checks.map((line, i) => p(`${i + 1}. ${escapeHtml(line)}`, i === checks.length - 1 ? 16 : 6)).join("")}
    ${p(`${escapeHtml(c.notTaken)} <a href="${escapeHtml(upgrade)}" style="color:#5b45e0;">${escapeHtml(c.payAgain)}</a>`)}
    ${
      input.gift
        ? p(`<strong>${escapeHtml(gift.giftTitle)}</strong>`, 6) +
          p(
            gift.gifts
              .map(([plan, days]) => `🎁 ${escapeHtml(plan)}: <strong>${escapeHtml(days)}</strong>`)
              .join("<br />"),
            16,
          )
        : ""
    }
    ${p(escapeHtml(c.taken))}
    ${p(`<a href="${url}" style="display:inline-block;background-color:#5b45e0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 24px;border-radius:10px;">${escapeHtml(c.button)}</a>`, 8)}
    ${p(`<a href="${url}" style="color:#1a1a2e;text-decoration:none;font-weight:600;"><span dir="ltr">${WHATSAPP_PHONE}</span></a>`, 16)}
    ${p(`${escapeHtml(c.sender)}<br />SentenceStep`, 0)}
    </div>`;
}

function blockText(input: NotReceivedEmailInput, language: NudgeLanguage): string {
  const { c, intro, checks, whatsapp, upgrade } = parts(input, language);
  const gift = GIFT_COPY[language];
  return [
    c.greeting(input.displayName),
    intro,
    c.meaning,
    [c.checkTitle, ...checks.map((line, i) => `${i + 1}. ${line}`)].join("\n"),
    `${c.notTaken}\n${upgrade}`,
    ...(input.gift
      ? [[gift.giftTitle, ...gift.gifts.map(([plan, days]) => `🎁 ${plan}: ${days}`)].join("\n")]
      : []),
    `${c.taken}\n${WHATSAPP_PHONE_TEXT}\n${whatsapp}`,
    `${c.sender}\nSentenceStep`,
  ].join("\n\n");
}

/** In the learner's language, with the English under it; an English reader gets the English alone. */
export function paymentNotReceivedEmail(input: NotReceivedEmailInput): EmailContent {
  const { language } = input;
  const c = NOT_RECEIVED_COPY[language];
  const withEnglish = language !== "en";
  return {
    subject: c.subject,
    html: renderEmailLayout({
      previewText: c.preview,
      heading: c.heading,
      bodyHtml:
        blockHtml(input, language) +
        (withEnglish
          ? `<hr style="border:0;border-top:1px solid #e5e5ef;margin:28px 0;" />${blockHtml(input, "en")}`
          : ""),
      lang: language,
      footerNote: c.footer,
    }),
    text: [
      blockText(input, language),
      ...(withEnglish ? ["---", blockText(input, "en")] : []),
      c.footer,
    ].join("\n\n"),
  };
}
