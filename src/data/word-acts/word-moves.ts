import type { MoveName } from "@/lib/word-acts/moves";

import { LATE_MOVES } from "./moves-late";

/**
 * How each word's letters act out its meaning (see moves.ts), grouped by move. A word that is not here
 * gets one of a few calm moves.
 */
const BY_MOVE: Partial<Record<MoveName, string>> = {
  go: "go car start turn buy back news street road bus train drive walk send push throw follow enter river video trip continue manage weekly truck ship bike distance length shift lead quit quickly process step abroad release domestic pass cross direct dad tour frequent participant supply vehicle transport explore rewrite electronic loss proceed pursue aim worthwhile afterwards precisely",
  come: "come front station bring arrive return pull class customer waiter guest invite future event country serve provide relative stranger client hire apply colleague finally instead join source obtain gather eventually guy visitor greet mail attract assistant deliver retail recall participate section insect creature volunteer mayor anticipate consult declare",
  run: "run play late team foot finish fast war avoid fight rush hurry hero speed race quick active criminal robot electric compete competitive straightforward nevertheless",
  rise: "child young house morning son daughter adult boss top hope city company price full proud climb build hill mountain star history university building elevator apartment government power leader improve increase level culture religion develop rise raise appear grow internet hundred million height average double salary success promote product clinic career marriage create value progress upstairs concert achieve establish emerge growth income budget contribute collect cake highly easily engineer winner camp ceremony award rescue facility senior royal champion firm fund upper resort site qualify calculate predict publish chart category essay literature advance trend development breath adjust independence overcome strength accomplish evaluate derive superior furthermore altogether",
  grow: "big great parent body expensive large tree flower knowledge education garden size nation community society experience lot amount decade become rich thousand birth born wedding nature stage population economy major wide pride praise satisfy invest acquire entire improvement fortune finance rate estimate vocabulary crop biology extend gain rapidly agriculture huge remarkable majority generation importance exaggerate expectation significantly dimension",
  shrink:
    "small little hungry cheap short past disappear poor diet quarter single minor limit tiny complaint brief consume summarize simplify relatively minority narrow",
  stairs:
    "high life month year often age Sunday Monday Tuesday Thursday Friday plan project job office stand college stairs require tower effort series basic twice farmer adventure storage outline logic technique decrease steady empire determination moreover",
  jump: "take want happy birthday easy laugh pick jump joke win succeed vacation strong surprise goal exercise immediately sport react sudden surprising escape shock scare fantastic performance childhood excitement innocent recovery motivate insight somehow",
  bounce:
    "try eat boy kid town smile nice funny excited skill gift shirt weekend chance type club gym popular button tool couple count fit player celebrate positive encourage fun toy kick fan comedy celebration joy advertisement entertain ride laughter talent phrase youth pointless regardless",
  wave: "water listen hello show hand hair sea beach fish peace sound flag boat breathe crowd dance festival freedom climate perform act reflect international national physical surface rope string teenager musician entertainment radio swim supporter pupil dealer coast neighborhood demonstrate heat nuclear valley vast cultural perceive",
  shake:
    "feel need bad wash hate winter never question hard hurt cold problem cry loud dangerous nervous fear break warn argue noise owner brave screen fever interview deal suddenly party crisis shake impossible soldier frighten crash ice remind injure false illegal alarm disease suffer confusion critical odd controversy confess",
  hit: "stop important wrong reason happen hit touch mistake cut sale discount law crime decision matter machine kill enemy blame injury judge ball occur force knock destroy stone bother disturb target strike safety guilty entry coal muscle severe massive military commit precise contradict dispute",
  heavy:
    "able man stay pain worker heavy carry teach desk blanket army power century engine weak factory weigh weight funeral slowly negative tax load drag thick metal pile battle competition wealth district rock largely considerable struggle solid assumption emphasis",
  drop: "get put money food bag sleep place receive sit bill drop rain ground snow cash roof floor bathroom sink shelf rent appointment prison court lose reduce fail result delete attack edge dozen dollar extra blood rest downstairs record decline significant lie bottom king prize mark locate feed contribution operate fee location appoint reduction physics discovery abandon settle attribute sensible phenomenon",
  float:
    "free holiday baby wish travel calm air bird island paper dress wonder expect plane bridge favorite retire space environment emotional cloud smoke dust scientist dream mystery luxury tourism port symbol desert imagination possibility smooth conceive notion bizarre",
  spin: "world key hour again season change earth science coin language period during system direction technology industry invent produce mix film global efficient complex circle clock expert motor cycle scientific cell frequently typical relation rational reckon circumstance",
  lean: "help bed away left arm trouble suggest apologize advice case useful trust duty anyway therefore attitude flat spread drama style fashion commercial persuade philosophy rely tend tendency elderly prospect weird",
  swing:
    "door decide earn park mood luck lucky wind note clothes towel yard risk vote sign cinema perhaps depend despite control approach likely confusing loose chain hopefully doubt suppose hang possession steal balance hesitate uncertainty dilemma objective",
  open: "open book room window lunch box story mouth beautiful page menu fridge gate wallet accept allow map file program theater private wake article magazine newspaper feature hole actor magic scene display material presentation equipment registration entrance invitation define definition council specify essentially",
  close:
    "close soon safe cover refuse secret password protect hug marry contain involve ensure personal shut lock pack trap preserve protection assist guard jail defense defend concentrate conclusion conservative ignore assessment coherent",
  part: "different part market side library deny border area divide half piece separate independent department thin confuse distribute tear attend classify distinguish civil differ regional fundamental literally",
  meet: "friend family same people pay meet group brother sister neighbor husband wife meeting hold catch glad introduce member tradition connect support partner pair together kiss belong audience besides social committee mostly row wonderful unit friendship operation arrange deposit adopt convince entirely union interact link connection resolve endorse correspond",
  far: "leave long way after airport far email reach miss field describe shoe until imagine region museum outside remove foreign rarely debate producer northern southern movement alternative",
  tight:
    "keep near slow afraid promise attention remain patient neck nearby position almost similar appropriate suitable prevent responsible obvious tight upset attach charity insurance arrest sample oppose necessarily",
  fade: "forget old night die empty alone sky cancel ancient hide affect shadow inform pause absolute silent pale silence absence financial expense hall eliminate vague dismiss beneficial",
  appear:
    "know think find remember thing new girl idea fact whole surprised example receipt photo oven pocket cash realize present recent notice percent skin model discover character theory exist planet identify indicate picture item officer description incident announce image reveal beauty presence permit weapon diagram format grammar clue potential reality historical deduce presumably implication",
  focus:
    "see look understand moment today real eye face choose cat dog information subject text recognize purpose interest camera center pill task tooth nose exactly examine research detail observe evidence focus particular determine select specific clearly carefully reporter specialist refer murder object proof seek individual researcher management inner suspect judgment analyze examination cancer specialize mathematics unique accurate central rare intention concern probability investigate crucial scope specifically",
  blink:
    "ready phone light police sometimes hospital computer mirror glass guess situation battery electricity famous seem probably aware pretend smart topic survive code figure unknown security zone access brain extreme extraordinary engage misleading exception",
  tone: "give tell mean name right good like white black red green blue head quiet dark angry main clear practice color type citizen state natural fill common app modern condition various shape dirty cool bottle dish impress occasion expression tone status golden pure impression valuable castle guarantee comparison preference influence characteristic interpretation theme similarly",
  warm: "home mother father day cook breakfast dinner summer kitchen love restaurant warm hot visit kind care sun fire enjoy coat lamp bedroom memory mind energy perfect farm own human art painting quality essential interesting familiar general effective burn fresh sweet comfortable gentle bright mom pleasure happiness express lovely expose romantic shelter passion native moral traditional regard assure harmful",
  write:
    "make use write learn read clean teacher student date still word letter report list check fix lesson homework test pen sentence schedule line point post data address employee design title policy issue original writer lawyer artist survey register draw profession designer session prisoner revise document highlight gender assess evaluation quote reference",
  first:
    "ask early before begin wall daily local village include bone responsibility factor simply politician contest leadership agenda paragraph principle representative governor priority initially primarily",
  last: "last yesterday end ago course delay later final complete conclude completely nearly excellent additional combine summary satisfaction ultimately consequently",
  swap: "next move week sell tomorrow corner card worry weather mention order reply effect form usual choice prefer borrow lend spend game adapt totally propose variety mutual consumer buyer owe meanwhile",
  talk: "say call talk speak hear answer message explain busy discuss conversation chat whisper president truth polite honest ear cough actually author sing opinion claim campaign political secretary speech discussion response request chief protest accuse advertise educate constantly reputation practical clarify contradiction",
  pulse:
    "time live minute now heart always wait health number special worried feeling shout voice while charge healthy nurse service benefit especially song music mental constant impressive powerful truly seriously currently appreciate contact danger victim regular attractive alive routine demand burst stable belief vital analogy",
  nod: "work sure person school woman already please let doctor agree true believe manager possible simple thank sorry study admit seller rule consider correct available offer respect staff treat certainly indeed behave prove official legal professional represent assume behavior election institution organization agency definitely absolutely handle generally lady suggestion explanation taste approve acceptable gentleman capable permission confirm ordinary religious sufficient commitment wisdom deserve recommendation adequate ideal accordingly",
  tip: "drink cup coffee tea careful fall wear sofa prepare add medicine maybe unlikely bowl silly raw chemistry collapse mess resist weakness inevitable ridiculous absurd",
  balance:
    "table chair middle Wednesday shop business cost bank account animal watch plate compare normal total measure relationship match advantage otherwise fair equal reasonable maintain fairly slightly statement standard arrangement ability justice intend somewhat",
  sink: "Saturday hotel tired sick sad bored necessary illness stomach temporary lazy unfortunately awful disaster bury fault failure dare inadequate",
  flip: "strange repeat ticket organize solve since search save share trade contract method role episode view aspect properly crazy trick unusual worth switch copy introduction dramatic initial likewise viewpoint",
  rough:
    "complain cause rude serious waste permanent ugly wild wood extremely scream terrible rough strict threat",
  down: "depth death dig bend pour criticize seat unemployment economic poverty seldom",
  back: "heal recover forgive respond replace previous relax opposite recently regret previously objection",
};

export const WORD_MOVES: ReadonlyMap<string, MoveName> = new Map(
  [...Object.entries(BY_MOVE), ...Object.entries(LATE_MOVES)].flatMap(([move, words]) =>
    words.split(" ").map((word) => [word, move as MoveName] as const),
  ),
);
