/**
 * The words of the season's end (permission seasonEnd): the last episode's finish page and Home's
 * corner once the season is over. They live here, not in the shared dictionaries, so the feature can
 * be removed in one piece.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface SeasonEndStrings {
  heading: string;
  whole: (series: string) => string;
  episodes: string;
  scenes: string;
  words: string;
  chip: string;
  tag: (level: string) => string;
  title: string;
  body: string;
  starts: (day: string) => string;
  soon: string;
  days: string;
  hours: string;
  minutes: string;
  remind: string;
  reminded: string;
  remindFailed: string;
  signInToRemind: string;
  wait: (series: string) => string;
  waitSub: (level: string) => string;
  /** Home's corner once the season is over. */
  cornerSub: (day: string) => string;
  cornerSoon: string;
  cornerGo: (days: number) => string;
  cornerGoSoon: string;
  popHeading: string;
  popBody: (series: string, day: string | null) => string;
  tryNeighbour: (series: string) => string;
  free: (level: string) => string;
  /** The finale page (proposal A): the line over the heading, the stamp on the cover, and the rest. */
  lastEpisode: string;
  complete: string;
  levelWhole: (level: string) => string;
  episodeWords: string;
  posterChip: (level: string) => string;
  posterChipShort: (level: string) => string;
  seconds: string;
  readEpisodeAgain: string;
  wordsShort: string;
  neighbourShort: (series: string) => string;
}

function arDays(n: number): string {
  if (n <= 0) return "اليوم";
  if (n === 1) return "بعد يوم";
  if (n === 2) return "بعد يومين";
  if (n <= 10) return `بعد ${n} أيام`;
  return `بعد ${n} يوماً`;
}

const AR: SeasonEndStrings = {
  heading: "أكملت الموسم الأول",
  whole: (series) => `«${series}» من أوله لآخره`,
  episodes: "حلقات",
  scenes: "مشهداً",
  words: "كلمة جديدة",
  chip: "الموسم الثاني",
  tag: (level) => `مسلسل جديد لمستواك ${level}`,
  title: "الموسم الثاني",
  body: "قصة جديدة، وشخصيات جديدة، وحلقة كل يوم.",
  starts: (day) => `يبدأ ${day}`,
  soon: "يبدأ قريباً",
  days: "أيام",
  hours: "ساعة",
  minutes: "دقيقة",
  remind: "ذكّرني يوم يبدأ",
  reminded: "✓ سنخبرك يوم يبدأ",
  remindFailed: "لم يُحفظ. حاول مرة أخرى.",
  signInToRemind: "سجّل الدخول لنذكّرك",
  wait: (series) => `حتى ذلك اليوم: الحلقة الأولى من «${series}» مجانية`,
  waitSub: (level) => `مسلسل مستوى ${level}`,
  cornerSub: (day) => `الموسم الثاني · يبدأ ${day}`,
  cornerSoon: "الموسم الثاني · يبدأ قريباً",
  cornerGo: (days) => `${arDays(days)} · ذكّرني`,
  cornerGoSoon: "قريباً · ذكّرني",
  popHeading: "الموسم الثاني قادم",
  popBody: (series, day) =>
    day
      ? `أكملت «${series}». المسلسل الجديد لمستواك يبدأ ${day}، وتُفتح حلقة كل يوم مثل الموسم الأول.`
      : `أكملت «${series}». المسلسل الجديد لمستواك يبدأ قريباً، وتُفتح حلقة كل يوم مثل الموسم الأول.`,
  tryNeighbour: (series) => `جرّب الحلقة الأولى من «${series}»`,
  free: (level) => `مجانية · مستوى ${level}`,
  lastEpisode: "الحلقة الأخيرة",
  complete: "✓ مكتمل",
  levelWhole: (level) => `مسلسل مستوى ${level} · من أوله لآخره`,
  episodeWords: "كلمات هذه الحلقة",
  posterChip: (level) => `قريباً · مسلسل جديد لمستواك ${level}`,
  posterChipShort: (level) => `قريباً · ${level}`,
  seconds: "ثانية",
  readEpisodeAgain: "اقرأ الحلقة مرة أخرى",
  wordsShort: "كلمة",
  neighbourShort: (series) => `الحلقة الأولى من «${series}» مجانية`,
};

const EN: SeasonEndStrings = {
  heading: "You finished season one",
  whole: (series) => `“${series}” from start to finish`,
  episodes: "episodes",
  scenes: "scenes",
  words: "new words",
  chip: "Season two",
  tag: (level) => `A new series for your level ${level}`,
  title: "Season two",
  body: "A new story, new people, and an episode every day.",
  starts: (day) => `Starts ${day}`,
  soon: "Starts soon",
  days: "days",
  hours: "hours",
  minutes: "min",
  remind: "Remind me when it starts",
  reminded: "✓ We will tell you when it starts",
  remindFailed: "Not saved. Try again.",
  signInToRemind: "Sign in so we can remind you",
  wait: (series) => `Until then: the first episode of “${series}” is free`,
  waitSub: (level) => `The ${level} series`,
  cornerSub: (day) => `Season two · starts ${day}`,
  cornerSoon: "Season two · starts soon",
  cornerGo: (days) =>
    days <= 0 ? "Today · remind me" : `In ${days} day${days === 1 ? "" : "s"} · remind me`,
  cornerGoSoon: "Soon · remind me",
  popHeading: "Season two is coming",
  popBody: (series, day) =>
    `You finished “${series}”. The new series for your level starts ${day ?? "soon"}, with an episode a day like season one.`,
  tryNeighbour: (series) => `Try the first episode of “${series}”`,
  free: (level) => `Free · level ${level}`,
  lastEpisode: "Final episode",
  complete: "✓ Complete",
  levelWhole: (level) => `${level} series · start to finish`,
  episodeWords: "This episode’s words",
  posterChip: (level) => `Coming soon · a new series for your level ${level}`,
  posterChipShort: (level) => `Soon · ${level}`,
  seconds: "sec",
  readEpisodeAgain: "Read the episode again",
  wordsShort: "words",
  neighbourShort: (series) => `The first episode of “${series}” is free`,
};

