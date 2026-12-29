import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { CORE_WORDS, parseCoreGroupId } from "@/lib/core-1000/model";
import { pictureChoices, saysItself } from "@/lib/word-acts/picture-choices";
import type { LadderWord } from "@/lib/word-ladder/types";

import { PICTURE_PARTS } from "./index";
import { draw } from "./kit";

const HERE = dirname(fileURLToPath(import.meta.url));

test("every file of pictures is on the list, and every part on the list has its file", () => {
  const files = readdirSync(join(HERE, "parts")).map((name) => name.replace(/\.ts$/, ""));
  const listed = Object.keys(PICTURE_PARTS).map((id) => id.replace(/^core-(\d+)-(\d)$/, "s$1p$2"));
  assert.deepEqual([...listed].sort(), [...files].sort());
});

for (const [topic, load] of Object.entries(PICTURE_PARTS)) {
  test(`${topic}: one whole picture for each of its words`, async () => {
    const place = parseCoreGroupId(topic)!;
    const words = CORE_WORDS.filter(
      (one) => one.stage === place.stage && one.part === place.part,
    ).map((one) => one.word);
    const { PICS } = await load();
    assert.deepEqual(Object.keys(PICS).sort(), [...words].sort());
    const clash: string[] = [];
    for (const [word, pic] of Object.entries(PICS)) {
      const svg = draw(pic);
      assert.ok(svg.length > 200, `${word} is empty`);
      assert.ok(!/undefined|NaN|\[object/.test(svg), `${word} has a broken value`);
      const opened = svg.match(/<g[ >]/g)?.length ?? 0;
      const closed = svg.match(/<\/g>/g)?.length ?? 0;
      assert.equal(opened, closed, `${word} leaves a group open`);
      // A movement of "the ball" must not also move somebody's leg that happens to have the same name.
      const limbs = new Set(
        [
          ...svg.matchAll(
            /<g class="_(\w+)" style="transform-box:view-box;transform-origin:0 0;transform:rotate/g,
          ),
        ].map((m) => m[1]),
      );
      const others = [
        ...svg.matchAll(
          /<g class="([\w ]+)"(?! style="transform-box:view-box;transform-origin:0 0;transform:rotate)/g,
        ),
      ].flatMap((m) => m[1]!.split(" ").map((x) => x.slice(1)));
      const both = others.filter((x) => limbs.has(x));
      if (both.length) clash.push(`${word}: ${both.join(" ")}`);
    }
    assert.deepEqual(clash, [], "a thing has the name of an arm or a leg");
  });
}

test("a question of pictures: four different ones, the answer among them, the same each time", async () => {
  const words = CORE_WORDS.filter((one) => one.stage === 1 && one.part === 2 && one.set === 3).map(
    (one) => ({ id: one.id, word: one.word, term: one.ar }) as LadderWord,
  );
  const { PICS } = await PICTURE_PARTS["core-01-2"]!();
  const picOf = (id: string) => PICS[id.replace("core-", "")] ?? null;
  const [first] = words;
  const choices = pictureChoices(first!, words, picOf, "seed");
  assert.equal(choices?.length, 4);
  assert.equal(new Set(choices.map((one) => one.word.id)).size, 4);
  assert.ok(choices.some((one) => one.word.id === first!.id));
  assert.deepEqual(choices, pictureChoices(first!, words, picOf, "seed"));
  // Nothing is asked with pictures when the word, or enough of the others, has none.
  assert.equal(
    pictureChoices(first!, words, () => null, "seed"),
    null,
  );
  assert.equal(pictureChoices(first!, words.slice(0, 3), picOf, "seed"), null);
  // A word with the same meaning is never one of the choices.
  const twin = words.map((one, i) => (i === 1 ? { ...one, term: first!.term } : one));
  assert.equal(
    pictureChoices(first!, twin, picOf, "seed")?.some((one) => one.word.id === twin[1]!.id),
    false,
  );
});

test("a picture that has its own word written in it does not ask for that word", () => {
  const sign = (text: string) => ({
    svg: () => `<g><text x="1">${text}</text></g>`,
    play: () => 0,
  });
  assert.ok(saysItself(sign("STOP"), "stop"));
  assert.ok(saysItself(sign("unit <tspan>3</tspan>"), "unit"));
  assert.equal(saysItself(sign("reporter"), "report"), false);
  assert.equal(saysItself(sign("STOP"), "go"), false);
});
