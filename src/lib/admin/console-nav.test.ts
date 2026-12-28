// Run with `npm run test:admin`.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

import { CONSOLE_SECTIONS, CONSOLE_TOOLS, sectionOf, toolMatches, toolsFor } from "./console-nav";

const CONSOLE_DIR = join(process.cwd(), "src/app/(app)/admin/(console)");
const TOOLS = CONSOLE_TOOLS.flatMap((group) => group.tools);

test("every link of the menu and of the tools opens a page that exists", () => {
  for (const { href } of [...CONSOLE_SECTIONS, ...TOOLS]) {
    const page = join(CONSOLE_DIR, href.replace(/^\/admin\/?/, ""), "page.tsx");
    assert.ok(existsSync(page), `${href} has no page`);
  }
});

test("no admin page is left without a way in", () => {
  const reachable = [
    ...TOOLS.map((tool) => tool.href),
    ...CONSOLE_SECTIONS.flatMap((section) => [section.href, ...section.owns]),
  ];
  for (const entry of readdirSync(CONSOLE_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    assert.ok(
      reachable.some((href) => href.split("/")[2] === entry.name),
      `/admin/${entry.name} is in neither the menu nor the tools`,
    );
  }
});

test("a page belongs to its section, and anything else is a tool", () => {
  assert.equal(sectionOf("/admin"), "home");
  assert.equal(sectionOf("/admin/subscribe-window"), "home");
  assert.equal(sectionOf("/admin/subscribe-reminder"), "tools");
  assert.equal(sectionOf("/admin/premium"), "premium");
  assert.equal(sectionOf("/admin/premium-strip"), "tools");
  assert.equal(sectionOf("/admin/payments/cards"), "payments");
  assert.equal(sectionOf("/admin/egypt-wallet"), "payments");
  assert.equal(sectionOf("/admin/ratings"), "inbox");
  assert.equal(sectionOf("/admin/video"), "video");
  assert.equal(sectionOf("/admin/video/factory"), "video");
  assert.equal(sectionOf("/admin/messages/vodafone"), "messages");
  assert.equal(sectionOf("/admin/content/new"), "tools");
});

test("an editor is offered the content pages only", () => {
  const offered = toolsFor(false).flatMap((group) => group.tools.map((tool) => tool.english));
  assert.deepEqual(offered, [
    "Content",
    "Levels",
    "Library",
    "Categories",
    "Word Lists",
    "Translations",
  ]);
  assert.equal(toolsFor(true).flatMap((group) => group.tools).length, 26);
});

test("a tool is found by its Arabic or its English name", () => {
  const permissions = TOOLS.find((tool) => tool.english === "Permissions")!;
  assert.ok(toolMatches(permissions, " perm "));
  assert.ok(toolMatches(permissions, "الصلاح"));
  assert.ok(toolMatches(permissions, ""));
  assert.ok(!toolMatches(permissions, "audit"));
});
