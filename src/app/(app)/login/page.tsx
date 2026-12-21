import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";
import { NotConfiguredNotice } from "@/components/auth/not-configured-notice";
import { WelcomeV2Page } from "@/components/auth/welcome-v2-page";
import { Logo } from "@/components/layout/logo";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getInAppStripDecision } from "@/lib/in-app-strip/server";
import { isConfirmationFailedError, isOAuthFailedError } from "@/lib/supabase/auth-errors";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Sign in");

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; in_app_strip?: string }>;
}) {
  const { next, error, in_app_strip: stripParam } = await searchParams;
  const inAppStrip = await getInAppStripDecision(stripParam);
  const confirmationFailed = isConfirmationFailedError(error);
  const oauthFailed = isOAuthFailedError(error);
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  return (
    <div className="mx-auto flex min-h-svh max-w-lg flex-col justify-center px-6 py-16">
      <WelcomeV2Page />
      <Link
        href="/"
        className="mb-8 inline-flex min-h-11 items-center self-start"
        aria-label={t.marketing.homeLinkAriaLabel}
      >
        <Logo />
      </Link>
      {isSupabaseConfigured() ? (
        <LoginForm
          next={next}
          confirmationFailed={confirmationFailed}
          oauthFailed={oauthFailed}
          inAppStrip={inAppStrip}
        />
      ) : (
        <NotConfiguredNotice />
      )}
    </div>
  );
}
