import { test } from "node:test";
import assert from "node:assert/strict";

import { ROLLOUT_IDS, ROLLOUTS } from "./catalog";
import { rolloutAudience } from "./ids";
import {
  MAX_ROLLOUT_EMAILS,
  closedRollouts,
  defaultRolloutConfig,
  evaluateRollouts,
  isRolloutOpen,
  learnerSharePercent,
  rolloutBucket,
  normalizeEmail,
  parseEmailList,
  sanitizeRolloutConfig,
  sanitizeRolloutEntry,
  visitorShare,
  withRolloutDependencies,
} from "./config";
import type { RolloutEntry, RolloutViewer } from "./config";

const guest: RolloutViewer = { isAdmin: false, userId: null, email: null, preview: false };
const learner: RolloutViewer = {
  isAdmin: false,
  userId: "user-sara",
  email: "Sara@Example.com",
  preview: false,
};
const stranger: RolloutViewer = {
  isAdmin: false,
  userId: "user-other",
  email: "other@example.com",
  preview: false,
};
const admin: RolloutViewer = {
  isAdmin: true,
  userId: "user-boss",
  email: "boss@example.com",
  preview: false,
};
const previewing: RolloutViewer = { isAdmin: false, userId: null, email: null, preview: true };

function entry(overrides: Partial<RolloutEntry> = {}): RolloutEntry {
  return { mode: "admin", percent: 100, emails: [], ...overrides };
}

test("every feature starts as Admins only", () => {
  const config = defaultRolloutConfig();
  for (const id of ROLLOUT_IDS) {
    assert.equal(config[id].mode, "admin", id);
    assert.deepEqual(config[id].emails, [], id);
  }
});

test("every feature in the catalog has a title, a description and a known audience", () => {
  for (const id of ROLLOUT_IDS) {
    const def = ROLLOUTS[id];
    assert.equal(def.id, id);
    assert.ok(def.title.length > 3, id);
    assert.ok(def.description.length > 40, id);
    assert.ok(def.audience === "learner" || def.audience === "visitor", id);
    assert.equal(rolloutAudience(id), def.audience, id);
  }
});

test("normalizeEmail: trims, lowercases and rejects what is not an email", () => {
  assert.equal(normalizeEmail("  Sara@Example.COM "), "sara@example.com");
  assert.equal(normalizeEmail("not an email"), null);
  assert.equal(normalizeEmail("a@b"), null);
  assert.equal(normalizeEmail("<x>@y.com"), null);
  assert.equal(normalizeEmail(""), null);
  assert.equal(normalizeEmail(`${"a".repeat(250)}@example.com`), null);
});

test("parseEmailList: one per line, commas, semicolons or spaces; unique; invalid ones reported", () => {
  const parsed = parseEmailList("a@x.com\nB@X.com, c@x.com; a@x.com  oops\n\n d@x.com");
  assert.deepEqual(parsed.emails, ["a@x.com", "b@x.com", "c@x.com", "d@x.com"]);
  assert.deepEqual(parsed.invalid, ["oops"]);
  assert.deepEqual(parseEmailList("  \n "), { emails: [], invalid: [] });
});

test("sanitizeRolloutEntry: an unknown mode is Admins only, and the percent is kept in range", () => {
  assert.equal(sanitizeRolloutEntry("sessionEnd", { mode: "everybody" }).mode, "admin");
  assert.equal(sanitizeRolloutEntry("sessionEnd", null).mode, "admin");
  assert.equal(
    sanitizeRolloutEntry("shortFirstRun", { mode: "everyone", percent: 250 }).percent,
    100,
  );
  assert.equal(sanitizeRolloutEntry("shortFirstRun", { mode: "everyone", percent: -3 }).percent, 1);
  assert.equal(
    sanitizeRolloutEntry("shortFirstRun", { mode: "everyone", percent: "x" }).percent,
    50,
  );
});

