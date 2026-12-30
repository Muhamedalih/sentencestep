import type { SupportLocale } from "@/lib/i18n/locales";

import type { StopReason } from "./stop-reasons";

/**
 * The words of the small additions around Binance Pay (permission binanceClarity, the approved
 * mock-up reports/binance-page-four-changes-2026-12-30.html; the line before the press is in need.ts): the way
 * out by card, the QR code on a laptop, and "what stopped you?". In Arabic the Latin runs are isolated
 * (LRI … PDI) so "7 USDT" and "$7" keep their own order.
 */
export interface BinanceClarityStrings {
  cardTitle: string;
  /** With {price} and {days} (already a phrase: "195 days"). */
  cardLine: string;
  cardButton: string;
  qrTitle: string;
  qrBody: string;
  askTitle: string;
  askBody: string;
  answers: Readonly<Record<StopReason, string>>;
  skip: string;
  /** Over the same answers in the reminder email. */
  emailAsk: string;
  /** The page an answer in the email opens. */
  thanksTitle: string;
  thanksBody: string;
  thanksLink: string;
  badLink: string;
}

const ar: BinanceClarityStrings = {
  cardTitle: "ليس لديك \u2066USDT\u2069؟",
  cardLine: "بالبطاقة: \u2066{price}\u2069 لمدة {days}",
  cardButton: "ادفع بالبطاقة",
  qrTitle: "أسهل: افتحها على هاتفك",
  qrBody: "امسح الرمز، وانسخ من هناك مباشرة.",
  askTitle: "ما الذي أوقفك؟",
  askBody: "ضغطة واحدة تساعدنا على إصلاحه",
  answers: {
    no_account: "ليس لدي حساب باينانس",
    no_usdt: "لدي حساب، لكن ليس فيه \u2066USDT\u2069",
    steps_unclear: "خطوات التحويل غير واضحة",
    not_trusted: "لم أطمئن للدفع بهذه الطريقة",
    just_looking: "كنت أستطلع فقط",
  },
  skip: "تخطٍّ",
  emailAsk: "توقفت عند خطوة؟ اضغط ما أوقفك:",
  thanksTitle: "شكراً، وصلنا جوابك",
  thanksBody: "سنستخدمه لتحسين صفحة الدفع.",
  thanksLink: "العودة إلى صفحة الترقية",
  badLink: "هذا الرابط غير صالح.",
};

const en: BinanceClarityStrings = {
  cardTitle: "No USDT?",
  cardLine: "By card: {price} for {days}",
  cardButton: "Pay by card",
  qrTitle: "Easier: open it on your phone",
  qrBody: "Scan the code and copy from there.",
  askTitle: "What stopped you?",
  askBody: "One tap helps us fix it",
  answers: {
    no_account: "I don't have a Binance account",
    no_usdt: "I have an account, but no USDT in it",
    steps_unclear: "The transfer steps aren't clear",
    not_trusted: "I didn't feel safe paying this way",
    just_looking: "I was only looking",
  },
  skip: "Skip",
  emailAsk: "Stuck on a step? Tap what stopped you:",
  thanksTitle: "Thanks, we got your answer",
  thanksBody: "We'll use it to improve the payment page.",
  thanksLink: "Back to the upgrade page",
  badLink: "This link isn't valid.",
};

const es: BinanceClarityStrings = {
  cardTitle: "¿No tienes USDT?",
  cardLine: "Con tarjeta: {price} por {days}",
  cardButton: "Pagar con tarjeta",
  qrTitle: "Más fácil: ábrela en tu móvil",
  qrBody: "Escanea el código y copia desde allí.",
  askTitle: "¿Qué te detuvo?",
  askBody: "Un toque nos ayuda a arreglarlo",
  answers: {
    no_account: "No tengo cuenta de Binance",
    no_usdt: "Tengo cuenta, pero sin USDT",
    steps_unclear: "Los pasos de la transferencia no están claros",
    not_trusted: "No me dio confianza pagar así",
    just_looking: "Solo estaba mirando",
  },
  skip: "Omitir",
  emailAsk: "¿Te quedaste en algún paso? Toca lo que te detuvo:",
  thanksTitle: "Gracias, recibimos tu respuesta",
  thanksBody: "La usaremos para mejorar la página de pago.",
  thanksLink: "Volver a la página de Premium",
  badLink: "Este enlace no es válido.",
};

const tr: BinanceClarityStrings = {
  cardTitle: "USDT yok mu?",
  cardLine: "Kartla: {days} için {price}",
  cardButton: "Kartla öde",
  qrTitle: "Daha kolay: telefonunda aç",
  qrBody: "Kodu tara, oradan kopyala.",
  askTitle: "Seni ne durdurdu?",
  askBody: "Tek dokunuş düzeltmemize yardım eder",
  answers: {
    no_account: "Binance hesabım yok",
    no_usdt: "Hesabım var ama içinde USDT yok",
    steps_unclear: "Transfer adımları açık değil",
    not_trusted: "Bu şekilde ödemek güven vermedi",
    just_looking: "Sadece bakıyordum",
  },
  skip: "Geç",
  emailAsk: "Bir adımda mı takıldınız? Sizi durduran seçeneğe dokunun:",
  thanksTitle: "Teşekkürler, yanıtınız ulaştı",
  thanksBody: "Ödeme sayfasını iyileştirmek için kullanacağız.",
  thanksLink: "Yükseltme sayfasına dön",
  badLink: "Bu bağlantı geçerli değil.",
};

export function binanceClarityStrings(
  locale: SupportLocale | "en" | null | undefined,
): BinanceClarityStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}
