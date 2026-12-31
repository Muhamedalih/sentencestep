"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  Flame,
  Home,
  KeyRound,
  Lightbulb,
  LogOut,
  SlidersHorizontal,
  Smile,
  TriangleAlert,
  UserRound,
} from "lucide-react";

import { TILES, type Tile } from "@/components/app/phone-bar/phone-top-bar";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { RatingModal } from "@/components/learning/rating-modal";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { clearProgress } from "@/lib/progress/store";
import { PROGRESS_HREF, progressPageStrings } from "@/lib/progress-page/strings";
import { signOut } from "@/lib/supabase/auth-actions";
import { cn } from "@/lib/utils";

import { PROFILE_LOOK, profileV2Strings } from "./strings";

const rowClass =
  "flex h-[58px] w-full cursor-pointer items-center gap-3.5 rounded-[16px] px-3 text-start text-[16.5px] font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:outline-none [&>span:first-child]:transition-transform hover:[&>span:first-child]:scale-105";

function Glyph({ tile, children }: { tile: Tile; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-[42px] shrink-0 place-items-center rounded-[13px] [&_svg]:size-[21px]"
      style={{ background: TILES[tile].fill, color: TILES[tile].ink }}
    >
      {children}
    </span>
  );
}

function Row({
  href,
  tile,
  icon,
  label,
  active,
}: {
  href: string;
  tile: Tile;
  icon: ReactNode;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        rowClass,
        active
          ? "bg-[color:var(--lu-menu-on,#2a2a2d)] text-[color:var(--lu-ink,#fff)]"
          : "text-[color:var(--lu-ink-soft,#d4d4d8)] hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]",
      )}
    >
      <Glyph tile={tile}>{icon}</Glyph>
      <span className="min-w-0 flex-1 truncate text-left" dir="auto">
        {label}
      </span>
    </Link>
  );
}

function Line() {
  return <div className="mx-3 my-2 h-px" style={{ background: PROFILE_LOOK.line }} />;
}

/**
 * The laptop side menu (permission profileLaptop): the phone side menu's rows as a full-height
 * column on the left edge of the screen. Rating opens the faces card in place; Sign out signs out.
 */
export function LaptopProfileMenu({ tab }: { tab: string }) {
  const { t, locale } = useLocale();
  const s = profileV2Strings(locale);
  const { rollouts } = useFeatures();
  const [rating, setRating] = useState(false);
  const active = tab;
  const href = (id: string) => `/learn/settings?tab=${id}`;

  return (
    <nav
      dir="ltr"
      className="sticky top-0 flex h-dvh flex-col gap-2 border-r px-4 pt-6 pb-6"
      style={{ background: "var(--lu-menu,#151517)", borderColor: PROFILE_LOOK.line }}
    >
      <Link
        href="/learn"
        className="mb-3 flex h-11 items-center gap-2.5 rounded-xl px-3 text-[15px] font-semibold text-[color:var(--lu-ink-soft,#d4d4d8)] hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]"
      >
        <Home className="size-[18px]" aria-hidden="true" />
        <span dir="auto">{t.settings.backToHome}</span>
      </Link>
      <Row
        href={href("profile")}
        tile="blue"
        icon={<UserRound />}
        label={t.settings.tabProfile}
        active={active === "profile"}
      />
      {rollouts.progressPage && (
        <Row
          href={PROGRESS_HREF}
          tile="pink"
          icon={<Flame />}
          label={progressPageStrings(locale).title}
          active={false}
        />
      )}
      <Row
        href={href("security")}
        tile="indigo"
        icon={<KeyRound />}
        label={t.settings.tabSecurity}
        active={active === "security"}
      />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setRating(true)}
        className={cn(
          rowClass,
          "text-[color:var(--lu-ink-soft,#d4d4d8)] hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]",
        )}
      >
        <Glyph tile="pink">
          <Smile />
        </Glyph>
        <span className="min-w-0 flex-1 truncate text-left" dir="auto">
          {s.rating}
        </span>
      </button>
      <Line />
      <Row
        href={href("suggest")}
        tile="blue"
        icon={<Lightbulb />}
        label={s.addFeature}
        active={active === "suggest"}
      />
      <Line />
      <Row
        href={href("preferences")}
        tile="grey"
        icon={<SlidersHorizontal />}
        label={t.settings.tabPreferences}
        active={active === "preferences"}
      />
      <Row
        href={href("notifications")}
        tile="teal"
        icon={<Bell />}
        label={s.notifications}
        active={active === "notifications"}
      />
      <ReportProblemButton
        variant="inline"
        trigger={(open) => (
          <button
            type="button"
            onClick={open}
            aria-haspopup="dialog"
            className={cn(
              rowClass,
              "text-[color:var(--lu-ink-soft,#d4d4d8)] hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]",
            )}
          >
            <Glyph tile="red">
              <TriangleAlert />
            </Glyph>
            <span className="min-w-0 flex-1 truncate text-left" dir="auto">
              {t.reportProblem.buttonLabel}
            </span>
          </button>
        )}
      />
      <div className="mt-auto">
        <button
          type="button"
          onClick={() => {
            clearProgress();
            void signOut();
          }}
          className={cn(
            rowClass,
            "text-[color:var(--lu-danger-ink,#f05252)] hover:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]",
          )}
        >
          <Glyph tile="red">
            <LogOut />
          </Glyph>
          <span className="min-w-0 flex-1 truncate text-left" dir="auto">
            {t.common.signOut}
          </span>
        </button>
      </div>
      <RatingModal open={rating} onOpenChange={setRating} lessonId="settings" mode="settings" />
    </nav>
  );
}
