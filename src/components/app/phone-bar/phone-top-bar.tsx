"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Bookmark,
  ChevronRight,
  Gem,
  KeyRound,
  Languages,
  Lightbulb,
  LogOut,
  MessageCircle,
  Moon,
  Settings,
  SlidersHorizontal,
  Smile,
  UserRound,
  X,
} from "lucide-react";

import { InitialsAvatar } from "@/components/app/initials-avatar";
import { LanguageSwitcher } from "@/components/app/language-switcher";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { RatingModal } from "@/components/learning/rating-modal";
import { useFeatures } from "@/components/providers/feature-provider";
import { profileV2Strings } from "@/components/settings/profile-v2/strings";
import { useLocale } from "@/components/providers/locale-provider";
import { useTheme } from "@/hooks/use-theme";
import { INSTAGRAM_DM_URL, contactStrings } from "@/lib/contact/instagram";
import { clearProgress } from "@/lib/progress/store";
import type { StreakState } from "@/lib/progress/types";
import { signOut } from "@/lib/supabase/auth-actions";
import type { CurrentUser } from "@/lib/supabase/auth";
import { cn } from "@/lib/utils";

import type { TargetLanguage } from "@/lib/learn-language";

import { LearnLanguageRow, LearnLanguageSheet } from "./learn-language-sheet";
import { StreakFlame } from "./streak-flame";
import { PHONE_BAR, phoneBarStrings } from "./strings";

/**
 * One tile colour per row, tinted like the reference: a dark fill and a bright glyph of the same hue
 * (in the light theme under "lightUi", a pale fill and a full glyph, see LightUiStyle).
 */
export const TILES = {
  blue: { fill: "var(--lu-tile-blue,#2e394a)", ink: "var(--lu-tile-blue-ink,#5b8cff)" },
  green: { fill: "var(--lu-tile-green,#1f3a33)", ink: "var(--lu-tile-green-ink,#34d399)" },
  purple: { fill: "var(--lu-tile-purple,#3c2c49)", ink: "var(--lu-tile-purple-ink,#b57cf2)" },
  indigo: { fill: "var(--lu-tile-indigo,#2f2f4f)", ink: "var(--lu-tile-indigo-ink,#8b8cf6)" },
  grey: { fill: "var(--lu-tile-grey,#393b3a)", ink: "var(--lu-tile-grey-ink,#c9c9c9)" },
  red: { fill: "var(--lu-tile-red,#472929)", ink: "var(--lu-tile-red-ink,#f05252)" },
  pink: { fill: "var(--lu-tile-pink,#46283a)", ink: "var(--lu-tile-pink-ink,#f472b6)" },
  teal: { fill: "var(--lu-tile-teal,#1e3a3c)", ink: "var(--lu-tile-teal-ink,#2dd4bf)" },
} as const;

export type Tile = keyof typeof TILES;

function Avatar({ user, size }: { user: CurrentUser; size: number }) {
  const [failed, setFailed] = useState(false);
  if (user.avatarUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- a Google profile picture; next/image would need Google's host listed for nothing
      <img
        src={user.avatarUrl}
        alt=""
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <InitialsAvatar
      seed={user.id}
      displayName={user.displayName}
      email={user.email}
      className="shrink-0"
    />
  );
}

export function Glyph({ tile, children }: { tile: Tile; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-xl [&_svg]:size-[20px]"
      style={{ background: TILES[tile].fill, color: TILES[tile].ink }}
    >
      {children}
    </span>
  );
}

export const rowClass =
  "flex min-h-[3.75rem] w-full items-center gap-3.5 px-3.5 py-2.5 text-start text-[15.5px] font-semibold transition-colors active:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]";

