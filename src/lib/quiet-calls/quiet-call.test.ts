import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { quietCall } from "./quiet-call";

const real = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = real;
});

const tick = () => new Promise((done) => setTimeout(done, 5));

test("a call posts its name and arguments to our own route and gives the value back", async () => {
  const sent: { url: string; body: unknown }[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent.push({ url, body: JSON.parse(String(init.body)) });
    return Response.json({ value: { completedWordIds: ["tea"] } });
  }) as typeof fetch;
  assert.deepEqual(await quietCall("wordProgress"), { completedWordIds: ["tea"] });
  assert.deepEqual(sent, [{ url: "/api/quiet", body: { name: "wordProgress", args: [] } }]);
});

test("a read waits for the answers still being saved, and not for other reads", async () => {
  const sent: string[] = [];
  let saved = () => {};
  globalThis.fetch = (async (_: string, init: RequestInit) => {
    const { name } = JSON.parse(String(init.body)) as { name: string };
    sent.push(name);
    if (name === "bankWord") await new Promise<void>((done) => (saved = done));
    return Response.json({ value: null });
  }) as typeof fetch;
  void quietCall("deskDay");
  void quietCall("wordProgress");
  await tick();
  assert.deepEqual(sent, ["deskDay", "wordProgress"]);
  void quietCall("bankWord", {});
  void quietCall("homeWords");
  await tick();
  assert.deepEqual(sent.slice(2), ["bankWord"]);
  saved();
  await tick();
  assert.deepEqual(sent.slice(2), ["bankWord", "homeWords"]);
});

test("a refused call fails, and a save that failed holds nothing up", async () => {
  globalThis.fetch = (async () => {
    throw new TypeError("Failed to fetch");
  }) as typeof fetch;
  await assert.rejects(quietCall("bankWord", {}));
  globalThis.fetch = (async () => new Response("{}", { status: 500 })) as typeof fetch;
  await assert.rejects(quietCall("deskDay"), /500/);
});
