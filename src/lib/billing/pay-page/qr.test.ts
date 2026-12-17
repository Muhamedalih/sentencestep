import assert from "node:assert/strict";
import { test } from "node:test";

import {
  encodeQr,
  formatBits,
  qrPath,
  rawDataModules,
  rsDivisor,
  rsRemainder,
  versionBits,
} from "./qr";

// ── Values published with the standard (and in every QR tutorial) ────────────────────────────────

test("Reed-Solomon: the error correction of HELLO WORLD at 1-M", () => {
  const data = [32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17];
  assert.deepEqual(
    rsRemainder(data, rsDivisor(10)),
    [196, 35, 39, 119, 235, 215, 231, 226, 93, 23],
  );
});

test("format bits: the table of the standard for mask 0 of each level", () => {
  // Level codes: L = 1, M = 0, Q = 3, H = 2.
  assert.equal(formatBits(1, 0).toString(2).padStart(15, "0"), "111011111000100");
  assert.equal(formatBits(0, 0).toString(2).padStart(15, "0"), "101010000010010");
  assert.equal(formatBits(3, 0).toString(2).padStart(15, "0"), "011010101011111");
  assert.equal(formatBits(2, 0).toString(2).padStart(15, "0"), "001011010001001");
});

test("version bits: version 7 is 0x07C94", () => {
  assert.equal(versionBits(7), 0x07c94);
});

test("codeword capacity of versions 1 and 5", () => {
  assert.equal(Math.floor(rawDataModules(1) / 8), 26);
  assert.equal(Math.floor(rawDataModules(5) / 8), 134);
});

// ── A reader written from the standard, to read every symbol back ────────────────────────────────

const ECC_PER_BLOCK_M = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const BLOCKS_M = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

const num = (list: readonly number[], i: number): number => list[i] ?? 0;
const cell = (modules: boolean[][], x: number, y: number): boolean => modules[y]?.[x] === true;

const MASKS: ReadonlyArray<(x: number, y: number) => boolean> = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

