"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useKeys } from "@/components/level-test/use-keys";
import { useLevelContent } from "@/components/level-test/use-level-content";
import { useProgress } from "@/hooks/use-progress";
import { rememberSkippedOpener } from "@/hooks/use-skipped-openers";
import { trackOnboardingLevelAction } from "@/lib/analytics/track-actions";
import { STORY_SCENES } from "@/lib/first-visit/art";
import {
  FIRST_STORIES,
  OBJECTS,
  OBJECTS_SHOWN,
  OBJECT_NAMES,
  OBJECT_WORDS,
  SHORT_LEVELS,
  VISIT,
  lettersFor,
  type FirstStory,
  type ObjectName,
} from "@/lib/first-visit/content";
import { GERMAN_SENTENCES, GERMAN_SHELVES, GERMAN_STORIES } from "@/lib/first-visit/german";
import { writeSentences } from "@/lib/first-visit/saved";
import {
  SENTENCES_ASKED,
  SENTENCE_BANK,
  afterSentence,
  levelOf,
  nextSentence,
  sentenceOf,
  startChances,
  type SentenceAnswer,
} from "@/lib/first-visit/sentences";
import type { TargetLanguage } from "@/lib/learn-language";
import { sentencesOfTier } from "@/lib/level-test/content";
import { TIERS, type Tier } from "@/lib/level-test/engine";
import { fiveLevel, isTier } from "@/lib/level-test/levels";
import { writeTier } from "@/lib/level-test/saved";
import { LEVEL_TEXTS } from "@/lib/level-test/texts";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { SERIES_ART } from "@/lib/passages/series-art";
import { openingLessonIdFor } from "@/lib/progress/starting-level";
import { cn } from "@/lib/utils";

import { LevelSteps, ObjectDrawing, Picture, Spark, SpeakerIcon } from "./drawings";
import { Head, LetterKeys, Sheet, report, useFiveWords, useLive, useSpelling, wait } from "./parts";
import { SavePlace } from "./save-place";
import { badSound, goodSound, note, playClip, stopClip, wake, warm } from "./sound";
import styles from "./first-visit.module.css";

/** Everything heard, read and written here is in the language the visitor learns. */
const Learn = createContext<TargetLanguage>("en");
const useLearn = () => useContext(Learn);

type Stage = "listen" | "level" | "sentences" | "story" | "remember" | "save";

