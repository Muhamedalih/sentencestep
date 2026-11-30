/**
 * The words of Home's episode corner (permission episodeCorner). They live here, not in the shared
 * dictionaries, so the corner can be removed in one piece.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface EpisodeCornerStrings {
  chip: string;
  title: string;
  sub: (n: number, series: string, minutes: number) => string;
  about: (minutes: number) => string;
  listen: string;
  lines: string;
  words: string;
  done: string;
  go: string;
  goTomorrow: (n: number) => string;
  seasonOver: string;
  week: string;
  openLabel: string;
  heading: string;
  intro: (series: string) => string;
  plainHeading: string;
  plainIntro: string;
  season: (total: number) => string;
  pick: string;
  epDone: (n: number) => string;
  epNow: (n: number) => string;
  left: (task: string, minutes: number) => string;
  epLocked: (n: number) => string;
  opensAfterToday: (prev: number) => string;
  opensAfter: (prev: number) => string;
  opensTomorrow: string;
  tomorrowTile: string;
  newIn: string;
  newFace: string;
  newWords: (n: number) => string;
  finale: string;
  badge: string;
  epOf: (n: number, total: number) => string;
  goEp: string;
  feats: [string, string, string];
  later: string;
  continueEp: (n: number) => string;
  finishedHeading: (n: number) => string;
  finishedSub: (next: number) => string;
  countdownTo: (next: number) => string;
  close: string;
  remind: string;
  unverified: string;
  failed: string;
  /** The top strip of Home (permission seriesTopStrip). */
  top: {
    chip: string;
    open: string;
    fold: string;
    episodeEn: (n: number) => string;
    tasks: string;
    count: (done: number, total: number) => string;
    listenAbout: (scenes: number) => string;
    linesAbout: string;
    wordsAbout: string;
    now: string;
    next: string;
    after: string;
    before: string;
    beforeLabel: (n: number, title: string) => string;
    news: string;
    newFace: string;
    fromWhere: string;
    listenOnly: (minutes: number) => string;
  };
}

const AR: EpisodeCornerStrings = {
  chip: "تمرينك اليومي",
  title: "مهام اليوم",
  sub: (n, series, minutes) => `الحلقة ${n} من «${series}» · نحو ${minutes} دقيقة`,
  about: (minutes) => `نحو ${minutes} دقيقة`,
  listen: "اسمع الحلقة",
  lines: "اكتب مشهدها",
  words: "كلمات المشهد",
  done: "تمّت",
  go: "أكمل",
  goTomorrow: (n) => `الحلقة ${n} غداً`,
  seasonOver: "انتهى الموسم",
  week: "أسبوعك",
  openLabel: "مهام اليوم: كيف تعمل الحلقات",
  heading: "كل يوم… حلقة جديدة",
  intro: (series) =>
    `مهامك اليوم هي حلقة من مسلسل «${series}». تسمعها، تكتب مشهدها، وتحفظ كلماتها. وحين تُنهيها تُفتح الحلقة التي بعدها.`,
  plainHeading: "تمرينك اليومي",
  plainIntro: "ثلاث مهام قصيرة كل يوم: تسمع، تكتب، وتحفظ كلمات جديدة. القليل كل يوم يصنع الفرق.",
  season: (total) => `الموسم الأول · ${total} حلقات`,
  pick: "اضغط على أي حلقة.",
  epDone: (n) => `الحلقة ${n} · تمّت`,
  epNow: (n) => `الحلقة ${n} · الآن`,
  left: (task, minutes) => `باقٍ لك: ${task} (${minutes} دقائق).`,
  epLocked: (n) => `الحلقة ${n} مقفلة`,
  opensAfterToday: (prev) => `تُفتح غداً بعد أن تُنهي الحلقة ${prev}`,
  opensAfter: (prev) => `تُفتح بعد الحلقة ${prev}`,
  opensTomorrow: "تُفتح غداً",
  tomorrowTile: "غداً",
  newIn: "الجديد فيها: ",
  newFace: "شخصية جديدة تدخل القصة",
  newWords: (n) => `${n} كلمات جديدة`,
  finale: "النهاية",
  badge: "مسلسل · حلقة كل يوم",
  epOf: (n, total) => `الحلقة ${n} من ${total}`,
  goEp: "أكمل الحلقة",
  feats: [
    "لكل شخصية صوتها الخاص، كأنك تستمع إلى مسلسل إذاعي.",
    "كل حلقة تنتهي بسؤال، والحلقة التالية تجيب عنه.",
    "كلمات اليوم مأخوذة من الحلقة نفسها، لا من قائمة عشوائية.",
  ],
  later: "لاحقاً",
  continueEp: (n) => `أكمل الحلقة ${n}`,
  finishedHeading: (n) => `انتهت الحلقة ${n}`,
  finishedSub: (next) => `أحسنت. الحلقة ${next} فُتحت لك، وتبدأ غداً.`,
  countdownTo: (next) => `على بداية الحلقة ${next}`,
  close: "إغلاق",
  remind: "ذكّرني غداً",
  unverified: "التذكير بالإيميل يعمل مع حسابات Google فقط.",
  failed: "لم يُحفظ التذكير. حاول مرة أخرى.",
  top: {
    chip: "تمرينك اليومي · مسلسل",
    open: "افتح الحلقة",
    fold: "طيّ",
    episodeEn: (n) => `Episode ${n}`,
    tasks: "مهام هذه الحلقة",
    count: (done, total) => `${done} من ${total} · تُحسب تلقائياً`,
    listenAbout: (scenes) =>
      scenes > 0
        ? `${scenes} مشاهد بأصوات الشخصيات، بالإنجليزية مع الترجمة.`
        : "بأصوات الشخصيات، بالإنجليزية مع الترجمة.",
    linesAbout: "تكتب جُمل مشهد من الحلقة بنفسك، جملة جملة.",
    wordsAbout: "كلمات من الحلقة نفسها، تسمعها وتحفظها.",
    now: "الآن",
    next: "التالي",
    after: "بعدها",
    before: "في الحلقة السابقة",
    beforeLabel: (n, title) => `الحلقة ${n} · ${title}`,
    news: "الجديد في هذه الحلقة",
    newFace: "+ وجه جديد",
    fromWhere: "من حيث توقّفت",
    listenOnly: (minutes) => `استماع فقط · ${minutes} د`,
  },
};

