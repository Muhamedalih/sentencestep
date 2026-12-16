/**
 * The target words of a finish page when a lesson has no word list of its own: the longest
 * different words of its sentences (common little words left out), in the order they first appear.
 */
const COMMON = new Set(
  "about after again also because been before being could does doing every from have having here into just like little many more most much never only other over really said should some still than that their them then there these they thing think this those through very want were what when where which while will with would your yours".split(
    " ",
  ),
);

export function pickTargetWords(sentences: string[], count = 4): string[] {
  const seen = new Map<string, { word: string; at: number }>();
  let at = 0;
  for (const sentence of sentences) {
    for (const raw of sentence.split(/\s+/)) {
      const word = raw.replace(/^[^\p{L}]+|[^\p{L}'’-]+$/gu, "");
      const key = word.toLowerCase();
      at++;
      if (word.length < 4 || COMMON.has(key) || seen.has(key)) continue;
      seen.set(key, { word, at });
    }
  }
  return [...seen.values()]
    .sort((a, b) => b.word.length - a.word.length || a.at - b.at)
    .slice(0, count)
    .sort((a, b) => a.at - b.at)
    .map((entry) => entry.word);
}