test("sanitizeRolloutEntry: a feature for first-time visitors cannot use a list of emails", () => {
  assert.equal(
    sanitizeRolloutEntry("shortFirstRun", { mode: "emails", emails: ["a@x.com"] }).mode,
    "admin",
  );
  assert.equal(
    sanitizeRolloutEntry("sessionEnd", { mode: "emails", emails: ["a@x.com"] }).mode,
    "emails",
  );
});

test("sanitizeRolloutEntry: the email list is cleaned, de-duplicated and capped", () => {
  const cleaned = sanitizeRolloutEntry("sessionEnd", {
    mode: "emails",
    emails: [" A@x.com ", "a@x.com", "junk", 7, "b@x.com"],
  });
  assert.deepEqual(cleaned.emails, ["a@x.com", "b@x.com"]);
  const many = Array.from(
    { length: MAX_ROLLOUT_EMAILS + 40 },
    (_unused, index) => `u${index}@x.com`,
  );
  assert.equal(
    sanitizeRolloutEntry("sessionEnd", { mode: "emails", emails: many }).emails.length,
    MAX_ROLLOUT_EMAILS,
  );
});

test("sanitizeRolloutConfig: a feature with no row stays Admins only, unknown features are ignored", () => {
  const config = sanitizeRolloutConfig([
    { feature: "sessionEnd", mode: "everyone", percent: 100, emails: [] },
    { feature: "notAFeature", mode: "everyone" },
    "garbage",
  ]);
  assert.equal(config.sessionEnd.mode, "everyone");
  assert.equal(config.levelFloor.mode, "admin");
  assert.deepEqual(Object.keys(config).sort(), [...ROLLOUT_IDS].sort());
  assert.equal(sanitizeRolloutConfig(null).sessionEnd.mode, "admin");
});

test("isRolloutOpen: Admins only opens for admins and an admin's preview browser, nobody else", () => {
  const closed = entry({ mode: "admin", emails: ["sara@example.com"] });
  assert.equal(isRolloutOpen(closed, admin, "sessionEnd"), true);
  assert.equal(isRolloutOpen(closed, previewing, "sessionEnd"), true);
  assert.equal(
    isRolloutOpen(closed, learner, "sessionEnd"),
    false,
    "a listed email does nothing outside the emails mode",
  );
  assert.equal(isRolloutOpen(closed, guest, "sessionEnd"), false);
});

test("isRolloutOpen: Specific people opens for the listed emails (any letter case) plus admins", () => {
  const listed = entry({ mode: "emails", emails: ["sara@example.com"] });
  assert.equal(isRolloutOpen(listed, learner, "sessionEnd"), true);
  assert.equal(isRolloutOpen(listed, stranger, "sessionEnd"), false);
  assert.equal(isRolloutOpen(listed, guest, "sessionEnd"), false);
  assert.equal(isRolloutOpen(listed, admin, "sessionEnd"), true);
  assert.equal(isRolloutOpen(listed, previewing, "sessionEnd"), true);
});

test("isRolloutOpen: Everyone opens for everyone, guests included", () => {
  const open = entry({ mode: "everyone" });
  for (const viewer of [guest, learner, stranger, admin, previewing]) {
    assert.equal(isRolloutOpen(open, viewer, "sessionEnd"), true);
  }
});

