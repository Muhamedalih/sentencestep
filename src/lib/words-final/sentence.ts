import { STOP_SENTENCES } from "@/data/word-lists/stop-sentences";
import { CORE_WORDS } from "@/lib/core-1000/model";
import { homeOf } from "@/lib/core-1000/road-order";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { OldWord } from "@/lib/words-final/pick";
import type { RoadCheck } from "@/lib/words-final/places";
import type { SentencePiece, StopSentence } from "@/lib/words-final/types";

/** The sentence a review stop ends with (permission wordsFinal): data/word-lists/stop-sentences.ts. Pure. */

const PLACE = new Map(CORE_WORDS.map((word) => [word.word.toLowerCase(), word]));
const COLUMN: Record<SupportLocale, 1 | 2 | 3> = { ar: 1, es: 2, tr: 3 };
const LESSONS_IN_PART = 5;
/** Fewer of the learner's own words than this, and it is not a sentence of theirs. */
const LEAST_OWN = 2;

/** A sentence cut at its marks; `base` is the word as the road teaches it. */
export function markedPieces(text: string): { text: string; base?: string }[] {
  return text.split(/(\*[^*]+\*)/).flatMap((piece) => {
    if (!piece) return [];
    if (!piece.startsWith("*")) return [{ text: piece }];
    const [shown, base] = piece.slice(1, -1).split("|");
    return [{ text: shown!, base: (base ?? shown!).toLowerCase() }];
  });
}

const WORD = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su;
const piece = (text: string): SentencePiece => {
  const [, before = "", word = "", after = ""] = WORD.exec(text) ?? [];
  return { text: word, before, after };
};

/** Marks that touch a word belong to it, so a line is never broken between them. */
function wordByWord(parts: readonly { text: string; lesson?: SentencePiece["lesson"] }[]) {
  const words: SentencePiece[] = [];
  let open = false; // The last word goes on: no space has come after it.
  for (const { text, lesson } of parts) {
    if (lesson) {
      const last = words.at(-1);
      const glued = open && last && !last.text ? words.pop()! : null;
      words.push({ text, before: glued ? glued.before + glued.after : "", after: "", lesson });
      open = true;
      continue;
    }
    text.split(/(\s+)/).forEach((bit) => {
      if (!bit) return;
      if (/^\s+$/.test(bit)) {
        open = false;
        return;
      }
      const last = words.at(-1);
      if (open && last) last.after += bit;
      else words.push(piece(bit));
      open = true;
    });
  }
  return words;
}

/** The stop's sentence, with the words this learner learned on the road marked by their lessons. */
export function stopSentence(
  check: RoadCheck,
  words: readonly OldWord[],
  locale: SupportLocale | null,
): StopSentence | null {
  if (check.kind !== "stop") return null;
  const home = homeOf(check);
  const row = STOP_SENTENCES[`${home.stage}-${home.part}`];
  if (!row || !locale) return null;
  const learned = new Set(words.flatMap((one) => (one.road ? [one.word] : [])));
  const marked = markedPieces(row[0]).map(({ text, base }) => {
    const word = base !== undefined && learned.has(base) ? PLACE.get(base) : undefined;
    if (!word) return { text };
    const n = (word.part - 1) * LESSONS_IN_PART + word.set;
    return { text, lesson: { word: word.word, stage: word.stage, n } };
  });
  if (marked.filter((one) => one.lesson).length < LEAST_OWN) return null;
  return { pieces: wordByWord(marked), meaning: row[COLUMN[locale]] };
}
