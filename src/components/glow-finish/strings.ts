import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the «لحظة التوهّج» finish pages (permission glowFinish). */
export interface GlowStrings {
  targetWords: string;
  tapToHear: string;
  tapEmblem: string;
  share: string;
  again: string;
  home: string;
  // tile labels
  accuracy: string;
  sentences: string;
  words: string;
  newWords: string;
  correct: string;
  saved: string;
  rounds: string;
  answers: string;
  episodes: string;
  chapters: string;
  tasks: string;
  streak: string;
  exercises: string;
  score: string;
  lastWeek: string;
  fixed: string;
  minutes: string;
  wpm: string;
  xp: string;
  stars: string;
  level: string;
  thisWeek: string;
  /** The round button that practises the target words. */
  practice: string;
  /** «{title}» is the topic. */
  topicDone: string;
  tomorrow: string;
}

const ar: GlowStrings = {
  practice: "تدرّب",
  topicDone: "أكملت موضوع {title}",
  thisWeek: "أيام الأسبوع",
  tomorrow: "غداً",
  targetWords: "الكلمات المستهدفة",
  tapToHear: "المس الكلمة لتسمعها",
  tapEmblem: "المسها",
  share: "شارك",
  again: "أعد",
  home: "الرئيسية",
  accuracy: "الدقة",
  sentences: "الجمل",
  words: "كلمات",
  newWords: "كلمات جديدة",
  correct: "صحيحة",
  saved: "محفوظة",
  rounds: "جولات",
  answers: "إجابات",
  episodes: "الحلقات",
  chapters: "الفصول",
  tasks: "المهام",
  streak: "السلسلة",
  exercises: "تمارين",
  score: "النتيجة",
  lastWeek: "الماضي",
  fixed: "صحّحتها",
  minutes: "دقائق",
  wpm: "كلمة/دقيقة",
  xp: "نقاط",
  stars: "نجوم",
  level: "المستوى",
};

const en: GlowStrings = {
  practice: "Practice",
  topicDone: "You finished {title}",
  thisWeek: "This week",
  tomorrow: "Tomorrow",
  targetWords: "Target words",
  tapToHear: "Tap a word to hear it",
  tapEmblem: "Tap it",
  share: "Share",
  again: "Again",
  home: "Home",
  accuracy: "Accuracy",
  sentences: "Sentences",
  words: "Words",
  newWords: "New words",
  correct: "Correct",
  saved: "Saved",
  rounds: "Rounds",
  answers: "Answers",
  episodes: "Episodes",
  chapters: "Chapters",
  tasks: "Tasks",
  streak: "Streak",
  exercises: "Exercises",
  score: "Score",
  lastWeek: "Last week",
  fixed: "Fixed",
  minutes: "Minutes",
  wpm: "Words/min",
  xp: "XP",
  stars: "Stars",
  level: "Level",
};

const es: GlowStrings = {
  ...en,
  practice: "Practicar",
  topicDone: "Terminaste {title}",
  thisWeek: "Esta semana",
  tomorrow: "Mañana",
  targetWords: "Palabras clave",
  tapToHear: "Toca una palabra para oírla",
  tapEmblem: "Tócalo",
  share: "Compartir",
  again: "Otra vez",
  home: "Inicio",
  accuracy: "Precisión",
  sentences: "Frases",
  words: "Palabras",
  newWords: "Nuevas",
  correct: "Correctas",
  saved: "Guardadas",
  rounds: "Rondas",
  answers: "Respuestas",
  episodes: "Episodios",
  chapters: "Capítulos",
  tasks: "Tareas",
  streak: "Racha",
  exercises: "Ejercicios",
  score: "Nota",
  lastWeek: "Anterior",
  fixed: "Corregidas",
  minutes: "Minutos",
  wpm: "Pal./min",
  stars: "Estrellas",
  level: "Nivel",
};

const tr: GlowStrings = {
  ...en,
  practice: "Çalış",
  topicDone: "{title} tamamlandı",
  thisWeek: "Bu hafta",
  tomorrow: "Yarın",
  targetWords: "Hedef kelimeler",
  tapToHear: "Dinlemek için kelimeye dokun",
  tapEmblem: "Dokun",
  share: "Paylaş",
  again: "Tekrar",
  home: "Ana sayfa",
  accuracy: "Doğruluk",
  sentences: "Cümle",
  words: "Kelime",
  newWords: "Yeni",
  correct: "Doğru",
  saved: "Kayıtlı",
  rounds: "Tur",
  answers: "Cevap",
  episodes: "Bölüm",
  chapters: "Bölümler",
  tasks: "Görev",
  streak: "Seri",
  exercises: "Alıştırma",
  score: "Puan",
  lastWeek: "Geçen hafta",
  fixed: "Düzeltilen",
  minutes: "Dakika",
  wpm: "Kelime/dk",
  stars: "Yıldız",
  level: "Seviye",
};

export function glowStrings(locale: SupportLocale | null): GlowStrings {
  if (locale === "ar") return ar;
  if (locale === "es") return es;
  if (locale === "tr") return tr;
  return en;
}