/** Everything of the first visit after its first screen; see first-visit.tsx and account-visit.tsx. */
export default function Steps({
  fromDoor,
  learn,
  account = null,
}: {
  fromDoor: boolean;
  learn: TargetLanguage;
  /** The learner's id, when they made their account first: what they show here is kept as theirs. */
  account?: string | null;
}) {
  const { setStartingLevel } = useProgress();
  const words = useFiveWords(fromDoor ? 1 : 2);
  const [stage, setStage] = useState<Stage>(fromDoor ? "listen" : "level");
  const [claim, setClaim] = useState<Tier>(1);
  const [tier, setTier] = useState<Tier>(1);
  const answers = useRef<SentenceAnswer[]>([]);
  const counted = useRef(false);

  /** The level is known: the site behind already opens on it, whatever the visitor does next. */
  function settle(level: Tier, chosen: Tier) {
    const { startingLevel, difficulty } = fiveLevel(level);
    setClaim(chosen);
    setTier(level);
    setStartingLevel(startingLevel);
    // Both are about someone's English: the words test starts from them, and it is an English one.
    if (learn === "en") {
      writeTier(account, level);
      writeSentences(window.localStorage, account, {
        claim: chosen,
        answers: answers.current,
        at: Date.now(),
      });
    }
    // This visit is the opening lesson of its level: Home goes straight to the lesson after it.
    rememberSkippedOpener(openingLessonIdFor(difficulty, learn));
    if (!counted.current) {
      counted.current = true;
      void trackOnboardingLevelAction(startingLevel, "journey").catch(() => undefined);
    }
    setStage("story");
  }

  const story = (learn === "de" ? GERMAN_STORIES : FIRST_STORIES)[tier];
  let screen: ReactNode;
  if (stage === "listen")
    screen = (
      <Listen
        quiet={account !== null}
        onLast={() => words.light(2)}
        onDone={() => setStage("level")}
      />
    );
  else if (stage === "level")
    screen = (
      <Level
        onZero={() => words.light(3)}
        onDone={(chosen) => {
          setClaim(chosen);
          answers.current = [];
          if (chosen === 1) settle(1, 1);
          else setStage("sentences");
        }}
      />
    );
  else if (stage === "sentences")
    screen = (
      <Sentences
        claim={claim}
        onLast={() => words.light(3)}
        onDone={(given, level) => {
          answers.current = given;
          settle(level, claim);
        }}
      />
    );
  else if (stage === "story")
    screen = (
      <Story
        key={tier}
        story={story}
        tier={tier}
        claim={claim}
        onLevel={(level) => settle(level, level)}
        onWritten={() => words.light(4)}
        onDone={() => setStage("remember")}
      />
    );
  else if (stage === "remember")
    screen = (
      <Remember story={story} onWritten={() => words.light(5)} onDone={() => setStage("save")} />
    );
  else screen = <SavePlace story={story} tier={tier} learn={learn} account={account !== null} />;

  return (
    <div
      className={styles.layer}
      dir="rtl"
      lang="ar"
      role="dialog"
      aria-modal="true"
      aria-label={VISIT.label}
    >
      <LockBodyScroll />
      <div className={styles.app}>
        <Head learn={learn} lit={words.lit} news={words.news} overArt={stage === "story"} />
        <Learn.Provider value={learn}>{screen}</Learn.Provider>
      </div>
    </div>
  );
}

/** Three words heard, three things opened. A wrong one says its own name, then the word comes again. */
function Listen({
  quiet,
  onLast,
  onDone,
}: {
  /** The page has just loaded, untouched: browsers keep it silent, so the first word waits for a touch. */
  quiet: boolean;
  onLast: () => void;
  onDone: () => void;
}) {
  const live = useLive();
  const learn = useLearn();
  const things = OBJECT_WORDS[learn];
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [found, setFound] = useState(0);
  const [ask, setAsk] = useState<string>(quiet ? VISIT.listen.first : VISIT.listen.ask[0]);
  const [shake, setShake] = useState<{ name: ObjectName; n: number } | null>(null);
  const at = useRef(0);
  const touch = useRef(0);

  const hear = (name: ObjectName) =>
    playClip(
      things[name].clip,
      things[name].word,
      (loudness) =>
        bars.current.forEach((bar, i) => {
          if (bar) bar.style.transform = `scaleY(${0.13 + 0.87 * loudness(i * 0.05)})`;
        }),
      learn,
    );
  const hearNow = () => {
    const name = OBJECTS[at.current];
    if (name) void hear(name);
  };
  const first = useRef(hearNow);

  useEffect(() => {
    void report("listen");
    const timer = quiet ? undefined : setTimeout(first.current, 450);
    return () => {
      clearTimeout(timer);
      stopClip();
    };
  }, [quiet]);

  async function pick(name: ObjectName) {
    wake();
    const wanted = OBJECTS[at.current];
    if (!wanted || OBJECTS.indexOf(name) < at.current) return;
    const mine = ++touch.current;
    const current = () => live() && mine === touch.current;
    if (name !== wanted) {
      setShake((last) => ({ name, n: (last?.n ?? 0) + 1 }));
      setAsk(VISIT.listen.wrong(things[name].word));
      await hear(name);
      await wait(250);
      if (!current()) return;
      setAsk(VISIT.listen.again);
      hearNow();
      return;
    }
    const done = ++at.current;
    setFound(done);
    setAsk(VISIT.listen.ask[done]!);
    if (done < OBJECTS.length) {
      note(done);
      await wait(750);
      if (current()) hearNow();
      return;
    }
    stopClip();
    onLast();
    await wait(1300);
    if (live()) onDone();
  }

  return (
    <div className={styles.screen}>
      <div className={styles.middle}>
        <button
          type="button"
          className={styles.wave}
          aria-label={VISIT.listen.again}
          onClick={() => {
            wake();
            setAsk((now) => (now === VISIT.listen.first ? VISIT.listen.ask[0] : now));
            hearNow();
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i
              key={i}
              ref={(bar) => {
                bars.current[i] = bar;
              }}
            />
          ))}
        </button>
        <p className={styles.ask} role="status">
          {ask}
        </p>
        <div className={styles.objects}>
          {OBJECTS_SHOWN.map((name) => {
            const open = OBJECTS.indexOf(name) < found;
            return (
              <button
                key={shake?.name === name ? `${name}${shake.n}` : name}
                type="button"
                className={cn(open && styles.opened, shake?.name === name && styles.shake)}
                aria-label={OBJECT_NAMES[name]}
                onClick={() => void pick(name)}
              >
                <ObjectDrawing name={name} />
                <em>{things[name].word}</em>
              </button>
            );
          })}
        </div>
      </div>
      <div className={cn(styles.foot, styles.footSlim)}>
        {ask !== VISIT.listen.first && (
          <p className={styles.hint}>
            <SpeakerIcon />
            {VISIT.listen.hint}
          </p>
        )}
      </div>
    </div>
  );
}

