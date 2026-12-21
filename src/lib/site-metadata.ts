import type { Metadata, Viewport } from "next";

import { getSiteUrl } from "@/lib/site-url";

/**
 * Shared verbatim across every root layout (see
 * src/components/layout/root-html-shell.tsx's doc comment for why there is
 * more than one root layout now) — extracted to one place specifically so
 * the three of them can never silently drift apart. Every route in the app
 * still gets the exact same <title>/description/OpenGraph/icons/theme-color
 * values it did when there was a single shared src/app/layout.tsx.
 */
export const SITE_METADATA: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "SentenceStep — Learn English, letter by letter",
    template: "%s · SentenceStep",
  },
  description:
    "SentenceStep is a modern English-learning app for Arabic speakers. Hear a sentence, type it letter by letter, and build fluency through Normal and Stories lessons.",
  keywords: [
    "learn English",
    "English for Arabic speakers",
    "typing practice",
    "English lessons",
    "language learning app",
  ],
  openGraph: {
    title: "SentenceStep — Learn English, letter by letter",
    description:
      "Hear a sentence, type it letter by letter, and build fluency through Normal and Stories lessons.",
    siteName: "SentenceStep",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

const SPANISH_TITLE = "SentenceStep — Aprende inglés escribiendo, letra por letra";
const SPANISH_DESCRIPTION =
  "Una web para aprender inglés: escuchas una frase, la escribes letra por letra y ves su traducción al instante. Historias, lecciones, listas de palabras y gramática.";

/** The site-wide metadata for a visitor's language: Spanish has its own text, everyone else SITE_METADATA. */
export function siteMetadata(locale: string | null): Metadata {
  if (locale !== "es") return SITE_METADATA;
  return {
    ...SITE_METADATA,
    title: { default: SPANISH_TITLE, template: "%s · SentenceStep" },
    description: SPANISH_DESCRIPTION,
    keywords: ["aprender inglés", "inglés escribiendo", "lecciones de inglés", "practicar inglés"],
    openGraph: {
      title: SPANISH_TITLE,
      description: SPANISH_DESCRIPTION,
      siteName: "SentenceStep",
      type: "website",
      locale: "es_ES",
    },
  };
}

export const SITE_VIEWPORT: Viewport = {
  // The browser bar takes the page colour: black, the site's look for everyone (see THEME_INIT_SCRIPT).
  themeColor: "#020202",
  width: "device-width",
  initialScale: 1,
  // Android Chrome: the on-screen keyboard shrinks the page instead of covering it (iOS is handled by KeyboardViewport).
  interactiveWidget: "resizes-content",
};
