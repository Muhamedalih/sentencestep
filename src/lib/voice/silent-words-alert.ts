import type { AdminAlert } from "@/lib/admin/alert-admins";
import { escapeHtml, renderEmailLayout } from "@/lib/email/templates/layout";

export interface SilentWord {
  word: string;
  /** The title of its topic. */
  topic: string;
}

const ADMIN_PATH = "/admin/word-lists";

/** What the admins are told when published words have no recording. */
export function silentWordsAlert(origin: string, silent: readonly SilentWord[]): AdminAlert {
  const byTopic = new Map<string, string[]>();
  for (const { word, topic } of silent) byTopic.set(topic, [...(byTopic.get(topic) ?? []), word]);
  const title = `كلمات منشورة بلا تسجيل صوتي: ${silent.length}`;
  const note = "زر الصوت مخفي في هذه الكلمات حتى يُسجَّل صوتها.";
  const lines = [...byTopic].map(([topic, words]) => `${topic}: ${words.join(", ")}`);
  const url = `${origin}${ADMIN_PATH}`;
  return {
    email: {
      subject: title,
      html: renderEmailLayout({
        previewText: note,
        heading: title,
        bodyHtml: `<p>${note}</p>${lines
          .map((line) => `<p dir="ltr" style="text-align:left;">${escapeHtml(line)}</p>`)
          .join("")}`,
        ctaLabel: "افتح قوائم الكلمات",
        ctaUrl: url,
        footerNote: "تصلك هذه الرسالة لأنك مدير SentenceStep.",
        lang: "ar",
      }),
      text: `${title}\n\n${note}\n\n${lines.join("\n")}\n\n${url}`,
    },
    push: { title, body: note, url: ADMIN_PATH },
  };
}
