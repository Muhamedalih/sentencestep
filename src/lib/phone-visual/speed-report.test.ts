import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { SPEED_DAYS, readSpeedReport } from "./speed-report";
import { sealSpeed, speedSealed } from "./speed-seal";

describe("the speed report of an Admin's phone", () => {
  it("keeps numbers and short texts, and nothing that is not plain data", () => {
    const report = readSpeedReport(
      JSON.stringify({ taps: [{ to: "/learn/video", first: 412.3456 }], long: "x".repeat(900) }),
    );
    assert.deepEqual(report?.taps, [{ to: "/learn/video", first: 412.3 }]);
    assert.equal((report?.long as string).length, 200);
  });

  it("keeps what made the phone busy during a tap, its deepest part", () => {
    const taps = [{ busy: { worst: [{ why: ["31ms click"] }] } }];
    assert.deepEqual(readSpeedReport(JSON.stringify({ taps })), { taps });
  });

  it("cuts what is too deep or too long", () => {
    const deep = readSpeedReport(`${'{"a":'.repeat(12)}1${"}".repeat(12)}`);
    assert.equal(JSON.stringify(deep).match(/"a"/g)?.length, 8);
    const many = readSpeedReport(JSON.stringify({ list: Array.from({ length: 500 }, () => 1) }));
    assert.equal((many?.list as unknown[]).length, 60);
  });

  it("refuses what is not a report", () => {
    for (const text of [null, "", "not json", "[1]", "3", "null"])
      assert.equal(readSpeedReport(text), null);
  });
});

describe("the seal that marks the phone", () => {
  const now = 1_800_000_000_000;

  it("is good for its days and no longer", () => {
    const seal = sealSpeed(now, "secret");
    assert.equal(speedSealed(seal, now, "secret"), true);
    assert.equal(speedSealed(seal, now + SPEED_DAYS * 86_400_000 + 1, "secret"), false);
  });

  it("cannot be made by hand", () => {
    const seal = sealSpeed(now, "secret")!;
    const later = `${now + 99 * 86_400_000}.${seal.split(".")[1]}`;
    for (const value of [later, `${now + 5}.`, "x", "", null, undefined])
      assert.equal(speedSealed(value, now, "secret"), false);
    assert.equal(speedSealed(seal, now, "another secret"), false);
    assert.equal(speedSealed(seal, now, undefined), false);
    assert.equal(sealSpeed(now, undefined), null);
  });
});
