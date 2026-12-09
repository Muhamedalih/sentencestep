import type { SupportLocale } from "@/lib/i18n/locales";

/** The words of the level library (permission videoLevelLibrary), per interface language. */
export interface LevelLibraryStrings {
  all: string;
  continueHeading: string;
  startHeading: string;
  continue: string;
  start: string;
  notStarted: string;
  started: string;
  done: string;
  soon: string;
  /** «{level}» is the level code. */
  allOfLevel: string;
  levelNames: Record<"A1" | "A2" | "B1" | "B2" | "C1" | "C2", string>;
}

const AR: LevelLibraryStrings = {
  all: "الكل",
  continueHeading: "تابع",
  startHeading: "ابدأ من هنا",
  continue: "تابع",
  start: "ابدأ",
  notStarted: "لم تبدأ",
  started: "بدأته",
  done: "تمّ ✓",
  soon: "فيديوهات هذا المستوى قريباً.",
  allOfLevel: "كل فيديوهات {level}",
  levelNames: { A1: "مبتدئ", A2: "مبتدئ", B1: "متوسط", B2: "متقدم", C1: "خبير", C2: "خبير" },
};

const EN: LevelLibraryStrings = {
  all: "All",
  continueHeading: "Continue",
  startHeading: "Start here",
  continue: "Continue",
  start: "Start",
  notStarted: "Not started",
  started: "Started",
  done: "Done ✓",
  soon: "Videos for this level are coming soon.",
  allOfLevel: "All {level} videos",
  levelNames: {
    A1: "Beginner",
    A2: "Beginner",
    B1: "Intermediate",
    B2: "Advanced",
    C1: "Expert",
    C2: "Expert",
  },
};

const ES: LevelLibraryStrings = {
  all: "Todos",
  continueHeading: "Continuar",
  startHeading: "Empieza aquí",
  continue: "Continuar",
  start: "Empezar",
  notStarted: "Sin empezar",
  started: "Empezado",
  done: "Hecho ✓",
  soon: "Los vídeos de este nivel llegarán pronto.",
  allOfLevel: "Todos los vídeos {level}",
  levelNames: {
    A1: "Principiante",
    A2: "Principiante",
    B1: "Intermedio",
    B2: "Avanzado",
    C1: "Experto",
    C2: "Experto",
  },
};

const TR: LevelLibraryStrings = {
  all: "Tümü",
  continueHeading: "Devam et",
  startHeading: "Buradan başla",
  continue: "Devam et",
  start: "Başla",
  notStarted: "Başlanmadı",
  started: "Başlandı",
  done: "Bitti ✓",
  soon: "Bu seviyenin videoları yakında.",
  allOfLevel: "Tüm {level} videoları",
  levelNames: {
    A1: "Başlangıç",
    A2: "Başlangıç",
    B1: "Orta",
    B2: "İleri",
    C1: "Uzman",
    C2: "Uzman",
  },
};

export function levelLibraryStrings(locale: SupportLocale | null): LevelLibraryStrings {
  return locale === "ar" ? AR : locale === "es" ? ES : locale === "tr" ? TR : EN;
}
