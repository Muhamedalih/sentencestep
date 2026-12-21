import { escapeHtml, renderEmailLayout, SPANISH_PREFERENCES } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";

export interface WelcomeEmailInput {
  origin: string;
  displayName: string | null;
  /** Spanish has its own text; every other language reads the English. */
  language?: string | null;
}

const MESSAGE =
  "Welcome to SentenceStep. The best way to start is with one short lesson — hear a sentence, type it, and see how it feels.";
const SUBMESSAGE =
  "Free lessons are ready whenever you are, across ordinary sentences and stories.";

function spanishWelcomeEmail({ origin, displayName }: WelcomeEmailInput): EmailContent {
  const settingsUrl = `${origin}/learn/settings`;
  const learnUrl = `${origin}/learn`;
  const greeting = displayName ? `Hola, ${displayName}:` : "Hola:";
  const message =
    "Te damos la bienvenida a SentenceStep. La mejor forma de empezar es con una lección corta: escucha una frase, escríbela y mira qué tal te resulta.";
  const submessage =
    "Tienes lecciones gratuitas listas para cuando quieras, con frases cotidianas e historias.";
  return {
    subject: "Te damos la bienvenida a SentenceStep",
    html: renderEmailLayout({
      lang: "es",
      preferences: SPANISH_PREFERENCES,
      previewText: "Tu primera lección de SentenceStep está lista.",
      heading: "Te damos la bienvenida",
      bodyHtml: `
    <p style="margin:0 0 12px 0;">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 12px 0;">${message}</p>
    <p style="margin:0;">${submessage}</p>
  `,
      ctaLabel: "Empezar la primera lección",
      ctaUrl: learnUrl,
      unsubscribeUrl: settingsUrl,
    }),
    text: `${greeting}\n\n${message}\n\n${submessage}\n\n${learnUrl}\n\n${SPANISH_PREFERENCES.linkLabel}: ${settingsUrl}`,
  };
}

export function welcomeEmail(input: WelcomeEmailInput): EmailContent {
  if (input.language === "es") return spanishWelcomeEmail(input);
  const { origin, displayName } = input;
  const safeName = displayName ? escapeHtml(displayName) : "there";
  const learnUrl = `${origin}/learn`;
  const settingsUrl = `${origin}/learn/settings`;

  const bodyHtml = `
    <p style="margin:0 0 12px 0;">Hi ${safeName},</p>
    <p style="margin:0 0 12px 0;">${MESSAGE}</p>
    <p style="margin:0;">${SUBMESSAGE}</p>
  `;

  return {
    subject: "Welcome to SentenceStep",
    html: renderEmailLayout({
      previewText: "Your first SentenceStep lesson is ready.",
      heading: `Welcome, ${safeName}`,
      bodyHtml,
      ctaLabel: "Start your first lesson",
      ctaUrl: learnUrl,
      unsubscribeUrl: settingsUrl,
    }),
    text: `Hi ${displayName ?? "there"},\n\n${MESSAGE}\n\n${SUBMESSAGE}\n\n${learnUrl}\n\nManage email preferences: ${settingsUrl}`,
  };
}
