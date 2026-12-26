import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { test } from "node:test";

import ts from "typescript";

/**
 * Next puts a boundary around a dynamic() piece only when it has `loading` (or `ssr: false`). Without one, a
 * piece shown after the page has opened takes everything beside it off the screen until its file comes: on
 * 2026-12-27 one small drawing in the words box made the whole top of Home vanish for 0.3 s at every visit.
 * So whatever stands on Home says what it shows while it waits.
 */
const COMPONENTS = join(process.cwd(), "src", "components");
const ON_HOME = /^(core-1000|home-[a-z]+|words|phone-visual[\\/]home)([\\/]|$)/;

function unbounded(file: string, text: string): string[] {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "dynamic" &&
      !/\bloading\b|\bssr:\s*false/.test(node.arguments[1]?.getText(source) ?? "")
    )
      found.push(`${file}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}`);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

test("a piece of Home read from its own file waits inside its own boundary", () => {
  const files = readdirSync(COMPONENTS, { recursive: true, encoding: "utf8" }).filter(
    (file) => /\.tsx?$/.test(file) && ON_HOME.test(file),
  );
  assert.ok(files.length > 50);
  const found = files.flatMap((file) => {
    const text = readFileSync(join(COMPONENTS, file), "utf8");
    return text.includes("next/dynamic")
      ? unbounded(relative(process.cwd(), join(COMPONENTS, file)), text)
      : [];
  });
  assert.deepEqual(found, []);
});

test("the check itself sees a piece without a waiting state", () => {
  assert.equal(unbounded("a.tsx", 'const A = dynamic(() => import("./a"));').length, 1);
  assert.equal(
    unbounded("a.tsx", 'const A = dynamic(() => import("./a"), { loading: () => null });').length,
    0,
  );
});
