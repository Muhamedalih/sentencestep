/**
 * The words of «جملة الليلة» (permission tonightSentence): one title and one body per kind, in the
 * learner's language (Arabic is فصحى). Lines of the story stay in English, as the learner hears them.
 * Pure: see pick.ts for which kind goes to whom.
 */

import type { NudgeLanguage } from "@/lib/email/nudges/copy";

export interface TonightText {
  title: string;
  body: string;
}

/** What a message can name; every field is already in the learner's language except the English lines. */
export interface TonightWords {
  seriesTitle?: string;
  /** The number of the episode the message opens. */
  episode?: number;
  /** The question that episode answers. */
  question?: string;
  /** The learner's guess, as they chose it. */
  guess?: string;
  /** A line of the episode with its answer word hidden. */
  teaser?: { before: string; after: string };
  /** A word the learner got wrong. */
  word?: string;
  /** A short English sentence. */
  sentence?: string;
}

const BLANK = "___";

function quoted(text: string): string {
  return `“${text}”`;
}

function teaserLine(teaser: { before: string; after: string }): string {
  const before = teaser.before.replace(/\s+/g, " ").trim();
  const after = teaser.after.replace(/\s+/g, " ").trim();
  const joint = /^[.,!?;:]/.test(after) ? "" : " ";
  return quoted(`${before} ${BLANK}${after ? joint + after : ""}`.trim());
}

function wordCount(sentence: string): number {
  return sentence.split(/\s+/).filter(Boolean).length;
}

export function guessText(language: NudgeLanguage, w: TonightWords): TonightText {
  const { guess = "", seriesTitle = "", episode = 0 } = w;
  switch (language) {
    case "ar":
      return {
        title: `تخمينك: «${guess}»`,
        body: `الحلقة ${episode} من «${seriesTitle}» تكشف إن كان صحيحاً.`,
      };
    case "es":
      return {
        title: `Tu suposición: «${guess}»`,
        body: `El episodio ${episode} de «${seriesTitle}» revela si acertaste.`,
      };
    case "tr":
      return {
        title: `Tahminin: “${guess}”`,
        body: `“${seriesTitle}” ${episode}. bölüm, tahminin doğru mu gösteriyor.`,
      };
    default:
      return {
        title: `Your guess: “${guess}”`,
        body: `Episode ${episode} of “${seriesTitle}” shows if you were right.`,
      };
  }
}

export function lineText(language: NudgeLanguage, w: TonightWords): TonightText {
  const { seriesTitle = "", episode = 0, question = "" } = w;
  const line = w.teaser ? teaserLine(w.teaser) : "";
  switch (language) {
    case "ar":
      return {
        title: `${seriesTitle} · الحلقة ${episode}`,
        body: `${line}\n${question} الحلقة تجيب.`,
      };
    case "es":
      return {
        title: `${seriesTitle} · Episodio ${episode}`,
        body: `${line}\n${question} El episodio responde.`,
      };
    case "tr":
      return {
        title: `${seriesTitle} · ${episode}. bölüm`,
        body: `${line}\n${question} Bölüm cevaplıyor.`,
      };
    default:
      return {
        title: `${seriesTitle} · Episode ${episode}`,
        body: `${line}\n${question} The episode answers.`,
      };
  }
}

/** The next episode is closed to a free learner: the story's question only, never a price or a plan. */
export function lockedText(language: NudgeLanguage, w: TonightWords): TonightText {
  const { seriesTitle = "", episode = 0, question = "" } = w;
  switch (language) {
    case "ar":
      return {
        title: `«${seriesTitle}» ما زالت تنتظرك`,
        body: `${question} الحلقة ${episode} تجيب.`,
      };
    case "es":
      return {
        title: `«${seriesTitle}» te espera`,
        body: `${question} El episodio ${episode} lo responde.`,
      };
    case "tr":
      return {
        title: `“${seriesTitle}” seni bekliyor`,
        body: `${question} ${episode}. bölüm cevaplıyor.`,
      };
    default:
      return {
        title: `“${seriesTitle}” is waiting`,
        body: `${question} Episode ${episode} answers it.`,
      };
  }
}

export function wordText(language: NudgeLanguage, w: TonightWords): TonightText {
  const word = w.word ?? "";
  switch (language) {
    case "ar":
      return {
        title: "كلمة من أخطائك",
        body: `${word}، هل تكتبها صحيحة الآن؟ اسمعها واكتبها، دقيقة واحدة.`,
      };
    case "es":
      return {
        title: "Una palabra que fallaste",
        body: `${word}: ¿la escribes bien ahora? Escúchala y escríbela. Un minuto.`,
      };
    case "tr":
      return {
        title: "Yanlış yazdığın bir kelime",
        body: `${word}: şimdi doğru yazabilir misin? Dinle ve yaz. Bir dakika.`,
      };
    default:
      return {
        title: "A word you missed",
        body: `${word}: can you spell it right now? Listen and type it. One minute.`,
      };
  }
}

export function shortText(language: NudgeLanguage, w: TonightWords): TonightText {
  const sentence = w.sentence ?? "";
  const count = wordCount(sentence);
  const line = quoted(sentence);
  switch (language) {
    case "ar":
      return { title: "جملة الليلة", body: `${line}\n${count} كلمات فقط. اسمعها واكتبها.` };
    case "es":
      return {
        title: "La frase de esta noche",
        body: `${line}\nSolo ${count} palabras. Escúchala y escríbela.`,
      };
    case "tr":
      return {
        title: "Bu gecenin cümlesi",
        body: `${line}\nSadece ${count} kelime. Dinle ve yaz.`,
      };
    default:
      return {
        title: "Tonight's sentence",
        body: `${line}\nJust ${count} words. Listen and type it.`,
      };
  }
}

/** After 14 days away, once: no blame, the episode or lesson where the learner stopped. */
export function backText(language: NudgeLanguage, w: TonightWords): TonightText {
  const { seriesTitle, episode } = w;
  const series = seriesTitle && episode ? { seriesTitle, episode } : null;
  switch (language) {
    case "ar":
      return {
        title: "من حيث توقفت",
        body: series
          ? `الحلقة ${series.episode} من «${series.seriesTitle}» ما زالت مفتوحة لك.`
          : "درسك التالي ما زال ينتظرك. دقائق قليلة تكفي.",
      };
    case "es":
      return {
        title: "Donde lo dejaste",
        body: series
          ? `El episodio ${series.episode} de «${series.seriesTitle}» sigue abierto para ti.`
          : "Tu próxima lección te sigue esperando. Bastan unos minutos.",
      };
    case "tr":
      return {
        title: "Kaldığın yerden",
        body: series
          ? `“${series.seriesTitle}” ${series.episode}. bölüm hâlâ seni bekliyor.`
          : "Sıradaki dersin hâlâ seni bekliyor. Birkaç dakika yeter.",
      };
    default:
      return {
        title: "Right where you left off",
        body: series
          ? `Episode ${series.episode} of “${series.seriesTitle}” is still open for you.`
          : "Your next lesson is still waiting. A few minutes is enough.",
      };
  }
}
