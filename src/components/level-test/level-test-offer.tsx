"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useCoreProgress } from "@/components/core-1000/use-core-progress";

import { LevelTestHost, useLevelTestOpen } from "./level-test-host";

/** The level test offered once on the first visit to the words page (permission levelTest). */
export function LevelTestOffer({ startingLevel }: { startingLevel: number | null }) {
  const open = useLevelTestOpen();
  const router = useRouter();
  const progress = useCoreProgress();
  const { isLoaded, local } = progress;
  const [shown, setShown] = useState(false);
  const offer = open && isLoaded && !local.offeredTest;
  useEffect(() => {
    if (offer) setShown(true);
  }, [offer]);
  if (!shown) return null;
  return (
    <LevelTestHost
      startingLevel={startingLevel}
      progress={progress}
      onClose={(passed) => {
        setShown(false);
        if (passed !== null) router.push("/learn/word-lists/core");
      }}
    />
  );
}
