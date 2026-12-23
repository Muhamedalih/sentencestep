"use client";

import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useAudioClip } from "@/hooks/use-audio-clip";
import { useSpeech } from "@/hooks/use-speech";

/**
 * Plays a sentence already typed again, in the lesson's own voice: its own clip when it has one, else the
 * lesson's voice (resolved when the sentence first played, so a cache hit), else the browser's speech.
 * Never makes or changes any audio.
 */
export function useSentenceReplay(resolvedVoiceId?: string | null) {
  const { speakSentence } = useSpeech();
  const { resolveAudio } = usePronunciationSettings();
  const clip = useAudioClip(undefined, { shared: true });
  return async (sentence: { id: string; text: string; audioUrl?: string | null }) => {
    if (sentence.audioUrl) {
      clip.play(sentence.audioUrl);
      return;
    }
    if (resolvedVoiceId) {
      const url = await resolveAudio({
        contentType: "sentence",
        contentId: sentence.id,
        voiceId: resolvedVoiceId,
      });
      if (url) {
        clip.play(url);
        return;
      }
    }
    speakSentence(sentence.text);
  };
}
