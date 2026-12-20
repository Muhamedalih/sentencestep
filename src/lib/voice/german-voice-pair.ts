/**
 * Word Lists topics spoken by two people: every German topic, and the English topics of the fourth
 * expansion (src/data/word-lists/expansion-4.ts). German Word Lists are spoken by two people, a woman and a man, each word by ONE of them: in a topic's
 * words (by their order) the 1st, 3rd, 5th... are the woman's and the 2nd, 4th... the man's, so a round of
 * four consecutive words has two of each. The topic's own voice (word_groups.voice_id) is the woman; this
 * module names the man who goes with her. Both are studio voices made on the owner's PC
 * (scripts/voice-studio, whose `words:<id>~f` / `~m` halves use the same rule). The English pair are two
 * American ElevenLabs voices, Matilda and Brian, with the same turn-taking.
 */
export const GERMAN_FEMALE_VOICE_ID = "voicestudio-8a6b1085";
export const GERMAN_MALE_VOICE_ID = "voicestudio-29633a7a";

/** The English pair (ElevenLabs, American): Matilda and Brian. */
export const ENGLISH_FEMALE_VOICE_ID = "elevenlabs-xrexe9ykig1wjnnlvkgx";
export const ENGLISH_MALE_VOICE_ID = "elevenlabs-npczcjzi2devnbz1zqrb";

/** The woman's voice (the topic's own) -> the man's that goes with it. */
const PAIRS = new Map<string, string>([
  [GERMAN_FEMALE_VOICE_ID, GERMAN_MALE_VOICE_ID],
  [ENGLISH_FEMALE_VOICE_ID, ENGLISH_MALE_VOICE_ID],
]);

/** The man's voice that pairs with this voice, or null when the voice has no pair (a topic with one voice). */
export function secondVoiceFor(voiceId: string | null | undefined): string | null {
  return (voiceId && PAIRS.get(voiceId)) || null;
}

/**
 * The voice that speaks the word at this position (0-based, by the word's order in its topic): for a topic
 * with a pair the woman on even positions and the man on odd ones; for any other voice, that voice.
 */
export function voiceForWordAt(
  topicVoiceId: string | null | undefined,
  position: number,
): string | null {
  if (!topicVoiceId) return null;
  const second = secondVoiceFor(topicVoiceId);
  return second && position % 2 === 1 ? second : topicVoiceId;
}

/**
 * «الأساس» (permission core1000): two clear teaching voices (ElevenLabs, American), Claire and Max. Unlike
 * the pairs above, EVERY word is spoken by both: the topic's own voice (the woman) on the steps that show
 * the word, the man on the question steps (see stepVoiceFor), so a learner hears each word twice.
 */
export const CORE_FEMALE_VOICE_ID = "elevenlabs-umwdc76numbsgtudno3p";
export const CORE_MALE_VOICE_ID = "elevenlabs-gfpl8yo74is0w6cpuwwt";

const STEP_PAIRS = new Map<string, string>([[CORE_FEMALE_VOICE_ID, CORE_MALE_VOICE_ID]]);

/** The voice of a topic's question steps (the meaning and the hearing test), or null when the topic has one voice for every step. */
export function stepVoiceFor(voiceId: string | null | undefined): string | null {
  return (voiceId && STEP_PAIRS.get(voiceId)) || null;
}
