import type { MoveName } from "@/lib/word-acts/moves";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn",
  come: "come",
  run: "run play late",
  rise: "child young house",
  grow: "big great",
  shrink: "small little",
  stairs: "high life month year",
  jump: "take want happy",
  bounce: "try",
  wave: "water listen",
  shake: "feel need bad",
  hit: "stop important wrong",
  heavy: "able man",
  drop: "get put money",
  float: "free",
  spin: "world",
  lean: "help",
  swing: "door",
  open: "open book room",
  close: "close",
  part: "different part",
  meet: "friend family same people",
  far: "leave long way",
  tight: "keep",
  fade: "forget old",
  appear: "know think find remember thing new",
  focus: "see look understand",
  blink: "ready phone",
  tone: "give tell mean name right good",
  warm: "home mother father day",
  write: "make use write learn read",
  first: "ask early",
  last: "last",
  swap: "next move week",
  talk: "say call talk speak hear",
  pulse: "time live",
  nod: "work sure person school woman",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  Object.entries(BY_MOVE).flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
