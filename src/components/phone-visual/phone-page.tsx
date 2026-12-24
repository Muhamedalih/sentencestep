import { cache, type ReactNode } from "react";
import { headers } from "next/headers";

import { looksLikePhone } from "@/lib/phone-visual/device";

import { ScreenHalf } from "./screen-half";

/** Which half this request most likely shows: only a guess, for what the server draws first or sends lighter. */
export const guessHalf = cache(async () =>
  looksLikePhone((await headers()).get("user-agent")) ? "phone" : "wide",
);

/** A section's page with the phone's own look under 768px (permission phoneVisual) and `wide` above it. */
export async function PhonePage({ phone, wide }: { phone: ReactNode; wide: ReactNode }) {
  const guess = await guessHalf();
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
