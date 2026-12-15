"use client";

import { useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { cn } from "@/lib/utils";

import { StreakCard } from "./streak-card";
import { StreakFlame } from "./streak-flame";

const DAY_CHOICES = [1, 4, 7, 30, 100];

/**
 * Admins only (Settings): opens the streak flame on demand, with any streak and an optional freeze
 * day, to try it without finishing a lesson. Writes nothing and touches no streak.
 */
export function StreakFlameTry() {
  const [days, setDays] = useState(4);
  const [frozen, setFrozen] = useState(false);
  const [open, setOpen] = useState<false | "stairs" | "card">(false);
  const [run, setRun] = useState(0);
  // Permission streakCard: the staircase is tried in the card's pink, as learners see it.
  const pink = useFeatures().rollouts.streakCard;

  return (
    <div className="border-border/60 bg-card rounded-2xl border p-5" dir="rtl">
      <div className="text-[17px] font-semibold">تجربة شعلة الدرج</div>
      <p className="text-muted-foreground mt-1 text-sm">
        للأدمن فقط. تفتح الشعلة بأي عدد أيام بدون ما تغيّر سلسلتك.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {DAY_CHOICES.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setDays(n)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm",
              days === n ? "border-transparent bg-[#e05fc4] text-white" : "border-border/70",
            )}
          >
            {n === 1 ? "أول يوم" : `${n} أيام`}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setFrozen((v) => !v)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm",
            frozen ? "border-transparent bg-[#5fb8e8] text-white" : "border-border/70",
          )}
        >
          ❄ يوم ثلج
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          setRun((r) => r + 1);
          setOpen("stairs");
        }}
        className="mt-4 h-11 w-full rounded-xl text-[15px] font-bold text-white"
        style={{
          background: pink
            ? "linear-gradient(90deg,#ff2d63,#ff3d6e,#ff6f92)"
            : "linear-gradient(90deg,#7c5cff,#e05fc4,#ff8fa3)",
        }}
      >
        جرّب الشعلة
      </button>
      <button
        type="button"
        onClick={() => {
          setRun((r) => r + 1);
          setOpen("card");
        }}
        className="mt-2 h-11 w-full rounded-xl bg-[#ff3d6e] text-[15px] font-bold text-white"
      >
        جرّب بطاقة الشعلة الوردية
      </button>
      {open === "card" && (
        <StreakCard
          key={run}
          days={days}
          frozen={frozen && days >= 3 ? 1 : 0}
          onDone={() => setOpen(false)}
        />
      )}
      {open === "stairs" && (
        <StreakFlame
          key={run}
          days={days}
          frozen={frozen && days >= 3 ? 1 : 0}
          pink={pink}
          onDone={() => setOpen(false)}
        />
      )}
    </div>
  );
}
