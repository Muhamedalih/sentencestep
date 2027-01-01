import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { PASSAGE_SEEDS } from "@/data/passages";
import {
  episodeOf,
  episodeStripFor,
  PASSAGE_SERIES,
  SERIES_PASSAGE_IDS,
  dayEpisodes,
  seriesDayEpisode,
  seriesForLearner,
  seriesLabels,
} from "@/lib/passages/series";
import type { PassageSeed } from "@/data/passages";
import {
  isPassageWordGroupId,
  passageIdFor,
  passageOfWordGroup,
  questionIdFor,
  sectionIdFor,
  sentenceIdFor,
  wordGroupIdFor,
  wordIdFor,
} from "@/lib/passages/ids";
import { passageKeepsWord } from "@/lib/passages/keeps-word";
import { LEVEL_LOOKS, posterArtFor, speakerClassFor } from "@/lib/passages/art";
import {
  BELL_PARTIALS,
  CHIME_TAIL_SECONDS,
  CORRECT_CHIME_NOTES,
  CORRECT_CHIME_SPARKLE,
  createChimeBus,
  scheduleCorrectChime,
} from "@/lib/passages/chime";
import type { ChimeContext } from "@/lib/passages/chime";
import {
  movedBy,
  planRenumbering,
  positionForNewPassage,
  reorderProblem,
} from "@/lib/passages/order";
import { parseQuestions } from "@/lib/passages/parse";
import {
  NO_EVIDENCE_LINE,
  WORD_LIST_LEVEL,
  passageFieldsFor,
  sectionRowsFor,
  sentenceIsCurrent,
  sentenceRowsFor,
  speakerVoiceRowsFor,
  storedQuestionsFor,
  wordGroupRowFor,
  wordRowsFor,
} from "@/lib/passages/seed-rows";
import {
  DEFAULT_PLAYBACK_RATE,
  PLAYBACK_RATES,
  formatPlaybackRate,
  nextPlaybackRate,
  parsePlaybackRate,
} from "@/lib/passages/prefs";
import {
  estimatePassageMinutes,
  homeCardPick,
  parsePassageProgressInput,
  passageBadgesFor,
  passageSaveOutcome,
  passageStatus,
  plausibleLearnerDate,
  recommendedPassageId,
  resumeSectionIndex,
  scorePercent,
} from "@/lib/passages/progress";
import { QUEST_DEFAULTS, QUEST_TYPES } from "@/lib/features/catalog";
import type { PassageSummary } from "@/lib/passages/types";
import { canOpenPassage, openablePassages } from "@/lib/passages/access";
import {
  compareContent,
  describeFinding,
  findDuplicates,
  titleKey,
  tokensOf,
} from "@/lib/passages/duplicates";
import type { ContentFingerprint } from "@/lib/passages/duplicates";
import { seedFingerprint } from "@/lib/passages/fingerprints";
import { parsePassageJson } from "@/lib/passages/import";
import {
  narrationCost,
  narrationJobsFor,
  parsePauseHint,
  pauseMarksForSentences,
  planNarration,
  resolveNarrationVoices,
  rolesOf,
} from "@/lib/passages/narration-plan";
import type { NarrationSentence, NarrationVoice, VoiceSetup } from "@/lib/passages/narration-plan";
import {
  summarizeVoiceCast,
  voiceClashes,
  withCharacterVoiceReplaced,
  withNarratorSet,
} from "@/lib/passages/voice-cast";
import type { PassageVoiceRows } from "@/lib/passages/voice-cast";
import { NARRATOR_ROLE, PASSAGE_VOICE_IDS } from "@/lib/passages/voice-aliases";
import {
  pausePlanFor,
  pauseStyleFor,
  problemWithHint,
  withPause,
} from "@/lib/passages/narration-pauses";
import { narrationTextFor, spokenTextFor } from "@/lib/passages/spoken-text";
import { containsWholeWord, passageTextSizeFor, splitAroundWord } from "@/lib/passages/text";
import type { PassageProgress } from "@/lib/passages/types";
import { validatePassageSeed, validatePassageSet } from "@/lib/passages/validate";

// --- The authored content -------------------------------------------------

test("every authored passage passes the content rules", () => {
  assert.deepEqual(validatePassageSet(PASSAGE_SEEDS), []);
});

test("the authored passages are a real, varied set", () => {
  assert.ok(PASSAGE_SEEDS.length >= 8, "Phase 1 ships at least eight passages");
  const tones = new Set(PASSAGE_SEEDS.map((seed) => seed.tone));
  assert.equal(tones.size, 3, "funny, serious and inspiring are all represented");
  const sectionCounts = new Set(PASSAGE_SEEDS.map((seed) => seed.sections.length));
  assert.ok(sectionCounts.size > 1, "passages do not all have the same number of parts");
});

test("every passage has an Arabic translation for every line, question and option", () => {
  for (const seed of PASSAGE_SEEDS) {
    for (const section of seed.sections) {
      for (const line of section.lines) assert.match(line.ar, /[ء-ي]/, `${seed.slug}: ${line.en}`);
      assert.match(section.question.ar, /[ء-ي]/);
      for (const option of section.question.options) assert.match(option.ar, /[ء-ي]/);
    }
    assert.match(seed.closing.ar, /[ء-ي]/, `${seed.slug}: closing question`);
    for (const option of seed.closing.options) assert.match(option.ar, /[ء-ي]/, seed.slug);
  }
});

/** Every question in reading order — each part's own, then the passage's closing one — with the position of its right answer. */
function answerPositionsInOrder(): { slug: string; level: string; position: number }[] {
  return PASSAGE_SEEDS.flatMap((seed) => [
    ...seed.sections.map((section) => ({
      slug: seed.slug,
      level: seed.level,
      position: section.question.answer,
    })),
    { slug: seed.slug, level: seed.level, position: seed.closing.answer },
  ]);
}

test("the right answer is spread over every option position (no pattern to guess)", () => {
  const all = answerPositionsInOrder();
  const optionCount = 3;
  for (let position = 0; position < optionCount; position += 1) {
    const share = all.filter((entry) => entry.position === position).length / all.length;
    assert.ok(
      share >= 0.25 && share <= 0.42,
      `option ${position + 1} holds the right answer ${Math.round(share * 100)}% of the time`,
    );
  }

  // The same holds inside each level, so a learner at one level cannot learn "pick the first one".
  for (const level of new Set(all.map((entry) => entry.level))) {
    const inLevel = all.filter((entry) => entry.level === level);
    for (let position = 0; position < optionCount; position += 1) {
      const share = inLevel.filter((entry) => entry.position === position).length / inLevel.length;
      assert.ok(
        share <= 0.5,
        `${level}: option ${position + 1} holds the right answer ${Math.round(share * 100)}% of the time`,
      );
    }
  }

  // And no streak of the same position runs on.
  let run = 1;
  for (let index = 1; index < all.length; index += 1) {
    run = all[index]!.position === all[index - 1]!.position ? run + 1 : 1;
    assert.ok(
      run <= 3,
      `${all[index]!.slug}: the right answer sits at the same position ${run} times in a row`,
    );
  }
});

test("a passage's questions do not all keep the right answer in one position", () => {
  for (const seed of PASSAGE_SEEDS) {
    const positions = new Set([
      ...seed.sections.map((section) => section.question.answer),
      seed.closing.answer,
    ]);
    assert.ok(
      positions.size >= 2,
      `${seed.slug}: every right answer is option ${[...positions][0]! + 1}`,
    );
  }
});

test("every passage closes with one question about the whole passage", () => {
  for (const seed of PASSAGE_SEEDS) {
    const partPrompts = seed.sections.map((section) => section.question.en.trim().toLowerCase());
    assert.ok(
      !partPrompts.includes(seed.closing.en.trim().toLowerCase()),
      `${seed.slug}: the closing question repeats a part's question`,
    );
    assert.ok(seed.closing.options.length >= 3, `${seed.slug}: the closing question has choices`);
  }
});

// --- The validator catches what it should ----------------------------------

function cloneSeed(): PassageSeed {
  return structuredClone(PASSAGE_SEEDS[0]!);
}

function seedBySlug(slug: string): PassageSeed {
  const seed = PASSAGE_SEEDS.find((candidate) => candidate.slug === slug);
  assert.ok(seed, slug);
  return seed;
}

/** A seed's lines the way the narration reads them back from the database. */
function sentencesOf(
  seed: PassageSeed,
  clips: ReadonlySet<string> = new Set(),
): NarrationSentence[] {
  return sentenceRowsFor(seed).map((row) => ({
    id: row.id,
    sectionId: row.section_id,
    speaker: row.speaker,
    en: row.en,
    say: row.say,
    pause: row.pause,
    audioUrl: clips.has(row.id) ? "https://example.test/clip.mp3" : null,
  }));
}

test("validate: a question whose answer index is out of range is reported", () => {
  const seed = cloneSeed();
  seed.sections[0]!.question.answer = 9;
  assert.ok(validatePassageSeed(seed).some((problem) => /answer 9/.test(problem)));
});

test("validate: evidence must point at a real line of the same part", () => {
  const seed = cloneSeed();
  seed.sections[0]!.question.evidence = 99;
  assert.ok(validatePassageSeed(seed).some((problem) => /evidence 99/.test(problem)));
});

test("validate: the closing question is checked like any other, and a passage must have one", () => {
  const missing = cloneSeed() as Partial<PassageSeed>;
  delete missing.closing;
  assert.ok(
    validatePassageSeed(missing as PassageSeed).some((problem) =>
      /closing question: the passage has none/.test(problem),
    ),
  );

  const badAnswer = cloneSeed();
  badAnswer.closing.answer = 7;
  assert.ok(
    validatePassageSeed(badAnswer).some((problem) =>
      /closing question: answer 7 is not one of the 3 options/.test(problem),
    ),
  );

  const untranslated = cloneSeed();
  untranslated.closing.ar = "";
  assert.ok(
    validatePassageSeed(untranslated).some((problem) =>
      /closing question: question has no Arabic translation/.test(problem),
    ),
  );

  const repeated = cloneSeed();
  repeated.closing.en = ` ${repeated.sections[1]!.question.en.toUpperCase()} `;
  assert.ok(
    validatePassageSeed(repeated).some((problem) =>
      /closing question: repeats the question of one of the parts/.test(problem),
    ),
  );
});

test("validate: a speaker missing from the cast, or a cast member who never speaks, is reported", () => {
  const seed = cloneSeed();
  seed.sections[0]!.lines[0]!.who = "Nobody";
  assert.ok(validatePassageSeed(seed).some((problem) => /not in the cast/.test(problem)));

  const unused = cloneSeed();
  unused.cast.Ghost = "zara";
  assert.ok(validatePassageSeed(unused).some((problem) => /Ghost never speaks/.test(problem)));
});

test("validate: a word that is not in the passage, or whose sentence is not a piece of it, is reported", () => {
  const seed = cloneSeed();
  seed.words[0] = { word: "elephant", sentence: "The ___ is big.", hintAr: "الفيل." };
  const problems = validatePassageSeed(seed);
  assert.ok(problems.some((problem) => /does not appear in the passage/.test(problem)));

  const wrongSentence = cloneSeed();
  wrongSentence.words[0] = { ...wrongSentence.words[0]!, sentence: "A made-up sentence with ___." };
  assert.ok(
    validatePassageSeed(wrongSentence).some((problem) =>
      /not a piece of one of the passage's own lines/.test(problem),
    ),
  );
});

