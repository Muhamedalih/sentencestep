/**
 * The words of the phone top bar and its side menu (permission "phoneProfileBar"). They live here, in
 * four languages, the way the Home cards keep theirs; what the dictionaries already say (the settings
 * tabs' names, Sign out, the freezes left) is read from them.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface PhoneBarStrings {
  profile: string;
  saved: string;
  /** The flame's sheet: "{n}" days in a row. */
  streakDays: string;
  streakOne: string;
  /** Two days, and eleven or more (Arabic changes the noun there; the other languages repeat streakDays). */
  streakTwo: string;
  streakMany: string;
  streakNone: string;
  /** Under the number: a lesson done today, or not yet. */
  doneToday: string;
  notYetToday: string;
  premium: string;
  language: string;
  darkMode: string;
  close: string;
  back: string;
}

const ar: PhoneBarStrings = {
  profile: "البروفايل",
  saved: "المحفوظات",
  streakDays: "{n} أيام متواصلة",
  streakOne: "يوم واحد متواصل",
  streakTwo: "يومان متواصلان",
  streakMany: "{n} يوماً متواصلاً",
  streakNone: "ابدأ سلسلتك اليوم",
  doneToday: "أنجزت درس اليوم، الشعلة مشتعلة",
  notYetToday: "أنهِ درساً اليوم لتشتعل الشعلة",
  premium: "الاشتراك المميّز",
  language: "لغة الواجهة",
  darkMode: "الوضع الداكن",
  close: "إغلاق",
  back: "رجوع",
};

const en: PhoneBarStrings = {
  profile: "Profile",
  saved: "Saved",
  streakDays: "{n} days in a row",
  streakOne: "1 day in a row",
  streakTwo: "2 days in a row",
  streakMany: "{n} days in a row",
  streakNone: "Start your streak today",
  doneToday: "Today's lesson is done, the flame is lit",
  notYetToday: "Finish a lesson today to light the flame",
  premium: "Premium",
  language: "Interface language",
  darkMode: "Dark mode",
  close: "Close",
  back: "Back",
};

const es: PhoneBarStrings = {
  profile: "Perfil",
  saved: "Guardados",
  streakDays: "{n} días seguidos",
  streakOne: "1 día seguido",
  streakTwo: "2 días seguidos",
  streakMany: "{n} días seguidos",
  streakNone: "Empieza tu racha hoy",
  doneToday: "Lección de hoy hecha, la llama está encendida",
  notYetToday: "Termina una lección hoy para encender la llama",
  premium: "Premium",
  language: "Idioma de la interfaz",
  darkMode: "Modo oscuro",
  close: "Cerrar",
  back: "Atrás",
};

const tr: PhoneBarStrings = {
  profile: "Profil",
  saved: "Kaydedilenler",
  streakDays: "{n} gün üst üste",
  streakOne: "1 gün üst üste",
  streakTwo: "2 gün üst üste",
  streakMany: "{n} gün üst üste",
  streakNone: "Serini bugün başlat",
  doneToday: "Bugünün dersi bitti, alev yanıyor",
  notYetToday: "Alevi yakmak için bugün bir ders bitir",
  premium: "Premium",
  language: "Arayüz dili",
  darkMode: "Karanlık mod",
  close: "Kapat",
  back: "Geri",
};

const BY_LOCALE: Record<SupportLocale, PhoneBarStrings> = { ar, es, tr };

export function phoneBarStrings(locale: SupportLocale | null | undefined): PhoneBarStrings {
  return locale ? BY_LOCALE[locale] : en;
}

/** The page background, pills and side menu greys of the phone look (sampled from the owner's reference). */
export const PHONE_BAR = {
  page: "#151515",
  // Each colour below is its dark value unless the "lightUi" permission gives a light one (LightUiStyle).
  pill: "var(--lu-pill,#232323)",
  pillInner: "var(--lu-pill-inner,#313131)",
  drawer: "var(--lu-drawer,#1c1c1e)",
  row: "var(--lu-row,#232323)",
  hairline: "var(--lu-line,#3a3a3a)",
  mute: "var(--lu-mute,#9a9a9e)",
  ink: "var(--lu-ink,#fff)",
  flame: "#ff7a1a",
  flameOff: "var(--lu-flame-off,#6b6b6b)",
  saved: { fill: "var(--lu-saved-fill,#2c364c)", ink: "var(--lu-saved-ink,#7f9ff0)" },
} as const;
