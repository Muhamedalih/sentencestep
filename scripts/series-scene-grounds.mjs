/**
 * Rewrites the table in src/lib/phone-visual/scene-grounds.ts from the drawings in public/series-scenes:
 * each one's background, ground line and ground colour. Run it after adding a series' drawings.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function groundOf(svg) {
  const background = svg.match(
    /<rect (?:x="0" y="0" )?width="200" height="200" fill="([^"]+)"/,
  )?.[1];
  const ground = [
    ...svg.matchAll(
      /<rect (?:x="0" )?y="([\d.]+)" width="200" height="([\d.]+)" fill="([^"]+)"/g,
    ),
  ].find(([, y, height]) => Number(y) >= 100 && Number(y) + Number(height) >= 199);
  return [background ?? "#2b2f45", ground ? Math.trunc(Number(ground[1])) : null, ground?.[3] ?? null];
}

export function readGrounds(folder = join(process.cwd(), "public", "series-scenes")) {
  return Object.fromEntries(
    readdirSync(folder)
      .filter((name) => name.endsWith(".svg"))
      .sort()
      .map((name) => [name.slice(0, -4), groundOf(readFileSync(join(folder, name), "utf8"))]),
  );
}

if (process.argv[1]?.endsWith("series-scene-grounds.mjs")) {
  const file = join(process.cwd(), "src", "lib", "phone-visual", "scene-grounds.ts");
  const head = readFileSync(file, "utf8").split("= {")[0];
  const rows = Object.entries(readGrounds()).map(
    ([key, value]) =>
      `  "${key}": [${value.map((one) => JSON.stringify(one)).join(", ")}],`,
  );
  writeFileSync(file, `${head}= {\n${rows.join("\n")}\n};\n`);
}
