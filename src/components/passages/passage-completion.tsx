"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useAnnounceLessonFinished } from "@/lib/billing/lesson-finished";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Check, Loader2, Trophy, Volume2 } from "lucide-react";

import { GlowFinish } from "@/components/glow-finish/glow-finish";
import { glowStrings } from "@/components/glow-finish/strings";
import { HybridMomentCard } from "@/components/hybrid/hybrid-moment-card";
import { CountUpNumber } from "@/components/motion/count-up-number";
import { EventOrder } from "@/components/passages/event-order";
import { PassageFinishFan } from "@/components/passages/passage-finish-fan";
import { SeasonFinale } from "@/components/passages/season-finale";
import { PassageButton, PassageLinkButton } from "@/components/passages/passage-button";
import type { PassageAnswer } from "@/components/passages/passage-question-dock";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { scorePercent } from "@/lib/passages/progress";
import { splitAroundWord } from "@/lib/passages/text";
import { episodeOf, seriesLabels, seriesSectionLabels } from "@/lib/passages/series";
import { seasonEndStrings } from "@/lib/passages/season-end-strings";
import type { SeasonEnd } from "@/lib/passages/season-two";
import { sceneStrings } from "@/lib/today/scene-strings";
import type { Passage, PassageQuestion, PassageWord } from "@/lib/passages/types";
import { cn } from "@/lib/utils";
import { calmSpring } from "@/lib/motion/calm-spring";

/**
 * The end of a passage, laid out to fit one screen: a small "finished" card with
 * the score and the way on at the left, and the passage's words at the right —
 * each with its Arabic meaning, the sentence it was met in (the word lit up)
 * and a button to hear it. They are also a lesson of their own, hidden from Word
 * Lists; an admin gets a button to the admin preview of that lesson (a learner only
 * gets one if an admin published the lesson on purpose).
 *
 * One audio element serves every word, so pressing a second word replaces the
 * first instead of talking over it. A word is only ever heard in a recorded
 * voice: one with no recorded clip has no speaker button at all, never the
 * browser's own voice.
 */

// The new finish page (permission passageFinish) shares the Stories finish page's colours and button size.
const FINISH_GREEN = "#3dba5f";
const FINISH_INK = "#14192b";
const FINISH_BUTTON =
  "flex h-[4.5rem] items-center justify-center rounded-2xl px-4 text-center text-xl font-semibold transition-[transform,background-color,opacity] hover:-translate-y-0.5 active:scale-[0.97] sm:h-20";

function useWordSpeaker() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const speak = useCallback((word: PassageWord) => {
    audioRef.current?.pause();
    if (!word.audioUrl) return;

    const audio = audioRef.current ?? new Audio();
    audioRef.current = audio;
    audio.onended = () => setPlayingId(null);
    audio.onerror = () => {
      setPlayingId(null);
      setLoadingId(null);
    };
    audio.src = word.audioUrl;
    audio.currentTime = 0;
    setLoadingId(word.id);
    setPlayingId(word.id);
    audio
      .play()
      .then(() => setLoadingId((current) => (current === word.id ? null : current)))
      .catch(() => {
        setPlayingId(null);
        setLoadingId(null);
      });
  }, []);

  return { playingId, loadingId, speak };
}

