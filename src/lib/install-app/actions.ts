"use server";

import { track } from "@/lib/analytics/track";
import { INSTALL_PLATFORMS, INSTALL_RESULTS } from "@/lib/install-app/platform";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * One row per step of the install invite (permission installApp): shown, dragged, clicked,
 * dismissed, accepted / declined and installed, with the platform. Re-validated here; anything else
 * is ignored. Signed-in learners only. Never throws.
 */
export async function trackInstallPromptAction(result: string, platform: string): Promise<void> {
  try {
    const knownResult = INSTALL_RESULTS.find((r) => r === result);
    const knownPlatform = INSTALL_PLATFORMS.find((p) => p === platform);
    if (!knownResult || !knownPlatform) return;
    const user = await getCurrentUser();
    if (!user) return;
    await track(
      {
        name: "INSTALL_PROMPT",
        category: "ENGAGEMENT",
        properties: { result: knownResult, platform: knownPlatform },
      },
      user.id,
    );
  } catch (error) {
    console.error("[install-app] trackInstallPromptAction failed", error);
  }
}