test("validate: a missing translation is reported", () => {
  const seed = cloneSeed();
  seed.sections[0]!.lines[0]!.ar = "";
  assert.ok(validatePassageSeed(seed).some((problem) => /no Arabic letters/.test(problem)));
});

test("validate: a word taught by two passages, and two passages in the same slot, are reported", () => {
  const first = cloneSeed();
  const second = cloneSeed();
  second.slug = "another-one";
  const problems = validatePassageSet([first, second]);
  assert.ok(problems.some((problem) => /already taught by/.test(problem)));
  assert.ok(problems.some((problem) => /order 1 is taken/.test(problem)));
});

// --- Ids --------------------------------------------------------------------

test("ids: readable, 1-based and stable", () => {
  assert.equal(passageIdFor("my-cat"), "my-cat");
  assert.equal(sectionIdFor("my-cat", 2), "my-cat-p2");
  assert.equal(sentenceIdFor("my-cat", 2, 5), "my-cat-p2-l5");
  assert.equal(questionIdFor("my-cat", 2), "my-cat-p2-q1");
  assert.equal(wordGroupIdFor("my-cat"), "passage-my-cat");
  assert.equal(wordIdFor("my-cat", "Hungry "), "passage-my-cat-hungry");
  // A passage's word lesson is recognised by its id, so its back links can lead to the Passages list.
  assert.equal(isPassageWordGroupId(wordGroupIdFor("my-cat")), true);
  assert.equal(isPassageWordGroupId("group-1a2b3c4d"), false);
});

test("a finished word of a published passage is kept, although its group is a draft for everybody", () => {
  const slug = "my-cat";
  const groupId = wordGroupIdFor(slug);
  const word = wordIdFor(slug, "sofa");
  const passage = {
    status: "published" as const,
    wordGroupId: groupId,
    // What the group is for learners has no say here.
    wordGroupStatus: "draft" as const,
    words: [{ id: word }],
  };
  assert.equal(passageOfWordGroup(groupId), passageIdFor(slug));
  assert.equal(passageOfWordGroup("food"), null);
  assert.equal(passageKeepsWord(passage, groupId, word), true);

  assert.equal(passageKeepsWord({ ...passage, status: "draft" }, groupId, word), false);
  assert.equal(passageKeepsWord(passage, groupId, wordIdFor(slug, "kitchen")), false);
  assert.equal(passageKeepsWord(passage, wordGroupIdFor("my-dog"), word), false);
  assert.equal(passageKeepsWord({ ...passage, wordGroupId: null }, groupId, word), false);
  assert.equal(passageKeepsWord(null, groupId, word), false);
});

// --- What the narrator says ---------------------------------------------------

test("spoken text: capitals are toned down, emoji dropped, mixed case left alone", () => {
  assert.equal(spokenTextFor({ en: "HELLO SARA. THIS IS DAD." }), "Hello sara. This is dad.");
  assert.equal(
    spokenTextFor({ en: "HAPPY BIRTHDAY SARA. I LOVE YOU. 😭" }),
    "Happy birthday sara. I love you.",
  );
  assert.equal(
    spokenTextFor({ en: "No, Milo. This is MY sandwich." }),
    "No, Milo. This is MY sandwich.",
  );
  assert.equal(
    spokenTextFor({ en: "good night, sara. i love you ❤️" }),
    "good night, sara. i love you",
  );
  assert.equal(spokenTextFor({ en: "OH NO. I SENT A SAD FACE." }), "Oh no. I sent a sad face.");
});

test("spoken text: the author's own `say` always wins", () => {
  assert.equal(
    spokenTextFor({ en: "24 Oak Street", say: "twenty-four Oak Street" }),
    "twenty-four Oak Street",
  );
});

// --- Text helpers ---------------------------------------------------------------

test("containsWholeWord / splitAroundWord match whole words only", () => {
  assert.equal(containsWholeWord("But Tom has a plan: two sandwiches.", "plan"), true);
  assert.equal(containsWholeWord("Look at the planet.", "plan"), false);
  assert.equal(containsWholeWord("Smile, Jake.", "smile"), true);
  assert.deepEqual(splitAroundWord("Tom has a plan: two.", "plan"), [
    "Tom has a ",
    "plan",
    ": two.",
  ]);
  assert.deepEqual(splitAroundWord("Smile, Jake.", "smile"), ["", "Smile", ", Jake."]);
  assert.equal(splitAroundWord("Look at the planet.", "plan"), null);
});

// --- Progress rules --------------------------------------------------------------

const progress = (over: Partial<PassageProgress> = {}): PassageProgress => ({
  passageId: "p",
  sectionsDone: 0,
  correctAnswers: 0,
  totalQuestions: 0,
  completedAt: null,
  ...over,
});

test("status: new, in progress, done", () => {
  assert.equal(passageStatus(undefined, 4), "new");
  assert.equal(passageStatus(progress({ sectionsDone: 0 }), 4), "new");
  assert.equal(passageStatus(progress({ sectionsDone: 2 }), 4), "in-progress");
  assert.equal(passageStatus(progress({ sectionsDone: 4 }), 4), "done");
  assert.equal(
    passageStatus(progress({ sectionsDone: 1, completedAt: "2026-10-15T10:00:00Z" }), 4),
    "done",
  );
});

test("resume: only a passage in progress resumes; a finished or untouched one starts at the top", () => {
  assert.equal(resumeSectionIndex(undefined, 4), 0);
  assert.equal(resumeSectionIndex(progress({ sectionsDone: 2 }), 4), 2);
  assert.equal(resumeSectionIndex(progress({ sectionsDone: 4 }), 4), 0);
  assert.equal(
    resumeSectionIndex(progress({ sectionsDone: 1, completedAt: "2026-10-15T10:00:00Z" }), 4),
    0,
  );
  assert.equal(resumeSectionIndex(progress({ sectionsDone: 2 }), 0), 0);
});

test("recommended: finish what you started, then the first untouched passage, then nothing", () => {
  const list = [
    { id: "a", sectionCount: 4 },
    { id: "b", sectionCount: 4 },
    { id: "c", sectionCount: 4 },
  ];
  assert.equal(recommendedPassageId(list, new Map()), "a");
  assert.equal(
    recommendedPassageId(list, new Map([["a", progress({ passageId: "a", sectionsDone: 4 })]])),
    "b",
  );
  assert.equal(
    recommendedPassageId(
      list,
      new Map([
        ["a", progress({ passageId: "a", sectionsDone: 4 })],
        ["c", progress({ passageId: "c", sectionsDone: 1 })],
      ]),
    ),
    "c",
  );
  assert.equal(
    recommendedPassageId(
      list,
      new Map(list.map((item) => [item.id, progress({ passageId: item.id, sectionsDone: 4 })])),
    ),
    null,
  );
});

test("score and time estimates", () => {
  assert.equal(scorePercent(3, 4), 75);
  assert.equal(scorePercent(0, 0), 0);
  assert.equal(scorePercent(9, 4), 100);
  assert.equal(estimatePassageMinutes(25, 4), 5);
  assert.equal(estimatePassageMinutes(3, 1), 2, "never less than two minutes");
});

test("a progress save is validated before it reaches the database", () => {
  const good = {
    passageId: "my-cat-is-my-boss",
    sectionsDone: 2,
    correct: 1,
    total: 2,
    completed: false,
  };
  // Without a date the save is still valid — it just carries none.
  assert.deepEqual(parsePassageProgressInput(good), { ...good, todayISO: null });
  assert.equal(parsePassageProgressInput(null), null);
  assert.equal(parsePassageProgressInput({ ...good, passageId: "Not A Slug" }), null);
  assert.equal(parsePassageProgressInput({ ...good, passageId: "../x" }), null);
  assert.equal(
    parsePassageProgressInput({ ...good, correct: 3, total: 2 }),
    null,
    "more right than asked",
  );
  assert.equal(parsePassageProgressInput({ ...good, sectionsDone: -1 }), null);
  assert.equal(parsePassageProgressInput({ ...good, sectionsDone: 1000 }), null);
  assert.equal(parsePassageProgressInput({ ...good, sectionsDone: 1.5 }), null);
  assert.equal(parsePassageProgressInput({ ...good, completed: "yes" }), null);
});

test("a save counts only what the database row says; no row counts nothing", () => {
  const row = { stored_sections: 3, parts_added: 1, newly_completed: true };
  assert.deepEqual(passageSaveOutcome([row]), { partsAdded: 1, newlyCompleted: true });
  const replay = { stored_sections: 3, parts_added: 0, newly_completed: false };
  assert.deepEqual(passageSaveOutcome(replay), { partsAdded: 0, newlyCompleted: false });
  // The function before this change returns nothing, and a row that cannot be right is not trusted.
  assert.equal(passageSaveOutcome(null), null);
  assert.equal(passageSaveOutcome([]), null);
  assert.equal(passageSaveOutcome([{ parts_added: -1, newly_completed: true }]), null);
  assert.equal(passageSaveOutcome([{ parts_added: 1, newly_completed: "yes" }]), null);
});

// --- Reading stored questions back ------------------------------------------------

test("parseQuestions: valid questions come through, malformed ones drop out", () => {
  const stored = [
    {
      id: "q1",
      prompt: "Who is the boss?",
      prompt_ar: "من هو المدير؟",
      options: [
        { en: "Tom", ar: "توم" },
        { en: "Milo", ar: "ميلو" },
      ],
      answer: 1,
      evidence: 1,
    },
    { id: "q2", prompt: "No options", options: [], answer: 0, evidence: 0 },
    {
      id: "q3",
      prompt: "Answer out of range",
      options: [{ en: "a" }, { en: "b" }],
      answer: 5,
      evidence: 0,
    },
    "not an object",
  ];
  const parsed = parseQuestions(stored);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0]!.answer, 1);
  assert.equal(parsed[0]!.promptAr, "من هو المدير؟");
  assert.deepEqual(parseQuestions(null), []);
  assert.deepEqual(parseQuestions("nope"), []);
});

test("stored questions: a part keeps its own question, the last part also the closing one, and the reader parses them all", () => {
  for (const seed of PASSAGE_SEEDS) {
    const lastIndex = seed.sections.length - 1;
    seed.sections.forEach((section, index) => {
      const stored = storedQuestionsFor(seed, index);
      assert.equal(stored.length, index === lastIndex ? 2 : 1, `${seed.slug} part ${index + 1}`);
      assert.equal(stored[0]!.id, questionIdFor(seed.slug, index + 1, 1));
      assert.equal(stored[0]!.evidence, section.question.evidence);

      // What the insert script writes is what parseQuestions reads back, nothing dropped.
      assert.equal(parseQuestions(stored).length, stored.length, `${seed.slug} part ${index + 1}`);
    });

    const closing = storedQuestionsFor(seed, lastIndex)[1]!;
    assert.equal(closing.id, questionIdFor(seed.slug, lastIndex + 1, 2));
    assert.equal(closing.prompt, seed.closing.en);
    assert.equal(closing.answer, seed.closing.answer);
    assert.equal(closing.evidence, NO_EVIDENCE_LINE, "a closing question has no line to light up");
  }
  assert.deepEqual(storedQuestionsFor(PASSAGE_SEEDS[0]!, 99), []);
});

