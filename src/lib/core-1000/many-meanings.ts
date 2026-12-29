/**
 * Words of «الأساس» the level check never asks: each has another everyday meaning a learner may well know
 * instead of the one the list teaches ("approach": أسلوب here, يقترب to many), or its Arabic alone is not
 * plain enough. They are still taught, with their sentence. Written by hand over every word of the road, under
 * each stage's home (road-order.ts).
 */
const BY_STAGE: Readonly<Record<number, string>> = {
  1: "little free turn get close right way mean great part able",
  2: "date light back begin already still let top away season end kid",
  3: "letter hard left show check park true card bill account side cost",
  4: "kind pick miss fall field ground earth fast care return whole cover main",
  5: "subject course order watch glass sink yard note text practice sale discount page",
  6: "present state power court matter case lot point line type form manage wonder period mind while since interest chance rule past",
  7: "charge save post own sign common ancient rise raise serve share support club final appear seem edge region",
  8: "rest couple single shift fit patient apply deal relative treat model lead trade average private extra service quarter career",
  9: "record character space act match position control stage party condition perhaps indeed besides therefore anyway title role process series involve",
  10: "approach issue view minor major claim release fair reflect represent decline limit determine identify particular complete force complex domestic likely unlikely feature aspect factor significant occur sudden constant select obtain emerge",
  11: "lie pass picture dish cool sweet smart loose shut fairly direct",
  12: "guy fan pride express refer suppose award tone camp speech lady secretary",
  13: "figure object mark race strike material draw register tear unit standard senior individual raw code display fault pupil hang expose seat",
  14: "chief firm rate demand fund deposit fortune supply suspect permit attend worth hall zone site access resort session combine finance deliver",
  15: "cell chart crop phrase outline section cycle advance recall gain highlight stable extreme estimate revise burst switch conclusion copy",
  16: "union civil native youth commit engage dare aim concern link critical solid settle tend abandon smooth steady moral critical gender",
  17: "dismiss quote reckon correspond attribute regard conceive prospect reference odd objective vital theme resolve declare consult dispute exception",
  18: "commission sponsor stock capital execute tackle estate margin bargain labor allowance scheme dedicate recruit assemble transfer merchandise venture",
  19: "administration trace withdraw offense custom liberal exile rebel territory privilege retreat radical",
  20: "modest bold conscious fantasy genius intimate relief mock sensitive rage mature intelligence intellectual",
  21: "manual cure peak grain gas leak crack digest breed blend stir stiff component spark dense proportion nerve wound",
  22: "host plot review ruin exhibit dull classic script tale studio prayer accent critic version vivid edit",
  23: "march lean cabinet swallow roll toss grasp grip screw seize dash punch slap chop bitter leap fry",
  24: "multiply suspend sustain reverse overwhelming ultimate striking interval convert generate breakdown apparent overnight",
  25: "elaborate advocate conviction contemplate isolate obscure integral premise discourse constitute bias overlook invoke imperative compelling cite intuitive",
  26: "wicked scorn oblige integrity withdrawn vicious sentiment compel commend tact candid preach torment",
  27: "succession convict asset portfolio surge bulk outlet descent clause forfeit essence outrage contested norms faction incur juvenile demise",
  28: "acoustic suspension variable circulation fraction fusion acute cavity buffer fuse flourish recharge protocol elastic reap elevation spectrum interface",
  29: "coverage editorial transit articulate quarry slack crude stately succulent sprawl testament debut premises verbal gourmet exterior embark coarse",
  30: "dispense exert loom churn stray wrench provision plunge batter flick clutch scramble retain feat degrade stagger subordinate virtue pioneer elevate",
};

const NOT_ASKED = new Set(Object.values(BY_STAGE).flatMap((line) => line.split(" ")));

export function hasManyMeanings(word: string): boolean {
  return NOT_ASKED.has(word);
}

export const MANY_MEANINGS = BY_STAGE;
