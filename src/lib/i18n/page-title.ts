import type { SupportLocale } from "@/lib/i18n/locales";
import type { LearningMode } from "@/types/content";

/**
 * The browser-tab titles in Spanish, keyed by the English title the page is written with. Every other
 * language keeps the English title. The type makes a page with a title that is not here fail to compile.
 */
const SPANISH_TITLES = {
  "Pay with Binance Pay": "Pagar con Binance Pay",
  "Pay with Vodafone Cash": "Pagar con Vodafone Cash",
  Payment: "Pago",
  "Reset your password": "Restablece tu contraseña",
  Achievements: "Logros",
  "My progress": "Mi progreso",
  "German letters": "Letras alemanas",
  Novels: "Novelas",
  Library: "Biblioteca",
  Home: "Inicio",
  Passages: "Textos",
  Series: "Series",
  "Daily lessons": "Lecciones diarias",
  "My rules": "Mis reglas",
  "My Saves": "Mis guardados",
  Settings: "Configuración",
  Stories: "Historias",
  Video: "Vídeo",
  "The Core: 1,000 words": "Lo esencial: 1000 palabras",
  "Words road": "Camino de palabras",
  "Word Lists": "Listas de palabras",
  "My Words": "Mis palabras",
  "Saved words": "Palabras guardadas",
  "Vocabulary Recall": "Repaso de vocabulario",
  "Review My Saves": "Repasar mis guardados",
  "Today's session": "Sesión de hoy",
  "Today's scene": "Escena de hoy",
  "Word Drop": "Word Drop",
  "Today's review · Words": "Repaso de hoy · Palabras",
  "Review stop · Words": "Parada de repaso · Palabras",
  "Stage exam · Words": "Examen de la etapa · Palabras",
  "Review All Words · Word Lists": "Repasar todas las palabras · Listas de palabras",
  "Today's session · Words": "Sesión de hoy · Palabras",
  "Word · Words": "Palabra · Palabras",
  "Grammar stop": "Parada de gramática",
  "Review · My Words": "Repaso · Mis palabras",
  "Series words": "Palabras de las series",
  "Core words · My Words": "Palabras básicas · Mis palabras",
  "Sign in": "Iniciar sesión",
  "Verify your identity": "Verifica tu identidad",
  "Create your account": "Crea tu cuenta",
  Unsubscribe: "Cancelar la suscripción a los correos",
  "Your answer": "Tu respuesta",
  "Upgrade to Premium": "Hazte Premium",
  Book: "Libro",
  Reading: "Lectura",
  "Ordinary Lessons": "Lecciones normales",
  Conversation: "Conversación",
  Privacy: "Privacidad",
  Terms: "Términos",
  "Word list sources": "Fuentes de las listas de palabras",
} as const satisfies Record<string, string>;

export type PageTitle = keyof typeof SPANISH_TITLES;

/** A page's title in the visitor's language. */
export function pageTitle(title: PageTitle, locale: SupportLocale | null): string {
  return locale === "es" ? SPANISH_TITLES[title] : title;
}

/** The titles of the three lesson catalogs (the same English as modeMeta). */
export const MODE_PAGE_TITLE: Record<LearningMode, PageTitle> = {
  normal: "Ordinary Lessons",
  stories: "Stories",
  conversation: "Conversation",
};