const ES: SeasonEndStrings = {
  heading: "Terminaste la primera temporada",
  whole: (series) => `«${series}» de principio a fin`,
  episodes: "episodios",
  scenes: "escenas",
  words: "palabras nuevas",
  chip: "Segunda temporada",
  tag: (level) => `Una serie nueva para tu nivel ${level}`,
  title: "Segunda temporada",
  body: "Una historia nueva, personajes nuevos y un episodio cada día.",
  starts: (day) => `Empieza el ${day}`,
  soon: "Empieza pronto",
  days: "días",
  hours: "horas",
  minutes: "min",
  remind: "Avísame cuando empiece",
  reminded: "✓ Te avisaremos cuando empiece",
  remindFailed: "No se guardó. Inténtalo de nuevo.",
  signInToRemind: "Inicia sesión para que te avisemos",
  wait: (series) => `Hasta entonces: el primer episodio de «${series}» es gratis`,
  waitSub: (level) => `La serie de nivel ${level}`,
  cornerSub: (day) => `Segunda temporada · empieza el ${day}`,
  cornerSoon: "Segunda temporada · empieza pronto",
  cornerGo: (days) =>
    days <= 0 ? "Hoy · avísame" : `En ${days} día${days === 1 ? "" : "s"} · avísame`,
  cornerGoSoon: "Pronto · avísame",
  popHeading: "Llega la segunda temporada",
  popBody: (series, day) =>
    `Terminaste «${series}». La nueva serie de tu nivel empieza ${day ? `el ${day}` : "pronto"}, con un episodio al día como la primera temporada.`,
  tryNeighbour: (series) => `Prueba el primer episodio de «${series}»`,
  free: (level) => `Gratis · nivel ${level}`,
  lastEpisode: "Último episodio",
  complete: "✓ Completa",
  levelWhole: (level) => `Serie de nivel ${level} · de principio a fin`,
  episodeWords: "Palabras de este episodio",
  posterChip: (level) => `Muy pronto · una serie nueva para tu nivel ${level}`,
  posterChipShort: (level) => `Pronto · ${level}`,
  seconds: "s",
  readEpisodeAgain: "Leer el episodio otra vez",
  wordsShort: "palabras",
  neighbourShort: (series) => `El primer episodio de «${series}» es gratis`,
};

const TR: SeasonEndStrings = {
  heading: "Birinci sezonu bitirdin",
  whole: (series) => `“${series}” baştan sona`,
  episodes: "bölüm",
  scenes: "sahne",
  words: "yeni kelime",
  chip: "İkinci sezon",
  tag: (level) => `${level} seviyen için yeni bir dizi`,
  title: "İkinci sezon",
  body: "Yeni bir hikâye, yeni karakterler ve her gün bir bölüm.",
  starts: (day) => `${day} başlıyor`,
  soon: "Yakında başlıyor",
  days: "gün",
  hours: "saat",
  minutes: "dk",
  remind: "Başlayınca bana hatırlat",
  reminded: "✓ Başladığında sana haber vereceğiz",
  remindFailed: "Kaydedilmedi. Tekrar dene.",
  signInToRemind: "Hatırlatmamız için giriş yap",
  wait: (series) => `O güne kadar: “${series}” dizisinin ilk bölümü ücretsiz`,
  waitSub: (level) => `${level} seviyesi dizisi`,
  cornerSub: (day) => `İkinci sezon · ${day} başlıyor`,
  cornerSoon: "İkinci sezon · yakında başlıyor",
  cornerGo: (days) => (days <= 0 ? "Bugün · hatırlat" : `${days} gün sonra · hatırlat`),
  cornerGoSoon: "Yakında · hatırlat",
  popHeading: "İkinci sezon geliyor",
  popBody: (series, day) =>
    `“${series}” dizisini bitirdin. Seviyenin yeni dizisi ${day ?? "yakında"} başlıyor; ilk sezondaki gibi her gün bir bölüm.`,
  tryNeighbour: (series) => `“${series}” dizisinin ilk bölümünü dene`,
  free: (level) => `Ücretsiz · ${level} seviyesi`,
  lastEpisode: "Son bölüm",
  complete: "✓ Tamamlandı",
  levelWhole: (level) => `${level} seviyesi dizisi · baştan sona`,
  episodeWords: "Bu bölümün kelimeleri",
  posterChip: (level) => `Yakında · ${level} seviyen için yeni bir dizi`,
  posterChipShort: (level) => `Yakında · ${level}`,
  seconds: "sn",
  readEpisodeAgain: "Bölümü yeniden oku",
  wordsShort: "kelime",
  neighbourShort: (series) => `“${series}” dizisinin ilk bölümü ücretsiz`,
};

const STRINGS: Record<"en" | SupportLocale, SeasonEndStrings> = { en: EN, ar: AR, es: ES, tr: TR };

export function seasonEndStrings(locale: SupportLocale | null | undefined): SeasonEndStrings {
  return STRINGS[locale ?? "en"];
}
