import assert from "node:assert/strict";
import test from "node:test";

import { deskPlan, setsLearnedToday, type DeskDay } from "./desk-day";
import {
  DESK_BAR,
  DESK_WIDTH,
  deskBend,
  deskLanding,
  deskRoad,
  layoutDeskStage,
  type DeskPartShape,
} from "./desk-layout";
import { LONG_ROAD, SHORT_ROAD, type CoreSet } from "./model";

const setsOf = (road: typeof SHORT_ROAD): CoreSet[] =>
  road.stages.flatMap((stage) => stage.parts.flatMap((part) => part.sets));
const SETS = setsOf(SHORT_ROAD);
const shape = (items: number, now: number | null = null, topicLast = false): DeskPartShape => ({
  items,
  now,
  topicLast,
});
const day = (over: Partial<DeskDay> = {}): DeskDay => ({
  todayISO: "2026-12-23",
  review: null,
  metToday: [],
  ...over,
});
const ids = (...sets: CoreSet[]) => new Set(sets.flatMap((set) => set.words.map((w) => w.id)));
const met = (...sets: CoreSet[]) =>
  sets.flatMap((set) => set.words.map((w) => w.word.toLowerCase()));
const card = { id: "x" } as unknown as NonNullable<DeskDay["review"]>["words"][number];

function plan(over: {
  day?: DeskDay | null;
  mine?: CoreSet | null;
  studied?: ReadonlySet<string>;
  stops?: Map<CoreSet, string>;
  locked?: (set: CoreSet) => boolean;
  road?: typeof SHORT_ROAD;
}) {
  return deskPlan<{ state: string }>({
    day: over.day === undefined ? day() : over.day,
    mine: over.mine === undefined ? SETS[0]! : over.mine,
    studied: over.studied ?? new Set(),
    stopAfter: (set) => {
      const state = over.stops?.get(set);
      return state ? { state } : null;
    },
    locked: over.locked ?? (() => false),
    road: over.road ?? SHORT_ROAD,
  });
}
const kinds = (p: ReturnType<typeof plan>) => p.steps.map((s) => s.kind + (s.done ? "+" : ""));

test("every place stands inside the drawing, in its own part, and none on another", () => {
  for (let stage = 1; stage <= 10; stage += 1)
    for (let items = 5; items <= 9; items += 1)
      for (const now of [null, 0, 3, items - 1]) {
        const shapes = [shape(items, now, true), shape(items), shape(5), shape(items, null, true)];
        const box = layoutDeskStage(stage, shapes);
        let y = DESK_BAR;
        const all = box.parts.flatMap((part, i) => {
          assert.equal(part.y, y);
          y += part.height;
          assert.equal(part.spots.length, shapes[i]!.items);
          for (const spot of part.spots) {
            assert.ok(spot.x >= 60 && spot.x <= DESK_WIDTH - 60);
            assert.ok(spot.y - 46 >= part.y && spot.y + 70 <= part.y + part.height);
          }
          return part.spots;
        });
        assert.equal(box.height, y);
        for (let a = 0; a < all.length; a += 1)
          for (let b = a + 1; b < all.length; b += 1)
            assert.ok(Math.hypot(all[a]!.x - all[b]!.x, all[a]!.y - all[b]!.y) > 100);
      }
});

test("parts take turns from side to side, across stages too", () => {
  const flips = [1, 2, 3].flatMap((stage) =>
    layoutDeskStage(stage, [shape(5), shape(5), shape(5), shape(5)]).parts.map((p) => p.flip),
  );
  flips.forEach((flip, i) => assert.equal(flip, i % 2 === 1));
});

test("the road bends out where a row ends, and only there", () => {
  const [plain, mirror] = layoutDeskStage(1, [shape(7), shape(7)]).parts;
  assert.deepEqual(plain!.spots.map(deskBend), [0, 0, -1, 0, 0, 1, 0]);
  assert.deepEqual(mirror!.spots.map(deskBend), [0, 0, 1, 0, 0, -1, 0]);
});

test("the road joins one place to the next, and the stage before to the one after", () => {
  const [part] = layoutDeskStage(1, [shape(4)]).parts;
  const [a, b] = part!.spots;
  assert.ok(deskRoad(a!, b!).startsWith(`M${a!.x} ${a!.y}C`));
  assert.ok(deskRoad(a!, b!).endsWith(`${b!.x} ${b!.y}`));
  assert.ok(deskRoad(null, a!).startsWith("M410 0C"));
  assert.ok(deskRoad(b!, null).includes(" 410 "));
  assert.equal(deskRoad(null, null), "");
});

test("the window opens on the learner's place, never above the top", () => {
  assert.equal(deskLanding(150, DESK_BAR, true), 0);
  for (const place of [700, 1200, 5000]) {
    const top = deskLanding(place, place - 300, false);
    assert.ok(place - top >= 210 && place - top <= 380);
  }
});

