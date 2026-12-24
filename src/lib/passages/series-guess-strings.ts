import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The lines of «What happens next?» that stand under its English headlines, in the learner's own
 * language (an English interface shows the English ones in their place).
 */
export interface GuessStrings {
  /** The end screen's button, before and after the guess is sealed. */
  boxGuess: string;
  boxSealed: string;
  sealedTomorrow: string;
  sealedNext: string;
  opensIn: string;
  teaserTomorrow: string;
  teaserNext: string;
  pull: string;
  sameTime: string;
  evening: string;
  noon: string;
  otherTime: string;
  setReminder: string;
  change: string;
  /** Under the bell once set; the time follows. */
  reminderWord: string;
  /** Around the chosen time, which is set apart so it reads left to right. */
  doneBefore: string;
  doneAfter: string;
  unverified: string;
  failed: string;
  openNow: string;
  continue: string;
  backToList: string;
  youWrote: string;
  youWroteYesterday: string;
  continueEpisode: string;
  knew: string;
  fooled: string;
  /** The page of the next, Premium episode (permission episodeLockSale); {n} is its number. */
  sealedSale: string;
  salePicked: string;
  saleAnswerHere: string;
  saleOpen: string;
  /** {price} is the cheapest price a month, e.g. $1.17. */
  saleFine: string;
  saleLater: string;
  /** The upgrade pop-up's heading: {n} and the episode's {title}. */
  saleHeading: string;
  /** A subscriber need not wait (see SeriesAsk.goOnNow): {n} is the next episode's number. */
  goOnNow: string;
  goOnLater: string;
  /**
   * The upgrade pop-up's heading when a free learner presses «Continue to episode N now» (permission
   * seriesFreeGoOn): {n} is the next episode's number.
   */
  goOnPremium: string;
  /** The sealed envelope (permission guessEnvelope). */
  envelopeSealed: string;
  guessOpensIn: string;
  episodeOpensIn: string;
  continueToday: string;
  remindTomorrow: string;
  /** The envelope back in the next episode, before it is opened. */
  revealYesterday: string;
  revealEarlier: string;
  openEnvelope: string;
}

