"use client";

import { Bell, ChevronRight, SlidersHorizontal, TriangleAlert } from "lucide-react";

import { Glyph, Group, RowLink, rowClass } from "@/components/app/phone-bar/phone-top-bar";
import { PHONE_BAR } from "@/components/app/phone-bar/strings";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { useLocale } from "@/components/providers/locale-provider";

import { profileV2Strings } from "./strings";

/**
 * The phone «Settings» page (permission profileV2): Preferences (the email choices), Notifications
 * and Report a problem, each in its own box in the side menu's look. The first two open their own
 * page; Report a problem opens its form right here.
 */
export function SettingsHub() {
  const { t, locale } = useLocale();
  const s = profileV2Strings(locale);
  const noop = () => undefined;

  return (
    <div
      dir="ltr"
      className="flex flex-col gap-3.5 text-[color:var(--lu-ink,#fff)] md:grid md:grid-cols-3 md:gap-5 md:[&>div>*]:min-h-[104px] md:[&>div>*]:px-6 md:[&>div>*]:text-[17px]"
    >
      <Group onPage>
        <RowLink
          href="/learn/settings?tab=preferences"
          tile="grey"
          icon={<SlidersHorizontal />}
          label={t.settings.tabPreferences}
          onGo={noop}
        />
      </Group>
      <Group onPage>
        <RowLink
          href="/learn/settings?tab=notifications"
          tile="teal"
          icon={<Bell />}
          label={s.notifications}
          onGo={noop}
        />
      </Group>
      <Group onPage>
        <ReportProblemButton
          variant="inline"
          trigger={(open) => (
            <button type="button" onClick={open} className={rowClass} aria-haspopup="dialog">
              <Glyph tile="red">
                <TriangleAlert />
              </Glyph>
              <span className="min-w-0 flex-1 truncate text-left" dir="auto">
                {t.reportProblem.buttonLabel}
              </span>
              <ChevronRight
                className="size-5 shrink-0"
                style={{ color: PHONE_BAR.mute }}
                aria-hidden
              />
            </button>
          )}
        />
      </Group>
    </div>
  );
}