export function PassageCompletion({
  passage,
  answers,
  allQuestions,
  meaningsAvailable,
  signedIn,
  saveFailed,
  rewardLines,
  nextPassage,
  todayNext,
  hybridMoment,
  wordsLink,
  onReadAgain,
  guess,
  seasonEnd = null,
}: {
  passage: Passage;
  answers: Record<string, PassageAnswer>;
  allQuestions: PassageQuestion[];
  /** The word meanings are Arabic, so they only mean something to a learner whose support language is Arabic. */
  meaningsAvailable: boolean;
  signedIn: boolean;
  saveFailed: boolean;
  /** What finishing earned in the daily quests and badges ("Quest complete: …", "New badge: …"); empty when nothing. */
  rewardLines: string[];
  nextPassage: { id: string; title: string } | null;
  /** Today's session: the way on, shown as the one big button instead of "Next passage". On a scene day (`scene`) it is this passage's own lines, not a story. */
  todayNext: { href: string; scene?: boolean } | null;
  /** The taste of the day just finished: the card that offers the full plan (see lib/hybrid/moments.ts). */
  hybridMoment: { passages: number; stories: number } | null;
  wordsLink: { href: string; adminPreview: boolean } | null;
  onReadAgain: () => void;
  /** «What happens next?»: the series box becomes the way into the night stage. */
  guess?: { label: string; onOpen: () => void } | null;
  /** The last episode of a season (permission seasonEnd): the season's counts and season two. */
  seasonEnd?: SeasonEnd | null;
}) {
  // The Black Friday pop-up (permission blackFriday) opens a moment after a finished lesson.
  useAnnounceLessonFinished();
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const speaker = useWordSpeaker();
  const { rollouts } = useFeatures();
  const finishLook = rollouts.passageFinish;
  const microMotion = rollouts.microMotion;
  // A series episode (see series.ts) ends on the question the next one answers.
  const episode = episodeOf(passage.id, locale);

  const total = allQuestions.length;
  const correct = allQuestions.filter((question) => answers[question.id]?.correct).length;
  const percent = scorePercent(correct, total);

  const listVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : 0.06, delayChildren: reduced ? 0 : 0.1 },
    },
  };
  const itemVariants: Variants = reduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: calmSpring({ type: "spring", stiffness: 340, damping: 28 }, "celebrate"),
        },
      };

  // Permission glowFinish: «لحظة التوهّج», the one finish page of every section. A text, an
  // episode (its sub line is the question the next one answers) and a season's end (big).
  if (rollouts.glowFinish) {
    const gs = glowStrings(locale);
    const labels = seriesLabels(locale);
    const season = seasonEnd ? seasonEndStrings(locale) : null;
    const wayOn = todayNext
      ? {
          href: todayNext.href,
          label: todayNext.scene ? sceneStrings(locale).fromPassage : t.today.continueStory,
        }
      : seasonEnd?.neighbour
        ? {
            href: `/learn/passages/${seasonEnd.neighbour.passageId}`,
            label: season!.neighbourShort(seasonEnd.neighbour.title),
          }
        : nextPassage
          ? { href: `/learn/passages/${nextPassage.id}`, label: t.passages.nextPassage }
          : null;
    const backHref = episode ? "/learn/passages/series" : "/learn/passages";
    const backLabel = episode ? seriesSectionLabels(locale).series : t.passages.backToAll;
    return (
      <GlowFinish
        emblem={seasonEnd ? "star" : episode ? "episode" : "page"}
        big={Boolean(seasonEnd)}
        title={season ? season.heading : t.passages.completeHeading}
        sub={
          seasonEnd
            ? season!.whole(seasonEnd.seriesTitle)
            : episode
              ? `${labels.episode(episode.number, episode.total)} · ${episode.next}`
              : passage.title
        }
        tiles={[
          {
            label: gs.answers,
            tone: "mint",
            icon: "task",
            value: correct,
            suffix: `/${total}`,
            best: total > 0 && correct === total,
          },
          ...(seasonEnd
            ? [
                {
                  label: season!.episodes,
                  tone: "pink" as const,
                  icon: "count" as const,
                  value: seasonEnd.episodes,
                },
                {
                  label: season!.words,
                  tone: "ice" as const,
                  icon: "words" as const,
                  value: seasonEnd.words,
                },
              ]
            : [
                {
                  label: gs.newWords,
                  tone: "ice" as const,
                  icon: "words" as const,
                  value: passage.words.length,
                },
                {
                  label: gs.accuracy,
                  tone: "pink" as const,
                  icon: "acc" as const,
                  value: percent,
                  suffix: "%",
                },
              ]),
        ]}
        words={passage.words.slice(0, 4).map((word) => ({
          text: word.word,
          meaning: meaningsAvailable ? word.hintAr : undefined,
          onSay: word.audioUrl ? () => speaker.speak(word) : undefined,
        }))}
        primary={wayOn ?? { label: backLabel, href: backHref }}
        practice={wordsLink ? { label: t.passages.practiceWords, href: wordsLink.href } : null}
        side={{ icon: "again", label: t.passages.readAgain, onClick: onReadAgain }}
        footer={
          <>
            {saveFailed && <span>{t.passages.savingFailed}</span>}
            {!signedIn && <Link href="/login">{t.passages.signInToSave}</Link>}
            {rewardLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            {guess && (
              <button type="button" onClick={guess.onOpen}>
                {guess.label}
              </button>
            )}
            {wayOn && <Link href={backHref}>{backLabel}</Link>}
            {hybridMoment && (
              <HybridMomentCard
                moment="B"
                passages={hybridMoment.passages}
                stories={hybridMoment.stories}
              />
            )}
          </>
        }
      />
    );
  }

  // The last episode of a season (permission seasonEnd): the season finale page, one laptop screen.
  if (seasonEnd) {
    return (
      <SeasonFinale
        info={seasonEnd}
        correct={correct}
        total={total}
        words={passage.words}
        meaningsAvailable={meaningsAvailable}
        speaker={speaker}
        rewardLines={rewardLines}
        signedIn={signedIn}
        saveFailed={saveFailed}
        onReadAgain={onReadAgain}
      />
    );
  }

  // Permission passageFinishFan: the finish page in the look of the Words round finish page.
  if (rollouts.passageFinishFan) {
    const wayOn = todayNext
      ? {
          href: todayNext.href,
          label: todayNext.scene ? sceneStrings(locale).fromPassage : t.today.continueStory,
        }
      : nextPassage
        ? { href: `/learn/passages/${nextPassage.id}`, label: t.passages.nextPassage }
        : null;
    return (
      <PassageFinishFan
        heading={t.passages.completeHeading}
        scoreLabel={t.passages.scoreLabel}
        correct={correct}
        total={total}
        marks={allQuestions.map((question) => Boolean(answers[question.id]?.correct))}
        words={passage.words}
        meaningsAvailable={meaningsAvailable}
        speaker={speaker}
        listenLabel={t.passages.listenToWord}
        series={
          episode
            ? {
                line: `${seriesLabels(locale).episode(episode.number, episode.total)} · ${
                  episode.number === episode.total
                    ? seriesLabels(locale).end
                    : seriesLabels(locale).next
                }`,
                next: episode.next,
                guess: guess ?? null,
              }
            : null
        }
        rewardLines={rewardLines}
        wayOn={wayOn}
        readAgainLabel={t.passages.readAgain}
        onReadAgain={onReadAgain}
        backLabel={t.passages.backToAll}
        wordsLink={wordsLink ? { ...wordsLink, label: t.passages.practiceWords } : null}
        hybridMoment={hybridMoment}
        signIn={signedIn ? null : { href: "/login", label: t.passages.signInToSave }}
        saveFailed={saveFailed ? t.passages.savingFailed : null}
      />
    );
  }

  // Permission passageFinish: the finish page in the look of the Stories finish page.
  if (finishLook) {
    const wayOn = todayNext
      ? {
          href: todayNext.href,
          label: todayNext.scene ? sceneStrings(locale).fromPassage : t.today.continueStory,
        }
      : nextPassage
        ? { href: `/learn/passages/${nextPassage.id}`, label: t.passages.nextPassage }
        : null;
    const strips = (episode ? 1 : 0) + rewardLines.length;
    const buttonCount = wayOn ? 3 : 2;

    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-9 lg:gap-10">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          // The page stays LTR (a product rule); only this text block follows the Arabic text.
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="flex flex-col gap-4"
        >
          <h2 className="text-[clamp(2.4rem,5vw,4rem)] leading-tight font-extrabold tracking-tight text-balance">
            {t.passages.completeHeading}
          </h2>
          <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
            <span
              dir="ltr"
              style={{ color: percent >= 80 ? FINISH_GREEN : undefined }}
              className="text-[clamp(3.2rem,7vw,5.5rem)] leading-none font-extrabold tabular-nums"
            >
              <CountUpNumber value={correct} />/{total}
            </span>
            <span className="text-muted-foreground pb-2 text-xl font-medium">
              {t.passages.scoreLabel}
            </span>
          </div>
          <div dir="ltr" className="flex w-full max-w-md gap-1.5" aria-hidden="true">
            {allQuestions.map((question) => (
              <span
                key={question.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  answers[question.id]?.correct ? "bg-success" : "bg-danger/70",
                )}
              />
            ))}
          </div>
          <span className="sr-only">{percent}%</span>
        </motion.div>

        {passage.words.length > 0 && (
          <section aria-label={t.passages.wordsHeading}>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              animate="visible"
              style={{ "--cols": Math.min(passage.words.length, 5) } as CSSProperties}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
            >
              {passage.words.map((word) => (
                <motion.li
                  key={word.id}
                  variants={itemVariants}
                  style={{
                    background: "linear-gradient(160deg, #e1ded6 0%, #f7f4ec 100%)",
                    color: FINISH_INK,
                  }}
                  className="flex min-h-36 flex-col justify-between gap-3 rounded-3xl p-5 sm:min-h-40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      dir="ltr"
                      lang="en"
                      className="min-w-0 text-[clamp(1.2rem,1.6vw,1.45rem)] leading-tight font-bold"
                    >
                      {word.word}
                    </span>
                    {word.audioUrl && (
                      <button
                        type="button"
                        onClick={() => speaker.speak(word)}
                        aria-label={`${t.passages.listenToWord}: ${word.word}`}
                        className={cn(
                          "-me-1.5 -mt-1 flex size-8 shrink-0 items-center justify-center rounded-full text-[#6b6f7d] transition-colors outline-none hover:bg-black/8 hover:text-[#14192b] focus-visible:ring-2 focus-visible:ring-black/30 pointer-coarse:size-11",
                          speaker.playingId === word.id && "bg-black/8 text-[#14192b]",
                        )}
                      >
                        {speaker.loadingId === word.id ? (
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Volume2 className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                  {meaningsAvailable && (
                    <span dir="rtl" lang="ar" className="text-lg" style={{ color: "#5a5f6e" }}>
                      {word.hintAr}
                    </span>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </section>
        )}

        {/* Permission microMotion (11): the optional «Put the events in order» card of a series episode. */}
        {microMotion && episode && <EventOrder passage={passage} />}

        {strips > 0 && (
          <div className={cn("grid gap-4", strips > 1 && "sm:grid-cols-2")}>
            {episode && (
              <div className="border-border flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl border px-5 py-4">
                <div className="min-w-0" dir="auto">
                  <p className="text-muted-foreground text-sm">
                    <bdi>
                      {seriesLabels(locale).episode(episode.number, episode.total)} ·{" "}
                      {episode.number === episode.total
                        ? seriesLabels(locale).end
                        : seriesLabels(locale).next}
                    </bdi>
                  </p>
                  <p className="mt-1 text-lg font-semibold" dir="auto">
                    {episode.next}
                  </p>
                </div>
                {guess && (
                  <button
                    type="button"
                    onClick={guess.onOpen}
                    className="text-primary inline-flex items-center gap-1.5 text-base font-semibold"
                  >
                    <span dir="auto">{guess.label}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            {rewardLines.map((line) => (
              <motion.div
                key={line}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={calmSpring(
                  { type: "spring", stiffness: 340, damping: 24, delay: 0.25 },
                  "celebrate",
                )}
                className="border-border flex items-center gap-3 rounded-2xl border px-5 py-4"
              >
                <Trophy className="text-primary size-5 shrink-0" aria-hidden="true" />
                <bdi className="text-base font-medium">{line}</bdi>
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              "grid w-full gap-4",
              buttonCount === 3 ? "max-w-3xl sm:grid-cols-3" : "max-w-xl sm:grid-cols-2",
            )}
          >
            {wayOn && (
              <Link
                href={wayOn.href}
                className={cn(FINISH_BUTTON, "bg-foreground text-background hover:opacity-90")}
              >
                {wayOn.label}
              </Link>
            )}
            <button
              type="button"
              onClick={onReadAgain}
              className={cn(FINISH_BUTTON, "border-border bg-card hover:bg-muted border")}
            >
              {t.passages.readAgain}
            </button>
            <Link
              href="/learn/passages"
              className={cn(FINISH_BUTTON, "border-border bg-card hover:bg-muted border")}
            >
              {t.passages.backToAll}
            </Link>
          </div>

          {wordsLink && (
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
              <Link href={wordsLink.href} className="text-primary font-semibold hover:underline">
                {t.passages.practiceWords}
              </Link>
              {wordsLink.adminPreview && (
                <span className="text-muted-foreground text-xs">
                  Admin preview: this word lesson is hidden from learners.
                </span>
              )}
            </div>
          )}
        </div>

        {hybridMoment && (
          <HybridMomentCard
            moment="B"
            passages={hybridMoment.passages}
            stories={hybridMoment.stories}
          />
        )}
        {!signedIn && (
          <p className="text-muted-foreground text-center text-sm">
            <Link href="/login" className="text-primary font-medium hover:underline">
              {t.passages.signInToSave}
            </Link>
          </p>
        )}
        {saveFailed && <p className="text-danger text-center text-sm">{t.passages.savingFailed}</p>}
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-12">
      <motion.section
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="border-border bg-card rounded-3xl border p-6 shadow-sm"
      >
        <div className="flex items-center gap-3.5">
          <motion.span
            initial={reduced ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={calmSpring(
              { type: "spring", stiffness: 420, damping: 16, delay: 0.1 },
              "celebrate",
            )}
            className="bg-success/15 text-success flex size-12 shrink-0 items-center justify-center rounded-full"
          >
            <Check className="size-6" aria-hidden="true" />
          </motion.span>
          <div className="min-w-0">
            <h2 className="text-xl leading-tight font-semibold tracking-tight">
              {t.passages.completeHeading}
            </h2>
            <p className="text-muted-foreground mt-0.5 text-sm">
              <bdi>
                {t.passages.score
                  .replace("{correct}", String(correct))
                  .replace("{total}", String(total))}
              </bdi>
            </p>
          </div>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {allQuestions.map((question) => (
            <span
              key={question.id}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                answers[question.id]?.correct ? "bg-success" : "bg-danger/70",
              )}
            />
          ))}
        </div>
        <span className="sr-only">{percent}%</span>

        {rewardLines.length > 0 && (
          <ul className="mt-4 flex flex-col gap-1.5">
            {rewardLines.map((line) => (
              <motion.li
                key={line}
                initial={reduced ? false : { opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={calmSpring(
                  { type: "spring", stiffness: 340, damping: 24, delay: 0.25 },
                  "celebrate",
                )}
                className="bg-primary/10 text-primary flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium"
              >
                <Trophy className="size-4 shrink-0" aria-hidden="true" />
                <bdi>{line}</bdi>
              </motion.li>
            ))}
          </ul>
        )}

        {episode && (
          <div className="border-primary/25 bg-primary/10 mt-4 rounded-xl border px-3.5 py-3">
            <p className="text-muted-foreground text-xs">
              <bdi>
                {seriesLabels(locale).episode(episode.number, episode.total)} ·{" "}
                {episode.number === episode.total
                  ? seriesLabels(locale).end
                  : seriesLabels(locale).next}
              </bdi>
            </p>
            <p className="mt-1 font-semibold" dir="auto">
              {episode.next}
            </p>
            {guess && (
              <button
                type="button"
                onClick={guess.onOpen}
                className="text-primary mt-2 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                <span dir="auto">{guess.label}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5">
          {todayNext ? (
            <PassageLinkButton
              href={todayNext.href}
              size="lg"
              className="w-full justify-between"
              trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              {todayNext.scene ? sceneStrings(locale).fromPassage : t.today.continueStory}
            </PassageLinkButton>
          ) : nextPassage ? (
            <PassageLinkButton
              href={`/learn/passages/${nextPassage.id}`}
              size="lg"
              className="w-full justify-between"
              trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              {t.passages.nextPassage}
            </PassageLinkButton>
          ) : null}
          <div className="grid grid-cols-2 gap-2.5">
            <PassageButton variant="quiet" onClick={onReadAgain}>
              {t.passages.readAgain}
            </PassageButton>
            <PassageLinkButton href="/learn/passages" variant="quiet">
              {t.passages.backToAll}
            </PassageLinkButton>
          </div>
        </div>

        {hybridMoment && (
          <div className="mt-5">
            <HybridMomentCard
              moment="B"
              passages={hybridMoment.passages}
              stories={hybridMoment.stories}
            />
          </div>
        )}

        {!signedIn && (
          <p className="text-muted-foreground mt-4 text-sm">
            <Link href="/login" className="text-primary font-medium hover:underline">
              {t.passages.signInToSave}
            </Link>
          </p>
        )}
        {saveFailed && <p className="text-danger mt-4 text-sm">{t.passages.savingFailed}</p>}
      </motion.section>

      {passage.words.length > 0 && (
        <section aria-labelledby="passage-words-heading">
          <h3 id="passage-words-heading" className="text-lg font-semibold">
            {t.passages.wordsHeading}
          </h3>
          <p className="text-muted-foreground mt-0.5 text-sm">{t.passages.wordsBody}</p>

          <motion.ul
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 grid gap-3 sm:grid-cols-2"
          >
            {passage.words.map((word) => {
              const parts = word.contextEn ? splitAroundWord(word.contextEn, word.word) : null;
              return (
                <motion.li
                  key={word.id}
                  variants={itemVariants}
                  className="border-border bg-card flex flex-col gap-1 rounded-2xl border px-4 py-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xl leading-tight font-semibold" dir="ltr" lang="en">
                      {word.word}
                    </p>
                    {word.audioUrl && (
                      <button
                        type="button"
                        onClick={() => speaker.speak(word)}
                        aria-label={`${t.passages.listenToWord}: ${word.word}`}
                        className={cn(
                          "text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:ring-ring -me-1.5 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 pointer-coarse:size-11",
                          speaker.playingId === word.id && "bg-brand-muted text-primary",
                        )}
                      >
                        {speaker.loadingId === word.id ? (
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Volume2 className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                  {meaningsAvailable && (
                    <p className="text-primary text-[0.95rem]" dir="rtl" lang="ar">
                      {word.hintAr}
                    </p>
                  )}
                  {word.contextEn && (
                    <p
                      className="text-muted-foreground mt-0.5 line-clamp-2 text-[0.8rem] leading-snug"
                      dir="ltr"
                      lang="en"
                    >
                      {parts ? (
                        <>
                          {parts[0]}
                          <span className="bg-primary/15 text-foreground rounded px-0.5 font-semibold">
                            {parts[1]}
                          </span>
                          {parts[2]}
                        </>
                      ) : (
                        word.contextEn
                      )}
                    </p>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>

          {wordsLink && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <PassageLinkButton href={wordsLink.href} variant="soft">
                {t.passages.practiceWords}
              </PassageLinkButton>
              {wordsLink.adminPreview && (
                <p className="text-muted-foreground text-xs">
                  Admin preview: this word lesson is hidden from learners.
                </p>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
