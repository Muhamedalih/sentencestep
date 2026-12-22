import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words of the upgrade pop-up (permission upgradeModal), in Arabic, Spanish, English and, for the
 * redesigned subscribe pop-up only, Turkish. Kept here, not in the shared dictionaries, so nothing else that
 * is being edited there is touched while admins try the pop-up. No figure about the library is
 * written in it on purpose: it says how big and how alive the library is in words, so no number
 * can go stale.
 */
export interface UpgradeModalStrings {
  close: string;
  back: string;
  loading: string;
  /** Said before the title of the locked card the learner pressed. */
  contextLabel: string;
  heading: string;
  subheading: string;
  /** {count} */
  ratingsLine: string;
  /** {rating} */
  ratingAria: string;
  /** {sentences} {days} */
  progressBoth: string;
  /** {sentences} */
  progressSentences: string;
  rowStoriesTitle: string;
  rowStoriesText: string;
  rowLessonsTitle: string;
  rowLessonsText: string;
  rowWordsTitle: string;
  rowWordsText: string;
  rowPassagesTitle: string;
  rowPassagesText: string;
  rowGrowingTitle: string;
  rowGrowingText: string;
  /** {amount}: the per-month price of the 6-month plan, in dollars. */
  compareLine: string;
  /** {amount} */
  startFrom: string;
  trustLine: string;
  signInToUpgrade: string;
  chooseHeading: string;
  chooseSub: string;
  methodHeading: string;
  /** {amount} */
  payOnce: string;
  perMonth: string;
  /** Written after a monthly amount in pounds, e.g. "63 ج / شهر". */
  egpPerMonth: string;
  /** Written after an amount in pounds, e.g. "376 جنيه". */
  egpUnit: string;
  mostChosen: string;
  bestValue: string;
  cardTitle: string;
  cardDesc: string;
  binanceDesc: string;
  egyptDesc: string;
  /** Under the first button, for a visitor in Egypt only. */
  egyptNote: string;
  /** Under egyptNote: "from {amount} a month". */
  egyptNoteFrom: string;
  autoPicked: string;
  /** {amount} */
  pay: string;
  /** {amount} {method} */
  payVia: string;
  redirecting: string;
  loadError: string;
}

const ar: UpgradeModalStrings = {
  close: "إغلاق",
  back: "رجوع",
  loading: "جارٍ التحميل…",
  contextLabel: "ضغطتَ على:",
  heading: "افتح مكتبة الإنجليزية كاملة",
  subheading: "اسمع الجملة، اكتبها حرفًا حرفًا، وتثبت في ذاكرتك",
  ratingsLine: "أكثر من {count} تقييم",
  ratingAria: "متوسط التقييم {rating} من 5",
  progressBoth: "كتبتَ {sentences} جملة خلال {days} أيام. الباقي ينتظرك.",
  progressSentences: "كتبتَ {sentences} جملة. الباقي ينتظرك.",
  rowStoriesTitle: "مكتبة ضخمة من القصص",
  rowStoriesText: "لكل مستوى، من الأسهل إلى الأصعب",
  rowLessonsTitle: "كل الدروس بتسلسلها الكامل",
  rowLessonsText: "تتقدم خطوة بخطوة بلا أي حاجز",
  rowWordsTitle: "بحر من الكلمات",
  rowWordsText: "قوائم واسعة تكتبها وتسمعها حتى ترسخ",
  rowPassagesTitle: "نصوص من الحياة الواقعية",
  rowPassagesText: "مشاهد حقيقية بصوت واضح",
  rowGrowingTitle: "مكتبة تكبر باستمرار",
  rowGrowingText: "كل جديد نضيفه يصلك مجانًا",
  compareLine:
    "تطبيقات تعلّم اللغات المعروفة تكلّف عادةً بين $7 و$18 شهريًا. هنا تدفع {amount} شهريًا فقط.",
  startFrom: "ابدأ من {amount} شهريًا",
  trustLine: "دفع آمن · لا يوجد تجديد تلقائي · اشتراك لمرة واحدة · يُفتح فور الدفع",
  signInToUpgrade: "سجّل الدخول للترقية",
  chooseHeading: "اختر خطتك",
  chooseSub: "اختر المدة وطريقة الدفع",
  methodHeading: "طريقة الدفع",
  payOnce: "تدفع {amount} مرة واحدة",
  perMonth: "/ شهر",
  egpPerMonth: "ج / شهر",
  egpUnit: "جنيه",
  mostChosen: "الأكثر اختيارًا",
  bestValue: "الأوفر",
  cardTitle: "بطاقة بنكية",
  cardDesc: "ادفع بالدولار",
  binanceDesc: "ادفع بـ USDT",
  egyptDesc: "من محفظتك، بالجنيه",
  egyptNote: "في مصر؟ ادفع بفودافون كاش بالجنيه المصري",
  egyptNoteFrom: "من {amount} شهرياً، تختاره في الخطوة التالية",
  autoPicked: "اخترناها حسب بلدك، ويمكنك تغييرها",
  pay: "ادفع {amount}",
  payVia: "ادفع {amount} عبر {method}",
  redirecting: "جارٍ إعادة التوجيه…",
  loadError: "تعذّر فتح النافذة، سننقلك إلى صفحة الخطط.",
};

