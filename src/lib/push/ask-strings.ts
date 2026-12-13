import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the notification asks (src/components/push-ask), in the learner's language (null: English). */
export interface PushAskStrings {
  slide: string;
  pull: string;
  later: string;
  /** On the track once the reminder is set; {time} is the clock time. */
  doneAt: string;
  /** Said while the browser's own question is open. */
  waiting: string;
  /** The ask's answer is still to come: the browser closed its question without an answer. */
  closed: string;
  blockedTitle: string;
  blockedHow: string;
  blockedSteps: [string, string, string];
  blockedRetry: string;
}

const EN: PushAskStrings = {
  slide: "Slide the bell to turn on reminders",
  pull: "Pull the cord to turn on reminders",
  later: "Not now",
  doneAt: "We’ll remind you tomorrow at {time}",
  waiting: "Choose “Allow” in your browser’s window",
  closed: "The browser closed its window. Slide again when you’re ready.",
  blockedTitle: "Notifications are blocked in your browser",
  blockedHow: "How do I turn them back on?",
  blockedSteps: [
    "Tap the lock next to the site’s address",
    "Choose “Permissions”, then “Notifications”",
    "Choose “Allow” and come back here",
  ],
  blockedRetry: "Done, try again",
};

const STRINGS: Record<SupportLocale, PushAskStrings> = {
  ar: {
    slide: "اسحب الجرس لتفعيل التذكير",
    pull: "اسحب الحبل لتفعيل التذكير",
    later: "ليس الآن",
    doneAt: "سنذكّرك غداً {time}",
    waiting: "اختر «السماح» في نافذة المتصفح",
    closed: "أُغلقت نافذة المتصفح. اسحب مجدداً حين تكون مستعداً.",
    blockedTitle: "الإشعارات محظورة في متصفحك",
    blockedHow: "كيف أعيدها؟",
    blockedSteps: [
      "اضغط القفل بجانب عنوان الموقع",
      "اختر «الأذونات» ثم «الإشعارات»",
      "اختر «السماح» وعد إلى هنا",
    ],
    blockedRetry: "أعدتها، جرّب مجدداً",
  },
  es: {
    slide: "Desliza la campana para activar los avisos",
    pull: "Tira de la cuerda para activar los avisos",
    later: "Ahora no",
    doneAt: "Te avisamos mañana a las {time}",
    waiting: "Elige «Permitir» en la ventana del navegador",
    closed: "El navegador cerró su ventana. Desliza otra vez cuando quieras.",
    blockedTitle: "Las notificaciones están bloqueadas en tu navegador",
    blockedHow: "¿Cómo las activo de nuevo?",
    blockedSteps: [
      "Toca el candado junto a la dirección del sitio",
      "Elige «Permisos» y luego «Notificaciones»",
      "Elige «Permitir» y vuelve aquí",
    ],
    blockedRetry: "Listo, probar de nuevo",
  },
  tr: {
    slide: "Hatırlatmayı açmak için zili kaydır",
    pull: "Hatırlatmayı açmak için ipi çek",
    later: "Şimdi değil",
    doneAt: "Yarın saat {time} hatırlatacağız",
    waiting: "Tarayıcı penceresinde «İzin ver»i seç",
    closed: "Tarayıcı penceresini kapattı. Hazır olunca yeniden kaydır.",
    blockedTitle: "Bildirimler tarayıcında engelli",
    blockedHow: "Nasıl yeniden açarım?",
    blockedSteps: [
      "Site adresinin yanındaki kilide dokun",
      "«İzinler», sonra «Bildirimler»i seç",
      "«İzin ver»i seç ve buraya dön",
    ],
    blockedRetry: "Açtım, tekrar dene",
  },
};

export function pushAskStrings(locale: SupportLocale | null): PushAskStrings {
  return locale ? STRINGS[locale] : EN;
}
