/**
 * The Terms of Service and the Privacy Policy, in English, Arabic and Spanish. They
 * describe what the product does today (one-time Premium purchases paid
 * through Wayl, or by a Binance Pay transfer in USDT, where the payment
 * partner is responsible for the payment itself, no auto-renewal, no
 * refunds), so change them together with the behaviour they describe. A
 * visitor in any other language is shown the English text, as before.
 */

import { isSupportLocale } from "@/lib/i18n/locales";

export type LegalLanguage = "en" | "ar" | "es";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function legalLanguage(locale: string | null | undefined): LegalLanguage {
  return locale === "ar" || locale === "es" ? locale : "en";
}

/** The Back button's label, in the language of the text on the page (so a Turkish visitor reading the English text sees "Back", not a mix). */
export const LEGAL_BACK_LABEL: Record<LegalLanguage, string> = {
  en: "Back",
  ar: "رجوع",
  es: "Volver",
};

/**
 * Where Back goes when the page was opened directly and there is nothing to
 * go back to: the visitor's own home page (`/ar`, `/es`, `/tr`, else `/`).
 */
export function legalHomeHref(locale: string | null | undefined): string {
  return isSupportLocale(locale) ? `/${locale}` : "/";
}

export const SUPPORT_EMAIL = "support@sentencestep.com";

/**
 * The two addresses YouTube's API Services rules make us show (III.A of its Developer Policies): its
 * Terms of Service in our terms, the Google Privacy Policy in our privacy policy. They are written out
 * in the text, and the page turns them into links, like the support address.
 */
export const YOUTUBE_TERMS_URL = "https://www.youtube.com/t/terms";
export const GOOGLE_PRIVACY_URL = "https://policies.google.com/privacy";
export const MICROSOFT_PRIVACY_URL = "https://www.microsoft.com/privacy/privacystatement";

/** A piece of a paragraph: plain text, or an address the page shows as a link (`href`). */
export interface LegalTextPart {
  text: string;
  href?: string;
}

const LINK_TEXTS = [SUPPORT_EMAIL, YOUTUBE_TERMS_URL, GOOGLE_PRIVACY_URL, MICROSOFT_PRIVACY_URL];
const LINK_PATTERN = new RegExp(
  `(${LINK_TEXTS.map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
);

/** Cuts a paragraph into plain text and the addresses it mentions (the support address, the two YouTube-rule addresses and Microsoft's privacy page), which the page shows as links. */
export function splitLegalLinks(text: string): LegalTextPart[] {
  return text
    .split(LINK_PATTERN)
    .map((piece, index): LegalTextPart => {
      if (index % 2 === 0) return { text: piece };
      return { text: piece, href: piece === SUPPORT_EMAIL ? `mailto:${piece}` : piece };
    })
    .filter((part) => part.text.length > 0);
}

const TERMS_EN: LegalDocument = {
  title: "Terms of Service",
  updated: "Last updated: 1 November 2026",
  intro:
    "These terms are the agreement between you and SentenceStep when you use sentencestep.com. By creating an account or using the site you agree to them. If you don't agree, please don't use SentenceStep.",
  sections: [
    {
      heading: "What SentenceStep is",
      paragraphs: [
        "SentenceStep is an English-practice service where you hear a sentence and type it letter by letter, with lessons, stories and word lists. Part of it is free; the rest is Premium.",
      ],
    },
    {
      heading: "Your account",
      paragraphs: [
        "You need an account to save your progress across devices and to buy Premium. Give us a real email address, keep your password private, and tell us if you think someone else has used your account. You are responsible for what happens under your account. An account is for one person, so please don't share it. If you are under 18, please use SentenceStep with a parent or guardian's permission, and ask them to make any purchase.",
      ],
    },
    {
      heading: "Free and Premium",
      paragraphs: [
        "The free plan includes the lessons and word lists marked as free (at the moment, a selection of lessons and stories, and a starter word list). Premium unlocks the full library. What is free and what is Premium can change over time, and we may run free promotions, but a promotion is never a promise that something will stay free.",
      ],
    },
    {
      heading: "Buying Premium",
      bullets: [
        "Premium is a one-time purchase of access for a fixed number of days (30, 90 or 180, depending on the plan you choose). It does not renew automatically, and we never charge you again unless you choose to pay again.",
        "If you buy again while you still have Premium, the new days are added after the days you have left.",
        "Prices are shown in US dollars. If you pay with Wayl, Wayl charges the payment in Iraqi dinars, converted from the dollar price at a fixed rate, and its payment page shows the amount before you confirm. Your bank or card issuer may apply its own exchange rate or fees, which we don't control.",
        "If you pay with Binance Pay, you send the same dollar price in USDT (one USDT for each dollar) by a Binance Pay transfer from your own Binance account to ours, and you write the order code shown on the payment page in the transfer's note. We apply no exchange rate; Binance may apply its own fees or limits to you.",
        "Premium is activated automatically once the payment is confirmed, usually within moments. With Binance Pay that means once your transfer arrives with the order code in its note; without the code we can only activate Premium after checking by hand, which takes longer. If you paid and it isn't active, use “Problem with your payment?” on the upgrade page or write to us, and we will check it and activate the days you paid for.",
        "Prices depend on your country and may change. A change never affects days you have already paid for.",
        "Bonus days from a promotion are extra days of access. They have no cash value.",
      ],
    },
    {
      heading: "Who handles your payment",
      paragraphs: [
        "When you pay by card or wallet, you pay on the payment page of our payment partner, Wayl, an independent company, and Wayl's own terms apply. Wayl, not SentenceStep, processes your payment, and your card or wallet details are entered on Wayl's page and never reach us.",
        "Wayl and your bank or card issuer are responsible for the payment itself: the charge, the exchange rate and fees they apply, declined or failed payments, duplicate charges, disputes and chargebacks, and any reversal of a payment. If a charge looks wrong, contact Wayl and your bank; write to us and we will give you the details of your order to help.",
        "When you pay with Binance Pay, the transfer is made in your Binance app under Binance's own terms. Binance, an independent company, carries it out, and SentenceStep never sees your Binance password or wallet. Binance and your own account are responsible for the transfer itself: its availability, any fees or limits Binance applies to you, and mistakes in what you send, such as the wrong coin, the wrong amount or the wrong Binance ID. A crypto transfer cannot be reversed with a chargeback. Only USDT sent through Binance Pay, for at least the price shown, is credited, and it is credited automatically only when the order code is written in the note. If something else was sent, or the code was left out, write to us with your order code and the details of the transfer and we will check it.",
      ],
    },
    {
      heading: "All sales are final",
      paragraphs: [
        "Because Premium is digital access that starts immediately, all purchases are final and SentenceStep does not offer refunds, whether for a change of mind, for unused days, or because you stopped using SentenceStep. This does not limit any rights you have under the law where you live.",
      ],
    },
    {
      heading: "Using SentenceStep",
      paragraphs: [
        "Use SentenceStep for your own learning. Don't copy, scrape or resell our content, try to break or overload the service, get around Premium, or use someone else's account. We may suspend or close an account that does. If that happens because these terms were broken, paid days are not refunded.",
      ],
    },
    {
      heading: "Videos from YouTube",
      paragraphs: [
        `The Video section plays videos from YouTube in YouTube's own player, using YouTube API Services. By using that section you also agree to be bound by the YouTube Terms of Service (${YOUTUBE_TERMS_URL}). The videos are not ours: they stay on YouTube and remain the property of their owners.`,
      ],
    },
    {
      heading: "Our content and your data",
      paragraphs: [
        "The lessons, audio, translations and design are ours or used with permission. You may use them to learn, not to republish them. Your progress and settings are yours, and how we handle them is described in the Privacy Policy.",
      ],
    },
    {
      heading: "Changes and availability",
      paragraphs: [
        "We keep improving SentenceStep, so features and content may change, and the service may sometimes be unavailable. We don't promise uninterrupted access. We may update these terms; when we do we change the date above, and if you keep using SentenceStep afterwards you accept the update.",
      ],
    },
    {
      heading: "Our responsibility",
      paragraphs: [
        "SentenceStep is provided “as is”. We work hard to keep it accurate and available, but we can't promise it will be free of errors or that it will give you a particular result. To the extent the law allows, we are not liable for indirect or consequential losses, or for services run by others, such as Wayl, Binance, your bank or card issuer, including their availability, delays, fees, exchange rates and mistakes. Our total liability for any claim is limited to the amount you paid for Premium in the 12 months before it.",
      ],
    },
    {
      heading: "Closing your account",
      paragraphs: [
        "You can delete your account at any time in Settings. Deleting it removes your profile and learning data and ends any remaining Premium days without a refund. We keep payment records for as long as accounting and legal obligations require.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: ["These terms are governed by the laws of Iraq."],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions or problems: ${SUPPORT_EMAIL}`],
    },
  ],
};

