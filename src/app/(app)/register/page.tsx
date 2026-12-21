import Link from "next/link";

import { NotConfiguredNotice } from "@/components/auth/not-configured-notice";
import { RegisterForm } from "@/components/auth/register-form";
import { WelcomeV2Page } from "@/components/auth/welcome-v2-page";
import { Logo } from "@/components/layout/logo";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getInAppStripDecision } from "@/lib/in-app-strip/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { safeNextPath } from "@/lib/supabase/safe-redirect";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Create your account");

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; in_app_strip?: string }>;
}) {
  const { next: requestedNext, in_app_strip: stripParam } = await searchParams;
  const inAppStrip = await getInAppStripDecision(stripParam);
  // Only a real same-origin destination other than the default is carried on.
  const safeNext = safeNextPath(requestedNext ?? null);
  const next = safeNext === "/learn" ? undefined : safeNext;
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-6 py-16">
      <WelcomeV2Page />
      <Link
        href="/"
        className="mb-8 inline-flex min-h-11 items-center self-start"
        aria-label={t.marketing.homeLinkAriaLabel}
      >
        <Logo />
      </Link>
      {isSupabaseConfigured() ? (
        <RegisterForm
          turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? null}
          next={next}
          inAppStrip={inAppStrip}
        />
      ) : (
        <NotConfiguredNotice />
      )}
    </div>
  );
}
