import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const files = (folder: string) =>
  readdirSync(join(process.cwd(), ...folder.split("/")), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => join(process.cwd(), ...folder.split("/"), file));

test("a page with the phone's look puts only the half that shows in the page (PhonePage)", () => {
  const both = [...files("src/app/(app)/learn/(dashboard)"), ...files("src/components/words")]
    .map((file) => [file, readFileSync(file, "utf8")] as const)
    .filter(([, text]) => /from "@\/components\/phone-visual\/(home|sections|words)\//.test(text))
    .filter(([, text]) => !text.includes("<PhonePage"))
    .map(([file]) => file);
  assert.deepEqual(both, []);
});

test("the drawings of the episodes are kept by the browser between visits", () => {
  const config = readFileSync(join(process.cwd(), "next.config.ts"), "utf8");
  const rule = config.slice(config.indexOf('source: "/series-scenes/:path*"')).slice(0, 220);
  assert.match(rule, /max-age=86400, stale-while-revalidate=604800/);
});