export function RowLink({
  href,
  tile,
  icon,
  label,
  danger,
  onGo,
}: {
  href: string;
  tile: Tile;
  icon: ReactNode;
  label: string;
  danger?: boolean;
  onGo: () => void;
}) {
  return (
    <Link href={href} onClick={onGo} className={rowClass}>
      <Glyph tile={tile}>{icon}</Glyph>
      <span
        className={cn(
          "min-w-0 flex-1 truncate text-left",
          danger && "text-[color:var(--lu-danger-ink,#f05252)]",
        )}
        dir="auto"
      >
        {label}
      </span>
      {!danger && (
        <ChevronRight className="size-5 shrink-0" style={{ color: PHONE_BAR.mute }} aria-hidden />
      )}
    </Link>
  );
}

/** A box of rows; `onPage` = it stands on a page, not in the side menu (white with a hairline under "lightUi"). */
export function Group({ children, onPage }: { children: ReactNode; onPage?: boolean }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl [&>*+*]:border-t [&>*+*]:border-[color:var(--lu-line,#3a3a3a)]",
        onPage && "shadow-[inset_0_0_0_1px_var(--lu-card-edge,transparent)]",
      )}
      style={{ background: onPage ? "var(--lu-card,#232323)" : PHONE_BAR.row }}
    >
      {children}
    </div>
  );
}

/**
 * The phone top bar (permission "phoneProfileBar", below md only): a «Profile» button on the left that
 * opens the side menu, and on the right the «Saved» button and the streak flame. The side menu holds
 * the account as rows of coloured tiles; each settings row opens that one section on its own page
 * (/learn/settings?tab=…), the language and the dark mode are switched right there.
 */