const STRINGS: Record<"en" | SupportLocale, GuessStrings> = {
  en: {
    boxGuess: "Guess what happens",
    boxSealed: "Your guess is sealed",
    sealedTomorrow: "Your guess is sealed. Nobody opens it before tomorrow.",
    sealedNext: "Your guess is sealed. The next episode opens it.",
    opensIn: "The book opens in",
    teaserTomorrow: "A line from tomorrow's episode",
    teaserNext: "A line from the next episode",
    pull: "Press the bell",
    sameTime: "This time tomorrow",
    evening: "Tomorrow evening",
    noon: "Tomorrow midday",
    otherTime: "Another time",
    setReminder: "Remind me",
    change: "Change",
    reminderWord: "Reminder",
    doneBefore: "Done. Tomorrow at ",
    doneAfter: " an email reaches you.",
    unverified: "Email reminders work with Google accounts only.",
    failed: "The reminder could not be saved. Press the bell again.",
    openNow: "The next episode is open",
    continue: "Continue",
    backToList: "Back to all passages",
    youWrote: "You picked",
    youWroteYesterday: "Yesterday you picked",
    continueEpisode: "Continue the episode",
    knew: "You knew it!",
    fooled: "The story fooled you this time.",
    sealedSale: "Your guess is sealed. Episode {n} opens it.",
    salePicked: "You picked:",
    saleAnswerHere: "the answer is in this episode",
    saleOpen: "Open episode {n}",
    saleFine: "Every episode of the season · from {price} a month · no auto-renewal",
    saleLater: "Later",
    saleHeading: "Open episode {n}: {title}",
    goOnNow: "Continue to episode {n} now",
    goOnLater: "Or wait for tomorrow · your guess opens at its start",
    goOnPremium: "Episode {n} is for subscribers · open it now with Premium",
    envelopeSealed: "Your guess is sealed. The next episode opens it.",
    guessOpensIn: "Your guess opens in",
    episodeOpensIn: "The episode opens in",
    continueToday: "Continue today's lesson",
    remindTomorrow: "Remind me tomorrow",
    revealYesterday: "Your answer is here.",
    revealEarlier: "Your answer is here.",
    openEnvelope: "Open the envelope",
  },
  ar: {
    boxGuess: "خمّن ماذا سيحدث",
    boxSealed: "تخمينك مختوم",
    sealedTomorrow: "ختمنا تخمينك. لا أحد يفتحه قبل الغد.",
    sealedNext: "ختمنا تخمينك. تفتحه الحلقة التالية.",
    opensIn: "ينفتح الكتاب بعد",
    teaserTomorrow: "سطر من حلقة الغد",
    teaserNext: "سطر من الحلقة التالية",
    pull: "اضغط على الجرس",
    sameTime: "مثل هذا الوقت غداً",
    evening: "مساء الغد",
    noon: "ظهر الغد",
    otherTime: "وقت آخر",
    setReminder: "ذكّرني",
    change: "غيّر",
    reminderWord: "التذكير",
    doneBefore: "🔔 تمام. غداً الساعة ",
    doneAfter: " يصلك إيميل.",
    unverified: "تذكير الإيميل يعمل مع حسابات Google فقط.",
    failed: "لم يُحفظ التذكير. اضغط على الجرس مرة ثانية.",
    openNow: "الحلقة التالية مفتوحة",
    continue: "أكمل",
    backToList: "العودة إلى كل الفقرات",
    youWrote: "اخترتَ",
    youWroteYesterday: "أمس اخترتَ",
    continueEpisode: "أكمل الحلقة",
    knew: "كنتَ تعرف!",
    fooled: "القصة خدعتك هذه المرة.",
    sealedSale: "ختمنا تخمينك. الحلقة {n} تفتحه.",
    salePicked: "اخترتَ:",
    saleAnswerHere: "الجواب في هذه الحلقة",
    saleOpen: "افتح الحلقة {n}",
    saleFine: "كل حلقات الموسم · من {price} شهرياً · بلا تجديد تلقائي",
    saleLater: "لاحقاً",
    saleHeading: "افتح الحلقة {n}: {title}",
    goOnNow: "كمّل الحلقة {n} الآن",
    goOnLater: "أو انتظرها غداً · تخمينك ينكشف في أولها",
    goOnPremium: "الحلقة {n} للمشتركين · افتحها الآن مع Premium",
    envelopeSealed: "خُتم توقعك. تفتحه الحلقة القادمة.",
    guessOpensIn: "يُفتح توقعك بعد",
    episodeOpensIn: "تُفتح الحلقة بعد",
    continueToday: "أكمل درس اليوم",
    remindTomorrow: "ذكّرني غداً",
    revealYesterday: "توقعك من أمس. الجواب وصل.",
    revealEarlier: "توقعك السابق. الجواب وصل.",
    openEnvelope: "افتح الظرف",
  },
  es: {
    boxGuess: "Adivina qué pasa",
    boxSealed: "Tu respuesta está sellada",
    sealedTomorrow: "Tu respuesta está sellada. Nadie la abre antes de mañana.",
    sealedNext: "Tu respuesta está sellada. La abre el próximo episodio.",
    opensIn: "El libro se abre en",
    teaserTomorrow: "Una línea del episodio de mañana",
    teaserNext: "Una línea del próximo episodio",
    pull: "Toca la campana",
    sameTime: "Mañana a esta hora",
    evening: "Mañana por la noche",
    noon: "Mañana al mediodía",
    otherTime: "Otra hora",
    setReminder: "Avísame",
    change: "Cambiar",
    reminderWord: "Aviso",
    doneBefore: "Listo. Mañana a las ",
    doneAfter: " te llega un correo.",
    unverified: "Los avisos por correo funcionan solo con cuentas de Google.",
    failed: "No se pudo guardar el aviso. Toca otra vez.",
    openNow: "El próximo episodio está abierto",
    continue: "Continuar",
    backToList: "Volver a todos los textos",
    youWrote: "Elegiste",
    youWroteYesterday: "Ayer elegiste",
    continueEpisode: "Sigue el episodio",
    knew: "¡Lo sabías!",
    fooled: "Esta vez la historia te engañó.",
    sealedSale: "Tu respuesta está sellada. La abre el episodio {n}.",
    salePicked: "Elegiste:",
    saleAnswerHere: "la respuesta está en este episodio",
    saleOpen: "Abre el episodio {n}",
    saleFine:
      "Todos los episodios de la temporada · desde {price} al mes · sin renovación automática",
    saleLater: "Más tarde",
    saleHeading: "Abre el episodio {n}: {title}",
    goOnNow: "Sigue con el episodio {n} ahora",
    goOnLater: "O espéralo mañana · tu respuesta se abre al empezar",
    goOnPremium: "El episodio {n} es para suscriptores · ábrelo ahora con Premium",
    envelopeSealed: "Tu respuesta está sellada. La abre el próximo episodio.",
    guessOpensIn: "Tu respuesta se abre en",
    episodeOpensIn: "El episodio se abre en",
    continueToday: "Continúa la lección de hoy",
    remindTomorrow: "Recuérdamelo mañana",
    revealYesterday: "Tu respuesta de ayer. Ya se sabe la verdad.",
    revealEarlier: "Tu respuesta anterior. Ya se sabe la verdad.",
    openEnvelope: "Abre el sobre",
  },
  tr: {
    boxGuess: "Ne olacağını tahmin et",
    boxSealed: "Tahminin mühürlendi",
    sealedTomorrow: "Tahminin mühürlendi. Yarından önce kimse açamaz.",
    sealedNext: "Tahminin mühürlendi. Onu sonraki bölüm açacak.",
    opensIn: "Kitap şu süre sonra açılır",
    teaserTomorrow: "Yarınki bölümden bir satır",
    teaserNext: "Sonraki bölümden bir satır",
    pull: "Zile bas",
    sameTime: "Yarın bu saatte",
    evening: "Yarın akşam",
    noon: "Yarın öğle",
    otherTime: "Başka saat",
    setReminder: "Hatırlat",
    change: "Değiştir",
    reminderWord: "Hatırlatma",
    doneBefore: "Tamam. Yarın saat ",
    doneAfter: " olunca bir e-posta gelecek.",
    unverified: "E-posta hatırlatması yalnızca Google hesaplarında çalışır.",
    failed: "Hatırlatma kaydedilemedi. Zile tekrar bas.",
    openNow: "Sonraki bölüm açık",
    continue: "Devam",
    backToList: "Tüm metinlere dön",
    youWrote: "Seçtiğin",
    youWroteYesterday: "Dün seçtiğin",
    continueEpisode: "Bölüme devam et",
    knew: "Bildin!",
    fooled: "Bu kez hikâye seni şaşırttı.",
    sealedSale: "Tahminin mühürlendi. Onu {n}. bölüm açacak.",
    salePicked: "Seçtiğin:",
    saleAnswerHere: "cevap bu bölümde",
    saleOpen: "{n}. bölümü aç",
    saleFine:
      "Sezonun tüm bölümleri · aylık {price}'dan başlayan fiyatlarla · otomatik yenileme yok",
    saleLater: "Sonra",
    saleHeading: "{n}. bölümü aç: {title}",
    goOnNow: "{n}. bölüme şimdi devam et",
    goOnLater: "Ya da yarını bekle · tahminin bölümün başında açılır",
    goOnPremium: "{n}. bölüm abonelere özel · şimdi Premium ile aç",
    envelopeSealed: "Tahminin mühürlendi. Onu sonraki bölüm açacak.",
    guessOpensIn: "Tahminin şu süre sonra açılır",
    episodeOpensIn: "Bölüm şu süre sonra açılır",
    continueToday: "Bugünkü derse devam et",
    remindTomorrow: "Yarın hatırlat",
    revealYesterday: "Dünkü tahminin. Cevap geldi.",
    revealEarlier: "Önceki tahminin. Cevap geldi.",
    openEnvelope: "Zarfı aç",
  },
};

export function guessStrings(locale: SupportLocale | null | undefined): GuessStrings {
  return STRINGS[locale ?? "en"];
}
