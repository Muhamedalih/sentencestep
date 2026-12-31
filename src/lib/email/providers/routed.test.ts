// Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import type { EmailProvider, SendEmailInput } from "@/lib/email/provider";
import type { EmailUsageStore } from "@/lib/email/usage";
import { NoEmailRouteError, bulkShare, createRoutedProvider } from "./routed";

const NOW = new Date("2026-11-10T12:00:00.000Z");
const MAIL: SendEmailInput = { to: "a@b.co", subject: "s", html: "h", text: "t" };

function fakeStore(options: { broken?: boolean } = {}) {
  const counts = new Map<string, number>();
  const key = (provider: string, period: string) => `${provider}|${period}`;
  const store: EmailUsageStore = {
    async reserve(provider, period, limit) {
      if (options.broken) throw new Error("counter down");
      const used = counts.get(key(provider, period)) ?? 0;
      if (used >= limit) return false;
      counts.set(key(provider, period), used + 1);
      return true;
    },
    async release(provider, period) {
      counts.set(key(provider, period), Math.max((counts.get(key(provider, period)) ?? 0) - 1, 0));
    },
    async sentSince(provider, since) {
      let total = 0;
      for (const [k, v] of counts) {
        const [p, period] = k.split("|");
        if (p === provider && period! >= since) total += v;
      }
      return total;
    },
    async firstPeriod() {
      return null;
    },
  };
  return { store, counts };
}

function fakeProvider(name: string, fail = false) {
  const sent: SendEmailInput[] = [];
  const provider: EmailProvider = {
    name,
    async sendEmail(input) {
      if (fail) throw new Error(`${name} refused`);
      sent.push(input);
      return { status: "sent", providerMessageId: `${name}-${sent.length}` };
    },
  };
  return { provider, sent };
}

function setup(overrides: Partial<Parameters<typeof createRoutedProvider>[0]> = {}) {
  const resend = fakeProvider("resend");
  const ses = fakeProvider("ses");
  const { store, counts } = fakeStore();
  const routed = createRoutedProvider({
    resend: resend.provider,
    ses: ses.provider,
    store,
    resendDailyBudget: 3,
    resendBulkCeiling: 1,
    sesMonthlyBudget: 2,
    now: () => NOW,
    ...overrides,
  });
  return { routed, resend, ses, counts };
}

test("routed: an important message goes to Resend, a reminder to SES", async () => {
  const { routed, resend, ses } = setup();
  await routed.sendEmail({ ...MAIL, priority: "important" });
  await routed.sendEmail({ ...MAIL, priority: "reminder" });
  assert.equal(resend.sent.length, 1);
  assert.equal(ses.sent.length, 1);
});

test("routed: a message with no priority is important", async () => {
  const { routed, resend, ses } = setup();
  await routed.sendEmail(MAIL);
  assert.equal(resend.sent.length, 1);
  assert.equal(ses.sent.length, 0);
});

