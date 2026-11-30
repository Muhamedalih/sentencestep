import assert from "node:assert/strict";
import test from "node:test";

import { PASSAGE_SERIES } from "@/lib/passages/series";
import { holdUntilTasksDone, todayEpisode, type EpisodeFacts } from "@/lib/today/episode";

const red = PASSAGE_SERIES.find((series) => series.id === "red-book")!;
const ids = red.episodes.map((episode) => episode.passageId);

const facts =
  (speakers: Record<string, string[]>) =>
  (id: string): EpisodeFacts | null => ({
    summary: `en ${id}`,
    summaryAr: `ar ${id}`,
    words: 5,
    speakers: speakers[id] ?? ["Sara"],
  });

test("todayEpisode: null for a passage in no series", () => {
  assert.equal(
    todayEpisode({ passageId: "nothing", progress: [], arabic: true, facts: facts({}) }),
    null,
  );
});

test("todayEpisode: the open episode, the ones before done, the rest locked", () => {
  const episode = todayEpisode({
    passageId: ids[2]!,
    progress: [
      { passageId: ids[0]!, completedAt: "2026-11-20T10:00:00Z" },
      { passageId: ids[1]!, completedAt: "2026-11-21T10:00:00Z" },
    ],
    arabic: true,
    facts: facts({}),
  })!;
  assert.equal(episode.number, 3);
  assert.equal(episode.finished, false);
  assert.equal(episode.total, red.total);
  assert.deepEqual(
    episode.episodes.map((entry) => entry.state),
    ["done", "done", "open", "locked", "locked", "locked", "locked"],
  );
  assert.equal(episode.episodes[0]!.summary, `ar ${ids[0]}`);
  // Never a spoiler: no summary for an episode not finished.
  assert.equal(episode.episodes[3]!.summary, null);
  assert.equal(episode.episodes[6]!.last, true);
  assert.equal(episode.nextPassageId, ids[3]);
});

test("todayEpisode: once the day's episode is finished, the next one opens tomorrow", () => {
  const episode = todayEpisode({
    passageId: ids[2]!,
    progress: ids
      .slice(0, 3)
      .map((passageId) => ({ passageId, completedAt: "2026-11-29T10:00:00Z" })),
    arabic: false,
    facts: facts({}),
  })!;
  assert.equal(episode.finished, true);
  assert.deepEqual(
    episode.episodes.slice(2, 5).map((entry) => entry.state),
    ["done", "tomorrow", "locked"],
  );
  assert.equal(episode.episodes[2]!.summary, `en ${ids[2]}`);
});

test("todayEpisode: someone new is told only when they were never heard before", () => {
  const episode = todayEpisode({
    passageId: ids[0]!,
    progress: [],
    arabic: true,
    facts: facts({ [ids[0]!]: ["Sara", "Mike"], [ids[1]!]: ["Sara"], [ids[2]!]: ["Mike", "Nora"] }),
  })!;
  assert.deepEqual(
    episode.episodes.slice(0, 3).map((entry) => entry.newFace),
    [false, false, true],
  );
});

test("holdUntilTasksDone: a written scene stays the open episode while a task is left", () => {
  const episode = todayEpisode({
    passageId: ids[0]!,
    progress: [{ passageId: ids[0]!, completedAt: "2026-11-29T10:00:00Z" }],
    arabic: true,
    facts: facts({}),
  })!;
  const held = holdUntilTasksDone(episode, true);
  assert.equal(held.finished, false);
  assert.deepEqual(
    held.episodes.slice(0, 3).map((entry) => entry.state),
    ["open", "locked", "locked"],
  );
  assert.equal(holdUntilTasksDone(episode, false), episode);
});

test("todayEpisode: the day's own episode detail names only the faces met before, with its title and the one before", () => {
  const withTitles = (id: string): EpisodeFacts | null => ({
    summary: `en ${id}`,
    summaryAr: `ar ${id}`,
    words: 5,
    speakers: id === ids[1] ? ["Sara", "Nora"] : ["Sara"],
    title: `title ${id}`,
    titleAr: `عنوان ${id}`,
    scenes: 4,
    wordList: ["one", "two", "three", "four"],
  });
  const episode = todayEpisode({
    passageId: ids[1]!,
    progress: [{ passageId: ids[0]!, completedAt: "2026-11-29T10:00:00Z" }],
    arabic: true,
    facts: withTitles,
  })!;
  assert.deepEqual(episode.detail, {
    title: `title ${ids[1]}`,
    titleAr: `عنوان ${ids[1]}`,
    hook: `ar ${ids[1]}`,
    scenes: 4,
    cast: ["Sara"],
    words: ["one", "two", "three"],
    prevTitle: `title ${ids[0]}`,
    prevTitleAr: `عنوان ${ids[0]}`,
  });
});
