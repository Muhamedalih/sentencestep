import type { MoveName } from "@/lib/word-acts/moves";

import { LATE_MOVES } from "./moves-late";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back news street road bus train drive walk send",
  come: "come front station",
  run: "run play late team foot finish",
  rise: "child young house morning son daughter adult boss top hope city company price",
  grow: "big great parent body expensive",
  shrink: "small little hungry cheap",
  stairs:
    "high life month year often age Sunday Monday Tuesday Thursday Friday plan project job office",
  jump: "take want happy birthday easy laugh",
  bounce: "try eat boy kid town smile",
  wave: "water listen hello show hand hair",
  shake: "feel need bad wash hate winter never question hard hurt cold problem cry",
  hit: "stop important wrong reason happen",
  heavy: "able man stay pain worker",
  drop: "get put money food bag sleep place receive sit bill",
  float: "free holiday baby wish travel",
  spin: "world key hour again season change",
  lean: "help bed away left arm",
  swing: "door decide earn park",
  open: "open book room window lunch box story mouth",
  close: "close soon",
  part: "different part market side",
  meet: "friend family same people pay meet group brother sister neighbor husband wife meeting",
  far: "leave long way after airport far email",
  tight: "keep near",
  fade: "forget old night die",
  appear: "know think find remember thing new girl idea fact",
  focus: "see look understand moment today real eye face choose",
  blink: "ready phone light police sometimes hospital computer",
  tone: "give tell mean name right good like white black red green blue head",
  warm: "home mother father day cook breakfast dinner summer kitchen love restaurant warm hot visit",
  write: "make use write learn read clean teacher student date still word letter report list check",
  first: "ask early before begin",
  last: "last yesterday end ago",
  swap: "next move week sell tomorrow corner card",
  talk: "say call talk speak hear answer message explain",
  pulse: "time live minute now heart always wait health number",
  nod: "work sure person school woman already please let doctor agree true believe manager",
  tip: "drink cup coffee tea",
  balance: "table chair middle Wednesday shop business cost bank account",
  sink: "Saturday hotel tired sick",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  [...Object.entries(BY_MOVE), ...Object.entries(LATE_MOVES)].flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
