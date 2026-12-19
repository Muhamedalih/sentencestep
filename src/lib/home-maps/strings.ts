/**
 * The words of the phone's two-maps Home (permission phoneTwoMaps). They live here, not in the shared
 * dictionaries, so the page can be removed in one piece. English is what a learner with no support
 * language reads.
 */

import type { StopKind } from "@/lib/home-maps/model";
import type { SupportLocale } from "@/lib/i18n/locales";

export interface HomeMapsStrings {
  tabs: { series: string; words: string; label: string };
  pickLevel: string;
  yourLevel: string;
  seriesCount: (n: number) => string;
  browsing: string;
  /** Followed by the level's code. */
  back: string;
  firstFree: string;
  finishedOf: (done: number, total: number) => string;
  episode: (n: number) => string;
  episodeOf: (n: number, total: number) => string;
  finished: string;
  premium: string;
  tomorrow: string;
  /** A subscriber's next episode, which need not wait for tomorrow. */
  openNow: string;
  today: string;
  start: string;
  free: string;
  finale: string;
  tasksLeft: (n: number) => string;
  episodes: (n: number) => string;
  seriesDone: string;
  stop: Record<StopKind, string>;
  tasks: [string, string, string];
  minutes: (n: number) => string;
  startWith: (task: string) => string;
  goOn: (task: string) => string;
  openEpisode: string;
  again: string;
  unlock: string;
  opensAfter: (n: number) => string;
  opensTomorrow: string;
  /** A free learner's next episode, free tomorrow: the button opens it now through the plans. */
  openNowPremium: (n: number) => string;
  /** The quiet line under «Continue to episode N now» (a subscriber) or the Premium button (a free learner). */
  orTomorrow: string;
  orTomorrowFree: string;
  close: string;
  learned: (n: number) => string;
  parts: (n: number) => string;
  resume: string;
  openTopics: string;
  partDone: string;
  partOf: (met: number, total: number) => string;
  words: (n: number) => string;
  part: (n: number) => string;
  /** The words banner (permission homeBanners): the part the round button opens. */
  nextPart: (n: number, topic: string) => string;
  locked: string;
  /** Permission homeChapters: the button under the open level row, and the cards that open each series. */
  hideLevels: string;
  watching: string;
  newSeries: string;
  newBadge: string;
}

