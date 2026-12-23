import assert from "node:assert/strict";
import test from "node:test";

import { JUMP_BANK } from "./bank";
import { tileLine, tileWords } from "./questions";
import { lettersOf, typeLetter, type Typing } from "./run";

const each = (look: (stage: number, bank: (typeof JUMP_BANK)[number]) => void) =>
  JUMP_BANK.forEach((bank, at) => look(at + 1, bank));

test("every stage has questions for a jump taken again", () => {
  assert.equal(JUMP_BANK.length, 10);
  each((stage, bank) => {
    // A jump asks 3 of grammar, 3 of tiles, 2 to write and 1 to read aloud.
    assert.ok(bank.grammar.length >= 7, `grammar ${stage}`);
    assert.ok(bank.tiles.length - bank.write.length >= 2, `tiles ${stage}`);
    assert.equal(bank.write.length, 3, `write ${stage}`);
  });
});

test("grammar: one gap, two different choices, and an Arabic line and reason", () => {
  each((stage, bank) => {
    const seen = new Set<string>();
    for (const [sentence, right, wrong, ar, why] of bank.grammar) {
      assert.equal(sentence.split("___").length, 2, sentence);
      assert.notEqual(right.toLowerCase(), wrong.toLowerCase(), sentence);
      assert.match(sentence, /[.?!]$/, sentence);
      assert.match(ar, /[\u0600-\u06FF].*[.؟!]$/, sentence);
      assert.match(why, /\.$/, sentence);
      assert.ok(!seen.has(sentence), `twice in ${stage}: ${sentence}`);
      seen.add(sentence);
      // A choice that opens the sentence has its capital, both of them or neither.
      const opens = sentence.startsWith("___");
      const capital = (text: string) => /^[A-Z]/.test(text);
      if (opens) assert.ok(capital(right) && capital(wrong), sentence);
    }
  });
});

test("tiles: every accepted order is made of the tiles given, and none is listed twice", () => {
  each((stage, bank) => {
    const seen = new Set<string>();
    for (const [en, ar, extra, others = []] of bank.tiles) {
      assert.ok(!seen.has(en), `twice in ${stage}: ${en}`);
      seen.add(en);
      assert.match(ar, /[\u0600-\u06FF]/, en);
      const words = tileWords(en);
      assert.ok(words.length >= 3 && words.length <= 9, en);
      const own = words.map((word) => word.toLowerCase());
      for (const one of extra) assert.ok(!own.includes(one.toLowerCase()), `${en}: ${one}`);
      assert.equal(new Set(extra).size, 2, en);
      const orders = [tileLine(words), ...others.map((one) => tileLine(one.split(" ")))];
      assert.equal(new Set(orders).size, orders.length, en);
      for (const order of orders) {
        const left = [...own, ...extra.map((one) => one.toLowerCase())];
        for (const word of order.split(" ")) {
          const at = left.indexOf(word);
          assert.ok(at >= 0, `${en}: "${word}" of "${order}" has no tile`);
          left.splice(at, 1);
        }
      }
    }
  });
});

test("every sentence to write is one of the stage's sentences, with the same Arabic", () => {
  each((stage, bank) => {
    for (const [en, ar] of bank.write)
      assert.equal(bank.tiles.find((row) => row[0] === en)?.[1], ar, `${stage}: ${en}`);
  });
});

test("writing: every sentence is finished by typing its letters alone, on any case", () => {
  each((_stage, bank) => {
    for (const [en] of bank.write) {
      const letters = lettersOf(en);
      let now: Typing = { at: 0, wrong: 0 };
      letters.forEach((letter, at) => {
        const step = typeLetter(letters, now, at % 2 ? letter.char : letter.char.toLowerCase());
        assert.equal(step.end, at === letters.length - 1 ? "right" : null, en);
        now = step;
      });
    }
  });
});
