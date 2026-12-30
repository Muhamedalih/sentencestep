import type { CoreSet, CoreWord, WordsRoad } from "@/lib/core-1000/model";
import { seededShuffle } from "@/lib/word-ladder/random";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import { firstStep } from "@/lib/words-final/ask";
import { KEPT_DAYS } from "@/lib/words-final/memory";
import { easyEnds, EXAM_WORDS, STOP_WORDS, type OldWord } from "@/lib/words-final/pick";
import type { RoadCheck } from "@/lib/words-final/places";

/**
 * A stop or an exam an admin has not reached, opened to be tried (permission wordsFinal): the words a learner
 * who stands there would be asked, as if they had learned them a few days ago. Nothing of it is kept.
 */

/** Of a stop's words, those from the lessons before its own part. */
const FROM_BEFORE = 3;

/** `count` words of these lessons, a word of each in turn, so that none is left out. */
function spread(sets: readonly CoreSet[], count: number, seed: string): CoreWord[] {
  const mixed = sets.map((set) => seededShuffle(set.words, `${seed}:${set.stage}-${set.index}`));
  const rounds = Array.from({ length: Math.max(0, ...mixed.map((set) => set.length)) }, (_, at) =>
    seededShuffle(
      mixed.flatMap((set) => set[at] ?? []),
      `${seed}:${at}`,
    ),
  );
  return rounds.flat().slice(0, count);
}

export function trialWords(
  road: WordsRoad,
  check: RoadCheck,
  todayISO: string,
  seed: string,
): OldWord[] {
  const stage = road.stages[check.stage - 1]!;
  const setsOf = (from: number, to: number) =>
    stage.parts.filter((part) => part.n >= from && part.n <= to).flatMap((part) => part.sets);
  let words: CoreWord[];
  if (check.kind === "exam") words = spread(setsOf(1, stage.parts.length), EXAM_WORDS, seed);
  else {
    const before = [
      ...(road.stages[check.stage - 2]?.parts.at(-1)?.sets ?? []),
      ...setsOf(1, check.part - 1),
    ];
    const old = spread(before, FROM_BEFORE, seed);
    words = [...old, ...spread(setsOf(check.part, check.part), STOP_WORDS - old.length, seed)];
  }
  const on = addDaysISO(todayISO, -KEPT_DAYS);
  return easyEnds(
    words.map((core): OldWord => {
      const word = core.word.toLowerCase();
      return {
        word,
        groupId: core.groupId,
        // The longer the word, the less sure: the easy ones stand first and last, as in a real stop.
        chance: 1 / (1 + word.length),
        due: true,
        forgotten: false,
        kept: false,
        step: firstStep(word),
        age: KEPT_DAYS,
        firstOn: on,
        lastOn: on,
        road: { core, stage: core.stage, part: core.part, place: road.words.indexOf(core) + 1 },
      };
    }),
  );
}
