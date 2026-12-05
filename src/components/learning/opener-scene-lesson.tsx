"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps } from "react";

import { Logo } from "@/components/layout/logo";
import { LessonSession } from "@/components/learning/lesson-session";
import { useLocale } from "@/components/providers/locale-provider";
import { rememberSkippedOpener } from "@/hooks/use-skipped-openers";
import { trackOpenerStepAction } from "@/lib/analytics/track-actions";
import {
  OPENER_SCENE_COOKIE,
  OPENER_SCENE_IDS,
  OPENER_SCENE_IMAGES,
  openerSceneCopy,
  openerSceneDir,
  type OpenerSceneId,
  type OpenerSceneTier,
} from "@/lib/opener/scenes";
import { clearLessonResume } from "@/lib/progress/lesson-resume";
import { cn } from "@/lib/utils";
import type { LearningMode, Sentence } from "@/types/content";

/**
 * «مشهدك» (permission openerScenes): the opening lesson starts with four photo cards; the tap (or a
 * key, 1–4, on a laptop) picks the scene and starts the lesson at once with that scene's story in
 * place of the lesson's sentences. The pick is kept for the browser session (a cookie) so a reload
 * resumes the same story, and recorded (OPENER_STEP, step scene).
 */
export function OpenerSceneLesson({
  scenes,
  tier,
  initialScene,
  ...session
}: ComponentProps<typeof LessonSession> & {
  scenes: Record<OpenerSceneId, Sentence[]>;
  tier: OpenerSceneTier;
  initialScene: OpenerSceneId | null;
}) {
  const [picked, setPicked] = useState<OpenerSceneId | null>(initialScene);

  function pick(scene: OpenerSceneId) {
    if (picked) return;
    document.cookie = `${OPENER_SCENE_COOKIE}=${scene}; path=/; SameSite=Lax`;
    trackOpenerStepAction(
      "scene",
      "scene",
      session.unit.id,
      OPENER_SCENE_IDS.indexOf(scene) + 1,
    ).catch((error: unknown) => console.error("[analytics] trackOpenerStepAction failed", error));
    setPicked(scene);
  }

  if (!picked) {
    return (
      <ScenePicker
        scenes={scenes}
        lessonId={session.unit.id}
        mode={session.unit.mode}
        showSkip={session.openerSkip === true}
        onPick={pick}
      />
    );
  }
  return (
    <LessonSession
      {...session}
      key={picked}
      unit={{ ...session.unit, sentences: scenes[picked] }}
      openerVariant="scene"
      openerScene={{ id: picked, tier, image: OPENER_SCENE_IMAGES[picked] }}
      startTapped
    />
  );
}

function ScenePicker({
  scenes,
  lessonId,
  mode,
  showSkip,
  onPick,
}: {
  scenes: Record<OpenerSceneId, Sentence[]>;
  lessonId: string;
  mode: LearningMode;
  showSkip: boolean;
  onPick: (scene: OpenerSceneId) => void;
}) {
  const { t, locale } = useLocale();
  const dir = openerSceneDir(locale);
  const copy = openerSceneCopy(locale);
  const router = useRouter();
  const skippedRef = useRef(false);

  // A laptop's keys 1–4 pick the scene in the order the cards are read.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const index = ["1", "2", "3", "4"].indexOf(event.key);
      const scene = OPENER_SCENE_IDS[index];
      if (scene) onPick(scene);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPick]);

  function skip() {
    if (skippedRef.current) return;
    skippedRef.current = true;
    trackOpenerStepAction("skipped", "scene", lessonId, 1).catch(() => {});
    rememberSkippedOpener(lessonId);
    clearLessonResume(mode, lessonId);
    router.push("/learn");
  }

  return (
    <div className="bg-background flex min-h-full flex-col">
      <h1 className="sr-only">{copy.question}</h1>
      <div className="flex shrink-0 items-center justify-between px-3 pt-2.5 pb-2">
        <Link href="/learn" aria-label={t.marketing.dashboardLinkAriaLabel} className="flex">
          <Logo size="sm" />
        </Link>
        {showSkip && (
          <button
            type="button"
            onClick={skip}
            dir="auto"
            className="text-muted-foreground hover:text-foreground -my-[7px] flex h-10 items-center rounded-full px-4 text-[15px] whitespace-nowrap transition-colors lg:mr-[18px] lg:text-base"
          >
            {t.lesson.skipOpener}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-6 pt-8 pb-8 lg:px-10 lg:pt-12">
        <div dir={dir} className="text-start lg:text-center">
          <p className="text-[27px] leading-[1.4] font-bold text-white lg:text-[46px]">
            {copy.question}
          </p>
          <p className="mt-2 text-[15px] text-[#9a9ba1] lg:text-[20px]">{copy.sub}</p>
        </div>

        <div
          dir={dir}
          className="mx-auto mt-8 grid w-full max-w-[1200px] grid-cols-2 gap-2.5 lg:mt-12 lg:grid-cols-4 lg:gap-[18px]"
        >
          {OPENER_SCENE_IDS.map((scene, index) => (
            <button
              key={scene}
              type="button"
              onClick={() => onPick(scene)}
              aria-keyshortcuts={String(index + 1)}
              className={cn(
                "group relative h-[228px] overflow-hidden rounded-[18px] border border-[#ffffff14] bg-cover bg-center text-start outline-none lg:h-[400px]",
                "transition-transform duration-150 active:scale-[0.98] lg:hover:-translate-y-0.5",
                "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white",
              )}
              style={{ backgroundImage: `url(${OPENER_SCENE_IMAGES[scene]})` }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,#0000_35%,#000000d9_100%)]"
              />
              <span className="absolute inset-x-3.5 bottom-3 z-[2] block text-[18px] font-bold text-white lg:inset-x-5 lg:bottom-[18px] lg:text-[26px]">
                {copy.place[scene]}
                <small
                  dir="ltr"
                  className="mt-[3px] block text-[12px] font-normal text-[#c9c9ce] lg:text-[16px]"
                  style={{ textAlign: dir === "rtl" ? "right" : "left" }}
                >
                  {scenes[scene][0]?.en}.
                </small>
              </span>
            </button>
          ))}
        </div>

        <p
          dir={dir}
          className="mt-6 text-center text-[14px] text-[#8b8b92] lg:mt-10 lg:text-[17px]"
        >
          {copy.meta}
          <span className="max-lg:hidden"> · {copy.keys}</span>
        </p>
      </div>
    </div>
  );
}
