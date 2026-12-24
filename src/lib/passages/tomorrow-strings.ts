import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of «Tomorrow's picture» (permission tomorrowPicture). {n} is the next episode's number. */
export interface TomorrowStrings {
  leave: string;
  picture: string;
  /** On the covered part that is ready to open. */
  tap: string;
  sealedTomorrow: string;
  sealedNext: string;
  toScene: string;
  nextLine: string;
  toWords: string;
  later: string;
  opensIn: string;
  openNow: string;
  subscribers: string;
  accuracy: string;
  words: string;
  streak: string;
  remind: string;
  sameTime: string;
  evening: string;
  noon: string;
  otherTime: string;
  set: string;
  doneBefore: string;
  byEmail: string;
  byPush: string;
  unverified: string;
  failed: string;
  goOn: string;
  open: string;
  finish: string;
}

const STRINGS: Record<"en" | SupportLocale, TomorrowStrings> = {
  en: {
    leave: "Leave",
    picture: "The next episode's picture",
    tap: "Tap",
    sealedTomorrow: "Your guess is sealed. The answer is in tomorrow's episode.",
    sealedNext: "Your guess is sealed. The answer is in the next episode.",
    toScene: "Write the scene",
    nextLine: "A line from the next episode",
    toWords: "The episode's words",
    later: "Later",
    opensIn: "Episode {n} · opens in",
    openNow: "Episode {n} · open now",
    subscribers: "Episode {n} · for subscribers",
    accuracy: "Accuracy",
    words: "New words",
    streak: "Day streak",
    remind: "Remind me tomorrow",
    sameTime: "Same time",
    evening: "Evening",
    noon: "Midday",
    otherTime: "Another time",
    set: "Set",
    doneBefore: "Done. Tomorrow at",
    byEmail: "an email reaches you.",
    byPush: "a notification reaches you.",
    unverified: "Email reminders work with Google accounts only.",
    failed: "The reminder was not saved. Try again.",
    goOn: "Continue to episode {n} now",
    open: "Open episode {n}",
    finish: "Finish",
  },
  ar: {
    leave: "خروج",
    picture: "صورة الحلقة القادمة",
    tap: "المس",
    sealedTomorrow: "خُتم توقعك. الجواب في حلقة الغد.",
    sealedNext: "خُتم توقعك. الجواب في الحلقة القادمة.",
    toScene: "اكتب المشهد",
    nextLine: "سطر من الحلقة القادمة",
    toWords: "كلمات الحلقة",
    later: "لاحقاً",
    opensIn: "الحلقة {n} · تفتح بعد",
    openNow: "الحلقة {n} · مفتوحة الآن",
    subscribers: "الحلقة {n} · للمشتركين",
    accuracy: "الدقة",
    words: "كلمات جديدة",
    streak: "أيام متتالية",
    remind: "ذكّرني غداً",
    sameTime: "مثل هذا الوقت",
    evening: "مساءً",
    noon: "ظهراً",
    otherTime: "وقت آخر",
    set: "ثبّت",
    doneBefore: "تم. غداً الساعة",
    byEmail: "يصلك بريد.",
    byPush: "يصلك إشعار.",
    unverified: "تذكير البريد يعمل مع حسابات Google فقط.",
    failed: "لم يُحفظ التذكير. حاول مرة ثانية.",
    goOn: "أكمل الحلقة {n} الآن",
    open: "افتح الحلقة {n}",
    finish: "إنهاء",
  },
  es: {
    leave: "Salir",
    picture: "La imagen del próximo episodio",
    tap: "Toca",
    sealedTomorrow: "Tu respuesta está sellada. La solución llega en el episodio de mañana.",
    sealedNext: "Tu respuesta está sellada. La solución está en el próximo episodio.",
    toScene: "Escribe la escena",
    nextLine: "Una línea del próximo episodio",
    toWords: "Las palabras del episodio",
    later: "Más tarde",
    opensIn: "Episodio {n} · se abre en",
    openNow: "Episodio {n} · ya abierto",
    subscribers: "Episodio {n} · para suscriptores",
    accuracy: "Precisión",
    words: "Palabras nuevas",
    streak: "Días seguidos",
    remind: "Recuérdamelo mañana",
    sameTime: "A esta hora",
    evening: "Por la noche",
    noon: "Al mediodía",
    otherTime: "Otra hora",
    set: "Fijar",
    doneBefore: "Listo. Mañana a las",
    byEmail: "te llega un correo.",
    byPush: "te llega una notificación.",
    unverified: "Los recordatorios por correo solo funcionan con cuentas de Google.",
    failed: "No se guardó el recordatorio. Inténtalo otra vez.",
    goOn: "Seguir con el episodio {n} ahora",
    open: "Abrir el episodio {n}",
    finish: "Terminar",
  },
  tr: {
    leave: "Çık",
    picture: "Sonraki bölümün resmi",
    tap: "Dokun",
    sealedTomorrow: "Tahminin mühürlendi. Cevap yarınki bölümde.",
    sealedNext: "Tahminin mühürlendi. Cevap sonraki bölümde.",
    toScene: "Sahneyi yaz",
    nextLine: "Sonraki bölümden bir satır",
    toWords: "Bölümün kelimeleri",
    later: "Sonra",
    opensIn: "Bölüm {n} · açılmasına kalan",
    openNow: "Bölüm {n} · şimdi açık",
    subscribers: "Bölüm {n} · aboneler için",
    accuracy: "Doğruluk",
    words: "Yeni kelime",
    streak: "Gün üst üste",
    remind: "Yarın hatırlat",
    sameTime: "Bu saatte",
    evening: "Akşam",
    noon: "Öğlen",
    otherTime: "Başka saat",
    set: "Ayarla",
    doneBefore: "Tamam. Yarın saat",
    byEmail: "sana e-posta gelecek.",
    byPush: "sana bildirim gelecek.",
    unverified: "E-posta hatırlatmaları yalnızca Google hesaplarıyla çalışır.",
    failed: "Hatırlatma kaydedilmedi. Tekrar dene.",
    goOn: "Bölüm {n} ile şimdi devam et",
    open: "Bölüm {n}'i aç",
    finish: "Bitir",
  },
};

export const tomorrowStrings = (locale: SupportLocale | null): TomorrowStrings =>
  STRINGS[locale ?? "en"];