const en: UpgradeModalStrings = {
  close: "Close",
  back: "Back",
  loading: "Loading…",
  contextLabel: "You tapped:",
  heading: "Unlock the whole English library",
  subheading: "Hear the sentence, type it letter by letter, and it sticks",
  ratingsLine: "{count}+ ratings",
  ratingAria: "Average rating {rating} out of 5",
  progressBoth: "You wrote {sentences} sentences in {days} days. The rest is waiting.",
  progressSentences: "You wrote {sentences} sentences. The rest is waiting.",
  rowStoriesTitle: "A huge library of stories",
  rowStoriesText: "For every level, easiest to hardest",
  rowLessonsTitle: "Every lesson, in full order",
  rowLessonsText: "Step by step, nothing in your way",
  rowWordsTitle: "An ocean of words",
  rowWordsText: "Wide lists you type and hear until they stick",
  rowPassagesTitle: "Real-life passages",
  rowPassagesText: "Real scenes with a clear voice",
  rowGrowingTitle: "A library that keeps growing",
  rowGrowingText: "Everything new we add is yours, free",
  compareLine:
    "Well-known language apps usually cost $7 to $18 a month. Here you pay just {amount} a month.",
  startFrom: "Start from {amount} a month",
  trustLine: "Secure payment · No auto-renewal · One-time purchase · Opens right after payment",
  signInToUpgrade: "Sign in to upgrade",
  chooseHeading: "Choose your plan",
  chooseSub: "Pick the length and how to pay",
  methodHeading: "Payment method",
  payOnce: "You pay {amount} once",
  perMonth: "/ month",
  egpPerMonth: "EGP / month",
  egpUnit: "EGP",
  mostChosen: "Most chosen",
  bestValue: "Best value",
  cardTitle: "Bank card",
  cardDesc: "Pay in dollars",
  binanceDesc: "Pay with USDT",
  egyptDesc: "From your wallet, in pounds",
  egyptNote: "In Egypt? Pay with Vodafone Cash in Egyptian pounds",
  egyptNoteFrom: "From {amount} a month, pick it on the next step",
  autoPicked: "We picked it for your country. You can change it.",
  pay: "Pay {amount}",
  payVia: "Pay {amount} with {method}",
  redirecting: "Redirecting…",
  loadError: "Couldn't open the pop-up. Taking you to the plans page.",
};

const es: UpgradeModalStrings = {
  close: "Cerrar",
  back: "Volver",
  loading: "Cargando…",
  contextLabel: "Has tocado:",
  heading: "Abre toda la biblioteca",
  subheading: "Escucha la frase, escríbela letra por letra y se te queda grabada",
  ratingsLine: "Más de {count} valoraciones",
  ratingAria: "Valoración media: {rating} de 5",
  progressBoth: "Has escrito {sentences} frases en {days} días. El resto te espera.",
  progressSentences: "Has escrito {sentences} frases. El resto te espera.",
  rowStoriesTitle: "Una enorme biblioteca de historias",
  rowStoriesText: "Para cada nivel, de la más fácil a la más difícil",
  rowLessonsTitle: "Todas las lecciones, en orden",
  rowLessonsText: "Avanzas paso a paso, sin barreras",
  rowWordsTitle: "Un mar de palabras",
  rowWordsText: "Listas amplias que escribes y escuchas hasta recordarlas",
  rowPassagesTitle: "Textos de la vida real",
  rowPassagesText: "Escenas reales con una voz clara",
  rowGrowingTitle: "Una biblioteca que no deja de crecer",
  rowGrowingText: "Todo lo nuevo que añadimos es tuyo, sin pagar más",
  compareLine:
    "Las apps de idiomas más conocidas suelen costar entre $7 y $18 al mes. Aquí pagas solo {amount} al mes.",
  startFrom: "Empieza desde {amount} al mes",
  trustLine: "Pago seguro · Sin renovación automática · Pago único · Se abre al instante",
  signInToUpgrade: "Inicia sesión para mejorar tu plan",
  chooseHeading: "Elige tu plan",
  chooseSub: "Elige la duración y cómo pagar",
  methodHeading: "Método de pago",
  payOnce: "Pagas {amount} una sola vez",
  perMonth: "/ mes",
  egpPerMonth: "EGP / mes",
  egpUnit: "EGP",
  mostChosen: "El más elegido",
  bestValue: "Mejor precio",
  cardTitle: "Tarjeta bancaria",
  cardDesc: "Paga en dólares",
  binanceDesc: "Paga con USDT",
  egyptDesc: "Desde tu monedero, en libras",
  egyptNote: "¿Estás en Egipto? Paga con Vodafone Cash en libras egipcias",
  egyptNoteFrom: "Desde {amount} al mes; elígelo en el siguiente paso",
  autoPicked: "Lo elegimos según tu país. Puedes cambiarlo.",
  pay: "Pagar {amount}",
  payVia: "Pagar {amount} con {method}",
  redirecting: "Redirigiendo…",
  loadError: "No se pudo abrir la ventana. Te llevamos a la página de planes.",
};