test("routed: when Resend's daily budget is used up, an important message goes to SES", async () => {
  const { routed, resend, ses } = setup();
  for (let i = 0; i < 3; i += 1) await routed.sendEmail({ ...MAIL, priority: "important" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(resend.sent.length, 3);
  assert.equal(ses.sent.length, 1);
});

test("routed: an important message that Resend refuses falls back to SES and gives the Resend slot back", async () => {
  const { routed, ses, counts } = setup({ resend: fakeProvider("resend", true).provider });
  const result = await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(result.providerMessageId, "ses-1");
  assert.equal(ses.sent.length, 1);
  assert.equal(counts.get("resend|2026-11-10"), 0);
});

test("routed: reminders use SES until its monthly budget, then only borrows Resend up to its ceiling", async () => {
  const { routed, resend, ses } = setup();
  for (let i = 0; i < 5; i += 1) {
    await routed.sendEmail({ ...MAIL, priority: "reminder" }).catch(() => undefined);
  }
  assert.equal(ses.sent.length, 2);
  assert.equal(resend.sent.length, 1);
});

test("routed: reminders never eat the room the important ones need", async () => {
  const { routed, resend } = setup();
  for (let i = 0; i < 6; i += 1)
    await routed.sendEmail({ ...MAIL, priority: "reminder" }).catch(() => undefined);
  // Resend's budget is 3 and the ceiling 1: two slots are still free for important mail.
  await routed.sendEmail({ ...MAIL, priority: "important" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(resend.sent.length, 3);
});

test("routed: when the counter is down, important mail still goes out and a reminder is held back", async () => {
  const resend = fakeProvider("resend");
  const ses = fakeProvider("ses");
  const routed = createRoutedProvider({
    resend: resend.provider,
    ses: ses.provider,
    store: fakeStore({ broken: true }).store,
    resendDailyBudget: 3,
    resendBulkCeiling: 1,
    sesMonthlyBudget: 2,
    now: () => NOW,
  });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(resend.sent.length, 1);
  await assert.rejects(routed.sendEmail({ ...MAIL, priority: "reminder" }), /No email route/);
  assert.equal(ses.sent.length, 0);
});

test("routed: when no route has room, it says so instead of claiming a send", async () => {
  const { routed } = setup({ resendDailyBudget: 0, resendBulkCeiling: 0, sesMonthlyBudget: 0 });
  await assert.rejects(routed.sendEmail({ ...MAIL, priority: "reminder" }), /No email route/);
});

test("routed: the warm-up limit caps reminders through SES for the day, and the rest waits", async () => {
  const { routed, resend, ses } = setup({
    sesMonthlyBudget: 100,
    resendBulkCeiling: 0,
    sesBulkDailyBudget: async () => 2,
  });
  for (let i = 0; i < 4; i += 1) {
    await routed.sendEmail({ ...MAIL, priority: "reminder" }).catch(() => undefined);
  }
  assert.equal(ses.sent.length, 2);
  assert.equal(resend.sent.length, 0);
});

test("routed: the warm-up limit does not hold back an important message that fell back to SES", async () => {
  const { routed, ses } = setup({
    resendDailyBudget: 0,
    sesBulkDailyBudget: async () => 0,
  });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(ses.sent.length, 1);
});

test("routed: when the warm-up limit cannot be read, a reminder is held back", async () => {
  const { routed, ses } = setup({
    resendBulkCeiling: 0,
    sesBulkDailyBudget: async () => {
      throw new Error("unreadable");
    },
  });
  await assert.rejects(routed.sendEmail({ ...MAIL, priority: "reminder" }), NoEmailRouteError);
  assert.equal(ses.sent.length, 0);
});

function setupWithBrevo(overrides: Partial<Parameters<typeof createRoutedProvider>[0]> = {}) {
  const brevo = fakeProvider("brevo");
  const base = setup({
    brevo: brevo.provider,
    brevoDailyBudget: 3,
    brevoBulkCeiling: 2,
    ...overrides,
  });
  return { ...base, brevo };
}

test("routed: with Brevo, a reminder goes to Brevo first and important still to Resend", async () => {
  const { routed, resend, ses, brevo } = setupWithBrevo();
  await routed.sendEmail({ ...MAIL, priority: "reminder" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(brevo.sent.length, 1);
  assert.equal(resend.sent.length, 1);
  assert.equal(ses.sent.length, 0);
});

test("routed: when Resend is full, an important message goes to Brevo before SES", async () => {
  const { routed, ses, brevo } = setupWithBrevo({ resendDailyBudget: 0 });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(brevo.sent.length, 1);
  assert.equal(ses.sent.length, 0);
});

test("routed: a Resend refusal falls back to Brevo", async () => {
  const { routed, brevo } = setupWithBrevo({ resend: fakeProvider("resend", true).provider });
  const result = await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(result.providerMessageId, "brevo-1");
  assert.equal(brevo.sent.length, 1);
});

test("routed: reminders stop at Brevo's bulk ceiling and leave the rest of its room for important mail", async () => {
  const { routed, brevo, ses } = setupWithBrevo({ resendDailyBudget: 0, resendBulkCeiling: 0 });
  for (let i = 0; i < 3; i += 1) await routed.sendEmail({ ...MAIL, priority: "reminder" });
  assert.equal(brevo.sent.length, 2);
  assert.equal(ses.sent.length, 1);
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(brevo.sent.length, 3);
});

test("routed: with only Resend and Brevo (no SES), both are used and an important reply still goes out", async () => {
  const { routed, resend, brevo } = setupWithBrevo({ ses: null, resendDailyBudget: 1 });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(resend.sent.length, 1);
  assert.equal(brevo.sent.length, 1);
});

test("routed: important mail is shared between Resend and Brevo by the share of each one's budget used", async () => {
  // Resend 3 a day, Brevo 6 a day: of 9 important messages, 3 go to Resend and 6 to Brevo, and
  // neither runs out before the other.
  const { routed, resend, brevo, ses } = setupWithBrevo({
    brevoDailyBudget: 6,
    sesMonthlyBudget: 0,
  });
  for (let i = 0; i < 9; i += 1) await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(resend.sent.length, 3);
  assert.equal(brevo.sent.length, 6);
  assert.equal(ses.sent.length, 0);
});

test("routed: after a day of reminders on Brevo, important mail leans on Resend", async () => {
  const { routed, resend, brevo } = setupWithBrevo({
    resendDailyBudget: 4,
    brevoDailyBudget: 4,
    brevoBulkCeiling: 2,
  });
  await routed.sendEmail({ ...MAIL, priority: "reminder" });
  await routed.sendEmail({ ...MAIL, priority: "reminder" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  await routed.sendEmail({ ...MAIL, priority: "important" });
  assert.equal(brevo.sent.length, 2);
  assert.equal(resend.sent.length, 2);
});

/** The live budgets on 2026-12-31 plus Sender, with no SES: the setup this route was built for. */
function setupThreeFree(at: string, overrides: Partial<Parameters<typeof setup>[0]> = {}) {
  const sender = fakeProvider("sender");
  const base = setupWithBrevo({
    ses: null,
    sender: sender.provider,
    resendDailyBudget: 85,
    resendBulkCeiling: 50,
    brevoDailyBudget: 280,
    brevoBulkCeiling: 230,
    senderDailyBudget: 480,
    now: () => new Date(at),
    ...overrides,
  });
  async function send(priority: SendEmailInput["priority"], times: number): Promise<number> {
    let went = 0;
    for (let i = 0; i < times; i += 1) {
      try {
        await base.routed.sendEmail({ ...MAIL, priority });
        went += 1;
      } catch (error) {
        assert.ok(error instanceof NoEmailRouteError);
      }
    }
    return went;
  }
  return { ...base, sender, send };
}

test("three free plans: a reminder goes to Sender, a receipt to Resend or Brevo", async () => {
  const { send, sender, resend, brevo } = setupThreeFree("2026-12-31T12:00:00Z");
  await send("reminder", 1);
  assert.equal(sender.sent.length, 1);
  await send("important", 2);
  assert.equal(sender.sent.length, 1);
  assert.equal(resend.sent.length + brevo.sent.length, 2);
});

test("three free plans: however many reminders are due, 85 emails a day stay for the important ones", async () => {
  const { send, sender, resend, brevo } = setupThreeFree("2026-12-31T12:00:00Z");
  assert.equal(await send("reminder", 1000), 760);
  assert.deepEqual([sender.sent.length, brevo.sent.length, resend.sent.length], [480, 230, 50]);
  assert.equal(await send("important", 100), 85);
});

test("three free plans: before the Sender key exists, the 85 are kept as well", async () => {
  const { send } = setupThreeFree("2026-12-31T12:00:00Z", { sender: null });
  assert.equal(await send("reminder", 1000), 280);
  assert.equal(await send("important", 100), 85);
});

test("three free plans: a bulk run just after midnight leaves room for the day's reminders", async () => {
  // On 2026-12-29 the weekly mail to 254 absent learners ran at 00:00 UTC and used up the day.
  const { send } = setupThreeFree("2026-12-29T00:10:00Z");
  assert.equal(await send("bulk", 1000), 304);
  assert.equal(await send("reminder", 420), 420);
  assert.equal(await send("important", 40), 40);
});

test("three free plans: in the evening bulk takes what the reminders left, but not all of it", async () => {
  const { send } = setupThreeFree("2026-12-31T17:30:00Z");
  assert.equal(await send("reminder", 360), 360);
  const bulk = await send("bulk", 1000);
  assert.ok(bulk >= 250, String(bulk));
  assert.ok((await send("reminder", 100)) === 100);
  assert.equal(await send("important", 85), 85);
});

test("three free plans: when Sender refuses, the reminder goes to Brevo and the Sender slot is given back", async () => {
  const { send, brevo, counts } = setupThreeFree("2026-12-31T12:00:00Z", {
    sender: fakeProvider("sender", true).provider,
  });
  assert.equal(await send("reminder", 1), 1);
  assert.equal(brevo.sent.length, 1);
  assert.equal(counts.get("sender|2026-12-31"), 0);
});

test("three free plans: with Resend and Brevo full, an important message still goes out through Sender", async () => {
  const { send, sender } = setupThreeFree("2026-12-31T20:00:00Z");
  assert.equal(await send("important", 366), 366);
  assert.equal(sender.sent.length, 1);
});

test("bulkShare: grows through the UTC day and never reaches everything", () => {
  const at = (hour: number) => bulkShare(new Date(Date.UTC(2026, 11, 31, hour)));
  assert.deepEqual([0, 14, 15, 16, 17, 23].map(at), [0.4, 0.4, 0.7, 0.7, 0.85, 0.85]);
});
