import type { JumpQuestion, JumpSize } from "./types";

/** What a jump asks, in order (permission wordsJumps): apart, so its first page can say it before it loads. */
export type JumpKind = JumpQuestion["kind"];

const KIND_OF: Readonly<Record<string, JumpKind>> = {
  m: "meaning",
  r: "translate",
  l: "listen",
  g: "grammar",
  c: "gap",
  w: "write",
  t: "tiles",
  b: "match",
  s: "speak",
};

/** The kinds in the order they are asked: a choice first, a written one last. */
export const JUMP_PLAN: Readonly<Record<JumpSize, string>> = {
  15: "mblcgtwrcgltcsw",
  20: "mblcgtrcwgmltcgrtwsw",
};

/** `speech`: the learner's microphone may be used; without it a word is written in place of reading aloud. */
export function kindsOf(size: JumpSize, speech: boolean): JumpKind[] {
  return [...JUMP_PLAN[size]].map((letter) => {
    const kind = KIND_OF[letter]!;
    return kind === "speak" && !speech ? "gap" : kind;
  });
}
