import { binanceClarityStrings } from "@/lib/billing/binance/clarity-strings";
import { STOP_REASONS } from "@/lib/billing/binance/stop-reasons";
import type { StopReason } from "@/lib/billing/binance/stop-reasons";
import type { PlanId } from "@/lib/billing/plans";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

/**
 * The nudge emails, written once per language the learner can have (profiles.preferred_language
 * is ar, es or tr; English is the fallback): a one-time "your next lesson is ready" a day after a
 * new learner went quiet, a weekly "your lesson is waiting" for a learner who has been away a few
 * days, and a short "your plan is one step away" for someone who opened checkout and did not pay
 * (never for a declined payment: those learners are written to personally).
 *
 * Everything in them is true on the day it is sent: the offer line is added only while an offer
 * runs (with that plan's own number of days), and there is no countdown, no scarcity and no promise
 * about refunds.
 * Dynamic values are escaped here; the text version is the same words without markup.
 */
export type NudgeLanguage = "ar" | "es" | "tr" | "en";

export function nudgeLanguage(value: string | null | undefined): NudgeLanguage {
  return value === "ar" || value === "es" || value === "tr" ? value : "en";
}

interface Common {
  greeting: (name: string | null) => string;
  footerText: string;
  footerLink: string;
  /** The footer link when the email carries a one-click unsubscribe link. */
  unsubscribeLink: string;
}

interface Reminder {
  subject: string;
  preview: string;
  heading: string;
  body: string;
  offer: string;
  offerLink: string;
  cta: string;
}

/** The signed one-click unsubscribe link of one learner and the headers that go with it (see unsubscribe-token.ts). */
export interface UnsubscribeLinks {
  pageUrl: string;
  headers: Record<string, string>;
}

interface DayOne {
  subject: string;
  preview: string;
  heading: string;
  body: string;
  cta: string;
}

/**
 * The other way to pay offered to someone whose checkout stalled (see checkoutHelpFor in select.ts):
 * Vodafone Cash for a learner in Egypt (with the plan's price in whole Egyptian pounds when it is
 * known), Binance Pay for everyone else.
 */
export type CheckoutHelp = { method: "vodafone"; egp: number | null } | { method: "binance" };

/** The wording of a "your payment did not complete" email (the stalled-checkout variant of the reminder). */
interface CheckoutHelpCopy {
  subjectVodafone: string;
  subjectBinance: string;
  preview: string;
  heading: string;
  lead: string;
  vodafone: (egp: number | null) => string;
  binance: string;
  reply: string;
  cta: string;
}

/** The reminder to someone who opened checkout and did not pay: short, about THEIR plan, in their language. */
interface Checkout {
  planLabel: Record<PlanId, string>;
  subjectOffer: (plan: string, days: number) => string;
  subjectPlain: (plan: string) => string;
  subjectGeneric: string;
  preview: string;
  heading: string;
  picked: (plan: string, price: string) => string;
  offerDays: (days: number) => string;
  offerGeneric: string;
  unlocked: string;
  terms: string;
  cta: string;
}

const COMMON: Record<NudgeLanguage, Common> = {
  ar: {
    greeting: (name) => (name ? `أهلاً ${name}،` : "أهلاً،"),
    footerText: "وصلتك هذه الرسالة لأن لديك حساباً في SentenceStep.",
    footerLink: "إدارة تفضيلات البريد",
    unsubscribeLink: "إلغاء الاشتراك من هذه الرسائل",
  },
  es: {
    greeting: (name) => (name ? `Hola ${name},` : "Hola,"),
    footerText: "Recibes este mensaje porque tienes una cuenta de SentenceStep.",
    footerLink: "Gestionar preferencias de correo",
    unsubscribeLink: "Darme de baja de estos mensajes",
  },
  tr: {
    greeting: (name) => (name ? `Merhaba ${name},` : "Merhaba,"),
    footerText: "Bu iletiyi SentenceStep hesabınız olduğu için alıyorsunuz.",
    footerLink: "E-posta tercihlerini yönet",
    unsubscribeLink: "Bu iletilerden çık",
  },
  en: {
    greeting: (name) => (name ? `Hi ${name},` : "Hi,"),
    footerText: "You're receiving this because of your SentenceStep account.",
    footerLink: "Manage email preferences",
    unsubscribeLink: "Unsubscribe from these emails",
  },
};

