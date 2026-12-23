import type { ReactNode } from "react";
import { headers } from "next/headers";

import { looksLikePhone } from "@/lib/phone-visual/device";

import { ScreenHalf } from "./screen-half";

/** A section's page with the phone's own look under 768px (permission phoneVisual) and `wide` above it. */
export async function PhonePage({ phone, wide }: { phone: ReactNode; wide: ReactNode }) {
  const guess = looksLikePhone((await headers()).get("user-agent")) ? "phone" : "wide";
  return (
    <>
      <ScreenHalf half="phone" guess={guess}>
        {phone}
      </ScreenHalf>
      <ScreenHalf half="wide" guess={guess}>
        {wide}
      </ScreenHalf>
    </>
  );
}
