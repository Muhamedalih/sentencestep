import type { SupportLocale } from "@/lib/i18n/locales";

/** The steps of the page after paying, lowest first: what a plan opens. */
export type ShelfKey = "texts" | "episodes" | "stories" | "words";

/** The words of the page after paying (components/billing/after-payment), in every one of its states. */
export interface AfterPaymentStrings {
  /** Two lines: the money has arrived, and what that opened. */
  paidTitle: string;
  renewedTitle: string;
  /** {date}: the last day of the plan. */
  activeUntil: string;
  active: string;
  renewedNote: string;
  /** A step before it opens: the section's name. */
  section: Record<ShelfKey, string>;
  /** Under a step's number once it is open. */
  unit: (key: ShelfKey, count: number) => string;
  /** {days} */
  planTitle: string;
  planPace: string;
  planTexts: string;
  planStories: string;
  planWords: string;
  planSentences: string;
  start: string;
  /** {n}: minutes. */
  startNote: string;
  resume: string;
  resumeNote: string;
  goOn: string;
  pendingTitle: string;
  pendingLead: string;
  pendingNote: string;
  reviewTitle: string;
  reviewLead: string;
  reviewNote: string;
  failedTitle: string;
  failedLead: string;
  failedNote: string;
  missingTitle: string;
  missingNote: string;
  retry: string;
  back: string;
  report: string;
}

const AR_UNITS: Record<ShelfKey, { one: string; few: string; many: string }> = {
  texts: { one: "نص", few: "نصوص", many: "نصاً" },
  episodes: { one: "حلقة", few: "حلقات", many: "حلقة" },
  stories: { one: "قصة", few: "قصص", many: "قصة" },
  words: { one: "كلمة", few: "كلمات", many: "كلمة" },
};

const ar: AfterPaymentStrings = {
  paidTitle: "تم الدفع، شكراً لك\nكل شيء مفتوح الآن",
  renewedTitle: "تجدّد اشتراكك",
  activeUntil: "الخطة المميزة فعّالة حتى {date}",
  active: "الخطة المميزة فعّالة",
  renewedNote: "لم يتغير شيء في حسابك: كلماتك وتقدمك في مكانها.",
  section: { texts: "النصوص", episodes: "المسلسلات", stories: "القصص", words: "المفردات" },
  unit: (key, count) => {
    const last = count % 100;
    const forms = AR_UNITS[key];
    return last >= 3 && last <= 10 ? forms.few : last >= 11 ? forms.many : forms.one;
  },
  planTitle: "أول {days} يوماً",
  planPace: "جلسة كل يوم",
  planTexts: "نصاً تسمعه",
  planStories: "قصة تكتبها",
  planWords: "كلمة",
  planSentences: "جملة تقريباً",
  start: "ابدأ اليوم الأول",
  startNote: "نحو {n} دقيقة",
  resume: "أكمل درسك",
  resumeNote: "من حيث توقفت",
  goOn: "تابع التعلم",
  pendingTitle: "جارٍ تأكيد دفعتك…",
  pendingLead: "يستغرق هذا عادةً بضع ثوانٍ، والصفحة تتحدّث تلقائياً.",
  pendingNote: "إذا طال الأمر فلا تدفع مرة أخرى. تُفعَّل خطتك وحدها فور وصول التأكيد.",
  reviewTitle: "نراجع دفعتك",
  reviewLead: "تحتاج هذه الدفعة إلى مراجعة يدوية سريعة.",
  reviewNote: "لا تدفع مرة أخرى. تُفعَّل خطتك فور تأكيد الدفعة.",
  failedTitle: "لم يكتمل الدفع",
  failedLead: "لذلك لم تُفعَّل الخطة المميزة.",
  failedNote: "يمكنك المحاولة مرة أخرى متى شئت، أو أخبرنا بما حدث معك.",
  missingTitle: "لم نعثر على هذه الدفعة",
  missingNote: "إن كنت قد دفعت فأخبرنا، وسنبحث عنها.",
  retry: "حاول مرة أخرى",
  back: "العودة إلى التعلم",
  report: "أبلغ عن مشكلة",
};

const units =
  (forms: Record<ShelfKey, readonly [one: string, many: string]>) =>
  (key: ShelfKey, count: number) =>
    forms[key][count === 1 ? 0 : 1];

const en: AfterPaymentStrings = {
  paidTitle: "Paid. Thank you!\nEverything is open",
  renewedTitle: "Your plan is renewed",
  activeUntil: "Premium is active until {date}",
  active: "Premium is active",
  renewedNote:
    "Nothing changed in your account: your words and your progress are where you left them.",
  section: { texts: "Texts", episodes: "Series", stories: "Stories", words: "Words" },
  unit: units({
    texts: ["text", "texts"],
    episodes: ["episode", "episodes"],
    stories: ["story", "stories"],
    words: ["word", "words"],
  }),
  planTitle: "Your first {days} days",
  planPace: "One session a day",
  planTexts: "texts to hear",
  planStories: "stories to write",
  planWords: "words",
  planSentences: "sentences or so",
  start: "Start day one",
  startNote: "About {n} minutes",
  resume: "Continue your lesson",
  resumeNote: "From where you stopped",
  goOn: "Continue learning",
  pendingTitle: "Confirming your payment…",
  pendingLead: "This usually takes a few seconds, and the page updates by itself.",
  pendingNote:
    "If it takes longer, don't pay again. Your plan turns on by itself as soon as the payment is confirmed.",
  reviewTitle: "We're reviewing your payment",
  reviewLead: "This payment needs a quick check by hand.",
  reviewNote: "Don't pay again. Your plan turns on as soon as the payment is confirmed.",
  failedTitle: "Payment not completed",
  failedLead: "So Premium was not turned on.",
  failedNote: "You can try again whenever you like, or tell us what happened.",
  missingTitle: "We couldn't find that payment",
  missingNote: "If you have paid, tell us and we will look for it.",
  retry: "Try again",
  back: "Back to learning",
  report: "Report a problem",
};