const DAY_ONE: Record<NudgeLanguage, DayOne> = {
  ar: {
    subject: "درسك التالي بانتظارك في SentenceStep",
    preview: "بضع دقائق اليوم تكفي لتكمل من حيث وقفت",
    heading: "درسك التالي جاهز",
    body: "بدأت تتعلم الإنجليزية معنا، ودرسك التالي جاهز. بضع دقائق اليوم تكفي لتكمل من حيث وقفت، وتقدّمك محفوظ.",
    cta: "كمّل درسك",
  },
  es: {
    subject: "Tu próxima lección de SentenceStep está lista",
    preview: "Con unos minutos hoy basta para seguir donde lo dejaste",
    heading: "Tu próxima lección está lista",
    body: "Empezaste a aprender inglés con nosotros y tu próxima lección te espera. Con unos minutos hoy basta para seguir donde lo dejaste, y tu progreso está guardado.",
    cta: "Continúa tu lección",
  },
  tr: {
    subject: "SentenceStep'te bir sonraki dersiniz hazır",
    preview: "Bugün birkaç dakika, kaldığınız yerden devam etmeye yeter",
    heading: "Bir sonraki dersiniz hazır",
    body: "Bizimle İngilizce öğrenmeye başladınız ve bir sonraki dersiniz hazır. Bugün birkaç dakika, kaldığınız yerden devam etmeye yeter; ilerlemeniz kayıtlı.",
    cta: "Derse devam edin",
  },
  en: {
    subject: "Your next SentenceStep lesson is ready",
    preview: "A few minutes today is enough to pick up where you left off",
    heading: "Your next lesson is ready",
    body: "You started learning English with us, and your next lesson is ready. A few minutes today is enough to pick up where you left off, and your progress is saved.",
    cta: "Continue your lesson",
  },
};

/** The one email a learner asked for on the lesson-ending screen ("remind me tomorrow"): honest that it is the only one, with nothing else in it. */
const SESSION_REMINDER: Record<NudgeLanguage, DayOne> = {
  ar: {
    subject: "جلسة الليلة بانتظارك، بضع دقائق فقط",
    preview: "طلبت أن نذكّرك، وهذه رسالة واحدة فقط",
    heading: "حان وقت جلسة اليوم",
    body: "طلبت أن نذكّرك الليلة. جملك وكلماتك بانتظارك، وبضع دقائق تكفي. هذه هي الرسالة الوحيدة، ولن نرسل غيرها إلا إن طلبت ذلك مرة أخرى.",
    cta: "ابدأ جلسة اليوم",
  },
  es: {
    subject: "Tu sesión de esta noche te espera: solo unos minutos",
    preview: "Pediste un recordatorio; este es el único mensaje",
    heading: "Es hora de tu sesión de hoy",
    body: "Pediste que te lo recordáramos esta noche. Tus frases y palabras te esperan, y bastan unos minutos. Este es el único mensaje: no enviaremos otro a menos que lo pidas de nuevo.",
    cta: "Empezar la sesión de hoy",
  },
  tr: {
    subject: "Bu akşamki oturumunuz sizi bekliyor: yalnızca birkaç dakika",
    preview: "Hatırlatma istediniz; bu tek mesaj",
    heading: "Bugünkü oturum zamanı",
    body: "Bu akşam hatırlatmamızı istediniz. Cümleleriniz ve kelimeleriniz sizi bekliyor, birkaç dakika yeter. Bu tek mesaj: siz yeniden istemedikçe başka göndermeyeceğiz.",
    cta: "Bugünkü oturuma başla",
  },
  en: {
    subject: "Tonight's session is waiting: just a few minutes",
    preview: "You asked for a reminder; this is the only message",
    heading: "Time for today's session",
    body: "You asked us to remind you tonight. Your sentences and words are waiting, and a few minutes is enough. This is the only message: we won't send another unless you ask again.",
    cta: "Start today's session",
  },
};

