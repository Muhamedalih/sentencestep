"use client";

import { useCountUp } from "@/components/home-cards/use-count-up";
import { useFeatures } from "@/components/providers/feature-provider";

/**
 * A finish screen's big number (permission microMotion, 03 number counter): it counts up from 0 to
 * its value as the screen appears, an ease-out of 850 ms, with tabular figures so its width holds
 * still. Without the permission, or for a device set to Reduce motion, it is simply the number.
 */
export function CountUpNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const on = useFeatures().rollouts.microMotion;
  const shown = useCountUp(value, on, 850);
  return (
    <>
      {on ? shown : value}
      {suffix}
    </>
  );
}
