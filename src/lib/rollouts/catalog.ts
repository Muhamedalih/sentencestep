/**
 * The features that ship behind the Permissions page (/admin/permissions): every one starts as
 * "Admins only", and an admin moves it to specific people (by email) or to everyone when it is
 * ready. A new feature is added in ids.ts and here (one entry below), and read in code as
 * `useFeatures().rollouts.<id>` (a component) or `getRolloutAccess()` (the server). Dependency-free
 * so the admin form, the server rules and the tests share it.
 */
import type { RolloutAudience, RolloutId } from "./ids";

export { ROLLOUT_IDS } from "./ids";
export type { RolloutAudience, RolloutId } from "./ids";

export interface RolloutDef {
  id: RolloutId;
  audience: RolloutAudience;
  title: string;
  description: string;
  /** Other things this one needs or does, listed under it on the Permissions page. */
  notes: readonly string[];
}

export const ROLLOUTS: Record<RolloutId, RolloutDef> = {
  levelFloor: {
    id: "levelFloor",
    audience: "learner",
    title: "Chosen level shapes the path",
    description:
      "The level a learner picks (Beginner, Intermediate or Advanced) becomes a floor for Home's next lesson, the Stories pick, the level card and Today's word block: lower levels only come up once nothing at or above it is left. Without this, the level only counted until the first lesson was finished, so Intermediate and Advanced learners were sent back through Level 1. It also gives back a level nothing stored, from the Intermediate or Advanced opening lesson a learner finished: at sign-up for a guest, right after the lesson for a learner who was already signed in.",
    notes: [
      "A guest only keeps the level they chose in the short first run (see below); the long one still erases it on the way to sign-up.",
      "Learners who already have a stored level start getting lessons from it as soon as this reaches them.",
    ],
  },
  sessionEnd: {
    id: "sessionEnd",
    audience: "learner",
    title: "New lesson ending",
    description:
      "After the last sentence of a lesson: a three-sentence recall round (typed from memory, from the meaning in the learner's language), then a calm finish screen with how many were remembered, what is waiting tomorrow, and either a reminder to set (signed in) or “save your progress” with Google (a guest). It replaces the stats-and-confetti screen and the first-lesson pitch. Works for guests too.",
    notes: [
      "The line “words that come back tomorrow” only appears while Daily session (Features page) is open for the learner, because that is where those words come back.",
      "Dropped from the finish screen: XP, accuracy and WPM, the fix-mistakes, retry and story-words buttons.",
      "Never in Stories: a story always ends with its own words step (the story's 2–3 target words, as in Word Lists) and the story finish page, whoever this switch is open for.",
    ],
  },
  sessionReminders: {
    id: "sessionReminders",
    audience: "learner",
    title: "“Remind me tomorrow” email",
    description:
      "A card on the new lesson ending: the learner picks 8, 9 or 10 pm and gets ONE email at that hour tomorrow — never a series — unless they already studied that day. It goes only to Google-verified addresses, like every nudge, and every email carries a one-click unsubscribe.",
    notes: [
      "Needs the New lesson ending to be open for the same people.",
      "Needs the session_reminders table (migration 20250345000000) and SESSION_REMINDER_MAX_PER_RUN set on the server; until both exist the card is not offered at all.",
      "Shares the daily email budget with the nudge emails.",
    ],
  },
  shortFirstRun: {
    id: "shortFirstRun",
    audience: "visitor",
    title: "Short first run",
    description:
      "A first-time visitor goes from the start page (where the language is picked on three chips at the top) to the level question, then one page of four short tips, and into the first lesson; the language page, the country, the four-slide tutorial and the start card are gone. After that lesson a visitor without an account sees one page asking them to save their progress (Google, email, sign in, or later), and every choice leads straight to Home. Visitors are split between this and the current first run, so the two can be compared on reaching the first lesson, signing up and coming back.",
    notes: [
      "Admins only: nobody is given it; try it yourself by opening the home page with ?first_run=short (or ?first_run=classic to go back).",
      "A share of visitors: that percentage of NEW visitors get the short one, picked at random once and kept. Choosing 100 gives it to every new visitor.",
      "Every first-run screen reports which version the visitor saw, so the result can be read per version.",
    ],
  },
  inAppStrip: {
    id: "inAppStrip",
    audience: "visitor",
    title: "Open in browser strip (Facebook and Instagram)",
    description:
      "Facebook's and Instagram's built-in browsers can't sign anyone in with Google (Google refuses its sign-in page inside them), and they can't ask for notifications or install the site. On the sign-up and sign-in pages, inside those two browsers only, the “Continue with Google” button is replaced by a quiet strip: “Open the page in your browser”, with an open button and a copy-link button on Android and two steps and a copy-link button on iPhone. Signing up with email stays right below it. Everywhere else nothing changes.",
    notes: [
      "A share of new visitors: that percentage of the visitors who arrive in Facebook's or Instagram's browser get the strip; the rest keep the Google button, so the two can be compared on signing up and on the first day. Each visitor gets a random number from 0 to 99 once (a cookie), so it is the same visitors every time and a bigger share only adds visitors. Choosing 100 gives it to all of them.",
      "Admins only: nobody is given it. To look at it, add ?in_app_strip=facebook-android, facebook-ios, instagram-android or instagram-ios to /register or /login; to try the real thing, open /register?in_app_strip=on inside Facebook's or Instagram's browser on a phone (for example from a link sent in a message).",
      "The visitor's number travels in the link the strip opens, so a sign-up made in their own browser is still counted in their group: USER_SIGNED_UP, LESSON_STARTED and LESSON_COMPLETED carry it as inAppBucket (the group is that number below the share). Every view of the page by a visitor in one of those browsers (IN_APP_STRIP_SHOWN, with whether the strip was shown), every tap on “open” and every tap on “copy” is recorded.",
      "Only the Android button is a one-tap open; there is no reliable way to do that on iPhone from inside these apps, so it gets the steps. The wording of the menu the steps name differs a little between apps and versions.",
    ],
  },
  todaySession: {
    id: "todaySession",
    audience: "learner",
    title: "Today's session (daily tasks)",
    description:
      "Home keeps its layout; only the daily quests box changes. Its three quests become Today's session, always the same shape — listen to a passage, write a story, write five words — each tied to a specific passage, story or word round picked from the learner's own level. The box keeps the quests look (ring, XP, a progress bar per task), the task in progress opens with its own big start button, every row is a link into its lesson, a soft glow breathes around the box while something is left and it opens by itself, and a finished day offers “Redo today's lessons”. Daily Lessons are not suggested by the tasks (they stay in their section).",
    notes: [
      "The three tasks ARE the learner's daily quests while this is open: the same quests table, XP and progress events — the passage-parts quest, “finish a lesson” (1 story) and “master words” (5) — dealt next to any random quests the day already had (those are hidden on Home). The XP and targets are the ones set on the Features page for those quest types, and that page's Daily quests switch must be on.",
      "A story finished with 90% accuracy or more earns a star (shown on the task and on the story's done screen; no extra XP yet).",
      "Signed-in learners only for now: a guest keeps the current Home and lesson ending.",
      "To test it, choose “A share of learners” (say 50%): those accounts get the new box, the rest keep the usual quests, and the two groups are compared on coming back. Which group an account is in comes from the account id and this feature's name, so it never changes.",
      "The words step is five words, all from the same day: the target words of today's story (two or three) and, for the places left, those of today's passage — the two the tasks box shows, read or not yet — in a random order. Never a word from the Words section or any other source (too few words make a shorter round). “5 more words” is the day's words the first round left, offered only while there are some.",
      "Anything a free learner can't open is simply skipped: Today shows no lock or wall of its own, and a task with nothing open is left out of the ring.",
      "The learner's chosen level is a floor for the passage, the story and the new words.",
      "Times are estimates: a passage from its length, a story from the learner's own typing speed.",
      "Reaching the finish screen after the words is recorded in daily_sessions (no XP). The reminder card on it needs the “Remind me tomorrow” email to be open too.",
    ],
  },
  honestTicks: {
    id: "honestTicks",
    audience: "learner",
    title: "Today's tasks tick only their own work",
    description:
      "Each of Today's three tasks is ticked only by what it names: the story by a story finished today, the listening by a passage finished today, the five words by the words round. Until this is open, a regular lesson can tick the story, three parts of any passage can tick the listening task, and a flashcard or mistake word can tick the words task. Only the ticks change: the tasks, their order and their XP stay as they are.",
    notes: [
      "Needs Today's session to be open for the same people, and stays closed while Today's session is closed.",
      "A task dealt before this is open keeps the target it was dealt with for the rest of that day (the listening one needed three parts then); from the next day the listening task is one passage.",
      "Ticks already made keep their XP; nothing is taken back.",
    ],
  },
  sentenceBank: {
    id: "sentenceBank",
    audience: "learner",
    title: "Sentence bank (“Test yourself on today's lessons”)",
    description:
      "After a learner finishes the passage and the story of Today's session, the site asks a few of their sentences with the text hidden: each is heard and typed whole, from memory, so the day ends with proof that it was learned. A story's sentence also joins the same 1 / 3 / 7 / 16 / 30-day schedule as Word Lists words (a miss comes back tomorrow, a clean answer waits longer), which is what the weekly test draws on. Inside Today's tasks box it adds an optional extra row, “Test yourself on today's lessons” (the card at the foot of Today's box on the new Home page), on the days something is ready (never an empty row, and never a count of what is waiting), and once a week an eight-sentence test, drawn only from the general Stories the learner finished that week and asked exactly like the day's test, ends with one honest line: how many the learner still remembers.",
    notes: [
      "Admin note: Features → Daily quests has a row “Test yourself on today's lessons” (Today's extra row only): its XP and target (how many questions) are tuned there, and switching it off removes the row.",
      "Needs Today's session to be open for the same people: it lives inside that box, and stays closed while Today is closed.",
      "Needs two tables, applied by pasting the SQL: sentence_mastery (migration 20250347000000) and sentence_checks (20250348000000, for the weekly test). Until they are applied the test row and the weekly test never appear and nothing is recorded.",
      "The test is an extra, not a fourth task: Home's ring, “all done”, the reward line and the day badge count the three tasks only, and skipping it leaves the day done.",
      "Three questions a day at most (the row's target, tuned in Features), taken one from the passage and one from the story in turn, none from a sentence shorter than four words and at most three from the same lesson. Only the passage and the story finished today are asked about, never a sentence from an earlier day; the test is the same list every time it is opened, so one left half way carries on where it stopped. A story's miss comes back tomorrow; a passage line is asked and counted for the day but is not put on the schedule (it is not a row of the sentences table).",
      "Every question is heard and typed whole: the clip plays, the learner types the sentence, and the meaning in their language is shown after the answer. A sentence typed right plays the same soft chime as a right answer in Passages (it follows Admin → Typing sound), one a few letters away is told so (“so close”, with the number of letters), and one far off just shows the words to check. Every question has its sound — a story sentence's stored clip in the voice of its own lesson, a passage line's narrated clip, never the browser's voice — and a line with no stored clip is not asked.",
      "The weekly test is a locked card (lightly blurred, with a progress bar) until the learner has finished three general Stories on earlier days of the last week; a story finished today counts from tomorrow, and the card says so. Then it asks up to eight sentences of those stories — the ones that hold each story's target words, one per word, and never padded with other sentences (fewer than five means no test) — each heard and typed whole with the same help and the same calm correction as the day's test, and gives one honest line afterwards (how many were remembered of how many were asked). The next one needs seven days and three more finished Stories. It never claims a level.",
      "A learner whose subscription ended can still be asked about a story they finished today: its sentences are read for that learner's own finished lessons only, whatever Premium says.",
      "To test it, choose “A share of learners”: it only reaches learners who also have Today's session, so read Today's own test before opening this one.",
    ],
  },
  newHome: {
    id: "newHome",
    audience: "learner",
    title: "New Home page (Today first)",
    description:
      "Home becomes one calm screen built around Today's session: the greeting with the three totals on one small line, a small button for the words waiting to be reviewed and the learner's week (tap it for the streak card and the month), then Today's three tasks beside the learner's daily lesson, with the day's test, “Test yourself on today's lessons”, at the foot of the tasks box — locked (slightly blurred) until the three tasks are done — and under them the weekly test card. The words task shows a small typing hint (the learner writes every word). It replaces, for the people it is open to, the quests strip, the streak card, the passage card, the three-card grid and (for admins) “Today's plan”. Stories and Passages stay in the menu and inside the tasks.",
    notes: [
      "Needs Today's session to be open for the same people: it is built from Today's tasks, and stays closed while Today is closed (a learner without it keeps the current Home).",
      "Signed-in learners only: a guest keeps the current Home, and so does the very first visit of a browser (before it has told the server its time zone).",
      "The day's test and the weekly test cards need the Sentence bank open too: the day's test is locked until the three tasks are done and opens only on days a test is dealt (never an empty open card); the weekly test is its own card under the boxes (locked, with a progress bar, until the learner has finished three general Stories).",
      "The free-lesson counter (“Starter lessons 3/4”) stays under the daily lesson card for learners on the free plan; Premium learners never saw it.",
      "To look at the current Home while this is open for you, add ?classic=1 to the address.",
      "To test it, choose “A share of learners”: those accounts get the new page and the rest keep the current one; the share is stable per account, like the other features.",
    ],
  },
  wordBank: {
    id: "wordBank",
    audience: "learner",
    title: "Words bank (“My Words”)",
    description:
      "A new section of the menu right before Word Lists (a tile in the phone's More sheet): the target words a learner meets in Today's words step and at the end of a story join their own bank, with the sentence each was met in, and come back after 1 / 3 / 7 / 16 days (a miss comes back tomorrow). The section's page shows today's words, where the learner's words stand, and the list of every word under its lesson's name. Words never pile up: a day asks five at most, twenty are being learned at once and the rest wait their turn, and a stable word leaves the daily round. Word Lists itself is not touched.",
    notes: [
      "Needs Today's session to be open for the same people: most words come from Today's words step, so it stays closed while Today is closed.",
      "Needs the learner_words table (migration 20250350000000, applied by pasting the SQL). Until it exists nothing is recorded and nothing is asked back.",
      "A word typed right the first time it is met starts two steps up, so it needs two reviews to become stable instead of three (migration 20250357000000, which only replaces the function). Until that file is run a new word starts one step up, as before; nothing else depends on it.",
      "Today's five words stay exactly the day's story and passage words: the bank only remembers them, it never adds to them or changes which words are asked.",
      "The three shelves (stable, being learned, waiting) are worked out from the rows each time, never stored, so the caps (five a day, twenty at once) can change without touching a learner's words.",
      "It also shows in three places the learner already is: a finished story's words say they joined the bank, the Home words card (and the same card on Word Lists) shows today's words on a day the bank has some, and each unfinished story's card says how much of its words the learner has typed before (from five finished lessons on; an index of the lessons' words is kept for an hour for everyone).",
      "The shelf «كلمات الموقع الأساسية» sits under the review card on Word Lists: the 296 most frequent content words of the site's own lessons, stories and passages (a fixed, hand-checked list in src/lib/word-bank/core-words.ts), in 37 sets of eight in three levels. A set opens the bank's review screen with its words typed into their home sentences; the first answer to each word puts it in the learner's bank, where it waits its turn under the same caps, so a set can never pile words up. The first set of each level is free, the others need Premium (an admin sees them all). The meanings are Arabic only for now.",
      "Not here yet: a passage's own word lesson and the Daily lessons do not add words.",
    ],
  },
  dailyRule: {
    id: "dailyRule",
    audience: "learner",
    title: "Rule of the day (“قاعدة اليوم”)",
    description:
      "One short English grammar rule a day, in the order of a 150-rule course (A1 45 rules, A2–B1 60, B2 45, in units of 5 to 9 rules; the course goes on to the next level once every rule of a level is met): the rule's name and the rule in plain English first, then its examples, then what to watch for (the exceptions, more detail, and the slips that Arabic speakers often make), then three sentences to type. It is the last row of Today's list, after the words. The rule is taught from the learner's own story when the story shows one of the next three rules (three sentences or more), and otherwise from the six sentences written for the next rule. A rule comes back the day after as the last question of Today, and is held after three clean answers on three different days. Earlier rules come back as questions, up to four on one day, from the texts the learner has finished or from the rule's own sentences.",
    notes: [
      "Needs Today's session to be open for the same people: the rule is reached from Today's list and from Today's carry-on, so it stays closed while Today is closed.",
      "Needs the learner_rules table (migration 20250351000000, applied by pasting the SQL). Until it exists the card still teaches, nothing is recorded and nothing is asked back.",
      "A sentence of the learner's own texts is asked only when it has a stored recording, and the browser's voice is never used. The sentences written for each rule are read by two voices, half by the Stories narrator (ElevenLabs, The Pharaoh 4) and half by Emma (the Word Lists voice); a recording is used only once one is stored (nothing is made at read time): until then that question is silent, with no sound controls.",
      "Today's three tasks and the story's finish screen are unchanged: the rule is one optional row after the words, and it never blocks the three tasks.",
      "The same permission opens the rule library («قواعدي»): a menu item (from md: up) and a small button on the rule row with the number of rules met, a page that shows the whole course as cards like the Stories section (a tab for each level the learner is on, split into units; the rules due today first; a green ribbon on every rule met; the rule that opens next marked, the rules ahead as cards without an idea or a link), a page for each rule met (the same two pages that taught it, then a practice of three sentences from their own finished texts or the rule's own sentences, which records nothing), and a second button at the end of a rule session. It reads only the learner's own learner_rules rows and writes nothing.",
    ],
  },
  todayCover: {
    id: "todayCover",
    audience: "learner",
    title: "Today: the passage as a poster",
    description:
      "The listening task, the first of Today's tasks, is drawn with its passage's poster at its left (the colours and the picture the Passages list shows) instead of the headphones.",
    notes: [
      "Needs Today's session to be open for the same people, and stays closed while Today's session is closed.",
      "Only the picture changes: the task, its passage, its XP and its place in the list are the same.",
    ],
  },
  todayRepeat: {
    id: "todayRepeat",
    audience: "learner",
    title: "Today: repeat buttons and pressable rows",
    description:
      "Each of Today's three tasks gets a small button that opens its lesson again: once the task is finished today it opens the lesson in redo mode, as “Redo today's lessons” does for the whole day; until then it opens the same lesson as the row. The rows lift a little under the pointer and press in like a real button, and so does the rule of the day's row while it is open.",
    notes: [
      "Needs Today's session to be open for the same people, and stays closed while Today's session is closed.",
      "Only the buttons and the motion change: the tasks, their order, their XP and what each one opens stay the same.",
      "A learner who asked for reduced motion gets the buttons without the lift, the press and the turn of the icon.",
    ],
  },
  homePolish: {
    id: "homePolish",
    audience: "learner",
    title: "Home: big totals, one accent colour, one clear step",
    description:
      "Four small changes to the new Home page and the header. The three totals (words, lines, sessions) leave the small grey line under the name and sit in the empty middle of the top row as big numbers with their label under each (from xl up, 1280 px; below it the small line stays). The goal ring round the avatar, the saved-sentences bookmark in the header and its count badge change from amber to the site's own indigo, so the page has one accent colour (the streak flames stay orange). Once the day's three tasks are done, the self-test card carries the page's one solid button instead of an outline one. And where one short review visit holds fewer words than are waiting, the review button says what the visit is (“Review 12 words now”) with the number waiting beside it.",
    notes: [
      "Needs Today's session to be open for the same people, and stays closed while Today's session is closed: the changes belong to the new Home page, and the header colours follow the same switch.",
      "Only looks and the review button's wording change: the same pages open, with the same words, tasks and XP.",
      "The review wording appears only where Smart word practice caps a visit (12 words); without it the button keeps saying how many words are ready.",
    ],
  },
  videoDictation: {
    id: "videoDictation",
    audience: "learner",
    title: "Video dictation (“فيديو”)",
    description:
      "A new section of the menu: short public-domain videos played from YouTube itself (the official player, with the channel's name and a link to the video) and stopped by the page at the end of every sentence, while the learner types the sentence the way Stories are typed: the whole sentence shown faded and turning white as it is typed, the word being typed with its Arabic meaning above it, a tap on any word for its meaning, and an optional switch that hides the words. When the sentence is finished the video carries on by itself. Arabic only, for the videos the team prepares.",
    notes: [
      "Admins only for now, and nothing else on the site changes: the menu item, the library page and the practice page exist only while this is open for you.",
      "Needs no table: the videos are files in the code for now (src/data/videos), so there is nothing to apply in Supabase.",
      "The player and the videos come from YouTube: the Content-Security-Policy lists three YouTube sources on every page (since 2026-12-13; before, only on /learn/video and /admin/video, which made the menu item a full page load).",
      "Before opening it to learners: test a phone and Facebook's and Instagram's built-in browsers, link YouTube's Terms of Service and Google's Privacy Policy from the Terms and Privacy pages, and decide where the text of every video comes from (public domain, a licence, or the creator's permission).",
    ],
  },
  videoNews: {
    id: "videoNews",
    audience: "learner",
    title: "Video: the “جديد” line on Home",
    description:
      "One quiet line under the top bar of the new Home page, “جديد: قسم «فيديو»” with a short sentence, a “try it now” link that opens the section and a close button. A learner who closes the line, or opens the section by any road, never sees it again (remembered in a cookie of their own browser). Nothing else on the page changes: the boxes below it take a little less room for as long as the line is there. Arabic interface only, because the section is Arabic only.",
    notes: [
      "Needs Video dictation and the new Home page to be open for the same people, and stays closed while either is closed (and while Today's session is closed).",
      "Nothing is stored on our side: the “seen” mark is a cookie (ss_video_news) in the learner's own browser, so there is no extra load. Clearing it brings the line back, which is how an admin can look at it again.",
      "The link is a full page load, like the menu item, because the section's pages alone are served with YouTube in the Content-Security-Policy. No picture from YouTube is drawn on Home.",
    ],
  },
  upgradeMoments: {
    id: "upgradeMoments",
    audience: "learner",
    title: "Upgrade cards at moments of progress",
    description:
      "A calm card over the page, in the look of the lock screen, that offers the full plan at three moments of satisfaction: when the day's three tasks are done, on the third day in a row, and after a story finished outside the day's tasks (the learner's second story of the day or later). Each one says what the learner has just achieved and nudges them to keep the pace. The button opens the plans page and «لاحقاً» closes the card. For a free learner only.",
    notes: [
      "At most one card a day, never in an account's first 24 hours, never with an open order or for a subscriber, and a card that was closed stays away for three days.",
      "Every shown, clicked and closed card is recorded (GATE_MOMENT_SHOWN, GATE_MOMENT_CLICKED, GATE_MOMENT_DISMISSED) with its moment, so each can be read apart.",
      "The lock screens on lessons are not touched: they look and read exactly as before.",
      "Arabic, English, Spanish and Turkish. An admin's own account counts as a free learner unless it holds a subscription.",
    ],
  },
  classicHome: {
    id: "classicHome",
    audience: "learner",
    title: "Home: back to the classic page, daily tasks in a small strip",
    description:
      "Home is the classic page again (the header, the lessons, stories and review cards under “Up next”) instead of the new Home page, so the lessons come first. Today's tasks stay, folded into the one-line strip at the top of the page: it no longer opens by itself or glows, and a learner who wants the daily habit taps it to see the tasks. Nothing else changes: Today's tasks deal and count exactly as before.",
    notes: [
      "Wins over the new Home page: for anyone who has this, the new Home page (and the “جديد” line that lives on it) is closed.",
      "For an admin it also hides the admin-only “Today's plan” preview, so an admin sees Home exactly as a learner will.",
      "Closing it brings the new Home page back for whoever has that open.",
    ],
  },
  homeCards: {
    id: "homeCards",
    audience: "learner",
    title: "Home: colourful cards, one “keep learning” card, achievements, a words section",
    description:
      "A new look for the classic Home page. The daily lessons and the stories share one “keep learning” card with two choices inside it (the stories come first); next to it an achievements panel shows the learner's level and four counts; below, the Passages and Video cards each carry their own colour, and a wide words section at the foot holds the words ready for review with a button to review them. The Word Lists page shows that same words section in place of its “Review all words” card. The header's account button becomes the learner's Google photo (or their letter on a colour) beside their name, and the cards lift and settle when the pointer is over them. The daily-tasks strip, the lessons, the review and every link keep working exactly as before.",
    notes: [
      "Lives on the classic Home page: it stays closed whenever the classic Home (above) is closed, whatever its own setting says.",
      "The Google photo is the picture already in the sign-in token, so it costs no extra read; the browser loads it from Google, which the page's security policy now allows for images. A learner without a photo (email sign-up) keeps the letter on a colour.",
      "The colours live in one file (src/components/home-cards/palette.ts), so they can be changed without touching the layout.",
      "Movement is made of transforms and opacity only and stops for a learner whose device asks for reduced motion.",
    ],
  },
  taskSteps: {
    id: "taskSteps",
    audience: "learner",
    title: "Home: the daily tasks as three steps",
    description:
      "The daily-tasks strip on Home shows the day's three tasks as three small circles joined by lines (listen, story, words): a green tick for a finished one, a ring for the one in progress, grey for the rest, with the next task's name beside them and the week's dots made smaller. Tapping the strip makes the same box grow downward with the three tasks listed inside it (instead of a second card under it), and the «start» button sits at the end of the current task's row. The tasks, their order, their links and their rewards are exactly as before.",
    notes: [
      "A look of the daily-tasks strip of the Home cards: it stays closed whenever the Home cards (above) are closed, whatever its own setting says.",
      "Only for the days when the strip shows Today's tasks; the random daily quests keep the strip they had.",
      "The three tasks' icons are the same ones the opened card already uses; there are no new words, so every language is covered.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  contactInstagram: {
    id: "contactInstagram",
    audience: "learner",
    title: "“Contact us” on Instagram in the side menu",
    description:
      "A small “تواصل معنا” box pinned to the foot of the side menu, under the last section, with the Instagram mark and the account name (@sentencestep_arabic). A tap opens a chat with the account on Instagram in a new tab. On a phone with the “More” sheet, the same line is the sheet's last tile.",
    notes: [
      "The link is Instagram's own message link (ig.me/m/sentencestep_arabic), so the learner lands in the chat, not only on the profile.",
      "Nothing is stored or counted on our side: it is a plain link, so there is no extra load.",
      "Phones without the “More” sheet (the Phone: the path and the next step permission closed) do not show it yet.",
    ],
  },
  guestCards: {
    id: "guestCards",
    audience: "learner",
    title: "Home for visitors without an account: the same cards page",
    description:
      "A visitor without an account gets the same Home as a signed-in learner (the cards page: the “keep learning” card, the achievements panel, Passages and Video, the words section) instead of the old classic page. Where a learner has the daily-tasks strip, the visitor has the same box with one line, “Today's tasks · sign up to turn them on and keep your streak”, and the free-account button; the separate “you have a 1-day streak” banner of the old page is not on it.",
    notes: [
      "A look of the Home cards (above): it stays closed whenever they are, whatever its own setting says.",
      "Only visitors without an account change; signed-in learners already have this page.",
      "To look at it as a visitor before opening it: switch preview on for your browser, sign out, and open Home.",
      "It adds no read: the page uses what Home already loads for a visitor.",
    ],
  },
  videoShelves: {
    id: "videoShelves",
    audience: "learner",
    title: "Video: the library as shelves",
    description:
      "The «فيديو» library looks like YouTube's shelves: a header with a short line on top («الإنجليزي كما يتكلّمه أهله»), and each section is one row of tall cards (the Short's own frame, its level and length on the picture, the title and channel under it) with arrows to slide it and «عرض الكل» to open the whole section in place. The sections get new names with one line each (مواقف تضحك، حقائق في دقيقة، حكايات قصيرة، إنجليزي واضح). On a phone (below 640 px) the library keeps its list of rows, with the new header and names.",
    notes: [
      "Only the look changes: the videos, their order (the Admin's saved arrangement, or easiest first) and the arrange mode stay as they are.",
      "The pictures still come from YouTube (i.ytimg.com): a Short uses YouTube's 480x360 picture (about 10 KB) instead of the 320x180 one; nothing is stored on our side.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoHeader: {
    id: "videoHeader",
    audience: "learner",
    title: "Video: the header with a mini player",
    description:
      "The header of the «فيديو» library (the shelves look) becomes one calm card: a small red dot and «فيديو», the line «الإنجليزي كما يتكلّمه أهله», the Admin's arrange button, and on the side two stacked video pictures (the first videos of the library, with the length and a thin red progress line). Under the line sits a small player bar: its time counts up a second at a time (0:41, 0:42, 0:43…) and its red line and the picture's progress line move with it. When the pointer comes near the card, the pictures give a short shake.",
    notes: [
      "Only the header changes: the shelves, the cards, the videos, their order and the arrange mode stay as they are. It needs the shelves look (the permission above) to show.",
      "The pictures are YouTube's own (the same ones the first shelf already loads), nothing is stored on our side, and the red is only the colour of the progress, not YouTube's logo.",
      "The counting and the shake stop for a learner who asked for reduced motion (the card shows the picture and a still player bar).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  passagesBanner: {
    id: "passagesBanner",
    audience: "learner",
    title: "Passages: the banner at the top",
    description:
      "A deep petrol band at the top of the Passages list that says what the section is: «اسمع، ثم امتحن نفسك», with the line «تدريب الاستماع · نمط IELTS», one short sentence and one button, and on the other side the section drawn as a picture: headphones, a sound wave and an exam paper. The button opens the passage that “Up next” points at («تابع الاستماع» once the learner has begun, «ابدأ الاستماع» before, «استمع من جديد» when every passage is finished). The headphones float a few pixels, the seven sound bars breathe one after another, and the paper rises on entering and ticks its three answers in one by one, then shows «3 / 3», on a nine-second loop. It stops for a learner who asked for reduced motion.",
    notes: [
      "It takes the place of the page's own heading (the tag, the title and the subtitle); its headline becomes the page's main heading and the section's name stays for screen readers. The levels and the posters under it stay as they are.",
      "Below 768 px the picture is left out and the band is the text and the button.",
      "It reads nothing new: the learner's passages and progress are the ones the list already has.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoFinish: {
    id: "videoFinish",
    audience: "learner",
    title: "Video: the new finish screen",
    description:
      "The screen after the last sentence of a «فيديو» video is drawn like the lesson finish screen, in one centred column: the accuracy on the left and «أنهيت الفيديو» on the right, with a bar of one segment per sentence under them (a sentence typed with a mistake is dimmer), up to four words the learner mistyped as cards with their meaning (a tap says the word), a panel with the sentences typed, how many had no mistake and the words typed, then the name of the next video above «الفيديو التالي» and two small buttons (watch on YouTube, back to the videos). No falling dots.",
    notes: [
      "Only the finish screen changes: the practice screen, what is recorded when a video is finished and the rating card stay as they are.",
      "It gives no points or rewards for watching (YouTube's rules): every number on it is about the typing.",
      "It adds no read or write: everything on it comes from the video's own text and what the learner typed on this visit.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  shortOpener: {
    id: "shortOpener",
    audience: "visitor",
    title: "Opening lesson: the short text",
    description:
      "The very first lesson («First Steps», the one a first-time visitor types after choosing a level) keeps its voice and its five sentences but is about half as long: 25 words instead of 46 (“Learning English can be simple / You listen, you type, you learn / Make a mistake, try again / English starts to feel natural / Take your first step”), so the first win comes in about a minute and a half instead of nearly three. The short text lives in three new draft lessons (onboarding-short-beginner, -intermediate, -advanced) that are never listed anywhere; the lesson page reads their sentences and the learner is still on the same opening lesson, so progress, the level read back at sign-up and the next-lesson pick are untouched. The old lessons and their recordings are not changed.",
    notes: [
      "A share of new visitors: that percentage of visitors get the short text, cut by a random token kept in a cookie (ss_vt), so it is the same visitors every time and a bigger share only adds visitors. Choosing 100 gives it to all of them. Admins (and a browser an admin switched preview on for) always have it.",
      "Before opening it to anyone: press Generate once on Admin → Voice → onboarding-short-beginner (the sentences are the same in the three, so the other two find the clips ready). Until a sentence has its recording the lesson plays the browser voice for it.",
      "To compare: every opening-lesson event carries which text was shown (OPENER_STEP.variant, LESSON_STARTED and LESSON_COMPLETED by lesson id are the same for both). Read finished over started, time to finish, sign-ups and the first real lesson finished, per group.",
      "The three draft lessons are never published: the catalog, the lesson list and the cron sweep only see published lessons, which is why this permission does not need them to be.",
    ],
  },
  openerSkip: {
    id: "openerSkip",
    audience: "visitor",
    title: "Opening lesson: «تخطّي الدرس» button",
    description:
      "A quiet «تخطّي الدرس» (skip the lesson) button at the top right of the opening lesson's logo row (14px on a phone, 16px on a laptop, grey, a 44px touch target), with no confirmation. It goes straight to Home and is not a finished lesson: no XP, no streak, no rating card, no starter lesson used, and Home recommends the first real lesson, not the opening lesson again. Which sentence the learner was on is recorded (OPENER_STEP, step skipped).",
    notes: [
      "Skipping bypasses the sign-up screen that the finished opening lesson shows, so this is meant to be tested at a share (say 50%) and read on sign-ups and on the first real lesson finished, per group, before it is given to everyone.",
      "A share of new visitors, cut by the same random token as the short text but independently of it (ss_vt). Admins and a previewing browser always have it.",
      "What a skip remembers is a cookie in the learner's own browser (ss_osk), so the opening lesson is not recommended again there, signed in or not; on another device a signed-in learner who has not finished it is offered it once more and can skip it again.",
    ],
  },
  openerHelp: {
    id: "openerHelp",
    audience: "learner",
    title: "Opening lesson: keyboard hint and audio note",
    description:
      "Two quiet helps in the very first lesson (First Steps), under the translation, that never cover the sentence or stop the typing. The keyboard hint: after two wrong keystrokes in a row that are both Arabic letters (the keyboard is still on Arabic, so every letter flashes red with no reason today) a small box says so and how to switch to English (the globe key on a phone, Alt + Shift on a laptop); it goes away at the next right letter and shows at most twice in a lesson. The audio note: when a sentence's sound cannot be played by any of the existing ways (the recorded clip, then the clip made on demand, then the browser's voice), a calm line says so with a «جرّب مرة ثانية» button, and typing carries on.",
    notes: [
      "Only the opening lesson, for now: no other lesson shows either help. The two helps are decided together by this one permission.",
      "Counting needs nothing from this: OPENER_STEP records, for everyone and with counts only, each time the keyboard hint is shown (keyboard_hint, with the sentence number) and, once per lesson, that the sound failed (audio_failed), so the size of each problem can be read whatever this permission says.",
      "Works for guests too once it is opened to everyone (a share of learners decides on signed-in accounts only, so open it to everyone, or look at it as an admin or with preview on for a browser).",
    ],
  },
  mobilePhoneUx: {
    id: "mobilePhoneUx",
    audience: "learner",
    title: "Phone: lesson screen and lesson list",
    description:
      "On a phone only (below 768 px): the lesson screen gets one slim top bar (an exit cross, the progress bar and the sentence count) and one row of tools (sound, speed, Dictation, settings) so the sentence starts high and the translation and the typing numbers stay above the keyboard, and the Daily Lessons list gets a shorter header and compact lesson rows so seven lessons show on the first screen. Tablets and laptops keep their current layout.",
    notes: [
      "Only the phone layout changes: nothing at 768 px and wider, and no lesson audio or lesson content is touched.",
      "Needs no extra reads or writes: it only changes how the same data is laid out.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordLadder: {
    id: "wordLadder",
    audience: "learner",
    title: "Word Lists as rounds of four words (the five-step ladder)",
    description:
      "Inside a Word Lists topic, Learn and Practice become one Continue button that opens the next round: four words (three only where a topic's count needs it). Every word goes through five steps: (1) its meaning and sound, (2) four meanings to choose from, (3) its scrambled letters put in order, (4) its sound and four spellings to choose from, (5) its sound and the learner types it. Steps 1 to 3 go word by word in an order that brings each word back after others (A, B and C are met and asked their meaning, then A's and B's letters, then D joins, then C's and D's letters); then step 4 and step 5 run over every word. A word answered wrong shows its right answer and the same screen comes back three screens later (twice at most), not at the end of the round. The finish page has an exam button: every word of the round heard and typed once, then a score. Only the typed step counts as learned, and a word typed right is saved to the learner's Word Lists progress exactly as the old Practice saved it.",
    notes: [
      "The topics, their words, the free lists and every learner's finished words stay as they are: a word typed right in the old Practice already counts here.",
      "When the Words bank is open for the same people (“wordBank”), the words of a finished round join the learner's bank with the sentence they were met in, so they come back after a few days in a different form; with the bank closed nothing is added to it.",
      "Each round reports WORDS_ROUND events with the source “ladder”, so its finish rate can be set against the old Practice (“list”) and Today's words.",
      "The old Learn and Practice screens are not removed: a learner without this permission still gets them, which keeps them as the comparison.",
      "Needs no new reads or writes beyond what Practice already made: the choices are worked out in the browser from the topic's own words, and a word is written once, when it is typed right.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsPage: {
    id: "wordsPage",
    audience: "learner",
    title: "One Words page («الكلمات»)",
    description:
      "The two menu items «كلماتي» and Word Lists become ONE, «الكلمات» (a single row in the phone's More sheet too), and its page is built around the learner's words: the title with three tabs (Topics, Core, Saved), the words waiting for review in one strip at the top (today's number, how many words the learner knows and the button), then the topics by level as plain cards with the learner's progress. The Core tab holds «كلمات الموقع الأساسية» and the Saved tab the words saved with the star, so nothing has to be looked for in another section; the old «كلماتي» page leads here.",
    notes: [
      "The review strip and the Core tab need the Words bank (“wordBank”) open for the same people, and show only for a signed-in learner; the Saved tab needs the saved words (“Personal word cards”). Without them the page is just the topics, without tabs.",
      "Only the menu and the page change: the topics, their words, the free lists, the review round, the saved words and every learner's progress stay exactly as they are, and Word Lists keeps working at the same address.",
      "Needs no new reads or writes: the strip reads the learner's bank rows once, as «كلماتي» already did.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordCovers: {
    id: "wordCovers",
    audience: "learner",
    title: "Word Lists with picture covers",
    description:
      "Every topic of the Word Lists is drawn as a picture cover with its name, how many words are done and a thin progress bar under it, instead of the cards with a line icon. The three levels are rows one under the other, four covers in a row on a laptop and two on a phone. Each topic has a drawing made for it; an admin can replace the picture of any topic with a photo of their own, or go back to the drawing, from the cover itself.",
    notes: [
      "Only the look of the topics changes: the lists, their words, the free lists, the lock, the review strip, the Learn / Practice choice and every learner's progress stay exactly as they are.",
      "The admin's change-picture buttons appear on the covers for an admin only, whoever else this is open to.",
      "Needs the covers migration (20250359000000_word_group_covers.sql) for a chosen picture to be saved; without it every topic shows its drawing and saving a picture says so.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsBanner: {
    id: "wordsBanner",
    audience: "learner",
    title: "Words: the banner at the top",
    description:
      "A deep green band at the top of the Words page: the number of words the learner has learned (counting up when it appears), how many topics are going, one button, and a shelf of books on the other side. Each book is a topic the learner has begun, in the colour of its cover and as tall as they have got in it, with its English title along the spine; the one studied last leans, and a book opens its topic. The button asks for the words waiting for review (with how many), and when none wait it picks up the last topic, or starts the first one for a learner who has not begun (whose shelf shows three dotted places). On entering the books rise one after another; all of it stops for a learner who asked for reduced motion.",
    notes: [
      "It replaces the review card at the top of the page (the words-bank strip on the Words page, the review card on the Word Lists page), so the page gains no element; its button goes where that card's button went.",
      "The learner's progress is read in the browser, as the topics already do, so it costs no new read. The order of a signed-in learner's finished words is now asked from the database (by completion time) so the book studied last can lean.",
      "Below 1280 px it stacks (number, button, shelf) and the shelf shows six books and the leaning one.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsSplit: {
    id: "wordsSplit",
    audience: "learner",
    title: "Word topic: the picture beside the words",
    description:
      "On a laptop and a tablet a Word Lists topic opens as two parts, like a lesson: about a third of the screen is the topic's own picture (its drawing, or the photo an admin set for it) with its level and name, and the larger part holds the words, the round's list, the button and then the round itself. The picture stays in place for the whole visit (topic screen, the five steps, the exam), so it never reloads as the learner moves on. On a phone nothing changes: the words keep the whole screen. The picture also steps aside while the on-screen keyboard is open and on a short landscape phone, so the word being typed keeps its room.",
    notes: [
      "Only the layout of the topic's screens changes: the words, the rounds, the saved progress and the free lists stay exactly as they are. It applies to the rounds of four words (“wordLadder”); a learner who does not have those keeps the old Learn / Practice screens, unchanged.",
      "The picture is the one used on the topic's cover (“wordCovers”), so an admin who changes a topic's picture there changes it here too.",
      "Needs no new reads or writes and no migration.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsMap: {
    id: "wordsMap",
    audience: "learner",
    title: "Words page: the Map tab",
    description:
      "On the Words page the Core words tab («الأساسية») is replaced by «الخريطة»: all the Word Lists words in one place. A green band with today's session (four new words from four different topics, shown with their topics' pictures) and one button; below it the topics of one level as a path of circles (each with its drawing and a progress ring, the topics going today marked), and a second view, a list of every word with a search and filters (new, being settled, stable, not seen). The session opens the usual five-step round with the four words.",
    notes: [
      "The words and their saved progress are the ones the Word Lists and the words bank already hold; nothing new is written when the Map is looked at. A round played from the Map writes what a Word Lists round writes.",
      "The Core words data stays where it is (the words already in a learner's bank keep their place); only their tab is not offered while this is open.",
      "Needs a signed-in learner (the states come from the learner's own words); a guest keeps the Topics tab only.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  faceRatings: {
    id: "faceRatings",
    audience: "learner",
    title: "Ratings as five faces",
    description:
      "Every place a learner rates something shows the five faces of the Words rounds' rating card instead of five stars: the card after a learner's second lesson and the one in Settings, the one-time cards of Passages and Video, the quiet row at the end of a story and of a words review (five small faces that open the same card with the tapped face chosen), and the rating under a book in the Library. The face under the pointer lights up and the others lose their colour; once a face is chosen an optional comment box opens under it. A rating is still a number from 1 (hates it) to 5 (loves it), so nothing in Admin > Ratings or in the site's average changes.",
    notes: [
      "Only the look of the rating changes: the same one-time gates, the same rows in the same table, the same optional comment and (for a guest) the same optional address to be answered at.",
      "The public reviews on the start page and the average quoted on the plans page stay as they are: they show what other learners gave, they are not a place to rate.",
      "Needs no new reads or writes and no migration.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page; without it every rating keeps its five stars.",
    ],
  },
  videoSilence: {
    id: "videoSilence",
    audience: "learner",
    title: "Video: a quiet wave while the speaker is silent",
    description:
      "In a video lesson, when the next sentence is half a second or more away (the speakers are silent, or only music plays), the sentence is hidden and a soft wave of thin bars plays in its place: calm at first, and rising a little as the speech comes close. At the exact moment the speaker starts the sentence the wave fades and the sentence appears, never before. A pause shorter than half a second, a replay and every typing moment look exactly as before.",
    notes: [
      "The wave is a drawing, not a reading of the video's sound: the YouTube player does not let the page hear its audio. Its height follows how close the speech is, with a gentle natural wobble.",
      "Nothing is stored or sent: it is drawn in the learner's browser from the playhead time the page already reads, so there is no extra load.",
      "A learner who has reduced motion switched on sees a still, low wave instead of a moving one.",
    ],
  },
  passageExam: {
    id: "passageExam",
    audience: "learner",
    title: "Passages: the full exam at the end of a passage",
    description:
      "After the last part of a passage, one more screen before the result: the whole text from its first word to its last on one side (medium type, its key words in bold) and five new questions on the other, each side scrolling on its own. Three questions are multiple choice and two are true / false. The learner picks all five answers freely, presses one button, and the answers are checked one after another with an animation and a score; “Continue” then opens the usual end screen (score, words, next passage), whose score now counts the exam too.",
    notes: [
      "The five questions are new: none repeats a part’s own question or the closing question (a test enforces it for all 53 passages).",
      "The questions live in the code (src/data/passages/exams) and are read on the server, so the exam adds no database reads; the only traffic is one small progress save when the learner continues.",
      "The passage is saved as finished after its last part, exactly as before, so a learner who leaves during the exam loses nothing.",
      "On a phone the text and the questions are two tabs instead of two columns.",
    ],
  },
  homeCalm: {
    id: "homeCalm",
    audience: "learner",
    title: "Home: a calmer look",
    description:
      "Home in a calmer dress: the Stories / Daily lessons tabs sit above the story card, and the daily-tasks box becomes a slim capsule that fills with a soft wash as the day's tasks are done (green when the day is done), whose step in progress breathes and which has one small button to start the next task straight from Home. A card no longer rises or grows when the pointer touches it; the picture inside a card still moves as before. The colours of the page and of the cards are not changed. (The calm top bar and side menu — no line, no flame, bare flags, the logo at the top of the menu, a soft grey open item — are no longer part of this permission: every account has them.)",
    notes: [
      "Only the look changes: the same links, the same numbers, the same tabs and the same words. No new reads or requests, no migration.",
      "The tabs, the card lift and the tasks capsule are Home's only.",
      "The capsule's start button goes to the same place as the current row of the opened box; the box itself, opened, is unchanged.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  greyCalm: {
    id: "greyCalm",
    audience: "learner",
    title: "Home: a grey page and tinted cards",
    description:
      "Home on a soft grey page (#0e0f11) with a darker side menu and one flat colour per card, each in the hue of its section: Stories midnight violet, Passages steel blue, Video YouTube red, Words and the lesson card indigo, and the level panel and the daily-tasks capsule neutral grey. Every card has a lighter edge of its own hue and small 8 px corners (buttons, tags and the open menu item too). The pictures on the cards, the words, the numbers and the links are the same as before.",
    notes: [
      "Only the look of Home changes, and only in the dark theme for the page and the menu: the other pages keep their black page, and no read or request is added.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  storyCovers: {
    id: "storyCovers",
    audience: "learner",
    title: "Stories with picture covers",
    description:
      "The Stories library is drawn like the Word Lists: every story is a calm, fully drawn 4:3 cover in soft colours with its name in English and in the learner's language and a thin bar under it, the three levels as tabs and the stories of the chosen level in one grid (two across on a phone, three on a laptop, four on a wide screen), instead of the letter tiles. Each story has a drawing made for it.",
    notes: [
      "Only the look of the library changes: the stories, their lock, today's free story, the recall card and every learner's progress stay exactly as they are.",
      "The drawings are made in code, so no image is downloaded and nothing new is read or written.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  storyCoversNew: {
    id: "storyCoversNew",
    audience: "learner",
    title: "Stories: covers for the last three stories",
    description:
      "The three stories added last that still had the plain book on their cover (Mama's Tired Hands, The Dog Ate the Ring and My Mother's Four Words) get a drawing made for them, in the same calm style as every other cover. Needs the picture covers (storyCovers) to be open.",
    notes: [
      "Only those three covers change: the stories, their lock and every learner's progress stay exactly as they are, and nothing new is read or written.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  inAppPayStrip: {
    id: "inAppPayStrip",
    audience: "learner",
    title: "Open in browser strip on the Pay step (Facebook and Instagram)",
    description:
      "On the upgrade page, for a signed-in learner inside Facebook's or Instagram's built-in browser who is about to pay by card: a quiet strip just above the Pay button, “Finish your payment in your browser”, with an open button and a copy-link button on Android and two steps and a copy-link button on iPhone. The Pay button stays as it is. Everywhere else, and for anyone paying with Vodafone Cash or Binance Pay, nothing changes.",
    notes: [
      "Why: from 7 weeks of live orders, 14 learners outside Egypt who pressed Pay inside those browsers paid 0 times, against 31% in ordinary browsers. The strip says payment “may not” finish there, because the cause is not proven.",
      "Admins only: nobody is given it. To look at it, add ?in_app_strip=facebook-android, facebook-ios, instagram-android or instagram-ios to /upgrade (as an admin, or from a real in-app browser).",
      "The browser they open has no sign-in from the app's browser, so they may be asked to sign in again; the page brings them back to the plans after that. Every view (IN_APP_STRIP_SHOWN with page upgrade), every tap on “open” and every tap on “copy” is recorded.",
      "Only the Android button is a one-tap open; iPhone gets the steps, like the sign-up strip.",
    ],
  },
  germanTrack: {
    id: "germanTrack",
    audience: "learner",
    title: "German as a language to learn",
    description:
      "A learner can choose German beside English as the language they learn. In German the learner types German sentences from the same lessons and stories (the Arabic, Spanish and Turkish meaning of each sentence is the one the English lesson already has), learns German words in Word Lists and reads German Passages. Typing is made easy: the plain letter is accepted for ä, ö, ü (a, o, u) and ss for ß, so nobody needs a German keyboard, and the real letter is accepted too. Whoever it is open to also gets the language chip in the top bar (with a «new» mark and an announcement strip on the English Home), and a brand-new visitor is asked first, before the language step, what they want to learn. The German Home puts the words banner on top, and the Video menu item is locked while German is chosen. Video and books are not part of German.",
    notes: [
      "Nothing about English changes: German lessons, words and passages are separate rows marked lang = 'de', and every English screen reads only lang = 'en'.",
      "Closed by default, so only admins see German until it is opened on the Permissions page. Opening it to everyone is the whole launch: every German door asks this one permission, so closing it again closes them all.",
      "German lessons, words and passages stay drafts in the tables (so every English list, statistic and job that reads only published rows still ignores them); the migration 20250362000000_german_public_read.sql lets the app read the «de-» rows with the same free / Premium rule as the published ones.",
      "Needs the migration 20250360000000_german_track.sql (lang columns); the code that reads them treats a missing column as English only.",
    ],
  },
  rulesWall: {
    id: "rulesWall",
    audience: "learner",
    title: "My rules: the indigo wall and the formula covers",
    description:
      "On the «قواعدي» page, a deep indigo box under the title shows how many rules the learner has met, with a wall of bricks where every rule met is a lit brick, the number of rules to review, and the level the course is on. Every rule card gets a soft coloured cover with the rule's formula as its picture. The cards, tabs and links keep working as before.",
    notes: [
      "Nothing new is stored or fetched: the box reads the same library the page already builds.",
      "Each row of the wall is a level of the course (A1 at the bottom); its lit bricks show how far the learner is on that level.",
    ],
  },
  storyFinish: {
    id: "storyFinish",
    audience: "learner",
    title: "Stories: the new finish page",
    description:
      "A story's finish page takes the look of the Words round page: a big heading, the accuracy and the speed as two large numbers, the story's words as pale cards in a row, one progress bar, and large buttons (next story first, in white). The extra lines of text are gone. The save, the rating row and the offers keep working as before.",
    notes: [
      "Only the page's look changes: the words step, the XP and every save are untouched.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sessionFinish: {
    id: "sessionFinish",
    audience: "learner",
    title: "Daily lessons: the new finish page",
    description:
      "The end of a daily lesson takes the look of the Words and Stories finish pages: the accuracy of the lesson as one large number, the XP as a bar that fills, the reminder as a pale card with large time choices, and large buttons (the next lesson first, with its name). The extra lines of text are gone. The reminder, the save and the buttons keep working as before.",
    notes: [
      "Only the page's look changes: the recall round before it, the reminder emails and every save are untouched.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoFinishLook: {
    id: "videoFinishLook",
    audience: "learner",
    title: "Video: the finish page in the look of the Words pages",
    description:
      "The screen after the last sentence of a «فيديو» video takes the look of the Words, Stories and daily-lesson finish pages: the accuracy and the words typed as two large numbers, a red bar (YouTube's colour) that fills with the share of words typed right the first time, the mistyped words as pale cards (a tap says the word), and large buttons: the next video with its name, a new «تدرّب على كلمات الفيديو» button, back to the videos, and watch on YouTube. The training asks the video's words one by one: the learner hears the word and must type it right to move on. It takes the place of the finish screen of the Video: the new finish screen permission for whoever has both.",
    notes: [
      "Every number on it is about the typing, never about watching (YouTube's rules): the bar is the share of words typed right the first time.",
      "The training stores and sends nothing: it is a practice round on the words the page already has.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  egyptWallet: {
    id: "egyptWallet",
    audience: "learner",
    title: "Pay with Vodafone Cash (Egypt)",
    description:
      "A third way to pay on the upgrade page, shown only to visitors in Egypt: Vodafone Cash. The learner writes the Vodafone Cash number they will send from, sends the plan's price in whole Egyptian pounds to the shop's wallet, and the page opens Premium by itself when the transfer arrives, with nobody having to approve anything. Every transfer is recorded for Admin > Vodafone Cash.",
    notes: [
      "Shown only where our own location check says Egypt. While this is on “Admins only”, admins see it from any country so they can try it.",
      "Needs the EGYPT_WALLET_SECRET setting and the forwarding app on the shop wallet's phone; without them the option stays hidden.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  checkoutV2: {
    id: "checkoutV2",
    audience: "learner",
    title: "Upgrade page: the one-screen checkout",
    description:
      "The plans page in one screen: a solid indigo header with the price, the real rating (stars, number of ratings and subscribers), one green line comparing our monthly price with similar apps, a “What you get” list that opens on a tap, three plan tiles (the 3-month one marked “Most chosen”, the 6-month one “Best value”), three payment tiles in a row and a larger pay button. A visitor in Egypt gets Vodafone Cash already chosen (still free to change). The stats row, the reviews carousel and the long benefit lists are gone from the page.",
    notes: [
      "Only the look and the order change: the plans, the prices, the payment methods, the terms and every check on the server are untouched.",
      "The rating quoted is the sum over every section (lessons, stories, words, Passages and Video), rounded down like before.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  upgradeModal: {
    id: "upgradeModal",
    audience: "learner",
    title: "Upgrade: a pop-up instead of the plans page",
    description:
      "Pressing a locked lesson, story, passage or word list, or any “Upgrade” button inside the learning area, opens a small dark pop-up over the same screen instead of leaving for the plans page. Step one: the title of the card that was pressed, the heading, the real rating (animated stars), the learner’s own progress when they have some, five short lines about what Premium opens (stories, lessons, words, passages, and a library that keeps growing) written in words and not figures, the line comparing our monthly price with similar apps, and one big white button that gently pulses: “Start from $1.17 a month”. Step two (after the button): the three plans with their monthly price (the 3-month one marked “Most chosen”, the 6-month one “Best value”), the ways to pay with their logos (Visa, Mastercard, Binance Pay, and Vodafone Cash first and already chosen for a visitor in Egypt) and a big white pay button with the amount.",
    notes: [
      "Only the way in changes: the prices, the plans, the payment methods, the terms and every check on the server are the ones the plans page uses (the same checkout action).",
      "The pop-up asks the server for its figures only when it opens, so no page gets slower. A visitor who is not signed in, or who already has Premium, is sent to the plans page as before.",
      "The plans page itself, the emails that link to it and the pages shown after paying are untouched.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  germanZero: {
    id: "germanZero",
    audience: "learner",
    title: "German: a fourth level for absolute beginners, the letters lesson, and a skip button",
    description:
      "For a learner of German: the level step gets a fourth choice, «From zero», shown first. Choosing it skips the opening lesson and starts the German letters lesson instead: each special letter (Ä Ö Ü ß, and Z and Y whose place differs on a German keyboard) with an example word, how it sounds and a sound button, typed by the learner (the letter itself, its plain stand-in, or the spelled form ae / oe / ue / ss all count). A small keyboard help button shows a German keyboard with the letter's key lit, for looking at only: its keys never type. The lesson can be skipped (counted as done) and repeated from the first row of the Words page. An English learner who adds German from the top bar sees a small «Choose your level» pop-up first, with the note that it can be changed any time. The German opening lesson gets the «Skip lesson» button for every level.",
    notes: [
      "Nothing about English changes, and no lesson row, recording or stored level is touched: the letters lesson is a page of its own, its done mark is kept on this browser.",
      "Needs germanTrack open as well; closed by default, so only admins see it until it is opened on the Permissions page.",
    ],
  },
  homeWordsFirst: {
    id: "homeWordsFirst",
    audience: "learner",
    title: "Home: the words banner first, Video as a full row",
    description:
      "The English Home gets the German Home's order. First row: the green Words banner (wider) beside a level and achievements panel that is 35% narrower. Second row: the Passages card beside the Stories / Daily lessons card, both 25% taller than the Stories card was. Third row: the Video card across the whole page with a large player. The Words section that used to sit at the foot is replaced by the banner at the top.",
    notes: [
      "Only the arrangement changes: the same links, numbers, tabs and words. The banner reads the word-list titles (one cached read, admins only while this is closed) and the learner's word progress from the browser, as the Words page does.",
      "Needs the Home cards open as well (it rearranges that page). Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  signupLanding: {
    id: "signupLanding",
    audience: "learner",
    title: "After sign-up: straight into the next lesson",
    description:
      "A visitor who finishes the opening lesson and signs up from the first-run sign-up page (Google or email) lands directly on their next lesson, chosen by the same rule as Home, instead of on Home. Until now everyone landed on Home, and about 2 in 10 new accounts (21% over 13 days, 27% from Instagram, 18% from Google) did nothing in their first 24 hours (2026-11-25 read).",
    notes: [
      "Only the page they land on changes: sign-up, the account, the saved progress, the lesson itself and Home are untouched. Home is one tap away from the lesson as always.",
      "The next lesson is worked out once, when the sign-up page opens (the lesson catalog only, no account read), and travels in the sign-in link's `next` parameter, which every sign-in already checks stays on our own site. If nothing is found the visitor lands on Home as before.",
      "It does not run for a visitor who signs in to an account they already have, or who presses “Later”: both still go to Home.",
      "To compare: USER_SIGNED_UP against the first LESSON_STARTED / STORY_STARTED of the same account within an hour, before and after it is opened.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordDrop: {
    id: "wordDrop",
    audience: "learner",
    title: "Word Drop (the falling-words typing game)",
    description:
      "A two-minute typing game: words fall from the top of the screen and the learner types each one before it reaches the bottom. Three lives, a combo, and a speed that adapts (faster after a clean streak, slower after a miss). Three modes: Easy (the word is shown), Medium (its Arabic meaning is shown and the learner types the English word) and Hard (the word is only heard, from its recorded clip). The words come from the Word Lists groups of the learner's own level, and a word that was missed comes back sooner in the same round. The end page shows the score, the accuracy, the speed and the missed words, and a tap on a missed word saves it to «كلماتي».",
    notes: [
      "Admins only for now: a menu item (md: up, and a tile in the phone's More sheet) and the page /learn/word-drop exist only while this is open for you.",
      "Needs no table and adds no load while playing: the round runs entirely in the browser. The page reads three Word Lists groups and one cached batch of word clips when it opens; the only write is the optional tap that saves a missed word.",
      "Saving a missed word to «كلماتي» needs the Words bank permission to be open for the same people; without it the missed words are shown but not saved.",
      "Hard mode only offers words that already have a stored clip, and is switched off when fewer than eight words have one. The browser's own voice is never used.",
      "The best score is remembered in the learner's own browser only; there is no leaderboard yet.",
    ],
  },
  passageFinish: {
    id: "passageFinish",
    audience: "learner",
    title: "Passages: the new finish page",
    description:
      "A passage's finish page takes the look of the Stories finish page: a big heading, the score as one large number with the row of answers under it, the passage's words as pale cards in a row (the word, its sound and its meaning), the series line and the finished quest as two thin strips, and three equal buttons in the middle (the way on first, in white). The save, the series guess and the offers keep working as before.",
    notes: [
      "Only the page's look changes: the answers, the words lesson and every save are untouched.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  passageFinishFan: {
    id: "passageFinishFan",
    audience: "learner",
    title: "Passages: the finish page as a stack of word cards",
    description:
      "A passage's finish page in the look of the Words round finish page, fitting one phone screen: the score as one big lime number with the row of answers under it, the passage's words as a stack of coloured cards swiped down for the next and up for the one before (the front card says its word when tapped), dots, the series line and its guess as one thin strip, the finished quest as one line with a tick, and the buttons (the way on in lime, then «اقرأه مرة أخرى» and «كل النصوص»). The bars at the top of the page turn lime too.",
    notes: [
      "Only the page's look changes: the answers, the words lesson, the series guess and every save are untouched.",
      "Takes the place of «Passages: the new finish page» for the people it is open to; the season finale keeps its own page.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  homeBanners: {
    id: "homeBanners",
    audience: "learner",
    title: "Phone Home: Duolingo-style tabs and banners",
    description:
      "On the phone's two-maps Home, the «المسلسلات» / «المفردات» tabs become two plain text tabs with a line under the open one, and the two big boxes become one banner shape in two colours (wine for the series, green for the words): a level button «B2 ▾» and a small line, a big title, a line of the day's tasks with ticks (series) or of the parts and the next part (words), and a square button that opens the episode or the next part. The words' level row under the box goes: the level button in the banner opens the same three levels with their counts.",
    notes: [
      "Only the look changes: the episodes, tasks, parts and levels are the same, and nothing new is read or written.",
      "Approved mock-up: option C of reports/home-boxes-mockup-2026-12-16.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  homeChapters: {
    id: "homeChapters",
    audience: "learner",
    title: "Phone Home: levels open in the boxes, every series on the path",
    description:
      "On the phone's two-maps Home with the banners: the row of three levels shows open inside the series box and the words box, with «إخفاء المستويات» under it (the level button folds and unfolds it too; a folded row stays folded on that phone). The series box takes a deeper wine colour, as full as the green words box. The series tab no longer folds the level's other series: every one of them is drawn on the path with its episodes, each opening with a bigger card (its cover, the drawing faded behind, «تتابعه الآن», «مسلسل جديد» or «اكتمل المسلسل», the episodes done as seven bars), the one in progress first and the finished ones last.",
    notes: [
      "Only the look changes: the episodes, tasks, parts and levels are the same, and nothing new is read or written (the fold is kept in the phone's own storage).",
      "The levels row and the deeper colour need «Phone Home: Duolingo-style tabs and banners» too; the series cards do not.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  tabsUnderline: {
    id: "tabsUnderline",
    audience: "learner",
    title: "Phone: the top tabs as Home's underlined tabs, with a line that slides",
    description:
      "On a phone, the two-tab switch at the top of Passages («نصوص الاستماع» / «المسلسلات»), Stories («القصص» / «الدروس», and the older Stories pair) and the Library takes the look of Home's tabs: two plain text tabs with a line under the open one, instead of the grey box with a raised tab. On every one of them, Home included, the line slides to the tab that opens, and during a sideways swipe it follows the finger toward the next tab before it settles there.",
    notes: [
      "Only the look changes: the tabs open the same pages and keep the same order.",
      "With reduced motion the line jumps instead of sliding.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  irisTheme: {
    id: "irisTheme",
    audience: "learner",
    title: "Colours: one identity, the iris (periwinkle) palette",
    description:
      "The whole site takes one colour identity, «آيرس» from the identity proposal (reports/brand-identity-proposal-2026-12-16.html), in the exact periwinkle of the words path's «ابدأ الجزء» button (#7C8CFF with dark text in the dark theme, the same hue a step deeper, #5563DE, in the light theme). Every blue, sky, indigo, violet and purple the screens used becomes that one periwinkle, so the main buttons, open tabs, progress, chips and the phone menu's icon tiles match; one coral accent replaces the amber and yellow. The logo keeps its shape with a deep periwinkle tile. Page greys, greens for right answers, reds for wrong ones and the pictures keep their colours.",
    notes: [
      "Only colours change: every page, button and layout stays where it is.",
      "Phase one: the brand tokens, the colour families the components use by name, Home's maps and the phone menu. Phase two: Home's words box (laptop and phone) from green to deep periwinkle with a periwinkle button, the series strip from wine to a periwinkle night, the achievements tiles in one periwinkle, the install pop-up's gradient, and the gold of the subscribe reminder and the upgrade stars as the coral accent. The achievements card beside the words box (one periwinkle tile per count, a coral level tag) and the series strip at the top of the laptop Home with the episode corner (wine and red become periwinkle). The pink streak and bells stay pink. 2026-12-16, at the owner's word: Home's big boxes (words box, achievements card, series strip box, light tiles) and the phone maps went back to their own colours; only buttons, tags and pop-ups take the identity.",
      "Replaces the graphite palette (graphiteTheme), which the owner tried and turned down on 2026-12-16.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsPathV2: {
    id: "wordsPathV2",
    audience: "learner",
    title: "Phone Home: the words path as a winding road",
    description:
      "On the phone's words map, each topic opens with a banner in its own colour (its picture, name, the part you are on and a bar), then its parts as one winding road, one part a row, with a thick line lit green up to where the learner is. Five looks that need no words: a finished part is green with a tick, the part to take now is bigger with the topic's picture, a blue ring that pulses and a white «ابدأ» bubble over it, a part not reached yet is grey with its number, a Premium part is dark violet with a lock (and its banner says Premium), and a grammar stop is a turned square. A tap opens a sheet from the bottom before the lesson: the part's four words (each says itself when tapped), the five steps of a round, about how long it takes, one true line on what comes after, and one button. A part not reached yet offers the learner's own part first, a Premium part leads to the plans, a finished one offers a review. When the part to take now is off screen, a small «↑ موضعك» button brings it back.",
    notes: [
      "The words in the sheet are read only when the sheet opens (one small read of four words, under the learner's own access, so a locked topic's words never come back), with their ready clips.",
      "Approved mock-up: option A of reports/words-path-mockup-2026-12-16/index.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  episodeCorner: {
    id: "episodeCorner",
    audience: "learner",
    title: "Home: the «مهام اليوم» episode corner",
    description:
      "On the words-first Home, the daily-tasks strip at the top is replaced by a corner above the level panel (the Words banner gives up 20% of its width for it): a «your daily practice» tag, «مهام اليوم», the episode of the series and its minutes, a ring, the three tasks, the week and one Continue button. The tall «مستواك» panel gives way to one slim progress row across the top of the page (a greeting, the level as a small chip and the same four counts), and the Words banner stretches to the corner's height; on a phone the order is the progress row, the corner, then the banner. Tapped, it opens a small card that explains in a few lines that the day's tasks are an episode of a series, with the season's seven episodes (an episode opens only once the one before it is finished, and the day after; a locked one shakes and says what is new in it without spoiling it) and what sets the series apart. Once the episode is finished the card shows the next episode's question, the countdown to midnight and the reminder bell.",
    notes: [
      "Only how the day's tasks are drawn changes: the tasks, their links and their ticks are the same, and no extra read or write is made (the episode comes from the reads Today already does).",
      "The series parts show on a day whose scene is a series episode (Daily scene and Series open); any other day shows the same corner with the tasks only.",
      "Only on the words-first Home; the other Home looks keep the strip.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoPlayerV2: {
    id: "videoPlayerV2",
    audience: "learner",
    title: "Video: the new player look",
    description:
      "In a video lesson: YouTube's own writing over the video (title, channel, “More videos”, the YouTube mark) is drawn about 40% smaller, and an upright Short fills its box instead of sitting in a narrow column between two black bars (the box is cut to the middle of the picture). On a phone the video runs edge to edge with the back button on it, and the buttons (replay, speed, hide the words) sit in one bar at the foot of the screen that rises to sit just above the keyboard when it opens. The typing field is also no longer a form field, so Chrome's strip of key, card and pin icons above a phone's keyboard does not appear.",
    notes: [
      "Nothing is stored or fetched for it: the player is the same YouTube player, only drawn larger and scaled down.",
      "An upright Short is shown cut to its middle part; the channel and the Watch on YouTube link stay under the video.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  premiumStrip: {
    id: "premiumStrip",
    audience: "learner",
    title: "Home: the Premium strip",
    description:
      "One wide dark strip at the foot of the new Home page, under the boxes: a small yellow PREMIUM badge, one line (“Unlock all stories and passages with Premium”) and a yellow Upgrade button that opens the plans page. For a learner without a subscription only.",
    notes: [
      "Only adds the strip: nothing else on Home changes, and no extra read or write is made for it.",
      "Presses on its button, and what each member did in the week after, are listed on Admin > Premium strip.",
      "An admin’s own account counts as a free learner unless it holds a subscription, so an admin sees it.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  evenBackground: {
    id: "evenBackground",
    audience: "learner",
    title: "One background everywhere (Home's colour)",
    description:
      "In the dark theme every page sits on the colour Home has under softPage (#0e0f11, a black a touch lighter than the site's #020202): the other pages, the side menu, the lesson player and its finish screens, the Video finish and words screens, and the admin pages. Phones and laptops alike.",
    notes: [
      "Only the page background changes: cards, borders, buttons and text stay as they are, and no read or request is added.",
      "The lesson, story and Video finish screens are black in the light theme too, so they take the same colour there.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  mobilePath: {
    id: "mobilePath",
    audience: "learner",
    title: "Phone: the path and the next step",
    description:
      "On a phone only (below 768 px): five tabs in the bottom bar (Path, Passages, Stories, Lessons and More, whose sheet holds Words, the rule library, the Library and Video), a Path tab that lists each level's lessons in order with the one to do now, one next-step button on Home, and a calmer first screen for a guest. Tablets and laptops keep their current layout.",
    notes: [
      "Does not need Today's session: the Path shows the daily lessons themselves, and Home's next step falls back to the current lesson when Today is closed.",
      "Only the phone layout changes: the desktop sidebar, the desktop Home and the lesson player's desktop controls stay as they are.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  redeemCodes: {
    id: "redeemCodes",
    audience: "learner",
    title: "Premium codes (“I have a code”)",
    description:
      "A learner who bought a Premium code from a local agent types it on the plans page and gets the days: they are added on top of any Premium the learner still has, and start now otherwise. A code works once. The code is checked for typos before it counts as a try, and five wrong codes within ten minutes (twenty within a day) pause the box for that learner for a while, so the codes cannot be guessed.",
    notes: [
      "Needs the redeem-codes tables (migration 20250349000000, applied by pasting the SQL) and the server secret REDEEM_CODE_PEPPER on the server. Until both exist the box says it is not available.",
      "Codes are issued by an admin to an agent who has paid; the admin sees them once. Only a hash is kept, so a copy of the database holds no usable code.",
      "Closed, nobody can redeem a code, whoever holds one.",
    ],
  },
  leanGate: {
    id: "leanGate",
    audience: "learner",
    title: "Lean lock card (one price, fewer words)",
    description:
      "The card a learner or a visitor meets on a locked lesson, story, passage or word list, with the same lesson beside it: the offer half keeps only what decides a purchase. A heading and one line, a small “plans from” price with “one payment, no auto-renewal” and a small mark for the gift days of the running offer, one white button, and one line of real proof (the average rating and the number of learners, or for a signed-in learner their own sentence count above the heading). The three benefit lines, the green offer box with its plan chips, the amber button and the glows behind the panel are gone. On a phone the lesson header is compact, so the price and the button are in the first screen.",
    notes: [
      "Works for guests too: it is decided on the server for whoever is looking at the lock. To look at it as a guest, switch preview on for this browser (an admin never meets a lock).",
      "The sealed-section card only shows while Library for subscribers (below) is open for the same people; without it the card has no gift and the button says what it always said.",
      "Counting needs nothing from this: every button on every lock card (the classic one too) adds where it was pressed to the plans page link, and UPGRADE_VIEWED records it as from, at and v, so before and after can be compared per 100 lock views (PAYWALL_VIEWED).",
    ],
  },
  libraryGift: {
    id: "libraryGift",
    audience: "learner",
    title: "Library for subscribers (the subscription gift)",
    description:
      "The Library (Books and Novels, the menu item, its pages and the book recommendation on Home) opens for a learner with a running subscription, on top of admins who always had it. Closed, nothing changes: only admins can open it. While it is open the lean lock card above can tell a visitor, without naming it, that a whole new section opens when they subscribe.",
    notes: [
      "A learner whose subscription ended loses the Library again, like any Premium content.",
      "The lock card never says what the section is: only that it is new, a gift and for subscribers.",
      "Decide the rights question for the books and covers before opening this to anyone.",
    ],
  },
  storyRecall: {
    id: "storyRecall",
    audience: "learner",
    title: "Story words in Recall (“Words you've met”)",
    description:
      "A finished story's two or three target words join Vocabulary Recall, the “Words you've met” review: they come back the next day and then at growing intervals, a card on the Stories page offers them once three are waiting, and the line about words that come back tomorrow at the end of Today's session counts them. Until now a story never put a word there (its target words were skipped because their ids carry the word, not its place in the sentence), so only the words of Normal lessons came back. Normal lessons are not touched.",
    notes: [
      "Nothing else is needed: Recall's table (vocabulary_encounters) already exists. Closed, a finished story records nothing for the learner, exactly as it did before.",
      "Only stories finished AFTER this is opened add words: the stories already finished are not looked back at (a one-off script could add them later).",
      "At most three words are recorded per story, and a word the learner already has from a lesson keeps its first sentence and its schedule.",
      "Admins have it already: finish a story, and the words appear in the card on the Stories page the next day.",
    ],
  },
  hybridOffers: {
    id: "hybridOffers",
    audience: "learner",
    title: "Hybrid offers: taste of the day and moments",
    description:
      "Once a free learner has finished the free passages and stories, Today's tasks keep going: each day one Premium passage and one Premium story from the learner's own level are open for that day, and the plan is offered at the moments that feel right. After the taste's passage, when the day's three tasks are done, and after a story finished with 90% or more, a calm card offers the full plan, once a day at most. Every locked passage and story shows a clearer lock screen: a preview, what the full plan opens, the price by country and a second button back to today's taste.",
    notes: [
      "Needs Today's session to be open for the same people: the taste lives in Today's tasks.",
      "Nothing changes for a learner who still has free passages or stories to finish: the taste and the moments start only after those are done.",
      "A moment never shows in the first 24 hours after sign-up, to a learner with an order still unpaid, to a subscriber or to a guest. Two dismissals within a week pause the moments for seven days.",
      "Every shown, clicked and dismissed moment is recorded (OFFER_SHOWN, OFFER_CLICKED, OFFER_DISMISSED), so the result can be read per group. To test it, choose “A share of learners”: the accounts left out keep today's Home and lock screens.",
    ],
  },
  blackFriday: {
    id: "blackFriday",
    audience: "learner",
    title: "Black Friday: half price on the 3- and 6-month plans, with a pop-up",
    description:
      "A real 50% discount on the 3-month and 6-month plans (the 1-month plan keeps its full price) until the end of 1 December, Baghdad time. A dark pop-up in the middle of the screen, with the page behind it blurred, shows the sale, a live countdown to its end and the two plans with the old price struck through, of which the learner picks one (3 months «Most chosen», 6 months «Recommended»); its button opens a simple second step with only the way to pay. During the sale every country is on the standard price list, so the sale prices are $3 for 3 months and $5 for 6 months everywhere (the 1-month plan is $3). It appears when the site is opened (once per visit) and when any lesson, story, passage, video, word list or book chapter is finished. The plans page and the upgrade pop-up show the sale prices too.",
    notes: [
      "The price is decided on the server at checkout from this permission and the date, never from the browser, and every order keeps the price it was created with. Binance Pay is charged in whole USDT, so a $3.50 sale price is 3 USDT there.",
      "Never shown to a learner who already has Premium. A visitor who is not signed in is asked to sign in from the pop-up's button.",
      "The end time is fixed in src/lib/billing/black-friday.ts; after it the pop-up stops and the prices go back up by themselves.",
      "Closed by default, so only admins see it (and get the price) until it is opened to others on the Permissions page.",
    ],
  },
  seriesGuess: {
    id: "seriesGuess",
    audience: "learner",
    title: "Series: “What happens next?”",
    description:
      "At the end of a series episode a night stage opens: the question over the red book, three guesses, the chosen one put straight into an envelope and sealed. The next episode opens the day after, with a countdown to midnight and a shop bell for a reminder email at 8, 9 or 10 PM; when the learner reaches the line that answers, the envelope opens and says whether they were right.",
    notes: [
      "Needs the series (“passageSeries”) open for the same people. Only episodes whose next one is written ask a question (episodes 1 and 2 today).",
      "The guess is kept in the learner's own browser: on another device the next episode opens as usual, without the reveal.",
      "The bell needs SESSION_REMINDER_MAX_PER_RUN set on the server, and reaches Google-verified addresses only.",
    ],
  },
  seriesIntro: {
    id: "seriesIntro",
    audience: "learner",
    title: "Series: the first-visit explanation",
    description:
      "A pop-up the first time someone opens the Series page, or an episode directly: the Red Book cover, four moving steps (the story, listening, the questions inside an episode, writing its scene and words), one line on why it works, and a button that starts the episode whose turn it is.",
    notes: [
      "Shown once per browser. Adding ?intro=1 to the Series page's address shows it again.",
      "It promises the scene writing, so open “dailyScene” to the same people.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  passageSeries: {
    id: "passageSeries",
    audience: "learner",
    title: "Series: passages that continue from one episode to the next",
    description:
      "A season of seven passages with the same people, each ending on a question the next one answers (the first is «The Red Book»). The episodes stand on their own shelf at the top of the Passages page, the end of each one shows the next episode's question, and while an episode is unfinished it is the day's passage (and the day's scene).",
    notes: [
      "Learners see only the published episodes (Admin > Passages); an admin sees the drafts too.",
      "Each series’ first episode is free and the rest are Premium, as set on the passages themselves.",
      "A learner without a subscription gets only their own level’s free episode as the day’s passage.",
    ],
  },
  dailyScene: {
    id: "dailyScene",
    audience: "learner",
    title: "Daily scene: Today's tasks built around one passage",
    description:
      "Today's three tasks become one scene made from one passage. First it is heard (the passage as it is), then it is completed by ear (for each of the passage's words, the sentence that holds it is typed from the audio, letter by letter, and the rest of the script stays in view), then the same words are worked in three moves: their meaning, their letters put in order, then typed from memory in their line. Home's tasks box names the scene, and each step goes straight on to the next. The separate story is not a task while this is open; Stories stays its own section.",
    notes: [
      "Needs Today's session to be open for the same people, and stays closed while it is closed. It brings the honest ticks with it: only the day's passage ticks the first task, only the typed lines the second, only the words round the third.",
      "A day with no passage that has words (a free learner who has finished the free passages) keeps the usual three tasks. The German track is not touched.",
      "No new content and no new audio: the lines and their clips are the passage's own, the words are its own word lesson.",
      "Each finished set of lines is recorded (SCENE_LINES_COMPLETED: lines, lines written with no help, wrong letters). To compare it with the usual day, choose “A share of learners” (say 50%).",
    ],
  },
  todayTidy: {
    id: "todayTidy",
    audience: "learner",
    title: "Tidy-up: true task explanations, one Stories page",
    description:
      "Two small corrections. The explanations under the story and words tasks no longer claim a link that is not there (the story is not the passage just heard, and the words come from the day's passage and story, not from the learner's review or the Words section). On laptops and tablets the side menu's “Stories” opens General Stories, as the phone's tab does; Daily Lessons stays one tap away under it.",
    notes: [
      "Only these two things change. Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  returnLoop: {
    id: "returnLoop",
    audience: "learner",
    title: "Return loop: “tomorrow” and a reminder at the learner's own time",
    description:
      "A calm card at the end of the first lesson, on the “your progress is saved” page a guest sees once after signing up, and on the end of every session: tomorrow's lesson by name, and one reminder the learner chooses by pressing a time (the same hour as today's session, 8 pm, or none). It arrives ONCE, as a browser notification when the browser supports it and the learner allows it (asked only when they press a time) and as an email to a Google-verified address otherwise, in the hour they chose, naming their next lesson and a word they stumbled on, and opening that lesson directly. Nothing is sent unless the learner pressed a time. On the end of a session the card replaces the “Tomorrow” and “Remind me” cards with one.",
    notes: [
      "Replaces the “Remind me tomorrow” card (the Remind-me email permission) wherever both would show; that permission can stay as it is.",
      "Needs the session_reminders columns (migration 20250356000000) and SESSION_REMINDER_MAX_PER_RUN set on the server; until both exist the card is not offered at all.",
      "A learner who chose a reminder is not sent the generic “your next lesson is ready” email afterwards.",
      "Opened for everyone it also reaches guests: they see the “tomorrow” line on the sign-up page's results and the one-time page after they sign up. Read the effect as before/after on the return rate of learners who sign up (see scripts/return-loop-readout.ts).",
    ],
  },
  seriesWords: {
    id: "seriesWords",
    audience: "learner",
    title: "Series words: a “Series” tab in the Words section",
    description:
      "A tab of the one Words page that keeps the words of every series episode the learner finished, shelved by series and episode, each with its sound, its line and its meaning, and a review round (up to ten words, typed into their lines) of one episode or of all of them. Episodes finished before the tab existed count too.",
    notes: [
      "Needs the one Words page (“wordsPage”) and the series (“passageSeries”) open for the same people.",
      "Nothing new is stored: the tab is worked out from the finished episodes. A review round is remembered by the words bank only where “wordBank” is open.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  episodeStrip: {
    id: "episodeStrip",
    audience: "learner",
    title: "Series: the cover strip on an episode's page",
    description:
      "While a series episode is read, a strip of the series' own cover sits under the top bar: the cover's sky with slow snow, its corner on the right, the series' name, «Episode N of 7 · the episode's title» and the season's seven-part line (finished green, this one white). The small line over the part's title then says only the part. Ordinary passages look as before.",
    notes: [
      "Nothing new is read or stored: the finished episodes come from the progress the page already reads.",
      "Not over the passage exam or the finish page.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  seriesTopStrip: {
    id: "seriesTopStrip",
    audience: "learner",
    title: "Home: the series strip at the top",
    description:
      "With the episode corner on, the day's tasks leave the corner and sit first on Home as one wide strip over the series' living scene (the snow series' inn with falling snow, breathing windows, room 7 flickering, smoke and a knock at the back door; the other series show their own drawing). Folded it shows the cover, the series, the episode, its three tasks, the ring and «افتح الحلقة»; tapped, it opens in place: the scene grows with the episode's title, its line and who speaks in it, then the three tasks as cards (each opens its task), the season's seven episodes, the episode before, what is new in this one, «أكمل الحلقة», «اسمع الحلقة» and the week. Once the episode is finished it shows the next episode's question, the countdown and the reminder bell. Under it, the Words banner and an achievements card beside it (the level alone as a small tag, then one row per count with a flat tinted tile; 214px wide, both 340px tall); on a phone the strip, the banner, then the small progress card.",
    notes: [
      "Only where the tasks are drawn changes: the tasks, their links and their ticks are the same, and no extra read or write is made (the episode's title, line and cast come from the episodes' own seeds).",
      "Needs the episode corner (episodeCorner) too; without it Home stays as it is.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  seasonEnd: {
    id: "seasonEnd",
    audience: "learner",
    title: "Series: the season's end",
    description:
      "When a learner finishes the last episode of a series, its finish page says «أكملت الموسم الأول» with three counts (episodes, scenes, new words of the season), then a card for season two: its start day with a countdown (or «soon» while it has no date), a «Remind me when it starts» button and, while they wait, the free first episode of the series of the nearest other level. On Home, the series strip and the episode corner show the countdown to season two instead of the grey «انتهى الموسم».",
    notes: [
      "The start days live in src/lib/passages/season-two.ts (the 30-day plan's dates): confirm them before opening this to learners.",
      "«Remind me» only records the wish (event SEASON_TWO_REMIND_ASKED); the message on the day goes out by hand from the admin.",
      "An admin can see the finish page of any last episode with ?preview=finish.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  softPage: {
    id: "softPage",
    audience: "learner",
    title: "Home: a slightly lighter black page",
    description:
      "Home sits on a black a touch lighter than the site's (#0e0f11 instead of #020202), under the top bar too, while the side menu with the section buttons stays fully black. The cards, words, numbers and links are the same.",
    notes: [
      "Only the page colour of Home changes, and only in the dark theme: the other pages keep their black page, and no read or request is added.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  subscribeReminder: {
    id: "subscribeReminder",
    audience: "learner",
    title: "Subscribe reminder: a pop-up that invites free learners to subscribe",
    description:
      "The Black Friday pop-up's frame without a sale: a dark pop-up in the middle of the screen, with the page behind it blurred, shows a gold PREMIUM badge, the price per day of the 6-month plan, the real rating line, what Premium opens, the three plans (1 month, 3 months «Most chosen», 6 months «Recommended», picked at first) with each plan's real saving against paying month by month, and a small line comparing the usual price of the well-known language apps (about $13 a month) with ours. Its button opens a simple second step with only the way to pay. It appears when the site is opened (once per visit) and when any lesson, story, passage, video, word list or book chapter is finished.",
    notes: [
      "Normal prices of the visitor's country: nothing is discounted. Never shown to a learner who already has Premium; a visitor who is not signed in is asked to sign in from the pop-up's button.",
      "Not shown in Egypt (the same rule as the upgrade pop-up), and not while the Black Friday sale runs.",
      "Admin > Subscribe reminder counts who saw it, pressed its button, pressed pay in it and paid.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  subscribePopupV2: {
    id: "subscribePopupV2",
    audience: "learner",
    title: "Subscribe pop-up: the new design, when it opens, and the Vodafone Cash row for Egypt",
    description:
      "The subscribe reminder redrawn from the research of 22 December 2026. It starts with what the learner has just done («حفظت 10 كلمات من مجموعة السفر», with a bar and how many words are left) or has written so far; then how many lessons, word groups and texts there are beside how many are free, the three plans, the real rating, and a button with the plan and its whole price. The second step keeps the plan and the amount above the ways to pay, and its button says what is paid and how. It opens the first time the site is opened that day, after every word round, and once a day after a lesson, story, text or video: three times a day at most, never inside an open lesson. After a finish it comes over the finish page once that page's motion is over, and not at all if the learner has already gone on.",
    notes: [
      "Needs the Subscribe reminder permission open to the same people; for them it replaces the first design. Everyone else keeps the first design and its times.",
      "It opens in Egypt too, where the first design does not. Only visitors in Egypt see the row «الدفع بفودافون كاش جاهز» with the price in pounds; an admin can see it with the Egypt view.",
      "Never shown to a learner who already has Premium, so an admin with a plan does not see it. Prices, plans and the ways to pay are unchanged.",
      "Admin > Subscribe reminder keeps counting; the new design's rows also say look v2 and what it opened after.",
      "Approved mock-up: reports/subscribe-popup-proposal-2026-12-22.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoShadowing: {
    id: "videoShadowing",
    audience: "learner",
    title: "Video: shadowing (listen and say it aloud)",
    description:
      "In a video lesson, before the first play, three ways to practise: Shadow (hear each sentence, then say it aloud), Write (type it, as today) and Mix (say most sentences, type every fifth). Shadow takes each sentence in three steps: Listen (the words shown, then a ring as long as the sentence for the learner to say it), Blind (the words blurred, a tap shows them) and Together (the sentence plays again and the learner speaks with the speaker). Auto mode plays a whole part hands-free (each sentence once, twice or three times, with a pause as long as the sentence). A button in the bar switches the way of practising on the same sentence; another opens the transcript (tap a line to go to it, a star marks a hard sentence). A long video is cut into parts of about ten sentences, and a part's end shows the minutes spoken, the sentences and the hard ones (Redo hard, Next part).",
    notes: [
      "No microphone: nothing is recorded or sent. The learner speaks to themselves; the page only gives the time.",
      "Nothing new is stored on the server: the part reached and the chosen way are remembered in the browser.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoMic: {
    id: "videoMic",
    audience: "learner",
    title: "Video: read it aloud (microphone)",
    description:
      "In a video lesson with shadowing, the Read aloud way: the sentence plays, the microphone opens, the learner reads it and the words said are checked against the sentence. Without this permission the Read aloud tab and choice are hidden and only Listen and Type are offered.",
    notes: [
      "Needs the Shadowing permission too. The recording is sent to the speech-to-text service only to check it.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoMistakeSound: {
    id: "videoMistakeSound",
    audience: "learner",
    title: "Video: a soft sound on a wrong letter",
    description:
      "In a video lesson, typing a wrong letter plays a short, soft, low sound (made in the browser, no file), as a gentle hint rather than an alarm. A quick run of wrong keys plays it once, not as a rattle.",
    notes: [
      "Follows the learner's own switch that mutes the typing sounds.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoLaptopLook: {
    id: "videoLaptopLook",
    audience: "learner",
    title: "Video on a laptop: the phone-style bar and a large video in every way",
    description:
      "On a laptop, a video lesson with shadowing gets the phone look: the video is as large in Read aloud and Listen as in Type, a floating bar at the foot carries the three ways (Listen / Shadow / Type) with previous, play, next, Slow and Subtitles, and the first screen shows the three ways as cards with a small picture of each instead of long lines.",
    notes: [
      "Only the laptop layout changes; phones keep their own look.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoLaptopLitWord: {
    id: "videoLaptopLitWord",
    audience: "learner",
    title: "Video on a laptop: the word being said sits on a coloured pill",
    description:
      "On a laptop, in Listen and while a sentence plays in Shadow, the word being said sits on a pill in the site's colour, like on the phone. Only sentences with measured word times light up.",
    notes: [
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoShadowLook: {
    id: "videoShadowLook",
    audience: "learner",
    title: "Video: the competitor's look for Listen and Shadow",
    description:
      "In a video lesson, phone and laptop: the page sits on a softer dark grey (#151515), the sentence's box is a lighter grey (#232323) and the word being said sits on a bright blue pill. In Shadow, a «Listen first…» button fills word by word while the sentence plays and becomes the microphone button when it is full; a tap records (red box and a red Stop button), and the result shows the sentence in colour, a banner with the score, Native (the video) and Me (your own recording), what was heard, Try again and Next. The list marks each sentence read with its score.",
    notes: [
      "Only the look and the steps of Shadow change; the check of the reading is the same.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  openerScenes: {
    id: "openerScenes",
    audience: "visitor",
    title: "Opening lesson: «مشهدك» (pick a scene, type your own story)",
    description:
      "The opening lesson (First Steps) starts with one question, «وين تتمنى تحچي إنجليزي؟», and four photo cards: at the airport, at work, at university, at the movies (2×2 on a phone, a row of four on a laptop, keys 1–4). The tap starts the lesson at once: a four-sentence story about the visitor there, in the second person, at the level they chose (Beginner A1–A2, Intermediate B1, Advanced B2), with the scene's photo as a band on a phone and as the picture beside the sentence on a laptop, four dots instead of the bar, and only the sound button (no Dictation, speed or settings). Finished sentences gather above as the story. The finish shows the whole story with «You» tinted, «هذه أول 4 جمل كتبتها بالإنجليزية», and today's episode of the series at the visitor's level (The Red Book, Seven Days of Snow or The Seventh Lock, episode 1, free) with «ابدأ حلقة اليوم».",
    notes: [
      "The texts live in twelve new draft lessons (onboarding-scene-<scene>-<tier>) that are never listed anywhere; the learner stays on their own opening lesson, so progress, the level read at sign-up and the next-lesson pick are untouched. The old lessons and their recordings are not changed.",
      "Before opening it to anyone: the 48 new sentences need their recordings (Admin → Voice → each onboarding-scene lesson, or the Voice Studio). Until a sentence has one the lesson plays the browser voice for it.",
      "It replaces the short text (shortOpener) for whoever has both. The finish leads to the episode instead of the opening lesson's sign-up screen.",
      "A share of new visitors, cut by the same random token as the other opening-lesson tests (ss_vt). Every event carries variant «scene», and the pick is recorded (OPENER_STEP, step scene, n = 1 airport, 2 work, 3 university, 4 movies).",
    ],
  },
  sceneScript: {
    id: "sceneScript",
    audience: "learner",
    title: "Today's scene: the typing screen as a screenplay, in the series' own colour",
    description:
      "The typing step of the day's scene, rebuilt as the approved mock-up B (reports/series-typing-screen-mockup-2026-12-09.html): the series' cover as a strip at the top, the lines as a screenplay (the speaker's name on the left, the words on the right), the lines already typed in grey above, the line being typed in one card with its translation, the next one only as dots. The word's meaning sits right above the word itself instead of in the side table, which is gone; the episode's words are dots at the bottom («كلمات الحلقة 4/5»). The buttons sit under the line with their names: «استمع» (Shift) in the series' own calm colour taken from its cover (a soft red for The Red Book, a soft teal for The Painted House…), «أظهر الجملة» and the speed. Names and the day's words are no longer purple.",
    notes: [
      "Only the look changes: the typing, the stars and help, the sounds, the scoring and what is recorded are the same as before.",
      "A scene that is not from a series keeps the same layout with no cover strip and a calm blue.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneLearnLanguage: {
    id: "phoneLearnLanguage",
    audience: "learner",
    title: "Phone: switch the learning language from the side menu",
    description:
      "On a phone the side menu (from the «Profile» button) gets a second row, right under «Profile», «The language you are learning» with the current one (EN or DE) and the other one to switch to. A tap opens a sheet from the bottom with English and Deutsch as two big rows; choosing German for the first time still asks the German level first, the same as the laptop chip.",
    notes: [
      "Phones only (below 768px); the laptop chip in the top bar is unchanged.",
      "Shows only where German is open (germanTrack), and needs “phoneProfileBar” open for the same people (it is the side menu).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneStoriesTab: {
    id: "phoneStoriesTab",
    audience: "learner",
    title: "Phone: Stories and Lessons under one tab, Video in the bottom bar",
    description:
      "On a phone the bottom bar's «Stories» tab holds both the stories and the daily lessons: it opens on the stories, with a two-part switch at the top («Stories» / «Lessons»), the same way Passages holds the series and the listening texts. The freed place in the bar becomes «Video» (it leaves the «More» sheet).",
    notes: [
      "Phones only (below 768px), and only with “mobilePath” open for the same people (it is that bottom bar).",
      "Nothing about the lessons themselves changes: «Lessons» opens the same daily lessons page as before.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoLevelLibrary: {
    id: "videoLevelLibrary",
    audience: "learner",
    title: "Phone: the video library ordered by level, in the reference look",
    description:
      "On a phone the «Video» page is laid out like the owner's reference screen: a dark #151515 page, the title, a bar of levels (All, A1 to C2), «Continue» with the last video opened in this browser as one big card with a blue button, a row of small cards with how far each got, then one sliding shelf per level, easiest first. Picking a level shows that level's «Continue» and all its videos in two columns. There is no field for pasting a YouTube link.",
    notes: [
      "Phones only (below 768px); laptops keep the current library.",
      "What was opened or finished is read from the learner's browser only; nothing new is stored on the server.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneTopBarHomeOnly: {
    id: "phoneTopBarHomeOnly",
    audience: "learner",
    title: "Phone: the Profile, Saved and streak buttons only on Home",
    description:
      "On a phone the top row (Profile with the side menu, Saved, the streak flame) shows on Home only; every other page (Video, Stories, Passages, a lesson list…) starts straight with its own title.",
    notes: [
      "Phones only (below 768px), and only where “phoneProfileBar” is open (it is that top row).",
      "The side menu is then reached from Home.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneTwoMaps: {
    id: "phoneTwoMaps",
    audience: "learner",
    title: "Phone: Home as two maps, Series and Words",
    description:
      "On a phone Home is two tabs. Series: the day's episode in its box (with a level picker that only browses; the level from Settings always comes back), then the series as a path, one drawn circle per episode,. Words: a smaller green box with the book shelf, then every topic of every level cut into numbered parts of five words, each a circle of its own that opens as one round. The Video, Stories and Texts cards leave the phone's Home; the bottom bar still opens those sections.",
    notes: [
      "Phones only (below 768px), and only for a signed-in learner; tablets and laptops keep the current Home.",
      "Needs “homeCards” and “homeWordsFirst” (the current Home) and, for the parts, “wordLadder”.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sceneKeyboard: {
    id: "sceneKeyboard",
    audience: "learner",
    title: "Series typing on a phone: everything stays above the keyboard",
    description:
      "While the phone's keyboard is open on the typing step of a series episode (the screenplay look): the cover strip shrinks to one row with the three buttons «استمع», «أظهر الجملة» and the speed on its right (their old place); the line is shown in a window two lines tall that follows the line being typed, so it never slides under the keyboard; and the stars help (show the word / skip) after a few mistakes stands right above the keyboard. The letters are typed into a plain text box instead of a form field, so Chrome on Android no longer shows its key / card / location strip over the keyboard. Approved mock-up: reports/scene-keyboard-mockup-2026-12-11.html.",
    notes: [
      "Without the keyboard (and on a laptop) the screen is the same as before.",
      "The plain text box applies to the series typing step only; every other typing screen keeps its input.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneSwipeTabs: {
    id: "phoneSwipeTabs",
    audience: "learner",
    title: "Phone: swipe sideways to change tab",
    description:
      "On a phone, a sideways swipe on a page with two tabs at the top changes the tab, as a tap on it would: Home (Series / Words), Passages (Series / Listening texts), Stories (Stories / Lessons) and the other two-tab pages. A swipe from right to left opens the tab on the right, from left to right the tab on the left; at the last tab nothing happens.",
    notes: [
      "Phones only (below 768px). A swipe that starts on something that scrolls sideways (a shelf of covers, a row of level chips), in a text box, in a pop-up or at the very edge of the screen (the phone's own back gesture) is left alone.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  tonightSentence: {
    id: "tonightSentence",
    audience: "learner",
    title: "Tonight's sentence (one evening notification)",
    description:
      "One notification an evening, at the learner's reminder hour (8 PM on their clock when they set none), to a learner who allowed notifications and has not studied that day. It is a piece of their own story, picked by what they did last: the guess they made and the episode that answers it, a line of the next episode with a word hidden, the next episode when it is locked (no price, no subscription named), a word they got wrong, or a short sentence; after 14 days away a single «من حيث توقفت». Tapping it opens that episode or lesson.",
    notes: [
      "Never between 11 PM and 8 AM, never twice a day, never on a day the learner's own reminder is due. After 3 evenings with no visit it goes every other day, after 7 once a week.",
      "Learners it is open for no longer get the old English «You haven't practiced in a few days» notification.",
      "Admin > Notifications counts each kind: sent, tapped, and learners who studied that day.",
      "Closed by default, so only admins get it until it is opened to others on the Permissions page.",
    ],
  },
  wordTapMeaning: {
    id: "wordTapMeaning",
    audience: "learner",
    title: "Stories: tap a word for its meaning",
    description:
      "On the typing screen of Stories, tapping any word of the sentence says it and opens a small bubble above it with that word's meaning in this sentence, a speaker button and the save star (when word cards are open). The words look as usual: no line marks them as tappable. The bubble closes with the next letter typed, a tap elsewhere, or the next sentence; the keyboard keeps its focus. Approved mock-up: reports/word-meaning-and-resume-audio-mockup-2026-12-13.html.",
    notes: [
      "The meaning is the sentence's own word-by-word translation (the same one shown above the sentence for the word being typed); a word without one only says the word, as before.",
      "On a phone the bubble is one line (meaning, speaker, star) so it covers less of the line above.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  listenFromHere: {
    id: "listenFromHere",
    audience: "learner",
    title: "Lessons: the sentence is heard again from where you stopped",
    description:
      "On the typing screen of Normal lessons and Stories: when the learner stops typing for two seconds in the middle of a sentence and nothing is playing, the sentence's own audio plays again from the word they are on (not from the start), with a small «يُعاد من …» tag; at most 3 times a sentence. A new button «من موضعي» (Ctrl+Space) does the same at any time; the replay button and Shift still play the whole sentence. The automatic replay can be turned off in the lesson's settings. Approved mock-up: reports/word-meaning-and-resume-audio-mockup-2026-12-13.html.",
    notes: [
      "The start of the word comes from the sentence's word timings when it has them (sentence_word_timings, read only when needed); otherwise it is estimated from the word's place in the sentence.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordStops: {
    id: "wordStops",
    audience: "learner",
    title: "Phone: grammar stops on the words map, one level at a time",
    description:
      "On the phone's words map, after every two parts of a topic, a short optional stop teaches one rule of the rule course with the words just learned: the rule's idea, two example sentences and three quick questions, all with sound. It can be skipped and taken later; once done it counts in «قواعدي» like the rule of the day. The level boxes at the top show one level at a time (the learner's own level first) instead of all three in one scroll. Approved mock-up: reports/grammar-stops-mockup-2026-12-13.html.",
    notes: [
      "Needs “phoneTwoMaps” (it is that map) and “dailyRule” (a finished stop is recorded in the rule course).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  lightUi: {
    id: "lightUi",
    audience: "learner",
    title: "Light theme: the dark-only screens follow it",
    description:
      "In the light theme, the screens that stayed dark (the phone Video library, the side menu, the Profile, Settings, Preferences and Notifications pages, the streak and language sheets, the laptop profile menu) turn light, and the Profile, Saved and flame buttons, the Home tabs and the day's series box take soft light colours in the competitor's style. The on/off switches of Preferences and Notifications take a calmer look (a slim track and a raised white knob) in both themes.",
    notes: [
      "The dark theme is unchanged: every colour falls back to its dark value when the permission is closed or the theme is dark.",
      "No read or request is added: one <style> of light colours is rendered for whoever the permission is open to.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  translationDock: {
    id: "translationDock",
    audience: "learner",
    title: "Passages and Series: the translation under the text and a listen button at the bottom",
    description:
      "With the translation on, the Arabic no longer sits in a column beside the text (laptop) or as a whole paragraph after it (phone): the part is split into short chunks (a narration paragraph or one character's lines), each with its Arabic right under it behind a thin line in the speaker's colour, and the chunk being read is lit while the others fade a little. A graphite listen button (a blue play / pause disc and a sound wave that moves while the voice speaks) stays at the bottom middle of the screen, translation on or off, and the big «Listen» button beside the part title is gone. The page follows the voice: a sentence reaching the button is brought to about a third of the way down. When «Check yourself» comes on screen the floating button steps aside and a small round listen button beside «Check yourself» takes over. Approved mock-ups: reports/passage-inline-translation-wave-2026-12-14.html, reports/passage-wave-colour-and-end-2026-12-14.html.",
    notes: [
      "Phones and laptops; the text is one centred column on both. The Shift replay hint stays on laptops and tablets.",
      "No read or request is added: the episode's own words are marked in the text from the word list already loaded with it.",
      "The listen button shows only where the part has audio, and steps aside for a question, the exam, the finish and listen-only.",
    ],
  },
  streakFlame: {
    id: "streakFlame",
    audience: "learner",
    title: "Streak flame: climb the stairs to light the day",
    description:
      "The first lesson, story or passage part a learner finishes each day opens a full screen with a seven-step staircase (the last seven days, today on top: done days lit, missed days dashed, freeze days ice blue). The learner drags a spark up the steps — each lit step plays a rising note and a tiny vibration — and the top step lights the flame in the sunset colours (violet, pink, coral), the streak number rolls on, and a light double vibration lands once the flame is full. «Continue» returns to the finish page. Approved mock-up: reports/streak-flame-stairs-2026-12-14.html.",
    notes: [
      "Once a day per browser; later lessons the same day show nothing new.",
      "No read or request is added: the streak comes back with the save the finish page already makes.",
      "Reduced motion lights the flame by itself without the drag.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  guestSeriesHome: {
    id: "guestSeriesHome",
    audience: "learner",
    title: "Phone: visitors without an account get the series Home, and sign up on their first tap",
    description:
      "A visitor without an account on a phone sees the same Home as a signed-in learner (the two maps: today's scene in its Today box, the series path, the Words tab) instead of the old guest page with the book shelf and the story card. Nothing on it opens without an account: the first tap on a task, an episode, a stop or the Words tab opens a sheet from the bottom with the episode's drawing, a headline about what was tapped, Google and email sign-up, and «مجاني · بدون بطاقة». After signing up the learner lands on what they tapped. ✕ closes the sheet; the next tap opens it again. Approved mock-up: reports/guest-series-home-mockup-v2-2026-12-14.html.",
    notes: [
      "Phones only (below 768px); tablets and laptops keep the guest page they have now.",
      "Needs “homeCards”, “homeWordsFirst” and “phoneTwoMaps” (it is that Home), and “todaySession” for the day's tasks.",
      "Writes nothing for a visitor: today's tasks are built in memory, none of them done.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page (an admin is signed in, so to see it yourself use a private window once it is open).",
    ],
  },
  streakCard: {
    id: "streakCard",
    audience: "learner",
    title: "Streak flame as a card: a pink flame that keeps burning, the count, a bar and the week",
    description:
      "Where the streak flame (permission streakFlame) opens after the day's first finish, this shows a dark card instead of the staircase: on the left a tile with a pink flame and the streak under it («4 days · Learning streak»), on the right the streak against the next goal («4 / 7 days») with a glowing white bar, and the calendar week (Saturday first in Arabic) as round days, ticked in pink, ice blue for freeze days. On open the week's days tick in one by one with a rising note and a tiny vibration, today's circle pops last, the flame catches fire from the bottom up with sparks, the count rolls on and the bar grows; from then on the flame keeps burning (flicker, swaying white core, breathing glow, rising embers). A tap on the flame makes it flare. «Continue» returns to the finish page. Reference: the widget screenshot he sent on 2026-12-15.",
    notes: [
      "Needs “streakFlame” open to show at all (it replaces only that screen's look).",
      "No read or request is added: it uses the same streak the staircase uses.",
      "Reduced motion shows the lit card at once, without the burning animation.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  seriesWaitFit: {
    id: "seriesWaitFit",
    audience: "learner",
    title: "Series wait: the whole screen fits a phone, no scrolling",
    description:
      "The wait after a series episode (the closed red book, the countdown to midnight, the hidden line of the next episode, the bell's cord and the buttons) fits one phone screen before and after the cord is pulled: the book is small and sits beside the countdown on one line, and the gaps between the parts are tighter. The bell and its cord keep their size. Approved mock-up: option B of 2026-12-15.",
    notes: [
      "Only the wait's layout changes; the guess, the envelope and the locked-episode page are unchanged.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  installApp: {
    id: "installApp",
    audience: "learner",
    title:
      "Phone and laptop: «Your spot on the screen», an invite to install the app when the site is opened",
    description:
      "As soon as a signed-in learner opens the site (Home or one of its tabs, once per visit), a pop-up opens before the subscription pop-ups (they wait until it is closed): a card with a small home screen and an empty spot glowing in the sunset colours. The learner drags our icon into it (or taps it and it flies there): it snaps in with a small wave, sparks and a 12 ms vibration, a sample reminder slides down («Tomorrow's lesson is ready. Just 5 minutes»), then an «Install the app» button and «Not now». On Android Chrome the button opens Chrome's own install window; on other Android browsers it shows the ⋮ menu steps; on iPhone the page dims, a dashed line runs to Safari's Share button and a finger goes over the three steps (Share, Add to Home Screen, Add). Settings has a button for admins to try it. With the permission, the site's service worker is registered so a page that cannot load offline shows a small «You're offline» page. Approved mock-up: reports/pwa-install-home-slot-2026-12-15.html.",
    notes: [
      "Phones (below 768px) and laptops, signed-in learners; never over a lesson or a reader, only on Home and its tabs.",
      "Laptops: Chrome and Edge show it only while they offer their own install window (they stop once the app is installed) and the button opens it; Safari 17+ on a Mac gets the steps File → Add to Dock. Firefox on a laptop cannot install a site, so it shows nothing there. The card keeps its phone width (360px) and the sample reminder comes in at the top right.",
      "Never shown when the site is already open as the installed app, nor inside the Instagram or Facebook browser.",
      "It keeps coming back until the app is installed: «Not now» hides it for the rest of that day, and the next visit on another day opens it again, with no limit.",
      "Events (INSTALL_PROMPT in analytics_events): shown, dragged, clicked, dismissed, installed, with the platform.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  passagesTextsFirst: {
    id: "passagesTextsFirst",
    audience: "learner",
    title: "Passages opens on the Listening texts",
    description:
      "The «Passages» button (the phone's bottom bar and the side menu) opens the Listening texts instead of the Series. The Series are one tap (or swipe) away in the tabs at the top, as before.",
    notes: [
      "Only where Passages is split into Series and Listening texts; the order of the two tabs is unchanged.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsFinishFan: {
    id: "wordsFinishFan",
    audience: "learner",
    title: "Words: the round's finish page as a stack of cards",
    description:
      "The page after a word round: a big «+3» and «كلمات صارت عندك» with «اجتزت جولة Food بنجاح» under it, then the round's words as a stack of coloured cards (number, meaning, word). The front card says its word when tapped; swiping down brings the next card forward and up the one before, with dots under the stack. A line with a tick tells how many of the topic's words are saved, and the buttons are «ابدأ جولة جديدة», «اختبر» and «انتهيت».",
    notes: [
      "Phones, tablets and laptops (on a laptop the page is a centred column the width of a phone); the arrow keys move through the cards there too.",
      "The exam and its result page are unchanged.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  mapStops: {
    id: "mapStops",
    audience: "learner",
    title: "Phone: the stops between a series' episodes",
    description:
      "On the phone's series path a short story, a video or a text stands as a stop between each two episodes: the ones an Admin chose with the button above the path, and automatic ones (the learner's level, in the order of each section) where nothing was chosen.",
    notes: [
      "Needs “phoneTwoMaps” (it is that path). While this is closed a learner sees the episodes alone, one under the other.",
      "Closed by default, so only admins see the stops until they are chosen and opened on the Permissions page.",
    ],
  },
  profileLaptop: {
    id: "profileLaptop",
    audience: "learner",
    title: "Laptop: the new Profile page with a side menu",
    description:
      "On a laptop, Settings opens the new Profile page (the one phones get from the side menu) with a fixed menu column on the left: Profile, Security, Rating, Add a feature, Settings, Sign out. Profile shows the picture, name, Edit, @handle, language, level and bio, with the Premium card beside them; the other rows open their page next to the menu.",
    notes: [
      "Laptops only (768px and wider); phones keep their side menu.",
      "Needs “profileV2” open for the same people.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  profileV2: {
    id: "profileV2",
    audience: "learner",
    title: "Phone: the new Profile page, Settings, Rating and Add a feature",
    description:
      "In the phone side menu: «Profile» opens a page laid out like the owner's reference (big picture, name, an Edit button, @handle with a copy button, the language they speak, their level as dots, a short bio) with the learner's numbers, plan and level under it; Edit changes the name, the bio, the starting level and the daily goal. «Danger zone» leaves the menu; «Preferences» becomes «Rating» (the faces card opens right there); a new «Settings» row holds Preferences (email only), Notifications and Report a problem, each on its own; a new «Add a feature» row opens a form where a learner describes a feature and adds up to 3 pictures (read in Admin > Suggestions). The Security page gets a calmer look with full-width buttons. A subscriber who presses Premium no longer sees the upgrade pop-up flash for a moment.",
    notes: [
      "Phones only (the side menu exists below 768px); the laptop settings tabs are unchanged.",
      "Needs “phoneProfileBar” open for the same people (it is the side menu).",
      "The bio is kept on the account itself (no new column); suggestions go to their own table and a private picture bucket (migration 20250366000000_feature_suggestions.sql).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneProfileBar: {
    id: "phoneProfileBar",
    audience: "learner",
    title: "Phone: Profile button, streak flame and the side menu",
    description:
      "On a phone (below 768px) the top bar becomes: a «Profile» button (picture and the word) on the left, and on the right a «Saved» button and the streak flame with the days in a row (lit once a lesson is done today, grey until then; a tap shows the last seven days, the days a freeze covered, and the freezes left this month). The person icon and the ☰ menu leave the bar. «Profile» opens a side menu (avatar, name, email) with the account rows as coloured tiles: Profile, Premium, the interface language and the dark mode right there, Security, Preferences, Danger zone and Sign out; each settings row opens that one section alone on its own page with a back arrow. The achievements box («تقدّمك») leaves the phone Home, and the page background on a phone becomes the softer dark grey #151515.",
    notes: [
      "Laptops and tablets (768px and up) are unchanged. The levels, the Home cards and the bottom tab bar are unchanged.",
      "One extra small read per page view for whoever the permission is open to: the learner's streak row (one row). The week and the freezes are read only when the flame is tapped.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  cefrLevels: {
    id: "cefrLevels",
    audience: "learner",
    title: "Levels: honest CEFR codes (A1–A2 / B1 / B2)",
    description:
      "The three levels are shown as what the lessons really are: Beginner A1–A2, Intermediate B1, Advanced B2, and the Stories' top level, Expert, C1. The level chooser shows the code beside each level. The series and the day's passages follow the same map: Intermediate starts on the B1 passages and series, Advanced on the B2 ones, Beginner on A1 and then A2.",
    notes: [
      "Only the labels and where the passages start change: no lesson moves, and the level each learner chose (1, 2 or 3) stays as it is.",
      "The rule course keeps its own A1 / A2–B1 / B2 labels (they name its grammar, which is unchanged).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoLaptopFit: {
    id: "videoLaptopFit",
    audience: "learner",
    title: "Video on a laptop: the sentence box no wider than the video",
    description:
      "In a video lesson on a laptop, Listen and Read aloud get a larger video (about 12% bigger, close to Type's) and every sentence box under it is no wider than the video, with a slightly smaller sentence. Read aloud's result fits under the video without its words shrinking: the score banner is one line, the buttons a little lower, and Native and Me keep their names whole. Type and the phone are unchanged.",
    notes: [
      "The larger video needs the “videoLaptopLook” permission (the laptop's bar) for the same people.",
      "With the laptop's bar: Listen's sentence keeps one size playing and paused; Read it has no row of buttons (the bar's Play goes on, a speaker button in the bar hears it again, the orb under the result reads again); the bar itself is quiet grey, no blue.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoWriteSlide: {
    id: "videoWriteSlide",
    audience: "learner",
    title: "Video on a laptop: Type with a bigger video and the bar hidden",
    description:
      "In a video lesson on a laptop, in Type, the video is about 15% bigger and the bar at the foot (the ways, play, Slow, Subtitles) hides behind a thin line: the mouse near the line slides the bar up, and it slides away again a moment after the mouse leaves. Tabbing into it with the keyboard shows it too. Listen, Read aloud and the phone are unchanged.",
    notes: [
      "Needs the “videoLaptopLook” permission (the laptop's bar) for the same people.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoPcWordTimes: {
    id: "videoPcWordTimes",
    audience: "learner",
    title: "Video: every word lit from the PC aligner's times",
    description:
      "In Listen, Read aloud and Shadow, the word being said lights from times the owner's PC measured on the voice itself (the video factory's aligner, run over every lesson with its sentences unchanged) instead of YouTube's automatic captions: 549 sentences light instead of 232, and the light sits closer to the voice. A sentence that cannot be measured lights nothing.",
    notes: [
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoModeFinish: {
    id: "videoModeFinish",
    audience: "learner",
    title: "Video: Read aloud and Listen end on the typing finish page",
    description:
      "When a part, the hard sentences or the whole video is finished in Read aloud or Listen, the learner gets the same finish page as after typing (large numbers, the red bar, word cards, Train on the video's words, the next video) instead of the small page with the minutes spoken. Read aloud shows the pronunciation's accuracy (the mean of the best reading of each sentence) and the words said wrong; Listen shows no accuracy, only the sentences and words heard and how much of the video is done.",
    notes: [
      "Nothing new is stored: the numbers come from the readings already checked on this visit.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  episodeLockSale: {
    id: "episodeLockSale",
    audience: "learner",
    title: "Series: the next episode's first page after a free one",
    description:
      "At the end of a series episode, once the guess is sealed, a learner without a subscription whose next episode is Premium no longer gets the countdown and the bell. The next episode's first page opens instead: its number and title, its first two lines with their translation, a third line fading and the rest blurred under a red seal, then the series' question, the guess they picked («the answer is in this episode») and one white button «Open episode 2». The button opens the upgrade pop-up straight at its plans, headed «Open episode 2: <title>», and paying leads back to that episode; «Later» goes to the finish page. Admin > Episode lock counts who saw the page, who pressed and who paid.",
    notes: [
      "Needs “seriesGuess” open for the same people. Subscribers keep the countdown and the bell.",
      "An admin counts as a learner without a subscription here, so admins see it at the end of a free episode, and from the quick try on the Series page.",
      "Where the upgrade pop-up is closed (Egypt, or the “upgradeModal” permission closed), the button opens the plans page.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  videoFactory: {
    id: "videoFactory",
    audience: "learner",
    title: "Video: the lessons made by the video factory",
    description:
      "The Video library also lists the lessons made from a YouTube link in Admin > Video factory (the owner's PC writes the English and times every word) once an Admin publishes them for Admins. In Listen and Read aloud every word of these lessons lights up as it is said. A factory lesson published for everyone is listed for everyone whatever this permission says.",
    notes: [
      "A factory lesson has no Arabic until its batch is translated: the meanings are empty until then.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  appleFeel: {
    id: "appleFeel",
    audience: "learner",
    title: "Apple-style feel: calmer motion, one press, readable small text",
    description:
      "Seven changes from the Apple design and motion review (reports/apple-skills-proposal.html): the phone More sheet slides up out of the bottom bar with a grabber and closes by dragging it down or flicking it; the bouncy springs of the finish screens, the streak, quizzes and help settle without wobbling (a light bounce is kept only for the finish moments); every pressed button and card sinks by the same amount (0.97, cards 0.985); no text is drawn below 12 px; buttons and links never animate for longer than 300 ms; a phone set to Reduce transparency gets solid panels instead of blur, and one set to Increase contrast gets stronger borders and grey text; large English headings sit a little tighter.",
    notes: [
      "No read or request is added: one <style> and a few motion settings, for whoever the permission is open to.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  microMotion: {
    id: "microMotion",
    audience: "learner",
    title: "Small motions: sliding tabs, counting numbers, growing cards, undo",
    description:
      "The recommended motions of the 13-microinteraction review (reports/microinteractions-13-proposal-2026-12-15.html): the white highlight of the phone tab switches (Home, Stories, Passages, Library) slides to the new tab and leans with a sideways swipe; finish screens count their numbers up; a series episode tile grows in place to show its title, story and a Start button; the passage play / pause icon turns into the other; the phone reader shows the names of its icon switches on the first visits and when one is pressed; sentences slide in from the side they come from (back from the left); a removed word folds out of My words and comes back in place with Undo; a series episode ends with an optional «Put the events in order» card whose sentences are dragged into place; answer and letter buttons sink when pressed.",
    notes: [
      "No read or request is added: one <style>, a small script for the tabs, and motion settings. The events card is built from the episode already on the page.",
      "Everything stays still for a device set to Reduce motion.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  glowFinish: {
    id: "glowFinish",
    audience: "learner",
    title: "Finish pages: «لحظة التوهّج» in every section",
    description:
      "Every finish page (a lesson, a story, a words round and a whole topic, the first lesson, a passage, a series episode and the season's end, a video, a book chapter, a Today task and the end of the day, the rule of the day, the weekly test and the mistakes review) becomes one black screen with no top bar: the section's emblem appears grey and catches fire in the pink of the streak flame from the bottom up (sparks, three rising notes, a short buzz) and keeps breathing with embers (a tap makes it flare), the title, three tiles that pop in one by one with rising notes and count up (the best one gets a glowing ring), the target words that are heard on a tap, and one iris button that names the way on with a square button beside it. Phones and laptops. Approved mock-up: reports/achievement-pages-glow-mockup-2026-12-16.html.",
    notes: [
      "Only the look changes: every save, reward and the way on are the same as on each page's current finish screen, and nothing new is read or written.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  goldStars: {
    id: "goldStars",
    audience: "learner",
    title: "Stars: back to their gold",
    description:
      "Every star the iris colours (irisTheme) had turned coral goes back to the gold it had before: the stars of the help bar while typing (Stories, Lessons, Series), the stars at the end of a sentence, the rating stars, the reviews, a saved word's star, the stars of the upgrade pop-up and the admin's ratings pages. Nothing else changes colour: buttons, tags and pop-ups keep the iris identity.",
    notes: [
      "Only the colour of the stars changes.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  typingHelpV2: {
    id: "typingHelpV2",
    audience: "learner",
    title:
      "Phone typing: a tidy help bar, no report card in Stories, the keyboard back after the word question",
    description:
      "On a phone, the help bar that appears when the learner is stuck on a letter (Stories, Lessons and the Series typing) loses the «هل تعثرت عند هذا الحرف؟» line and becomes one tidy row: the stars, then «أظهر الكلمة» as a clear filled button with its small −★ price inside it, then «استسلم» as a clear outlined button, side by side with nothing overlapping or spilling out. The «الإبلاغ عن مشكلة» card at the foot of the phone Stories and Lessons pages is removed (reporting stays in Settings). In a Story, after the «pick the meaning» word question (right or wrong), the phone keyboard opens again by itself on the next sentence (Android needed a fresh focus).",
    notes: [
      "Laptops keep the current help bar.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  storyWordsTest: {
    id: "storyWordsTest",
    audience: "learner",
    title: "Story words test: the flame waits, big typed letters, a calm start button",
    description:
      "At the end of a story, the streak flame (the first finish of the day) no longer covers the target words: it waits until the words test is done and shows over the finish page. In the test, the letters the learner types appear large above the sentence (as Word Lists used to), with their line kept from the start so nothing jumps, and the screen shares its height around it. The «ابدأ الاختبار» button loses its glowing halo and gets the look of the finish page's «القصة التالية» button (iris, a darker edge underneath, pressed in on tap).",
    notes: [
      "Only when and how things show changes: the story is still saved at its last sentence, the streak still lights then, and the words test grades as before.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  keyboardTapFix: {
    id: "keyboardTapFix",
    audience: "learner",
    title: "Phone typing: a button tapped while the keyboard is open works on the first tap",
    description:
      "In Stories, Lessons and the other typing screens on a phone, tapping «متابعة», «أظهر الكلمة», «استسلم» or any button above the open keyboard used to only close the keyboard: the screen moved down under the finger at the press, so the tap was lost and had to be repeated. Now the screen waits until the keyboard has really gone before it moves, so the first tap presses the button.",
    notes: [
      "Laptops are untouched (they have no on-screen keyboard).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsMatch: {
    id: "wordsMatch",
    audience: "learner",
    title: "Words rounds: a matching screen, and a flame for right answers in a row",
    description:
      "Word Lists rounds (and the Map's session round) get a matching screen after the learning part, before the hearing test: the round's words in one column, their meanings shuffled in the other (3 or 4 pairs). Tap a word (it is spoken) and its meaning, in either order: a right pair turns green and plays a soft bell that climbs a little with each pair (the last pair adds one note, so it sounds complete); a wrong pair shakes red with a soft low note. Every answer of the round (meaning, letters, listening, typing, each matched pair) also feeds a small pink flame beside the «1 / 20» counter: after the first right answer a spark flies from the answer to the counter and the flame appears with a small number, it grows at 2 and 3, burns fully from 4 on with the number still counting, and goes out (back to 0) at the first wrong answer. It carries on from one round to the next. Approved mock-up: option C, the flame flies from the answer (2026-12-17).",
    notes: [
      "The usual right and wrong sounds of the other steps do not change; the flame makes no sound. A wrong pair counts as a miss for that word, like a wrong choice. No read or request is added.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  noKeyStrip: {
    id: "noKeyStrip",
    audience: "learner",
    title: "Phone typing: no password / card / address strip above the keyboard",
    description:
      "On Android, Chrome puts a strip with a key, a card and a location pin above the keyboard on every typing box a page opens, whatever the page asks, and covers part of the screen with it. Every answer box (Lessons, Dictation, Word Lists, Stories, Fix your mistakes, From memory, the rule of the day, the German letters and Word Drop) becomes a one-line text box of the kind Chrome never puts that strip on. It looks, types and answers to Enter exactly as before.",
    notes: [
      "Sign-in, payment, phone-number and search boxes are untouched, so the browser can still fill passwords and cards where that helps.",
      "Laptops and iPhones see no difference.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  examInBox: {
    id: "examInBox",
    audience: "learner",
    title: "Words round finish: «اختبر» inside the target words box",
    description:
      "On the finish page of a Word Lists round («لحظة التوهّج»), «اختبر» moves from the underlined line under the buttons into the top of the target words box, in the same place and look as «تدرّب» on the Lessons, Stories and Passages finish pages (label beside the pink round button). It opens the same test as before.",
    notes: [
      "Only the words round finish had its test as a line outside the box; the other finish pages already keep their link in the box.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sceneWordsCalm: {
    id: "sceneWordsCalm",
    audience: "learner",
    title: "Daily scene: a calm words step, all taps and no typing",
    description:
      "The third step of the day's scene (its words) has no typing any more. First each word is heard: it is said and shown, and its meaning is chosen from four of the scene's meanings; the answer turns green and the word's line from the episode appears (a first meeting, not a test: a wrong meaning is not counted, the word comes back once at the end of this part). Then each word is picked into its line from four of the scene's words, and the narrator's own clip of that line plays. Then the words are matched with their meanings on the matching screen, and Today's usual finish page opens.",
    notes: [
      "Needs the daily scene. The usual words step (meaning, letters, typed from memory) stays for everyone it is closed to.",
      "A word counts as right the first time unless it was picked wrong in the second part or paired wrong first.",
    ],
  },
  wordActs: {
    id: "wordActs",
    audience: "learner",
    title: "Words rounds: a quiet stage where the word and its picture come together",
    description:
      "A round of words gets one look, on the phone and on the laptop: a quiet stage, almost black in dark mode and cream in light mode. The word rises once from a thin line and then stands still, while a drawn picture of its meaning builds itself beside it. A misspelled word stays on screen: the wrong letters are marked, then corrected in place, with a line that says what was wrong. The question and its answers are one row under the line, without boxes. The steps, the recordings, what counts as learned and the order of a round are the same as before; every second word is asked with four pictures instead of four meanings.",
    notes: [
      "The matching: every word stands on a line that is cut in its middle, the mixed meanings on the other halves. The right meaning crosses over to its word, the line closes green and the word's picture builds itself between them; a wrong pair turns red. The finished board stays until «Next».",
      "After a round there is one page: its words stand on the staircase with their pictures, the days in a row are a small staircase in the corner (no separate flame page), and «Continue» is always there, also after an old lesson.",
      "The subscribe offer never opens by itself on that page. After «Continue» it comes as a page of its own, on the day's first words round and when a topic was just finished (three a day at most, never to subscribers); «Later» goes straight on to the next lesson. It needs subscribePopupV2.",
      "The pictures are drawn in code (src/data/word-acts), one for each meaning the words road teaches, and only the part being played is loaded. A word that has no picture yet shows its letters alone.",
      "It needs wordLadder. The last step of a series scene has the same look with a permission of its own (sceneActs).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsFinal: {
    id: "wordsFinal",
    audience: "learner",
    title: "Words: the final lesson, with the review inside it, a review stop and a stage exam",
    description:
      "The first lesson of «الأساس» on a day starts with a warm-up: three older words of the last two stages, typed from their sound and meaning. Every lesson then teaches its five new words and ends with a writing exam. After every part from the second on, a review stop on the road asks twelve older words, each in the way that suits it: at least half are typed whole from their sound, others have only their hard letters missing, and the hardest are chosen among four words first and completed later in the same stop; at the end of a stage, a stage exam asks twenty of its words and shows all hundred, each word a square. One number grows and never goes down: the words that stayed, typed alone three days or more after they were learned.",
    notes: [
      "It takes the place of the day's review on the words road (wordsReview) for the people it is open to; everyone else keeps the lesson they have.",
      "A letter can be asked for twice, then the word itself. One wrong letter (two in a long word) is not a forgotten word, nor is another word of the same sense, and a mistake is always shown letter by letter. A forgotten word comes back before the end, in a stop as an easier question, and again in the next day's warm-up.",
      "A stop's result counts every word the learner wrote there: whole, completed, with help or on its second go. Only a word typed whole and alone counts as one that stayed.",
      "The stop and the exam both have «Later» and never close the road. «Review 10 words» on the map is a learner's own choice, never the big button.",
      "Needs phoneVisual, wordsDesk, wordActs and the Words bank (“wordBank”) open to the same people. The answers are kept in learner_words and word_attempts, as today: nothing new in the database.",
      "Approved mock-ups: reports/words-final-v5-2026-12-28/index.html, and for the stop reports/words-review-v6-2026-12-30/index.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordSentences: {
    id: "wordSentences",
    audience: "learner",
    title: "Words: the example sentence is spoken and translated",
    description:
      "When a word is met in a round, its sentence is read aloud after it, in a recorded voice, and its meaning stands under it in the learner's language (Arabic, Spanish or Turkish). Wherever the sentence is shown, a tap says it again. It is never heard before an answer: not in a sentence with a missing word, nor in the writing exam.",
    notes: [
      "3,942 sentences, each recorded once (ElevenLabs, the two voices of «الأساس»): the thirty stages and the English topics. The German topics and the words of passages have none.",
      "The meanings are in src/data/word-sentences, the recordings in the voice-audio bucket under word-sentences. A sentence reworded in the admin panel is shown without them.",
      "Nine sentences whose English was wrong or hard to read are shown corrected, as they are recorded.",
      "It needs wordActs and wordLadder.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsTypedFirst: {
    id: "wordsTypedFirst",
    audience: "learner",
    title: "Words: every word is written once while it is shown, before the writing exam",
    description:
      "After the matching, the lesson's five new words come one after the other, faint on the line with their sound and meaning, and the learner types over each of them as in a story. Then all five disappear, and the writing exam asks for them from memory.",
    notes: [
      "A wrong letter is not taken: the right one turns red in its place. After the last letter the word turns green and the next one comes by itself, without a button.",
      "Nothing of it is counted or recorded: the result and the Words bank hear only the exam. «Repeat the exam» repeats the exam alone.",
      "The exam keeps its own order, so in a lesson of five words at least two others are written between a word and its exam.",
      "It needs wordsFinal and everything wordsFinal needs; the German road and everyone else keep the lesson they have.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  lessonMarks: {
    id: "lessonMarks",
    audience: "learner",
    title: "Daily lessons: the sentences are shown with their punctuation",
    description:
      "The English daily lessons and First Steps were written without full stops, commas and quotation marks. With this they are shown with them, on the writing screen, in Dictation's result and in the finished sentences. Nobody types a mark: it appears by itself when the word before it is written.",
    notes: [
      "The stored sentences and their recordings do not change: the marks are in src/data/lessons/marks.ts and only shown. Closing this brings today's text back at once.",
      "A sentence reworded in the admin panel is shown as it is written there.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  levelNames: {
    id: "levelNames",
    audience: "learner",
    title: "One name for each level in every section",
    description:
      "The grammar rules name their levels as every other section does: A1–A2, B1 and B2 (they said A1, A2–B1 and B2). The first level of the English daily lessons also says who it is for: those who know the simple past.",
    notes: [
      "Names only: no lesson, rule or learner moves to another level, and nothing done is lost.",
      "Needs cefrLevels open to the same people. The public grammar pages keep their names, which search engines know.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sceneActs: {
    id: "sceneActs",
    audience: "learner",
    title: "Series scene: its last step on the quiet stage of the words rounds",
    description:
      "The last step of a series scene («Closing the scene») gets the look of the words rounds: a quiet stage, almost black in dark mode and cream in light mode, with the scene's own line over its word, then the same matching. The words stand in the reading font, without pictures. What is asked and what counts as learned is the same as before.",
    notes: [
      "It needs sceneWordsCalm. The words rounds have the same look with a permission of their own (wordActs).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  payPagesV2: {
    id: "payPagesV2",
    audience: "learner",
    title: "Binance Pay and Vodafone Cash: clearer, calmer order pages",
    description:
      "The two pages a learner lands on after choosing Binance Pay or Vodafone Cash. On a laptop: an order summary like a receipt on the left (paying SentenceStep, Premium for N days, the end date, the account it opens on, the order number, the total, “one payment, no automatic renewal”, four short lines on what happens and the real rating) and the steps on the right. Binance: the three fields of Binance's own Send screen in the same order (Binance ID, Amount, Note), each with its value, the note marked “don't forget it”; a copied value turns its step number into a tick. Vodafone Cash: step two stays visible (the amount) until the learner's number is saved; on an Android phone one button opens the dialler with the Vodafone Cash transfer code already filled in (*9*7*wallet*amount#), on other screens the code is shown to copy, and the 1 EGP Vodafone fee is named. The violet price panel, the ticking countdown and the technical lines are gone: the order shows the time it stays open, and says a late transfer still counts. On a laptop a QR code opens the same page on the phone.",
    notes: [
      "Only the look and the words change: the amounts, the matching of transfers, the activation, the “I sent the money” alert and the problem reports are the same as before.",
      "The dial button appears on Android phones only (an iPhone does not dial links with * or #).",
      "The QR code carries the order page's own address; a learner not signed in on the phone comes back to the order after signing in.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  payPagesSimple: {
    id: "payPagesSimple",
    audience: "learner",
    title: "Binance Pay and Vodafone Cash: the steps only",
    description:
      "A simpler look for the same two order pages while they wait for the transfer: one card in the middle instead of two columns. The title says what to pay (“Pay 379 EGP”, “Pay 7 USDT”) with the Premium days under it, then the steps alone. Vodafone Cash: ✓ the number the learner sends from, then on a laptop the wallet to copy with the dial code as a small line and the QR code to open the page on the phone, on an Android phone the one dial button with the wallet as a small line. Binance: Binance ID to copy, the amount, the note to copy (marked required), with Pay → Send → Send to Binance User under the title. One waiting line closes the card. The receipt column, the four trust lines and the rating, the fee line, the open-until line and the large “I sent the money” button are gone; one line stays under the card (“We never ask for your PIN”) beside “Sent it and nothing changed?”, which opens “I sent the money”, the operation number and the problem report.",
    notes: [
      "Works on top of “clearer, calmer order pages” (payPagesV2): only the waiting state changes; the paid page, the review and closed states, the amounts, the matching and the activation are the same.",
      "The receipt details (end date, account, order number) stay on the paid page and in the receipt email.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  walletGift: {
    id: "walletGift",
    audience: "learner",
    title: "Vodafone Cash and Binance Pay: free days as a gift",
    description:
      "Paying with Vodafone Cash or Binance Pay adds free days to the plan: 7 on the one-month plan, 15 on the three- and six-month plans. The days are decided on the server when the order is created and stored in the order (like the launch offer), so activation gives exactly what the page showed. A green “+15 days gift” chip sits on the two ways to pay in the checkout and beside the days on the order page.",
    notes: [
      "Card payments get no gift days.",
      "An order opened before the permission reached the learner keeps its own days.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  binanceClarity: {
    id: "binanceClarity",
    audience: "learner",
    title: "Binance Pay: what it takes, a way out by card, and “what stopped you?”",
    description:
      "Four small additions around Binance Pay. Before the press, while Binance Pay is chosen: one line saying it needs a Binance account with the amount in USDT in it, and that the learner sends it themselves. On the order page, under the title: “No USDT? By card: $7 for 195 days” with a button that opens the card payment of the same plan straight away (the card's own price and days, without the wallet gift), and on a laptop a QR code that opens the same order on the phone. When the learner presses Back without paying: “What stopped you?” with five answers and Skip, once per order; one tap saves the answer and goes back. The reminder email asks the same five answers as links instead of asking for a reply. The answer shows on Admin > Binance Pay beside what the learner did.",
    notes: [
      "The order page's parts need payPagesV2 and payPagesSimple open to the same people.",
      "The card is not offered to someone who opened a card payment in the last 24 hours, and the question is not asked of someone who copied both the Binance ID and the note.",
      "The email follows this permission per learner. While it is open to a list of emails only, the email keeps its old line.",
      "Nothing changes in the amounts, the matching of transfers or the activation.",
      "Approved mock-up: reports/binance-page-four-changes-2026-12-30.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  passageWrongFeedback: {
    id: "passageWrongFeedback",
    audience: "learner",
    title: "Passages and Series: a sound and a buzz for a wrong answer",
    description:
      "When a learner picks a wrong choice in a passage or a series episode (the question after each part, and the full exam), they hear the same error sound every other quiz of the site plays for a mistake (the error take of their typing sound pack, at Admin -> Typing sound's volume, silent when that is switched off or the learner muted the typing sound), and a phone that can vibrate gives a short double buzz. A right answer keeps its chime.",
    notes: [
      "No read or request is added: the sound pack the rest of the site already uses is loaded only for whoever the permission is open to. iPhones cannot vibrate from a web page, so they get the sound only.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sceneContext: {
    id: "sceneContext",
    audience: "learner",
    title: "Series typing: no box, and the words before the typed part stay visible",
    description:
      "On the typing step of a series episode (the screenplay look) the line no longer sits in a bordered box, and when only the end of a sentence is to be typed, its start stays shown above it in small grey type even while the phone keyboard is open (two lines at most), so the learner knows where the typing begins. The Arabic meaning under the line is shown on up to two lines with the keyboard open instead of one. Approved mock-up: option A (2026-12-15).",
    notes: [
      "Needs “sceneScript”. No read or request is added.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  sparkIdentity: {
    id: "sparkIdentity",
    audience: "learner",
    title: "Identity: «شرارة», the pink spark character",
    description:
      "The site takes the identity of «شرارة» from the approved proposal (reports/spark-identity-2026-12-18.html), a pink flame-drop with eyes in the colour of the streak flame (#FF3D6E). The logo keeps its navy tile and three steps, with the spark standing on the top step (her eyes blink every few seconds) and a pink full stop after «SentenceStep.». The accent colour (the coral) and every orange, amber and yellow become the spark's pink; in a lesson the moving bar under the letter being typed and the lesson's progress bar are pink, and the bar blinks with the spark's rhythm. The phone bar's streak flame becomes the spark (awake once today's lesson is done, sleepy and faded until then), the spark climbs the streak stairs with her eyes on, the big flame there is the spark herself, and on the finish pages the main button is pink and the spark hops onto the emblem and cheers once it lights. Pages that are loading show the spark hopping, and a missing page or an error shows her «أوبس».",
    notes: [
      "Only the look changes: every page, button, save and way on stays the same.",
      "Lesson text, stories, questions and the right/wrong colours (green and red) keep their look: the character never appears while the learner reads or types, only the bar under the letter turns pink.",
      "Home's big boxes keep their own colours (the owner's rule of 2026-12-16). The app icons, the tab icon and the emails cannot be limited to admins: they change for everyone together, later, on the owner's word.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordPictures: {
    id: "wordPictures",
    audience: "learner",
    title: "Words: a small drawing for each word",
    description:
      "On the screen where a Word Lists word is met (the word, its sound, its meaning and its sentence), a small flat drawing shows the word above it: the person or thing the word names in deep blue, everything around it in pale grey, on a transparent background. Trial: the twelve Family words aunt, uncle, cousin, niece, nephew, grandmother, grandfather, parents, twin, husband, in-laws and relative; every other word shows the screen as before.",
    notes: [
      "The drawings were made free with FLUX.1 schnell (Apache 2.0) from our own descriptions, so no one else holds rights to them. They are files of the site (public/word-pictures), so no read or request to the database is added.",
      "The drawing shrinks on short screens so the page still fits without scrolling.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  seriesWaitTodayFirst: {
    id: "seriesWaitTodayFirst",
    audience: "learner",
    title:
      "Series wait: «Continue» today's lesson is the big button, the next episode the small link",
    description:
      "On the wait after a series episode, for a subscriber who may go on to the next episode at once: the two ways on swap places. The big round button is now «Continue» (the rest of today's lesson: the writing, then the words), and «Continue to episode N now» becomes the small underlined link under it. The line «Or wait for tomorrow · your guess opens at its start» is left out.",
    notes: [
      "Only the wait at the end of an episode changes; free learners, the closed episode's own page and the guess are unchanged.",
      "No read or request is added: both buttons go where they went before.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  seriesFreeGoOn: {
    id: "seriesFreeGoOn",
    audience: "learner",
    title:
      "Series wait: free learners also get «Continue to episode N now», which opens the upgrade pop-up",
    description:
      "On the wait after a series episode, a free learner whose next episode opens free tomorrow also sees the small link «Continue to episode N now» under the big «Continue» (as subscribers do). Pressing it opens the upgrade pop-up at once, headed «Episode N is for subscribers · open it now with Premium»; after paying, the plans lead back to that episode. Closing the pop-up leaves the wait as it was.",
    notes: [
      "Needs “seriesWaitTodayFirst” open too (the link sits in that layout). Subscribers and the closed episode's own page are unchanged.",
      "Presses are counted on UPGRADE_VIEWED with the source word episode_go_on. No read or request is added to the wait.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page. Admins are counted as subscribers here, so to see it yourself add a free test account under «Specific people».",
    ],
  },
  seriesAskAgain: {
    id: "seriesAskAgain",
    audience: "learner",
    title: "Series: “What happens next?” is asked every time an episode is finished",
    description:
      "The question at the end of a series episode opens each time the episode is finished, also when it is read again: a guess sealed before, or a next episode already started, no longer skips it. An admin gets it in the learner's view too. Before, any of these three led straight to the finish page.",
    notes: [
      "Needs “seriesGuess” open for the same people. The new guess replaces the one sealed before.",
      "The last episode of a season has no question: its finish page is the season's end.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  guessEnvelope: {
    id: "guessEnvelope",
    audience: "learner",
    title: "Series: the guess is sealed in a paper envelope",
    description:
      "The question at the end of a series episode, and the wait after it, in a new look: one ivory envelope stays on the screen from the question to the countdown. Tapping an answer writes it on the card, the card goes in, the flap with its red lining closes and real red wax seals it, the same in every series. The main button is the site's own cream; only the next episode's dot takes the series' colour. The page has the site's own black instead of the night-blue stage, the book and the hanging bell are gone, and the reminder is a small link under the button. In the next episode the same envelope comes back sealed: a tap breaks the wax, the sheet comes up, and the guess is underlined if it was right, or struck out with the right answer under it.",
    notes: [
      "Needs “seriesGuess” open for the same people. Approved mock-ups: reports/sealed-file-2026-12-25.html (look A, the steps), reports/envelope-open-2026-12-25.html, and reports/series-look-2026-12-26.html (envelope 1, the paper and the wax).",
      "Everything the old screen does is kept: the reminder, the next episode at once for subscribers, and the Premium page.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  core1000: {
    id: "core1000",
    audience: "learner",
    title: "Words: «الأساس: أهم 1000 كلمة», the core path before the topics",
    description:
      "The thousand most useful English words after the small grammar words, ranked by how often they come in our own lessons, passages and videos: 10 stages of 4 parts, each part 5 sets of 5 words, one set a round of the word ladder. A card at the top of the words page and of the phone's words map shows how much of our texts the learner understands (a ring, from 54.8% with the grammar words only to 88.3% after stage 10) and leads to the stage path: a winding road of 20 sets a stage, where a set already known from a topic turns green by itself and a set shows how many of its words the learner knows from topics. A tap opens a sheet with the set's words (each says itself), the known ones ticked, and «Start · N new words». Each word is heard in two clear teaching voices, a woman (Claire) on the steps that show the word and a man (Max) on the question steps, so every word is heard twice. At the end of a stage the share grows in front of the learner and a real line from one of our passages, every word of it now known, leads to that passage. A two-minute placement check (40 words) is offered once, so a learner who knows the early words starts further on.",
    notes: [
      "Stages 1 and 2 are free; 3 to 10 are Premium. The 40 parts are Word Lists topics with ids core-SS-P (scripts/insert-core-1000.ts), kept out of every topic list by that id; while they are Drafts only admins can open them at all.",
      "Nothing new is stored: sets and stages are worked out from the finished words, a word finished in a topic counts here, and the placement result stays in this browser.",
      "Approved plan and screens: reports/core-1000-2026-12-20/index.html (screens A to E).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  flameFirst: {
    id: "flameFirst",
    audience: "learner",
    title: "Streak flame first, then the finish page (word rounds, lessons, stories, passages)",
    description:
      "When a word round (a topic's round or a set of «الأساس»), a lesson, a story or a passage / series episode is the day's first finished learning, what comes after it (the finish page, a lesson's recall round, an episode's guess) waits until the save has answered and the streak flame has been closed with «Continue», so the page no longer shows for a moment before the flame covers it. A story's words test still comes before the flame, as it did. Later finishes of the day, a word round's exam and learners the flame is closed for see the finish page at once, as before.",
    notes: [
      "Only the order changes: the flame itself is permission streakFlame. If the save does not answer within 4 seconds the finish page opens anyway.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsOneRoad: {
    id: "wordsOneRoad",
    audience: "learner",
    title: "Words: «الأساس» and the topics as one road on the phone's words map",
    description:
      "The words tab of the phone's Home becomes one road: the 10 stages of «الأساس» (core1000) on one winding road in the look of the older words map, each stage four parts of five sets of 5 words, every part with its own drawing and colour. It always opens on the learner's own set. Stages the level check counted stay whole above it, in iris with two arrows; green ticks are only for sets really studied. Under a green box (level, words learned, next set) the level menu moves along the same road; while the learner looks around, the top becomes one line and a button returns to their place. Every topic is a small picture on the road, at the end of the part it shares the most words with (topics that share none come at the end of their level), and can be opened at any time. Its sheet shows which of its words are known from «الأساس», which come in a later stage and which are the topic's own, and «Start the station» teaches only the words not known yet. A word learned in one place is ticked in the other, both ways. Grammar stops after the second and the fourth set of a part, taken from the stage's stations. The level check (15 words, three of them made up, starting at stage 3 and moving up or down) is offered by itself on the first visit to the tab and can be skipped; its result is kept on the learner's account.",
    notes: [
      "Needs core1000 open to the same people (the road is its stages); with core1000 closed the map stays as it was. English only: in German the map is unchanged.",
      "Nothing new is stored on the server except the level check result, kept in the account's own data (user_metadata.core_level) beside the display name; a guest's stays in the browser.",
      "Approved mock-ups: reports/words-link-mockup-2026-12-20/index.html (the rules) and reports/words-map-mockup-2026-12-22/index.html (the look).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsFreeStart: {
    id: "wordsFreeStart",
    audience: "learner",
    title: "Words: the first station of the learner's own stage is free (5 words)",
    description:
      "The level check can place a learner who has not paid in stages 3 to 10, which are Premium, where every station was locked. With this open, the first station of that stage (5 words) is free: the level check's result says so and starts it, the road shows it open and the rest locked, and the page after it offers Premium. One station per account: the first stage it was given in stays, whatever a later check says. Someone who finishes stages 1 and 2 by studying gets the first station of stage 3.",
    notes: [
      "Needs wordsOneRoad, core1000 and wordLadder open to the same people. Paying learners see no change.",
      "The stage is kept on the account (app_metadata.core_free), which only the server writes; the server opens that one set and nothing else, whatever the address says.",
      "To try it, an admin presses «شاهد الطريق كشخص غير مشترك» under the words road: that view gives the account no station and follows the latest level check (words answered in it are saved as usual).",
      "Approved mock-up: reports/words-free-start-mockup-2026-12-21/index.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsReview: {
    id: "wordsReview",
    audience: "learner",
    title: "Words: «مراجعة اليوم», the day's review at the top of the words road (FSRS)",
    description:
      "A card at the top of the words road asks for up to 10 words the learner is about to forget, from «الأساس» and the topics together. Which words, and when each comes back, is worked out for every learner and word by FSRS, an open model of forgetting: a word remembered comes back after a longer and longer gap (3 days, two weeks, two months…), a forgotten one the next day. A tap opens a sheet with the first words and why they are asked; the round is the usual one, shorter: each word's meaning, then typing it. The finish page says when each word comes back and offers 10 more when more are due. After the day's review the card turns calm.",
    notes: [
      "Needs wordsOneRoad, core1000 and the Words bank (“wordBank”) open to the same people: the words are the bank's.",
      "Adds fsrs_ columns to learner_words (migration 20250369000000); the bank's fixed schedule keeps running beside it, so closing this permission goes back to it. Words a learner skipped by the level check are never asked.",
      "The number of words waiting is never shown, only the day's 10.",
      "Approved mock-up: reports/words-review-fsrs-mockup-2026-12-21/index.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsDesk: {
    id: "wordsDesk",
    audience: "learner",
    title:
      "Words on a laptop: the road with a guide beside it, and a words box on Home to answer in",
    description:
      "On a laptop the Words page opens on the learner's own place on the road, as on the phone: the ten stages of «الأساس» on one grey ground, three places in a row, each part with its emblem on a round badge. Beside it a guide says what today holds: review five words, learn the next five, then the grammar stop that follows them; one button starts the step whose turn it is, and any place chosen on the road shows its words or its topic there. The topics and the series words are two tabs of the same page. On Home the green words box asks the meaning of up to five words due for review, answered right there, then shows the next set of the road. «المفردات» comes second in the side menu. Phones are unchanged.",
    notes: [
      "Needs wordsPage, wordsOneRoad, core1000 and wordLadder open to the same people. With wordsReview closed the plan has no review and the Home box shows only the next set.",
      "An answer in the Home box is saved like a review round's: a miss brings the word back tomorrow; a right meaning counts as remembered with help (the round also asks for the spelling), so the word comes back sooner than after a full round.",
      "Nothing new is stored: today's steps are read from the learner's own words bank.",
      "Approved mock-up: reports/site-visual-v4-2026-12-23.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  storyLessonLaptop: {
    id: "storyLessonLaptop",
    audience: "learner",
    title: "Laptop: the calmer lesson of laptopVisual, inside the stories only",
    description:
      "From 768px up a story's lesson has one line on top (leave, the story's drawing and name, its sentences as segments with «شرارة» walking on them, the count, one settings button). The sentences typed so far are a quiet list on the left that can be hidden, dictation has its own switch above the sentence, and accuracy and words per minute stay under it. The settings open as one panel of large buttons, with «Report a problem» at its foot. Arabic text is set in Cairo there and the line under the letter is pink, as in the approved screen.",
    notes: [
      "The stories' lessons only. The daily lessons, the sections, Home and the profile stay with laptopVisual.",
      "Needs no other permission. Phones (below 768px) keep the lesson they have.",
      "Whoever has laptopVisual already sees this lesson; closing this one does not take it from them.",
      "Nothing new is stored, except whether the list of typed sentences is hidden, in the browser.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  headStart: {
    id: "headStart",
    audience: "learner",
    title:
      "Home: the day never starts from zero (yesterday's step, what is left, an easy word first)",
    description:
      "On the phone's and the laptop's Home the day's stairs stand on one small green step that is already climbed and names something the learner really did: «أمس» after a day of practice, «5 كلمات» on the day of the first visit, «رجعت» after days away. Someone who has done nothing yet sees no step. Once a task is done and one or two are left, the line above the episode's name says so with the minutes left («بقيت خطوة واحدة · 3 د»). In the words box each part of the bar is a third full from the start, because these are words already learned, the first question is the easiest of the day's five, and the last two say «بقيت كلمتان» in place of the word count.",
    notes: [
      "Needs phoneVisual open to the same people; the laptop's Home also needs laptopVisual.",
      "The day's five words are the same ones: only the easiest that was not missed last time moves to the front, and the others stay with the most likely forgotten first.",
      "No read is added: yesterday comes from the days already read for the streak. The day the first visit was finished is kept in the browser.",
      "Approved mock-up: reports/head-start-2026-12-26/index.html (Home and Words only).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  laptopVisual: {
    id: "laptopVisual",
    audience: "learner",
    title: "Laptop: one arrangement for every section, a new Home and a calmer lesson",
    description:
      "From 768px up the sections take the arrangement of the phone's new look: the section's tabs stand in the top bar, then one row of levels, «Up next» across the page with one button, then four cards in a row. The rules («قواعدي») leave the side menu and become a tab of the words. Home opens on today's series across the page (its three tasks as stairs, one button), the words box across the page under it, then the same three boxes as before: the texts, the stories with their switch to the daily lessons, and the video. Inside a lesson the sentences typed so far are a quiet list on the left that can be hidden, accuracy and words per minute always stay on the screen, dictation has its own switch in plain sight, and everything else is in one settings panel of large buttons. The lesson's background, its sentence and the line under the letter are not changed.",
    notes: [
      "A visitor without an account has the same Home on a laptop (it needs homeCards and guestCards too): the first episode and the first five words open at once, the day's later steps lead to the free account, whose line stands under the two boxes.",
      "Laptops and tablets only (from 768px). Phones keep phoneVisual, which must be open to the same people, and so must wordsDesk.",
      "The learner's numbers (stories, videos, sentences, words) move from Home to the profile, as on the phone.",
      "The words road keeps its own page (the map and today's plan); only its head changes. Word Drop stays in the side menu.",
      "The Admin's page for arranging and removing videos stays at /learn/video?manage=1, linked at the foot of the video page.",
      "Nothing new is stored, except whether the list of typed sentences is hidden, in the browser, as before.",
      "Approved mock-ups: reports/site-order-2026-12-24.html (arrangement 1) and reports/site-order-v2-2026-12-24.html (Home 1, lesson أ, settings 1).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  phoneVisual: {
    id: "phoneVisual",
    audience: "learner",
    title:
      "Phone: the new look of every section (today's stage, the words road, one head and one card)",
    description:
      "On a phone the whole site takes the look of the approved mock-up. Home opens on today's stage: the episode's own drawing with the three tasks as stairs and one button, under it the words due for review, answered right there, then the level's series as a road. The bottom bar is Home, Words, Texts, Stories, Video (no «More»): the rules and Word Drop are tabs beside the words road, and «Contact us» is in the side menu. The words road stands on one grey ground, each part with its drawing on a round badge, the other stages folded into one row each, and a guide above the bar with today's plan and one start button. A word round has its buttons at the bottom and waits for a tap. Every section has the same head (the tabs are its title, then the levels with how much is done), «Up next» first, and one card with its name under the picture. A chosen series shows its seven episodes right under it, a rule shows its Arabic name and an example, the lesson has one calm row above the sentence and its tools above the keyboard, the finish button carries the next story's cover, and the profile opens with the learner's progress. Arabic text is set in Cairo.",
    notes: [
      "Phones only (below 768px); tablets and laptops keep their pages. Only the two text fixes below (the full stop, the time left) also show there.",
      "Needs mobilePath, phoneTwoMaps, phoneStoriesTab, wordsPage, wordsOneRoad, core1000 and wordLadder open to the same people.",
      "It also carries three fixes: the Arabic full stop stood on the wrong side of the translation in a lesson, the time left in a story was written backwards, and the series page slid sideways on narrow phones.",
      "Nothing new is stored. An answer in Home's words box is saved like a review round's, as in the laptop's box (wordsDesk).",
      "Approved mock-up: reports/site-visual-mobile-v2-2026-12-23.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  levelTest: {
    id: "levelTest",
    audience: "learner",
    title:
      "Words: the real level test, its report, and the road that starts at the learner's stage",
    description:
      "The first time a learner opens the words, a short adaptive test is offered in place of the 12-word check: 8 questions, about 3 minutes (two meanings, two of grammar, matching, listening, two sentences heard and written letter by letter); the three sentences answered on the first visit (permission firstVisit) count too. A complete beginner gets 6 easy ones and writes a first sentence over its letters; if they know more than they said, the other questions follow. Every answer decides the next question. The report says which stage of the words road to start in, how many of the 1,000 words they know, and how grammar and writing went, where three months at 5 or 10 words a day lead, and can move the whole site to the level that fits. The road then opens on the learner's own stage; the stages before it read «تجاوزته» («you passed it») instead of 400/400, and each can be checked or studied. A free first station that is not finished moves with a newer result.",
    notes: [
      "Needs wordsOneRoad, core1000 and wordLadder open to the same people. Learners whose interface is not Arabic keep the 12-word check until the questions are translated.",
      "Nothing new is stored in a table: the result (user_metadata.level_test, core_level) and the level chosen (five_level) stay on the account beside the display name; the answers go to word_attempts like the check's.",
      "On simulated learners 87% land on their own stage or the one beside it when they answered the three sentences first, 95% after the first two stations.",
      "Approved mock-up: reports/level-test-mockup-2026-12-22/v4.html.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsJumps: {
    id: "wordsJumps",
    audience: "learner",
    title:
      "Words: three levels on top, and a jump from one stage to the next in place of the level test",
    description:
      "Nobody is tested at the door: the words road opens on the first stage of the level the learner chose, and A1–A2, B1 and B2 are three separate lists on top of it. Whoever finishes a level moves to the next one, and the words open on it from then on. On the first place of the next stage stands a jump button: 15 questions about the stage being jumped (a third of them written by hand, with meanings, listening, grammar, tiles and matching), and three hearts; the third mistake ends it, and it can be tried again after one lesson, with other questions. A whole level is jumped with 20 questions from all its stages. Reading aloud is optional and never costs a heart, and a learner who cannot hear a question gets another in its place. The notice about jumping comes once only.",
    notes: [
      "Needs wordsOneRoad, core1000 and wordLadder open to the same people. While it is open the level test (levelTest) is not offered on the words road.",
      "Learners the level test had placed go back, on their next visit, to the first stage of the level they chose, with one message; whoever studied 6 words or more where it put them stays. Their words all stay, and their old place is kept on the account (user_metadata.words_road.o), so it can be put back.",
      'Nothing new is stored in a table: the place (core_level, words_road) stays on the account, and the answers about words go to word_attempts as "jump".',
      "The questions are Arabic only; learners with another interface language keep the short jump of ten words.",
      "Approved mock-up: reports/words-jumps-mockup-2026-12-23.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  wordsLongRoad: {
    id: "wordsLongRoad",
    audience: "learner",
    title: "Words: the road goes on to 3,000 words, with a C1 level",
    description:
      "The words road has thirty stages in place of ten: A1–A2 is stages 1 to 4 as before, B1 is 5 to 16 (the two stages that were called B2 are B1 words, so they stand there now), B2 is 17 to 24 and C1 is 25 to 30. Every new stage has its hundred words with a sentence each, and its own jump questions. A fourth level stands on top of the road, B2 is called «فوق المتوسط» and C1 «المتقدم», and the topics of law, politics and money stand in C1, where their words are.",
    notes: [
      "Needs wordsJumps (and what that needs) open to the same people.",
      "Nobody goes back. Whoever chose B2 moves once to its new first stage, unless they have been studying where they are; the place they had is kept on the account (user_metadata.words_road.o) and they return to it if this is closed.",
      "The words are Word Lists topics core-11-1 to core-30-4 (scripts/insert-core-1000.ts). Published and open to everyone since 2026-12-27.",
      "Each level goes from its easiest stage to its hardest (src/lib/core-1000/road-order.ts, 2026-12-30): a topic keeps the number it was written with, so core-23-1 stands first in B2.",
      "A word whose recording is not made yet is read by the learner's own device.",
      "The word lists the words were picked with are named on /credits, as their terms ask; the end of the road and the site's footer link to it, and it is in the sitemap. The page stays also if this is closed again.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  storiesOrder: {
    id: "storiesOrder",
    audience: "learner",
    title: "Stories: each level from the easiest to the hardest",
    description:
      "The Beginner, Intermediate, Advanced and Expert stories are each met from the easiest to the hardest, by the words a learner of the level knows, the length of the sentences and the grammar in them. In the Beginner ones a learner who chose the first of the five levels starts at the first story, the second at the 6th and the third at the 21st (on the free plan all three at the first); the easier ones come after the last. The Stories page, Home, Today's story and the story offered at the end of another all follow it.",
    notes: [
      "The order is not written to the stories themselves: closing this brings today's order back at once.",
      "An account that finished a story of a level before the opening day (STORY_ORDER_OPENED_AT in src/lib/stories/order.ts) keeps the order it knew on that level, so its next story does not change; admins always see the new one.",
      "The free stories are the first two of Beginner and the first of every other level. That is set on the stories themselves (scripts/stories-free-first.ts), so it stays when this is closed.",
      "The site does not know what a visitor without an account has finished, so their next story can change.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  firstVisit: {
    id: "firstVisit",
    audience: "visitor",
    title: "First visit: open the site, five words learned by doing, two sentences of a series",
    description:
      "A new visitor's first minute (Arabic interface, learning English), in place of the start page, the level step, the tips and the opening lesson: the logo's staircase opens the site; three words are understood by ear; five cards say what someone at each level can do, and three sentences check the choice; two sentences of a series at that level, with one word to write; the word again from memory; then a reminder for tomorrow and an account, or not now. Home opens after that as it always does. Every screen lights a step of the staircase. The first screen is the same for everyone; visitors with another interface language and learners of German go on with the short first run after it.",
    notes: [
      "Admins only: nobody is given it; try it yourself by opening the home page signed out with ?first_run=journey (and ?first_run=short to go back). The choice is kept in this browser.",
      "A share of visitors: that percentage of NEW visitors get it, picked at random once and kept. At 100% everyone who has not yet chosen a level gets it.",
      "The level goes to profiles.starting_level as before (1 to 3 are Beginner, 4 Intermediate, 5 Advanced), the three answers stay in the browser for the words test, and the reminder is kept there until there is an account.",
      "What changed after it, against the two weeks before: /admin/first-visit.",
      "Approved mock-up: reports/one-journey-2026-12-22/index.html, with the story cut to two sentences.",
    ],
  },
  welcomeV2: {
    id: "welcomeV2",
    audience: "visitor",
    title: "New start page «فحمي هادئ» (soft charcoal, Google button, typed opener)",
    description:
      "A first-time visitor's start page and the steps after it (what to learn, language, level, tips, the first-lesson card) sit on a soft charcoal (#16171B) instead of pure black, and the sign-in and sign-up pages too. The start page has «Start the first lesson» with a «Continue with Google» button right beside it (one tap signs a visitor in or makes their account), and a lesson card that types the intro lesson's five sentences one after another, each with its translation; tapping the card lets the visitor type them. Buttons and choices press down like the words path's buttons. The level step shows a real sentence for each level.",
    notes: [
      "Admins only: nobody is given it; try it yourself by opening the home page signed out with ?welcome=v2 (and ?welcome=old to go back). The choice is kept in this browser.",
      "A share of visitors: that percentage of NEW visitors get it, picked at random once and kept.",
      "Approved mock-up: reports/welcome-mockup-2026-12-20/v3.html (direction «فحمي هادئ»).",
      "Inside Facebook's and Instagram's browsers the Google button opens the sign-up page instead, where the open in browser strip takes over (Google refuses those browsers).",
    ],
  },
  seriesLook: {
    id: "seriesLook",
    audience: "learner",
    title: "Series: the new series page and writing screen, with one cream button in every series",
    description:
      "The series page: the chosen series' next episode and the list of all its episodes stand in one panel, and «All series» comes under it with the levels on the same row; a phone has the episodes as one sliding row of drawings. The writing screen of an episode's lines: the episode's own drawing with its title and the scene's words on the left (a strip on top on a phone), and everything that is written, read or pressed starts on one line beside it. The main button is the site's cream in every series, in place of the 16 softened cover colours; the series' own colour, one of five clear tones, is kept for the progress line, the letter being typed and the word's meaning.",
    notes: [
      "Needs phoneVisual open to the same people; a laptop's series page also needs laptopVisual, and the writing screen needs sceneScript. A scene from no series keeps the look it had.",
      "Only the look: the typing's rules, stars, sounds, words and what is saved are the same.",
      "Approved mock-up: reports/series-look-2026-12-26.html (system A for the buttons, system B's tones for the small touches).",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  envelopeSound: {
    id: "envelopeSound",
    audience: "learner",
    title: "Series: the sealed envelope sounds of paper and wax",
    description:
      "Soft sounds that follow the paper envelope's moves: the card sliding in, the flap folding over and the wax being pressed, and in the next episode the wax cracking, the flap lifting and the card coming up. They take the place of the single low thump at the seal and at the opening. The bell for a right guess stays, at half its loudness so it does not stand out over the paper.",
    notes: [
      "Needs guessEnvelope open to the same people.",
      "Silent while the typing sound is switched off in Admin, as the envelope's thump and bell already are.",
      "Approved mock-up: reports/envelope-sound-2026-12-26.html (set A at 50% loudness).",
      "Closed by default, so only admins hear it until it is opened to others on the Permissions page.",
    ],
  },
  sceneTypedPart: {
    id: "sceneTypedPart",
    audience: "learner",
    title: "Series typing: the voice starts at the words to type, and a shown sentence stays shown",
    description:
      "On the typing step of a series episode (and of any passage of the day), when only the end of a line is typed, the narrator starts at the first word to type instead of the start of the line: by itself, with «Listen» and with Shift. The recordings are the same ones, played from a later second. And once the learner presses «Show the sentence», every line after it is shown too until they press it again; a new episode starts hidden. «Give up» still shows its own line alone. Every line now starts with its own three stars: before, stars lost on one line (all of them, once a sentence was shown) stayed lost for the rest of the lesson.",
    notes: [
      "Where each typed part starts was measured once on the existing recordings (src/data/passages/clip-starts.json) with scripts/measure-clip-starts.ts; run it again after narrating new episodes. A recording it does not know plays whole, as before.",
      "No read or request is added, and no recording is made or changed.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  germanSame: {
    id: "germanSame",
    audience: "learner",
    title:
      "German looks and works like English: the words road, the topics, Home and the daily lessons",
    description:
      "While German is the learning language, the words page is the same road with its guide as in English, on the phone and on the laptop, made of the 24 German topics: a topic is a part of a stage with its own picture, played five words at a time, four topics to a stage and two stages to a level. The Topics tab has the same cards, with the German letters first. Home starts with the words box and has the passage and the story or lesson to go on with; the daily tasks are gone from German. «Daily lessons» shows the German lessons. The series and Word Drop are not named anywhere in German.",
    notes: [
      "The road has no level test, no jump, no daily review and no grammar stop: those are written for the English words.",
      "The free topic of each level stays free, and the other topics stay Premium.",
      "Without this permission German keeps its old pages. It needs germanTrack, phoneVisual, laptopVisual and wordsDesk.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  lessonLook: {
    id: "lessonLook",
    audience: "learner",
    title: "Stories: the new inside of the lesson",
    description:
      "The writing screen of a story, on laptops and phones. The meaning stands over the word being typed; on a laptop the numbers, Dictation and the replay are one row at the foot; a wrong key marks its letter and says under it what was pressed; the word being said is lit while the voice reads; a finished sentence closes with a green line and goes to its place in the list; the word question is asked inside the sentence, with no other screen. The sentence is in the same letters on every device, and a phone starts on the story's cover. The phone shows the laptop's line under the letter instead of the upright one.",
    notes: [
      "Needs phoneVisual open to the same people, and laptopVisual or storyLessonLaptop for a laptop. Daily lessons and conversations keep the look they have.",
      "In Dictation the voice only lights the lines under the word it is saying, never its letters, and a wrong letter is told nothing more than before.",
      "The accuracy, stars, saving and the sentence's sounds are the same.",
      "Approved mock-up: reports/lesson-visual-2026-12-26.html, with the owner's three notes of the same day.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  lessonFilm: {
    id: "lessonFilm",
    audience: "learner",
    title: "Stories: the filming look (a switch in the lesson's settings)",
    description:
      "For recording videos on a laptop: the sentence large in the middle, its translation and word meanings larger with it, the walking line on top, the site's address at the foot and nothing else. A switch in the lesson's settings turns it on in this browser. Escape, or the same switch, turns it off.",
    notes: [
      "Needs lessonLook open to the same people.",
      "Meant to stay with admins.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  progressPage: {
    id: "progressPage",
    audience: "learner",
    title: "«تقدّمي»: one page with the week, the minutes, the totals and the achievements",
    description:
      "A page of its own at /learn/progress, on the phone and the laptop. A goal of 3, 4, 5 or 7 days a week with the minutes of each day, the words, sentences, stories and videos learned so far with what is new this week, and the achievements with the nearest one first. The phone's streak flame opens it, and so does the streak box of the Profile, whose four numbers move there. A learner who reaches the week's goal without a subscription sees the next locked story; a subscriber in the last five days sees what they learned with a button to renew. Two places lead to it: a strip under the day's stage on Home with the week's days and what is left of the goal, and the flame page after the day's first lesson, with the same goal in one line and a quiet button over «Continue».",
    notes: [
      "Needs phoneVisual open to the same people.",
      "Minutes and the chosen goal need the study_days and weekly_goals tables (migration 20250372000000). Without them the page shows the days and no minutes, and the goal stays at 3 days.",
      "Minutes are counted from the day it is opened to a learner, only while they type, answer or listen.",
      "It shows the achievements whatever the «Badges & achievements» switch on the Features page says, and never celebrates them after a lesson.",
      "An admin can look at the other states with ?show=new, ?show=done, ?show=free and ?show=renew.",
      "Home's strip is hidden before the very first lesson. The line on the flame page gives way to a freeze day and to the 7, 30 and 100 day marks, and a goal the week has no days left for is not counted down.",
      "Approved mock-ups: reports/progress-challenge-mockup-2026-12-31.html and reports/progress-places-mockup-2027-01-01.html. The challenge with a friend is not part of it yet.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
  nassCard: {
    id: "nassCard",
    audience: "learner",
    title: "Card payments through Nass",
    description:
      "The card button on the upgrade page opens Nass's own card page instead of Wayl's. Prices, plans, the receipt and how Premium is opened stay the same, and orders already opened with Wayl are still settled with Wayl.",
    notes: [
      "Needs the four NASS_ settings on the server; without them the card button keeps going to Wayl for everyone, admins included.",
      "The card page shows and charges the amount in Iraqi dinars. Prices on the site stay in dollars, and a short note above the pay button says which dinar figure the buyer will see.",
      "While NASS_ENV is “test”, only admins are ever sent to Nass, whatever is chosen here.",
      "Before opening it to others: try it from several countries, and name the company in the privacy policy.",
      "Closed by default, so only admins see it until it is opened to others on the Permissions page.",
    ],
  },
};
