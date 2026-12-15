import type { SupportLocale } from "@/lib/i18n/locales";

export interface InstallAppStrings {
  title: string;
  sub: string;
  titlePlaced: string;
  subPlaced: string;
  titleDone: string;
  /** The sample reminder that slides down once the icon is in place. */
  bannerWhen: string;
  bannerText: string;
  install: string;
  later: string;
  iconLabel: string;
  /** iPhone Safari: Share (bottom), Add to Home Screen, Add (top). */
  iosShare: string;
  iosShareChip: string;
  iosAdd: string;
  iosAddChip: string;
  iosConfirm: string;
  iosConfirmChip: string;
  /** iPhone Chrome: the Share button is at the top right. */
  iosChromeShare: string;
  /** Another iPhone browser: open the page in Safari first. */
  iosOtherOpen: string;
  /** An Android browser without Chrome's install window: its ⋮ menu. */
  androidMenu: string;
  androidMenuChip: string;
  androidAdd: string;
  androidAddChip: string;
  androidConfirm: string;
  androidConfirmChip: string;
  closeHint: string;
}

const ar: InstallAppStrings = {
  title: "مكانك محجوز على شاشتك",
  sub: "اسحب الأيقونة إلى مكانها",
  titlePlaced: "هكذا ستجدنا كل يوم",
  subPlaced: "تذكير هادئ بوقت درسك",
  titleDone: "تمّ. ستجدنا على شاشتك",
  bannerWhen: "الآن",
  bannerText: "درس الغد جاهز. 5 دقائق فقط",
  install: "ثبّت التطبيق",
  later: "ليس الآن",
  iconLabel: "أيقونة SentenceStep، اسحبها إلى مكانها",
  iosShare: "اضغط {chip} في الأسفل",
  iosShareChip: "⬆︎ مشاركة",
  iosAdd: "اختر {chip}",
  iosAddChip: "＋ إضافة إلى الشاشة الرئيسية",
  iosConfirm: "اضغط {chip} في الأعلى",
  iosConfirmChip: "إضافة",
  iosChromeShare: "اضغط {chip} في الأعلى يميناً",
  iosOtherOpen: "افتح هذه الصفحة في سفاري، ثم اضغط {chip}",
  androidMenu: "اضغط {chip} في أعلى المتصفح",
  androidMenuChip: "⋮ القائمة",
  androidAdd: "اختر {chip}",
  androidAddChip: "＋ إضافة إلى الشاشة الرئيسية",
  androidConfirm: "اضغط {chip}",
  androidConfirmChip: "تثبيت",
  closeHint: "اضغط في أي مكان للإغلاق",
};

const en: InstallAppStrings = {
  title: "Your spot on the screen is saved",
  sub: "Drag the icon into its spot",
  titlePlaced: "This is how you'll find us every day",
  subPlaced: "A calm reminder at your lesson time",
  titleDone: "Done. You'll find us on your screen",
  bannerWhen: "now",
  bannerText: "Tomorrow's lesson is ready. Just 5 minutes",
  install: "Install the app",
  later: "Not now",
  iconLabel: "SentenceStep icon, drag it into its spot",
  iosShare: "Tap {chip} at the bottom",
  iosShareChip: "⬆︎ Share",
  iosAdd: "Choose {chip}",
  iosAddChip: "＋ Add to Home Screen",
  iosConfirm: "Tap {chip} at the top",
  iosConfirmChip: "Add",
  iosChromeShare: "Tap {chip} at the top right",
  iosOtherOpen: "Open this page in Safari, then tap {chip}",
  androidMenu: "Tap {chip} at the top of the browser",
  androidMenuChip: "⋮ Menu",
  androidAdd: "Choose {chip}",
  androidAddChip: "＋ Add to Home screen",
  androidConfirm: "Tap {chip}",
  androidConfirmChip: "Install",
  closeHint: "Tap anywhere to close",
};

const es: InstallAppStrings = {
  title: "Tu lugar en la pantalla está reservado",
  sub: "Arrastra el icono a su lugar",
  titlePlaced: "Así nos verás cada día",
  subPlaced: "Un recordatorio tranquilo a la hora de tu lección",
  titleDone: "Listo. Nos encontrarás en tu pantalla",
  bannerWhen: "ahora",
  bannerText: "La lección de mañana está lista. Solo 5 minutos",
  install: "Instalar la app",
  later: "Ahora no",
  iconLabel: "Icono de SentenceStep, arrástralo a su lugar",
  iosShare: "Toca {chip} abajo",
  iosShareChip: "⬆︎ Compartir",
  iosAdd: "Elige {chip}",
  iosAddChip: "＋ Añadir a pantalla de inicio",
  iosConfirm: "Toca {chip} arriba",
  iosConfirmChip: "Añadir",
  iosChromeShare: "Toca {chip} arriba a la derecha",
  iosOtherOpen: "Abre esta página en Safari y toca {chip}",
  androidMenu: "Toca {chip} en la parte superior del navegador",
  androidMenuChip: "⋮ Menú",
  androidAdd: "Elige {chip}",
  androidAddChip: "＋ Añadir a pantalla de inicio",
  androidConfirm: "Toca {chip}",
  androidConfirmChip: "Instalar",
  closeHint: "Toca en cualquier lugar para cerrar",
};

const tr: InstallAppStrings = {
  title: "Ekranında yerin ayrıldı",
  sub: "Simgeyi yerine sürükle",
  titlePlaced: "Bizi her gün böyle bulacaksın",
  subPlaced: "Ders saatinde sakin bir hatırlatma",
  titleDone: "Tamam. Bizi ekranında bulacaksın",
  bannerWhen: "şimdi",
  bannerText: "Yarının dersi hazır. Sadece 5 dakika",
  install: "Uygulamayı yükle",
  later: "Şimdi değil",
  iconLabel: "SentenceStep simgesi, yerine sürükle",
  iosShare: "Aşağıdaki {chip} düğmesine dokun",
  iosShareChip: "⬆︎ Paylaş",
  iosAdd: "{chip} seçeneğini seç",
  iosAddChip: "＋ Ana Ekrana Ekle",
  iosConfirm: "Yukarıdaki {chip} düğmesine dokun",
  iosConfirmChip: "Ekle",
  iosChromeShare: "Sağ üstteki {chip} düğmesine dokun",
  iosOtherOpen: "Bu sayfayı Safari'de aç, sonra {chip} düğmesine dokun",
  androidMenu: "Tarayıcının üstündeki {chip} düğmesine dokun",
  androidMenuChip: "⋮ Menü",
  androidAdd: "{chip} seçeneğini seç",
  androidAddChip: "＋ Ana ekrana ekle",
  androidConfirm: "{chip} düğmesine dokun",
  androidConfirmChip: "Yükle",
  closeHint: "Kapatmak için herhangi bir yere dokun",
};

const STRINGS: Record<SupportLocale, InstallAppStrings> = { ar, es, tr };

/** English when the learner has no support language. */
export function installAppStrings(locale: SupportLocale | null): InstallAppStrings {
  return locale ? STRINGS[locale] : en;
}
