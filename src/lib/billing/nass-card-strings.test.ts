// Run with `npm run test:billing`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { SUPPORT_LOCALES } from "@/lib/i18n/locales";

import { nassCardStrings } from "./nass-card-strings";

const LANGUAGES = [...SUPPORT_LOCALES, null] as const;
const count = (text: string, slot: string) => text.split(slot).length - 1;

test("nassCardStrings: every language has its own words, with each amount in its place once", () => {
  const all = LANGUAGES.map((locale) => nassCardStrings(locale));
  assert.equal(new Set(all.map((s) => s.noteTitle)).size, LANGUAGES.length);
  for (const s of all) {
    assert.equal(count(s.noteTitle, "{dinars}"), 1, s.noteTitle);
    assert.equal(count(s.noteText, "{price}"), 1, s.noteText);
    // No other slot is left behind for the learner to read.
    const filled = [s.noteTitle.replace("{dinars}", ""), s.noteText.replace("{price}", "")];
    for (const text of [...filled, s.cardDesc, s.currencyAnswer]) assert.doesNotMatch(text, /[{}]/);
  }
});

test("nassCardStrings: the card option names a bank card and no wallet, in every language", () => {
  const all = LANGUAGES.map((locale) => nassCardStrings(locale).cardTitle);
  assert.equal(new Set(all).size, LANGUAGES.length);
  for (const title of all) assert.doesNotMatch(title, /محفظة|wallet|monedero|cüzdan/i);
});

test("nassCardStrings: the note and the answer both say the card is charged in dinars", () => {
  const dinar = { ar: "بالدينار", es: "dinares", tr: "dinar", en: "dinars" };
  for (const locale of LANGUAGES) {
    const s = nassCardStrings(locale);
    const word = dinar[locale ?? "en"];
    assert.ok(s.noteText.includes(word), s.noteText);
    assert.ok(s.currencyAnswer.includes(word), s.currencyAnswer);
  }
});
