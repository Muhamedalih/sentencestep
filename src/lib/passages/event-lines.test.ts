import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { dealEventLines, pickEventLines } from "./event-lines";

function sentence(order: number, en: string) {
  return { id: `s${order}`, order, speaker: null, en, ar: "", audioUrl: null };
}

function section(order: number, sentences: ReturnType<typeof sentence>[]) {
  return { id: `p${order}`, order, title: "", titleAr: "", sentences, questions: [] };
}

const long = (n: number) => `This is the sentence number ${n} of the episode.`;

describe("pickEventLines", () => {
  it("takes one readable line from each quarter, in reading order across sections", () => {
    // Sections given out of order, and sentences inside them out of order.
    const passage = {
      sections: [
        section(2, [
          sentence(6, long(6)),
          sentence(5, long(5)),
          sentence(7, long(7)),
          sentence(8, long(8)),
        ]),
        section(1, [
          sentence(2, long(2)),
          sentence(1, long(1)),
          sentence(3, "Too short."),
          sentence(4, long(4)),
        ]),
      ],
    };
    const lines = pickEventLines(passage);
    assert.ok(lines);
    assert.deepEqual(
      lines.map((line) => line.id),
      ["s1", "s4", "s6", "s8"],
    );
    assert.deepEqual(
      lines.map((line) => line.rank),
      [0, 1, 2, 3],
    );
  });

  it("gives nothing when the episode has fewer than four readable lines", () => {
    const passage = {
      sections: [
        section(1, [
          sentence(1, long(1)),
          sentence(2, "Short."),
          sentence(3, long(3)),
          sentence(4, long(4)),
        ]),
      ],
    };
    assert.equal(pickEventLines(passage), null);
  });
});

describe("dealEventLines", () => {
  it("starts no line in its own place", () => {
    const lines = [0, 1, 2, 3].map((rank) => ({ id: String(rank), rank, en: "" }));
    const dealt = dealEventLines(lines);
    assert.equal(dealt.length, 4);
    dealt.forEach((line, index) => assert.notEqual(line.rank, index));
  });
});
