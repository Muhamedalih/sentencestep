// Exercises the Brevo adapter's request shape and error handling against a stubbed global.fetch:
// no real network call, no real API key. Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { createBrevoProvider, parseAddress } from "./brevo";

function stubFetch(handler: typeof fetch): () => void {
  const original = globalThis.fetch;
  globalThis.fetch = handler;
  return () => {
    globalThis.fetch = original;
  };
}

const MAIL = { to: "learner@example.com", subject: "Hi", html: "<p>Hi</p>", text: "Hi" };

test("parseAddress: reads a named address and a bare one", () => {
  assert.deepEqual(parseAddress("SentenceStep <noreply@example.com>"), {
    email: "noreply@example.com",
    name: "SentenceStep",
  });
  assert.deepEqual(parseAddress('"Sentence Step" <a@b.co>'), {
    email: "a@b.co",
    name: "Sentence Step",
  });
  assert.deepEqual(parseAddress(" a@b.co "), { email: "a@b.co" });
  assert.deepEqual(parseAddress("<a@b.co>"), { email: "a@b.co" });
});

test("brevo: posts to Brevo's API with the sender, recipient, both bodies, reply-to and headers", async () => {
  let capturedUrl: string | undefined;
  let capturedInit: RequestInit | undefined;
  const restore = stubFetch(async (url, init) => {
    capturedUrl = String(url);
    capturedInit = init;
    return new Response(JSON.stringify({ messageId: "<abc@smtp-relay>" }), { status: 201 });
  });
  try {
    const provider = createBrevoProvider(
      "test-key",
      "SentenceStep <noreply@example.com>",
      "help@example.com",
    );
    const result = await provider.sendEmail({ ...MAIL, headers: { "List-Unsubscribe": "<x>" } });

    assert.equal(result.status, "sent");
    assert.equal(result.providerMessageId, "<abc@smtp-relay>");
    assert.equal(capturedUrl, "https://api.brevo.com/v3/smtp/email");
    assert.equal(capturedInit?.method, "POST");
    assert.equal((capturedInit?.headers as Record<string, string>)["api-key"], "test-key");
    assert.deepEqual(JSON.parse(capturedInit?.body as string), {
      sender: { email: "noreply@example.com", name: "SentenceStep" },
      to: [{ email: "learner@example.com" }],
      subject: "Hi",
      htmlContent: "<p>Hi</p>",
      textContent: "Hi",
      replyTo: { email: "help@example.com" },
      headers: { "List-Unsubscribe": "<x>" },
    });
  } finally {
    restore();
  }
});

test("brevo: replyTo null sends with no reply-to", async () => {
  let body: Record<string, unknown> = {};
  const restore = stubFetch(async (_url, init) => {
    body = JSON.parse(init?.body as string);
    return new Response(JSON.stringify({ messageId: "m" }), { status: 201 });
  });
  try {
    await createBrevoProvider("k", "a@b.co", "help@b.co").sendEmail({ ...MAIL, replyTo: null });
    assert.equal("replyTo" in body, false);
  } finally {
    restore();
  }
});

test("brevo: a non-2xx response throws rather than claiming a send", async () => {
  const restore = stubFetch(async () => new Response("unauthorized", { status: 401 }));
  try {
    await assert.rejects(
      () => createBrevoProvider("bad", "a@b.co").sendEmail(MAIL),
      /Brevo API error \(401\)/,
    );
  } finally {
    restore();
  }
});

test("brevo: a success response with no message id throws", async () => {
  const restore = stubFetch(async () => new Response(JSON.stringify({}), { status: 201 }));
  try {
    await assert.rejects(() => createBrevoProvider("k", "a@b.co").sendEmail(MAIL), /no message id/);
  } finally {
    restore();
  }
});
