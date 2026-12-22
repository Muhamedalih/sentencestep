/**
 * The grammar stops of the phone's words map (permission wordStops), by topic: stop n (from 1) stands after
 * part 2n of the topic, so a topic of seven parts has three. The content (content-1/2/3.ts) stays on the
 * server; the map is sent only each stop's rule id and title (mapStopsByTopic).
 */

import { ruleById } from "@/lib/daily-rule/levels";
import { preparedNarratorAt, preparedVoiceIdOf } from "@/lib/daily-rule/prepared-voice";

import { STOPS_1 } from "./content-1";
import { STOPS_2 } from "./content-2";
import { STOPS_3 } from "./content-3";
import { stopKey } from "./local";
import type { StopQuestion, WordStop } from "./types";

/** A stop after every this many parts. */
export const PARTS_PER_STOP = 2;

export const WORD_STOPS: Readonly<Record<string, readonly WordStop[]>> = {
  ...STOPS_1,
  ...STOPS_2,
  ...STOPS_3,
};

/** Stop `n` (from 1) of a topic, or undefined. */
export function wordStopAt(topicId: string, n: number): WordStop | undefined {
  if (!Number.isInteger(n) || n < 1) return undefined;
  return WORD_STOPS[topicId]?.[n - 1];
}

/** The part a stop stands after. */
export const partBeforeStop = (n: number) => n * PARTS_PER_STOP;

/** What the map needs of a stop. */
export interface MapWordStop {
  ruleId: string;
  title: string;
}

/** The stops of the given topics, by topic id: rule id and title only. */
export function mapStopsByTopic(topicIds: readonly string[]): Record<string, MapWordStop[]> {
  const out: Record<string, MapWordStop[]> = {};
  for (const id of topicIds) {
    const stops = WORD_STOPS[id];
    if (!stops) continue;
    out[id] = stops.map((stop) => ({
      ruleId: stop.ruleId,
      title: ruleById(stop.ruleId)?.title ?? stop.ruleId,
    }));
  }
  return out;
}

/** Each stop's first example with its marks, by stop (stopKey): the laptop's guide shows it (permission wordsDesk). */
export function stopExamplesByKey(topicIds: readonly string[]): Record<string, string> {
  return Object.fromEntries(
    topicIds.flatMap((id) =>
      (WORD_STOPS[id] ?? []).map((stop, index) => [stopKey(id, index + 1), stop.examples[0].en]),
    ),
  );
}

/** A sentence as it is read aloud: without the marks of the part to look at and of the topic's words. */
export const plainSentence = (text: string) =>
  text
    .replace(/[[\]{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** A question's sentence with its answer in the blank. */
export const answeredSentence = (question: StopQuestion) =>
  plainSentence(question.en.replace("___", question.answer));

/**
 * The five sentences of a stop that have sound, in order (the two examples, then the three questions with
 * their answers), each with the voice that reads it: as for the rules' prepared sentences, the Stories
 * narrator reads the 1st, 3rd and 5th, Emma the 2nd and 4th.
 */
/** The voice that reads every stop sentence the ElevenLabs voice has not recorded yet (free, Emma). */
export const STOP_FALLBACK_VOICE_ID = preparedVoiceIdOf("free");

export function stopSentences(stop: WordStop): { text: string; voiceId: string }[] {
  return [
    ...stop.examples.map((example) => plainSentence(example.en)),
    ...stop.questions.map(answeredSentence),
  ].map((text, index) => ({ text, voiceId: preparedVoiceIdOf(preparedNarratorAt(index)) }));
}

/**
 * The «stop=<topic>:<n>» of the rule page and its practice (opened from a grammar stop): that stop, only when
 * it teaches this rule, with the way back to it. Anything else is ignored.
 */
export function wordStopFromParam(
  param: string | undefined,
  ruleId: string,
): { href: string; param: string } | null {
  const match = /^([a-z0-9-]{1,60}):([1-9])$/.exec(param ?? "");
  if (!match) return null;
  const [, topicId, n] = match;
  const stop = wordStopAt(topicId!, Number(n));
  if (!stop || stop.ruleId !== ruleId) return null;
  return { href: `/learn/word-lists/${topicId}/stop/${n}`, param: `${topicId}:${n}` };
}