const REMINDER: Record<NudgeLanguage, Reminder> = {
  ar: {
    subject: "اشتقنا لك! درس اليوم ينتظرك",
    preview: "دقائق قليلة تكفي لتبقى إنجليزيتك تتقدّم",
    heading: "حان وقت درس اليوم",
    body: "مرّت أيام منذ آخر درس لك. دقائق قليلة اليوم تكفي لتكمل من حيث وقفت، وتقدّمك محفوظ.",
    offer: "وفي هذه الفترة عندنا أيام هدية إضافية مع أي باقة، لفترة محدودة.",
    offerLink: "شاهد العرض",
    cta: "كمّل درسك",
  },
  es: {
    subject: "Tu lección de hoy te está esperando",
    preview: "Unos minutos bastan para seguir avanzando en inglés",
    heading: "Es hora de tu lección de hoy",
    body: "Hace unos días que no practicas. Con unos minutos hoy puedes seguir donde lo dejaste, y tu progreso está guardado.",
    offer: "Además, ahora hay días de regalo extra con cualquier plan, por tiempo limitado.",
    offerLink: "Ver la oferta",
    cta: "Continúa tu lección",
  },
  tr: {
    subject: "Bugünkü dersiniz sizi bekliyor",
    preview: "Birkaç dakika İngilizcenizi ilerletmeye yeter",
    heading: "Bugünkü ders zamanı",
    body: "Birkaç gündür çalışmadınız. Bugün birkaç dakika, kaldığınız yerden devam etmeye yeter; ilerlemeniz kayıtlı.",
    offer: "Ayrıca şu anda her pakette sınırlı süreyle ek hediye günler var.",
    offerLink: "Teklifi gör",
    cta: "Derse devam edin",
  },
  en: {
    subject: "Your lesson for today is waiting",
    preview: "A few minutes is enough to keep your English moving",
    heading: "Time for today's lesson",
    body: "It's been a few days since your last lesson. A few minutes today is enough to pick up where you left off, and your progress is saved.",
    offer: "Right now every plan also comes with extra free days, for a limited time.",
    offerLink: "See the offer",
    cta: "Continue your lesson",
  },
};

/** Arabic counts days differently from 3 to 10 ("أيام") and from 11 on ("يوماً"). */
function arabicDays(n: number): string {
  if (n === 1) return "يوم واحد";
  if (n === 2) return "يومان";
  return n <= 10 ? `${n} أيام` : `${n} يوماً`;
}

/** A price in USD cents for the email: "$4" for most languages; in Arabic written in words, because a "$" next to digits gets reordered ("4$") inside right-to-left text. */
function priceText(language: NudgeLanguage, cents: number): string {
  const whole = cents % 100 === 0;
  if (language !== "ar") return `$${whole ? cents / 100 : (cents / 100).toFixed(2)}`;
  if (!whole) return `${(cents / 100).toFixed(2)} دولار`;
  const n = cents / 100;
  if (n === 1) return "دولار واحد";
  if (n === 2) return "دولاران";
  return n <= 10 ? `${n} دولارات` : `${n} دولاراً`;
}

const CHECKOUT: Record<NudgeLanguage, Checkout> = {
  ar: {
    planLabel: { "1m": "شهر واحد", "3m": "3 أشهر", "6m": "6 أشهر" },
    subjectOffer: (plan, days) => `${arabicDays(days)} هدية على باقة ${plan}`,
    subjectPlain: (plan) => `باقة ${plan} المميّزة على بُعد خطوة`,
    subjectGeneric: "اشتراكك المميّز على بُعد خطوة",
    preview: "دفعة واحدة، بدون تجديد تلقائي",
    heading: "باقي خطوة واحدة",
    picked: (plan, price) => `اخترت باقة ${plan} (${price}).`,
    offerDays: (days) => `الآن تأتيك معها ${arabicDays(days)} هدية، لفترة محدودة.`,
    offerGeneric: "الآن مع أي باقة أيام هدية إضافية، لفترة محدودة.",
    unlocked: "كل الدروس والقصص مفتوحة لك.",
    terms: "دفعة واحدة، بدون تجديد تلقائي.",
    cta: "أكمل في دقيقة",
  },
  es: {
    planLabel: { "1m": "1 mes", "3m": "3 meses", "6m": "6 meses" },
    subjectOffer: (plan, days) => `${days} días de regalo en tu plan de ${plan}`,
    subjectPlain: (plan) => `Tu plan Premium de ${plan} está a un paso`,
    subjectGeneric: "Tu Premium está a un paso",
    preview: "Un solo pago, sin renovación automática",
    heading: "Solo falta un paso",
    picked: (plan, price) => `Elegiste el plan de ${plan} (${price}).`,
    offerDays: (days) => `Ahora incluye ${days} días extra de regalo, por tiempo limitado.`,
    offerGeneric: "Ahora, con cualquier plan, tienes días de regalo extra, por tiempo limitado.",
    unlocked: "Todas las lecciones e historias, desbloqueadas.",
    terms: "Un solo pago, sin renovación automática.",
    cta: "Termínalo en un minuto",
  },
  tr: {
    planLabel: { "1m": "1 aylık", "3m": "3 aylık", "6m": "6 aylık" },
    subjectOffer: (plan, days) => `${plan} planınızda ${days} gün hediye`,
    subjectPlain: (plan) => `${plan} Premium planınız bir adım uzakta`,
    subjectGeneric: "Premium üyeliğiniz bir adım uzakta",
    preview: "Tek ödeme, otomatik yenileme yok",
    heading: "Tek bir adım kaldı",
    picked: (plan, price) => `${plan} planı seçtiniz (${price}).`,
    offerDays: (days) => `Şu anda ${days} gün ek hediye geliyor, sınırlı süreyle.`,
    offerGeneric: "Şu anda her pakette sınırlı süreyle ek hediye günler var.",
    unlocked: "Tüm dersler ve hikayeler açılır.",
    terms: "Tek ödeme, otomatik yenileme yok.",
    cta: "Bir dakikada tamamla",
  },
  en: {
    planLabel: { "1m": "1-month", "3m": "3-month", "6m": "6-month" },
    subjectOffer: (plan, days) => `${days} free days on your ${plan} plan`,
    subjectPlain: (plan) => `Your ${plan} Premium plan is one step away`,
    subjectGeneric: "Your Premium is one step away",
    preview: "One payment, no auto-renewal",
    heading: "One step left",
    picked: (plan, price) => `You picked the ${plan} plan (${price}).`,
    offerDays: (days) => `Right now it comes with ${days} extra days, free, for a limited time.`,
    offerGeneric: "Right now every plan comes with extra free days, for a limited time.",
    unlocked: "Every lesson and story, unlocked.",
    terms: "One payment, no auto-renewal.",
    cta: "Finish in a minute",
  },
};

