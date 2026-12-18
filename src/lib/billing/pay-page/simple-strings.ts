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
  /** Short lines under the wallet (laptop). {amount} in the first. Bold parts are between ** marks. */
  egyptFacts: string[];
  /** One line under the dial button (phone). With {amount}. */
  egyptFactPhone: string;
  /** Under the Binance ID. With {name}. */
  binanceNameHint: string;
  binanceIdHint: string;
  /** With {amount}. */
  binanceAmountHint: string;
  binanceNoteHint: string;
  binanceNoteHintPhone: string;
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
  dialHint: "ثم اكتب رقمك السري في شاشة الاتصال. أو حوّل يدوياً من أي محفظة في مصر إلى {wallet}",
  waitEgypt: "ننتظر رسالة فودافون",
  waitBinance: "ننتظر تحويلك",
  waitAuto: "يتفعّل حسابك وحده خلال دقائق",
  waitManual: "نراجعه ونفعّل حسابك",
  noPin: "لا نطلب رقمك السري أبداً",
  noPinPhone: "لا نطلب رقمك السري",
  noSecrets: "لا نطلب كلمة سر ولا بيانات بطاقة",
  notActive: "حوّلت ولم يتفعّل؟",
  reportLink: "ما زال لم يتفعّل؟ أخبرنا",
  binanceAmount: "المبلغ: {amount}",
  binanceNote: "الملاحظة (ضرورية)",
  egyptFacts: [
    "حوّل **{amount} جنيه بالضبط** ومن رقمك أعلاه، حتى نعرف أنها دفعتك.",
    "تقدر تحوّل من **أي محفظة في مصر**: فودافون كاش، اتصالات كاش، أورنج كاش، وي باي.",
    "لا نأخذ نحن أي رسوم على التحويل.",
  ],
  egyptFactPhone: "{amount} جنيه بالضبط · لا نأخذ أي رسوم",
  binanceNameHint: "سيظهر لك اسم المستلم: {name}",
  binanceIdHint: "تحويل داخل باينانس: **بدون رسوم** ويصل فوراً.",
  binanceAmountHint: "اختر USDT، وأرسل {amount} بالضبط.",
  binanceNoteHint: "الصقها في خانة Note. بها نعرف أن التحويل منك، وبدونها يتأخر التفعيل.",
  binanceNoteHintPhone: "بدونها يتأخر التفعيل.",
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
  dialHint:
    "Then type your PIN on the call screen. Or send by hand from any wallet in Egypt to {wallet}",
  waitEgypt: "Waiting for Vodafone's message",
  waitBinance: "Waiting for your transfer",
  waitAuto: "your account activates by itself within minutes",
  waitManual: "we check it and activate your account",
  noPin: "We never ask for your PIN",
  noPinPhone: "We never ask for your PIN",
  noSecrets: "We never ask for a password or card details",
  notActive: "Sent it and nothing changed?",
  reportLink: "Still not active? Tell us",
  binanceAmount: "Amount: {amount}",
  binanceNote: "Note (required)",
  egyptFacts: [
    "Send **exactly {amount} EGP** from your number above, so we know it is your payment.",
    "You can send from **any wallet in Egypt**: Vodafone Cash, Etisalat Cash, Orange Cash, WE Pay.",
    "We take no fee on the transfer.",
  ],
  egyptFactPhone: "Exactly {amount} EGP · we take no fee",
  binanceNameHint: "Binance will show the name: {name}",
  binanceIdHint: "A transfer inside Binance: **no fee** and it arrives at once.",
  binanceAmountHint: "Choose USDT and send exactly {amount}.",
  binanceNoteHint:
    "Paste it in the Note field. It tells us the transfer is yours; without it activation is delayed.",
  binanceNoteHintPhone: "Without it activation is delayed.",
};

const es: SimplePayStrings = {
  ...en,
  title: "Paga {amount} {unit}",
  binanceSub: "{days} días de Premium · en {path}",
  waitBinance: "Esperando tu transferencia",
  waitAuto: "tu cuenta se activa sola en unos minutos",
  waitManual: "lo revisamos y activamos tu cuenta",
  noSecrets: "Nunca pedimos contraseñas ni datos de tarjeta",
  notActive: "¿Ya pagaste y no se activó?",
  reportLink: "¿Sigue sin activarse? Avísanos",
  binanceAmount: "Importe: {amount}",
  binanceNote: "Nota (obligatoria)",
  binanceNameHint: "Binance mostrará el nombre: {name}",
  binanceIdHint: "Una transferencia dentro de Binance: **sin comisión** y llega al instante.",
  binanceAmountHint: "Elige USDT y envía exactamente {amount}.",
  binanceNoteHint:
    "Pégala en el campo Note. Así sabemos que la transferencia es tuya; sin ella la activación se retrasa.",
  binanceNoteHintPhone: "Sin ella la activación se retrasa.",
};

const tr: SimplePayStrings = {
  ...en,
  title: "{amount} {unit} öde",
  binanceSub: "{days} gün Premium · {path}",
  waitBinance: "Transferini bekliyoruz",
  waitAuto: "hesabın birkaç dakika içinde kendiliğinden açılır",
  waitManual: "kontrol edip hesabını açıyoruz",
  noSecrets: "Asla şifre ya da kart bilgisi istemeyiz",
  notActive: "Gönderdin ama açılmadı mı?",
  reportLink: "Hâlâ açılmadı mı? Bize yaz",
  binanceAmount: "Tutar: {amount}",
  binanceNote: "Not (zorunlu)",
  binanceNameHint: "Binance şu adı gösterecek: {name}",
  binanceIdHint: "Binance içi transfer: **komisyonsuz** ve anında ulaşır.",
  binanceAmountHint: "USDT seç ve tam {amount} gönder.",
  binanceNoteHint:
    "Note alanına yapıştır. Transferin senden geldiğini böyle anlarız; olmazsa açılış gecikir.",
  binanceNoteHintPhone: "Olmazsa açılış gecikir.",
};

export function simplePayStrings(locale: SupportLocale | null | undefined): SimplePayStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}

/** Every language's strings, for the test that none is empty. */
export const ALL_SIMPLE_PAY_STRINGS = [ar, en, es, tr];
