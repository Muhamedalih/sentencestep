import type { MoveName } from "@/lib/word-acts/moves";

import { LATE_MOVES } from "./moves-late";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back news street road bus train drive walk send push throw follow enter river",
  come: "come front station bring arrive return pull",
  run: "run play late team foot finish fast",
  rise: "child young house morning son daughter adult boss top hope city company price full proud climb build hill mountain star",
  grow: "big great parent body expensive large tree flower",
  shrink: "small little hungry cheap short",
  stairs:
    "high life month year often age Sunday Monday Tuesday Thursday Friday plan project job office stand",
  jump: "take want happy birthday easy laugh pick jump",
  bounce: "try eat boy kid town smile nice funny excited",
  wave: "water listen hello show hand hair sea beach fish",
  shake:
    "feel need bad wash hate winter never question hard hurt cold problem cry loud dangerous nervous fear break",
  hit: "stop important wrong reason happen hit touch mistake cut",
  heavy: "able man stay pain worker heavy carry",
  drop: "get put money food bag sleep place receive sit bill drop rain ground snow",
  float: "free holiday baby wish travel calm air bird island",
  spin: "world key hour again season change earth",
  lean: "help bed away left arm trouble",
  swing: "door decide earn park mood luck lucky wind",
  open: "open book room window lunch box story mouth beautiful",
  close: "close soon safe cover",
  part: "different part market side",
  meet: "friend family same people pay meet group brother sister neighbor husband wife meeting hold catch glad",
  far: "leave long way after airport far email reach miss field",
  tight: "keep near slow afraid",
  fade: "forget old night die empty alone sky",
  appear: "know think find remember thing new girl idea fact whole surprised",
  focus: "see look understand moment today real eye face choose cat dog",
  blink: "ready phone light police sometimes hospital computer",
  tone: "give tell mean name right good like white black red green blue head quiet dark angry main clear",
  warm: "home mother father day cook breakfast dinner summer kitchen love restaurant warm hot visit kind care sun fire enjoy",
  write:
    "make use write learn read clean teacher student date still word letter report list check fix",
  first: "ask early before begin",
  last: "last yesterday end ago",
  swap: "next move week sell tomorrow corner card worry weather",
  talk: "say call talk speak hear answer message explain busy",
  pulse: "time live minute now heart always wait health number special worried feeling",
  nod: "work sure person school woman already please let doctor agree true believe manager possible simple thank sorry",
  tip: "drink cup coffee tea careful fall",
  balance: "table chair middle Wednesday shop business cost bank account animal",
  sink: "Saturday hotel tired sick sad bored",
  flip: "strange",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  [...Object.entries(BY_MOVE), ...Object.entries(LATE_MOVES)].flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