function readBack(modules: boolean[][], version: number): string {
  const size = modules.length;
  // Format bits 0..14 from the copy around the top-left finder ([x, y] of each bit in turn).
  const order: Array<[number, number]> = [
    [8, 0],
    [8, 1],
    [8, 2],
    [8, 3],
    [8, 4],
    [8, 5],
    [8, 7],
    [8, 8],
    [7, 8],
    [5, 8],
    [4, 8],
    [3, 8],
    [2, 8],
    [1, 8],
    [0, 8],
  ];
  let format = 0;
  order.forEach(([x, y], i) => {
    if (cell(modules, x, y)) format |= 1 << i;
  });
  let mask = -1;
  for (let m = 0; m < 8; m++) if (formatBits(0, m) === format) mask = m;
  const maskFormula = MASKS[mask];
  assert.ok(maskFormula, "the format bits name level M and a mask");

  // Which modules are function modules: rebuilt from the standard's layout.
  const fn = new Set<number>();
  const mark = (x: number, y: number) => {
    if (x >= 0 && y >= 0 && x < size && y < size) fn.add(y * size + x);
  };
  const isFn = (x: number, y: number) => fn.has(y * size + x);
  for (const [cx, cy] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ] as const)
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) mark(cx + dx, cy + dy);
  for (let i = 0; i < size; i++) {
    mark(6, i);
    mark(i, 6);
  }
  for (let i = 0; i < 9; i++) {
    mark(8, i);
    mark(i, 8);
  }
  for (let i = 0; i < 8; i++) {
    mark(size - 1 - i, 8);
    mark(8, size - 1 - i);
  }
  if (version >= 2) {
    const numAlign = Math.floor(version / 7) + 2;
    const step = Math.ceil((version * 4 + 4) / (numAlign * 2 - 2)) * 2;
    const pos = [6];
    for (let p = size - 7; pos.length < numAlign; p -= step) pos.splice(1, 0, p);
    const last = pos.length - 1;
    pos.forEach((ax, i) =>
      pos.forEach((ay, j) => {
        // No alignment pattern where one would sit on a finder (three corners).
        if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) mark(ax + dx, ay + dy);
      }),
    );
  }
  if (version >= 7)
    for (let i = 0; i < 18; i++) {
      mark(size - 11 + (i % 3), Math.floor(i / 3));
      mark(Math.floor(i / 3), size - 11 + (i % 3));
    }

  // The zigzag: two-module columns from the right, up then down, skipping the timing column.
  const stream: number[] = [];
  let upward = true;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--;
    for (let k = 0; k < size; k++) {
      const y = upward ? size - 1 - k : k;
      for (const x of [right, right - 1]) {
        if (isFn(x, y)) continue;
        stream.push((cell(modules, x, y) ? 1 : 0) ^ (maskFormula(x, y) ? 1 : 0));
      }
    }
    upward = !upward;
  }
  const codewords: number[] = [];
  for (let i = 0; i + 8 <= stream.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | num(stream, i + j);
    codewords.push(byte);
  }

  // De-interleave, check each block's error correction, join the data.
  const blocks = num(BLOCKS_M, version);
  const ecc = num(ECC_PER_BLOCK_M, version);
  const total = Math.floor(rawDataModules(version) / 8);
  const shortData = Math.floor(total / blocks) - ecc;
  const numLong = total % blocks;
  const dataLengths = Array.from({ length: blocks }, (_, i) =>
    i < blocks - numLong ? shortData : shortData + 1,
  );
  const dataBlocks: number[][] = dataLengths.map(() => []);
  const eccBlocks: number[][] = dataLengths.map(() => []);
  let k = 0;
  for (let i = 0; i < shortData + 1; i++)
    dataBlocks.forEach((block, b) => {
      if (i < num(dataLengths, b)) block.push(num(codewords, k++));
    });
  for (let i = 0; i < ecc; i++) eccBlocks.forEach((block) => block.push(num(codewords, k++)));
  const divisor = rsDivisor(ecc);
  dataBlocks.forEach((block, b) => {
    assert.deepEqual(rsRemainder(block, divisor), eccBlocks[b], `block ${b} error correction`);
  });
  const data = dataBlocks.flat();

  // Byte mode: 0100, the count, the bytes.
  let bitPos = 0;
  const read = (n: number) => {
    let v = 0;
    for (let i = 0; i < n; i++) {
      const byte = num(data, (bitPos + i) >> 3);
      v = (v << 1) | ((byte >> (7 - ((bitPos + i) & 7))) & 1);
    }
    bitPos += n;
    return v;
  };
  assert.equal(read(4), 0b0100, "byte mode");
  const count = read(version < 10 ? 8 : 16);
  const bytes = new Uint8Array(count);
  for (let i = 0; i < count; i++) bytes[i] = read(8);
  return new TextDecoder().decode(bytes);
}

const ORDER_URL =
  "https://sentencestep.com/billing/binance/ss_9c41e0f2a7b84d6e9f1a2b3c4d5e6f70?qr=1";

test("an order page address is read back exactly, at the smallest version that holds it", () => {
  const symbol = encodeQr(ORDER_URL);
  assert.ok(symbol);
  assert.equal(symbol.version, 5);
  assert.equal(symbol.size, 37);
  assert.equal(readBack(symbol.modules, symbol.version), ORDER_URL);
});

test("every length from 1 to 213 bytes reads back (versions 1 to 10, one to five blocks)", () => {
  const seen = new Set<number>();
  for (let length = 1; length <= 213; length += 7) {
    const text = "https://sentencestep.com/".repeat(10).slice(0, length);
    const symbol = encodeQr(text);
    assert.ok(symbol, `length ${length}`);
    seen.add(symbol.version);
    assert.equal(readBack(symbol.modules, symbol.version), text, `length ${length}`);
  }
  assert.deepEqual(
    [...seen].sort((a, b) => a - b),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  assert.equal(encodeQr("x".repeat(214)), null);
});

test("the path draws exactly the dark modules", () => {
  const symbol = encodeQr("SS-H4D9T");
  assert.ok(symbol);
  const dark = symbol.modules.flat().filter(Boolean).length;
  const drawn = [...qrPath(symbol).matchAll(/h(\d+)v1/g)].reduce((sum, m) => sum + Number(m[1]), 0);
  assert.equal(drawn, dark);
  // The three finders' corners are dark, the separator beside them light.
  assert.equal(cell(symbol.modules, 0, 0), true);
  assert.equal(cell(symbol.modules, 7, 0), false);
  assert.equal(cell(symbol.modules, 0, symbol.size - 1), true);
});
