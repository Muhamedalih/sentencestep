import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE_MAP } from "@/data/word-lists/core-1000-map";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import { STAGE_PART_DRAWINGS } from "@/components/words/word-cover-scenes-stages";
import { JUMP_BANK, bankAt } from "@/lib/road-jump/bank";
import {
  CORE,
  CORE_WORDS,
  LONG_ROAD,
  SHORT_ROAD,
  coreGroupId,
  currentStage,
  knownCoreWords,
  parseCoreGroupId,
} from "./model";
import { homeOf, homeStage, placeOfHome, placeOfStage } from "./road-order";

const SPOTS = CORE.flatMap((stage) => stage.parts.map(({ n }) => ({ stage: stage.n, part: n })));
const levelOf = (stage: number) =>
  stage <= 4 ? "A" : stage <= 16 ? "B1" : stage <= 24 ? "B2" : "C1";

test("every stage and part has one place and one home, and no stage leaves its level", () => {
  const homes = SPOTS.map((spot) => homeOf(spot));
  assert.equal(new Set(homes.map(({ stage, part }) => `${stage}-${part}`)).size, 120);
  assert.equal(STAGE_PART_DRAWINGS, 120);
  SPOTS.forEach((spot, at) => {
    const home = homes[at]!;
    assert.deepEqual(placeOfHome(home), spot);
    assert.equal(placeOfStage(home.stage), spot.stage);
    assert.equal(levelOf(home.stage), levelOf(spot.stage));
    assert.deepEqual(parseCoreGroupId(coreGroupId(spot.stage, spot.part)), spot);
  });
});

test("the first eight stages, the tenth and the rest of B1 stand where they were written", () => {
  for (let n = 1; n <= 16; n += 1) {
    assert.equal(homeStage(n), n);
    for (let part = 1; part <= 4; part += 1)
      if (n !== 9) assert.deepEqual(homeOf({ stage: n, part }), { stage: n, part });
  }
});

test("the words of a part are those written under its home, whatever its place", () => {
  const written = [...CORE_MAP, ...CORE_NEXT_MAP];
  for (const spot of SPOTS) {
    const home = homeOf(spot);
    assert.deepEqual(
      CORE[spot.stage - 1]!.parts[spot.part - 1]!.sets.flatMap((set) =>
        set.words.map((w) => w.word),
      ),
      written[home.stage - 1]!.parts[home.part - 1]!.words.map(([word]) => word),
    );
  }
  assert.equal(new Set(CORE_WORDS.map((word) => word.id)).size, 3000);
});

test("the jump questions follow their stage", () => {
  CORE.forEach((stage) => assert.equal(bankAt(stage.n), JUMP_BANK[homeStage(stage.n) - 1]));
});

/** The state people were in on the day the order changed (2026-12-30), and where they stand after it. */
test("nobody moves to another stage, and what was learned stays learned", () => {
  const five = (home: { stage: number; part: number }) => {
    const { stage, part } = placeOfHome(home);
    return CORE[stage - 1]!.parts[part - 1]!.sets[0]!.words.map((word) => word.id);
  };
  // Counted up to the start of a level: they stand at its first stage, as before.
  for (const [passed, stands] of [
    [4, 5],
    [8, 9],
    [16, 17],
    [24, 25],
  ] as const)
    assert.equal(currentStage(knownCoreWords(new Set(), passed, LONG_ROAD), LONG_ROAD)!.n, stands);
  // The first five words of what stood first (assess, evaluate …) are still known, now in stage 24.
  const done = new Set(five({ stage: 17, part: 1 }));
  const known = knownCoreWords(done, 16, LONG_ROAD);
  assert.equal(known.size, 1605);
  assert.equal(currentStage(known, LONG_ROAD)!.n, 17);
  // The same in stage 9, on the short road too.
  const nine = knownCoreWords(new Set(five({ stage: 9, part: 1 })), 8, SHORT_ROAD);
  assert.equal(nine.size, 805);
  assert.equal(currentStage(nine, SHORT_ROAD)!.n, 9);
});