/** Five cards that say what someone at each level can do, and what waits for them there. */
function Level({ onZero, onDone }: { onZero: () => void; onDone: (tier: Tier) => void }) {
  const live = useLive();
  const german = useLearn() === "de";
  const content = useLevelContent();
  const [tier, setTier] = useState<Tier | null>(null);
  const [leaving, setLeaving] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => void report("level"), []);

  function pick(next: Tier) {
    if (leaving) return;
    wake();
    setTier(next);
    note(next - 1);
    // The chosen card grows: keep all of it in sight on a small phone.
    setTimeout(() => {
      list.current
        ?.querySelector('[aria-checked="true"]')
        ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 340);
  }
  async function go() {
    if (!tier || leaving) return;
    wake();
    setLeaving(true);
    if (tier === 1) {
      onZero();
      await wait(700);
    }
    if (live()) onDone(tier);
  }
  useKeys(({ digit, code }) => {
    if (isTier(digit)) {
      pick(digit);
      return true;
    }
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    void go();
    return tier !== null;
  });

  const textsOf = (n: Tier) => (german && n === 1 ? VISIT.level.germanZero : LEVEL_TEXTS[n]);
  const inside = (n: Tier) => (
    <>
      <small>{textsOf(n).can}</small>
      {german ? (
        <GermanShelf tier={n} />
      ) : (
        <span className={styles.posters}>
          {fiveLevel(n).series.map((id) => (
            <svg
              key={id}
              viewBox="0 0 200 300"
              preserveAspectRatio="xMidYMid slice"
              role="img"
              aria-label={PASSAGE_SERIES.find((one) => one.id === id)?.title.ar ?? ""}
              // A drawing of our own, from series-art.ts.
              dangerouslySetInnerHTML={{ __html: SERIES_ART[id] ?? "" }}
            />
          ))}
        </span>
      )}
      <small>
        <b>{german ? VISIT.level.germanMore : VISIT.level.more(sentencesOfTier(content, n))}</b>
        {german ? VISIT.level.germanGrows : VISIT.level.grows}
      </small>
    </>
  );
  return (
    <div className={styles.screen}>
      <div className={styles.levels} ref={list}>
        <p className={styles.ask}>{VISIT.level.ask[german ? "de" : "en"]}</p>
        <div className={styles.cards} role="radiogroup" aria-label={VISIT.level.group}>
          {TIERS.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={n === tier}
              className={styles.card}
              onClick={() => pick(n)}
            >
              <span className={styles.cardTop}>
                <LevelSteps n={n} />
                <b>{textsOf(n).title}</b>
              </span>
              <span className={styles.cardMore}>
                <span>{inside(n)}</span>
              </span>
            </button>
          ))}
        </div>
        <div className={styles.beside}>
          {tier ? (
            <>
              <h3>{textsOf(tier).title}</h3>
              {inside(tier)}
            </>
          ) : (
            <p>{VISIT.level.empty}</p>
          )}
        </div>
      </div>
      <div className={cn(styles.foot, styles.footSlim)}>
        <button
          type="button"
          className={styles.button}
          disabled={!tier || leaving}
          onClick={() => void go()}
        >
          {VISIT.level.go}
        </button>
      </div>
    </div>
  );
}