const es: AfterPaymentStrings = {
  paidTitle: "Pagado. ¡Gracias!\nTodo está abierto",
  renewedTitle: "Tu plan se ha renovado",
  activeUntil: "Premium activo hasta el {date}",
  active: "Premium está activo",
  renewedNote: "Nada ha cambiado en tu cuenta: tus palabras y tu progreso siguen en su sitio.",
  section: { texts: "Textos", episodes: "Series", stories: "Historias", words: "Palabras" },
  unit: units({
    texts: ["texto", "textos"],
    episodes: ["episodio", "episodios"],
    stories: ["historia", "historias"],
    words: ["palabra", "palabras"],
  }),
  planTitle: "Tus primeros {days} días",
  planPace: "Una sesión al día",
  planTexts: "textos",
  planStories: "historias",
  planWords: "palabras",
  planSentences: "frases, aprox.",
  start: "Empezar el primer día",
  startNote: "Unos {n} minutos",
  resume: "Continúa tu lección",
  resumeNote: "Desde donde la dejaste",
  goOn: "Seguir aprendiendo",
  pendingTitle: "Confirmando tu pago…",
  pendingLead: "Suele tardar unos segundos y la página se actualiza sola.",
  pendingNote:
    "Si tarda más, no vuelvas a pagar. Tu plan se activa solo en cuanto se confirme el pago.",
  reviewTitle: "Estamos revisando tu pago",
  reviewLead: "Este pago necesita una revisión manual rápida.",
  reviewNote: "No vuelvas a pagar. Tu plan se activa en cuanto se confirme el pago.",
  failedTitle: "Pago no completado",
  failedLead: "Por eso Premium no se activó.",
  failedNote: "Puedes intentarlo de nuevo cuando quieras, o contarnos qué pasó.",
  missingTitle: "No encontramos ese pago",
  missingNote: "Si has pagado, avísanos y lo buscaremos.",
  retry: "Intentar de nuevo",
  back: "Volver a aprender",
  report: "Informar de un problema",
};

/** A noun after a number stays singular in Turkish. */
const TR_UNITS: Record<ShelfKey, string> = {
  texts: "metin",
  episodes: "bölüm",
  stories: "hikaye",
  words: "kelime",
};

const tr: AfterPaymentStrings = {
  paidTitle: "Ödendi, teşekkürler!\nArtık her şey açık",
  renewedTitle: "Aboneliğiniz yenilendi",
  activeUntil: "Premium {date} tarihine kadar etkin",
  active: "Premium etkin",
  renewedNote: "Hesabınızda hiçbir şey değişmedi: kelimeleriniz ve ilerlemeniz yerinde duruyor.",
  section: { texts: "Metinler", episodes: "Diziler", stories: "Hikayeler", words: "Kelimeler" },
  unit: (key) => TR_UNITS[key],
  planTitle: "İlk {days} gününüz",
  planPace: "Günde bir oturum",
  planTexts: "dinlenecek metin",
  planStories: "yazılacak hikaye",
  planWords: "kelime",
  planSentences: "cümle kadar",
  start: "Birinci güne başla",
  startNote: "Yaklaşık {n} dakika",
  resume: "Dersine devam et",
  resumeNote: "Kaldığınız yerden",
  goOn: "Öğrenmeye devam et",
  pendingTitle: "Ödemeniz onaylanıyor…",
  pendingLead: "Bu genellikle birkaç saniye sürer ve sayfa kendiliğinden güncellenir.",
  pendingNote:
    "Daha uzun sürerse tekrar ödeme yapmayın. Ödeme onaylanınca planınız kendiliğinden açılır.",
  reviewTitle: "Ödemenizi inceliyoruz",
  reviewLead: "Bu ödemenin hızlı bir elle kontrole ihtiyacı var.",
  reviewNote: "Tekrar ödeme yapmayın. Ödeme onaylanınca planınız açılır.",
  failedTitle: "Ödeme tamamlanmadı",
  failedLead: "Bu yüzden Premium etkinleştirilmedi.",
  failedNote: "İstediğiniz zaman tekrar deneyebilir veya ne olduğunu bize yazabilirsiniz.",
  missingTitle: "Bu ödemeyi bulamadık",
  missingNote: "Ödeme yaptıysanız bize bildirin, arayalım.",
  retry: "Tekrar dene",
  back: "Öğrenmeye dön",
  report: "Sorun bildir",
};

const STRINGS: Record<SupportLocale, AfterPaymentStrings> = { ar, es, tr };

export function afterPaymentStrings(locale: SupportLocale | null | undefined): AfterPaymentStrings {
  return locale ? STRINGS[locale] : en;
}
