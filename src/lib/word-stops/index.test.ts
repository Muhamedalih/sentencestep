import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ruleById } from "@/lib/daily-rule/levels";

import {
  answeredSentence,
  mapStopsByTopic,
  partBeforeStop,
  plainSentence,
  stopSentences,
  WORD_STOPS,
  wordStopAt,
} from "./index";

/** The published English topics on 2026-12-13, by map level (word_groups.level). */
const TOPICS: Record<1 | 2 | 3, string[]> = {
  1: [
    "family",
    "colors",
    "animals",
    "food",
    "house",
    "clothes",
    "body",
    "transportation",
    "everyday-actions",
    "time",
    "describing-things",
    "around-town",
  ],
  2: [
    "friendship",
    "travel",
    "health",
    "shopping",
    "weather",
    "work",
    "sports",
    "emotions",
    "communication",
    "getting-things-done",
  ],
  3: [
    "politics",
    "finance",
    "technology",
    "environment",
    "education",
    "media",
    "law",
    "science",
    "ideas-and-arguments",
    "change-and-results",
  ],
};
const LEVEL_OF_RULE = { A1: 1, "A2-B1": 2, B2: 3 } as const;
const ARABIC = /[؀-ۿ]/;

const balanced = (text: string) => {
  const stack: string[] = [];
  for (const char of text) {
    if (char === "[" || char === "{") stack.push(char);
    else if (char === "]" && stack.pop() !== "[") return false;
    else if (char === "}" && stack.pop() !== "{") return false;
  }
  return stack.length === 0;
};

describe("word stops", () => {
  it("every published topic has three stops, and nothing else has any", () => {
    const all = Object.values(TOPICS).flat();
    assert.deepEqual(Object.keys(WORD_STOPS).sort(), [...all].sort());
    for (const id of all) assert.equal(WORD_STOPS[id]!.length, 3, id);
  });

  it("each stop teaches a rule of the course at the topic's level, never the same rule twice", () => {
    const seen = new Set<string>();
    for (const [level, ids] of Object.entries(TOPICS)) {
      for (const id of ids) {
        for (const stop of WORD_STOPS[id]!) {
          const rule = ruleById(stop.ruleId);
          assert.ok(rule, `${id}: unknown rule ${stop.ruleId}`);
          assert.equal(LEVEL_OF_RULE[rule.level], Number(level), `${id}: ${stop.ruleId}`);
          assert.ok(!seen.has(stop.ruleId), `${stop.ruleId} is used twice`);
          seen.add(stop.ruleId);
        }
      }
    }
    assert.equal(seen.size, 96);
  });

  it("every sentence is well formed and every line is in its own language", () => {
    for (const [id, stops] of Object.entries(WORD_STOPS)) {
      stops.forEach((stop, index) => {
        const where = `${id} #${index + 1}`;
        for (const example of stop.examples) {
          assert.ok(balanced(example.en), `${where}: ${example.en}`);
          assert.ok(/\[/.test(example.en), `${where}: no [focus] in ${example.en}`);
          assert.ok(!example.en.includes("___"), where);
        }
        for (const question of stop.questions) {
          assert.equal(question.en.split("___").length, 2, `${where}: one blank in ${question.en}`);
          assert.ok(balanced(question.en), `${where}: ${question.en}`);
          assert.ok(!/[[\]]/.test(question.en), `${where}: a question marks only topic words`);
          assert.notEqual(question.answer, question.wrong, where);
          for (const lines of [question.say, question.why]) {
            assert.ok(lines.ar && lines.es && lines.tr, where);
            // A short pattern ("enjoy + -ing.") is the same English in every language.
            if (lines === question.why && lines.ar === lines.es && lines.es === lines.tr) continue;
            assert.ok(ARABIC.test(lines.ar), `${where}: ar`);
            assert.ok(!ARABIC.test(lines.es) && !ARABIC.test(lines.tr), `${where}: es/tr`);
          }
        }
        for (const example of stop.examples) {
          assert.ok(ARABIC.test(example.say.ar), `${where}: ar`);
          assert.ok(
            !ARABIC.test(example.say.es) && !ARABIC.test(example.say.tr),
            `${where}: es/tr`,
          );
        }
      });
    }
  });

  it("finds a stop by its number and the part it follows", () => {
    assert.equal(wordStopAt("food", 1)?.ruleId, "a1-31");
    assert.equal(wordStopAt("food", 4), undefined);
    assert.equal(wordStopAt("food", 0), undefined);
    assert.equal(wordStopAt("nope", 1), undefined);
    assert.equal(partBeforeStop(2), 4);
  });

  it("reads sentences without their marks, the answer in the blank", () => {
    assert.equal(plainSentence("My [{grandson}'s] bike."), "My grandson's bike.");
    const stop = wordStopAt("food", 3)!;
    assert.equal(answeredSentence(stop.questions[0]), "How much juice is in the bottle?");
    const sentences = stopSentences(stop);
    assert.equal(sentences.length, 5);
    assert.ok(sentences.every((one) => !/[[\]{}_]/.test(one.text)));
    assert.notEqual(sentences[0]!.voiceId, sentences[1]!.voiceId);
    assert.equal(sentences[0]!.voiceId, sentences[2]!.voiceId);
  });

  it("gives the map only rule ids and titles", () => {
    const map = mapStopsByTopic(["food", "missing"]);
    assert.deepEqual(Object.keys(map), ["food"]);
    assert.deepEqual(map.food![2], { ruleId: "a1-38", title: "how much / how many" });
  });
});
