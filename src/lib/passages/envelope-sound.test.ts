import { test } from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";

import {
  ENVELOPE_LOUDNESS,
  ENVELOPE_SOUNDS,
  loadEnvelopeSounds,
  playEnvelopeSound,
} from "./envelope-sound";

/** The few parts of an AudioContext these sounds use; `played` keeps each file, its time and its loudness. */
function fakeContext(currentTime: number) {
  const played: { file: string; when: number; gain: number }[] = [];
  const context = {
    currentTime,
    destination: {},
    decodeAudioData: (data: unknown) => Promise.resolve(data),
    createGain: () => {
      const node = {
        level: 0,
        gain: { setValueAtTime: (value: number) => void (node.level = value) },
        connect: () => undefined,
      };
      return node;
    },
    createBufferSource: () => {
      const source = {
        buffer: "",
        to: { level: 0 },
        playbackRate: { setValueAtTime: () => undefined },
        connect: (node: { level: number }) => void (source.to = node),
        start: (when: number) =>
          void played.push({ file: source.buffer, when, gain: source.to.level }),
      };
      return source;
    },
  };
  return { context: context as unknown as BaseAudioContext, played };
}

test("every move of the envelope has a small sound file", () => {
  assert.equal(ENVELOPE_SOUNDS.length, 3);
  for (const file of ENVELOPE_SOUNDS) {
    const { size } = statSync(`public${file}`);
    assert.ok(size > 1000 && size < 40_000, `${file}: ${size} bytes`);
  }
});

test("each move plays its own file at once, at the loudness that was chosen", async (t) => {
  t.mock.method(globalThis, "fetch", (url: string) =>
    Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(url) }),
  );
  const { context, played } = fakeContext(3);
  loadEnvelopeSounds(context);
  await new Promise((done) => setTimeout(done, 10));
  playEnvelopeSound(context, "paperIn");
  playEnvelopeSound(context, "close");
  playEnvelopeSound(context, "open");
  assert.equal(ENVELOPE_LOUDNESS, 0.5);
  assert.deepEqual(played, [
    { file: "/series-envelope/paper-in.mp3", when: 3, gain: 0.5 },
    { file: "/series-envelope/close.mp3", when: 3, gain: 0.5 },
    { file: "/series-envelope/open.mp3", when: 3, gain: 0.5 },
  ]);
});

test("a sound that has not arrived is left out, not played late", () => {
  const { context, played } = fakeContext(0);
  playEnvelopeSound(context, "open");
  assert.deepEqual(played, []);
});
