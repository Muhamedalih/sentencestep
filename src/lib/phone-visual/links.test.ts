import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(process.cwd(), "src", "components", "phone-visual");
/** The bar and the tabs warm their pages themselves; the others lead back out with Next's own warming. */
const OWN = new Set([
  "pv-link.tsx",
  "phone-bar.tsx",
  "section-tabs.tsx",
  "lesson.tsx",
  "phone-profile.tsx",
  "round.tsx",
]);

test("a link of the phone's look always answers the press (PvLink)", () => {
  const plain = readdirSync(ROOT, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx") && !OWN.has(file.split(/[\\/]/).at(-1)!))
    .filter((file) => readFileSync(join(ROOT, file), "utf8").includes('from "next/link"'));
  assert.deepEqual(plain, []);
});