// --- The narrator's small pauses --------------------------------------------------------

test("pauses: a startled lead-in, a punchline and a reaction each get one beat — in the style the model understands", () => {
  const lead = pausePlanFor("Suddenly, Milo jumps on Tom's face.");
  assert.equal(lead?.reason, "lead-in");
  assert.equal(
    withPause("Suddenly, Milo jumps on Tom's face.", lead, "ellipsis"),
    "Suddenly... Milo jumps on Tom's face.",
  );
  assert.equal(
    withPause("Suddenly, Milo jumps on Tom's face.", lead, "break"),
    'Suddenly, <break time="0.4s" /> Milo jumps on Tom\'s face.',
  );

  const punch = pausePlanFor("Tom opens a third box. The same thing!");
  assert.equal(punch?.reason, "punchline");
  assert.equal(
    withPause("Tom opens a third box. The same thing!", punch, "ellipsis"),
    "Tom opens a third box... The same thing!",
  );

  const reaction = pausePlanFor("What? You're not hungry?");
  assert.equal(
    withPause("What? You're not hungry?", reaction, "ellipsis"),
    "What? ... You're not hungry?",
  );

  const reveal = pausePlanFor('In cat language, it means: "Food. Now."');
  assert.equal(reveal?.reason, "reveal");
  assert.equal(
    withPause('In cat language, it means: "Food. Now."', reveal, "ellipsis"),
    'In cat language, it means... "Food. Now."',
  );

  // A short reaction right after a long sentence gets the beat before it.
  const beat = pausePlanFor("MILO!", {
    previous: "Milo jumps on the table. He takes the sandwich and runs away.",
  });
  assert.equal(beat?.at, 0);
  assert.equal(withPause("Milo!", beat, "ellipsis"), "... Milo!");
});

test("pauses: an ordinary line gets none, and never more than one", () => {
  for (const plain of [
    "Tom has a cat. His name is Milo.",
    "It is five o'clock in the morning. Tom is asleep.",
    "Then he walks away.",
    "Okay. I'm coming.",
    "He puts food in Milo's bowl.",
  ]) {
    assert.equal(pausePlanFor(plain), null, plain);
  }
  // A line that already carries its own dots is left as the author wrote it.
  assert.equal(pausePlanFor("Help... please."), null);
  // In a character's speech a short closing sentence is only a reveal when it opens like one.
  assert.equal(
    pausePlanFor("Sorry, everybody. It's a package. One minute!", { dialogue: true }),
    null,
  );
  assert.equal(
    pausePlanFor("There is a burglar in my living room. Maybe two!", { dialogue: true })?.reason,
    "punchline",
  );

  for (const seed of PASSAGE_SEEDS) {
    for (const section of seed.sections) {
      section.lines.forEach((line, index) => {
        for (const style of ["ellipsis", "break"] as const) {
          const text = narrationTextFor(line, {
            model: style === "break" ? "eleven_multilingual_v2" : "eleven_v3",
            previousEn: section.lines[index - 1]?.en,
          });
          const marks =
            style === "break"
              ? (text.match(/<break/g) ?? []).length
              : (text.match(/\.\.\./g) ?? []).length;
          const own = (spokenTextFor(line).match(/\.\.\./g) ?? []).length;
          assert.ok(
            marks - (style === "break" ? 0 : own) <= 1,
            `${seed.slug}: more than one pause in "${line.en}"`,
          );
        }
      });
    }
  }
});

test("pauses: an author's hint places, moves or removes the beat, and a say always wins", () => {
  assert.equal(
    narrationTextFor(
      { en: "Emily? Ryan's friend was called Julia!", pause: { after: "Emily?" } },
      { model: "eleven_v3" },
    ),
    "Emily? ... Ryan's friend was called Julia!",
  );
  assert.equal(
    narrationTextFor({ en: "Suddenly, Milo jumps on Tom's face.", pause: "none" }),
    "Suddenly, Milo jumps on Tom's face.",
  );
  assert.equal(narrationTextFor({ en: "Nice ducks.", pause: { before: true } }), "... Nice ducks.");
  assert.equal(
    narrationTextFor({ en: "Nice ducks.", pause: { before: true, length: "long" } }),
    "... ... Nice ducks.",
  );
  // An anchor that is not in the spoken text falls back to the rules.
  assert.equal(
    narrationTextFor({ en: "Suddenly, Milo jumps on Tom's face.", pause: { after: "nowhere" } }),
    "Suddenly... Milo jumps on Tom's face.",
  );
  // The author's own say is sent exactly as written.
  assert.equal(
    narrationTextFor({ en: "Suddenly, Milo jumps.", say: "Suddenly, Milo jumps!" }),
    "Suddenly, Milo jumps!",
  );
  // Switched off for a run: only the spoken text.
  assert.equal(
    narrationTextFor({ en: "Suddenly, Milo jumps on Tom's face." }, { pauses: false }),
    "Suddenly, Milo jumps on Tom's face.",
  );

  assert.equal(problemWithHint("Emily? Ryan's friend.", { after: "Emily?" }), null);
  assert.match(
    problemWithHint("Emily? Ryan's friend.", { after: "Zoe" }) ?? "",
    /is not in the line/,
  );
  assert.match(problemWithHint("Emily?", { after: "Emily?" }) ?? "", /end of the line/);
  assert.match(problemWithHint("Emily?", { after: " " }) ?? "", /empty/);
  assert.equal(pauseStyleFor("eleven_v3"), "ellipsis");
  assert.equal(pauseStyleFor("eleven_multilingual_v2"), "break");
  assert.equal(pauseStyleFor(null), "ellipsis");
});

test("pauses: a touch, not a performance — about one line in ten, and what a learner reads is untouched", () => {
  let lines = 0;
  let paused = 0;
  for (const seed of PASSAGE_SEEDS) {
    for (const section of seed.sections) {
      section.lines.forEach((line, index) => {
        lines += 1;
        const text = narrationTextFor(line, {
          model: "eleven_v3",
          previousEn: section.lines[index - 1]?.en,
        });
        if (text !== spokenTextFor(line)) paused += 1;
        // The displayed line never carries a marker of its own.
        assert.ok(!/<break/.test(line.en), line.en);
      });
    }
  }
  const share = paused / lines;
  assert.ok(share >= 0.03 && share <= 0.15, `${Math.round(share * 100)}% of the lines get a pause`);

  // The admin's marks are the same plans, by sentence id.
  const marks = pauseMarksForSentences(sentencesOf(seedBySlug("my-cat-is-my-boss")));
  assert.deepEqual(marks[sentenceIdFor("my-cat-is-my-boss", 1, 4)], {
    afterWord: 1,
    length: "short",
  });
  assert.equal(marks[sentenceIdFor("my-cat-is-my-boss", 1, 1)], undefined);
  assert.deepEqual(pauseMarksForSentences([]), {});
});

test("voices: every character has a voice of their own; the narrator's own lines aside", () => {
  const twins = cloneSeed();
  twins.cast = { Tom: "russ", Milo: "russ" };
  assert.ok(validatePassageSeed(twins).some((problem) => /share the voice "russ"/.test(problem)));

  const fine = cloneSeed();
  fine.cast = { Tom: "russ", Email: "narrator", Sign: "narrator" };
  assert.ok(!validatePassageSeed(fine).some((problem) => /share the voice/.test(problem)));

  for (const seed of PASSAGE_SEEDS) {
    const voices = Object.values(seed.cast).filter((voice) => voice !== "narrator");
    assert.equal(new Set(voices).size, voices.length, `${seed.slug}: two characters share a voice`);
  }
});

// --- The right-answer chime ------------------------------------------------------------

/** A recording stand-in for an AudioContext: enough to see what the chime schedules without a browser. */
function fakeChimeContext() {
  const oscillators: { frequency: number; start: number; stop: number }[] = [];
  const peaks: number[] = [];
  const gainNode = () =>
    ({
      gain: {
        value: 0,
        setValueAtTime() {},
        linearRampToValueAtTime(value: number) {
          peaks.push(value);
        },
        exponentialRampToValueAtTime() {},
      },
      connect() {},
    }) as unknown as GainNode;
  const context: ChimeContext = {
    currentTime: 10,
    sampleRate: 8000,
    destination: {} as AudioNode,
    createGain: gainNode,
    createOscillator() {
      const entry = { frequency: 0, start: 0, stop: 0 };
      oscillators.push(entry);
      return {
        type: "sine",
        frequency: {
          setValueAtTime(value: number) {
            entry.frequency = value;
          },
        },
        connect() {},
        start(when: number) {
          entry.start = when;
        },
        stop(when: number) {
          entry.stop = when;
        },
      } as unknown as OscillatorNode;
    },
    createConvolver: () => ({ buffer: null, connect() {} }) as unknown as ConvolverNode,
    createBuffer: (_channels, length) =>
      ({ getChannelData: () => new Float32Array(length) }) as unknown as AudioBuffer,
  };
  return { context, oscillators, peaks };
}

test("the right-answer chime climbs, stays low and soft, and is over within its tail", () => {
  const notes = CORRECT_CHIME_NOTES;
  // The bright, glassy chime it replaced was found annoying: every note stays in the low register.
  assert.ok(
    [...CORRECT_CHIME_NOTES, ...CORRECT_CHIME_SPARKLE].every((note) => note.frequency <= 700),
    "no note above D5",
  );
  for (let index = 1; index < notes.length; index += 1) {
    assert.ok(notes[index]!.at > notes[index - 1]!.at, "the notes follow one another");
    assert.ok(notes[index]!.frequency > notes[index - 1]!.frequency, "and rise");
  }
  assert.ok(
    BELL_PARTIALS.every(
      (partial, index) => index === 0 || partial.gain < BELL_PARTIALS[index - 1]!.gain,
    ),
  );
  assert.ok(
    BELL_PARTIALS.every((partial) => partial.decayScale <= 1),
    "overtones fade no slower than the note",
  );

  const { context, oscillators, peaks } = fakeChimeContext();
  const bus = createChimeBus(context);
  const started = scheduleCorrectChime(context, bus, 1);
  const expected = [...CORRECT_CHIME_NOTES, ...CORRECT_CHIME_SPARKLE].reduce(
    (sum, note) =>
      sum + BELL_PARTIALS.filter((partial) => note.frequency * partial.ratio <= 9000).length,
    0,
  );
  assert.equal(started, expected);
  assert.equal(oscillators.length, expected);
  assert.ok(
    oscillators.every((oscillator) => oscillator.stop <= context.currentTime + CHIME_TAIL_SECONDS),
  );
  assert.ok(oscillators.every((oscillator) => oscillator.frequency <= 9000));
  assert.ok(Math.max(...peaks) <= 0.3, `loudest single partial ${Math.max(...peaks)}`);
});

test("the right-answer chime follows the volume and stays silent at zero", () => {
  const quiet = fakeChimeContext();
  assert.equal(scheduleCorrectChime(quiet.context, createChimeBus(quiet.context), 0), 0);
  assert.equal(quiet.oscillators.length, 0);

  const half = fakeChimeContext();
  scheduleCorrectChime(half.context, createChimeBus(half.context), 0.5);
  const full = fakeChimeContext();
  scheduleCorrectChime(full.context, createChimeBus(full.context), 1);
  assert.ok(Math.max(...half.peaks) < Math.max(...full.peaks));
});

