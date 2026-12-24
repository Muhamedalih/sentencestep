import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { test } from "node:test";

import ts from "typescript";

/**
 * Tailwind's `hidden`, `md:hidden` and `max-md:hidden` sit in a cascade layer, so a CSS module's class
 * that sets `display` always wins over them. On 2026-12-24 the laptop's top bar stood on phones that way.
 * Such an element is hidden in its own style file instead.
 */
const ROOT = join(process.cwd(), "src");

/** The classes of a style file that show their element, whatever Tailwind says. */
function showing(css: string): Set<string> {
  const shown = new Set<string>();
  for (const [, selectors, body] of css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!/(^|[;\s])display:\s*(?!none)/.test(body!)) continue;
    for (const selector of selectors!.split(","))
      for (const [, name] of selector
        .trim()
        .split(/[\s>+~]+/)
        .pop()!
        .matchAll(/\.([\w-]+)/g))
        shown.add(name!);
  }
  return shown;
}

function clashes(file: string, text: string, read: (path: string) => string): string[] {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const styles = new Map<string, Set<string>>();
  for (const line of source.statements) {
    if (!ts.isImportDeclaration(line) || !ts.isStringLiteral(line.moduleSpecifier)) continue;
    const from = line.moduleSpecifier.text;
    const name = line.importClause?.name?.text;
    if (!name || !from.endsWith(".module.css")) continue;
    const path = from.startsWith("@/") ? join(ROOT, from.slice(2)) : join(dirname(file), from);
    styles.set(name, showing(read(path)));
  }
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isJsxAttribute(node) && node.name.getText() === "className" && node.initializer) {
      let hides = false;
      const shown: string[] = [];
      const look = (part: ts.Node) => {
        if (ts.isStringLiteralLike(part) && /(^|\s)([\w-]+:)*hidden(\s|$)/.test(part.text))
          hides = true;
        if (
          ts.isPropertyAccessExpression(part) &&
          styles.get(part.expression.getText())?.has(part.name.text)
        )
          shown.push(part.getText());
        ts.forEachChild(part, look);
      };
      look(node.initializer);
      if (hides && shown.length) found.push(`${relative(ROOT, file)}: ${shown.join(", ")}`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

test("the check sees a style file that defeats max-md:hidden", () => {
  const page = `import s from "./a.module.css"; const a = <div className={cn(s.bar, "max-md:hidden")} />;`;
  assert.equal(clashes(join(ROOT, "a.tsx"), page, () => ".bar { display: flex; }").length, 1);
  assert.equal(clashes(join(ROOT, "a.tsx"), page, () => ".bar { color: red; }").length, 0);
});

test("nothing is hidden by a Tailwind class that its own style file defeats", () => {
  const found = readdirSync(ROOT, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => [join(ROOT, file), readFileSync(join(ROOT, file), "utf8")] as const)
    .filter(([, text]) => text.includes(".module.css") && text.includes("hidden"))
    .flatMap(([file, text]) => clashes(file, text, (path) => readFileSync(path, "utf8")));
  assert.deepEqual(found, []);
});