/**
 * The stalled-checkout variant, written for the owner's approved text (2026-11-20): it says the payment
 * did not complete, offers the one other way to pay that fits the learner's country, and asks them to
 * reply with what happened. It carries no offer line, no price pitch and no promise beyond what the
 * method really does (a Vodafone Cash transfer opens Premium by itself when it arrives).
 */
const CHECKOUT_HELP: Record<NudgeLanguage, CheckoutHelpCopy> = {
  ar: {
    subjectVodafone: "ما اكتمل دفعك؟ جرّب فودافون كاش",
    subjectBinance: "ما اكتمل دفعك؟ نساعدك الآن",
    preview: "جرّب طريقة دفع أخرى، أو أخبرنا ما حصل",
    heading: "ما اكتمل دفعك؟",
    lead: "لاحظنا أنك حاولت تفعّل Premium ولم يكتمل الدفع. أحياناً لا ينجح الدفع بالبطاقة مع بعض البنوك.",
    vodafone: (egp) =>
      egp
        ? `جرّب فودافون كاش: اختره من صفحة الترقية وادفع بالجنيه (${egp} جنيه للخطة التي اخترتها)، وتفتح Premium تلقائياً عند وصول التحويل.`
        : "جرّب فودافون كاش: اختره من صفحة الترقية وادفع بالجنيه، وتفتح Premium تلقائياً عند وصول التحويل.",
    binance:
      "جرّب Binance Pay (USDT): اختره من صفحة الترقية وتابع الخطوات هناك، أو جرّب بطاقة أخرى.",
    reply:
      "وإن واجهت شيئاً آخر، ردّ على هذه الرسالة بجملة واحدة تشرح ما حصل (البطاقة رُفضت؟ ما عندي بطاقة؟ السعر؟) ونحلّه لك.",
    cta: "أكمل الدفع",
  },
  es: {
    subjectVodafone: "¿No se completó tu pago? Prueba Vodafone Cash",
    subjectBinance: "¿No se completó tu pago? Te ayudamos",
    preview: "Prueba otra forma de pago o cuéntanos qué pasó",
    heading: "Tu pago no se completó",
    lead: "Vimos que intentaste activar Premium y el pago no se completó. A veces el pago con tarjeta no funciona con algunos bancos.",
    vodafone: (egp) =>
      egp
        ? `Prueba Vodafone Cash: elígelo en la página de Premium y paga en libras egipcias (${egp} EGP por el plan que elegiste); Premium se activa solo cuando llega la transferencia.`
        : "Prueba Vodafone Cash: elígelo en la página de Premium y paga en libras egipcias; Premium se activa solo cuando llega la transferencia.",
    binance:
      "Prueba Binance Pay (USDT): elígelo en la página de Premium y sigue los pasos que verás allí, o prueba con otra tarjeta.",
    reply:
      "Si hubo otro problema, responde a este correo con una frase sobre lo que pasó (¿tarjeta rechazada? ¿no tienes tarjeta? ¿el precio?) y lo resolvemos.",
    cta: "Completar el pago",
  },
  tr: {
    subjectVodafone: "Ödemeniz tamamlanmadı mı? Vodafone Cash'i deneyin",
    subjectBinance: "Ödemeniz tamamlanmadı mı? Yardımcı olalım",
    preview: "Başka bir ödeme yolunu deneyin ya da ne olduğunu bize yazın",
    heading: "Ödemeniz tamamlanmadı",
    lead: "Premium'u etkinleştirmeyi denediğinizi ve ödemenin tamamlanmadığını gördük. Kartla ödeme bazı bankalarda bazen çalışmıyor.",
    vodafone: (egp) =>
      egp
        ? `Vodafone Cash'i deneyin: yükseltme sayfasında seçin ve Mısır lirasıyla ödeyin (seçtiğiniz plan için ${egp} EGP); transfer ulaşınca Premium kendiliğinden açılır.`
        : "Vodafone Cash'i deneyin: yükseltme sayfasında seçin ve Mısır lirasıyla ödeyin; transfer ulaşınca Premium kendiliğinden açılır.",
    binance:
      "Binance Pay'i (USDT) deneyin: yükseltme sayfasında seçin ve oradaki adımları izleyin ya da başka bir kart deneyin.",
    reply:
      "Başka bir sorun çıktıysa, bu e-postayı tek cümleyle yanıtlayın (kart reddedildi mi? kartınız yok mu? fiyat mı?), biz çözelim.",
    cta: "Ödemeyi tamamla",
  },
  en: {
    subjectVodafone: "Payment didn't go through? Try Vodafone Cash",
    subjectBinance: "Payment didn't go through? We can help",
    preview: "Try another way to pay, or tell us what happened",
    heading: "Your payment didn't complete",
    lead: "We noticed you tried to activate Premium and the payment didn't go through. Card payments sometimes don't work with certain banks.",
    vodafone: (egp) =>
      egp
        ? `Try Vodafone Cash: choose it on the upgrade page and pay in Egyptian pounds (${egp} EGP for the plan you picked), and Premium opens by itself when the transfer arrives.`
        : "Try Vodafone Cash: choose it on the upgrade page and pay in Egyptian pounds, and Premium opens by itself when the transfer arrives.",
    binance:
      "Try Binance Pay (USDT): choose it on the upgrade page and follow the steps there, or try another card.",
    reply:
      "If something else got in the way, just reply to this email with one sentence about what happened (card declined? no card? the price?) and we'll sort it out.",
    cta: "Finish paying",
  },
};

