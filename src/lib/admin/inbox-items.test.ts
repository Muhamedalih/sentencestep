// Run with `npm run test:admin`.
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  CLOSED_STATUS,
  INBOX_KINDS,
  isClosed,
  isStatusOf,
  paymentsFirst,
  replySubjectFor,
  SEEN_STATUS,
  type InboxItem,
} from "./inbox-items";

const item = (id: string, change: Partial<InboxItem> = {}): InboxItem => ({
  id,
  email: "a@b.co",
  name: null,
  at: "2026-12-24T12:00:00Z",
  status: "new",
  context: "",
  body: "",
  replySubject: "",
  ...change,
});

test("closing takes an item off the list; marking it seen does not", () => {
  for (const kind of INBOX_KINDS) {
    assert.ok(isStatusOf(kind, CLOSED_STATUS[kind]), kind);
    assert.ok(isStatusOf(kind, SEEN_STATUS[kind]), kind);
    assert.equal(isClosed(kind, CLOSED_STATUS[kind]), true, kind);
    assert.equal(isClosed(kind, SEEN_STATUS[kind]), false, kind);
    assert.equal(isClosed(kind, "new"), false, kind);
  }
});

test("a state of another table is refused", () => {
  assert.equal(isStatusOf("reports", "archived"), false);
  assert.equal(isStatusOf("mail", "resolved"), false);
});

test("only unread payment problems jump the queue, and the rest keep their order", () => {
  const items = [
    item("1"),
    item("2", { payment: true, status: "in_progress" }),
    item("3", { payment: true }),
    item("4"),
  ];
  assert.deepEqual(
    paymentsFirst(items).map((each) => each.id),
    ["3", "1", "2", "4"],
  );
});

test("a reply's subject answers the message's own", () => {
  assert.equal(replySubjectFor("Hello"), "Re: Hello");
  assert.equal(replySubjectFor("re: Hello"), "re: Hello");
  assert.equal(replySubjectFor("  "), "Re: your message");
});