// --- The migrations --------------------------------------------------------------------

function readMigration(name: string): string {
  return readFileSync(join(process.cwd(), "supabase/migrations", name), "utf8");
}

test("the passages migration creates four tables, locks them with RLS and keeps progress per learner", () => {
  const sql = readMigration("20250335000000_passages.sql");
  for (const table of ["passages", "passage_sections", "passage_sentences", "passage_progress"]) {
    assert.match(sql, new RegExp(`create table ${table} \\(`), `${table} is created`);
    assert.match(
      sql,
      new RegExp(`alter table ${table} enable row level security`),
      `${table} has RLS`,
    );
  }
  // Content is admin-only through RLS (learners read it through gated server code).
  assert.match(sql, /create policy "Admins manage passages" on passages/);
  assert.doesNotMatch(sql, /for select using \(true\)/);
  // Progress is each learner's own.
  assert.match(sql, /create policy "Users manage their own passage progress" on passage_progress/);
  assert.match(sql, /\(select auth\.uid\(\)\) = user_id/);
  // The save function runs as the caller and never moves progress backwards.
  assert.match(sql, /create or replace function public\.record_passage_progress/);
  assert.match(sql, /security invoker/);
  assert.match(sql, /greatest\(passage_progress\.sections_done, excluded\.sections_done\)/);
  assert.match(sql, /coalesce\(passage_progress\.completed_at, excluded\.completed_at\)/);
  // Deleting a word group in Word Lists must never delete a passage.
  assert.match(sql, /word_group_id text references word_groups \(id\) on delete set null/);
});