/** The footer every nudge carries: why it came, and the one-click unsubscribe (or the email settings). */
export function nudgeFooter(
  language: NudgeLanguage,
  origin: string,
  unsubscribe?: UnsubscribeLinks | null,
): { text: string; label: string; url: string } {
  const c = COMMON[language];
  return {
    text: c.footerText,
    label: unsubscribe ? c.unsubscribeLink : c.footerLink,
    url: unsubscribe?.pageUrl ?? `${origin}/learn/settings`,
  };
}

/** A paragraph of plain text, optionally ending in a link (the offer line points at the upgrade page). */
export type Paragraph = string | { text: string; linkLabel: string; linkUrl: string };

/** A question under the button with one tappable box per answer. */
function questionHtml(question: {
  ask: string;
  answers: { label: string; url: string }[];
}): string {
  const answers = question.answers
    .map(
      (answer) =>
        `<a href="${escapeHtml(answer.url)}" style="display:block;margin-top:8px;padding:11px 14px;border:1px solid #dcd9ea;border-radius:10px;font-size:14.5px;line-height:1.5;color:#1c1a2b;text-decoration:none;">${escapeHtml(answer.label)}</a>`,
    )
    .join("");
  return `<div style="margin-top:24px;padding-top:18px;border-top:1px solid #e6e4f0;"><b style="display:block;font-size:15px;line-height:1.5;margin-bottom:4px;color:#1c1a2b;">${escapeHtml(question.ask)}</b>${answers}</div>`;
}

