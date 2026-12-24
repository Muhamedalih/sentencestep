// Run with `npm run test:admin`.

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  parseRatingsFilter,
  ratingLanguage,
  ratingsFilterParams,
  summarizeDistribution,
} from "./ratings-domain";

test("no query string means the default view: every source, with a comment, active, every star, everyone, page 1", () => {
  assert.deepEqual(parseRatingsFilter({}), {
    source: "all",
    section: "all",
    view: "active",
    stars: null,
    userType: null,
    language: null,
    commentOnly: true,
    page: 1,
  });
});

test("each filter is read from its query parameter", () => {
  assert.deepEqual(
    parseRatingsFilter({ view: "public", stars: "4", type: "guest", comments: "all", page: "3" }),
    {
      source: "all",
      section: "all",
      view: "public",
      stars: 4,
      userType: "guest",
      language: null,
      commentOnly: false,
      page: 3,
    },
  );
  assert.equal(parseRatingsFilter({ view: "archived" }).view, "archived");
  assert.equal(parseRatingsFilter({ type: "member" }).userType, "member");
  assert.equal(parseRatingsFilter({ source: "passages" }).source, "passages");
});

test("nonsense in the query string falls back to the default instead of failing", () => {
  const filter = parseRatingsFilter({
    source: "mars",
    view: "everything",
    stars: "9",
    type: "robot",
    comments: "maybe",
    page: "-2",
  });
  assert.deepEqual(filter, {
    source: "all",
    section: "all",
    view: "active",
    stars: null,
    userType: null,
    language: null,
    commentOnly: true,
    page: 1,
  });
  assert.equal(parseRatingsFilter({ stars: "2.5" }).stars, null);
  assert.equal(parseRatingsFilter({ page: "abc" }).page, 1);
});

test("a repeated parameter uses its first value", () => {
  assert.equal(parseRatingsFilter({ stars: ["5", "1"] }).stars, 5);
});

test("the filter round-trips through its query-string form, leaving defaults out", () => {
  assert.deepEqual(ratingsFilterParams(parseRatingsFilter({})), {
    source: undefined,
    section: undefined,
    view: undefined,
    stars: undefined,
    type: undefined,
    lang: undefined,
    comments: undefined,
  });
  const filter = parseRatingsFilter({
    source: "passages",
    view: "archived",
    stars: "1",
    type: "member",
    comments: "all",
  });
  assert.deepEqual(ratingsFilterParams(filter), {
    source: "passages",
    section: undefined,
    view: "archived",
    stars: "1",
    type: "member",
    lang: undefined,
    comments: "all",
  });
});

test("the summary counts every star and averages to one decimal", () => {
  const summary = summarizeDistribution([
    { rating: 5, rating_count: 3 },
    { rating: 4, rating_count: 1 },
    { rating: 1, rating_count: 1 },
  ]);
  assert.deepEqual(summary.perStar, [1, 0, 0, 1, 3]);
  assert.equal(summary.count, 5);
  assert.equal(summary.average, 4); // (5*3 + 4 + 1) / 5
  assert.equal(
    summarizeDistribution([
      { rating: 5, rating_count: 2 },
      { rating: 4, rating_count: 1 },
    ]).average,
    4.7,
  );
});

test("no ratings means no average, not zero or NaN", () => {
  const summary = summarizeDistribution([]);
  assert.equal(summary.count, 0);
  assert.equal(summary.average, null);
  assert.deepEqual(summary.perStar, [0, 0, 0, 0, 0]);
});

test("a row outside 1 to 5 is ignored rather than corrupting the figures", () => {
  const summary = summarizeDistribution([
    { rating: 0, rating_count: 9 },
    { rating: 6, rating_count: 9 },
    { rating: 3, rating_count: 2 },
  ]);
  assert.equal(summary.count, 2);
  assert.equal(summary.average, 3);
});

test("the words ratings have their own source, like passages and video", () => {
  assert.equal(parseRatingsFilter({ source: "words" }).source, "words");
  assert.equal(ratingsFilterParams(parseRatingsFilter({ source: "words" })).source, "words");
});

test("the word rounds' ratings have their own source too, and it is read for no section", () => {
  assert.equal(parseRatingsFilter({ source: "rounds" }).source, "rounds");
  assert.equal(parseRatingsFilter({ source: "rounds", section: "stories" }).section, "all");
  assert.equal(ratingsFilterParams(parseRatingsFilter({ source: "rounds" })).source, "rounds");
});

test("a section is a closer look at the app's ratings: read for the app source only, and kept out of the link when it is every section", () => {
  assert.equal(parseRatingsFilter({ source: "app", section: "stories" }).section, "stories");
  assert.equal(parseRatingsFilter({ source: "app", section: "normal" }).section, "normal");
  assert.equal(parseRatingsFilter({ source: "app", section: "settings" }).section, "settings");
  assert.equal(parseRatingsFilter({ source: "app", section: "everything" }).section, "all");
  assert.equal(parseRatingsFilter({ section: "stories" }).section, "all");
  assert.equal(parseRatingsFilter({ source: "video", section: "stories" }).section, "all");
  assert.equal(parseRatingsFilter({ source: "words", section: "normal" }).section, "all");
  assert.equal(
    ratingsFilterParams(parseRatingsFilter({ source: "app", section: "stories" })).section,
    "stories",
  );
  assert.equal(
    ratingsFilterParams(parseRatingsFilter({ source: "app", section: "all" })).section,
    undefined,
  );
});

test("the language is read from the lang parameter, kept in the link and left out when it is both", () => {
  assert.equal(parseRatingsFilter({}).language, null);
  assert.equal(parseRatingsFilter({ lang: "de" }).language, "de");
  assert.equal(parseRatingsFilter({ lang: "en" }).language, "en");
  assert.equal(parseRatingsFilter({ lang: "fr" }).language, null);
  assert.equal(ratingsFilterParams(parseRatingsFilter({ lang: "de" })).lang, "de");
  assert.equal(ratingsFilterParams(parseRatingsFilter({})).lang, undefined);
});

test("a rating is German when what it followed has a German id, English otherwise", () => {
  assert.equal(ratingLanguage("de-normal-3"), "de");
  assert.equal(ratingLanguage("de-story-1-s2"), "de");
  assert.equal(ratingLanguage("normal-3"), "en");
  assert.equal(ratingLanguage("settings"), "en");
  assert.equal(ratingLanguage(""), "en");
});
