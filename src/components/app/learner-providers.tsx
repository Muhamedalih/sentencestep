import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";

import { BlackFridayHost } from "@/components/billing/black-friday-host";
import { EgyptViewChip } from "@/components/billing/egypt-view-chip";
import { SubscribePopupV2Host } from "@/components/billing/subscribe-popup-v2-host";
import { SubscribeReminderHost } from "@/components/billing/subscribe-reminder-host";
import { UpgradeModalHost } from "@/components/billing/upgrade-modal-host";
import { AuthUserProvider } from "@/components/providers/auth-user-provider";
import { StreakFlameGate } from "@/components/streak-flame/streak-flame-gate";
import { InstallAppCapture } from "@/components/install-app/install-app-capture";
import { InstallEntryHost } from "@/components/install-app/install-entry-host";
import { EvenBackgroundStyle } from "@/components/layout/even-background-style";
import { GoldStarsStyle } from "@/components/layout/gold-stars-style";
import { IrisStyle } from "@/components/layout/iris-style";
import { LightUiStyle } from "@/components/layout/light-ui-style";
import { SparkStyle } from "@/components/layout/spark-style";
import { SpeedProbe } from "@/components/phone-visual/speed-probe";
import { PhoneVisualStyle } from "@/components/phone-visual/style";
import { AppleFeelStyle } from "@/components/layout/apple-feel-style";
import { MicroMotionStyle } from "@/components/layout/micro-motion-style";
import { TabGlide } from "@/components/app/tab-glide";
import { FeatureProvider } from "@/components/providers/feature-provider";
import { LessonCompletionThemeProvider } from "@/components/providers/lesson-completion-theme-provider";
import { LessonFontSettingsProvider } from "@/components/providers/lesson-font-settings-provider";
import { PronunciationSettingsProvider } from "@/components/providers/pronunciation-settings-provider";
import { TypingSoundSettingsProvider } from "@/components/providers/typing-sound-settings-provider";
import { VoiceSettingsProvider } from "@/components/providers/voice-settings-provider";
import { isAdmin } from "@/lib/admin/access";
import { buildLessonColorCss } from "@/lib/admin/lesson-color-settings";
import { getLessonColorSettings } from "@/lib/admin/lesson-color-settings-queries";
import { getLessonCompletionTheme } from "@/lib/admin/lesson-completion-theme-queries";
import { getLessonFontSettings } from "@/lib/admin/lesson-font-queries";
import { getTypingSoundSettings } from "@/lib/admin/typing-sound-queries";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getVoiceSettings } from "@/lib/admin/voice-queries";
import { blackFridayRunning } from "@/lib/billing/black-friday";
import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";
import { subscribeReminderOpen } from "@/lib/billing/subscribe-reminder";
import { upgradeModalForViewer } from "@/lib/billing/upgrade-modal-audience";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { SPEED_COOKIE } from "@/lib/phone-visual/speed-report";
import { speedSealed } from "@/lib/phone-visual/speed-seal";
import { getCurrentUser } from "@/lib/supabase/auth";
import { TierClaim } from "@/components/level-test/tier-claim";

/**
 * Everything a learner screen needs around it: the context providers (auth id,
 * features, voice settings, typing sound settings, fonts, the completion theme,
 * pronunciation speed and Shift-replay) and the colour overrides an admin
 * tuned. Never dashboard chrome.
 *
 * It is shared by /learn/* (learn/layout.tsx) and by the admin previews
 * (admin/(preview)/layout.tsx), so an admin previewing a draft lesson, section
 * or word group sees exactly what a learner sees — the same colours, fonts,
 * sounds and Shift replay — and not a look-alike rendered without them.
 * `asGuest` is for the previews: nothing in them is tied to the admin's own
 * account (they already skip every write; this keeps them from even knowing who
 * is looking).
 */