/** Arabic counts: one and two have their own forms, 3 to 10 take the plural, 11 and over the singular. */
const arCount = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`;

const AR: HomeMapsStrings = {
  tabs: { series: "المسلسلات", words: "المفردات", label: "أقسام الرئيسية" },
  pickLevel: "اختر المستوى",
  yourLevel: "مستواك",
  seriesCount: (n) => arCount(n, "مسلسل واحد", "مسلسلان", "مسلسلات", "مسلسلاً"),
  browsing: "تتصفّح مستوى آخر",
  back: "ارجع إلى مستواك",
  firstFree: "الحلقة الأولى مجانية",
  finishedOf: (done, total) => `أنهيت ${done} من ${total} حلقات`,
  episode: (n) => `الحلقة ${n}`,
  episodeOf: (n, total) => `الحلقة ${n} من ${total}`,
  finished: "اكتملت",
  premium: "ضمن Premium",
  tomorrow: "تُفتح غداً",
  openNow: "مفتوحة لك الآن",
  today: "اليوم",
  start: "ابدأ",
  free: "مجاناً",
  finale: "النهاية",
  tasksLeft: (n) => (n === 1 ? "بقيت مهمة" : n === 2 ? "بقيت مهمتان" : `${n} مهام`),
  episodes: (n) => arCount(n, "حلقة واحدة", "حلقتان", "حلقات", "حلقة"),
  seriesDone: "اكتمل المسلسل",
  stop: { story: "قصة قصيرة", video: "فيديو", text: "نص مسموع" },
  tasks: ["اسمع الحلقة", "اكتب مشهدها", "كلمات المشهد"],
  minutes: (n) => arCount(n, "دقيقة", "دقيقتان", "دقائق", "دقيقة"),
  startWith: (task) => `ابدأ: ${task}`,
  goOn: (task) => `أكمل: ${task}`,
  openEpisode: "افتح الحلقة",
  again: "أعد الحلقة",
  unlock: "افتح الموسم كله مع Premium",
  opensAfter: (n) => `تُفتح بعد الحلقة ${n}`,
  opensTomorrow: "تُفتح لك غداً",
  openNowPremium: (n) => `افتح الحلقة ${n} الآن مع Premium`,
  orTomorrow: "أو انتظرها، تُفتح لك غداً",
  orTomorrowFree: "أو انتظرها، تُفتح لك مجاناً غداً",
  close: "إغلاق",
  learned: (n) => (n >= 3 && n <= 10 ? "كلمات تعلّمتها" : "كلمة تعلّمتها"),
  parts: (n) => arCount(n, "جزء واحد", "جزآن", "أجزاء", "جزءاً"),
  resume: "تابع",
  openTopics: "افتح المواضيع",
  partDone: "اكتمل",
  partOf: (met, total) => `${met} من ${total}`,
  words: (n) => arCount(n, "كلمة", "كلمتان", "كلمات", "كلمة"),
  part: (n) => `الجزء ${n}`,
  nextPart: (n, topic) => `التالي: الجزء ${n} من ${topic}`,
  locked: "ضمن Premium",
  hideLevels: "إخفاء المستويات",
  watching: "تتابعه الآن",
  newSeries: "مسلسل جديد",
  newBadge: "جديد",
};

const EN: HomeMapsStrings = {
  tabs: { series: "Series", words: "Words", label: "Home sections" },
  pickLevel: "Choose the level",
  yourLevel: "Your level",
  seriesCount: (n) => (n === 1 ? "1 series" : `${n} series`),
  browsing: "Browsing another level",
  back: "Back to your level",
  firstFree: "The first episode is free",
  finishedOf: (done, total) => `${done} of ${total} episodes finished`,
  episode: (n) => `Episode ${n}`,
  episodeOf: (n, total) => `Episode ${n} of ${total}`,
  finished: "done",
  premium: "with Premium",
  tomorrow: "Opens tomorrow",
  openNow: "Open for you now",
  today: "Today",
  start: "Start",
  free: "free",
  finale: "The ending",
  tasksLeft: (n) => (n === 1 ? "1 task left" : `${n} tasks`),
  episodes: (n) => (n === 1 ? "1 episode" : `${n} episodes`),
  seriesDone: "Series finished",
  stop: { story: "Short story", video: "Video", text: "Listening text" },
  tasks: ["Listen to it", "Write its scene", "Scene's words"],
  minutes: (n) => `${n} min`,
  startWith: (task) => `Start: ${task}`,
  goOn: (task) => `Continue: ${task}`,
  openEpisode: "Open the episode",
  again: "Play it again",
  unlock: "Open the whole season with Premium",
  opensAfter: (n) => `Opens after episode ${n}`,
  opensTomorrow: "It opens for you tomorrow",
  openNowPremium: (n) => `Open episode ${n} now with Premium`,
  orTomorrow: "Or wait: it opens for you tomorrow",
  orTomorrowFree: "Or wait: it opens free for you tomorrow",
  close: "Close",
  learned: (n) => (n === 1 ? "word learned" : "words learned"),
  parts: (n) => (n === 1 ? "1 part" : `${n} parts`),
  resume: "Continue",
  openTopics: "Open the topics",
  partDone: "Done",
  partOf: (met, total) => `${met} of ${total}`,
  words: (n) => (n === 1 ? "1 word" : `${n} words`),
  part: (n) => `Part ${n}`,
  nextPart: (n, topic) => `Next: part ${n} of ${topic}`,
  locked: "with Premium",
  hideLevels: "Hide the levels",
  watching: "You are watching",
  newSeries: "New series",
  newBadge: "New",
};

const ES: HomeMapsStrings = {
  tabs: { series: "Series", words: "Palabras", label: "Secciones de Inicio" },
  pickLevel: "Elige el nivel",
  yourLevel: "Tu nivel",
  seriesCount: (n) => (n === 1 ? "1 serie" : `${n} series`),
  browsing: "Viendo otro nivel",
  back: "Volver a tu nivel",
  firstFree: "El primer episodio es gratis",
  finishedOf: (done, total) => `${done} de ${total} episodios terminados`,
  episode: (n) => `Episodio ${n}`,
  episodeOf: (n, total) => `Episodio ${n} de ${total}`,
  finished: "terminado",
  premium: "con Premium",
  tomorrow: "Se abre mañana",
  openNow: "Ya abierto para ti",
  today: "Hoy",
  start: "Empieza",
  free: "gratis",
  finale: "El final",
  tasksLeft: (n) => (n === 1 ? "Queda 1 tarea" : `${n} tareas`),
  episodes: (n) => (n === 1 ? "1 episodio" : `${n} episodios`),
  seriesDone: "Serie terminada",
  stop: { story: "Cuento corto", video: "Vídeo", text: "Texto con audio" },
  tasks: ["Escúchalo", "Escribe la escena", "Sus palabras"],
  minutes: (n) => `${n} min`,
  startWith: (task) => `Empieza: ${task}`,
  goOn: (task) => `Continúa: ${task}`,
  openEpisode: "Abrir el episodio",
  again: "Repetir el episodio",
  unlock: "Abre toda la temporada con Premium",
  opensAfter: (n) => `Se abre después del episodio ${n}`,
  opensTomorrow: "Se abre mañana",
  openNowPremium: (n) => `Abre el episodio ${n} ahora con Premium`,
  orTomorrow: "O espera: se abre mañana",
  orTomorrowFree: "O espera: se abre gratis mañana",
  close: "Cerrar",
  learned: (n) => (n === 1 ? "palabra aprendida" : "palabras aprendidas"),
  parts: (n) => (n === 1 ? "1 parte" : `${n} partes`),
  resume: "Continuar",
  openTopics: "Abrir los temas",
  partDone: "Hecho",
  partOf: (met, total) => `${met} de ${total}`,
  words: (n) => (n === 1 ? "1 palabra" : `${n} palabras`),
  part: (n) => `Parte ${n}`,
  nextPart: (n, topic) => `Siguiente: parte ${n} de ${topic}`,
  locked: "con Premium",
  hideLevels: "Ocultar los niveles",
  watching: "Lo estás viendo",
  newSeries: "Serie nueva",
  newBadge: "Nueva",
};

const TR: HomeMapsStrings = {
  tabs: { series: "Diziler", words: "Kelimeler", label: "Ana sayfa bölümleri" },
  pickLevel: "Seviyeyi seç",
  yourLevel: "Seviyen",
  seriesCount: (n) => `${n} dizi`,
  browsing: "Başka bir seviyeye bakıyorsun",
  back: "Seviyene dön",
  firstFree: "İlk bölüm ücretsiz",
  finishedOf: (done, total) => `${total} bölümden ${done} tanesi bitti`,
  episode: (n) => `Bölüm ${n}`,
  episodeOf: (n, total) => `Bölüm ${n}/${total}`,
  finished: "bitti",
  premium: "Premium ile",
  tomorrow: "Yarın açılır",
  openNow: "Şimdi açık",
  today: "Bugün",
  start: "Başla",
  free: "ücretsiz",
  finale: "Son",
  tasksLeft: (n) => (n === 1 ? "1 görev kaldı" : `${n} görev`),
  episodes: (n) => `${n} bölüm`,
  seriesDone: "Dizi bitti",
  stop: { story: "Kısa hikâye", video: "Video", text: "Sesli metin" },
  tasks: ["Bölümü dinle", "Sahneyi yaz", "Sahne kelimeleri"],
  minutes: (n) => `${n} dk`,
  startWith: (task) => `Başla: ${task}`,
  goOn: (task) => `Devam et: ${task}`,
  openEpisode: "Bölümü aç",
  again: "Bölümü tekrarla",
  unlock: "Tüm sezonu Premium ile aç",
  opensAfter: (n) => `Bölüm ${n} bitince açılır`,
  opensTomorrow: "Yarın açılır",
  openNowPremium: (n) => `${n}. bölümü Premium ile şimdi aç`,
  orTomorrow: "Ya da bekle: yarın açılır",
  orTomorrowFree: "Ya da bekle: yarın ücretsiz açılır",
  close: "Kapat",
  learned: () => "kelime öğrendin",
  parts: (n) => `${n} kısım`,
  resume: "Devam et",
  openTopics: "Konuları aç",
  partDone: "Bitti",
  partOf: (met, total) => `${met}/${total}`,
  words: (n) => `${n} kelime`,
  part: (n) => `Kısım ${n}`,
  nextPart: (n, topic) => `Sıradaki: ${topic}, kısım ${n}`,
  locked: "Premium ile",
  hideLevels: "Seviyeleri gizle",
  watching: "İzlediğin dizi",
  newSeries: "Yeni dizi",
  newBadge: "Yeni",
};

export function homeMapsStrings(locale: SupportLocale | null | undefined): HomeMapsStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  return locale === "tr" ? TR : EN;
}

/** The Admin's stops editor: Arabic, else English (no learner ever reads it). */
export function stopsEditorStrings(locale: SupportLocale | null | undefined) {
  if (locale === "ar") {
    return {
      title: "المحطات بين الحلقات",
      open: "غيّر المحطات",
      note: "ما تختاره يظهر لكل من عنده هذه الخريطة. «تلقائي» يضع نصاً من قسم النصوص بمستوى هذا المسلسل.",
      between: (n: number) => `بين الحلقة ${n} و${n + 1}`,
      automatic: "تلقائي",
      none: "بلا محطة",
      change: "غيّر",
      search: "ابحث بالاسم",
      nothing: "لا يوجد شيء هنا.",
      back: "رجوع إلى المحطات",
      loading: "جارٍ التحميل…",
      loadFailed: "تعذّر تحميل المحطات. أغلق النافذة وحاول مرة أخرى.",
      save: "حفظ",
      saving: "جارٍ الحفظ…",
      saveFailed: "لم تُحفظ المحطات. حاول مرة أخرى.",
    };
  }
  return {
    title: "Stops between episodes",
    open: "Change the stops",
    note: "Your choice shows to everyone who has this map. Automatic puts a text from Passages at this series' level.",
    between: (n: number) => `Between episodes ${n} and ${n + 1}`,
    automatic: "Automatic",
    none: "No stop",
    change: "Change",
    search: "Search by name",
    nothing: "Nothing here.",
    back: "Back to the stops",
    loading: "Loading…",
    loadFailed: "Couldn't load the stops. Close this and try again.",
    save: "Save",
    saving: "Saving…",
    saveFailed: "The stops were not saved. Please try again.",
  };
}
