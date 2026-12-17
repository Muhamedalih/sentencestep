import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words of the simpler order pages (permission payPagesSimple, the approved mock-up
 * reports/payment-pages-simple-2026-12-17.html): one card with the steps only. Vodafone Cash is
 * shown only in Egypt, so its lines are in Arabic and English; Binance's in all four languages.
 */
export interface SimplePayStrings {
  /** "Pay {amount} {unit}". */
  title: string;
  /** Under the title, laptop and phone. With {days}. */
  egyptSub: string;
  egyptSubPhone: string;
  /** With {days} and {path}. */
  binanceSub: string;
  /** Step 1 done, phone wording. With {phone}. */
  fromPhone: string;
  /** With {amount}. */
  egyptSend: string;
  /** Under the wallet. With {code}. */
  egyptAlt: string;
  qrTitle: string;
  qrBody: string;
  dialLabel: string;
  /** Under the dial button. With {wallet} (a copy link follows). */
  dialHint: string;
  waitEgypt: string;
  waitBinance: string;
  waitAuto: string;
  waitManual: string;
  noPin: string;
  noPinPhone: string;
  noSecrets: string;
  notActive: string;
  reportLink: string;
  /** With {amount}. */
  binanceAmount: string;
  binanceNote: string;
}

const ar: SimplePayStrings = {
  title: "ادفع {amount} {unit}",
  egyptSub: "{days} يوماً من Premium · دفعة واحدة، بلا تجديد",
  egyptSubPhone: "{days} يوماً من Premium · بلا تجديد",
  binanceSub: "{days} يوماً من Premium · من {path}",
  fromPhone: "من {phone}",
  egyptSend: "حوّل {amount} جنيه إلى هذه المحفظة",
  egyptAlt: "من تطبيق «أنا فودافون»، أو اطلب من هاتفك {code}",
  qrTitle: "أسهل: افتحها على هاتفك",
  qrBody: "امسح الرمز، وستجد زراً يحوّل بضغطة.",
  dialLabel: "حوّل بضغطة",
  dialHint: "ثم اكتب رقمك السري في شاشة الاتصال. أو حوّل يدوياً إلى {wallet}",
  waitEgypt: "ننتظر رسالة فودافون",
  waitBinance: "ننتظر تحويلك",
  waitAuto: "يتفعّل حسابك وحده",
  waitManual: "نراجعه ونفعّل حسابك",
  noPin: "لا نطلب رقمك السري أبداً",
  noPinPhone: "لا نطلب رقمك السري",
  noSecrets: "لا نطلب كلمة سر ولا بيانات بطاقة",
  notActive: "حوّلت ولم يتفعّل؟",
  reportLink: "ما زال لم يتفعّل؟ أخبرنا",
  binanceAmount: "المبلغ: {amount} USDT",
  binanceNote: "الملاحظة (ضرورية)",
};

const en: SimplePayStrings = {
  title: "Pay {amount} {unit}",
  egyptSub: "{days} days of Premium · one payment, no renewal",
  egyptSubPhone: "{days} days of Premium · no renewal",
  binanceSub: "{days} days of Premium · in {path}",
  fromPhone: "From {phone}",
  egyptSend: "Send {amount} EGP to this wallet",
  egyptAlt: "From the Ana Vodafone app, or dial {code} on your phone",
  qrTitle: "Easier: open it on your phone",
  qrBody: "Scan the code and you'll find a one-tap transfer button.",
  dialLabel: "Send in one tap",
  dialHint: "Then type your PIN on the call screen. Or send by hand to {wallet}",
  waitEgypt: "Waiting for Vodafone's message",
  waitBinance: "Waiting for your transfer",
  waitAuto: "your account activates by itself",
  waitManual: "we check it and activate your account",
  noPin: "We never ask for your PIN",
  noPinPhone: "We never ask for your PIN",
  noSecrets: "We never ask for a password or card details",
  notActive: "Sent it and nothing changed?",
  reportLink: "Still not active? Tell us",
  binanceAmount: "Amount: {amount} USDT",
  binanceNote: "Note (required)",
};

const es: SimplePayStrings = {
  ...en,
  title: "Paga {amount} {unit}",
  binanceSub: "{days} días de Premium · en {path}",
  waitBinance: "Esperando tu transferencia",
  waitAuto: "tu cuenta se activa sola",
  waitManual: "lo revisamos y activamos tu cuenta",
  noSecrets: "Nunca pedimos contraseñas ni datos de tarjeta",
  notActive: "¿Ya pagaste y no se activó?",
  reportLink: "¿Sigue sin activarse? Avísanos",
  binanceAmount: "Importe: {amount} USDT",
  binanceNote: "Nota (obligatoria)",
};

const tr: SimplePayStrings = {
  ...en,
  title: "{amount} {unit} öde",
  binanceSub: "{days} gün Premium · {path}",
  waitBinance: "Transferini bekliyoruz",
  waitAuto: "hesabın kendiliğinden açılır",
  waitManual: "kontrol edip hesabını açıyoruz",
  noSecrets: "Asla şifre ya da kart bilgisi istemeyiz",
  notActive: "Gönderdin ama açılmadı mı?",
  reportLink: "Hâlâ açılmadı mı? Bize yaz",
  binanceAmount: "Tutar: {amount} USDT",
  binanceNote: "Not (zorunlu)",
};

export function simplePayStrings(locale: SupportLocale | null | undefined): SimplePayStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}

/** Every language's strings, for the test that none is empty. */
export const ALL_SIMPLE_PAY_STRINGS = [ar, en, es, tr];
