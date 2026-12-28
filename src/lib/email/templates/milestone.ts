import { escapeHtml, renderEmailLayout, SPANISH_PREFERENCES } from "@/lib/email/templates/layout";
import type { EmailContent } from "@/lib/email/templates/layout";
import { modeMeta } from "@/lib/learning-modes";
import type { NotificationEvent } from "@/lib/email/events";
import type { LearningMode } from "@/types/content";

/** Inactivity reminders (either channel) use learningReminderEmail/the push cron, and a Premium-ending notice uses premiumExpiryEmail, the two nudges use src/lib/email/nudges/copy.ts — this template only covers genuine achievements. */
export type MilestoneEvent = Exclude<
  NotificationEvent,
  {
    type:
      | "INACTIVE_LEARNER"
      | "INACTIVE_LEARNER_PUSH"
      | "PREMIUM_EXPIRY_REMINDER"
      | "DAY_ONE_NUDGE"
      | "CHECKOUT_ABANDONED"
      | "CHECKOUT_GIFT"
      | "PAYMENT_NOT_RECEIVED"
      | "PREMIUM_RECEIPT"
      | "SESSION_REMINDER"
      | "SESSION_REMINDER_PUSH"
      | "ANNOUNCEMENT_PUSH"
      | "TONIGHT_PUSH";
  }
>;

export interface MilestoneEmailInput {
  origin: string;
  displayName: string | null;
  event: MilestoneEvent;
  /** Spanish has its own text; every other language reads the English. */
  language?: string | null;
}

interface MilestoneCopy {
  heading: string;
  message: string;
  preview: string;
  /** Adds a quiet "see what Premium includes" link under the message. Only the level email for a free learner whose next level is Premium sets it. */
  premiumLink?: boolean;
}

/**
 * What to say for each achievement, given only real data already on the
 * event (never invented statistics). CTA always points at the general
 * library (/learn), never a specific lesson — so a free learner is never
 * pointed at a premium lesson as if it were already unlocked.
 */
function milestoneCopy(event: MilestoneEvent): MilestoneCopy {
  switch (event.type) {
    case "LESSON_COMPLETED":
      return {
        heading: `${event.totalCompleted} lessons completed`,
        message: `You've completed ${event.totalCompleted} lessons on SentenceStep. Steady practice is exactly how this works.`,
        preview: `${event.totalCompleted} lessons down.`,
      };
    case "STORY_COMPLETED":
      return {
        heading: "Story completed",
        message:
          "You finished a full story, start to finish. That's real reading and typing practice.",
        preview: "You finished a story.",
      };
    case "CONVERSATION_COMPLETED":
      return {
        heading: "Conversation completed",
        message: "You worked through a full conversation. That's the kind of practice that sticks.",
        preview: "You finished a conversation.",
      };
    case "LEVEL_COMPLETED": {
      const modeName = modeMeta[event.mode].title;
      // A free learner who just finished the last level they can open must not
      // be told the next one is "ready": it is Premium. Say so plainly and
      // kindly, promise nothing is lost, and keep the button on learning.
      if (event.nextLevelLocked) {
        return {
          heading: `Level ${event.level} completed`,
          message: `You've completed Level ${event.level} in ${modeName} — nice work. Your progress and streak stay saved. The next levels are part of Premium (a one-time payment, no auto-renewal) whenever you'd like to keep going.`,
          preview: `Level ${event.level} complete.`,
          premiumLink: true,
        };
      }
      return {
        heading: `Level ${event.level} completed`,
        message: `You've completed Level ${event.level} in ${modeName}. The next level is ready when you are.`,
        preview: `Level ${event.level} complete.`,
      };
    }
    case "STREAK_MILESTONE":
      return {
        heading: `${event.streak}-day streak`,
        message: `You've practiced ${event.streak} days in a row. That consistency is what builds real fluency.`,
        preview: `${event.streak} days in a row.`,
      };
  }
}

const SPANISH_MODE: Record<LearningMode, string> = {
  normal: "Lecciones normales",
  stories: "Historias",
  conversation: "Conversación",
};

