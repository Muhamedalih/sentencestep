"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLevelTestOpen } from "@/components/level-test/level-test-host";
import { useOwnTier } from "@/components/level-test/use-own-tier";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrTierCode, tierSupportLabel } from "@/lib/levels";
import { FIVE_LEVELS } from "@/lib/level-test/levels";
import { LEVEL_TEXTS } from "@/lib/level-test/texts";
import { profileV2Strings } from "@/components/settings/profile-v2/strings";
import { STARTING_LEVEL_TIERS } from "@/lib/progress/starting-level";
import { cn } from "@/lib/utils";
import { updateStartingLevelAction } from "@/lib/supabase/profile-actions";
import type { ProfileActionState } from "@/lib/supabase/profile-actions";

const initialState: ProfileActionState = {};

/** Lets a learner change their StartingLevelOnboarding choice later — same profiles.starting_level column, same 1/2/3 tier mapping (see STARTING_LEVEL_TIERS). Reflects the DB value, not local optimistic state, since this only ever affects a not-yet-started learner's next recommendation. */
export function StartingLevelForm({ startingLevel }: { startingLevel: number | null }) {
  const [state, formAction, pending] = useActionState(updateStartingLevelAction, initialState);
  const { t, locale } = useLocale();
  // The "cefrLevels" permission: each level shows its CEFR code (A1–A2 / B1 / B2).
  const { rollouts } = useFeatures();
  // Permission levelTest: the five levels, each said in what the learner can do.
  const five = useLevelTestOpen();
  const own = useOwnTier(startingLevel);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{t.settings.startingLevelHeading}</CardTitle>
        <CardDescription>{t.settings.startingLevelSubtitle}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {!startingLevel && (
          <p className="text-muted-foreground text-sm">{t.settings.startingLevelNotChosen}</p>
        )}

        {five && (
          <div role="radiogroup" className="flex flex-col gap-2" dir="rtl">
            {FIVE_LEVELS.map(({ n, cefr }) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={own.tier === n}
                onClick={() => void own.pick(n)}
                className={cn(
                  "border-border flex items-center gap-3 rounded-lg border px-4 py-2.5 text-start text-sm transition-colors",
                  own.tier === n ? "border-primary bg-brand-muted" : "hover:bg-muted",
                )}
              >
                <span className="min-w-0 flex-1">
                  <b className="block font-medium">{LEVEL_TEXTS[n].title}</b>
                  <span className="text-muted-foreground text-xs">{LEVEL_TEXTS[n].can}</span>
                </span>
                <span dir="ltr" className="text-muted-foreground text-xs tabular-nums">
                  {cefr}
                </span>
                {own.tier === n && (
                  <Check className="text-primary size-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            ))}
            {own.failed && (
              <p role="alert" className="text-danger text-sm">
                {profileV2Strings(locale).levelSaveError}
              </p>
            )}
          </div>
        )}
        <div className={cn("flex flex-wrap gap-2", five && "hidden")}>
          {STARTING_LEVEL_TIERS.map(({ difficulty, level }) => {
            const isSelected = startingLevel === level;
            return (
              <form key={difficulty} action={formAction}>
                <input type="hidden" name="startingLevel" value={level} />
                <button
                  type="submit"
                  disabled={pending}
                  aria-pressed={isSelected}
                  className={cn(
                    "border-border inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50",
                    isSelected ? "border-primary bg-brand-muted text-primary" : "hover:bg-muted",
                  )}
                >
                  {isSelected && <Check className="size-4" aria-hidden="true" />}
                  {locale ? tierSupportLabel(difficulty, locale) : ""}
                  {rollouts.cefrLevels && (
                    <span dir="ltr" className="text-muted-foreground text-xs tabular-nums">
                      {cefrTierCode(difficulty)}
                    </span>
                  )}
                </button>
              </form>
            );
          })}
        </div>

        {state?.error && (
          <p role="alert" className="text-danger text-sm">
            {state.error}
          </p>
        )}
        {state?.success && <p className="text-success text-sm">{state.success}</p>}
      </CardContent>
    </Card>
  );
}
