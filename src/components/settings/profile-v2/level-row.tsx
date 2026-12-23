"use client";

import { useState, useTransition, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Check, ChevronRight, X } from "lucide-react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLevelTestOpen } from "@/components/level-test/level-test-host";
import { useOwnTier } from "@/components/level-test/use-own-tier";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrTierCode, tierLabel, tierSupportLabel, type Difficulty } from "@/lib/levels";
import { FIVE_LEVELS, fiveLevel } from "@/lib/level-test/levels";
import { STARTING_LEVEL_TIERS } from "@/lib/progress/starting-level";
import { updateStartingLevelAction } from "@/lib/supabase/profile-actions";
import { cn } from "@/lib/utils";

import { PROFILE_LOOK, profileV2Strings } from "./strings";

const LevelChooser = dynamic(() => import("@/components/level-test/level-chooser"), { ssr: false });

/**
 * The Profile's «مستوى الإنجليزية» row for a learner of English: the level they chose (the same
 * profiles.starting_level that decides Home's next lesson), its CEFR code and one dot per level. A tap
 * opens a sheet with the three levels; a pick is saved at once and the sheet closes.
 */
export function LevelRow({
  startingLevel,
  learning,
  trigger,
}: {
  /** profiles.starting_level: null or 0 = not chosen, 1–3 = Beginner, Intermediate, Advanced. */
  startingLevel: number | null;
  /** The language being learned, in the interface language ("الإنجليزية"). */
  learning: string;
  /** Draws its own row in place of the button (the phone page of permission phoneVisual); it is handed what opens the choice, and the level's name and code. */
  trigger?: (open: () => void, value: string) => ReactNode;
}) {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState(startingLevel);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  // Permission levelTest: the five levels, chosen on their own cards.
  const five = useLevelTestOpen();
  const own = useOwnTier(startingLevel);
  const ownLevel = five && own.tier ? fiveLevel(own.tier) : null;

  const tier = STARTING_LEVEL_TIERS.find(
    (item) => item.level === (ownLevel ? ownLevel.startingLevel : chosen),
  );
  const nameOf = (difficulty: Difficulty) =>
    locale ? tierSupportLabel(difficulty, locale) : tierLabel(difficulty).label;

  function pick(level: number) {
    const before = chosen;
    setChosen(level);
    setError(null);
    startTransition(async () => {
      const data = new FormData();
      data.set("startingLevel", String(level));
      // A dropped connection throws instead of returning an error: treat both the same.
      const result = await updateStartingLevelAction(null, data).catch(() => ({ error: "failed" }));
      if (result.error) {
        setChosen(before);
        setError(s.levelSaveError);
        return;
      }
      window.setTimeout(() => setOpen(false), 350);
    });
  }

  return (
    <>
      {trigger ? (
        trigger(
          () => setOpen(true),
          tier
            ? `${nameOf(tier.difficulty)} · ${ownLevel ? ownLevel.cefr : cefrTierCode(tier.difficulty)}`
            : s.levelChoose,
        )
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mx-2 -my-1 flex cursor-pointer items-center gap-3 rounded-[10px] px-2 py-1 text-left transition-colors hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))] focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:outline-none"
        >
          {tier ? (
            <>
              <span className="text-[15px] font-bold" style={{ color: PROFILE_LOOK.green }}>
                {nameOf(tier.difficulty)}
              </span>
              <span
                className="text-[13.5px] font-semibold opacity-80"
                style={{ color: PROFILE_LOOK.green }}
                dir="ltr"
              >
                {ownLevel ? ownLevel.cefr : cefrTierCode(tier.difficulty)}
              </span>
              <span className="flex items-center gap-[3px]" aria-hidden="true">
                {(ownLevel ? FIVE_LEVELS.map((item) => item.n) : [1, 2, 3]).map((n) => (
                  <span
                    key={n}
                    className="h-[7px] w-[11px] rounded-full"
                    style={{
                      background:
                        n <= (ownLevel ? ownLevel.n : tier.level)
                          ? PROFILE_LOOK.green
                          : PROFILE_LOOK.dotOff,
                    }}
                  />
                ))}
              </span>
            </>
          ) : (
            <span className="text-[15px] font-bold" style={{ color: PROFILE_LOOK.blue }} dir="auto">
              {s.levelChoose}
            </span>
          )}
          <ChevronRight
            className="size-4 shrink-0"
            style={{ color: PROFILE_LOOK.mute }}
            aria-hidden="true"
          />
        </button>
      )}

      {five && own.failed && (
        <p role="alert" className="text-[13px] text-[#f05252]" dir="auto">
          {s.levelSaveError}
        </p>
      )}
      {five && open && (
        <LevelChooser
          chosen={own.tier}
          onCancel={() => setOpen(false)}
          onDone={(next) => {
            setOpen(false);
            void own.pick(next);
          }}
        />
      )}

      {!five && open && (
        <div
          className="fixed inset-0 z-[85] flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label={s.levelSheetHeading.replace("{lang}", learning)}
        >
          <LockBodyScroll />
          <button
            type="button"
            aria-label={s.cancel}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <div
            dir="ltr"
            className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] px-5 pt-3 pb-[30px]"
            style={{ background: PROFILE_LOOK.sheet, color: PROFILE_LOOK.ink }}
          >
            <div
              className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[color:var(--lu-grab,rgba(255,255,255,0.2))]"
              aria-hidden="true"
            />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[20px] font-bold" dir="auto">
                {s.levelSheetHeading.replace("{lang}", learning)}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={s.cancel}
                className="grid size-9 cursor-pointer place-items-center rounded-full"
                style={{ background: PROFILE_LOOK.field }}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div role="radiogroup" className="flex flex-col gap-2.5">
              {STARTING_LEVEL_TIERS.map((item, index) => {
                const selected = item.level === chosen;
                return (
                  <button
                    key={item.level}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => pick(item.level)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-transform active:scale-[0.99]",
                      selected && "outline-2 outline-[#4f8ef7]",
                    )}
                    style={{ background: PROFILE_LOOK.field }}
                  >
                    <span className="min-w-0 flex-1" dir="auto">
                      <b className="block text-[16.5px]">
                        {nameOf(item.difficulty)} ·{" "}
                        <span dir="ltr">{cefrTierCode(item.difficulty)}</span>
                      </b>
                      <span className="text-[13.5px]" style={{ color: PROFILE_LOOK.mute }}>
                        {s.levelHints[index]}
                      </span>
                    </span>
                    <span
                      className="grid size-6 shrink-0 place-items-center rounded-full border-2"
                      style={
                        selected
                          ? { background: PROFILE_LOOK.blue, borderColor: PROFILE_LOOK.blue }
                          : { borderColor: "var(--lu-dim,#4a4a4e)" }
                      }
                    >
                      {selected && (
                        <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {error && (
              <p role="alert" className="mt-2 text-left text-[14px] text-[#f05252]" dir="auto">
                {error}
              </p>
            )}
            <p
              className="mt-1.5 text-left text-[13px] leading-relaxed"
              style={{ color: PROFILE_LOOK.mute }}
              dir="auto"
            >
              {s.levelSheetNote}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
