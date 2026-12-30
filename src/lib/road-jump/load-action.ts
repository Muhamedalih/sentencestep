"use server";

import { unstable_cache } from "next/cache";

import { LONG_ROAD } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { sentenceClips } from "@/lib/level-test/sentence-clips";
import { CORE_FEMALE_VOICE_ID } from "@/lib/voice/german-voice-pair";
import { lookupCachedWordAudioUrls } from "@/lib/voice/voice-audio";

import { bankOf } from "./bank";
import { makeJump, type JumpSet } from "./questions";

/** A stage's recorded words and sentences (text -> address), by its home, read once an hour for everyone. */
const readStageClips = unstable_cache(
  async (home: number): Promise<Record<string, string>> => {
    const stage = LONG_ROAD.stages.find((one) => one.home === home)!;
    const [ofWords, ofSentences] = await Promise.all([
      lookupCachedWordAudioUrls(
        new Map(stage.words.map((one) => [one.word, one.word])),
        CORE_FEMALE_VOICE_ID,
      ),
      sentenceClips([
        ...bankOf(stage).tiles.map(([sentence]) => sentence),
        ...bankOf(stage).grammar.map(([sentence, right]) => sentence.replace("___", right)),
      ]),
    ]);
    return { ...ofWords, ...ofSentences };
  },
  ["road-jump-clips-v3"],
  { revalidate: 3600 },
);

export interface LoadedJump extends JumpSet {
  /** What is said in these questions, recorded: text -> address. What is missing is read by the device. */
  clips: Record<string, string>;
}

/** The questions of a jump over these stages (permission wordsJumps), or null when they cannot be made. */
export async function loadJumpAction(request: {
  from: number;
  to: number;
  speech: boolean;
  avoid: string[];
}): Promise<LoadedJump | null> {
  const { from, to, speech, avoid } = request;
  const { rollouts } = await getEffectiveFeatures();
  if (!rollouts.wordsJumps) return null;
  const road = await getWordsRoad();
  if (![from, to].every((n) => Number.isInteger(n) && n >= 1 && n <= road.last) || to < from)
    return null;
  const made = makeJump(
    {
      from,
      to,
      size: to > from ? 20 : 15,
      seed: crypto.randomUUID(),
      speech: speech === true,
      avoid: new Set(
        (Array.isArray(avoid) ? avoid : []).filter((id) => typeof id === "string").slice(-600),
      ),
    },
    road,
  );
  const clips: Record<string, string> = {};
  try {
    const stages = road.stages.slice(from - 1, to);
    Object.assign(clips, ...(await Promise.all(stages.map(({ home }) => readStageClips(home)))));
  } catch (error) {
    console.error("[road-jump] reading the clips failed", error);
  }
  return { ...made, clips };
}