const TERMS_AR: LegalDocument = {
  title: "شروط الاستخدام",
  updated: "آخر تحديث: 1 نوفمبر 2026",
  intro:
    "هذه الشروط هي الاتفاق بينك وبين SentenceStep عند استخدامك موقع sentencestep.com. بإنشاء حساب أو باستخدام الموقع فإنك توافق عليها. إن لم توافق، فنرجو ألا تستخدم SentenceStep.",
  sections: [
    {
      heading: "ما هي SentenceStep",
      paragraphs: [
        "SentenceStep خدمة لتعلّم الإنجليزية: تسمع الجملة ثم تكتبها حرفًا حرفًا، وتتضمن دروسًا وقصصًا وقوائم كلمات. جزء منها مجاني والباقي ضمن الخطة المميّزة (Premium).",
      ],
    },
    {
      heading: "حسابك",
      paragraphs: [
        "تحتاج إلى حساب لحفظ تقدّمك على أجهزتك ولشراء الخطة المميّزة. استخدم بريدًا إلكترونيًا حقيقيًا، وحافظ على سرّية كلمة المرور، وأخبرنا إن ظننت أن أحدًا استخدم حسابك. أنت مسؤول عمّا يحدث عبر حسابك. الحساب الواحد لشخص واحد، فنرجو عدم مشاركته. وإذا كان عمرك أقل من 18 عامًا فاستخدم SentenceStep بإذن أحد والديك أو وليّ أمرك، واطلب منه إتمام أي عملية شراء.",
      ],
    },
    {
      heading: "الخطة المجانية والخطة المميّزة",
      paragraphs: [
        "تتضمن الخطة المجانية الدروس وقوائم الكلمات المعلَّمة كمجانية (حاليًا: مختارات من الدروس والقصص، وقائمة كلمات تمهيدية). وتفتح الخطة المميّزة المكتبة كاملة. قد يتغيّر ما هو مجاني وما هو مميّز مع الوقت، وقد نقدّم عروضًا مجانية مؤقتة، لكن العرض المؤقت ليس وعدًا بأن يبقى شيء مجانيًا.",
      ],
    },
    {
      heading: "شراء الخطة المميّزة",
      bullets: [
        "الخطة المميّزة عملية شراء لمرة واحدة تمنحك وصولًا لعدد محدد من الأيام (30 أو 90 أو 180 حسب الباقة التي تختارها). لا تتجدد تلقائيًا، ولن نسحب منك مبلغًا مجددًا ما لم تختر أنت الدفع.",
        "إذا اشتريت وأنت ما زلت مشتركًا، تُضاف الأيام الجديدة بعد الأيام المتبقية لك.",
        "الأسعار معروضة بالدولار الأمريكي. وعند الدفع عبر Wayl تحصّل Wayl المبلغ بالدينار العراقي، محوَّلًا من السعر بالدولار بسعر صرف ثابت، وتعرض صفحتها المبلغ قبل أن تؤكد الدفع. قد يطبّق مصرفك أو جهة إصدار بطاقتك سعر صرف أو رسومًا خاصة بها، ولا نتحكم بها.",
        "وعند الدفع عبر Binance Pay ترسل السعر نفسه بالدولار على شكل USDT (واحد USDT لكل دولار) بتحويل Binance Pay من حسابك في Binance إلى حسابنا، وتكتب في ملاحظة التحويل رمز الطلب الظاهر في صفحة الدفع. لا نطبّق سعر صرف، وقد تطبّق Binance رسومًا أو حدودًا خاصة بها عليك.",
        "تُفعَّل الخطة المميّزة تلقائيًا بعد تأكيد الدفع، وغالبًا خلال لحظات. وفي Binance Pay يعني ذلك وصول تحويلك ومعه رمز الطلب في ملاحظته؛ وبدون الرمز لا نفعّل الخطة إلا بعد مراجعة يدوية تستغرق وقتًا أطول. وإن دفعت ولم تُفعَّل فاستخدم «مشكلة في الدفع؟» في صفحة الترقية أو راسلنا، وسنراجع الأمر ونفعّل لك الأيام التي دفعت ثمنها.",
        "تختلف الأسعار حسب بلدك وقد تتغيّر، ولا يؤثر أي تغيير على الأيام التي دفعت ثمنها.",
        "الأيام الإضافية من العروض هي أيام وصول إضافية، وليس لها قيمة نقدية.",
      ],
    },
    {
      heading: "من يتولّى عملية الدفع",
      paragraphs: [
        "عند الدفع ببطاقة أو محفظة تدفع في صفحة الدفع الخاصة بشريكنا Wayl، وهي شركة مستقلة وتسري عليها شروطها الخاصة. تعالج Wayl، لا SentenceStep، دفعتك، وأنت تُدخل بيانات بطاقتك أو محفظتك في صفحة Wayl ولا تصل إلينا.",
        "تتحمّل Wayl ومصرفك أو جهة إصدار بطاقتك المسؤولية عن عملية الدفع نفسها: الخصم، وسعر الصرف والرسوم المطبّقة عليك، والدفعات المرفوضة أو الفاشلة، والخصم المكرر، والنزاعات وطلبات رد المبلغ عبر المصرف، وأي إلغاء لعملية دفع أو ردّ لها. وإذا بدا لك أن الخصم غير صحيح فتواصل مع Wayl ومصرفك، وراسلنا وسنزوّدك بتفاصيل طلبك لمساعدتك.",
        "وعند الدفع عبر Binance Pay يتم التحويل داخل تطبيق Binance وفق شروطها الخاصة. تنفّذ Binance، وهي شركة مستقلة، التحويل، ولا تطّلع SentenceStep أبدًا على كلمة مرور Binance أو محفظتك. وتتحمّل Binance وحسابك أنت المسؤولية عن التحويل نفسه: توفّر الخدمة، وأي رسوم أو حدود تطبّقها Binance عليك، وأخطاء ما ترسله، كاختيار عملة أو مبلغ أو معرّف Binance غير صحيح. والتحويل بالعملات الرقمية لا يمكن عكسه بطلب رد المبلغ عبر المصرف. ولا يُحتسب إلا ما أُرسل بعملة USDT عبر Binance Pay بما لا يقل عن السعر الظاهر، ولا يتم التفعيل تلقائيًا إلا إذا كُتب رمز الطلب في الملاحظة. وإن أُرسل شيء آخر أو تُرك الرمز فراسلنا مع رمز طلبك وتفاصيل التحويل وسنراجعه.",
      ],
    },
    {
      heading: "المبيعات نهائية",
      paragraphs: [
        "لأن الخطة المميّزة وصول رقمي يبدأ فورًا، فكل عمليات الشراء نهائية ولا تقدّم SentenceStep استرجاعًا للمبلغ، سواء بسبب تغيير الرأي أو لأيام لم تُستخدم أو لأنك توقفت عن استخدام SentenceStep. لا يقيّد هذا أي حقوق تمنحك إياها القوانين في بلدك.",
      ],
    },
    {
      heading: "استخدام SentenceStep",
      paragraphs: [
        "استخدم SentenceStep لتعلّمك الشخصي. لا تنسخ محتوانا ولا تسحبه آليًا ولا تعد بيعه، ولا تحاول تعطيل الخدمة أو إرهاقها أو الالتفاف على الخطة المميّزة، ولا تستخدم حساب شخص آخر. يجوز لنا إيقاف الحساب أو إغلاقه عند المخالفة، وإذا حدث ذلك بسبب مخالفة هذه الشروط فلا تُسترد الأيام المدفوعة.",
      ],
    },
    {
      heading: "فيديوهات YouTube",
      paragraphs: [
        `يعرض قسم «فيديو» مقاطع من YouTube في مشغّل YouTube نفسه، باستخدام خدمات YouTube API Services. وباستخدامك هذا القسم فإنك توافق أيضًا على الالتزام بشروط خدمة YouTube (${YOUTUBE_TERMS_URL}). المقاطع ليست لنا: تبقى على YouTube وتظل ملكًا لأصحابها.`,
      ],
    },
    {
      heading: "محتوانا وبياناتك",
      paragraphs: [
        "الدروس والصوتيات والترجمات والتصميم ملك لنا أو مستخدمة بإذن. يمكنك استخدامها للتعلّم لا لإعادة نشرها. تقدّمك وإعداداتك لك، وطريقة تعاملنا معها موضّحة في سياسة الخصوصية.",
      ],
    },
    {
      heading: "التغييرات وتوفّر الخدمة",
      paragraphs: [
        "نواصل تطوير SentenceStep، لذا قد يتغيّر المحتوى والميزات، وقد تتوقف الخدمة أحيانًا. لا نضمن عملها دون انقطاع. قد نحدّث هذه الشروط؛ وعندها نغيّر التاريخ أعلاه، واستمرارك في الاستخدام بعد ذلك يعني قبولك للتحديث.",
      ],
    },
    {
      heading: "مسؤوليتنا",
      paragraphs: [
        "تُقدَّم SentenceStep «كما هي». نبذل جهدنا لتكون دقيقة ومتاحة، لكن لا نعد بخلوها من الأخطاء ولا بتحقيق نتيجة معيّنة. وبالقدر الذي يسمح به القانون، لا نتحمّل الخسائر غير المباشرة أو التبعية، ولا الخدمات التي تديرها جهات أخرى مثل Wayl أو Binance أو مصرفك أو جهة إصدار بطاقتك، بما في ذلك توفّرها وتأخّرها ورسومها وأسعار صرفها وأخطاؤها. ويقتصر إجمالي مسؤوليتنا في أي مطالبة على المبلغ الذي دفعته مقابل الخطة المميّزة خلال الأشهر الاثني عشر السابقة لها.",
      ],
    },
    {
      heading: "إغلاق حسابك",
      paragraphs: [
        "يمكنك حذف حسابك في أي وقت من الإعدادات. الحذف يزيل ملفك وبيانات تعلّمك وينهي أي أيام مميّزة متبقية دون استرداد. نحتفظ بسجلات المدفوعات بالقدر الذي تتطلبه المحاسبة والالتزامات القانونية.",
      ],
    },
    {
      heading: "القانون الحاكم",
      paragraphs: ["تخضع هذه الشروط لقوانين العراق."],
    },
    {
      heading: "التواصل",
      paragraphs: [`للأسئلة والمشاكل: ${SUPPORT_EMAIL}`],
    },
  ],
};