test("a set counts as learned today only when all of it is learned and it was met today", () => {
  const [one, two] = SETS as [CoreSet, CoreSet];
  assert.deepEqual(setsLearnedToday(met(one), ids(one), SHORT_ROAD), [one]);
  assert.deepEqual(setsLearnedToday(met(one), new Set([one.words[0]!.id]), SHORT_ROAD), []);
  assert.deepEqual(setsLearnedToday(met(one).slice(0, 1), ids(one), SHORT_ROAD), []);
  assert.deepEqual(setsLearnedToday(met(two), ids(one, two), SHORT_ROAD), [two]);
});

test("a new learner starts with words, not with a review", () => {
  const p = plan({});
  assert.deepEqual(kinds(p), ["words", "more"]);
  assert.equal(p.at, 0);
  assert.equal(p.steps[0]!.set, SETS[0]);
  assert.equal(p.steps[1]!.set, SETS[1]);
});

test("the review comes first and is done after five words, or when none is left", () => {
  const review = (reviewed: number, left: number) =>
    plan({ day: day({ review: { reviewed, words: Array.from({ length: left }, () => card) } }) });
  assert.deepEqual(kinds(review(0, 5)), ["review", "words", "more"]);
  assert.equal(review(0, 5).at, 0);
  assert.equal(review(5, 3).at, 1);
  assert.equal(review(2, 0).at, 1);
  assert.deepEqual(kinds(review(0, 0)), ["words", "more"]);
});

test("the grammar stop follows the words; a skipped one is not asked for again", () => {
  const [one, two] = SETS as [CoreSet, CoreSet];
  const after = (state: string) =>
    plan({
      day: day({ metToday: met(one) }),
      mine: two,
      studied: ids(one),
      stops: new Map([[one, state]]),
    });
  assert.deepEqual(kinds(after("open")), ["words+", "rule"]);
  assert.equal(after("open").at, 1);
  assert.deepEqual(kinds(after("done")), ["words+", "rule+", "more"]);
  assert.equal(after("done").at, 2);
  assert.equal(after("done").steps[2]!.set, two);
  assert.deepEqual(kinds(after("skipped")), ["words+", "more"]);
  assert.equal(after("skipped").steps[1]!.set, two);
});

test("a day has no limit: after any number of sets the next one is the learner's turn", () => {
  for (const count of [1, 2, 3, 7, 20]) {
    const learned = SETS.slice(0, count);
    for (const state of [null, "done", "skipped"]) {
      const p = plan({
        day: day({ metToday: met(...learned) }),
        mine: SETS[count]!,
        studied: ids(...learned),
        stops: new Map(state ? [[learned.at(-1)!, state]] : []),
      });
      assert.deepEqual(
        kinds(p),
        state === "done" ? ["words+", "rule+", "more"] : ["words+", "more"],
      );
      assert.equal(p.steps[p.at]!.set, SETS[count]);
    }
  }
});

test("the plan is over only when no word of the road is left", () => {
  const last = SETS[199]!;
  const p = plan({ day: day({ metToday: met(last) }), mine: null, studied: ids(last) });
  assert.deepEqual(kinds(p), ["words+"]);
  assert.equal(p.at, p.steps.length);
});

test("locked words are never offered as a step to do", () => {
  const [one, two] = SETS as [CoreSet, CoreSet];
  assert.deepEqual(kinds(plan({ locked: () => true })), ["rest"]);
  assert.deepEqual(kinds(plan({ locked: (set) => set !== one })), ["words", "rest"]);
  assert.deepEqual(
    kinds(
      plan({
        day: day({ metToday: met(one) }),
        mine: two,
        studied: ids(one),
        locked: (set) => set !== one,
      }),
    ),
    ["words+", "rest"],
  );
  assert.deepEqual(
    kinds(
      plan({
        day: day({ metToday: met(one) }),
        mine: two,
        studied: ids(one),
        stops: new Map([[one, "done"]]),
        locked: (set) => set !== one,
      }),
    ),
    ["words+", "rule+", "rest"],
  );
});

test("the end of the road leaves nothing to learn", () => {
  assert.deepEqual(kinds(plan({ mine: null })), []);
  assert.deepEqual(kinds(plan({ mine: SETS.at(-1)! })), ["words"]);
  assert.deepEqual(kinds(plan({ day: null })), ["words", "more"]);
});

test("the day never plans past the end of the learner's road", () => {
  const last = SETS[199]!;
  assert.deepEqual([last.stage, SETS.length], [10, 200]);
  assert.deepEqual(kinds(plan({ mine: last })), ["words"]);
  const long = setsOf(LONG_ROAD);
  const on = plan({ mine: long[199]!, road: LONG_ROAD });
  assert.equal(on.steps[1]!.set, long[200]);
  // Stage 12 holds words the ten stages do not have.
  const learned = long[220]!;
  assert.equal(learned.stage, 12);
  assert.deepEqual(setsLearnedToday(met(learned), ids(learned), SHORT_ROAD), []);
  assert.deepEqual(setsLearnedToday(met(learned), ids(learned), LONG_ROAD), [learned]);
});