/** The Spanish of milestoneCopy, under the same rules (real data only, never call a Premium level "ready"). */
function spanishMilestoneCopy(event: MilestoneEvent): MilestoneCopy {
  switch (event.type) {
    case "LESSON_COMPLETED": {
      const lessons =
        event.totalCompleted === 1 ? "1 lección" : `${event.totalCompleted} lecciones`;
      return {
        heading: `Has completado ${lessons}`,
        message: `Has completado ${lessons} en SentenceStep. La práctica constante es justo lo que funciona.`,
        preview: `Ya llevas ${lessons}.`,
      };
    }
    case "STORY_COMPLETED":
      return {
        heading: "Historia completada",
        message:
          "Has terminado una historia entera, de principio a fin. Eso es práctica real de lectura y escritura.",
        preview: "Has terminado una historia.",
      };
    case "CONVERSATION_COMPLETED":
      return {
        heading: "Conversación completada",
        message: "Has completado una conversación entera. Esa es la práctica que se queda contigo.",
        preview: "Has terminado una conversación.",
      };
    case "LEVEL_COMPLETED": {
      const done = `Has completado el nivel ${event.level} de ${SPANISH_MODE[event.mode]}`;
      const heading = `Nivel ${event.level} completado`;
      if (event.nextLevelLocked) {
        return {
          heading,
          message: `${done}. ¡Buen trabajo! Tu progreso y tu racha quedan guardados. Los siguientes niveles forman parte de Premium (un pago único, sin renovación automática) para cuando quieras seguir.`,
          preview: `${heading}.`,
          premiumLink: true,
        };
      }
      return {
        heading,
        message: `${done}. El siguiente nivel te espera cuando quieras.`,
        preview: `${heading}.`,
      };
    }
    case "STREAK_MILESTONE": {
      const days = event.streak === 1 ? "1 día" : `${event.streak} días`;
      return {
        heading: `Racha de ${days}`,
        message: `Has practicado ${days} ${event.streak === 1 ? "seguido" : "seguidos"}. Esa constancia es la que construye una fluidez real.`,
        preview: `Racha de ${days}.`,
      };
    }
  }
}

export function milestoneEmail({
  origin,
  displayName,
  event,
  language,
}: MilestoneEmailInput): EmailContent {
  const spanish = language === "es";
  const greeting = spanish
    ? displayName
      ? `Hola, ${displayName}:`
      : "Hola:"
    : `Hi ${displayName ?? "there"},`;
  const premiumLinkLabel = spanish ? "Ver qué incluye Premium" : "See what Premium includes";
  const preferencesLabel = spanish ? SPANISH_PREFERENCES.linkLabel : "Manage email preferences";
  const learnUrl = `${origin}/learn`;
  const settingsUrl = `${origin}/learn/settings`;
  const upgradeUrl = `${origin}/upgrade`;
  const copy = spanish ? spanishMilestoneCopy(event) : milestoneCopy(event);
  const safeMessage = escapeHtml(copy.message);

  const premiumLinkHtml = copy.premiumLink
    ? `<p style="margin:12px 0 0 0;"><a href="${escapeHtml(upgradeUrl)}" style="color:#5b45e0;">${premiumLinkLabel}</a></p>`
    : "";
  const bodyHtml = `
    <p style="margin:0 0 12px 0;">${escapeHtml(greeting)}</p>
    <p style="margin:0;">${safeMessage}</p>${premiumLinkHtml}
  `;

  return {
    subject: copy.heading,
    html: renderEmailLayout({
      ...(spanish ? { lang: "es" as const, preferences: SPANISH_PREFERENCES } : {}),
      previewText: copy.preview,
      heading: copy.heading,
      bodyHtml,
      ctaLabel: spanish ? "Seguir aprendiendo" : "Keep learning",
      ctaUrl: learnUrl,
      unsubscribeUrl: settingsUrl,
    }),
    text: `${greeting}\n\n${copy.message}\n\n${learnUrl}${copy.premiumLink ? `\n\n${premiumLinkLabel}: ${upgradeUrl}` : ""}\n\n${preferencesLabel}: ${settingsUrl}`,
  };
}
