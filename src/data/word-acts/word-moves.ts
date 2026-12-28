import type { MoveName } from "@/lib/word-acts/moves";

import { LATE_MOVES } from "./moves-late";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back news street road bus train drive walk send push throw follow enter river video trip continue manage weekly truck ship bike distance length shift lead quit",
  come: "come front station bring arrive return pull class customer waiter guest invite future event country serve provide relative stranger client hire apply colleague",
  run: "run play late team foot finish fast war avoid fight",
  rise: "child young house morning son daughter adult boss top hope city company price full proud climb build hill mountain star history university building elevator apartment government power leader improve increase level culture religion develop rise raise appear grow internet hundred million height average double salary success promote product clinic career marriage",
  grow: "big great parent body expensive large tree flower knowledge education garden size nation community society experience lot amount decade become rich thousand birth born wedding",
  shrink: "small little hungry cheap short past disappear poor diet quarter single",
  stairs:
    "high life month year often age Sunday Monday Tuesday Thursday Friday plan project job office stand college stairs require tower effort",
  jump: "take want happy birthday easy laugh pick jump joke win succeed vacation strong surprise goal exercise",
  bounce:
    "try eat boy kid town smile nice funny excited skill gift shirt weekend chance type club gym popular button tool couple count fit",
  wave: "water listen hello show hand hair sea beach fish peace sound flag boat breathe crowd",
  shake:
    "feel need bad wash hate winter never question hard hurt cold problem cry loud dangerous nervous fear break warn argue noise owner brave screen fever interview deal",
  hit: "stop important wrong reason happen hit touch mistake cut sale discount law crime decision matter machine kill enemy blame injury",
  heavy:
    "able man stay pain worker heavy carry teach desk blanket army power century engine weak factory weigh weight funeral",
  drop: "get put money food bag sleep place receive sit bill drop rain ground snow cash roof floor bathroom sink shelf rent appointment prison court lose reduce fail result delete attack edge dozen dollar extra blood rest",
  float:
    "free holiday baby wish travel calm air bird island paper dress wonder expect plane bridge favorite retire",
  spin: "world key hour again season change earth science coin language period during system direction technology industry",
  lean: "help bed away left arm trouble suggest apologize advice case useful trust duty",
  swing: "door decide earn park mood luck lucky wind note clothes towel yard risk vote sign cinema",
  open: "open book room window lunch box story mouth beautiful page menu fridge gate wallet accept allow map file program theater private wake",
  close: "close soon safe cover refuse secret password protect hug marry",
  part: "different part market side library deny border area divide half piece",
  meet: "friend family same people pay meet group brother sister neighbor husband wife meeting hold catch glad introduce member tradition connect support partner pair together kiss",
  far: "leave long way after airport far email reach miss field describe shoe until imagine region museum",
  tight: "keep near slow afraid promise attention remain patient neck",
  fade: "forget old night die empty alone sky cancel ancient hide",
  appear:
    "know think find remember thing new girl idea fact whole surprised example receipt photo oven pocket cash realize present recent notice percent skin model",
  focus:
    "see look understand moment today real eye face choose cat dog information subject text recognize purpose interest camera center pill task tooth nose",
  blink:
    "ready phone light police sometimes hospital computer mirror glass guess situation battery electricity famous seem",
  tone: "give tell mean name right good like white black red green blue head quiet dark angry main clear practice color type citizen state natural fill common app modern",
  warm: "home mother father day cook breakfast dinner summer kitchen love restaurant warm hot visit kind care sun fire enjoy coat lamp bedroom memory mind energy perfect farm own human",
  write:
    "make use write learn read clean teacher student date still word letter report list check fix lesson homework test pen sentence schedule line point post data address employee",
  first: "ask early before begin wall daily local village include bone",
  last: "last yesterday end ago course delay later final",
  swap: "next move week sell tomorrow corner card worry weather mention order reply effect form usual choice prefer borrow lend spend",
  talk: "say call talk speak hear answer message explain busy discuss conversation chat whisper president truth polite honest ear cough",
  pulse:
    "time live minute now heart always wait health number special worried feeling shout voice while charge healthy nurse service",
  nod: "work sure person school woman already please let doctor agree true believe manager possible simple thank sorry study admit seller rule consider correct available offer respect staff treat",
  tip: "drink cup coffee tea careful fall wear sofa prepare add medicine",
  balance:
    "table chair middle Wednesday shop business cost bank account animal watch plate compare normal total measure relationship",
  sink: "Saturday hotel tired sick sad bored necessary illness stomach",
  flip: "strange repeat ticket organize solve since search save share trade contract",
  rough: "complain cause rude serious waste",
  down: "depth death",
  back: "heal recover forgive",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  [...Object.entries(BY_MOVE), ...Object.entries(LATE_MOVES)].flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
