/**
 * Words of «الأساس» the level check never asks: each has another everyday meaning a learner may well know
 * instead of the one the list teaches ("approach": أسلوب here, يقترب to many), or its Arabic alone is not
 * plain enough. They are still taught, with their sentence. Written by hand over the 1,000 words.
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
};

const NOT_ASKED = new Set(Object.values(BY_STAGE).flatMap((line) => line.split(" ")));

export function hasManyMeanings(word: string): boolean {
  return NOT_ASKED.has(word);
}

export const MANY_MEANINGS = BY_STAGE;
