"use client";

import { useEffect } from "react";

/** Starts the speed report of an Admin's phone (see lib/phone-visual/speed-report.ts). Draws nothing; its code is loaded by that phone alone. Temporary. */
export function SpeedProbe({ admin, look }: { admin: boolean; look: boolean }) {
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767.98px)").matches || navigator.maxTouchPoints === 0)
      return;
    void import("@/lib/phone-visual/speed-probe")
      .then((probe) => probe.startSpeedProbe({ admin, look }))
      .catch(() => undefined);
  }, [admin, look]);
  return null;
}
