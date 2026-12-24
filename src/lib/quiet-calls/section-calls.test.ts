import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";
import { test } from "node:test";

/**
 * A Server Action that a phone's section runs by itself empties the browser's ready pages (a tap while it
 * runs, or a cookie it writes): on 2026-12-24 the owner's phone fetched 13 pages of 19 again because of
 * one. So whatever the phone's sections can reach either goes through quietCall, or is here because it
 * only runs after a press.
 */
const AFTER_A_PRESS = new Set([
  "components/app/phone-bar/phone-top-bar.tsx",
  "components/app/report-problem-button.tsx",
  "components/app/streak-strip.tsx",
  "components/billing/upgrade-modal.tsx",
  "components/core-1000/core-finish.tsx",
  "components/core-1000/core-placement.tsx",
  "components/home-cards/episode-corner.tsx",
  "components/home-maps/stops-editor.tsx",
  "components/home-maps/words-path.tsx",
  "components/learning/rating-modal.tsx",
  "components/level-test/level-test-host.tsx",
  "components/level-test/level-test.tsx",
  "components/level-test/use-own-tier.ts",
  "components/level-test/use-voice.ts",
  "components/passages/season-end-card.tsx",
  "components/phone-visual/sections/phone-videos.tsx",
  "components/providers/locale-provider.tsx",
  "components/providers/pronunciation-settings-provider.tsx",
  "components/road-jump/jump-dialog.tsx",
  "components/settings/profile-v2/level-row.tsx",
  "components/settings/profile-v2/profile-view.tsx",
  "components/video-dictation/video-level-library.tsx",
  "lib/push/subscribe-and-save.ts",
  // Inside a lesson or a closed episode, not in a section.
  "components/passages/series-stage.tsx",
  // Another app's own browser (Instagram, TikTok): seen once.
  "components/auth/in-app-browser-strip.tsx",
  "lib/in-app-strip/browser.ts",
]);

const ROOT = join(process.cwd(), "src");
const IMPORT =
  /(?:import|export)\s+(type\s+)?([^;"']*?)\s*from\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

function resolve(from: string, name: string): string | null {
  const base = name.startsWith("@/")
    ? join(ROOT, name.slice(2))
    : name.startsWith(".")
      ? join(dirname(from), name)
      : null;
  if (!base) return null;
  for (const end of [".tsx", ".ts", "/index.ts", "/index.tsx", ""])
    if (existsSync(base + end) && statSync(base + end).isFile()) return normalize(base + end);
  return null;
}

/** A named import that brings only types runs nothing. */
const onlyTypes = (names: string) =>
  names.startsWith("{") &&
  names
    .replace(/[{}]/g, "")
    .split(",")
    .filter((one) => one.trim())
    .every((one) => one.trim().startsWith("type "));

function callersOfServerActions(): string[] {
  const folder = join(ROOT, "components", "phone-visual");
  const queue = readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => normalize(join(folder, file)));
  const seen = new Set(queue);
  const callers = new Set<string>();
  for (let file = queue.shift(); file; file = queue.shift()) {
    for (const [, type, names = "", from, lazy] of readFileSync(file, "utf8").matchAll(IMPORT)) {
      if (type || onlyTypes(names)) continue;
      const to = resolve(file, (from ?? lazy)!);
      if (!to) continue;
      if (/^\s*["']use server["']/.test(readFileSync(to, "utf8")))
        callers.add(relative(ROOT, file).replace(/\\/g, "/"));
      else if (!seen.has(to)) {
        seen.add(to);
        queue.push(to);
      }
    }
  }
  return [...callers].sort();
}

test("what a phone's section asks the server by itself goes through quietCall", () => {
  const callers = callersOfServerActions();
  assert.ok(callers.length > 20, "the imports were not followed");
  const loud = callers.filter(
    (file) =>
      !AFTER_A_PRESS.has(file) && !readFileSync(join(ROOT, file), "utf8").includes("quietCall("),
  );
  assert.deepEqual(loud, []);
});
