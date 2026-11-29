import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SERIES_ANNOUNCEMENT,
  sendAnnouncement,
  type AnnouncementDeps,
  type AnnouncementRecipient,
} from "@/lib/push/announcement";
import { PushSubscriptionGoneError } from "@/lib/push/send";

const device = (endpoint: string) => ({ endpoint, p256dh: "k", auth: "a" });

function fakeDeps(failures: Record<string, Error> = {}) {
  const claims = new Set<string>();
  const log = { sent: [] as string[], marked: [] as string[], removed: [] as string[] };
  const deps: AnnouncementDeps = {
    async send(subscription, payload) {
      const failure = failures[subscription.endpoint];
      if (failure) throw failure;
      log.sent.push(`${subscription.endpoint}:${payload.title}`);
    },
    async claim(userId) {
      if (claims.has(userId)) return null;
      claims.add(userId);
      return userId;
    },
    async markSent(id) {
      log.marked.push(id);
    },
    async release(id) {
      claims.delete(id);
    },
    async removeSubscription(endpoint) {
      log.removed.push(endpoint);
    },
  };
  return { deps, log, claims };
}

const recipients: AnnouncementRecipient[] = [
  { userId: "u1", locale: "ar", subscriptions: [device("a"), device("b")] },
  { userId: "u2", locale: "tr", subscriptions: [device("c")] },
];

test("each learner is sent their own language, on every device", async () => {
  const { deps, log } = fakeDeps();
  const result = await sendAnnouncement(recipients, SERIES_ANNOUNCEMENT, deps);

  assert.deepEqual(result, { sent: 2, alreadySent: 0, failed: 0, gone: 0 });
  assert.deepEqual(log.sent.sort(), [
    `a:${SERIES_ANNOUNCEMENT.ar.title}`,
    `b:${SERIES_ANNOUNCEMENT.ar.title}`,
    `c:${SERIES_ANNOUNCEMENT.tr.title}`,
  ]);
  assert.deepEqual(log.marked.sort(), ["u1", "u2"]);
});

test("a second press reaches nobody twice", async () => {
  const { deps, log } = fakeDeps();
  await sendAnnouncement(recipients, SERIES_ANNOUNCEMENT, deps);
  const again = await sendAnnouncement(recipients, SERIES_ANNOUNCEMENT, deps);

  assert.deepEqual(again, { sent: 0, alreadySent: 2, failed: 0, gone: 0 });
  assert.equal(log.sent.length, 3);
});

test("a passing failure is retried later, a dead device is deleted", async () => {
  const { deps, log, claims } = fakeDeps({
    a: new PushSubscriptionGoneError("gone"),
    b: new PushSubscriptionGoneError("gone"),
    c: new Error("network"),
  });
  const result = await sendAnnouncement(recipients, SERIES_ANNOUNCEMENT, deps);

  assert.deepEqual(result, { sent: 0, alreadySent: 0, failed: 1, gone: 1 });
  assert.deepEqual(log.removed.sort(), ["a", "b"]);
  assert.equal(claims.size, 0);
});
