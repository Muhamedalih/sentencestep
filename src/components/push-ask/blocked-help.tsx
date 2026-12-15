"use client";

import { useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import styles from "@/components/push-ask/push-ask.module.css";
import type { PushAskStrings } from "@/lib/push/ask-strings";
import { cn } from "@/lib/utils";

/**
 * For a learner whose browser blocks this site's notifications (the site may not ask again): one quiet
 * line, opening to the three steps that turn them back on. `tone` night: the series' night stage.
 */
export function BlockedHelp({
  strings,
  open: startOpen = false,
  tone = "site",
}: {
  strings: PushAskStrings;
  open?: boolean;
  tone?: "site" | "night";
}) {
  const [open, setOpen] = useState(startOpen);
  const muted = tone === "night" ? "text-[#9b98b4]" : "text-muted-foreground";
  // Permission streakCard: the bell and its buttons in the streak card's pink.
  const pinkBell = useFeatures().rollouts.streakCard;
  return (
    <div className={cn(styles.sunset, pinkBell && styles.pink, "mt-3 text-start")}>
      <p className={cn("text-[12.5px]", muted)}>
        <span dir="auto">{strings.blockedTitle}</span>
        {!open && (
          <>
            {" · "}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="font-medium underline underline-offset-4"
            >
              <span dir="auto">{strings.blockedHow}</span>
            </button>
          </>
        )}
      </p>
      {open && (
        <ol className={cn(styles.steps, muted)}>
          {strings.blockedSteps.map((step) => (
            <li key={step}>
              <span dir="auto">{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
