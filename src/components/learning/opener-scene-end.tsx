"use client";

import { useRouter } from "next/navigation";
import { Fragment } from "react";

import { LessonIllustration } from "@/components/learning/lesson-illustration";
import { useLocale } from "@/components/providers/locale-provider";
import { SERIES_INTRO_SEEN_KEY } from "@/components/passages/series-intro";
import {
  OPENER_SCENE_SERIES,
  openerSceneCopy,
  openerSceneDir,
  type OpenerSceneId,
  type OpenerSceneTier,
} from "@/lib/opener/scenes";
import { SERIES_ART } from "@/lib/passages/series-art";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import type { Sentence } from "@/types/content";

/** Episode 1's title, as on the passage row (the series map names the episode, not its text). */
const EPISODE_ONE_TITLE: Record<OpenerSceneTier, string> = {
  beginner: "Open on Your First Day",
  intermediate: "The Road Is Closed",
  advanced: "Whoever Opens the Door",
};

/** «You»/«you» picked out of a sentence, so the story reads as the visitor's own. */
function tintYou(text: string) {
  return text.split(/\b(you)\b/i).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-[#aeb4ff]">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/**
 * The finish of «مشهدك» (permission openerScenes): the visitor's whole story with «You» tinted, that
 * these are the first four sentences they wrote in English, and today's episode of their level's
 * series (episode 1, free) with «ابدأ حلقة اليوم». The series pop-up («قصة تشدّك…») is marked seen on
 * the way, so the episode opens straight onto its text.
 */
export function OpenerSceneEnd({
  scene,
  tier,
  image,
  sentences,
  words,
  accuracy,
}: {
  scene: OpenerSceneId;
  tier: OpenerSceneTier;
  image: string;
  sentences: readonly Sentence[];
  words: number;
  accuracy: number;
}) {
  const { locale } = useLocale();
  const dir = openerSceneDir(locale);
  const copy = openerSceneCopy(locale);
  const router = useRouter();
  const target = OPENER_SCENE_SERIES[tier];
  const series = PASSAGE_SERIES.find((entry) => entry.id === target.seriesId);
  const tag = `${copy.tag} · ${copy.place[scene]}`;

  function startEpisode() {
    try {
      window.localStorage.setItem(SERIES_INTRO_SEEN_KEY, "1");
    } catch {
      // Storage that cannot be written: the pop-up may show once, nothing else changes.
    }
    router.push(`/learn/passages/${target.passageId}`);
  }

  return (
    <div className="grid flex-1 gap-4 lg:h-full lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:items-stretch">
      <div className="relative max-lg:hidden lg:h-full">
        <LessonIllustration mode="normal" lessonId={scene} title={tag} illustrationUrl={image} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(0deg,#000a,#0000_40%)]"
        />
        <span
          dir={dir}
          className="absolute bottom-[22px] left-[22px] text-lg font-semibold text-white"
        >
          {tag}
        </span>
      </div>

      <div className="flex flex-col px-6 pt-4 pb-8 lg:overflow-y-auto lg:px-16 lg:pt-5">
        <div className="flex gap-1.5" dir="ltr" aria-hidden="true">
          {sentences.map((sentence) => (
            <i key={sentence.id} className="block h-1 flex-1 rounded bg-[#6e78f0]" />
          ))}
        </div>

        <p
          dir="ltr"
          className="mt-6 text-[20px] leading-[1.6] font-semibold text-[#e7e7ea] lg:mt-10 lg:text-[36px] lg:leading-[1.5]"
        >
          {sentences.map((sentence, index) => (
            <Fragment key={sentence.id}>
              {index > 0 && " "}
              {tintYou(sentence.en.trim().replace(/[.!?]*$/, "."))}
            </Fragment>
          ))}
        </p>

        <div dir={dir} className="text-start">
          <p className="mt-6 text-[21px] leading-[1.5] font-bold text-white lg:mt-8 lg:text-[30px]">
            {copy.firstFour}
          </p>
          <p className="mt-1.5 text-[14px] text-[#9a9ba1] lg:mt-2 lg:text-[17px]">
            {copy.stats(words, Math.round(accuracy * 100))}
          </p>
          <p className="mt-6 text-[17px] font-semibold text-[#d6d6da] lg:mt-8 lg:text-[21px]">
            {copy.begun}
          </p>
        </div>

        <button
          type="button"
          onClick={startEpisode}
          dir={dir}
          className="mt-3 flex h-24 items-center gap-3.5 rounded-2xl border border-[#3a2a30] bg-[#120d13] p-2.5 text-start transition-transform active:scale-[0.99] lg:h-[130px] lg:w-[560px]"
        >
          <span className="block h-[76px] w-[58px] shrink-0 overflow-hidden rounded-[10px] lg:h-[108px] lg:w-[82px]">
            <svg
              viewBox="0 0 200 300"
              preserveAspectRatio="xMidYMid slice"
              className="block size-full"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: SERIES_ART[target.seriesId] ?? "" }}
            />
          </span>
          <span className="block text-[16px] text-[#e9dfd3] lg:text-[21px]">
            <b
              dir="ltr"
              className="mb-1 block text-[0.7em] tracking-[0.18em] text-[#e9c9cb] uppercase"
              style={{ textAlign: dir === "rtl" ? "right" : "left" }}
            >
              {series?.title.en ?? ""}
            </b>
            <span dir="ltr" className="block">
              {EPISODE_ONE_TITLE[tier]}
            </span>
            <small className="mt-[3px] block text-[0.8em] text-[#b9a7aa]">{copy.episodeOne}</small>
          </span>
        </button>

        <div
          className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-10"
          dir={dir}
        >
          <button
            type="button"
            onClick={startEpisode}
            className="flex h-[52px] items-center justify-center rounded-[14px] bg-[#f3eee6] text-[17px] font-bold text-[#111] transition-transform active:scale-[0.98] lg:h-[58px] lg:w-[380px] lg:text-[19px]"
          >
            {copy.start}
          </button>
          <button
            type="button"
            onClick={() => router.push("/learn")}
            className="text-center text-[15px] text-[#8b8b92] hover:text-[#b9b9bf] lg:text-[18px]"
          >
            {copy.later}
          </button>
        </div>
      </div>
    </div>
  );
}