export async function LearnerProviders({
  children,
  asGuest = false,
}: {
  children: ReactNode;
  asGuest?: boolean;
}) {
  const [
    user,
    voiceSettings,
    typingSoundSettings,
    lessonCompletionTheme,
    lessonColorSettings,
    lessonFontSettings,
    features,
  ] = await Promise.all([
    asGuest ? Promise.resolve(null) : getCurrentUser(),
    getVoiceSettings(),
    getTypingSoundSettings(),
    getLessonCompletionTheme(),
    getLessonColorSettings(),
    getLessonFontSettings(),
    getEffectiveFeatures(),
  ]);
  const lessonColorCss = buildLessonColorCss(lessonColorSettings);
  // Not in Egypt (see upgradeModalForCountry): without the host a locked card and a plans link are plain links again.
  const viewer = asGuest ? null : await resolveViewerCountry(await headers());
  const upgradePopup = viewer !== null && upgradeModalForViewer(viewer.country, viewer.view);
  const blackFridayOn = features.rollouts.blackFriday && blackFridayRunning(new Date());
  // The subscribe reminder: not in Egypt (an admin's Egypt view counts as Egypt) and not while Black Friday runs.
  // The redesigned one (permission subscribePopupV2) opens in Egypt too, with a row about Vodafone Cash.
  const subscribeReminder =
    viewer !== null &&
    subscribeReminderOpen(
      features.rollouts.subscribeReminder,
      viewer.view ? EGYPT_COUNTRY : viewer.country,
      blackFridayOn,
      features.rollouts.subscribePopupV2,
    );

  // Temporary: the speed report of an Admin's phone, and of an ordinary account opened on it (speed-report.ts).
  const admin = user !== null && (await isAdmin().catch(() => false));
  const measured =
    user !== null &&
    (admin ||
      speedSealed(
        (await cookies()).get(SPEED_COOKIE)?.value,
        Date.now(),
        process.env.SUPABASE_SERVICE_ROLE_KEY,
      ));

  return (
    <>
      {/* Next.js hoists <link> tags rendered anywhere in the tree into the
          document <head> — this doesn't need to live in the root layout.
          Pronunciation audio is served from Supabase Storage, a different
          origin than the app itself; without this, the very first clip a
          learner hears pays a full cold DNS+TCP+TLS handshake to that
          origin on top of the download itself (measured: ~670ms from
          play() to audible for an already-resolved URL, on a fresh
          connection). Preconnecting while the rest of the page is still
          loading overlaps that handshake with work already happening, so
          by the time any PronunciationButton actually requests a clip only
          the GET itself remains. */}
      {process.env.NEXT_PUBLIC_SUPABASE_URL && (
        <link
          rel="preconnect"
          href={process.env.NEXT_PUBLIC_SUPABASE_URL}
          crossOrigin="anonymous"
        />
      )}
      {/* Admin -> Color Settings overrides (see lesson-color-settings.ts) —
          only the roles an admin has actually changed get declared here, so
          an unconfigured project falls straight through to globals.css's own
          .lesson-shell defaults. Scoped to the .lesson-shell class only
          (never :root), so this can't recolor the dashboard or marketing
          pages, and applying it here (not per-route) means a color change
          takes effect for every learner on next load — no rebuild/redeploy
          needed. */}
      {lessonColorCss && <style>{lessonColorCss}</style>}
      {features.rollouts.evenBackground && <EvenBackgroundStyle />}
      {features.rollouts.lightUi && <LightUiStyle />}
      {features.rollouts.appleFeel && <AppleFeelStyle />}
      {features.rollouts.microMotion && <MicroMotionStyle />}
      {/* After LightUiStyle: the iris palette replaces lightUi's light tile colours. */}
      {features.rollouts.irisTheme && <IrisStyle />}
      {/* After IrisStyle: the stars take back their gold. */}
      {features.rollouts.goldStars && <GoldStarsStyle />}
      {/* After GoldStarsStyle: the spark identity's pink accent and logo. */}
      {features.rollouts.sparkIdentity && <SparkStyle />}
      {/* The phone look of the 2026-12-23 mock-up: Cairo for Arabic text, and two text-direction fixes. */}
      {features.rollouts.phoneVisual && (
        <PhoneVisualStyle laptop={features.rollouts.laptopVisual} />
      )}
      <AuthUserProvider
        userId={user?.id ?? null}
        coreLevel={user?.coreLevel ?? null}
        coreFree={user?.coreFree ?? null}
        tier={user?.fiveLevel ?? null}
        test={user?.levelTest ?? null}
        road={user?.wordsRoad ?? null}
      >
        <FeatureProvider features={features}>
          <VoiceSettingsProvider settings={voiceSettings}>
            <TypingSoundSettingsProvider settings={typingSoundSettings}>
              <LessonFontSettingsProvider settings={lessonFontSettings}>
                <LessonCompletionThemeProvider theme={lessonCompletionTheme}>
                  <PronunciationSettingsProvider>
                    {children}
                    {/* Permission microMotion: the phone tab switches slide their highlight. */}
                    {features.rollouts.microMotion && <TabGlide />}
                    {/* The upgrade pop-up (permission upgradeModal): listens for presses on locked cards and plans links. */}
                    {upgradePopup && <UpgradeModalHost />}
                    {/* Black Friday (permission blackFriday): the sale pop-up, only while the sale runs. */}
                    {!asGuest && blackFridayOn && <BlackFridayHost />}
                    {/* The subscribe reminder (permission subscribeReminder): the same pop-up at normal prices. */}
                    {subscribeReminder &&
                      (features.rollouts.subscribePopupV2 ? (
                        <SubscribePopupV2Host />
                      ) : (
                        <SubscribeReminderHost />
                      ))}
                    {viewer?.view && <EgyptViewChip view={viewer.view} />}
                    {/* The streak flame (permission streakFlame): today's first finish lights a step of the stairs. */}
                    {!asGuest && <StreakFlameGate />}
                    {measured && <SpeedProbe admin={admin} look={features.rollouts.phoneVisual} />}
                    {/* The level a visitor chose among the five before signing up goes to the account. */}
                    {user && !user.fiveLevel && <TierClaim userId={user.id} />}
                    {/* Permission installApp: keeps Chrome's install window for the invite and registers the service worker. */}
                    {!asGuest && features.rollouts.installApp && <InstallAppCapture />}
                    {!asGuest && features.rollouts.installApp && <InstallEntryHost />}
                  </PronunciationSettingsProvider>
                </LessonCompletionThemeProvider>
              </LessonFontSettingsProvider>
            </TypingSoundSettingsProvider>
          </VoiceSettingsProvider>
        </FeatureProvider>
      </AuthUserProvider>
    </>
  );
}
