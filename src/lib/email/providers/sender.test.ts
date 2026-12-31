// Exercises the Sender adapter's request shape and error handling against a stubbed global.fetch:
// no real network call, no real API key. Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { createSenderProvider } from "./sender";

const MAIL = { to: "learner@example.com", subject: "Hi", html: "<p>Hi</p>", text: "Hi" };
const FROM = "SentenceStep <noreply@example.com>";
const OK = { success: true, message: "Email sent", emailId: "ep2W4y" };

/** Runs `run` with fetch answering `body`, and returns the requests it made. */
async function withFetch(body: unknown, status: number, run: () => Promise<void>) {
  const calls: { url: string; init: RequestInit }[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response(JSON.stringify(body), { status });
  };
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
  return calls;
}

test("sender: posts to Sender's API with both bodies, and the reply address as a header", async () => {
  const calls = await withFetch(OK, 200, async () => {
    const provider = createSenderProvider("test-key", FROM, "help@example.com");
    const result = await provider.sendEmail({ ...MAIL, headers: { "List-Unsubscribe": "<x>" } });
    assert.deepEqual(result, { status: "sent", providerMessageId: "ep2W4y" });
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0]!.url, "https://api.sender.net/v2/message/send");
  assert.equal(calls[0]!.init.method, "POST");
  assert.equal((calls[0]!.init.headers as Record<string, string>).Authorization, "Bearer test-key");
  assert.deepEqual(JSON.parse(calls[0]!.init.body as string), {
    from: { email: "noreply@example.com", name: "SentenceStep" },
    to: { email: "learner@example.com" },
    subject: "Hi",
    html: "<p>Hi</p>",
    text: "Hi",
    headers: { "List-Unsubscribe": "<x>", "Reply-To": "help@example.com" },
  });
});

test("sender: a bare from address still gets a name, and replyTo null sends with no reply-to", async () => {
  const calls = await withFetch(OK, 200, async () => {
    const provider = createSenderProvider("test-key", "noreply@example.com", "help@example.com");
    await provider.sendEmail({ ...MAIL, replyTo: null });
  });
  const body = JSON.parse(calls[0]!.init.body as string);
  assert.deepEqual(body.from, { email: "noreply@example.com", name: "noreply@example.com" });
  assert.equal("headers" in body, false);
});

test("sender: an error answer, a refusal and a missing id all throw, never a made-up send", async () => {
  const provider = createSenderProvider("test-key", FROM);
  await withFetch({ message: "Unauthenticated." }, 401, async () => {
    await assert.rejects(provider.sendEmail(MAIL), /Sender API error \(401\).*Unauthenticated/);
  });
  await withFetch({ success: false, message: "Domain not verified" }, 200, async () => {
    await assert.rejects(
      provider.sendEmail(MAIL),
      /did not accept the message: Domain not verified/,
    );
  });
  await withFetch({ success: true }, 200, async () => {
    await assert.rejects(provider.sendEmail(MAIL), /did not accept the message: no message id/);
  });
});