export function render(
  language: NudgeLanguage,
  parts: {
    subject: string;
    preview: string;
    heading: string;
    paragraphs: Paragraph[];
    cta: string;
    ctaUrl: string;
    settingsUrl: string;
    displayName: string | null;
    unsubscribe?: UnsubscribeLinks | null;
    /** A question under the button, each answer a link of its own. */
    question?: { ask: string; answers: { label: string; url: string }[] } | null;
  },
): EmailContent {
  const common = COMMON[language];
  const greeting = common.greeting(parts.displayName);
  const footerUrl = parts.unsubscribe?.pageUrl ?? parts.settingsUrl;
  const footerLabel = parts.unsubscribe ? common.unsubscribeLink : common.footerLink;
  const paragraphHtml = (p: Paragraph): string =>
    typeof p === "string"
      ? escapeHtml(p)
      : `${escapeHtml(p.text)} <a href="${escapeHtml(p.linkUrl)}" style="color:#5b45e0;">${escapeHtml(p.linkLabel)}</a>`;
  const paragraphText = (p: Paragraph): string =>
    typeof p === "string" ? p : `${p.text} ${p.linkUrl}`;
  const bodyHtml = [escapeHtml(greeting), ...parts.paragraphs.map(paragraphHtml)]
    .map((html, index) => `<p style="margin:0 0 ${index === 0 ? 12 : 10}px 0;">${html}</p>`)
    .join("\n    ");
  return {
    subject: parts.subject,
    html: renderEmailLayout({
      previewText: parts.preview,
      heading: parts.heading,
      bodyHtml,
      ctaLabel: parts.cta,
      ctaUrl: parts.ctaUrl,
      afterCtaHtml: parts.question ? questionHtml(parts.question) : undefined,
      unsubscribeUrl: footerUrl,
      lang: language,
      preferences: { text: common.footerText, linkLabel: footerLabel },
    }),
    text: [
      greeting,
      "",
      ...parts.paragraphs.flatMap((line) => [paragraphText(line), ""]),
      `${parts.cta}: ${parts.ctaUrl}`,
      "",
      ...(parts.question
        ? [parts.question.ask, ...parts.question.answers.map((a) => `- ${a.label}: ${a.url}`), ""]
        : []),
      `${common.footerText} ${footerLabel}: ${footerUrl}`,
    ].join("\n"),
    ...(parts.unsubscribe ? { headers: parts.unsubscribe.headers } : {}),
  };
}

export interface NudgeEmailInput {
  origin: string;
  displayName: string | null;
  language: NudgeLanguage;
  /** The learner's one-click unsubscribe link; without it the footer links to the email settings. */
  unsubscribe?: UnsubscribeLinks | null;
}

/** "Your next lesson is ready": a new learner who did a lesson, then went quiet for about a day. */
export function dayOneNudgeEmail({
  origin,
  displayName,
  language,
  unsubscribe,
}: NudgeEmailInput): EmailContent {
  const c = DAY_ONE[language];
  return render(language, {
    subject: c.subject,
    preview: c.preview,
    heading: c.heading,
    paragraphs: [c.body],
    cta: c.cta,
    ctaUrl: `${origin}/learn`,
    settingsUrl: `${origin}/learn/settings`,
    displayName,
    unsubscribe,
  });
}

/** "Remind me tomorrow": the single email a learner chose on the lesson-ending screen. */
export function sessionReminderEmail({
  origin,
  displayName,
  language,
  unsubscribe,
}: NudgeEmailInput): EmailContent {
  const c = SESSION_REMINDER[language];
  return render(language, {
    subject: c.subject,
    preview: c.preview,
    heading: c.heading,
    paragraphs: [c.body],
    cta: c.cta,
    ctaUrl: `${origin}/learn`,
    settingsUrl: `${origin}/learn/settings`,
    displayName,
    unsubscribe,
  });
}

export interface ReminderInput extends NudgeEmailInput {
  /** Whether a launch offer is running right now AND this learner has not opted out of offers. */
  showOffer: boolean;
}

/** "Your lesson is waiting": a learner who has been quiet for a few days. The offer line is added only while an offer runs. */
export function reminderEmail({
  origin,
  displayName,
  language,
  unsubscribe,
  showOffer,
}: ReminderInput): EmailContent {
  const c = REMINDER[language];
  return render(language, {
    subject: c.subject,
    preview: c.preview,
    heading: c.heading,
    paragraphs: [
      c.body,
      ...(showOffer
        ? [{ text: c.offer, linkLabel: c.offerLink, linkUrl: `${origin}/upgrade` }]
        : []),
    ],
    cta: c.cta,
    ctaUrl: `${origin}/learn`,
    settingsUrl: `${origin}/learn/settings`,
    displayName,
    unsubscribe,
  });
}

export interface AbandonedCheckoutInput extends NudgeEmailInput {
  /** The plan of the order they left (null when it cannot be told) and what it costs, in USD cents. */
  plan: PlanId | null;
  priceCents: number | null;
  /** The offer running right now on that plan: its number of days, or null days when there is no single number; null when no offer runs. */
  offer: { days: number | null } | null;
  /**
   * Set for a learner whose checkout stalled and who has another way to pay open to them: the email
   * then says the payment did not complete, offers that way and invites a reply, instead of the
   * plain "one step left" reminder (which stays exactly as it was when this is absent).
   */
  help?: CheckoutHelp | null;
}

