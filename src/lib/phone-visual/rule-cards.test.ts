import assert from "node:assert/strict";
import { test } from "node:test";

import { ladderForLevel } from "@/lib/daily-rule/levels";
import { buildLibrary } from "@/lib/daily-rule/library";
import { examplePartsOf, ruleCards, ruleHalves } from "@/lib/phone-visual/rule-cards";
import { RULE_NAMES_AR } from "@/lib/phone-visual/rule-names";

const ids = [1, 2, 3].flatMap((level) => (ladderForLevel(level) ?? []).map((rule) => rule.id));

test("every rule of the English course has one short Arabic name, and no name is left over", () => {
  assert.deepEqual(
    ids.filter((id) => !RULE_NAMES_AR[id]),
    [],
  );
  assert.deepEqual(
    Object.keys(RULE_NAMES_AR).filter((id) => !ids.includes(id)),
    [],
  );
  for (const [id, name] of Object.entries(RULE_NAMES_AR))
    assert.ok(name.length <= 32, `${id}: ${name}`);
  const names = Object.values(RULE_NAMES_AR);
  assert.equal(new Set(names).size, names.length);
});

test("an example is cut at the part the rule is about", () => {
  assert.deepEqual(examplePartsOf("She [is] at home."), [
    { text: "She ", on: false },
    { text: "is", on: true },
    { text: " at home.", on: false },
  ]);
  assert.deepEqual(examplePartsOf(""), []);
});

test("a rule of two halves is drawn as two keys", () => {
  assert.deepEqual(ruleHalves("have been + -ing"), ["have been", "-ing"]);
  assert.equal(ruleHalves("subject pronouns"), null);
  assert.equal(ruleHalves("a + b + c"), null);
});

const cardsFor = (preview: boolean) =>
  ruleCards(buildLibrary({ states: [], today: "2026-12-23", level: 1, locale: "ar", preview }), {
    locale: "ar",
    preview,
    nextHref: "/next",
  });

test("a learner opens the next rule's lesson only, and an admin every rule", () => {
  const learner = cardsFor(false).levels.flatMap((level) => level.cards);
  assert.deepEqual(
    learner.filter((card) => card.href).map((card) => card.href),
    ["/next"],
  );
  const admin = cardsFor(true).levels.flatMap((level) => level.cards);
  assert.equal(admin.length, ids.length);
  assert.ok(admin.every((card) => card.href === `/learn/rules/${card.id}`));
  assert.ok(admin.every((card) => card.name && card.example.some((part) => part.on)));
});