test("evaluateRollouts: default config opens everything for admins only", () => {
  const config = defaultRolloutConfig();
  assert.deepEqual(
    Object.values(evaluateRollouts(config, guest)),
    ROLLOUT_IDS.map(() => false),
  );
  assert.deepEqual(
    Object.values(evaluateRollouts(config, admin)),
    ROLLOUT_IDS.map(() => true),
  );
  assert.deepEqual(closedRollouts(), {
    levelFloor: false,
    sessionEnd: false,
    sessionReminders: false,
    shortFirstRun: false,
    inAppStrip: false,
    todaySession: false,
    honestTicks: false,
    sentenceBank: false,
    newHome: false,
    wordBank: false,
    dailyRule: false,
    mobilePath: false,
    redeemCodes: false,
    storyRecall: false,
    leanGate: false,
    libraryGift: false,
    hybridOffers: false,
    todayCover: false,
    todayRepeat: false,
    homePolish: false,
    videoDictation: false,
    videoNews: false,
    upgradeMoments: false,
    classicHome: false,
    homeCards: false,
    taskSteps: false,
    contactInstagram: false,
    videoShelves: false,
    guestCards: false,
    videoFinish: false,
    shortOpener: false,
    openerSkip: false,
    openerHelp: false,
    returnLoop: false,
    mobilePhoneUx: false,
    wordLadder: false,
    wordsPage: false,
    wordCovers: false,
    wordsBanner: false,
    wordsSplit: false,
    wordsMap: false,
    faceRatings: false,
    videoSilence: false,
    passageExam: false,
    homeCalm: false,
    greyCalm: false,
    storyCovers: false,
    rulesWall: false,
    videoHeader: false,
    passagesBanner: false,
    storyFinish: false,
    sessionFinish: false,
    videoFinishLook: false,
    egyptWallet: false,
    checkoutV2: false,
    storyCoversNew: false,
    inAppPayStrip: false,

    germanTrack: false,
    wordDrop: false,
    upgradeModal: false,
    signupLanding: false,
    germanZero: false,
    homeWordsFirst: false,
    premiumStrip: false,
    videoPlayerV2: false,
    dailyScene: false,
    todayTidy: false,
    passageSeries: false,
    seriesGuess: false,
    blackFriday: false,
    passageFinish: false,
    passageFinishFan: false,
    homeBanners: false,
    homeChapters: false,
    wordsPathV2: false,
    tabsUnderline: false,
    irisTheme: false,
    episodeCorner: false,
    seriesIntro: false,
    seriesWords: false,
    episodeStrip: false,
    seriesTopStrip: false,

    seasonEnd: false,
    softPage: false,
    subscribeReminder: false,
    videoShadowing: false,
    videoMistakeSound: false,
    videoMic: false,
    videoLaptopLook: false,
    videoModeFinish: false,
    episodeLockSale: false,
    videoFactory: false,
    videoLaptopLitWord: false,
    appleFeel: false,
    microMotion: false,
    sceneContext: false,
    passageWrongFeedback: false,
    glowFinish: false,
    goldStars: false,
    typingHelpV2: false,
    storyWordsTest: false,
    keyboardTapFix: false,
    wordsMatch: false,
    noKeyStrip: false,
    examInBox: false,
    wordPictures: false,

    seriesWaitTodayFirst: false,

    seriesFreeGoOn: false,
    seriesAskAgain: false,
    guessEnvelope: false,
    core1000: false,
    flameFirst: false,
    welcomeV2: false,
    wordsOneRoad: false,
    wordsReview: false,
    wordsFreeStart: false,
    wordsDesk: false,
    phoneVisual: false,
    laptopVisual: false,
    headStart: false,
    seriesLook: false,
    envelopeSound: false,
    lessonLook: false,
    lessonFilm: false,
    sceneTypedPart: false,
    germanSame: false,
    wordActs: false,
    sceneActs: false,
    wordsFinal: false,
    wordSentences: false,
    wordsTypedFirst: false,
    lessonMarks: false,
    levelNames: false,
    storyLessonLaptop: false,
    levelTest: false,
    wordsJumps: false,
    wordsLongRoad: false,
    storiesOrder: false,
    firstVisit: false,
    subscribePopupV2: false,
    sceneWordsCalm: false,
    payPagesV2: false,
    payPagesSimple: false,

    walletGift: false,
    binanceClarity: false,
    progressPage: false,

    sparkIdentity: false,
    videoPcWordTimes: false,
    videoShadowLook: false,
    videoLaptopFit: false,
    videoWriteSlide: false,
    cefrLevels: false,
    openerScenes: false,
    evenBackground: false,
    nassCard: false,
    phoneProfileBar: false,
    sceneScript: false,
    profileV2: false,
    profileLaptop: false,
    phoneLearnLanguage: false,
    phoneStoriesTab: false,
    videoLevelLibrary: false,
    phoneTopBarHomeOnly: false,
    phoneTwoMaps: false,
    mapStops: false,
    sceneKeyboard: false,
    wordsFinishFan: false,
    phoneSwipeTabs: false,
    passagesTextsFirst: false,
    tonightSentence: false,
    wordTapMeaning: false,
    listenFromHere: false,
    wordStops: false,
    lightUi: false,
    translationDock: false,
    streakFlame: false,
    guestSeriesHome: false,
    installApp: false,
    streakCard: false,
    seriesWaitFit: false,
  });
});