test("the passages seed migration puts only that feature in admin preview and never overwrites a saved choice", () => {
  const sql = readMigration("20250336000000_feature_settings_passages.sql");
  const body = /\$json\$([\s\S]*?)\$json\$/.exec(sql)?.[1];
  assert.ok(body, "the seed entry must be dollar-quoted as $json$ ... $json$");
  assert.equal((JSON.parse(body) as { state: string }).state, "admin");
  assert.match(sql, /not \(coalesce\(config -> 'features', '\{\}'::jsonb\) \? 'passages'\)/);
  assert.match(sql, /jsonb_set\(/);
});

// --- Narration speed -----------------------------------------------------------------

test("speed: the button cycles through the steps and wraps; an unknown speed restarts at 1x", () => {
  assert.deepEqual([...PLAYBACK_RATES], [0.75, 1, 1.25, 1.5]);
  assert.equal(nextPlaybackRate(0.75), 1);
  assert.equal(nextPlaybackRate(1), 1.25);
  assert.equal(nextPlaybackRate(1.25), 1.5);
  assert.equal(nextPlaybackRate(1.5), 0.75, "wraps around");
  assert.equal(nextPlaybackRate(2), DEFAULT_PLAYBACK_RATE);
});

test("speed: a stored value is read back safely, and a speed has a readable label", () => {
  assert.equal(parsePlaybackRate("1.25"), 1.25);
  assert.equal(parsePlaybackRate(0.75), 0.75);
  assert.equal(parsePlaybackRate("3"), DEFAULT_PLAYBACK_RATE, "a speed that does not exist");
  assert.equal(parsePlaybackRate("fast"), DEFAULT_PLAYBACK_RATE);
  assert.equal(parsePlaybackRate(null), DEFAULT_PLAYBACK_RATE);
  assert.equal(parsePlaybackRate(undefined), DEFAULT_PLAYBACK_RATE);
  assert.equal(formatPlaybackRate(1), "1\u00d7");
  assert.equal(formatPlaybackRate(0.75), "0.75\u00d7");
});

// --- Posters ------------------------------------------------------------------------------

/** Hue of a #rrggbb colour, 0-360. */
function hueOf(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  const hue =
    max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return (hue * 60 + 360) % 360;
}

test("posters: deterministic, one per passage, and never yellow or amber", () => {
  assert.deepEqual(posterArtFor("funny", 1), posterArtFor("funny", 1));
  assert.notEqual(
    posterArtFor("funny", 1).from,
    posterArtFor("serious", 1).from,
    "each mood has its own colour",
  );

  for (const seed of PASSAGE_SEEDS) {
    const art = posterArtFor(seed.tone, seed.order);
    assert.match(art.backgroundImage, /linear-gradient\(155deg/);
    for (const colour of [art.from, art.to]) {
      assert.match(colour, /^#[0-9a-f]{6}$/);
      const hue = hueOf(colour);
      assert.ok(
        hue < 38 || hue > 75,
        `${seed.slug}: ${colour} (hue ${Math.round(hue)}) is yellow/amber`,
      );
    }
  }
});

test("the four levels each look their own: a colour of their own and one more lit bar per step, never yellow or amber", () => {
  const looks = (["A1", "A2", "B1", "B2"] as const).map((level) => LEVEL_LOOKS[level]);
  assert.deepEqual(
    looks.map((look) => look.steps),
    [1, 2, 3, 4],
  );
  assert.equal(new Set(looks.map((look) => look.chip)).size, 4, "no two levels share a look");
  for (const look of looks) assert.doesNotMatch(look.chip, /yellow|amber|lime|orange/);
});

test("speaker colours repeat only after every colour has been used", () => {
  const first = [0, 1, 2, 3].map(speakerClassFor);
  assert.equal(new Set(first).size, 4);
  assert.equal(speakerClassFor(4), first[0]);
  assert.equal(
    speakerClassFor(-1),
    speakerClassFor(1),
    "an unknown speaker (-1) still gets a colour",
  );
});

// --- What a finished part counts toward -------------------------------------------

test("a learner's date is only believed when it can be somebody's today", () => {
  const now = Date.parse("2026-10-15T09:30:00Z");
  assert.equal(plausibleLearnerDate("2026-10-15", now), "2026-10-15");
  // Time zones reach a day either side of UTC.
  assert.equal(plausibleLearnerDate("2026-10-16", now), "2026-10-16");
  assert.equal(plausibleLearnerDate("2026-10-14", now), "2026-10-14");
  // …and no further: a crafted date must not move anybody's streak.
  assert.equal(plausibleLearnerDate("2026-10-20", now), null);
  assert.equal(plausibleLearnerDate("2030-01-01", now), null);
  assert.equal(plausibleLearnerDate("2026-02-30", now), null, "not a real date");
  assert.equal(plausibleLearnerDate("15/10/2026", now), null);
  assert.equal(plausibleLearnerDate(20261015, now), null);
  assert.equal(plausibleLearnerDate(undefined, now), null);
});

test("a progress save carries the learner's date only when it is believable", () => {
  const now = Date.parse("2026-10-15T09:30:00Z");
  const save = { passageId: "x-y", sectionsDone: 1, correct: 1, total: 1, completed: false };
  assert.equal(
    parsePassageProgressInput({ ...save, todayISO: "2026-10-15" }, now)?.todayISO,
    "2026-10-15",
  );
  // A wrong date never costs the learner their place — only the day-keyed extras.
  const crafted = parsePassageProgressInput({ ...save, todayISO: "1999-01-01" }, now);
  assert.ok(crafted, "the save itself is still accepted");
  assert.equal(crafted?.todayISO, null);
});

test("passage badges: the first one, then five and ten", () => {
  assert.deepEqual(passageBadgesFor(0), []);
  assert.deepEqual(passageBadgesFor(1), ["firstPassage"]);
  assert.deepEqual(passageBadgesFor(5), ["firstPassage", "passages5"]);
  assert.deepEqual(passageBadgesFor(12), ["firstPassage", "passages5", "passages10"]);
});

test("the passages quest is part of the daily-quest pool with real defaults", () => {
  assert.ok(QUEST_TYPES.includes("passages"));
  assert.ok(QUEST_DEFAULTS.passages.target >= 1);
  assert.ok(QUEST_DEFAULTS.passages.xp >= 0);
});

function summary(id: string, order: number, sectionCount = 4): PassageSummary {
  return {
    id,
    order,
    level: "A1",
    tone: "funny",
    icon: "book",
    title: id,
    titleAr: id,
    summary: "",
    summaryAr: "",
    isFree: true,
    sectionCount,
    sentenceCount: 20,
    estimatedMinutes: 4,
    wordGroupId: null,
    posterUrl: null,
  };
}

function progressFor(passageId: string, sectionsDone: number, completed = false): PassageProgress {
  return {
    passageId,
    sectionsDone,
    correctAnswers: 0,
    totalQuestions: 0,
    completedAt: completed ? "2026-10-15T09:00:00Z" : null,
  };
}

test("Home's card: finish what you started, else the first one not started, else nothing", () => {
  const list = [summary("a", 1), summary("b", 2), summary("c", 3)];

  // Nothing started: the first.
  const fresh = homeCardPick(list, new Map());
  assert.equal(fresh?.passage.id, "a");
  assert.equal(fresh?.mode, "next");
  assert.equal(fresh?.sectionsDone, 0);

  // One in progress comes before the first untouched one, and says how far.
  const started = homeCardPick(
    list,
    new Map([
      ["a", progressFor("a", 4, true)],
      ["b", progressFor("b", 2)],
    ]),
  );
  assert.equal(started?.passage.id, "b");
  assert.equal(started?.mode, "continue");
  assert.equal(started?.sectionsDone, 2);

  // Everything finished: no card.
  const all = new Map(list.map((item) => [item.id, progressFor(item.id, 4, true)]));
  assert.equal(homeCardPick(list, all), null);
  assert.equal(homeCardPick([], new Map()), null);
});

// --- Levels and the size of the type -------------------------------------------------

test("the passages cover A1, A2, B1 and B2, numbered 1, 2, 3… inside each level", () => {
  for (const [level, count] of [
    ["A1", 64],
    ["A2", 64],
    ["B1", 61],
    ["B2", 60],
  ] as const) {
    const orders = PASSAGE_SEEDS.filter((seed) => seed.level === level)
      .map((seed) => seed.order)
      .sort((a, b) => a - b);
    assert.deepEqual(
      orders,
      Array.from({ length: count }, (_, index) => index + 1),
      `level ${level}`,
    );
  }
});

test("a longer part is set in smaller type, so every part fits a screen", () => {
  assert.equal(passageTextSizeFor(0), "large");
  assert.equal(passageTextSizeFor(430), "large");
  assert.equal(passageTextSizeFor(431), "medium");
  assert.equal(passageTextSizeFor(540), "medium");
  assert.equal(passageTextSizeFor(541), "small");
  assert.equal(passageTextSizeFor(650), "small");
  assert.equal(passageTextSizeFor(651), "xsmall");
  // The authored levels land where they should: A1 big, B1 smaller.
  const sizes = (level: string) =>
    PASSAGE_SEEDS.filter((seed) => seed.level === level).flatMap((seed) =>
      seed.sections.map((section) =>
        passageTextSizeFor(section.lines.reduce((sum, line) => sum + line.en.length, 0)),
      ),
    );
  assert.ok(sizes("A1").every((size) => size === "large"));
  assert.ok(sizes("B1").some((size) => size !== "large"));
});

// --- Admin -> Passages: the rows, the narration, the voices ----------------------------------

test("the admin migration: one voice per character behind admin-only RLS, and two additive columns", () => {
  const sql = readMigration("20250337000000_passage_admin.sql");
  assert.match(sql, /create table if not exists passage_speaker_voices \(/);
  assert.match(sql, /primary key \(passage_id, speaker\)/);
  // A passage's voices go with it; a voice in use can't be deleted from under it.
  assert.match(sql, /passage_id text not null references passages \(id\) on delete cascade/);
  assert.match(sql, /voice_id text not null references voices \(id\) on delete restrict/);
  assert.match(sql, /alter table passage_speaker_voices enable row level security/);
  assert.match(sql, /create policy "Admins manage passage speaker voices"[\s\S]*is_admin/);
  assert.match(sql, /alter table passage_sentences add column if not exists say text/);
  assert.match(sql, /alter table passage_sentences add column if not exists pause jsonb/);
  assert.doesNotMatch(sql, /drop (table|column)/i, "nothing that exists is removed");
});

test("voice aliases: every alias but the narrator names a registered ElevenLabs voice, and no two share one", () => {
  const ids = Object.values(PASSAGE_VOICE_IDS);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^elevenlabs-[a-z0-9]+$/);
  assert.ok(
    !("narrator" in PASSAGE_VOICE_IDS),
    "the narrator is the site's default, never an id here",
  );
});

test("the insert script writes a line only when it is new or changed — never one an admin may be narrating", () => {
  const seed = PASSAGE_SEEDS[0]!;
  const rows = sentenceRowsFor(seed);
  const row = rows[0]!;
  const stored = {
    section_id: row.section_id,
    order_index: row.order_index,
    speaker: row.speaker,
    en: row.en,
    ar: row.ar,
    say: row.say,
    pause: row.pause,
  };
  // Exactly what the data says: left alone (whatever clip it has).
  assert.equal(sentenceIsCurrent(stored, row), true);
  assert.equal(
    sentenceIsCurrent(
      { ...stored, audio_url: "https://example.test/clip.mp3" } as typeof stored,
      row,
    ),
    true,
  );
  // New, or different in anything the data decides: written.
  assert.equal(sentenceIsCurrent(undefined, row), false);
  assert.equal(sentenceIsCurrent({ ...stored, en: stored.en + "!" }, row), false);
  assert.equal(sentenceIsCurrent({ ...stored, ar: "مختلف" }, row), false);
  assert.equal(sentenceIsCurrent({ ...stored, speaker: "Someone Else" }, row), false);
  assert.equal(sentenceIsCurrent({ ...stored, order_index: row.order_index + 1 }, row), false);
  assert.equal(sentenceIsCurrent({ ...stored, say: "something else" }, row), false);
  // jsonb keeps its keys in its own order: the same hint is still the same hint.
  const withHint = { ...row, pause: { after: "Suddenly,", length: "long" as const } };
  assert.equal(
    sentenceIsCurrent({ ...stored, pause: { length: "long", after: "Suddenly," } }, withHint),
    true,
  );
  assert.equal(sentenceIsCurrent({ ...stored, pause: { after: "Suddenly," } }, withHint), false);
});

test("seed rows: a passage's rows carry everything the data says, and nothing the admin owns", () => {
  let lines = 0;
  for (const seed of PASSAGE_SEEDS) {
    const rows = sentenceRowsFor(seed);
    lines += rows.length;
    assert.equal(
      rows.length,
      seed.sections.reduce((sum, section) => sum + section.lines.length, 0),
    );
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length);

    // say and pause are kept as authored (an empty say is no say).
    const authored = seed.sections.flatMap((section) => section.lines);
    rows.forEach((row, index) => {
      assert.equal(row.say, authored[index]!.say?.trim() ? authored[index]!.say!.trim() : null);
      assert.deepEqual(row.pause, authored[index]!.pause ?? null);
      assert.equal(row.speaker, authored[index]!.who ?? null);
    });

    const parts = sectionRowsFor(seed);
    assert.equal(parts.length, seed.sections.length);
    parts.forEach((part, index) => {
      assert.equal(part.passage_id, passageIdFor(seed.slug));
      assert.deepEqual(part.questions, storedQuestionsFor(seed, index));
    });

    // Who speaks: one row per character the narrator doesn't read, each with its own voice.
    const voiceRows = speakerVoiceRowsFor(seed);
    const characters = Object.entries(seed.cast).filter(([, alias]) => alias !== "narrator");
    assert.deepEqual(
      voiceRows.map((row) => row.speaker),
      characters.map(([name]) => name),
    );
    assert.equal(new Set(voiceRows.map((row) => row.voice_id)).size, voiceRows.length);
    for (const row of voiceRows) assert.equal(row.passage_id, passageIdFor(seed.slug));

    // The data never decides status, access or the order: those are the admin's.
    const fields = passageFieldsFor(seed);
    assert.ok(!("status" in fields) && !("is_free" in fields) && !("order_index" in fields));
    assert.equal(fields.word_group_id, wordGroupIdFor(seed.slug));

    const words = wordRowsFor(seed);
    assert.equal(words.length, seed.words.length);
    assert.ok(words.every((word) => word.group_id === wordGroupIdFor(seed.slug)));
    assert.deepEqual(
      words.map((word) => word.id),
      seed.words.map((word) => wordIdFor(seed.slug, word.word)),
    );

    const group = wordGroupRowFor(seed, 99, true);
    assert.equal(group.status, "draft");
    assert.equal(group.level, WORD_LIST_LEVEL[seed.level]);
    assert.equal(group.order_index, 99);
  }
  assert.ok(lines >= 676, "every authored line is checked");
});

test("pause hints stored as jsonb are read back safely", () => {
  assert.equal(parsePauseHint("none"), "none");
  assert.deepEqual(parsePauseHint({ after: "Suddenly,", length: "long" }), {
    after: "Suddenly,",
    length: "long",
  });
  assert.deepEqual(parsePauseHint({ before: true }), { before: true });
  assert.deepEqual(parsePauseHint({ before: true, length: "short" }), {
    before: true,
    length: "short",
  });
  for (const bad of [null, undefined, 3, "later", {}, { after: "" }, { before: false }, []]) {
    assert.equal(parsePauseHint(bad), undefined, JSON.stringify(bad));
  }
  assert.deepEqual(parsePauseHint({ after: "Wow,", length: "weird" }), { after: "Wow," });
});

test("narration from the database sends exactly what the authored data would have", () => {
  let checked = 0;
  for (const seed of PASSAGE_SEEDS) {
    const jobs = narrationJobsFor(sentencesOf(seed), { model: "eleven_v3" });
    const plain = narrationJobsFor(sentencesOf(seed), { model: "eleven_v3", pauses: false });
    let index = 0;
    for (const section of seed.sections) {
      section.lines.forEach((line, lineIndex) => {
        const job = jobs[index]!;
        assert.equal(
          job.sentenceId,
          sentenceIdFor(seed.slug, seed.sections.indexOf(section) + 1, lineIndex + 1),
        );
        assert.equal(
          job.text,
          narrationTextFor(line, {
            model: "eleven_v3",
            previousEn: section.lines[lineIndex - 1]?.en,
          }),
          job.sentenceId,
        );
        assert.equal(job.plain, spokenTextFor(line));
        assert.equal(plain[index]!.text, spokenTextFor(line));
        assert.equal(job.role, line.who ?? NARRATOR_ROLE);
        index += 1;
        checked += 1;
      });
    }
  }
  assert.ok(checked >= 676, "every authored line is compared");
});

test("a line's reaction is judged by the line before it in the same part only", () => {
  const sentences: NarrationSentence[] = [
    {
      id: "a",
      sectionId: "s1",
      speaker: null,
      en: "The dog ate the whole cake.",
      say: null,
      pause: null,
      audioUrl: null,
    },
    { id: "b", sectionId: "s2", speaker: null, en: "Wow.", say: null, pause: null, audioUrl: null },
  ];
  const jobs = narrationJobsFor(sentences, { model: "eleven_v3" });
  const sameParts = narrationJobsFor(
    sentences.map((sentence) => ({ ...sentence, sectionId: "s1" })),
    { model: "eleven_v3" },
  );
  // Across a part break "Wow." has nothing to react to; in one part it follows a long sentence.
  assert.equal(jobs[1]!.text, narrationTextFor({ en: "Wow." }, { model: "eleven_v3" }));
  assert.equal(
    sameParts[1]!.text,
    narrationTextFor(
      { en: "Wow." },
      { model: "eleven_v3", previousEn: "The dog ate the whole cake." },
    ),
  );
});

function voice(
  id: string,
  providerVoiceId = `provider-${id}`,
  gender: "female" | "male" = "female",
): NarrationVoice {
  return { id, name: `Voice ${id}`, gender, providerVoiceId, sampleAudioUrl: null };
}

function setupOf(
  assigned: Record<string, string>,
  options: { narrator?: string | null; voices?: NarrationVoice[] } = {},
): VoiceSetup {
  const voices = options.voices ?? ["n", "a", "b", "c"].map((id) => voice(id));
  return {
    assigned: new Map(Object.entries(assigned)),
    defaultNarratorVoiceId: options.narrator === undefined ? "n" : options.narrator,
    voices: new Map(voices.map((entry) => [entry.id, entry])),
  };
}

test("voices: the narrator falls back to the site default, a character nobody voiced to the narrator", () => {
  const { voiceFor, problems } = resolveNarrationVoices(
    [NARRATOR_ROLE, "Anna", "Email"],
    setupOf({ Anna: "a" }),
  );
  assert.deepEqual(problems, []);
  assert.equal(voiceFor.get(NARRATOR_ROLE)?.id, "n");
  assert.equal(voiceFor.get("Anna")?.id, "a");
  assert.equal(
    voiceFor.get("Email")?.id,
    "n",
    "a character with no voice of their own is read by the narrator",
  );

  // The passage's own narrator beats the site default.
  const own = resolveNarrationVoices(
    [NARRATOR_ROLE, "Anna"],
    setupOf({ narrator: "b", Anna: "a" }),
  );
  assert.equal(own.voiceFor.get(NARRATOR_ROLE)?.id, "b");
  assert.deepEqual(own.problems, []);
});

test("voices: two roles never share a voice, and nothing is narrated with a voice nobody chose", () => {
  const twins = resolveNarrationVoices(
    ["Anna", "Dan"],
    setupOf(
      { Anna: "a", Dan: "b" },
      { voices: [voice("n"), voice("a", "same"), voice("b", "same")] },
    ),
  );
  assert.ok(
    twins.problems.some((problem) => /Dan and Anna would speak with the same voice/.test(problem)),
  );

  // A character with the narrator's own voice is the same problem.
  const withNarrator = resolveNarrationVoices(
    ["Anna"],
    setupOf({ Anna: "a" }, { voices: [voice("n", "same"), voice("a", "same")] }),
  );
  assert.ok(withNarrator.problems.some((problem) => /Anna and the narrator/.test(problem)));

  const noNarrator = resolveNarrationVoices(["Anna"], setupOf({ Anna: "a" }, { narrator: null }));
  assert.ok(noNarrator.problems.some((problem) => /no narrator voice/.test(problem)));

  const unknown = resolveNarrationVoices(["Anna"], setupOf({ Anna: "ghost" }));
  assert.ok(
    unknown.problems.some((problem) => /Anna is not a registered|chosen for Anna/.test(problem)),
  );
});

test("the plan narrates what is missing, or everything with force, for one role, minus what a run already did", () => {
  const seed = seedBySlug("my-cat-is-my-boss");
  const ids = sentenceRowsFor(seed).map((row) => row.id);
  const clips = new Set(ids.slice(0, 3));
  const sentences = sentencesOf(seed, clips);
  const cast = Object.keys(seed.cast);
  const setup = setupOf(
    Object.fromEntries(
      speakerVoiceRowsFor(seed).map((row, index) => [row.speaker, ["a", "b", "c"][index]!]),
    ),
  );

  const missing = planNarration(sentences, setup, "eleven_v3");
  assert.deepEqual(missing.problems, []);
  assert.equal(missing.all.length, ids.length);
  assert.deepEqual(
    missing.jobs.map((job) => job.sentenceId),
    ids.slice(3),
  );

  const forced = planNarration(sentences, setup, "eleven_v3", { force: true });
  assert.equal(forced.jobs.length, ids.length);

  const one = planNarration(sentences, setup, "eleven_v3", { force: true, role: cast[0] });
  assert.ok(one.jobs.length > 0 && one.jobs.every((job) => job.role === cast[0]));

  const skipped = planNarration(sentences, setup, "eleven_v3", {
    force: true,
    skip: new Set(ids.slice(0, 10)),
  });
  assert.deepEqual(
    skipped.jobs.map((job) => job.sentenceId),
    ids.slice(10),
  );

  // A passage whose setup is wrong still plans, but says so: nothing narrates until it is fixed.
  const broken = planNarration(sentences, setupOf({}, { narrator: null }), "eleven_v3");
  assert.ok(broken.problems.length > 0);

  assert.deepEqual(rolesOf(sentences)[0], NARRATOR_ROLE);
  const cost = narrationCost(missing.jobs);
  assert.equal(cost.lines, missing.jobs.length);
  assert.equal(
    cost.characters,
    missing.jobs.reduce((sum, job) => sum + job.text.length, 0),
  );
});

test("the narrator is a reserved name: no character can be called that", () => {
  const seed = cloneSeed();
  const [name, alias] = Object.entries(seed.cast)[0]!;
  seed.cast = { ...seed.cast, Narrator: alias };
  delete seed.cast[name];
  for (const section of seed.sections) {
    for (const line of section.lines) if (line.who === name) line.who = "Narrator";
  }
  assert.ok(
    validatePassageSeed(seed).some((problem) => /can't be called "narrator"/.test(problem)),
  );
});

test("a Premium passage opens for a subscriber or an admin, a free one for everybody", () => {
  assert.equal(canOpenPassage({ isFree: true }, false), true);
  assert.equal(canOpenPassage({ isFree: false }, false), false);
  assert.equal(canOpenPassage({ isFree: false }, true), true);
  const mixed = [
    { id: "a", isFree: true },
    { id: "b", isFree: false },
    { id: "c", isFree: true },
  ];
  assert.deepEqual(
    openablePassages(mixed, false).map((passage) => passage.id),
    ["a", "c"],
  );
  assert.equal(openablePassages(mixed, true).length, 3);
});

test("import: an authored passage written out as JSON is accepted, as it is", () => {
  for (const seed of PASSAGE_SEEDS) {
    const parsed = parsePassageJson(JSON.stringify(seed));
    assert.deepEqual(parsed.problems, [], seed.slug);
    assert.deepEqual(parsed.seed, seed);
  }
});

test("import: bad JSON, a wrong shape and a broken rule are each said in plain words", () => {
  assert.match(parsePassageJson("{ nope").problems[0]!, /not valid JSON/);
  assert.match(parsePassageJson("[]").problems[0]!, /must be one passage/);
  assert.match(parsePassageJson("3").problems[0]!, /must be one passage/);

  const wrongShape = JSON.parse(JSON.stringify(cloneSeed())) as Record<string, unknown>;
  wrongShape.order = "first";
  wrongShape.cast = "Anna";
  wrongShape.sections = {};
  const shape = parsePassageJson(JSON.stringify(wrongShape));
  assert.equal(shape.seed, null);
  assert.ok(shape.problems.some((problem) => /order must be a whole number/.test(problem)));
  assert.ok(shape.problems.some((problem) => /cast must be an object/.test(problem)));
  assert.ok(shape.problems.some((problem) => /sections must be a list/.test(problem)));

  const badPause = structuredClone(cloneSeed());
  (badPause.sections[0]!.lines[0] as { pause?: unknown }).pause = 7;
  assert.ok(
    parsePassageJson(JSON.stringify(badPause)).problems.some((problem) =>
      /pause must be/.test(problem),
    ),
  );

  const brokenRule = cloneSeed();
  brokenRule.sections[0]!.question.answer = 9;
  const rule = parsePassageJson(JSON.stringify(brokenRule));
  assert.equal(rule.seed, null);
  assert.ok(rule.problems.some((problem) => /answer 9 is not one of/.test(problem)));

  // However much is wrong, a dozen problems are enough to start fixing.
  const hopeless = parsePassageJson(
    JSON.stringify({ sections: Array.from({ length: 40 }, () => 1) }),
  );
  assert.ok(hopeless.problems.length <= 12);
});

// --- Voices for all passages ------------------------------------------------------------------

function votes(id: string, assigned: Record<string, string>): PassageVoiceRows {
  return { passageId: id, title: `Passage ${id}`, assigned: new Map(Object.entries(assigned)) };
}

const castVoices = new Map(["n", "a", "b", "c", "d"].map((id) => [id, voice(id)] as const));

test("voice cast: replacing a voice changes the characters who have it, never a narrator row", () => {
  const passages = [
    votes("p1", { Tom: "a", Ann: "b" }),
    votes("p2", { Max: "a", narrator: "a" }),
    votes("p3", { Zed: "c" }),
  ];
  const changed = withCharacterVoiceReplaced(passages, "a", "d");
  assert.deepEqual(
    changed.map((passage) => passage.passageId),
    ["p1", "p2"],
  );
  assert.equal(changed[0]!.assigned.get("Tom"), "d");
  assert.equal(changed[0]!.assigned.get("Ann"), "b");
  assert.equal(changed[1]!.assigned.get("Max"), "d");
  assert.equal(changed[1]!.assigned.get("narrator"), "a", "a narrator row is never touched");
  assert.equal(passages[0]!.assigned.get("Tom"), "a", "the originals are left as they were");
  assert.deepEqual(withCharacterVoiceReplaced(passages, "zzz", "d"), []);
});

test("voice cast: the narrator of all passages is set, or given back to the site default", () => {
  const passages = [
    votes("p1", { Tom: "a" }),
    votes("p2", { narrator: "b" }),
    votes("p3", { narrator: "c" }),
  ];
  assert.deepEqual(
    withNarratorSet(passages, "b").map((passage) => passage.passageId),
    ["p1", "p3"],
    "a passage that already has it is left alone",
  );
  const back = withNarratorSet(passages, null);
  assert.deepEqual(
    back.map((passage) => passage.passageId),
    ["p2", "p3"],
  );
  assert.ok(back.every((passage) => !passage.assigned.has("narrator")));
  assert.equal(passages[1]!.assigned.get("narrator"), "b", "the originals are left as they were");
});

test("voice cast: a change that gives one voice to two roles of a passage is found", () => {
  // A character takes the voice another character already has.
  const twins = voiceClashes(
    withCharacterVoiceReplaced([votes("p1", { Tom: "a", Ann: "b" })], "a", "b"),
    "n",
    castVoices,
  );
  assert.equal(twins.length, 1);
  assert.match(twins[0]!, /“Passage p1”: .* would speak with the same voice/);

  // A character takes the narrator's voice — the passage's own, or the site default when it has none.
  assert.equal(
    voiceClashes(withNarratorSet([votes("p1", { Tom: "a" })], "a"), "n", castVoices).length,
    1,
  );
  assert.equal(
    voiceClashes(withCharacterVoiceReplaced([votes("p1", { Tom: "a" })], "a", "n"), "n", castVoices)
      .length,
    1,
  );

  // Two registered voices that are one ElevenLabs voice count as the same.
  const same = new Map(
    [voice("n"), voice("x", "shared"), voice("y", "shared")].map(
      (entry) => [entry.id, entry] as const,
    ),
  );
  const shared = voiceClashes(
    withCharacterVoiceReplaced([votes("p1", { Tom: "x", Ann: "z" })], "z", "y"),
    "n",
    same,
  );
  assert.equal(shared.length, 1);
  assert.match(shared[0]!, /same voice/);

  // A fine change says nothing.
  assert.deepEqual(
    voiceClashes(
      withCharacterVoiceReplaced([votes("p1", { Tom: "a" })], "a", "d"),
      "n",
      castVoices,
    ),
    [],
  );
});

test("voice cast: the summary counts the voices of the characters and says how the narrator stands", () => {
  const passages = [
    votes("p1", { Tom: "a", Ann: "b" }),
    votes("p2", { Max: "a" }),
    votes("p3", { Zed: "a", Kim: "c" }),
  ];
  const summary = summarizeVoiceCast(passages);
  assert.deepEqual(summary.characters, [
    { voiceId: "a", characters: 3, passages: 3 },
    { voiceId: "b", characters: 1, passages: 1 },
    { voiceId: "c", characters: 1, passages: 1 },
  ]);
  assert.deepEqual(summary.narrator, { mode: "default", voiceId: null, passagesWithOwn: 0 });

  const withNarrator = (narrators: (string | null)[]) =>
    summarizeVoiceCast(
      passages.map((passage, index) =>
        votes(passage.passageId, {
          ...Object.fromEntries(passage.assigned),
          ...(narrators[index] ? { narrator: narrators[index]! } : {}),
        }),
      ),
    ).narrator;
  assert.deepEqual(withNarrator(["n", "n", "n"]), {
    mode: "same",
    voiceId: "n",
    passagesWithOwn: 3,
  });
  assert.deepEqual(withNarrator(["n", "n", null]), {
    mode: "mixed",
    voiceId: null,
    passagesWithOwn: 2,
  });
  assert.deepEqual(withNarrator(["n", "b", "n"]), {
    mode: "mixed",
    voiceId: null,
    passagesWithOwn: 3,
  });
});

// --- Every level is harder than the one below ---------------------------------------------------

/** The measures a reader feels as "harder": longer words, longer sentences, longer questions. */
function difficultyOf(level: string) {
  const seeds = PASSAGE_SEEDS.filter((seed) => seed.level === level);
  const lines = seeds.flatMap((seed) =>
    seed.sections.flatMap((section) => section.lines.map((line) => line.en)),
  );
  const words = lines.flatMap((line) => tokensOf(line));
  const sentences = lines.flatMap((line) => line.split(/(?<=[.!?])\s+/)).filter(Boolean);
  const questions = seeds.flatMap((seed) => [
    ...seed.sections.map((section) => section.question),
    seed.closing,
  ]);
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  return {
    longWords: words.filter((word) => word.length >= 8).length / words.length,
    sentenceWords: mean(sentences.map((sentence) => tokensOf(sentence).length)),
    promptWords: mean(questions.map((question) => tokensOf(question.en).length)),
    optionWords: mean(
      questions.map((question) =>
        mean(question.options.map((option) => tokensOf(option.en).length)),
      ),
    ),
    optionCount: mean(questions.map((question) => question.options.length)),
  };
}

test("each level is harder than the one below it, and B2 really is: longer words, longer sentences, longer questions, one more option", () => {
  const ladder = (["A1", "A2", "B1", "B2"] as const).map((level) => ({
    level,
    ...difficultyOf(level),
  }));
  for (let index = 1; index < ladder.length; index += 1) {
    const [below, level] = [ladder[index - 1]!, ladder[index]!];
    for (const measure of ["longWords", "sentenceWords", "promptWords", "optionWords"] as const) {
      assert.ok(
        level[measure] > below[measure],
        `${level.level} is not harder than ${below.level} in ${measure}: ${level[measure].toFixed(2)} against ${below[measure].toFixed(2)}`,
      );
    }
  }
  // B2 asks four options, every other level three: a guess is no longer a one-in-three chance.
  assert.equal(difficultyOf("B2").optionCount, 4);
  for (const level of ["A1", "A2", "B1"]) assert.equal(difficultyOf(level).optionCount, 3);
});

test("B2's right answer is spread over all four options", () => {
  const answers = PASSAGE_SEEDS.filter((seed) => seed.level === "B2").flatMap((seed) => [
    ...seed.sections.map((section) => section.question.answer),
    seed.closing.answer,
  ]);
  for (let position = 0; position < 4; position += 1) {
    const share = answers.filter((answer) => answer === position).length / answers.length;
    assert.ok(
      share >= 0.15 && share <= 0.4,
      `option ${position + 1} holds ${Math.round(share * 100)}%`,
    );
  }
});

// --- No lesson is ever repeated -----------------------------------------------------------------

function content(overrides: Partial<ContentFingerprint> & { label: string }): ContentFingerprint {
  return { title: "", summary: "", lines: [], questions: [], ...overrides };
}

test("no lesson is repeated: no two authored passages share a title, premise, wording, subject or question", () => {
  const findings = findDuplicates(PASSAGE_SEEDS.map(seedFingerprint));
  assert.deepEqual(findings.map(describeFinding), []);
});

test("titles are compared without their article or punctuation", () => {
  assert.equal(titleKey("The Quiet Neighbor"), "quiet neighbor");
  assert.equal(titleKey("Quiet neighbor!"), "quiet neighbor");
  assert.equal(titleKey("A Seat at the Table"), "seat at the table");
  assert.equal(titleKey("The"), "the", "a title that is only an article keeps it");
});

test("the same story told again is found, a different one is not", () => {
  const original = content({
    label: "Passage “The Biggest Pumpkin”",
    title: "The Biggest Pumpkin",
    summary: "Henry had one goal this autumn: to beat Mrs. Dale and her pumpkin.",
    lines: [
      "Every October, the county fair held a contest for the biggest pumpkin.",
      "Henry planted one special seed in the sunniest corner of his garden.",
      "He watered it every morning and talked to it the whole time.",
    ],
    questions: ["Who had won the contest for eleven years?"],
  });

  // The same title, with or without its article.
  assert.match(
    compareContent(original, content({ label: "Story", title: "Biggest Pumpkin" })).join(" "),
    /the same title/,
  );
  // Almost the same title.
  assert.match(
    compareContent(original, content({ label: "Story", title: "The Biggest Pumpkin Ever" })).join(
      " ",
    ),
    /almost the same title/,
  );
  // Borrowed wording: three runs of four words are enough.
  assert.match(
    compareContent(
      original,
      content({
        label: "Story",
        title: "Garden Giants",
        lines: [
          "Every October, the county fair held a contest for the biggest pumpkin of all.",
          "Someone planted one special seed in the sunniest corner of his garden.",
          "He watered it every morning and talked to it the whole time, honestly.",
        ],
      }),
    ).join(" "),
    /runs of four words in common/,
  );
  // The same premise in other words.
  assert.match(
    compareContent(
      original,
      content({
        label: "Story",
        title: "Autumn Giant",
        summary: "Henry had one goal this autumn: to beat Mrs. Dale and her pumpkin at the fair.",
      }),
    ).join(" "),
    /premise/,
  );
  // The same question.
  assert.match(
    compareContent(
      original,
      content({
        label: "Story",
        title: "Orange",
        questions: ["Who had won the contest for eleven years?"],
      }),
    ).join(" "),
    /the same question/,
  );

  // A different story — even one about a garden — is not a repeat.
  assert.deepEqual(
    compareContent(
      original,
      content({
        label: "Story",
        title: "The Vacant Lot",
        summary: "Everyone agreed the vacant lot was an eyesore. Nobody agreed on what to do.",
        lines: [
          "For nineteen years, the vacant lot had collected broken bottles and weeds.",
          "Ruth walked onto the lot with a shovel and a bag of seeds.",
        ],
        questions: ["What does Ruth's expression suggest about her decision?"],
      }),
    ),
    [],
  );
  // A short question that every story might ask is not a repeat.
  assert.deepEqual(
    compareContent(
      content({ label: "A", title: "Alpha", questions: ["Who is Mr. Stone?"] }),
      content({ label: "B", title: "Beta", questions: ["Who is Mr. Stone?"] }),
    ),
    [],
  );
});

// --- The order an admin arranges --------------------------------------------------

test("a requested order must be exactly the passages the level holds", () => {
  const level = ["a", "b", "c"];
  assert.equal(reorderProblem(level, ["c", "a", "b"]), null);
  assert.equal(reorderProblem(level, ["a", "b", "c"]), null);
  assert.ok(reorderProblem(level, ["a", "b"]), "a passage left out");
  assert.ok(reorderProblem(level, ["a", "b", "c", "d"]), "a passage that is not there");
  assert.ok(reorderProblem(level, ["a", "a", "b"]), "a passage listed twice");
  assert.ok(reorderProblem(level, ["a", "b", "x"]), "a passage of another level");
  assert.ok(reorderProblem(level, "abc"), "not a list");
  assert.ok(reorderProblem(level, ["a", 2, "c"]), "not all ids");
});

test("a new order renumbers 1..n and touches only the passages whose place changes", () => {
  const level = [
    { id: "a", order: 1 },
    { id: "b", order: 2 },
    { id: "c", order: 3 },
    { id: "d", order: 4 },
  ];
  assert.deepEqual(planRenumbering(level, ["a", "b", "c", "d"]), []);
  // The last one to the front: everyone else moves one place down.
  assert.deepEqual(planRenumbering(level, ["d", "a", "b", "c"]), [
    { id: "d", from: 4, to: 1 },
    { id: "a", from: 1, to: 2 },
    { id: "b", from: 2, to: 3 },
    { id: "c", from: 3, to: 4 },
  ]);
  // Two swapped: only those two change.
  assert.deepEqual(planRenumbering(level, ["a", "c", "b", "d"]), [
    { id: "c", from: 3, to: 2 },
    { id: "b", from: 2, to: 3 },
  ]);
  // Numbers with a gap (a deleted passage) are closed up.
  assert.deepEqual(
    planRenumbering(
      [
        { id: "a", order: 1 },
        { id: "b", order: 4 },
      ],
      ["a", "b"],
    ),
    [{ id: "b", from: 4, to: 2 }],
  );
});

test("a passage that moves can always land on a place nobody else holds", () => {
  // The database's (level, order_index) is unique: the places a moving passage lands on must be free
  // once every moving passage is parked, so the two-step write can never collide.
  const level = [1, 2, 3, 4, 5, 6].map((order) => ({ id: `p${order}`, order }));
  const requested = ["p6", "p2", "p1", "p5", "p3", "p4"];
  const moves = planRenumbering(level, requested);
  const movingIds = new Set(moves.map((move) => move.id));
  const stayingPlaces = new Set(level.filter((p) => !movingIds.has(p.id)).map((p) => p.order));
  const targets = moves.map((move) => move.to);
  assert.equal(new Set(targets).size, targets.length, "no two passages land on the same place");
  for (const target of targets) assert.ok(!stayingPlaces.has(target), `place ${target} is free`);
  // And together with the passages that stay, the level ends up numbered 1..n.
  assert.deepEqual(
    [...stayingPlaces, ...targets].sort((x, y) => x - y),
    [1, 2, 3, 4, 5, 6],
  );
});

test("a new passage takes its own place when free, otherwise goes after the last", () => {
  assert.equal(positionForNewPassage([1, 2, 3], 4), 4);
  assert.equal(positionForNewPassage([1, 2, 3], 2), 4);
  assert.equal(positionForNewPassage([], 1), 1);
  assert.equal(positionForNewPassage([1, 2, 5], 5), 6);
  assert.equal(positionForNewPassage([1, 2, 3], 0), 4);
  assert.equal(positionForNewPassage([1, 2, 3], Number.NaN), 4);
});

test("moving a passage by one place", () => {
  const ids = ["a", "b", "c"];
  assert.deepEqual(movedBy(ids, 1, -1), ["b", "a", "c"]);
  assert.deepEqual(movedBy(ids, 1, 1), ["a", "c", "b"]);
  assert.deepEqual(movedBy(ids, 0, -1), ids, "the first cannot go up");
  assert.deepEqual(movedBy(ids, 2, 1), ids, "the last cannot go down");
  assert.deepEqual(ids, ["a", "b", "c"], "the original list is left alone");
});

// --- German passages: who is a woman and who is a man, from the English twin -----------

import { englishTwinId, germanTwinRoles, isGermanPassage } from "@/lib/passages/german-twin";

test("a German passage is the `de-` twin of an English one", () => {
  assert.equal(isGermanPassage("de-the-wrong-number"), true);
  assert.equal(isGermanPassage("the-wrong-number"), false);
  assert.equal(englishTwinId("de-the-wrong-number"), "the-wrong-number");
  assert.equal(englishTwinId("the-wrong-number"), null);
});

test("German characters take their man/woman from the English character who says the same lines", () => {
  const english = [
    { speaker: null },
    { speaker: "Mrs. Walker" },
    { speaker: "Dylan" },
    { speaker: "Mrs. Walker" },
    { speaker: null },
  ];
  const german = [
    { speaker: null },
    { speaker: "Frau Walker" },
    { speaker: "Dylan" },
    { speaker: "Frau Walker" },
    { speaker: null },
  ];
  const genders: Record<string, "female" | "male"> = {
    "Mrs. Walker": "female",
    Dylan: "male",
    narrator: "male",
  };
  const roles = germanTwinRoles(german, english, (role) => genders[role] ?? null);
  assert.deepEqual(roles.get("Frau Walker"), { twin: "Mrs. Walker", gender: "female" });
  assert.deepEqual(roles.get("Dylan"), { twin: "Dylan", gender: "male" });
  assert.deepEqual(roles.get(NARRATOR_ROLE), { twin: NARRATOR_ROLE, gender: "male" });
});

test("an English role without a voice of its own gives no gender, and passages that don't line up give nothing", () => {
  const roles = germanTwinRoles([{ speaker: "E-Mail" }], [{ speaker: "Email" }], () => null);
  assert.deepEqual(roles.get("E-Mail"), { twin: "Email", gender: null });
  assert.equal(
    germanTwinRoles([{ speaker: null }], [{ speaker: null }, { speaker: null }], () => "male").size,
    0,
  );
  assert.equal(germanTwinRoles([], [], () => "male").size, 0);
});

// --- Series (permission passageSeries) ---------------------------------------------------------

test("every series episode is an authored passage, and says its place and what comes next", () => {
  for (const id of SERIES_PASSAGE_IDS) {
    assert.ok(
      PASSAGE_SEEDS.some((seed) => seed.slug === id),
      id,
    );
    for (const locale of [null, "ar", "es", "tr"] as const) {
      const episode = episodeOf(id, locale);
      assert.ok(episode && episode.seriesTitle && episode.next);
      assert.ok(episode.number >= 1 && episode.number <= episode.total);
      assert.ok(seriesLabels(locale).episode(episode.number, episode.total));
    }
  }
  assert.equal(episodeOf("did-you-eat", "ar"), null);
});

test("the series of the learner's level comes first, then the nearest", () => {
  const episodes = SERIES_PASSAGE_IDS.map((id) => ({ id }));
  const shown = (level: number | null) =>
    seriesForLearner(episodes, level).map((entry) => [entry.series.id, entry.yours]);
  assert.deepEqual(shown(1), [
    ["red-book", true],
    ["the-other-me", true],
    ["six-penguins", true],
    ["same-class", true],
    ["monday-again", true],
    ["restaurant-twelve", true],
    ["the-parrot-knows", true],
    ["painted-house", false],
    ["a-car-called-betty", false],
    ["one-goal-season", false],
    ["the-house-on-palm-street", false],
    ["who-killed-the-cake", false],
    ["grandson-for-rent", false],
    ["the-good-thief", false],
    ["seven-days-of-snow", false],
    ["dads-truck", false],
    ["line-three", false],
    ["no-signal", false],
    ["nobody-is-filming", false],
    ["notes-to-myself", false],
    ["the-sorry-office", false],
    ["the-seventh-lock", false],
    ["the-ghostwriter", false],
    ["employee-of-the-year", false],
    ["second-opinion", false],
    ["box-212", false],
    ["the-man-from-velmora", false],
    ["seven-seconds", false],
  ]);
  assert.deepEqual(shown(2), [
    ["painted-house", true],
    ["a-car-called-betty", true],
    ["one-goal-season", true],
    ["the-house-on-palm-street", true],
    ["who-killed-the-cake", true],
    ["grandson-for-rent", true],
    ["the-good-thief", true],
    ["seven-days-of-snow", false],
    ["dads-truck", false],
    ["line-three", false],
    ["no-signal", false],
    ["nobody-is-filming", false],
    ["notes-to-myself", false],
    ["the-sorry-office", false],
    ["red-book", false],
    ["the-other-me", false],
    ["six-penguins", false],
    ["same-class", false],
    ["monday-again", false],
    ["restaurant-twelve", false],
    ["the-parrot-knows", false],
    ["the-seventh-lock", false],
    ["the-ghostwriter", false],
    ["employee-of-the-year", false],
    ["second-opinion", false],
    ["box-212", false],
    ["the-man-from-velmora", false],
    ["seven-seconds", false],
  ]);
  assert.deepEqual(shown(3), [
    ["seven-days-of-snow", true],
    ["dads-truck", true],
    ["line-three", true],
    ["no-signal", true],
    ["nobody-is-filming", true],
    ["notes-to-myself", true],
    ["the-sorry-office", true],
    ["the-seventh-lock", false],
    ["the-ghostwriter", false],
    ["employee-of-the-year", false],
    ["second-opinion", false],
    ["box-212", false],
    ["the-man-from-velmora", false],
    ["seven-seconds", false],
    ["painted-house", false],
    ["a-car-called-betty", false],
    ["one-goal-season", false],
    ["the-house-on-palm-street", false],
    ["who-killed-the-cake", false],
    ["grandson-for-rent", false],
    ["the-good-thief", false],
    ["red-book", false],
    ["the-other-me", false],
    ["six-penguins", false],
    ["same-class", false],
    ["monday-again", false],
    ["restaurant-twelve", false],
    ["the-parrot-knows", false],
  ]);
  // Level 4, the hardest a learner can choose, is the B2 series' own.
  assert.deepEqual(shown(4), [
    ["the-seventh-lock", true],
    ["the-ghostwriter", true],
    ["employee-of-the-year", true],
    ["second-opinion", true],
    ["box-212", true],
    ["the-man-from-velmora", true],
    ["seven-seconds", true],
    ["seven-days-of-snow", false],
    ["dads-truck", false],
    ["line-three", false],
    ["no-signal", false],
    ["nobody-is-filming", false],
    ["notes-to-myself", false],
    ["the-sorry-office", false],
    ["painted-house", false],
    ["a-car-called-betty", false],
    ["one-goal-season", false],
    ["the-house-on-palm-street", false],
    ["who-killed-the-cake", false],
    ["grandson-for-rent", false],
    ["the-good-thief", false],
    ["red-book", false],
    ["the-other-me", false],
    ["six-penguins", false],
    ["same-class", false],
    ["monday-again", false],
    ["restaurant-twelve", false],
    ["the-parrot-knows", false],
  ]);
  // A learner who chose no level starts from A1, and no series is called theirs.
  assert.deepEqual(shown(null), [
    ["red-book", false],
    ["the-other-me", false],
    ["six-penguins", false],
    ["same-class", false],
    ["monday-again", false],
    ["restaurant-twelve", false],
    ["the-parrot-knows", false],
    ["painted-house", false],
    ["a-car-called-betty", false],
    ["one-goal-season", false],
    ["the-house-on-palm-street", false],
    ["who-killed-the-cake", false],
    ["grandson-for-rent", false],
    ["the-good-thief", false],
    ["seven-days-of-snow", false],
    ["dads-truck", false],
    ["line-three", false],
    ["no-signal", false],
    ["nobody-is-filming", false],
    ["notes-to-myself", false],
    ["the-sorry-office", false],
    ["the-seventh-lock", false],
    ["the-ghostwriter", false],
    ["employee-of-the-year", false],
    ["second-opinion", false],
    ["box-212", false],
    ["the-man-from-velmora", false],
    ["seven-seconds", false],
  ]);
  assert.deepEqual(seriesForLearner([], 1), []);
});

test("cefrLevels: Beginner reads A1 then A2 (both its own), Intermediate B1, Advanced B2", () => {
  const episodes = SERIES_PASSAGE_IDS.map((id) => ({ id }));
  const shown = (level: number | null) =>
    seriesForLearner(episodes, level, true).map((entry) => [entry.series.id, entry.yours]);
  assert.deepEqual(shown(1).slice(0, 15), [
    ["red-book", true],
    ["the-other-me", true],
    ["six-penguins", true],
    ["same-class", true],
    ["monday-again", true],
    ["restaurant-twelve", true],
    ["the-parrot-knows", true],
    ["painted-house", true],
    ["a-car-called-betty", true],
    ["one-goal-season", true],
    ["the-house-on-palm-street", true],
    ["who-killed-the-cake", true],
    ["grandson-for-rent", true],
    ["the-good-thief", true],
    ["seven-days-of-snow", false],
  ]);
  assert.deepEqual(shown(2).slice(0, 8), [
    ["seven-days-of-snow", true],
    ["dads-truck", true],
    ["line-three", true],
    ["no-signal", true],
    ["nobody-is-filming", true],
    ["notes-to-myself", true],
    ["the-sorry-office", true],
    ["the-seventh-lock", false],
  ]);
  assert.deepEqual(shown(3).slice(0, 8), [
    ["the-seventh-lock", true],
    ["the-ghostwriter", true],
    ["employee-of-the-year", true],
    ["second-opinion", true],
    ["box-212", true],
    ["the-man-from-velmora", true],
    ["seven-seconds", true],
    ["seven-days-of-snow", false],
  ]);
  assert.deepEqual(shown(null).slice(0, 1), [["red-book", false]]);
  // The day's own series follows the same map.
  const free = episodes.map((episode) => ({ ...episode, isFree: true }));
  const firstOf = (level: number) =>
    PASSAGE_SERIES.find((series) =>
      series.episodes.some(
        (one) => one.passageId === dayEpisodes(free, level, false, true).upcoming[0]?.id,
      ),
    )?.level;
  assert.equal(firstOf(1), "A1");
  assert.equal(firstOf(2), "B1");
  assert.equal(firstOf(3), "B2");
});

test("the day's episode is the one finished today, else the first one still to finish", () => {
  const dayOf = (iso: string) => iso.slice(0, 10);
  const episodes = ["one", "two", "three"];
  const pick = (progress: { passageId: string; completedAt: string | null }[]) =>
    seriesDayEpisode({ episodes, progress, todayISO: "2026-11-28", dayOf });
  assert.equal(pick([]), "one");
  assert.equal(pick([{ passageId: "one", completedAt: null }]), "one");
  // Finished today: the day stays on it, so its lines and words are the day's.
  assert.equal(pick([{ passageId: "one", completedAt: "2026-11-28T08:00:00Z" }]), "one");
  assert.equal(pick([{ passageId: "one", completedAt: "2026-11-27T08:00:00Z" }]), "two");
  // Every written episode finished before today: the day goes back to the usual passages.
  assert.equal(
    pick(episodes.map((id) => ({ passageId: id, completedAt: "2026-11-26T08:00:00Z" }))),
    null,
  );
  assert.equal(seriesDayEpisode({ episodes: [], progress: [], todayISO: "x", dayOf }), null);
});

test("a free learner's day starts only with their own level's free episode", () => {
  const episode = (id: string, isFree: boolean) => ({ id, isFree });
  const episodes = [
    episode("open-on-your-first-day", true),
    episode("a-letter-from-nora", false),
    episode("a-red-bicycle", true),
    episode("blue-fingers", false),
  ];
  const ids = (list: { id: string }[]) => list.map((one) => one.id);
  const free = dayEpisodes(episodes, 2, false);
  assert.deepEqual(ids(free.upcoming), ["a-red-bicycle"]);
  // Another level's free episode stays openable, so one finished today is still the day's.
  assert.deepEqual(ids(free.open), ["a-red-bicycle", "open-on-your-first-day"]);
  assert.equal(
    seriesDayEpisode({
      episodes: ids(free.open),
      upcoming: ids(free.upcoming),
      progress: [{ passageId: "a-red-bicycle", completedAt: "2026-11-28T08:00:00Z" }],
      todayISO: "2026-11-29",
      dayOf: (iso) => iso.slice(0, 10),
    }),
    null,
  );
  const paid = dayEpisodes(episodes, 2, true);
  assert.deepEqual(ids(paid.upcoming), ids(paid.open));
  assert.equal(paid.open.length, 4);
});

test("the episode strip names the series as on its cover and ticks only its finished episodes", () => {
  const done = (passageId: string, completedAt: string | null) => ({
    passageId,
    sectionsDone: 4,
    correctAnswers: 0,
    totalQuestions: 0,
    completedAt,
  });
  const strip = episodeStripFor("too-much-salt", "Too Much Salt", [
    done("the-road-is-closed", "2026-11-29T10:00:00Z"),
    done("too-much-salt", null),
    done("open-on-your-first-day", "2026-11-29T10:00:00Z"),
  ]);
  assert.deepEqual(strip, {
    seriesId: "seven-days-of-snow",
    seriesTitle: "Seven Days of Snow",
    number: 2,
    total: 7,
    episodeTitle: "Too Much Salt",
    done: [1],
  });
  assert.equal(episodeStripFor("not-a-series-passage", "x", []), null);
});
