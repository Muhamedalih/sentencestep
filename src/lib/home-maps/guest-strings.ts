/**
 * The words of the guest Home's sign-up sheet (permission guestSeriesHome). They live here, not in the
 * shared dictionaries, so the piece can be removed in one go. English is what a visitor with no support
 * language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

/** What the visitor tapped: the day's task, an episode (or a stop) on the path, or the Words tab. */
export type GuestTap = "listen" | "episode" | "words";

export interface GuestGateStrings {
  title: Record<GuestTap, string>;
  sub: Record<GuestTap, string>;
  /** The line on the drawing: the series and its episode, or the words. */
  tagEpisode: (series: string, n: number, minutes: number) => string;
  tagSeries: (series: string, total: number) => string;
  tagWords: string;
  gets: [string, string, string];
  google: string;
  email: string;
  fine: string;
  haveAccount: string;
  signIn: string;
  close: string;
}

const AR: GuestGateStrings = {
  title: {
    listen: "حلقتك الأولى جاهزة",
    episode: "ابدأ المسلسل من الحلقة 1",
    words: "كلماتك تنتظرك",
  },
  sub: {
    listen: "أنشئ حسابك المجاني وابدأ المشهد فوراً. نحفظ مكانك حتى ترجع له من أي جهاز.",
    episode: "حلقة كل يوم. أنشئ حسابك المجاني حتى نحفظ أين وصلت ونفتح لك الحلقة التالية غداً.",
    words: "أنشئ حسابك المجاني حتى نحفظ كل كلمة تتعلمها ونذكّرك بها في وقتها.",
  },
  tagEpisode: (series, n, minutes) => `${series} · الحلقة ${n} · ${minutes} د`,
  tagSeries: (series, total) => `${series} · ${total} حلقات`,
  tagWords: "المفردات",
  gets: [
    "تسمع المشهد وتكتب أسطره، وتتعلم كلماته",
    "سلسلتك تبدأ اليوم، ولا تضيع",
    "الحلقة التالية تنتظرك غداً",
  ],
  google: "ابدأ بحساب Google",
  email: "بالبريد الإلكتروني",
  fine: "مجاني · 10 ثوانٍ · بدون بطاقة",
  haveAccount: "عندك حساب؟",
  signIn: "سجّل الدخول",
  close: "إغلاق",
};

const EN: GuestGateStrings = {
  title: {
    listen: "Your first episode is ready",
    episode: "Start the series from episode 1",
    words: "Your words are waiting",
  },
  sub: {
    listen:
      "Create your free account and start the scene right away. We keep your place on every device.",
    episode:
      "One episode a day. Create your free account so we keep your place and open the next one tomorrow.",
    words:
      "Create your free account so we keep every word you learn and remind you at the right time.",
  },
  tagEpisode: (series, n, minutes) => `${series} · Episode ${n} · ${minutes} min`,
  tagSeries: (series, total) => `${series} · ${total} episodes`,
  tagWords: "Words",
  gets: [
    "Hear the scene, type its lines, learn its words",
    "Your streak starts today and is never lost",
    "The next episode waits for you tomorrow",
  ],
  google: "Continue with Google",
  email: "With email",
  fine: "Free · 10 seconds · no card",
  haveAccount: "Have an account?",
  signIn: "Sign in",
  close: "Close",
};

const ES: GuestGateStrings = {
  title: {
    listen: "Tu primer episodio está listo",
    episode: "Empieza la serie desde el episodio 1",
    words: "Tus palabras te esperan",
  },
  sub: {
    listen:
      "Crea tu cuenta gratis y empieza la escena ya. Guardamos tu lugar en cualquier dispositivo.",
    episode:
      "Un episodio al día. Crea tu cuenta gratis para guardar tu lugar y abrirte el siguiente mañana.",
    words: "Crea tu cuenta gratis para guardar cada palabra que aprendes y recordártela a tiempo.",
  },
  tagEpisode: (series, n, minutes) => `${series} · Episodio ${n} · ${minutes} min`,
  tagSeries: (series, total) => `${series} · ${total} episodios`,
  tagWords: "Palabras",
  gets: [
    "Escucha la escena, escribe sus frases, aprende sus palabras",
    "Tu racha empieza hoy y no se pierde",
    "El siguiente episodio te espera mañana",
  ],
  google: "Continuar con Google",
  email: "Con correo",
  fine: "Gratis · 10 segundos · sin tarjeta",
  haveAccount: "¿Ya tienes cuenta?",
  signIn: "Inicia sesión",
  close: "Cerrar",
};

const TR: GuestGateStrings = {
  title: {
    listen: "İlk bölümün hazır",
    episode: "Diziye 1. bölümden başla",
    words: "Kelimelerin seni bekliyor",
  },
  sub: {
    listen: "Ücretsiz hesabını aç ve sahneye hemen başla. Yerini her cihazda saklarız.",
    episode:
      "Her gün bir bölüm. Ücretsiz hesabını aç; yerini saklayalım ve sonrakini yarın açalım.",
    words: "Ücretsiz hesabını aç; öğrendiğin her kelimeyi saklayalım ve zamanında hatırlatalım.",
  },
  tagEpisode: (series, n, minutes) => `${series} · ${n}. bölüm · ${minutes} dk`,
  tagSeries: (series, total) => `${series} · ${total} bölüm`,
  tagWords: "Kelimeler",
  gets: [
    "Sahneyi dinle, satırlarını yaz, kelimelerini öğren",
    "Serin bugün başlar ve kaybolmaz",
    "Sonraki bölüm yarın seni bekler",
  ],
  google: "Google ile devam et",
  email: "E-posta ile",
  fine: "Ücretsiz · 10 saniye · kart yok",
  haveAccount: "Hesabın var mı?",
  signIn: "Giriş yap",
  close: "Kapat",
};

export function guestGateStrings(locale: SupportLocale | null): GuestGateStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  if (locale === "tr") return TR;
  return EN;
}

/**
 * Which sheet a tap opens, from what was tapped: the Words tab or anything that goes to the words is
 * "words"; the day's task (Today's links carry ?today=1 or go under /learn/today) is "listen";
 * everything else on the page (an episode, a stop, the level picker) is "episode".
 */
export function guestTapOf(target: { href: string | null; id: string | null }): GuestTap {
  const href = target.href ?? "";
  if (/[?&]today=1/.test(href) || href.startsWith("/learn/today")) return "listen";
  if (target.id === "home-map-tab-words" || /\/word|map=words/.test(href)) return "words";
  return "episode";
}

/** Where the visitor lands after signing up: the page they tapped, else Home (on the tab they asked for). */
export function guestNextOf(tap: GuestTap, href: string | null): string {
  if (href && href.startsWith("/") && !href.startsWith("//")) return href;
  return tap === "words" ? "/learn?map=words" : "/learn";
}
