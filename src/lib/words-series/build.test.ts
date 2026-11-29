import assert from "node:assert/strict";
import test from "node:test";

import { PASSAGE_SERIES } from "@/lib/passages/series";
import type { PassageProgress } from "@/lib/passages/types";
import {
  pickSeriesRound,
  SERIES_ROUND_SIZE,
  seriesRoundWord,
  seriesShelves,
} from "@/lib/words-series/build";
import { BLANK_TOKEN } from "@/types/word-lists";

const first = PASSAGE_SERIES[0]!;
const ids = first.episodes.map((episode) => episode.passageId);

function done(passageId: string, completedAt: string | null): PassageProgress {
  return { passageId, sectionsDone: 3, correctAnswers: 3, totalQuestions: 3, completedAt };
}

test("only finished episodes the viewer is shown are shelved, and the next one is locked", () => {
  const progress = [done(ids[0]!, "2026-11-29T10:00:00Z"), done(ids[1]!, null)];
  const [shelf, ...rest] = seriesShelves(progress, new Set(ids), "ar");
  assert.equal(rest.length, 0);
  assert.equal(shelf!.title, first.title.ar);
  assert.deepEqual(
    shelf!.finished.map((episode) => episode.number),
    [1],
  );
  assert.equal(shelf!.nextNumber, 2);
  assert.deepEqual(seriesShelves(progress, new Set(), "ar"), []);
  assert.equal(seriesShelves(progress, new Set([ids[0]!]), null)[0]!.nextNumber, null);
});

const episode = { passageId: ids[0]!, title: "T", completedAt: "2026-11-29T10:00:00Z" };
const word = (text: string, contextEn: string | null) => ({
  id: text,
  word: text,
  hintAr: "معنى",
  contextEn,
  contextAr: null,
  audioUrl: null,
});

test("a word is asked in its line, and a round holds each spelling once, at most ten", () => {
  const asked = seriesRoundWord(word("Owner", "I am the owner."), episode);
  assert.equal(asked.prompt, `I am the ${BLANK_TOKEN}.`);
  assert.equal(asked.firstSeenOn, "2026-11-29");
  assert.equal(seriesRoundWord(word("owner", null), episode).prompt, BLANK_TOKEN);
  const many = Array.from({ length: 30 }, (_, index) =>
    seriesRoundWord(word(`word${index % 20}`, null), episode),
  );
  const round = pickSeriesRound(many);
  assert.equal(round.length, SERIES_ROUND_SIZE);
  assert.equal(new Set(round.map((entry) => entry.word)).size, SERIES_ROUND_SIZE);
});
