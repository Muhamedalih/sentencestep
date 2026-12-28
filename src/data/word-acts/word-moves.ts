import type { MoveName } from "@/lib/word-acts/moves";

import { LATE_MOVES } from "./moves-late";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back news street road bus train drive walk send push throw follow enter river video trip continue manage weekly",
  come: "come front station bring arrive return pull class customer waiter guest invite future event country",
  run: "run play late team foot finish fast war avoid",
  rise: "child young house morning son daughter adult boss top hope city company price full proud climb build hill mountain star history university building elevator apartment government power leader improve increase level culture religion develop",
  grow: "big great parent body expensive large tree flower knowledge education garden size nation community society experience lot amount decade",
  shrink: "small little hungry cheap short past",
  stairs:
    "high life month year often age Sunday Monday Tuesday Thursday Friday plan project job office stand college stairs require",
  jump: "take want happy birthday easy laugh pick jump joke win succeed vacation",
  bounce: "try eat boy kid town smile nice funny excited skill gift shirt weekend chance type",
  wave: "water listen hello show hand hair sea beach fish peace",
  shake:
    "feel need bad wash hate winter never question hard hurt cold problem cry loud dangerous nervous fear break warn argue noise owner",
  hit: "stop important wrong reason happen hit touch mistake cut sale discount law crime decision matter",
  heavy: "able man stay pain worker heavy carry teach desk blanket army power century",
  drop: "get put money food bag sleep place receive sit bill drop rain ground snow cash roof floor bathroom sink shelf rent appointment prison court lose reduce fail result",
  float: "free holiday baby wish travel calm air bird island paper dress wonder expect",
  spin: "world key hour again season change earth science coin language period during",
  lean: "help bed away left arm trouble suggest apologize advice case",
  swing: "door decide earn park mood luck lucky wind note clothes towel yard risk vote",
  open: "open book room window lunch box story mouth beautiful page menu fridge gate wallet accept allow",
  close: "close soon safe cover refuse secret",
  part: "different part market side library deny",
  meet: "friend family same people pay meet group brother sister neighbor husband wife meeting hold catch glad introduce member tradition",
  far: "leave long way after airport far email reach miss field describe shoe until imagine",
  tight: "keep near slow afraid promise attention",
  fade: "forget old night die empty alone sky cancel",
  appear:
    "know think find remember thing new girl idea fact whole surprised example receipt photo oven pocket cash realize present recent notice",
  focus:
    "see look understand moment today real eye face choose cat dog information subject text recognize purpose interest",
  blink: "ready phone light police sometimes hospital computer mirror glass guess situation",
  tone: "give tell mean name right good like white black red green blue head quiet dark angry main clear practice color type citizen state",
  warm: "home mother father day cook breakfast dinner summer kitchen love restaurant warm hot visit kind care sun fire enjoy coat lamp bedroom memory mind",
  write:
    "make use write learn read clean teacher student date still word letter report list check fix lesson homework test pen sentence schedule line point",
  first: "ask early before begin wall daily",
  last: "last yesterday end ago course delay later",
  swap: "next move week sell tomorrow corner card worry weather mention order reply effect form usual choice prefer",
  talk: "say call talk speak hear answer message explain busy discuss conversation chat whisper president truth",
  pulse:
    "time live minute now heart always wait health number special worried feeling shout voice while",
  nod: "work sure person school woman already please let doctor agree true believe manager possible simple thank sorry study admit seller rule consider",
  tip: "drink cup coffee tea careful fall wear sofa prepare",
  balance:
    "table chair middle Wednesday shop business cost bank account animal watch plate compare",
  sink: "Saturday hotel tired sick sad bored",
  flip: "strange repeat ticket organize solve since",
  rough: "complain cause",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  [...Object.entries(BY_MOVE), ...Object.entries(LATE_MOVES)].flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