test("the lean lock card and the Library for subscribers: Admins only until opened, each on its own", () => {
  const config = defaultRolloutConfig();
  for (const id of ["leanGate", "libraryGift"] as const) {
    assert.equal(evaluateRollouts(config, admin)[id], true);
    assert.equal(evaluateRollouts(config, learner)[id], false);
    assert.equal(evaluateRollouts(config, guest)[id], false);
  }
  // Opened for everyone, a guest has the lean card too (it is decided on the server, not on an account)...
  config.leanGate = entry({ mode: "everyone" });
  assert.equal(evaluateRollouts(config, guest).leanGate, true);
  // ...and opening one never opens the other, nor waits for Today's session.
  assert.equal(evaluateRollouts(config, guest).libraryGift, false);
  assert.equal(
    withRolloutDependencies({ ...evaluateRollouts(config, guest), todaySession: false }).leanGate,
    true,
  );
});

test("the words-first Home: Admins only, and closed whenever the Home cards are", () => {
  const config = defaultRolloutConfig();
  assert.equal(evaluateRollouts(config, admin).homeWordsFirst, true);
  assert.equal(evaluateRollouts(config, learner).homeWordsFirst, false);
  assert.equal(evaluateRollouts(config, guest).homeWordsFirst, false);
  assert.equal(
    withRolloutDependencies({ ...evaluateRollouts(config, admin), homeCards: false })
      .homeWordsFirst,
    false,
  );
});

test("the calm look: Admins only until opened, and it needs neither the Home cards nor Today's session", () => {
  const config = defaultRolloutConfig();
  assert.equal(evaluateRollouts(config, admin).homeCalm, true);
  assert.equal(evaluateRollouts(config, learner).homeCalm, false);
  assert.equal(evaluateRollouts(config, guest).homeCalm, false);
  // Opened for everyone it stays open when the Home cards and Today's session are closed: it also dresses the top bar and the side menu of every page.
  config.homeCalm = entry({ mode: "everyone" });
  assert.equal(
    withRolloutDependencies({
      ...evaluateRollouts(config, guest),
      homeCards: false,
      todaySession: false,
    }).homeCalm,
    true,
  );
});

test("the grey look of Home: Admins only until opened, and it needs neither the Home cards nor Today's session", () => {
  const config = defaultRolloutConfig();
  assert.equal(evaluateRollouts(config, admin).greyCalm, true);
  assert.equal(evaluateRollouts(config, learner).greyCalm, false);
  assert.equal(evaluateRollouts(config, guest).greyCalm, false);
  config.greyCalm = entry({ mode: "everyone" });
  assert.equal(
    withRolloutDependencies({
      ...evaluateRollouts(config, guest),
      homeCards: false,
      todaySession: false,
    }).greyCalm,
    true,
  );
});

test("story words in Recall: Admins only until opened, and independent of Today's session", () => {
  const config = defaultRolloutConfig();
  assert.equal(evaluateRollouts(config, admin).storyRecall, true);
  assert.equal(evaluateRollouts(config, learner).storyRecall, false);
  assert.equal(evaluateRollouts(config, guest).storyRecall, false);
  // Opened for everyone it does not wait for Today's session: it is about a story's words, not Today's box.
  config.storyRecall = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).storyRecall, true);
  assert.equal(
    withRolloutDependencies({ ...evaluateRollouts(config, learner), todaySession: false })
      .storyRecall,
    true,
  );
});

