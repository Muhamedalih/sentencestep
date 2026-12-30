import { CORE_ALL_STAGES } from "@/data/word-lists/core-next";
import { confusableWith } from "@/lib/core-1000/confusable";
import { hasManyMeanings } from "@/lib/core-1000/many-meanings";
import type { CoreStage, CoreWord, WordsRoad } from "@/lib/core-1000/model";
import { stageWords } from "@/lib/core-1000/next-meanings";
import { meaningKind, meaningsFor } from "@/lib/core-1000/placement";
import { seededShuffle } from "@/lib/word-ladder/random";

import { bankOf } from "./bank";
import { kindsOf, type JumpKind } from "./plan";
import type { JumpQuestion, JumpSize, MatchPair } from "./types";

/**
 * Makes the questions of a jump (permission wordsJumps), after
 * reports/words-jumps-mockup-2026-12-23: 15 about one stage, or 20 over the stages left before a level, five
 * and six of them written by hand (one more in place of reading aloud, when no microphone can be used). Runs on the server: the thousand sentences stay out of the browser.
 *
 * One rule over everything here: a question has one right answer and says it. So words with a second
 * everyday meaning are never asked, a meaning (or word) that could pass for the right one is never among
 * the wrong ones, and words that sound the same are never asked by ear.
 */

/** Sounds like another everyday word: never asked by ear. */
export const HOMOPHONES: ReadonlySet<string> = new Set(
  (
    "see sea buy by bye know no knew new hear here right write one won two too to for four week weak meet " +
    "meat wait weight piece peace whole hole break brake wear where hour our flower flour son sun road " +
    "rode read red eye I mail male tail tale sale sail plane plain fair fare pair pear hair hare bear bare " +
    "there their son night knight way weigh board bored course coarse cell sell sent cent scent site sight " +
    "steal steel through threw waste waist wood would blue blew great grate principal principle role roll " +
    "scene seen some sum stair stare story allowed aloud ate eight been bean be bee cheap heal heel higher " +
    "hire idle key quay made maid nose knows past passed poor pour root route sew so stake steak tea team " +
    "which witch war wore warn worn ate air heir aisle ad add affect effect accept except advice advise " +
    "ceiling sealing complement compliment desert dessert die dye due do dew fourth forth guest guessed " +
    "led lead lesson lessen missed mist patients patience presence presents prince prints rain reign ring wring rise " +
    "rice seam seem soul sole tide tied toe tow vary very waive wave weather whether " +
    // stages 11 to 30
    "alter bite bold bruise bury capital cellar cite clause collar correspondence council descent dissent " +
    "elusive fate feat flee formerly gaze guilt hall holy insight intense leak lean load mayor metal muscle " +
    "pale pause peak peel praise pride prize raw row seek seize session sue surge sweet symbol tact taut " +
    "tear wise writer"
  ).split(" "),
);

/** Their sentence needs another form of the word, or lost its marks: not asked with a gap. */
const NO_GAP: ReadonlySet<string> = new Set(["forgive", "honest"]);

/** The sentence with a gap of every core word, by id. */
const SENTENCES: ReadonlyMap<string, string> = new Map(
  CORE_ALL_STAGES.flatMap((stage) =>
    stage.parts.flatMap((part) =>
      part.words.map(([word, sentence]) => [`core-${word.toLowerCase()}`, sentence] as const),
    ),
  ),
);

/** Words of a stage a question may be about, with their Arabic. */
export function askable(stage: CoreStage): CoreWord[] {
  return stageWords(stage).filter((one) => !hasManyMeanings(one.word));
}

/** Its first letter is given, so a word of three letters or less would leave nothing to know. */
export function canGap(word: CoreWord): boolean {
  const sentence = SENTENCES.get(word.id);
  return (
    /^[a-z]{4,}$/i.test(word.word) &&
    !NO_GAP.has(word.word) &&
    sentence !== undefined &&
    sentence.split("___").length === 2 &&
    // The word must not stand elsewhere in its own sentence.
    !new RegExp(`\\b${word.word}`, "i").test(sentence)
  );
}

export const canHear = (word: CoreWord): boolean => !HOMOPHONES.has(word.word.toLowerCase());

/** Two of these could each pass for the other in one question. */
export function tooClose(a: CoreWord, b: CoreWord): boolean {
  return a.ar === b.ar || confusableWith(a).has(b.word);
}

/** Three words, the right one and two of the same kind of word from its stage. */
export function wordsFor(word: CoreWord, stage: CoreStage, seed: string): string[] {
  const pool = seededShuffle(
    // A word with a second meaning might be right for this one too.
    askable(stage).filter((other) => other.id !== word.id && !tooClose(word, other)),
    `jump:words:${seed}`,
  );
  const kind = meaningKind(word.ar);
  const same = pool.filter((other) => meaningKind(other.ar) === kind);
  const others = [...same, ...pool.filter((one) => !same.includes(one))].slice(0, 2);
  return seededShuffle([word.word, ...others.map((one) => one.word)], `jump:order:${seed}`);
}

/** The words of a sentence as its tiles: no full stop, and a capital only where one belongs. */
export function tileWords(sentence: string): string[] {
  return sentence
    .replace(/[.?!]$/, "")
    .replace(/,/g, "")
    .split(" ")
    .map((word, at) =>
      at > 0 || /^I\b/.test(word) ? word : word[0]!.toLowerCase() + word.slice(1),
    );
}