/** The covers of a level's German texts, or their names while they have no picture. */
function GermanShelf({ tier }: { tier: Tier }) {
  const shelf = GERMAN_SHELVES[tier];
  return "covers" in shelf ? (
    <span className={cn(styles.posters, styles.postersThree)}>
      {shelf.covers.map(([file, title]) => (
        <Picture key={file} file={file} title={title} />
      ))}
    </span>
  ) : (
    <span className={styles.names}>
      {shelf.names.map((name) => (
        <i key={name}>{name}</i>
      ))}
    </span>
  );
}

const shuffled = <T,>(all: readonly T[]): T[] => {
  const out = [...all];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
};

/** Three sentences that check the chosen level; the spark ends on the step they point to. */
function Sentences({
  claim,
  onLast,
  onDone,
}: {
  claim: Tier;
  onLast: () => void;
  onDone: (answers: SentenceAnswer[], tier: Tier) => void;
}) {
  const live = useLive();
  const learn = useLearn();
  const bank = learn === "de" ? GERMAN_SENTENCES : SENTENCE_BANK;
  const [chances, setChances] = useState(() => startChances(claim));
  const [answers, setAnswers] = useState<SentenceAnswer[]>([]);
  const [question, setQuestion] = useState(() => {
    const k = nextSentence(chances, []);
    const sentence = sentenceOf(k, [], bank);
    return { k, sentence, options: shuffled([sentence.right, ...sentence.wrong]) };
  });
  const [picked, setPicked] = useState<string | null>(null);
  const [stands, setStands] = useState({ on: claim, hops: 0 });
  const shut = useRef(false);
  const { k, sentence, options } = question;

  useEffect(() => {
    void playClip(sentence.clip, sentence.en, undefined, learn);
    return stopClip;
  }, [sentence, learn]);

  async function answer(option: string | null) {
    if (shut.current) return;
    shut.current = true;
    wake();
    const right = option === sentence.right;
    setPicked(option ?? "");
    if (right) {
      goodSound();
      setStands((last) => ({ ...last, hops: last.hops + 1 }));
    } else if (option) badSound();
    const given: SentenceAnswer[] = [
      ...answers,
      { k, out: right ? "right" : option ? "wrong" : "idk" },
    ];
    const now = afterSentence(chances, k, right);
    setAnswers(given);
    setChances(now);
    await wait(right ? 650 : 1400);
    if (!live()) return;
    if (given.length < SENTENCES_ASKED) {
      const next = nextSentence(now, given);
      const following = sentenceOf(next, given, bank);
      setQuestion({
        k: next,
        sentence: following,
        options: shuffled([following.right, ...following.wrong]),
      });
      setPicked(null);
      shut.current = false;
      return;
    }
    const tier = levelOf(now);
    setStands((last) => ({ on: tier, hops: last.hops + 1 }));
    onLast();
    await wait(1000);
    if (live()) onDone(given, tier);
  }
  useKeys(({ digit }) => {
    if (digit < 1 || digit > 4) return false;
    void answer(digit === 4 ? null : options[digit - 1]!);
    return true;
  });

  const step = stands.on - 1;
  const n = Math.min(answers.length - (picked === null ? 0 : 1), SENTENCES_ASKED - 1);
  return (
    <div className={cn(styles.screen, styles.check)}>
      <div className={styles.middle}>
        <div className={styles.five} aria-hidden="true">
          {TIERS.map((one) => (
            <i
              key={one}
              className={cn(one <= stands.on && styles.lit)}
              style={{ height: `${24 + (one - 1) * 19}%` }}
            />
          ))}
          <span
            className={styles.stander}
            style={{
              transform: `translate(calc(${step * 100}% + ${step}px), ${-(24 + step * 19)}%)`,
            }}
          >
            <span key={stands.hops} className={cn(stands.hops > 0 && styles.hop)}>
              <Spark />
            </span>
          </span>
        </div>
        <div className={styles.question} key={sentence.clip}>
          <p className={styles.count}>{VISIT.level.sentence[n]}</p>
          <p className={cn(styles.sentence, styles.en)}>{sentence.en}</p>
          <div className={styles.row}>
            <button
              type="button"
              className={styles.quiet}
              onClick={() => {
                wake();
                void playClip(sentence.clip, sentence.en, undefined, learn);
              }}
            >
              <SpeakerIcon />
              {VISIT.level.hear}
            </button>
            <button type="button" className={styles.quiet} onClick={() => void answer(null)}>
              {VISIT.level.idk}
            </button>
          </div>
        </div>
        <div className={styles.choices}>
          {options.map((option, i) => (
            <button
              key={option}
              type="button"
              className={cn(
                styles.choice,
                picked !== null && option === sentence.right && styles.right,
                picked === option && option !== sentence.right && styles.wrong,
              )}
              onClick={() => void answer(option)}
            >
              {option}
              <kbd>{i + 1}</kbd>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Two sentences of a series at the visitor's level: one to hear, one to hear and finish. */
function Story({
  story,
  tier,
  claim,
  onLevel,
  onWritten,
  onDone,
}: {
  story: FirstStory;
  tier: Tier;
  claim: Tier;
  onLevel: (tier: Tier) => void;
  onWritten: () => void;
  onDone: () => void;
}) {
  const live = useLive();
  const learn = useLearn();
  const [second, setSecond] = useState(false);
  const [picking, setPicking] = useState(false);
  const lines = useRef<HTMLDivElement>(null);
  const [one, two] = story.lines;
  const moved = claim !== tier;
  const scene = STORY_SCENES[story.picture];
  const [before, after] = two.en.split(new RegExp(`\\b${story.word}\\b`));

  useEffect(() => {
    void report("story");
    warm([one.clip, two.clip]);
    let on = true;
    void playClip(one.clip, one.en, undefined, learn)
      .then(() => wait(200))
      .then(() => on && setSecond(true));
    return () => {
      on = false;
      stopClip();
    };
  }, [one, two, learn]);
  useEffect(() => {
    if (!second) return;
    // On a small phone the two do not fit: the one to finish is the one to see.
    if (lines.current) lines.current.scrollTop = lines.current.scrollHeight;
    void playClip(two.clip, two.en, undefined, learn);
  }, [second, two, learn]);

  const spelling = useSpelling({
    word: story.word,
    from: 0,
    open: second && !picking,
    onFirst: () => void report("wrote"),
    onDone: () => {
      goodSound();
      onWritten();
      void wait(1200).then(() => live() && onDone());
    },
  });
  const written = spelling.count === story.word.length;

  return (
    <div className={cn(styles.screen, styles.story)}>
      <div className={styles.picture}>
        {scene ? (
          <svg
            viewBox="0 0 200 200"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            // A drawing of our own, from art.ts.
            dangerouslySetInnerHTML={{ __html: scene }}
          />
        ) : (
          <Picture file={story.picture} />
        )}
      </div>
      <div className={styles.told}>
        <div className={styles.storyTop}>
          <span>{VISIT.story.of[learn](story.name)}</span>
          <button type="button" className={styles.chip} onClick={() => setPicking(true)}>
            {moved ? VISIT.story.fits : VISIT.story.yours}: {SHORT_LEVELS[tier]}
            <b>{VISIT.story.change}</b>
          </button>
        </div>
        <div className={styles.lines} ref={lines}>
          <div className={cn(second && styles.past)}>
            {one.who && <small>{one.who}</small>}
            <p className={styles.en}>{one.en}</p>
            <p className={styles.translation}>{one.ar}</p>
          </div>
          {second && (
            <div>
              {two.who && <small>{two.who}</small>}
              <p className={styles.en}>
                {before}
                <span
                  className={styles.blank}
                  aria-label={written ? story.word : VISIT.story.missing}
                >
                  {[...story.word].map((letter, i) => (
                    <i
                      key={i}
                      className={cn(
                        i < spelling.count && styles.on,
                        i === spelling.count && styles.at,
                      )}
                    >
                      {letter}
                    </i>
                  ))}
                </span>
                {after}
              </p>
              <p className={styles.translation}>{two.ar}</p>
            </div>
          )}
        </div>
        <div className={styles.foot}>
          {!second ? (
            <button
              type="button"
              className={styles.quiet}
              // Stopping the first sentence brings the second.
              onClick={() => {
                wake();
                stopClip();
              }}
            >
              {VISIT.story.next}
            </button>
          ) : (
            <>
              <p className={styles.ask}>{VISIT.story.write}</p>
              <button
                type="button"
                className={styles.quiet}
                onClick={() => {
                  wake();
                  void playClip(two.clip, two.en, undefined, learn);
                }}
              >
                <SpeakerIcon />
                {VISIT.story.hear}
              </button>
              <LetterKeys
                letters={lettersFor(story.word, 0, 1)}
                spelling={spelling}
                word={story.word}
              />
            </>
          )}
        </div>
      </div>
      {picking && (
        <Sheet title={VISIT.story.choose} onClose={() => setPicking(false)}>
          {moved && <p>{VISIT.story.moved(SHORT_LEVELS[claim], SHORT_LEVELS[tier])}</p>}
          <div className={cn(styles.options, styles.optionsOne)}>
            {TIERS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === tier}
                onClick={() => {
                  setPicking(false);
                  onLevel(n);
                }}
              >
                {SHORT_LEVELS[n]}
              </button>
            ))}
          </div>
        </Sheet>
      )}
    </div>
  );
}

/** The word written in the story, again, from its meaning alone. */
function Remember({
  story,
  onWritten,
  onDone,
}: {
  story: FirstStory;
  onWritten: () => void;
  onDone: () => void;
}) {
  const live = useLive();
  const { word, meaning } = story;
  useEffect(() => void report("remember"), []);
  const spelling = useSpelling({
    word,
    from: 1,
    onDone: () => {
      goodSound();
      onWritten();
      void wait(1300).then(() => live() && onDone());
    },
  });
  return (
    <div className={cn(styles.screen, styles.recall)}>
      <div className={styles.middle}>
        <b className={styles.meaning}>{meaning}</b>
        <div
          className={styles.bigWord}
          style={{ fontSize: `min(${Math.min(25, 118 / word.length).toFixed(1)}cqw, 24cqh)` }}
          aria-label={VISIT.story.missing}
        >
          {[...word].map((letter, i) => (
            <span
              key={i}
              className={cn(i < spelling.count && styles.on, i === spelling.count && styles.at)}
            >
              {letter}
            </span>
          ))}
        </div>
        <p className={styles.ask}>{VISIT.remember}</p>
      </div>
      <div className={styles.foot}>
        <LetterKeys
          letters={lettersFor(word, 1, new Set(word.slice(1)).size > 5 ? 1 : 2)}
          spelling={spelling}
          word={word}
        />
      </div>
    </div>
  );
}
