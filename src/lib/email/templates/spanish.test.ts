// Run with `npm test`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { milestoneEmail, type MilestoneEvent } from "./milestone";
import { premiumPurchasedEmail } from "./premium-purchased";
import { welcomeEmail } from "./welcome";

const origin = "https://sentencestep.com";
const ENGLISH_LEFT =
  /\b(Hi|You've|your|Keep learning|Manage email|Start|days of|Thank you|receiving|Welcome)\b/;

const EVENTS: MilestoneEvent[] = [
  { type: "LESSON_COMPLETED", totalCompleted: 1 },
  { type: "LESSON_COMPLETED", totalCompleted: 5 },
  { type: "STORY_COMPLETED", lessonId: "story-1" },
  { type: "CONVERSATION_COMPLETED", lessonId: "conversation-1" },
  { type: "LEVEL_COMPLETED", mode: "normal", level: 1 },
  { type: "LEVEL_COMPLETED", mode: "stories", level: 2, nextLevelLocked: true },
  { type: "STREAK_MILESTONE", streak: 7 },
];

test("a Spanish learner's welcome, receipt and milestones are wholly in Spanish", () => {
  const emails = [
    welcomeEmail({ origin, displayName: "Ana <b>", language: "es" }),
    welcomeEmail({ origin, displayName: null, language: "es" }),
    premiumPurchasedEmail({
      origin,
      days: 90,
      premiumUntil: "2027-03-21T00:00:00.000Z",
      priceUsdCents: 999,
      reference: "ref-1",
      language: "es",
    }),
    ...EVENTS.map((event) => milestoneEmail({ origin, displayName: "Ana", event, language: "es" })),
  ];
  for (const email of emails) {
    assert.match(email.html, /<html lang="es" dir="ltr">/);
    assert.equal(email.html.includes("<b>"), false, "the name is escaped");
    for (const text of [email.subject, email.text, email.html.replace(/<[^>]*>/g, " ")]) {
      assert.doesNotMatch(text, ENGLISH_LEFT);
    }
  }
  assert.match(emails[2]!.text, /hasta el 21 de marzo de 2027/);
});

test("a Premium next level is never called ready in Spanish either", () => {
  const email = milestoneEmail({
    origin,
    displayName: null,
    event: { type: "LEVEL_COMPLETED", mode: "normal", level: 1, nextLevelLocked: true },
    language: "es",
  });
  assert.doesNotMatch(email.text, /te espera/);
  assert.match(email.text, /Premium/);
  assert.ok(email.text.includes(`${origin}/upgrade`));
});

test("every other language still reads the English", () => {
  for (const language of ["ar", "tr", null, undefined]) {
    assert.equal(
      welcomeEmail({ origin, displayName: null, language }).subject,
      "Welcome to SentenceStep",
    );
  }
});