const EN: EpisodeCornerStrings = {
  chip: "Your daily practice",
  title: "Today's tasks",
  sub: (n, series, minutes) => `Episode ${n} of “${series}” · about ${minutes} min`,
  about: (minutes) => `About ${minutes} min`,
  listen: "Listen to the episode",
  lines: "Write its scene",
  words: "The scene's words",
  done: "Done",
  go: "Continue",
  goTomorrow: (n) => `Episode ${n} tomorrow`,
  seasonOver: "Season finished",
  week: "Your week",
  openLabel: "Today's tasks: how the episodes work",
  heading: "Every day… a new episode",
  intro: (series) =>
    `Today's tasks are an episode of “${series}”. You hear it, write its scene and learn its words. When you finish it, the next episode opens.`,
  plainHeading: "Your daily practice",
  plainIntro:
    "Three short tasks every day: listen, write and learn new words. A little every day makes the difference.",
  season: (total) => `Season one · ${total} episodes`,
  pick: "Tap any episode.",
  epDone: (n) => `Episode ${n} · done`,
  epNow: (n) => `Episode ${n} · now`,
  left: (task, minutes) => `Left for you: ${task} (${minutes} min).`,
  epLocked: (n) => `Episode ${n} is locked`,
  opensAfterToday: (prev) => `Opens tomorrow once you finish episode ${prev}`,
  opensAfter: (prev) => `Opens after episode ${prev}`,
  opensTomorrow: "Opens tomorrow",
  tomorrowTile: "Tomorrow",
  newIn: "New in it: ",
  newFace: "someone new joins the story",
  newWords: (n) => `${n} new words`,
  finale: "the ending",
  badge: "A series · one episode a day",
  epOf: (n, total) => `Episode ${n} of ${total}`,
  goEp: "Continue the episode",
  feats: [
    "Every character has their own voice, like a radio drama.",
    "Every episode ends on a question, and the next one answers it.",
    "Today's words come from the episode itself, not from a random list.",
  ],
  later: "Later",
  continueEp: (n) => `Continue episode ${n}`,
  finishedHeading: (n) => `Episode ${n} is finished`,
  finishedSub: (next) => `Well done. Episode ${next} is yours, and it starts tomorrow.`,
  countdownTo: (next) => `until episode ${next} starts`,
  close: "Close",
  remind: "Remind me tomorrow",
  unverified: "Email reminders work with Google accounts only.",
  failed: "The reminder could not be saved. Try again.",
  top: {
    chip: "Your daily practice · series",
    open: "Open the episode",
    fold: "Fold",
    episodeEn: (n) => `Episode ${n}`,
    tasks: "This episode's tasks",
    count: (done, total) => `${done} of ${total} · counted for you`,
    listenAbout: (scenes) =>
      scenes > 0
        ? `${scenes} scenes in the characters' own voices, with the translation.`
        : "In the characters' own voices, with the translation.",
    linesAbout: "You write the lines of one of its scenes yourself, one by one.",
    wordsAbout: "Words from the episode itself: hear them and keep them.",
    now: "Now",
    next: "Next",
    after: "Then",
    before: "Previously",
    beforeLabel: (n, title) => `Episode ${n} · ${title}`,
    news: "New in this episode",
    newFace: "+ a new face",
    fromWhere: "where you left off",
    listenOnly: (minutes) => `listen only · ${minutes} min`,
  },
};