export function PhoneTopBar({
  user,
  savedDue,
  streak,
  learnLanguage,
}: {
  user: CurrentUser;
  savedDue?: number;
  streak: StreakState | null;
  /** The language being learned where German is open (germanTrack); undefined = no language row. */
  learnLanguage?: TargetLanguage;
}) {
  const { t, locale } = useLocale();
  const s = phoneBarStrings(locale);
  const { isDark, toggle } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Permission profileV2: no Danger zone, Rating in place of Preferences, a Settings row and «Add a feature».
  const rollouts = useFeatures().rollouts;
  const v2 = rollouts.profileV2;
  // Permission phoneLearnLanguage: the learning language as the menu's first row, switched in a sheet.
  const languageRow = rollouts.phoneLearnLanguage && learnLanguage ? learnLanguage : null;
  const [languageSheet, setLanguageSheet] = useState(false);
  const s2 = profileV2Strings(locale);
  const [rating, setRating] = useState(false);
  const name = user.displayName?.trim() || user.email.split("@")[0] || user.email;
  const close = () => setOpen(false);

  // A page change (a row was followed) closes the menu.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const settings = (tab: string) => `/learn/settings?tab=${tab}`;

  return (
    <div dir="ltr" className="flex h-16 items-center justify-between gap-1.5 px-3">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="phone-profile-menu"
        className="flex h-10 min-w-0 items-center gap-1.5 rounded-full ps-1 pe-2.5 transition-transform active:scale-95"
        style={{ background: PHONE_BAR.pill }}
      >
        <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full [&>*]:size-8 [&>*]:text-[13px]">
          <Avatar user={user} size={32} />
        </span>
        <span className="truncate text-[14px] font-bold" style={{ color: PHONE_BAR.ink }}>
          {s.profile}
        </span>
        <ChevronRight
          className="size-4 shrink-0 max-[400px]:hidden"
          style={{ color: PHONE_BAR.mute }}
          aria-hidden
        />
      </button>

      <div className="flex shrink-0 items-center gap-1.5">
        <Link
          href="/learn/saved"
          aria-label={t.nav.mySaves}
          className="relative flex h-10 items-center gap-1.5 rounded-full ps-1 pe-3 transition-transform active:scale-95"
          style={{ background: PHONE_BAR.pill }}
        >
          <span
            className="grid size-8 place-items-center rounded-full"
            style={{ background: PHONE_BAR.saved.fill }}
            aria-hidden="true"
          >
            <Bookmark className="size-4" style={{ color: PHONE_BAR.saved.ink }} />
          </span>
          <span
            className="text-[14px] font-bold max-[355px]:hidden"
            style={{ color: PHONE_BAR.ink }}
          >
            {s.saved}
          </span>
          {Boolean(savedDue) && (
            <span
              className="pointer-events-none absolute top-0.5 left-7 size-2 rounded-full bg-[#e4607a]"
              aria-hidden="true"
            />
          )}
        </Link>
        <StreakFlame streak={streak} />
      </div>

      {open && (
        <div className="fixed inset-0 z-[80]" id="phone-profile-menu">
          <LockBodyScroll />
          <button
            type="button"
            aria-label={s.close}
            onClick={close}
            className="absolute inset-0 [animation:phone-menu-fade_.2s_ease-out] bg-black/60"
          />
          <nav
            aria-label={s.profile}
            className="absolute inset-y-0 left-0 flex w-[82%] max-w-[22rem] [animation:phone-menu-in_.24s_cubic-bezier(.2,.8,.2,1)] flex-col overflow-y-auto px-4 pt-7 pb-8 shadow-2xl"
            style={{ background: PHONE_BAR.drawer, color: PHONE_BAR.ink }}
          >
            <style>{`@keyframes phone-menu-in{from{transform:translateX(-100%)}to{transform:none}}@keyframes phone-menu-fade{from{opacity:0}to{opacity:1}}`}</style>
            <div className="mb-6 flex items-center gap-3.5">
              <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full [&>*]:size-16 [&>*]:text-[24px]">
                <Avatar user={user} size={64} />
              </span>
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[20px] leading-tight font-bold">{name}</b>
                <small
                  className="mt-0.5 block truncate text-[13.5px]"
                  style={{ color: PHONE_BAR.mute }}
                >
                  {user.email}
                </small>
              </span>
              <button
                type="button"
                onClick={close}
                aria-label={s.close}
                className="grid size-9 shrink-0 place-items-center rounded-full"
                style={{ background: PHONE_BAR.pill }}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              <Group>
                <RowLink
                  href={settings("profile")}
                  tile="blue"
                  icon={<UserRound />}
                  label={t.settings.tabProfile}
                  onGo={close}
                />
              </Group>
              {languageRow && (
                <LearnLanguageRow
                  current={languageRow}
                  onOpen={() => {
                    close();
                    setLanguageSheet(true);
                  }}
                />
              )}
              <Group>
                <RowLink
                  href="/upgrade"
                  tile="green"
                  icon={<Gem />}
                  label={s.premium}
                  onGo={close}
                />
              </Group>
              <Group>
                <div className={rowClass}>
                  <Glyph tile="purple">
                    <Languages />
                  </Glyph>
                  <span className="min-w-0 flex-1 truncate text-left" dir="auto">
                    {s.language}
                  </span>
                </div>
                <div className="flex justify-center px-3 py-2.5">
                  <LanguageSwitcher bare />
                </div>
                <button
                  type="button"
                  onClick={toggle}
                  className={rowClass}
                  role="switch"
                  aria-checked={isDark}
                >
                  <Glyph tile="purple">
                    <Moon />
                  </Glyph>
                  <span className="min-w-0 flex-1 truncate text-left" dir="auto">
                    {s.darkMode}
                  </span>
                  {rollouts.lightUi ? (
                    // Permission lightUi: the calmer switch of the reference (see Switch look="soft").
                    <span
                      aria-hidden="true"
                      className="relative flex h-7 w-12 shrink-0 items-center"
                    >
                      <span
                        className={cn(
                          "absolute inset-x-[3px] h-5 rounded-full transition-colors duration-200",
                          isDark ? "bg-[#4a86f5]" : "bg-[#dfe1e6]",
                        )}
                      />
                      <span
                        className={cn(
                          "absolute left-0 size-[26px] rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25),0_0_0_0.5px_rgba(0,0,0,0.05)] transition-transform duration-200",
                          isDark && "translate-x-[22px]",
                        )}
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors",
                        isDark ? "bg-[#5b8cff]" : "bg-[#48484a]",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-[3px] size-5 rounded-full bg-white transition-all",
                          isDark ? "left-[23px]" : "left-[3px]",
                        )}
                      />
                    </span>
                  )}
                </button>
              </Group>
              {v2 ? (
                <>
                  <Group>
                    <RowLink
                      href={settings("security")}
                      tile="indigo"
                      icon={<KeyRound />}
                      label={t.settings.tabSecurity}
                      onGo={close}
                    />
                    <button
                      type="button"
                      className={rowClass}
                      aria-haspopup="dialog"
                      onClick={() => {
                        close();
                        setRating(true);
                      }}
                    >
                      <Glyph tile="pink">
                        <Smile />
                      </Glyph>
                      <span className="min-w-0 flex-1 truncate text-left" dir="auto">
                        {s2.rating}
                      </span>
                      <ChevronRight
                        className="size-5 shrink-0"
                        style={{ color: PHONE_BAR.mute }}
                        aria-hidden
                      />
                    </button>
                  </Group>
                  <Group>
                    <RowLink
                      href={settings("suggest")}
                      tile="blue"
                      icon={<Lightbulb />}
                      label={s2.addFeature}
                      onGo={close}
                    />
                  </Group>
                  <Group>
                    <RowLink
                      href={settings("settings")}
                      tile="grey"
                      icon={<Settings />}
                      label={s2.settings}
                      onGo={close}
                    />
                  </Group>
                </>
              ) : (
                <>
                  <Group>
                    <RowLink
                      href={settings("security")}
                      tile="indigo"
                      icon={<KeyRound />}
                      label={t.settings.tabSecurity}
                      onGo={close}
                    />
                    <RowLink
                      href={settings("preferences")}
                      tile="grey"
                      icon={<SlidersHorizontal />}
                      label={t.settings.tabPreferences}
                      onGo={close}
                    />
                  </Group>
                  <Group>
                    <RowLink
                      href={settings("danger-zone")}
                      tile="red"
                      icon={<AlertTriangle />}
                      label={t.settings.tabDangerZone}
                      danger
                      onGo={close}
                    />
                  </Group>
                </>
              )}
              {/* Permission phoneVisual: the bar has no «More», so «Contact us» is here. */}
              {rollouts.phoneVisual && rollouts.contactInstagram && (
                <Group>
                  <a
                    href={INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={contactStrings(locale).linkLabel}
                    onClick={close}
                    className={rowClass}
                  >
                    <Glyph tile="pink">
                      <MessageCircle />
                    </Glyph>
                    <span className="min-w-0 flex-1 truncate text-left" dir="auto">
                      {contactStrings(locale).title}
                    </span>
                    <ChevronRight
                      className="size-5 shrink-0"
                      style={{ color: PHONE_BAR.mute }}
                      aria-hidden
                    />
                  </a>
                </Group>
              )}
              <Group>
                <button
                  type="button"
                  className={rowClass}
                  onClick={() => {
                    clearProgress();
                    void signOut();
                  }}
                >
                  <Glyph tile="red">
                    <LogOut />
                  </Glyph>
                  <span
                    className="min-w-0 flex-1 truncate text-left text-[color:var(--lu-danger-ink,#f05252)]"
                    dir="auto"
                  >
                    {t.common.signOut}
                  </span>
                </button>
              </Group>
            </div>
          </nav>
        </div>
      )}
      {v2 && (
        <RatingModal open={rating} onOpenChange={setRating} lessonId="settings" mode="settings" />
      )}
      {languageRow && (
        <LearnLanguageSheet
          current={languageRow}
          open={languageSheet}
          onClose={() => setLanguageSheet(false)}
        />
      )}
    </div>
  );
}