const PRIVACY_EN: LegalDocument = {
  title: "Privacy Policy",
  updated: "Last updated: 26 December 2026",
  intro:
    "This page explains what SentenceStep collects, why, and who helps us run it. We don't sell your data and we don't share it with advertisers.",
  sections: [
    {
      heading: "What we collect",
      bullets: [
        "Account: your email address, a display name if you give one, and your password (kept only as a secure hash by our sign-in provider). If you sign in with Google, we receive your Google email and name.",
        "Learning: your lessons and attempts, progress, streaks, points, mistakes, word-list progress, settings and preferences.",
        "Country: the country you choose when you set up your account, and the country your connection appears to come from, which our hosting provider tells us when you open the upgrade page, a locked lesson or word list, or start a payment. We use that only to pick the price that applies to you.",
        "Payments: when you buy Premium we keep a record of the order (plan, price, amount, status and dates) and the reference from our payment partner. Your card or wallet details are entered on our payment partner's page and never reach us. If you pay with Binance Pay we also keep what Binance shows us about your transfer: its transaction ID, time, amount and coin, the note you wrote (the order code), and your Binance ID and display name as Binance reports them. While the Binance Pay payment page is open we also record, so we can fix payment problems, when it was opened and left, how long it stayed open, whether you copied the ID or the order code, your approximate location (the country, and the city where available), your time zone and language, and the kind of device and browser. This record does not include your IP address. We never see your Binance password or wallet.",
        "Messages: the reports and emails you send us, and our replies.",
        "Ratings: if you rate the app, your stars, your comment, the lesson you had just finished and your language. If you are signed in we keep it with your account and may answer you at your account email; if not, you can leave an email so we can answer you. We may show a rating and its comment on our website, never with your name or email, and only after we have approved it.",
        "Technical and usage: basic error and performance information, simple events about what you do in the app (such as finishing a lesson or opening the upgrade page) which we store ourselves, and settings kept in your browser, such as language and theme, your progress if you don't have an account, and a cookie that lasts one hour and remembers which lesson you were on when you started a payment, so we can take you back to it.",
      ],
    },
    {
      heading: "How we use it",
      bullets: [
        "To provide the lessons and save your progress.",
        "To process purchases, activate Premium and show you the right price.",
        "To send the emails you would expect: a welcome, a receipt when you buy Premium, account notices such as Premium ending, reminders and milestones you can switch off in Settings, and replies to your messages.",
        "To fix problems, protect the service from abuse and improve the lessons.",
      ],
    },
    {
      heading: "Who helps us run SentenceStep",
      paragraphs: ["Each of these receives only what it needs to do its job:"],
      bullets: [
        "Supabase: our database and sign-in.",
        "DigitalOcean: the servers that run SentenceStep, including a small one in Germany that reads the Binance Pay transfers we receive.",
        "Cloudflare: sits in front of it to keep it fast and safe, and tells us your approximate country from your connection.",
        "Wayl: payments. Wayl is an independent company: what you give them on their page, such as your name, phone number and card or wallet details, is handled under Wayl's own terms and privacy policy.",
        "Binance: only if you pay with Binance Pay. Binance is an independent company: the transfer is made in your Binance app under Binance's own terms and privacy policy, and we read the incoming transfers of our own account to match them to your order.",
        "Resend: sending emails.",
        "Where enabled: Sentry for error monitoring, and Cloudflare Turnstile to check that sign-ups come from a person.",
        `Microsoft Clarity: records how visits go (the pages opened, taps, scrolling and what the screen shows), so we can find what is broken or confusing. What you type in form fields, such as your email or password, is hidden in these recordings. If you are signed in, the recording is tied to a random account number, scrambled in your browser before it is sent; we don't send your name or email with it. Recordings are normally kept for 30 days, and some for up to 9 months. Clarity uses cookies, and Microsoft handles this data as described in its privacy statement (${MICROSOFT_PRIVACY_URL}).`,
        "Google: only if you choose “Continue with Google”. If you rate the app, your rating and comment are saved in our database and, as a backup, in a spreadsheet we control.",
        `YouTube (Google): only if you open the Video section. Its videos are played by YouTube's own player through YouTube API Services, so while a video plays YouTube and Google may collect data about your viewing, as described in the Google Privacy Policy (${GOOGLE_PRIVACY_URL}). We don't ask YouTube for any information about you. SentenceStep itself records only which of its videos you open and finish there, and how accurately you typed them, like the rest of your learning.`,
        "Your browser's push service: only if you turn on notifications.",
      ],
    },
    {
      heading: "What we don't do",
      paragraphs: [
        "We don't sell your personal data, we don't show ads, and we don't share your data with advertisers.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "Your account and learning data stay until you delete your account. Payment records are kept for as long as accounting and legal obligations require, even after an account is deleted. Reports and emails you send us are kept so we can help you and improve the service.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "In Settings you can download your data as a file, change your email and notification preferences, turn push notifications on or off, and delete your account. To correct your data or ask about it, email us.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "Your data is stored with Supabase over encrypted connections, access is limited to what the service needs, and your card details never pass through our servers. No online service can promise perfect security, but we take care to protect yours.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: ["If we change how we use your data, we will update this page and its date."],
    },
    {
      heading: "Contact",
      paragraphs: [`Questions about your data: ${SUPPORT_EMAIL}`],
    },
  ],
};

const PRIVACY_AR: LegalDocument = {
  title: "سياسة الخصوصية",
  updated: "آخر تحديث: 26 ديسمبر 2026",
  intro:
    "توضّح هذه الصفحة ما الذي تجمعه SentenceStep ولماذا ومن يساعدنا في تشغيلها. لا نبيع بياناتك ولا نشاركها مع المعلنين.",
  sections: [
    {
      heading: "ما الذي نجمعه",
      bullets: [
        "الحساب: بريدك الإلكتروني واسم العرض (إن قدّمته) وكلمة المرور (تُحفظ فقط على شكل بصمة مشفّرة لدى مزوّد تسجيل الدخول). وإذا سجّلت الدخول عبر Google نستلم بريدك واسمك من Google.",
        "التعلّم: دروسك ومحاولاتك وتقدّمك وسلاسل أيامك ونقاطك وأخطاؤك وتقدّمك في قوائم الكلمات وإعداداتك وتفضيلاتك.",
        "البلد: البلد الذي تختاره عند إعداد حسابك، والبلد الذي يبدو أن اتصالك صادر منه، ونحصل عليه من مزوّد الاستضافة عند فتح صفحة الترقية أو درس أو قائمة كلمات مقفولة أو بدء الدفع. نستخدمه فقط لتحديد السعر المناسب لك.",
        "المدفوعات: عند شراء الخطة المميّزة نحتفظ بسجل الطلب (الباقة والسعر والمبلغ والحالة والتواريخ) وبالرقم المرجعي من شريك الدفع. أما بيانات بطاقتك أو محفظتك فتُدخلها في صفحة شريك الدفع ولا تصل إلينا. وإذا دفعت عبر Binance Pay نحتفظ أيضًا بما تُظهره لنا Binance عن تحويلك: رقم المعاملة ووقتها ومبلغها وعملتها، والملاحظة التي كتبتها (رمز الطلب)، ومعرّف Binance الخاص بك واسم العرض كما تذكرهما Binance. وأثناء فتح صفحة دفع Binance Pay نسجّل أيضًا، لنتمكن من حل مشكلات الدفع، وقت فتحها ومغادرتها ومدة بقائها مفتوحة، وهل نسخت المعرّف أو رمز الطلب، وموقعك التقريبي (الدولة، والمدينة إن توفّرت)، ومنطقتك الزمنية ولغتك، ونوع الجهاز والمتصفح. ولا يتضمن هذا السجل عنوان IP الخاص بك. ولا نطّلع أبدًا على كلمة مرور Binance أو محفظتك.",
        "الرسائل: البلاغات ورسائل البريد التي ترسلها لنا وردودنا عليها.",
        "التقييمات: إذا قيّمت التطبيق نحفظ نجومك وملاحظتك والدرس الذي أنهيته للتو ولغتك. وإن كنت مسجّلاً نحفظها مع حسابك وقد نردّ عليك على بريد حسابك؛ وإن لم تكن مسجّلاً فيمكنك ترك بريدك لنردّ عليك. وقد نعرض التقييم وملاحظته في موقعنا، ولا نعرض اسمك أو بريدك أبدًا، ولا نعرضه إلا بعد أن نوافق عليه.",
        "تقنية واستخدام: معلومات أساسية عن الأخطاء والأداء، وأحداث بسيطة عمّا تفعله داخل التطبيق (مثل إكمال درس أو فتح صفحة الترقية) نحفظها لدينا، وإعدادات تُحفظ في متصفحك مثل اللغة والمظهر، وتقدّمك إن لم يكن لديك حساب، وكوكي يدوم ساعة واحدة يتذكّر الدرس الذي كنت عنده عند بدء الدفع لنعيدك إليه.",
      ],
    },
    {
      heading: "كيف نستخدمها",
      bullets: [
        "لتقديم الدروس وحفظ تقدّمك.",
        "لمعالجة المشتريات وتفعيل الخطة المميّزة وعرض السعر الصحيح لك.",
        "لإرسال رسائل البريد المتوقعة: ترحيب، وإيصال عند شراء الخطة المميّزة، وإشعارات الحساب مثل قرب انتهاء الخطة المميّزة، وتذكيرات وإنجازات يمكنك إيقافها من الإعدادات، وردود على رسائلك.",
        "لإصلاح المشاكل وحماية الخدمة من إساءة الاستخدام ولتحسين الدروس.",
      ],
    },
    {
      heading: "من يساعدنا في تشغيل SentenceStep",
      paragraphs: ["تستلم كل جهة منها ما تحتاجه فقط لأداء عملها:"],
      bullets: [
        "Supabase: قاعدة البيانات وتسجيل الدخول.",
        "DigitalOcean: الخوادم التي تشغّل SentenceStep، ومنها خادم صغير في ألمانيا يقرأ تحويلات Binance Pay التي نستلمها.",
        "Cloudflare: تقف أمامه لتسريعه وحمايته، وتخبرنا أيضًا ببلدك التقريبي من اتصالك.",
        "Wayl: المدفوعات. Wayl شركة مستقلة، وما تقدّمه لها في صفحتها، كاسمك ورقم هاتفك وبيانات بطاقتك أو محفظتك، يخضع لشروطها وسياسة الخصوصية الخاصة بها.",
        "Binance: فقط إذا دفعت عبر Binance Pay. Binance شركة مستقلة؛ يتم التحويل في تطبيقها وفق شروطها وسياسة الخصوصية الخاصة بها، ونقرأ التحويلات الواردة إلى حسابنا لنربطها بطلبك.",
        "Resend: إرسال رسائل البريد الإلكتروني.",
        "حيثما كانت مفعّلة: Sentry لمراقبة الأخطاء، وCloudflare Turnstile للتحقق من أن التسجيل يتم من شخص حقيقي.",
        `Microsoft Clarity: تسجّل كيف تسير الزيارة (الصفحات المفتوحة والنقرات والتمرير وما يظهر على الشاشة)، لنعرف ما هو معطّل أو غير واضح. ما تكتبه في الحقول، مثل بريدك أو كلمة مرورك، مخفيّ في هذه التسجيلات. وإذا سجّلت الدخول يُربط التسجيل برقم حساب عشوائي يتحوّل في متصفحك إلى رمز غير مقروء قبل إرساله، ولا نرسل معه اسمك أو بريدك. تُحفظ التسجيلات عادةً 30 يومًا، وبعضها حتى 9 أشهر. تستخدم Clarity ملفات كوكي، وتتعامل Microsoft مع هذه البيانات كما يوضح بيان الخصوصية لديها (${MICROSOFT_PRIVACY_URL}).`,
        "Google: فقط إذا اخترت «المتابعة عبر Google». وإذا قيّمت التطبيق تُحفظ درجتك وملاحظتك في قاعدة بياناتنا، ونسخة احتياطية منها في جدول بيانات نملكه.",
        `YouTube (Google): فقط إذا فتحت قسم «فيديو». تُشغَّل مقاطعه بمشغّل YouTube نفسه عبر YouTube API Services، لذا قد تجمع YouTube وGoogle بيانات عن مشاهدتك أثناء تشغيل المقطع كما توضحها سياسة خصوصية Google (${GOOGLE_PRIVACY_URL}). لا نطلب من YouTube أي معلومات عنك. وتسجّل SentenceStep نفسها فقط أيّ مقاطع القسم تفتحها وتُكملها ودقّة كتابتك فيها، مثل بقية تعلّمك.`,
        "خدمة الإشعارات في متصفحك: فقط إذا فعّلت الإشعارات.",
      ],
    },
    {
      heading: "ما لا نفعله",
      paragraphs: ["لا نبيع بياناتك الشخصية، ولا نعرض إعلانات، ولا نشاركها مع المعلنين."],
    },
    {
      heading: "مدة الاحتفاظ بالبيانات",
      paragraphs: [
        "تبقى بيانات الحساب والتعلّم إلى أن تحذف حسابك. وتُحفظ سجلات المدفوعات بالقدر الذي تتطلبه المحاسبة والالتزامات القانونية، حتى بعد حذف الحساب. وتبقى البلاغات والرسائل التي ترسلها لنا لنتمكّن من مساعدتك وتحسين الخدمة.",
      ],
    },
    {
      heading: "خياراتك",
      paragraphs: [
        "من الإعدادات يمكنك تنزيل بياناتك كملف، وتغيير تفضيلات البريد والإشعارات، وتشغيل الإشعارات أو إيقافها، وحذف حسابك. ولتصحيح بياناتك أو السؤال عنها راسلنا.",
      ],
    },
    {
      heading: "الأمان",
      paragraphs: [
        "تُحفظ بياناتك لدى Supabase عبر اتصالات مشفّرة، والوصول إليها محدود بما تحتاجه الخدمة، وبيانات بطاقتك لا تمرّ بخوادمنا أبدًا. لا توجد خدمة على الإنترنت تضمن الأمان الكامل، لكننا نعتني بحماية بياناتك.",
      ],
    },
    {
      heading: "التغييرات",
      paragraphs: ["إذا غيّرنا طريقة استخدامنا لبياناتك حدّثنا هذه الصفحة وتاريخها."],
    },
    {
      heading: "التواصل",
      paragraphs: [`للأسئلة حول بياناتك: ${SUPPORT_EMAIL}`],
    },
  ],
};

const TERMS_ES: LegalDocument = {
  title: "Términos del servicio",
  updated: "Última actualización: 1 de noviembre de 2026",
  intro:
    "Estos términos son el acuerdo entre tú y SentenceStep cuando usas sentencestep.com. Al crear una cuenta o usar el sitio, los aceptas. Si no estás de acuerdo, no uses SentenceStep.",
  sections: [
    {
      heading: "Qué es SentenceStep",
      paragraphs: [
        "SentenceStep es un servicio para practicar inglés en el que escuchas una frase y la escribes letra por letra, con lecciones, historias y listas de palabras. Una parte es gratuita; el resto es Premium.",
      ],
    },
    {
      heading: "Tu cuenta",
      paragraphs: [
        "Necesitas una cuenta para guardar tu progreso entre dispositivos y para comprar Premium. Danos una dirección de correo real, mantén tu contraseña en privado y avísanos si crees que otra persona ha usado tu cuenta. Eres responsable de lo que ocurra en tu cuenta. Cada cuenta es para una sola persona, así que no la compartas. Si tienes menos de 18 años, usa SentenceStep con el permiso de tu madre, padre o tutor, y pídele que haga cualquier compra.",
      ],
    },
    {
      heading: "Gratis y Premium",
      paragraphs: [
        "El plan gratuito incluye las lecciones y listas de palabras marcadas como gratuitas (por ahora, una selección de lecciones e historias y una lista de palabras inicial). Premium abre la biblioteca completa. Lo que es gratuito y lo que es Premium puede cambiar con el tiempo, y podemos ofrecer promociones gratuitas, pero una promoción nunca es una promesa de que algo seguirá siendo gratuito.",
      ],
    },
    {
      heading: "Comprar Premium",
      bullets: [
        "Premium es una compra única que da acceso durante un número fijo de días (30, 90 o 180, según el plan que elijas). No se renueva automáticamente y nunca volvemos a cobrarte a menos que decidas pagar de nuevo.",
        "Si compras otra vez mientras aún tienes Premium, los días nuevos se suman a los que te quedan.",
        "Los precios se muestran en dólares estadounidenses. Si pagas con Wayl, Wayl cobra el pago en dinares iraquíes, convertidos desde el precio en dólares a un tipo fijo, y su página de pago muestra el importe antes de que confirmes. Tu banco o el emisor de tu tarjeta puede aplicar su propio tipo de cambio o comisiones, que nosotros no controlamos.",
        "Si pagas con Binance Pay, envías el mismo precio en dólares en USDT (un USDT por cada dólar) mediante una transferencia de Binance Pay desde tu propia cuenta de Binance a la nuestra, y escribes en la nota de la transferencia el código de pedido que aparece en la página de pago. No aplicamos ningún tipo de cambio; Binance puede aplicarte sus propias comisiones o límites.",
        "Premium se activa automáticamente cuando se confirma el pago, normalmente en unos instantes. Con Binance Pay eso significa cuando llega tu transferencia con el código de pedido en la nota; sin el código solo podemos activar Premium después de comprobarlo a mano, lo que lleva más tiempo. Si pagaste y no está activo, usa la opción para informar de un problema con tu pago en la página de planes o escríbenos; lo comprobaremos y activaremos los días que pagaste.",
        "Los precios dependen de tu país y pueden cambiar. Un cambio nunca afecta a los días que ya has pagado.",
        "Los días de regalo de una promoción son días extra de acceso. No tienen valor en dinero.",
      ],
    },
    {
      heading: "Quién gestiona tu pago",
      paragraphs: [
        "Cuando pagas con tarjeta o monedero electrónico, pagas en la página de pago de nuestro socio de pagos, Wayl, una empresa independiente, y se aplican los términos propios de Wayl. Es Wayl, no SentenceStep, quien procesa tu pago; los datos de tu tarjeta o monedero se introducen en la página de Wayl y nunca nos llegan.",
        "Wayl y tu banco o el emisor de tu tarjeta son responsables del pago en sí: el cargo, el tipo de cambio y las comisiones que apliquen, los pagos rechazados o fallidos, los cargos duplicados, las disputas y contracargos, y cualquier anulación de un pago. Si un cargo te parece incorrecto, contacta con Wayl y con tu banco; escríbenos y te daremos los datos de tu pedido para ayudarte.",
        "Cuando pagas con Binance Pay, la transferencia se hace en tu aplicación de Binance según los términos propios de Binance. La realiza Binance, una empresa independiente, y SentenceStep nunca ve tu contraseña ni tu monedero de Binance. Binance y tu propia cuenta son responsables de la transferencia en sí: su disponibilidad, las comisiones o límites que Binance te aplique y los errores en lo que envías, como la moneda equivocada, el importe equivocado o el Binance ID equivocado. Una transferencia de criptomonedas no se puede revertir con un contracargo. Solo se acredita el USDT enviado por Binance Pay por al menos el precio mostrado, y solo se acredita automáticamente cuando el código de pedido está escrito en la nota. Si se envió otra cosa o faltó el código, escríbenos con tu código de pedido y los datos de la transferencia y lo comprobaremos.",
      ],
    },
    {
      heading: "Todas las ventas son definitivas",
      paragraphs: [
        "Como Premium es un acceso digital que empieza de inmediato, todas las compras son definitivas y SentenceStep no ofrece reembolsos, ya sea por un cambio de opinión, por días sin usar o porque hayas dejado de usar SentenceStep. Esto no limita los derechos que te reconozca la ley del lugar donde vives.",
      ],
    },
    {
      heading: "Uso de SentenceStep",
      paragraphs: [
        "Usa SentenceStep para tu propio aprendizaje. No copies, extraigas de forma automatizada ni revendas nuestro contenido, no intentes romper o sobrecargar el servicio, no eludas Premium ni uses la cuenta de otra persona. Podemos suspender o cerrar una cuenta que lo haga. Si eso ocurre por incumplir estos términos, los días pagados no se reembolsan.",
      ],
    },
    {
      heading: "Vídeos de YouTube",
      paragraphs: [
        `La sección Vídeo reproduce vídeos de YouTube en el propio reproductor de YouTube, mediante YouTube API Services. Al usar esa sección también aceptas quedar vinculado por los Términos del Servicio de YouTube (${YOUTUBE_TERMS_URL}). Los vídeos no son nuestros: siguen en YouTube y pertenecen a sus propietarios.`,
      ],
    },
    {
      heading: "Nuestro contenido y tus datos",
      paragraphs: [
        "Las lecciones, el audio, las traducciones y el diseño son nuestros o se usan con permiso. Puedes usarlos para aprender, no para volver a publicarlos. Tu progreso y tus ajustes son tuyos, y la forma en que los tratamos se describe en la Política de privacidad.",
      ],
    },
    {
      heading: "Cambios y disponibilidad",
      paragraphs: [
        "Seguimos mejorando SentenceStep, así que las funciones y el contenido pueden cambiar, y a veces el servicio puede no estar disponible. No prometemos un acceso sin interrupciones. Podemos actualizar estos términos; cuando lo hagamos cambiaremos la fecha de arriba, y si sigues usando SentenceStep después, aceptas la actualización.",
      ],
    },
    {
      heading: "Nuestra responsabilidad",
      paragraphs: [
        "SentenceStep se ofrece «tal cual». Trabajamos mucho para que sea preciso y esté disponible, pero no podemos prometer que no tendrá errores ni que te dará un resultado concreto. En la medida en que la ley lo permita, no respondemos de pérdidas indirectas o consecuentes, ni de servicios gestionados por terceros, como Wayl, Binance, tu banco o el emisor de tu tarjeta, incluidos su disponibilidad, retrasos, comisiones, tipos de cambio y errores. Nuestra responsabilidad total por cualquier reclamación se limita al importe que pagaste por Premium en los 12 meses anteriores.",
      ],
    },
    {
      heading: "Cerrar tu cuenta",
      paragraphs: [
        "Puedes eliminar tu cuenta en cualquier momento en Configuración. Al eliminarla se borran tu perfil y tus datos de aprendizaje, y terminan sin reembolso los días de Premium que te queden. Conservamos los registros de pago durante el tiempo que exijan las obligaciones contables y legales.",
      ],
    },
    {
      heading: "Ley aplicable",
      paragraphs: ["Estos términos se rigen por las leyes de Irak."],
    },
    {
      heading: "Contacto",
      paragraphs: [`Preguntas o problemas: ${SUPPORT_EMAIL}`],
    },
  ],
};

const PRIVACY_ES: LegalDocument = {
  title: "Política de privacidad",
  updated: "Última actualización: 26 de diciembre de 2026",
  intro:
    "Esta página explica qué recoge SentenceStep, por qué y quién nos ayuda a hacerlo funcionar. No vendemos tus datos ni los compartimos con anunciantes.",
  sections: [
    {
      heading: "Qué recogemos",
      bullets: [
        "Cuenta: tu dirección de correo, un nombre visible si lo indicas y tu contraseña (nuestro proveedor de inicio de sesión la guarda solo como un hash seguro). Si inicias sesión con Google, recibimos tu correo y tu nombre de Google.",
        "Aprendizaje: tus lecciones e intentos, progreso, rachas, puntos, errores, avance en las listas de palabras, ajustes y preferencias.",
        "País: el país que eliges al configurar tu cuenta y el país desde el que parece venir tu conexión, que nuestro proveedor de alojamiento nos indica cuando abres la página de planes, una lección o lista de palabras bloqueada, o empiezas un pago. Solo lo usamos para elegir el precio que te corresponde.",
        "Pagos: cuando compras Premium guardamos un registro del pedido (plan, precio, importe, estado y fechas) y la referencia de nuestro socio de pagos. Los datos de tu tarjeta o monedero se introducen en la página de nuestro socio de pagos y nunca nos llegan. Si pagas con Binance Pay también guardamos lo que Binance nos muestra de tu transferencia: su identificador de transacción, hora, importe y moneda, la nota que escribiste (el código de pedido), y tu Binance ID y nombre visible tal como los comunica Binance. Mientras la página de pago de Binance Pay está abierta también registramos, para poder resolver problemas de pago, cuándo se abrió y se cerró, cuánto tiempo estuvo abierta, si copiaste el ID o el código de pedido, tu ubicación aproximada (el país y, si está disponible, la ciudad), tu zona horaria e idioma, y el tipo de dispositivo y navegador. Este registro no incluye tu dirección IP. Nunca vemos tu contraseña ni tu monedero de Binance.",
        "Mensajes: los avisos y correos que nos envías, y nuestras respuestas.",
        "Valoraciones: si valoras la aplicación, tus estrellas, tu comentario, la lección que acababas de terminar y tu idioma. Si has iniciado sesión, las guardamos con tu cuenta y podemos responderte al correo de tu cuenta; si no, puedes dejar un correo para que te respondamos. Podemos mostrar una valoración y su comentario en nuestro sitio web, nunca con tu nombre ni tu correo, y solo después de haberla aprobado.",
        "Datos técnicos y de uso: información básica sobre errores y rendimiento, eventos sencillos sobre lo que haces en la aplicación (como terminar una lección o abrir la página de planes), que guardamos nosotros mismos, y ajustes guardados en tu navegador, como el idioma y el tema, tu progreso si no tienes cuenta, y una cookie que dura una hora y recuerda en qué lección estabas al empezar un pago, para poder llevarte de vuelta a ella.",
      ],
    },
    {
      heading: "Cómo los usamos",
      bullets: [
        "Para ofrecerte las lecciones y guardar tu progreso.",
        "Para procesar compras, activar Premium y mostrarte el precio correcto.",
        "Para enviarte los correos que cabe esperar: una bienvenida, un recibo cuando compras Premium, avisos de la cuenta como el fin de Premium, recordatorios y logros que puedes desactivar en Configuración, y respuestas a tus mensajes.",
        "Para resolver problemas, proteger el servicio de abusos y mejorar las lecciones.",
      ],
    },
    {
      heading: "Quién nos ayuda a hacer funcionar SentenceStep",
      paragraphs: ["Cada uno recibe solo lo que necesita para hacer su trabajo:"],
      bullets: [
        "Supabase: nuestra base de datos y el inicio de sesión.",
        "DigitalOcean: los servidores que hacen funcionar SentenceStep, incluido uno pequeño en Alemania que lee las transferencias de Binance Pay que recibimos.",
        "Cloudflare: está delante del servicio para mantenerlo rápido y seguro, y nos indica tu país aproximado a partir de tu conexión.",
        "Wayl: pagos. Wayl es una empresa independiente: lo que les das en su página, como tu nombre, tu número de teléfono y los datos de tu tarjeta o monedero, se trata según los términos y la política de privacidad propios de Wayl.",
        "Binance: solo si pagas con Binance Pay. Binance es una empresa independiente: la transferencia se hace en tu aplicación de Binance según los términos y la política de privacidad propios de Binance, y nosotros leemos las transferencias que llegan a nuestra propia cuenta para asociarlas a tu pedido.",
        "Resend: envío de correos.",
        "Cuando están activados: Sentry, para vigilar los errores, y Cloudflare Turnstile, para comprobar que los registros vienen de una persona.",
        `Microsoft Clarity: graba cómo transcurren las visitas (las páginas abiertas, los toques, el desplazamiento y lo que muestra la pantalla) para que podamos encontrar lo que falla o no se entiende. Lo que escribes en los campos, como tu correo o tu contraseña, queda oculto en estas grabaciones. Si has iniciado sesión, la grabación se vincula a un número de cuenta aleatorio, que se convierte en un código ilegible en tu navegador antes de enviarse; no enviamos con ella tu nombre ni tu correo. Las grabaciones se conservan normalmente 30 días, y algunas hasta 9 meses. Clarity usa cookies, y Microsoft trata estos datos como se describe en su declaración de privacidad (${MICROSOFT_PRIVACY_URL}).`,
        "Google: solo si eliges continuar con Google. Si valoras la aplicación, tu valoración y tu comentario se guardan en nuestra base de datos y, como copia de seguridad, en una hoja de cálculo que controlamos nosotros.",
        `YouTube (Google): solo si abres la sección Vídeo. Sus vídeos se reproducen en el propio reproductor de YouTube mediante YouTube API Services, así que mientras se reproduce un vídeo YouTube y Google pueden recoger datos sobre lo que ves, como se describe en la Política de Privacidad de Google (${GOOGLE_PRIVACY_URL}). No pedimos a YouTube ninguna información sobre ti. SentenceStep solo registra qué vídeos suyos abres y terminas ahí y con qué precisión los escribiste, como el resto de tu aprendizaje.`,
        "El servicio de notificaciones de tu navegador: solo si activas las notificaciones.",
      ],
    },
    {
      heading: "Lo que no hacemos",
      paragraphs: [
        "No vendemos tus datos personales, no mostramos anuncios y no compartimos tus datos con anunciantes.",
      ],
    },
    {
      heading: "Cuánto tiempo los guardamos",
      paragraphs: [
        "Los datos de tu cuenta y de tu aprendizaje se conservan hasta que eliminas tu cuenta. Los registros de pago se guardan durante el tiempo que exijan las obligaciones contables y legales, incluso después de eliminar una cuenta. Los avisos y correos que nos envías se guardan para poder ayudarte y mejorar el servicio.",
      ],
    },
    {
      heading: "Tus opciones",
      paragraphs: [
        "En Configuración puedes descargar tus datos en un archivo, cambiar tus preferencias de correo y notificaciones, activar o desactivar las notificaciones push y eliminar tu cuenta. Para corregir tus datos o preguntar por ellos, escríbenos un correo.",
      ],
    },
    {
      heading: "Seguridad",
      paragraphs: [
        "Tus datos se guardan en Supabase mediante conexiones cifradas, el acceso se limita a lo que el servicio necesita y los datos de tu tarjeta nunca pasan por nuestros servidores. Ningún servicio en línea puede prometer una seguridad perfecta, pero ponemos cuidado en proteger la tuya.",
      ],
    },
    {
      heading: "Cambios",
      paragraphs: [
        "Si cambiamos la forma en que usamos tus datos, actualizaremos esta página y su fecha.",
      ],
    },
    {
      heading: "Contacto",
      paragraphs: [`Preguntas sobre tus datos: ${SUPPORT_EMAIL}`],
    },
  ],
};

export const TERMS: Record<LegalLanguage, LegalDocument> = {
  en: TERMS_EN,
  ar: TERMS_AR,
  es: TERMS_ES,
};
export const PRIVACY: Record<LegalLanguage, LegalDocument> = {
  en: PRIVACY_EN,
  ar: PRIVACY_AR,
  es: PRIVACY_ES,
};