test("the sentence bank lives inside Today's box: it is never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).sentenceBank, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).sentenceBank, false);
  assert.equal(withRolloutDependencies({ ...open, sentenceBank: false }).sentenceBank, false);
  // Nothing else is touched, and the answer it was given is not changed.
  const before = { ...open, todaySession: false };
  const after = withRolloutDependencies(before);
  assert.deepEqual(
    {
      ...after,
      sentenceBank: true,
      newHome: true,
      wordBank: true,
      dailyRule: true,
      hybridOffers: true,
      honestTicks: true,
      todayCover: true,
      todayRepeat: true,
      homePolish: true,
      videoNews: true,
      dailyScene: true,
      wordsReview: true,
      wordsFinal: true,
      wordsTypedFirst: true,
    },
    {
      ...before,
      sentenceBank: true,
      newHome: true,
      wordBank: true,
      dailyRule: true,
      hybridOffers: true,
      honestTicks: true,
      todayCover: true,
      todayRepeat: true,
      homePolish: true,
      videoNews: true,
      dailyScene: true,
      wordsReview: true,
      wordsFinal: true,
      wordsTypedFirst: true,
    },
  );
  assert.equal(before.sentenceBank, true);
  // A plain learner has neither on the default settings.
  const learnerAccess = evaluateRollouts(defaultRolloutConfig(), learner);
  assert.equal(withRolloutDependencies(learnerAccess).sentenceBank, false);
});

test("the passage cover lives inside Today's tasks: it is never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).todayCover, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).todayCover, false);
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).todayCover,
    false,
  );
});

test("the Home polish lives inside the new Home: Admins only, and never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).homePolish, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).homePolish, false);
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).homePolish,
    false,
  );
});

test("the video news line points at Video dictation from the new Home: Admins only, and closed whenever any of the three is closed", () => {
  const open = { ...evaluateRollouts(defaultRolloutConfig(), admin), classicHome: false };
  assert.equal(withRolloutDependencies(open).videoNews, true);
  for (const closed of ["videoDictation", "newHome", "todaySession"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).videoNews, false, closed);
  }
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).videoNews,
    false,
  );
});

test("the repeat buttons live inside Today's tasks: Admins only, and never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).todayRepeat, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).todayRepeat, false);
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).todayRepeat,
    false,
  );
});

test("the new Home page is built from Today's tasks: it is never open without Today's session", () => {
  const open = { ...evaluateRollouts(defaultRolloutConfig(), admin), classicHome: false };
  assert.equal(withRolloutDependencies(open).newHome, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).newHome, false);
  assert.equal(withRolloutDependencies({ ...open, newHome: false }).newHome, false);
  // Its own setting alone does not open it for a learner whose Today's session is closed.
  const config = defaultRolloutConfig();
  config.newHome = entry({ mode: "everyone" });
  const everyone = withRolloutDependencies(evaluateRollouts(config, learner));
  assert.equal(everyone.newHome, false);
  config.todaySession = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).newHome, true);
  // A plain learner has it on neither default setting.
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).newHome,
    false,
  );
});

test("honest task ticks: never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).honestTicks, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).honestTicks, false);
  assert.equal(
    withRolloutDependencies({ ...open, honestTicks: false, dailyScene: false }).honestTicks,
    false,
  );
});

test("the words bank is fed by Today's words step: it is never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordBank, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).wordBank, false);
  assert.equal(withRolloutDependencies({ ...open, wordBank: false }).wordBank, false);
  // Its own setting alone does not open it for a learner whose Today's session is closed.
  const config = defaultRolloutConfig();
  config.wordBank = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).wordBank, false);
  config.todaySession = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).wordBank, true);
  // A plain learner has it on neither default setting, and a guest never does.
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).wordBank,
    false,
  );
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), guest)).wordBank,
    false,
  );
});

test("the free first station needs the words road and its rounds: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsFreeStart, true);
  for (const closed of ["wordsOneRoad", "core1000", "wordLadder"] as const) {
    const access = withRolloutDependencies({ ...open, [closed]: false });
    assert.equal(access.wordsFreeStart, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsFreeStart, false);
});

