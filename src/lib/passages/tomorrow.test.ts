import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import { SERIES_GUESSES } from "@/data/passages/series-guesses";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { SERIES_ACCENT } from "@/lib/passages/series-art";

import {
  MIN_VOTERS,
  dayStepHref,
  guessShares,
  seriesAccent,
  tomorrowEpisode,
  tomorrowPicture,
} from "./tomorrow";
import { tomorrowStrings } from "./tomorrow-strings";

test("every episode with a question has the next one's own drawing; a season's last has nothing", () => {
  for (const series of PASSAGE_SERIES) {
    series.episodes.forEach(({ passageId }, index) => {
      const next = tomorrowEpisode(passageId);
      if (index === series.episodes.length - 1) return assert.equal(next, null, passageId);
      assert.ok(next, passageId);
      assert.equal(next.next, series.episodes[index + 1]!.passageId);
      assert.equal(next.number, index + 2);
      assert.equal(seriesAccent(passageId), SERIES_ACCENT[series.id]);
      assert.ok(next.picture.includes(`${series.id}-${index + 2}.svg`), next.picture);
      assert.ok(existsSync(`public${next.picture.split("?")[0]}`), next.picture);
    });
  }
  assert.equal(tomorrowPicture("my-cat-is-my-boss"), null);
});

const { after, options } = SERIES_GUESSES[0]!;
const votes = (counts: number[]) =>
  counts.flatMap((count, option) =>
    Array.from({ length: count }, (_, i) => ({
      userId: `${option}-${i}`,
      word: options[option]!.word as unknown,
    })),
  );

test("the shares are whole percents that add up to 100", () => {
  assert.deepEqual(guessShares(after, votes([10, 10, 10])), [34, 33, 33]);
  assert.deepEqual(guessShares(after, votes([20, 0, 0])), [100, 0, 0]);
});

test("too few learners say nothing; each counts once, with the newest guess", () => {
  assert.equal(guessShares(after, votes([MIN_VOTERS - 1, 0, 0])), null);
  const again = votes([20, 0, 0]).map((row) => ({ ...row, word: options[1]!.word }));
  assert.deepEqual(guessShares(after, [...votes([20, 0, 0]), ...again]), [100, 0, 0]);
  // Rows that name no answer or no learner are left out.
  const junk = votes([20, 0, 0]).flatMap((row) => [
    { userId: null, word: row.word },
    { userId: `x${row.userId}`, word: 7 },
  ]);
  assert.equal(guessShares(after, junk), null);
  assert.equal(guessShares("my-cat-is-my-boss", votes([20, 0, 0])), null);
});

test("the day's steps carry the episode, and the end keeps its words mark", () => {
  assert.equal(dayStepHref("scene", "a b"), "/learn/today/scene?episode=a%20b");
  assert.equal(dayStepHref("end", "x"), "/learn/today/end?words=1&episode=x");
});

test("the texts are whole in every language, with the episode's number where it belongs", () => {
  const shape = Object.keys(tomorrowStrings(null)).sort();
  for (const locale of [null, "ar", "es", "tr"] as const) {
    const strings = tomorrowStrings(locale);
    assert.deepEqual(Object.keys(strings).sort(), shape);
    for (const key of ["opensIn", "openNow", "subscribers", "goOn", "open"] as const)
      assert.ok(strings[key].includes("{n}"), `${locale} ${key}`);
  }
});
