import { test } from "node:test";
import assert from "node:assert/strict";

process.env.NEXT_PUBLIC_SUPABASE_URL = "https://auth.example.test";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "public-key";

// A reset link must open on any device. A request that carries a `code_challenge` makes the sign-in
// service send a link only the requesting browser can redeem, and everyone else reads "expired".
test("password reset: the public client asks for a link that is not tied to one browser", async () => {
  const sent: { url: string; body: Record<string, unknown> }[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(input), body: JSON.parse(String(init?.body)) });
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;

  try {
    const { createPublicClient } = await import("./public-client");
    const { error } = await createPublicClient().auth.resetPasswordForEmail(
      "learner@example.test",
      {
        redirectTo: "https://sentencestep.com/reset-password",
      },
    );
    assert.equal(error, null);
  } finally {
    globalThis.fetch = realFetch;
  }

  assert.equal(sent.length, 1);
  const [request] = sent;
  assert.ok(request);
  assert.equal(request.body.code_challenge ?? null, null);
  assert.equal(
    new URL(request.url).searchParams.get("redirect_to"),
    "https://sentencestep.com/reset-password",
  );
});

test("password reset: the action uses the public client, not the browser-bound one", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("./auth-actions.ts", import.meta.url), "utf8");
  assert.match(source, /createPublicClient\(\)\.auth\.resetPasswordForEmail\(/);
  assert.equal(source.match(/\.resetPasswordForEmail\(/g)?.length, 1);
});