const ES: EpisodeCornerStrings = {
  chip: "Tu práctica diaria",
  title: "Tareas de hoy",
  sub: (n, series, minutes) => `Episodio ${n} de «${series}» · unos ${minutes} min`,
  about: (minutes) => `Unos ${minutes} min`,
  listen: "Escucha el episodio",
  lines: "Escribe su escena",
  words: "Las palabras de la escena",
  done: "Hecho",
  go: "Continuar",
  goTomorrow: (n) => `Episodio ${n} mañana`,
  seasonOver: "Temporada terminada",
  week: "Tu semana",
  openLabel: "Tareas de hoy: cómo funcionan los episodios",
  heading: "Cada día… un episodio nuevo",
  intro: (series) =>
    `Las tareas de hoy son un episodio de «${series}». Lo escuchas, escribes su escena y aprendes sus palabras. Al terminarlo se abre el siguiente.`,
  plainHeading: "Tu práctica diaria",
  plainIntro:
    "Tres tareas cortas cada día: escuchar, escribir y aprender palabras nuevas. Un poco cada día marca la diferencia.",
  season: (total) => `Primera temporada · ${total} episodios`,
  pick: "Toca cualquier episodio.",
  epDone: (n) => `Episodio ${n} · hecho`,
  epNow: (n) => `Episodio ${n} · ahora`,
  left: (task, minutes) => `Te queda: ${task} (${minutes} min).`,
  epLocked: (n) => `El episodio ${n} está cerrado`,
  opensAfterToday: (prev) => `Se abre mañana cuando termines el episodio ${prev}`,
  opensAfter: (prev) => `Se abre después del episodio ${prev}`,
  opensTomorrow: "Se abre mañana",
  tomorrowTile: "Mañana",
  newIn: "Lo nuevo: ",
  newFace: "alguien nuevo entra en la historia",
  newWords: (n) => `${n} palabras nuevas`,
  finale: "el final",
  badge: "Una serie · un episodio al día",
  epOf: (n, total) => `Episodio ${n} de ${total}`,
  goEp: "Seguir el episodio",
  feats: [
    "Cada personaje tiene su propia voz, como una radionovela.",
    "Cada episodio termina con una pregunta que el siguiente responde.",
    "Las palabras de hoy salen del propio episodio, no de una lista al azar.",
  ],
  later: "Más tarde",
  continueEp: (n) => `Continuar el episodio ${n}`,
  finishedHeading: (n) => `Terminaste el episodio ${n}`,
  finishedSub: (next) => `Muy bien. El episodio ${next} ya es tuyo y empieza mañana.`,
  countdownTo: (next) => `para el episodio ${next}`,
  close: "Cerrar",
  remind: "Recuérdamelo mañana",
  unverified: "Los recordatorios por correo solo funcionan con cuentas de Google.",
  failed: "No se pudo guardar el recordatorio. Inténtalo de nuevo.",
  top: {
    chip: "Tu práctica diaria · serie",
    open: "Abrir el episodio",
    fold: "Plegar",
    episodeEn: (n) => `Episode ${n}`,
    tasks: "Tareas de este episodio",
    count: (done, total) => `${done} de ${total} · se cuentan solas`,
    listenAbout: (scenes) =>
      scenes > 0
        ? `${scenes} escenas con la voz de cada personaje, con la traducción.`
        : "Con la voz de cada personaje, con la traducción.",
    linesAbout: "Escribes tú las frases de una de sus escenas, una a una.",
    wordsAbout: "Palabras del propio episodio: escúchalas y guárdalas.",
    now: "Ahora",
    next: "Después",
    after: "Luego",
    before: "En el episodio anterior",
    beforeLabel: (n, title) => `Episodio ${n} · ${title}`,
    news: "Lo nuevo de este episodio",
    newFace: "+ una cara nueva",
    fromWhere: "donde lo dejaste",
    listenOnly: (minutes) => `solo escuchar · ${minutes} min`,
  },
};