test("the laptop's words page needs the words page and the road: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsDesk, true);
  for (const closed of ["wordsPage", "wordsOneRoad", "core1000", "wordLadder"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).wordsDesk, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsDesk, false);
});

test("the phone's new look needs the phone bar, the two maps and the words road: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).phoneVisual, true);
  for (const closed of [
    "mobilePath",
    "phoneTwoMaps",
    "phoneStoriesTab",
    "wordsPage",
    "wordsOneRoad",
    "core1000",
    "wordLadder",
  ] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).phoneVisual, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).phoneVisual, false);
});

test("«تقدّمي» needs the phone's look: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).progressPage, true);
  assert.equal(withRolloutDependencies({ ...open, phoneVisual: false }).progressPage, false);
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).progressPage, false);
});

test("the laptop's arrangement needs the phone's look and the laptop's words page: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).laptopVisual, true);
  for (const closed of ["phoneVisual", "wordsDesk", "mobilePath", "wordsPage"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).laptopVisual, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).laptopVisual, false);
});

test("the new inside of a story's lesson needs the phone's look, and the filming look needs both: Admins only by default", () => {
  const open = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), admin));
  assert.equal(open.lessonLook, true);
  assert.equal(open.lessonFilm, true);
  const without = withRolloutDependencies({ ...open, phoneVisual: false });
  assert.equal(without.lessonLook, false);
  assert.equal(without.lessonFilm, false);
  assert.equal(withRolloutDependencies({ ...open, lessonLook: false }).lessonFilm, false);
  const closed = evaluateRollouts(defaultRolloutConfig(), learner);
  assert.equal(closed.lessonLook, false);
  assert.equal(closed.lessonFilm, false);
});

test("German in the English look needs German and the look's own pages: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).germanSame, true);
  for (const closed of ["germanTrack", "phoneVisual", "laptopVisual", "wordsDesk"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).germanSame, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).germanSame, false);
});

test("the story lesson on a laptop opens alone: it needs no other permission and opens none", () => {
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).storyLessonLaptop, false);
  const config = defaultRolloutConfig();
  const opened = withRolloutDependencies(
    evaluateRollouts(
      { ...config, storyLessonLaptop: { ...config.storyLessonLaptop, mode: "everyone" } },
      learner,
    ),
  );
  assert.deepEqual(
    Object.entries(opened)
      .filter(([, open]) => open)
      .map(([id]) => id),
    ["storyLessonLaptop"],
  );
});

test("the level test needs the words road and its rounds: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).levelTest, true);
  for (const closed of ["wordsOneRoad", "core1000", "wordLadder"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).levelTest, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).levelTest, false);
});

test("the jumps need the words road and its rounds: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsJumps, true);
  for (const closed of ["wordsOneRoad", "core1000", "wordLadder"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).wordsJumps, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsJumps, false);
});

test("the longer road needs the jumps: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsLongRoad, true);
  for (const closed of ["wordsJumps", "wordsOneRoad", "core1000", "wordLadder"] as const) {
    assert.equal(
      withRolloutDependencies({ ...open, [closed]: false }).wordsLongRoad,
      false,
      closed,
    );
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsLongRoad, false);
});

test("the day's review needs the words road and the words bank: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsReview, true);
  for (const closed of ["wordsOneRoad", "core1000", "wordBank", "todaySession"] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).wordsReview, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsReview, false);
});

test("the final words lesson needs both words pages, the quiet stage and the bank: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsFinal, true);
  for (const closed of [
    "phoneVisual",
    "wordsDesk",
    "wordActs",
    "wordBank",
    "wordsOneRoad",
    "core1000",
    "todaySession",
  ] as const) {
    assert.equal(withRolloutDependencies({ ...open, [closed]: false }).wordsFinal, false, closed);
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsFinal, false);
});

test("the new words are written before the exam only in the final lesson: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordsTypedFirst, true);
  for (const closed of ["wordsFinal", "wordActs", "wordBank", "phoneVisual"] as const) {
    assert.equal(
      withRolloutDependencies({ ...open, [closed]: false }).wordsTypedFirst,
      false,
      closed,
    );
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordsTypedFirst, false);
});

