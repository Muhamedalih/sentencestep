import type { MoveName } from "@/lib/word-acts/moves";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back",
  come: "come front",
  run: "run play late team",
  rise: "child young house morning son daughter adult boss top",
  grow: "big great parent",
  shrink: "small little",
  stairs: "high life month year often age Sunday Monday Tuesday Thursday Friday",
  jump: "take want happy birthday",
  bounce: "try eat boy kid",
  wave: "water listen hello",
  shake: "feel need bad wash hate winter never",
  hit: "stop important wrong",
  heavy: "able man stay",
  drop: "get put money food bag sleep",
  float: "free holiday baby",
  spin: "world key hour again season",
  lean: "help bed away",
  swing: "door",
  open: "open book room window lunch box",
  close: "close soon",
  part: "different part",
  meet: "friend family same people pay meet group brother sister neighbor husband wife",
  far: "leave long way after",
  tight: "keep",
  fade: "forget old night",
  appear: "know think find remember thing new girl",
  focus: "see look understand moment today",
  blink: "ready phone light police sometimes",
  tone: "give tell mean name right good like white black red green blue",
  warm: "home mother father day cook breakfast dinner summer kitchen love",
  write: "make use write learn read clean teacher student date still",
  first: "ask early before begin",
  last: "last yesterday end ago",
  swap: "next move week sell tomorrow",
  talk: "say call talk speak hear",
  pulse: "time live minute now heart always wait",
  nod: "work sure person school woman already please let doctor",
  tip: "drink cup coffee tea",
  balance: "table chair middle Wednesday",
  sink: "Saturday",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  Object.entries(BY_MOVE).flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
