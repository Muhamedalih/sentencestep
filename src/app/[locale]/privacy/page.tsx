import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PrivacyPageContent } from "@/components/marketing/privacy-page-content";
import { isSupportLocale, SUPPORT_LOCALES } from "@/lib/i18n/locales";
import { pageTitle } from "@/lib/i18n/page-title";

export function generateStaticParams() {
  return SUPPORT_LOCALES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

/** See src/app/[locale]/page.tsx's identical export for why this is required (generateStaticParams alone doesn't force real static output here) rather than left to auto-detection. */
export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: pageTitle("Privacy", isSupportLocale(locale) ? locale : null) };
}

/** "/ar/privacy", "/es/privacy", "/tr/privacy" — see src/app/(default)/privacy/page.tsx's unprefixed sibling; the text is in Arabic for "/ar", in Spanish for "/es" and in English for "/tr". */
export default async function LocalePrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportLocale(locale)) notFound();

  return <PrivacyPageContent locale={locale} />;
}