test("a word's sentence is spoken on the quiet stage only: Admins only by default", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(withRolloutDependencies(open).wordSentences, true);
  for (const closed of ["wordActs", "wordLadder"] as const) {
    assert.equal(
      withRolloutDependencies({ ...open, [closed]: false }).wordSentences,
      false,
      closed,
    );
  }
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).wordSentences, false);
});

test("hybrid offers: Admins only by default, and never open without Today's session", () => {
  const open = evaluateRollouts(defaultRolloutConfig(), admin);
  assert.equal(open.hybridOffers, true);
  assert.equal(evaluateRollouts(defaultRolloutConfig(), learner).hybridOffers, false);
  assert.equal(evaluateRollouts(defaultRolloutConfig(), guest).hybridOffers, false);
  assert.equal(withRolloutDependencies(open).hybridOffers, true);
  assert.equal(withRolloutDependencies({ ...open, todaySession: false }).hybridOffers, false);
  // Its own setting alone does not open it for a learner whose Today's session is closed.
  const config = defaultRolloutConfig();
  config.hybridOffers = entry({ mode: "everyone", percent: 90 });
  const share = withRolloutDependencies(evaluateRollouts(config, learner));
  assert.equal(share.hybridOffers, false);
  config.todaySession = entry({ mode: "everyone" });
  assert.equal(
    withRolloutDependencies(evaluateRollouts(config, learner)).hybridOffers,
    rolloutBucket(learner.userId!, "hybridOffers") < 90,
  );
});

test("visitorShare: 0 unless open to everyone, then the chosen percent", () => {
  assert.equal(visitorShare(entry({ mode: "admin", percent: 50 })), 0);
  assert.equal(visitorShare(entry({ mode: "emails", percent: 50 })), 0);
  assert.equal(visitorShare(entry({ mode: "everyone", percent: 50 })), 50);
  assert.equal(visitorShare(entry({ mode: "everyone", percent: 100 })), 100);
});

function viewerOf(index: number): RolloutViewer {
  return { isAdmin: false, userId: `user-${index}`, email: null, preview: false };
}

test("a share of learners: stable per account, roughly the chosen size, admins always, guests never", () => {
  const share = entry({ mode: "everyone", percent: 30 });
  let inside = 0;
  for (let index = 0; index < 4000; index++) {
    const viewer = viewerOf(index);
    const open = isRolloutOpen(share, viewer, "todaySession");
    assert.equal(
      open,
      isRolloutOpen(share, viewer, "todaySession"),
      "the same account, the same answer",
    );
    assert.equal(open, rolloutBucket(viewer.userId!, "todaySession") < 30);
    if (open) inside++;
  }
  assert.ok(inside > 1080 && inside < 1320, `30% of 4000 is about 1200, got ${inside}`);
  assert.equal(isRolloutOpen(share, admin, "todaySession"), true);
  assert.equal(isRolloutOpen(share, previewing, "todaySession"), true);
  assert.equal(isRolloutOpen(share, guest, "todaySession"), false);
});

test("a share is nested (a bigger share keeps everyone a smaller one had) and independent between features", () => {
  const small = entry({ mode: "everyone", percent: 20 });
  const big = entry({ mode: "everyone", percent: 60 });
  let both = 0;
  let today = 0;
  let ending = 0;
  for (let index = 0; index < 4000; index++) {
    const viewer = viewerOf(index);
    if (isRolloutOpen(small, viewer, "todaySession")) {
      assert.equal(isRolloutOpen(big, viewer, "todaySession"), true);
    }
    const a = rolloutBucket(viewer.userId!, "todaySession") < 50;
    const b = rolloutBucket(viewer.userId!, "sessionEnd") < 50;
    if (a) today++;
    if (b) ending++;
    if (a && b) both++;
  }
  const expected = (today * ending) / 4000;
  assert.ok(
    Math.abs(both - expected) < 120,
    `two 50% shares overlap about ${expected}, got ${both}`,
  );
});

