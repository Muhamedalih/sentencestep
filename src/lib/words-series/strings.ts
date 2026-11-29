/**
 * The words of the series tab («المسلسلات», permission seriesWords), kept in this folder like the
 * other sections' so the tab ships without touching the shared dictionaries. English is what a
 * learner with no support language reads.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface SeriesWordsStrings {
  tab: string;
  learned: (n: number) => string;
  reviewAll: string;
  reviewEpisode: string;
  episode: (n: number) => string;
  episodesDone: (done: number, total: number) => string;
  words: (n: number) => string;
  locked: (n: number) => string;
  emptyHeading: string;
  emptyBody: string;
  openSeries: string;
}

const AR: SeriesWordsStrings = {
  tab: "المسلسلات",
  learned: (n) => `كلماتك من المسلسلات: ${n}`,
  reviewAll: "راجع كلماتك",
  reviewEpisode: "راجع كلمات هذه الحلقة",
  episode: (n) => `الحلقة ${n}`,
  episodesDone: (done, total) => `أكملت ${done} من ${total}`,
  words: (n) => `عدد الكلمات: ${n}`,
  locked: (n) => `الحلقة ${n} — أكملها لتضاف كلماتها`,
  emptyHeading: "لا توجد كلمات بعد",
  emptyBody: "أكمل حلقة من المسلسلات وستجد كلماتها هنا لتراجعها متى تشاء.",
  openSeries: "اذهب إلى المسلسلات",
};

const EN: SeriesWordsStrings = {
  tab: "Series",
  learned: (n) => `Your words from the series: ${n}`,
  reviewAll: "Review your words",
  reviewEpisode: "Review this episode's words",
  episode: (n) => `Episode ${n}`,
  episodesDone: (done, total) => `${done} of ${total} finished`,
  words: (n) => `${n} words`,
  locked: (n) => `Episode ${n}: finish it to add its words`,
  emptyHeading: "No words yet",
  emptyBody: "Finish a series episode and its words will be here to review any time.",
  openSeries: "Go to the series",
};

const ES: SeriesWordsStrings = {
  tab: "Series",
  learned: (n) => `Tus palabras de las series: ${n}`,
  reviewAll: "Repasa tus palabras",
  reviewEpisode: "Repasa las palabras de este episodio",
  episode: (n) => `Episodio ${n}`,
  episodesDone: (done, total) => `${done} de ${total} terminados`,
  words: (n) => `${n} palabras`,
  locked: (n) => `Episodio ${n}: termínalo para añadir sus palabras`,
  emptyHeading: "Todavía no hay palabras",
  emptyBody: "Termina un episodio y sus palabras estarán aquí para repasarlas cuando quieras.",
  openSeries: "Ir a las series",
};

const TR: SeriesWordsStrings = {
  tab: "Diziler",
  learned: (n) => `Dizilerden kelimelerin: ${n}`,
  reviewAll: "Kelimelerini tekrar et",
  reviewEpisode: "Bu bölümün kelimelerini tekrar et",
  episode: (n) => `${n}. bölüm`,
  episodesDone: (done, total) => `${done}/${total} tamamlandı`,
  words: (n) => `${n} kelime`,
  locked: (n) => `${n}. bölüm: kelimeleri eklensin diye bitir`,
  emptyHeading: "Henüz kelime yok",
  emptyBody: "Bir bölümü bitir; kelimeleri istediğin zaman tekrar etmen için burada olsun.",
  openSeries: "Dizilere git",
};

const STRINGS: Record<SupportLocale, SeriesWordsStrings> = { ar: AR, es: ES, tr: TR };

export function seriesWordsStrings(locale: SupportLocale | null): SeriesWordsStrings {
  return locale ? STRINGS[locale] : EN;
}