const TR: EpisodeCornerStrings = {
  chip: "Günlük pratiğin",
  title: "Bugünün görevleri",
  sub: (n, series, minutes) => `“${series}” · ${n}. bölüm · yaklaşık ${minutes} dk`,
  about: (minutes) => `Yaklaşık ${minutes} dk`,
  listen: "Bölümü dinle",
  lines: "Sahnesini yaz",
  words: "Sahnenin kelimeleri",
  done: "Tamam",
  go: "Devam et",
  goTomorrow: (n) => `${n}. bölüm yarın`,
  seasonOver: "Sezon bitti",
  week: "Haftan",
  openLabel: "Bugünün görevleri: bölümler nasıl işler",
  heading: "Her gün… yeni bir bölüm",
  intro: (series) =>
    `Bugünün görevleri “${series}” dizisinin bir bölümü. Dinlersin, sahnesini yazarsın ve kelimelerini öğrenirsin. Bitirince sonraki bölüm açılır.`,
  plainHeading: "Günlük pratiğin",
  plainIntro:
    "Her gün üç kısa görev: dinle, yaz ve yeni kelimeler öğren. Her gün biraz, büyük fark yaratır.",
  season: (total) => `Birinci sezon · ${total} bölüm`,
  pick: "Bir bölüme dokun.",
  epDone: (n) => `${n}. bölüm · tamam`,
  epNow: (n) => `${n}. bölüm · şimdi`,
  left: (task, minutes) => `Kalan: ${task} (${minutes} dk).`,
  epLocked: (n) => `${n}. bölüm kilitli`,
  opensAfterToday: (prev) => `${prev}. bölümü bitirince yarın açılır`,
  opensAfter: (prev) => `${prev}. bölümden sonra açılır`,
  opensTomorrow: "Yarın açılır",
  tomorrowTile: "Yarın",
  newIn: "Yenilik: ",
  newFace: "hikâyeye yeni biri katılıyor",
  newWords: (n) => `${n} yeni kelime`,
  finale: "son",
  badge: "Dizi · her gün bir bölüm",
  epOf: (n, total) => `${total} bölümden ${n}.`,
  goEp: "Bölüme devam et",
  feats: [
    "Her karakterin kendi sesi var, bir radyo tiyatrosu gibi.",
    "Her bölüm bir soruyla biter, sonraki bölüm onu yanıtlar.",
    "Bugünün kelimeleri bölümün kendisinden gelir, rastgele bir listeden değil.",
  ],
  later: "Sonra",
  continueEp: (n) => `${n}. bölüme devam et`,
  finishedHeading: (n) => `${n}. bölüm bitti`,
  finishedSub: (next) => `Aferin. ${next}. bölüm senin, yarın başlıyor.`,
  countdownTo: (next) => `${next}. bölümün başlamasına`,
  close: "Kapat",
  remind: "Yarın hatırlat",
  unverified: "E-posta hatırlatmaları yalnızca Google hesaplarıyla çalışır.",
  failed: "Hatırlatma kaydedilemedi. Tekrar dene.",
  top: {
    chip: "Günlük pratiğin · dizi",
    open: "Bölümü aç",
    fold: "Kapat",
    episodeEn: (n) => `Episode ${n}`,
    tasks: "Bu bölümün görevleri",
    count: (done, total) => `${done}/${total} · kendiliğinden sayılır`,
    listenAbout: (scenes) =>
      scenes > 0
        ? `Karakterlerin kendi sesleriyle ${scenes} sahne, çevirisiyle.`
        : "Karakterlerin kendi sesleriyle, çevirisiyle.",
    linesAbout: "Sahnelerinden birinin cümlelerini kendin yazarsın, tek tek.",
    wordsAbout: "Bölümün kendi kelimeleri: dinle ve aklında tut.",
    now: "Şimdi",
    next: "Sonra",
    after: "Ardından",
    before: "Önceki bölümde",
    beforeLabel: (n, title) => `${n}. bölüm · ${title}`,
    news: "Bu bölümde yeni",
    newFace: "+ yeni bir yüz",
    fromWhere: "kaldığın yerden",
    listenOnly: (minutes) => `sadece dinle · ${minutes} dk`,
  },
};

export function episodeCornerStrings(
  locale: SupportLocale | "en" | null | undefined,
): EpisodeCornerStrings {
  if (locale === "ar") return AR;
  if (locale === "es") return ES;
  if (locale === "tr") return TR;
  return EN;
}