test("100% is everybody, guests included, and a share is not an Admins-only setting", () => {
  const all = entry({ mode: "everyone", percent: 100 });
  assert.equal(learnerSharePercent("todaySession", all), null);
  assert.equal(isRolloutOpen(all, guest, "todaySession"), true);
  assert.equal(learnerSharePercent("todaySession", entry({ mode: "everyone", percent: 40 })), 40);
  assert.equal(learnerSharePercent("todaySession", entry({ mode: "admin", percent: 40 })), null);
  assert.equal(
    isRolloutOpen(entry({ mode: "admin", percent: 40 }), viewerOf(1), "todaySession"),
    false,
  );
});

test("a visitor-aimed feature keeps deciding its share in the browser: the server says yes to everyone", () => {
  const share = entry({ mode: "everyone", percent: 10 });
  assert.equal(learnerSharePercent("shortFirstRun", share), null);
  assert.equal(isRolloutOpen(share, guest, "shortFirstRun"), true);
});

test("the Home cards are a look of the classic Home: Admins only, and closed whenever the classic Home is", () => {
  const admins = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), admin));
  assert.equal(admins.homeCards, true);
  assert.equal(withRolloutDependencies({ ...admins, classicHome: false }).homeCards, false);
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).homeCards,
    false,
  );
});

test("the Home cards for visitors: Admins only, open for a guest once opened, closed whenever the Home cards are", () => {
  const config = defaultRolloutConfig();
  const admins = withRolloutDependencies(evaluateRollouts(config, admin));
  assert.equal(admins.guestCards, true);
  assert.equal(withRolloutDependencies({ ...admins, homeCards: false }).guestCards, false);
  assert.equal(withRolloutDependencies({ ...admins, classicHome: false }).guestCards, false);
  assert.equal(withRolloutDependencies(evaluateRollouts(config, guest)).guestCards, false);
  config.classicHome = entry({ mode: "everyone" });
  config.homeCards = entry({ mode: "everyone" });
  config.guestCards = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, guest)).guestCards, true);
});

test("the daily tasks as three steps: Admins only, and closed whenever the Home cards are", () => {
  const admins = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), admin));
  assert.equal(admins.taskSteps, true);
  assert.equal(withRolloutDependencies({ ...admins, homeCards: false }).taskSteps, false);
  assert.equal(withRolloutDependencies({ ...admins, classicHome: false }).taskSteps, false);
  assert.equal(
    withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner)).taskSteps,
    false,
  );
});

test("the classic Home: Admins only, and it closes the new Home page and its «جديد» line", () => {
  const admins = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), admin));
  assert.equal(admins.classicHome, true);
  assert.equal(admins.newHome, false);
  assert.equal(admins.videoNews, false);
  // A learner keeps the new Home page while the classic one is not open for them.
  const config = defaultRolloutConfig();
  config.todaySession = entry({ mode: "everyone" });
  config.newHome = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).newHome, true);
  config.classicHome = entry({ mode: "everyone" });
  assert.equal(withRolloutDependencies(evaluateRollouts(config, learner)).newHome, false);
});

test("the daily scene: Admins only, closed without Today's session, and it brings the honest ticks", () => {
  const admins = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), admin));
  assert.equal(admins.dailyScene, true);
  assert.equal(admins.todayTidy, true);
  assert.equal(withRolloutDependencies({ ...admins, todaySession: false }).dailyScene, false);
  const learners = withRolloutDependencies(evaluateRollouts(defaultRolloutConfig(), learner));
  assert.equal(learners.dailyScene, false);
  assert.equal(learners.todayTidy, false);
  // Opened to learners who have Today's session but not the honest ticks: it brings them.
  const config = defaultRolloutConfig();
  config.todaySession = entry({ mode: "everyone" });
  config.dailyScene = entry({ mode: "everyone" });
  const scene = withRolloutDependencies(evaluateRollouts(config, learner));
  assert.equal(scene.dailyScene, true);
  assert.equal(scene.honestTicks, true);
});
