import type { Metadata } from "next";

import { getLocale } from "@/lib/i18n/get-locale";
import { pageTitle, type PageTitle } from "@/lib/i18n/page-title";

/**
 * The metadata of an app page whose title follows the visitor's language (the ss_locale cookie). `name`
 * is content that goes before the section's title ("Airport · Word Lists") and is never translated.
 * Only for pages under src/app/(app), which are rendered per request anyway.
 */
export async function pageMetadata(
  title: PageTitle,
  { name, ...rest }: Omit<Metadata, "title"> & { name?: string } = {},
): Promise<Metadata> {
  const own = pageTitle(title, await getLocale());
  return { ...rest, title: name ? `${name} · ${own}` : own };
}
