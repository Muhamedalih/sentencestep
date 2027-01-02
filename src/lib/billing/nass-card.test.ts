// Run with `npm run test:billing`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { usesNassCard } from "./nass-card";

test("usesNassCard: nobody without settings or permission, and the test server is for admins only", () => {
  const cases: Array<[boolean, "live" | "test" | null, boolean, boolean]> = [
    [true, null, true, false],
    [false, "live", true, false],
    [false, "test", true, false],
    [true, "test", false, false],
    [true, "test", true, true],
    [true, "live", false, true],
  ];
  for (const [open, environment, isAdmin, expected] of cases) {
    assert.equal(usesNassCard({ open, environment, isAdmin }), expected);
  }
});