/** An order of tiles as one line, to compare. */
export const tileLine = (words: readonly string[]): string =>
  words.join(" ").replace(/,/g, "").toLowerCase();

export interface JumpRequest {
  from: number;
  to: number;
  size: JumpSize;
  /** Anything new for a new set of questions. */
  seed: string;
  /** Asked in earlier jumps: again only when nothing else is left. */
  avoid?: ReadonlySet<string>;
  /** The learner's microphone may be used. */
  speech: boolean;
}

export interface JumpSet {
  questions: JumpQuestion[];
  /** By a question's place in the list: another one, with no sound, for a learner who cannot hear it. */
  silent: Record<number, JumpQuestion>;
}

/** Which stage each question is about: spread evenly, the first stage first. */
export function stageOfQuestion(at: number, { from, to, size }: JumpRequest): number {
  return from + Math.floor((at * (to - from + 1)) / size);
}

export function makeJump(request: JumpRequest, road: WordsRoad): JumpSet {
  const { seed, avoid, size, speech } = request;
  // Within one jump nothing comes twice: neither a word nor a sentence.
  const used = new Set<string>();

  /** The next of these not used in this jump, those asked before last. */
  const next = <T extends { id: string }>(items: readonly T[], tag: string): T => {
    const mixed = seededShuffle(items, `${seed}:${tag}`);
    const left = mixed.filter((one) => !used.has(one.id));
    const one = left.find((item) => !avoid?.has(item.id)) ?? left[0] ?? mixed[0]!;
    used.add(one.id);
    return one;
  };

  const make = (kind: JumpKind, stage: number, tag: string): JumpQuestion => {
    const mix = `${seed}:${tag}`;
    const own = road.stages[stage - 1]!;
    const bank = bankOf(own);
    if (kind === "match") {
      const pairs: MatchPair[] = [];
      const taken: CoreWord[] = [];
      while (pairs.length < 4) {
        const word = next(
          askable(own).filter((one) => !taken.some((other) => tooClose(one, other))),
          `${tag}:${pairs.length}`,
        );
        taken.push(word);
        pairs.push({ id: word.id, word: word.word, ar: word.ar });
      }
      return {
        kind,
        id: pairs.map((one) => one.id).join("+"),
        stage,
        pairs,
        left: seededShuffle([0, 1, 2, 3], `${mix}:left`),
        right: seededShuffle([0, 1, 2, 3], `${mix}:right`),
      };
    }
    if (kind === "grammar") {
      const { id, row } = next(
        bank.grammar.map((one, at) => ({ id: `g${stage}-${at}`, row: one })),
        tag,
      );
      const [sentence, right, wrong, ar, why] = row;
      return {
        kind,
        id,
        stage,
        sentence,
        right,
        choices: seededShuffle([right, wrong], mix),
        ar,
        why,
      };
    }
    if (kind === "write" || kind === "tiles" || kind === "speak") {
      // A sentence has one number whatever is done with it, so it is not both built and written.
      const all = bank.tiles.map((row, at) => ({ id: `s${stage}-${at}`, row }));
      const recorded = new Set(bank.write.map(([sentence]) => sentence));
      const pool = all.filter(({ row: [sentence] }) =>
        kind === "write"
          ? recorded.has(sentence)
          : kind === "tiles"
            ? !recorded.has(sentence)
            : true,
      );
      const {
        id,
        row: [en, ar, extra, others = []],
      } = next(pool, tag);
      if (kind !== "tiles") return { kind, id, stage, en, ar };
      const words = tileWords(en);
      const orders = [tileLine(words), ...others.map((one) => tileLine(one.split(" ")))];
      let tiles = seededShuffle([...words, ...extra], mix);
      // Never laid out already in order.
      for (let turn = 1; tileLine(tiles).startsWith(orders[0]!); turn += 1)
        tiles = seededShuffle(tiles, `${mix}:${turn}`);
      return { kind, id, stage, en, ar, tiles, orders };
    }
    const words = askable(own).filter((one) =>
      kind === "gap" ? canGap(one) : kind === "listen" ? canHear(one) : true,
    );
    const word = next(words, tag);
    const base = { id: word.id, stage, word: word.word, ar: word.ar };
    if (kind === "gap") {
      const [before = "", rest = ""] = SENTENCES.get(word.id)!.split("___");
      const after = /[.?!]["”]?$/.test(before + rest) ? rest : `${rest}.`;
      const first = before.trim() === "" || /[.?!]["”]?\s*$/.test(before);
      const shown = first ? word.word[0]!.toUpperCase() + word.word.slice(1) : word.word;
      return { kind, ...base, word: shown, before, after };
    }
    if (kind === "translate")
      return { kind, ...base, right: word.word, choices: wordsFor(word, own, mix) };
    return {
      kind,
      ...base,
      right: word.ar,
      choices: meaningsFor(word, stageWords(own), mix),
    };
  };

  const questions = kindsOf(size, speech).map((kind, at) =>
    make(kind, stageOfQuestion(at, request), `${at}`),
  );
  const silent: Record<number, JumpQuestion> = {};
  questions.forEach((one, at) => {
    if (one.kind === "listen") silent[at] = make("meaning", one.stage, `${at}:silent`);
    if (one.kind === "write") silent[at] = make("gap", one.stage, `${at}:silent`);
  });
  return { questions, silent };
}