const tr: UpgradeModalStrings = {
  close: "Kapat",
  back: "Geri",
  loading: "Yükleniyor…",
  contextLabel: "Dokunduğun:",
  heading: "Tüm İngilizce kitaplığını aç",
  subheading: "Cümleyi dinle, harf harf yaz, aklında kalsın",
  ratingsLine: "{count}+ değerlendirme",
  ratingAria: "Ortalama puan: 5 üzerinden {rating}",
  progressBoth: "{days} günde {sentences} cümle yazdın. Gerisi seni bekliyor.",
  progressSentences: "{sentences} cümle yazdın. Gerisi seni bekliyor.",
  rowStoriesTitle: "Dev bir hikâye kitaplığı",
  rowStoriesText: "Her seviye için, en kolaydan en zora",
  rowLessonsTitle: "Tüm dersler, tam sırasıyla",
  rowLessonsText: "Adım adım ilerlersin, önünde engel yok",
  rowWordsTitle: "Bir kelime denizi",
  rowWordsText: "Aklında kalana kadar yazıp dinlediğin geniş listeler",
  rowPassagesTitle: "Gerçek hayattan metinler",
  rowPassagesText: "Net bir sesle gerçek sahneler",
  rowGrowingTitle: "Sürekli büyüyen bir kitaplık",
  rowGrowingText: "Eklediğimiz her yenilik ücretsiz senin",
  compareLine:
    "Bilinen dil uygulamaları genelde ayda $7 ile $18 arasındadır. Burada ayda sadece {amount} ödersin.",
  startFrom: "Ayda {amount} ile başla",
  trustLine:
    "Güvenli ödeme · Otomatik yenileme yok · Tek seferlik ödeme · Ödemeden hemen sonra açılır",
  signInToUpgrade: "Yükseltmek için giriş yap",
  chooseHeading: "Planını seç",
  chooseSub: "Süreyi ve ödeme yöntemini seç",
  methodHeading: "Ödeme yöntemi",
  payOnce: "Bir kez {amount} ödersin",
  perMonth: "/ ay",
  egpPerMonth: "EGP / ay",
  egpUnit: "EGP",
  mostChosen: "En çok seçilen",
  bestValue: "En avantajlı",
  cardTitle: "Banka kartı",
  cardDesc: "Dolarla öde",
  binanceDesc: "USDT ile öde",
  egyptDesc: "Cüzdanından, Mısır lirasıyla",
  egyptNote: "Mısır'da mısın? Vodafone Cash ile Mısır lirası olarak öde",
  egyptNoteFrom: "Ayda {amount} ile başlar, sonraki adımda seçersin",
  autoPicked: "Ülkene göre seçtik, değiştirebilirsin",
  pay: "{amount} öde",
  payVia: "{method} ile {amount} öde",
  redirecting: "Yönlendiriliyor…",
  loadError: "Pencere açılamadı. Seni planlar sayfasına götürüyoruz.",
};

/**
 * `turkish`: the redesigned subscribe pop-up (permission subscribePopupV2) speaks Turkish. The upgrade
 * pop-up everyone has keeps its English for a Turkish reader until that is opened to everyone too.
 */
export function upgradeModalStrings(
  locale: SupportLocale | null,
  turkish = false,
): UpgradeModalStrings {
  if (turkish && locale === "tr") return tr;
  return locale === "ar" ? ar : locale === "es" ? es : en;
}
