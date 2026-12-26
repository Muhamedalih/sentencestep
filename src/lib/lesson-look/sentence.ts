/** How long a sentence is for the filming look, whose letters are smaller in a long one so it fits one screen. */
export function sentenceLength(text: string): "long" | "longest" | undefined {
  return text.length > 76 ? "longest" : text.length > 40 ? "long" : undefined;
}

/** The place of a question's word among the sentence's words, found as the question's own maker finds it (story-word-quiz.ts). */
export function askedWordIndex(text: string, word: string): number {
  const key = word.trim().toLowerCase();
  return text
    .trim()
    .split(/\s+/)
    .findIndex((raw) => raw.replace(/^[^\p{L}']+|[^\p{L}']+$/gu, "").toLowerCase() === key);
}