/** "Your plan is one step away": someone who opened checkout and did not pay. Short, about their own plan and price, and the gift days only while an offer really runs. */
export function abandonedCheckoutEmail({
  origin,
  displayName,
  language,
  unsubscribe,
  plan,
  priceCents,
  offer,
  help = null,
}: AbandonedCheckoutInput): EmailContent {
  if (help) {
    const h = CHECKOUT_HELP[language];
    return render(language, {
      subject: help.method === "vodafone" ? h.subjectVodafone : h.subjectBinance,
      preview: h.preview,
      heading: h.heading,
      paragraphs: [h.lead, help.method === "vodafone" ? h.vodafone(help.egp) : h.binance, h.reply],
      cta: h.cta,
      ctaUrl: `${origin}/upgrade`,
      settingsUrl: `${origin}/learn/settings`,
      displayName,
      unsubscribe,
    });
  }
  const c = CHECKOUT[language];
  const planName = plan ? c.planLabel[plan] : null;
  const days = offer?.days && offer.days > 0 ? offer.days : null;
  const price = priceCents === null ? null : priceText(language, priceCents);
  const subject = !planName
    ? c.subjectGeneric
    : days
      ? c.subjectOffer(planName, days)
      : c.subjectPlain(planName);
  return render(language, {
    subject,
    preview: c.preview,
    heading: c.heading,
    paragraphs: [
      ...(planName && price ? [c.picked(planName, price)] : []),
      offer ? (days ? c.offerDays(days) : c.offerGeneric) : c.unlocked,
      c.terms,
    ],
    cta: c.cta,
    ctaUrl: `${origin}/upgrade`,
    settingsUrl: `${origin}/learn/settings`,
    displayName,
    unsubscribe,
  });
}

/**
 * The waiting-order email: someone opened a Vodafone Cash or Binance Pay order and it is still unpaid.
 * It names the plan and price they picked, what opens, the one step left and how to get help. Written
 * without gender in Arabic (an account has none), with no countdown and no promise beyond what the
 * method does (both open Premium by themselves when the transfer arrives).
 */
export interface WaitingOrder {
  method: "vodafone" | "binance";
  /** The order's own reference, which its "what stopped you?" links are signed for. */
  reference?: string;
  plan: PlanId | null;
  /** What to send, as the order itself says it: whole Egyptian pounds or USDT. Null when not known. */
  amount: string | null;
  /** Permission binanceClarity, Binance Pay only: the link of each "what stopped you?" answer, in place of "reply to this email". */
  stopLink?: ((reason: StopReason) => string) | null;
}

interface WaitingOrderCopy {
  subject: string;
  preview: string;
  heading: string;
  picked: (plan: string, amount: string) => string;
  pickedGeneric: string;
  value: string;
  vodafone: string;
  binance: string;
  reply: string;
  cta: string;
  amountVodafone: (amount: string) => string;
}

