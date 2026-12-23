import assert from "node:assert/strict";
import { test } from "node:test";

import { runQuietCall, type QuietHandlers } from "./run";

const calls: unknown[][] = [];
const handlers = {
  progress: async (...args: unknown[]) => {
    calls.push(args);
    return { xp: 5 };
  },
  deskDay: async () => undefined,
  wordProgress: async () => {
    throw new Error("down");
  },
} as unknown as QuietHandlers;

const ask = (body: unknown) => runQuietCall(handlers, JSON.stringify(body));

test("a known call runs with its arguments and gives its value back", async () => {
  assert.deepEqual(await ask({ name: "progress", args: ["2026-12-23"] }), {
    status: 200,
    body: { value: { xp: 5 } },
  });
  assert.deepEqual(calls, [["2026-12-23"]]);
  // No answer travels as null: JSON has no undefined.
  assert.deepEqual(await ask({ name: "deskDay", args: [] }), {
    status: 200,
    body: { value: null },
  });
});

test("anything that is not one of the calls is refused before a handler runs", async () => {
  for (const body of [
    null,
    [],
    {},
    { name: "progress" },
    { name: "progress", args: "2026-12-23" },
    { name: "progress", args: [1, 2, 3, 4] },
    { name: "toString", args: [] },
    { name: "__proto__", args: [] },
    { name: "constructor", args: [] },
  ])
    assert.equal((await ask(body)).status, 400, JSON.stringify(body));
  assert.equal((await runQuietCall(handlers, "{")).status, 400);
  assert.equal((await runQuietCall(handlers, null)).status, 413);
});

test("a call that fails answers 500, without its message", async () => {
  const error = console.error;
  console.error = () => {};
  try {
    assert.deepEqual(await ask({ name: "wordProgress", args: [] }), {
      status: 500,
      body: { error: "failed" },
    });
  } finally {
    console.error = error;
  }
});
