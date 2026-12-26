import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

import { getPushSubscriptionsForUsers } from "@/lib/push/subscriptions";

/**
 * A stand-in for the database API that does the one thing that broke the daily push: like PostgREST,
 * it repeats the whole request address in the `Content-Location` response header. Node's HTTP client
 * refuses response headers over 16 KB, so a single request naming about 400 ids or more always failed.
 */
const requests: string[][] = [];
// The request itself is let through (the real API accepts it): only the reply is too big.
const server = createServer({ maxHeaderSize: 65_536 }, (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  const ids = (url.searchParams.get("user_id") ?? "").replace(/^in\.\(|\)$/g, "").split(",");
  requests.push(ids);
  response.setHeader("Content-Type", "application/json");
  response.setHeader("Content-Location", request.url ?? "/");
  response.end(
    JSON.stringify(
      ids.map((id) => ({ user_id: id, endpoint: `https://push/${id}`, p256dh: "k", auth: "a" })),
    ),
  );
});

before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-key";
});

after(() => {
  server.closeAllConnections();
  server.close();
});

const learnerIds = (count: number) =>
  Array.from({ length: count }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`);

test("a full run of 500 learners gets every learner's devices", async () => {
  requests.length = 0;
  const ids = learnerIds(500);
  const found = await getPushSubscriptionsForUsers(ids);
  assert.equal(found.size, 500);
  assert.deepEqual(found.get(ids[499]!), [
    { endpoint: `https://push/${ids[499]}`, p256dh: "k", auth: "a" },
  ]);
  assert.deepEqual(requests.flat(), ids, "each learner is asked about exactly once");
});

test("no learners: the database is not asked at all", async () => {
  requests.length = 0;
  assert.equal((await getPushSubscriptionsForUsers([])).size, 0);
  assert.equal(requests.length, 0);
});
