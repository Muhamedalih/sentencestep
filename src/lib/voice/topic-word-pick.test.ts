import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  CORE_FEMALE_VOICE_ID,
  CORE_MALE_VOICE_ID,
  ENGLISH_FEMALE_VOICE_ID,
  ENGLISH_MALE_VOICE_ID,
  GERMAN_FEMALE_VOICE_ID,
  GERMAN_MALE_VOICE_ID,
} from "@/lib/voice/german-voice-pair";
import { silentWordsAlert } from "@/lib/voice/silent-words-alert";
import { pickTopicWordClips, voicesForTopic } from "@/lib/voice/topic-word-pick";

const row = (voice_id: string, text_hash: string, audio_url: string | null) => ({
  voice_id,
  text_hash,
  audio_url,
});

test("a topic's word is looked for in the topic's own voice first, then the words' and the site's", () => {
  assert.deepEqual(voicesForTopic("gaming", "russ", "emma"), [
    "russ",
    CORE_FEMALE_VOICE_ID,
    "emma",
    CORE_MALE_VOICE_ID,
  ]);
  assert.deepEqual(voicesForTopic(null, null, "emma"), [
    CORE_FEMALE_VOICE_ID,
    "emma",
    CORE_MALE_VOICE_ID,
  ]);
  assert.deepEqual(voicesForTopic("communication", ENGLISH_FEMALE_VOICE_ID, "emma").slice(0, 2), [
    ENGLISH_FEMALE_VOICE_ID,
    ENGLISH_MALE_VOICE_ID,
  ]);
});

test("a German topic is never read by an English voice", () => {
  assert.deepEqual(voicesForTopic("de-food", GERMAN_FEMALE_VOICE_ID, "emma"), [
    GERMAN_FEMALE_VOICE_ID,
    GERMAN_MALE_VOICE_ID,
  ]);
  assert.deepEqual(voicesForTopic("de-food", null, "emma"), []);
});

test("«controller», recorded only in its topic's voice, is found", () => {
  const voices = voicesForTopic("gaming", "russ", "emma");
  assert.deepEqual(
    pickTopicWordClips([{ hashes: ["h"], voices }], [row("russ", "h", "russ.mp3")]),
    ["russ.mp3"],
  );
});

test("the first voice wins over a newer clip of another, the newest clip within a voice, and none is null", () => {
  const rows = [
    row("emma", "h", "emma.mp3"),
    row("russ", "h", "new.mp3"),
    row("russ", "h", "old.mp3"),
    row("stranger", "x", "stranger.mp3"),
  ];
  assert.deepEqual(
    pickTopicWordClips(
      [
        { hashes: ["h"], voices: ["russ", "emma"] },
        { hashes: ["x"], voices: ["russ", "emma"] },
      ],
      rows,
    ),
    ["new.mp3", null],
  );
});

test("the words box and the words page never use the browser's voice", () => {
  for (const file of [
    "src/components/core-1000/core-sheet.tsx",
    "src/components/core-1000/road-sheets.tsx",
    "src/components/core-1000/desk/desk-guide.tsx",
    "src/components/core-1000/desk/home-words-box.tsx",
    "src/components/phone-visual/home/words-box.tsx",
    "src/components/phone-visual/words/road-dock.tsx",
    "src/components/home-maps/words-path.tsx",
  ])
    assert.doesNotMatch(
      readFileSync(file, "utf8"),
      /speechSynthesis|SpeechSynthesis|useSpeech/,
      file,
    );
});

test("the alert names the silent words by topic", () => {
  const { email, push } = silentWordsAlert("https://site", [
    { word: "controller", topic: "Gaming" },
    { word: "save", topic: "Gaming" },
    { word: "<b>", topic: "Beach" },
  ]);
  assert.match(email.subject, /3/);
  assert.match(email.text, /Gaming: controller, save/);
  assert.match(email.html, /Beach: &lt;b&gt;/);
  assert.ok(push);
});