const WAITING_ORDER: Record<NudgeLanguage, WaitingOrderCopy> = {
  ar: {
    subject: "باقي خطوة واحدة ويفتح لك Premium",
    preview: "طلبك جاهز، وباقي التحويل فقط",
    heading: "طلبك جاهز، وباقي التحويل فقط",
    picked: (plan, amount) => `اخترت باقة ${plan} بسعر ${amount}، ولم يبقَ إلا إرسال المبلغ.`,
    pickedGeneric: "اخترت باقة Premium، ولم يبقَ إلا إرسال المبلغ.",
    value:
      "بعدها تُفتح لك كل الدروس والقصص والمسلسلات من دون قفل. دفعة واحدة فقط، ولا يوجد تجديد تلقائي.",
    vodafone:
      "افتح صفحة الترقية، اختر فودافون كاش، وحوّل المبلغ من محفظتك. يتفعّل Premium تلقائياً عند وصول التحويل.",
    binance:
      "افتح صفحة الترقية، اختر Binance Pay، وأرسل المبلغ مع كتابة رمز الطلب في خانة الملاحظة (Note). يتفعّل Premium تلقائياً عند وصول التحويل، وخطوات التحويل مشروحة في الصفحة.",
    reply: "وإن توقفت عند أي خطوة، ردّ على هذه الرسالة بجملة واحدة ونساعدك حتى يكتمل الدفع.",
    cta: "أكمل الدفع الآن",
    amountVodafone: (amount) => `${amount} جنيه`,
  },
  es: {
    subject: "Te falta un paso para abrir Premium",
    preview: "Tu pedido está listo, solo falta la transferencia",
    heading: "Tu pedido está listo, solo falta la transferencia",
    picked: (plan, amount) =>
      `Elegiste el plan de ${plan} por ${amount}; solo queda enviar el importe.`,
    pickedGeneric: "Elegiste un plan Premium; solo queda enviar el importe.",
    value:
      "Después se abren todas las lecciones, historias y series. Es un solo pago, sin renovación automática.",
    vodafone:
      "Abre la página de Premium, elige Vodafone Cash y transfiere el importe desde tu billetera. Premium se activa solo cuando llega la transferencia.",
    binance:
      "Abre la página de Premium, elige Binance Pay y envía el importe con el código del pedido en la nota (Note). Premium se activa solo cuando llega la transferencia, y la página explica cada paso.",
    reply:
      "Si te quedaste en algún paso, responde a este correo con una frase y te ayudamos a terminar.",
    cta: "Completar el pago",
    amountVodafone: (amount) => `${amount} EGP`,
  },
  tr: {
    subject: "Premium'un açılmasına tek adım kaldı",
    preview: "Siparişiniz hazır, yalnızca transfer kaldı",
    heading: "Siparişiniz hazır, yalnızca transfer kaldı",
    picked: (plan, amount) =>
      `${plan} planı seçtiniz (${amount}); geriye yalnızca tutarı göndermek kaldı.`,
    pickedGeneric: "Bir Premium planı seçtiniz; geriye yalnızca tutarı göndermek kaldı.",
    value: "Ardından tüm dersler, hikayeler ve diziler açılır. Tek ödeme, otomatik yenileme yok.",
    vodafone:
      "Yükseltme sayfasını açın, Vodafone Cash'i seçin ve tutarı cüzdanınızdan gönderin. Transfer ulaşınca Premium kendiliğinden açılır.",
    binance:
      "Yükseltme sayfasını açın, Binance Pay'i seçin ve tutarı, not (Note) alanına sipariş kodunu yazarak gönderin. Transfer ulaşınca Premium kendiliğinden açılır; adımlar sayfada anlatılıyor.",
    reply:
      "Bir adımda takıldıysanız bu e-postayı tek cümleyle yanıtlayın, tamamlamanıza yardımcı olalım.",
    cta: "Ödemeyi tamamla",
    amountVodafone: (amount) => `${amount} EGP`,
  },
  en: {
    subject: "One step left and Premium opens",
    preview: "Your order is ready, only the transfer is left",
    heading: "Your order is ready, only the transfer is left",
    picked: (plan, amount) =>
      `You picked the ${plan} plan for ${amount}; all that's left is sending the amount.`,
    pickedGeneric: "You picked a Premium plan; all that's left is sending the amount.",
    value:
      "Then every lesson, story and series opens for you. It's one payment, with no auto-renewal.",
    vodafone:
      "Open the upgrade page, choose Vodafone Cash and transfer the amount from your wallet. Premium opens by itself when the transfer arrives.",
    binance:
      "Open the upgrade page, choose Binance Pay and send the amount with your order code in the note. Premium opens by itself when the transfer arrives, and the page shows every step.",
    reply:
      "If you got stuck on any step, reply to this email with one sentence and we'll help you finish.",
    cta: "Finish paying",
    amountVodafone: (amount) => `${amount} EGP`,
  },
};

export function waitingOrderEmail({
  origin,
  displayName,
  language,
  unsubscribe,
  order,
}: NudgeEmailInput & { order: WaitingOrder }): EmailContent {
  const w = WAITING_ORDER[language];
  const stopLink = order.method === "binance" ? order.stopLink : null;
  const stop = binanceClarityStrings(language);
  const amount =
    order.amount === null
      ? null
      : order.method === "vodafone"
        ? w.amountVodafone(order.amount)
        : `${order.amount} USDT`;
  return render(language, {
    subject: w.subject,
    preview: w.preview,
    heading: w.heading,
    paragraphs: [
      order.plan && amount
        ? w.picked(CHECKOUT[language].planLabel[order.plan], amount)
        : w.pickedGeneric,
      w.value,
      order.method === "vodafone" ? w.vodafone : w.binance,
      ...(stopLink ? [] : [w.reply]),
    ],
    question: stopLink
      ? {
          ask: stop.emailAsk,
          answers: STOP_REASONS.map((reason) => ({
            label: stop.answers[reason],
            url: stopLink(reason),
          })),
        }
      : null,
    cta: w.cta,
    ctaUrl: `${origin}/upgrade`,
    settingsUrl: `${origin}/learn/settings`,
    displayName,
    unsubscribe,
  });
}
