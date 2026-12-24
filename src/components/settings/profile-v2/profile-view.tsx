"use client";

import { Fragment, useState, useTransition, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Crown,
  Lightbulb,
  Minus,
  Pencil,
  Settings,
  Smile,
  X,
} from "lucide-react";

import { InitialsAvatar } from "@/components/app/initials-avatar";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { TILES } from "@/components/app/phone-bar/phone-top-bar";
import { phoneBarStrings } from "@/components/app/phone-bar/strings";
import type { PhoneProfileCounts } from "@/components/phone-visual/profile/phone-profile";
import { canGoBackInSite } from "@/components/layout/back-button";
import { useLocale } from "@/components/providers/locale-provider";
import {
  getLearnerLevel,
  LEARNER_LEVELS,
  learnerLevelSupportLabel,
} from "@/lib/progress/learner-level";
import { MAX_BIO_LENGTH } from "@/lib/supabase/display-name";
import { saveProfileEditAction } from "@/lib/supabase/profile-v2-actions";
import { RatingModal } from "@/components/learning/rating-modal";
import { formatLongDate } from "@/lib/i18n/format-date";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { cn } from "@/lib/utils";

import { LevelRow } from "./level-row";
import { PHONE_CARDS, PROFILE_LOOK, profileV2Strings } from "./strings";

/** The @handle under the name: the start of the learner's own email, as letters, digits, dots and underscores. */
export function handleOf(email: string): string {
  return (email.split("@")[0] ?? "").toLowerCase().replace(/[^a-z0-9._]/g, "") || "learner";
}

export function Picture({
  userId,
  displayName,
  email,
  avatarUrl,
}: {
  userId: string;
  displayName: string | null;
  email: string;
  avatarUrl: string | null;
}) {
  const [failed, setFailed] = useState(false);
  if (avatarUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- a Google profile picture; next/image would need Google's host listed for nothing
      <img
        src={avatarUrl}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="size-[104px] rounded-full object-cover"
      />
    );
  }
  return (
    <InitialsAvatar
      seed={userId}
      displayName={displayName}
      email={email}
      className="size-[104px] text-[44px]"
    />
  );
}

/** In place of the reference's VIP card: what Premium opens, free against Premium, and the plans. */
function PremiumCard({ isPremium, wide }: { isPremium: boolean; wide?: boolean }) {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const navy = "#1b3b8f";
  return (
    <section
      className={cn(
        "mt-8 rounded-[28px] px-5 pt-6 pb-5",
        wide && "md:mt-0 md:flex md:flex-col md:px-7 md:pt-7 md:pb-7",
      )}
      style={{ background: "linear-gradient(180deg,#eaf2ff 0%,#e3edfd 100%)" }}
    >
      <div className="grid grid-cols-[1fr_58px_68px] items-center gap-y-0 md:mb-6">
        <h2
          className="flex items-center gap-2 text-left text-[19px] font-extrabold"
          style={{ color: navy }}
        >
          <Crown className="size-[22px] shrink-0 text-[#ff8a3d]" aria-hidden="true" />
          <span dir="auto">{s.premiumTitle}</span>
        </h2>
        <span className="text-center text-[14px] font-bold text-[#5b8fe0]" dir="auto">
          {s.freeColumn}
        </span>
        <span className="row-span-4 flex h-full flex-col items-center rounded-[18px] bg-[#cfe0fb]/70 pt-2.5 pb-1">
          <span
            className="mt-2.5 mb-[5px] rounded-full px-3 py-[5px] text-[12px] leading-none font-extrabold text-white"
            style={{ background: "linear-gradient(90deg,#ff9a4d,#ff6b2c)" }}
            dir="auto"
          >
            {s.premiumColumn}
          </span>
          {s.premiumRows.map((row) => (
            <span key={row} className="flex h-[52px] items-center">
              <Check className="size-[20px] text-[#4f8ef7]" strokeWidth={2.2} aria-hidden="true" />
            </span>
          ))}
        </span>
        {s.premiumRows.map((row) => (
          <Fragment key={row}>
            <span
              className="flex h-[52px] items-center text-left text-[15.5px] font-bold"
              style={{ color: navy }}
              dir="auto"
            >
              {row}
            </span>
            <span className="flex h-[52px] items-center justify-center">
              <Minus className="size-[18px] text-[#8fb2ec]" aria-hidden="true" />
            </span>
          </Fragment>
        ))}
      </div>
      <Link
        href="/upgrade"
        className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full text-[17px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-8px_rgba(79,142,247,0.7)] hover:brightness-105 focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:ring-offset-2 focus-visible:outline-none active:translate-y-0 active:scale-[0.98] md:mt-auto"
        style={{ background: "linear-gradient(90deg,#9cc0ff 0%,#5b93f7 55%,#4f8ef7 100%)" }}
        dir="auto"
      >
        {isPremium ? s.extendPremium : s.seeAllPremium}
      </Link>
    </section>
  );
}

/** Laptop only (permission laptopVisual): the phone profile's four numbers, as a row of the same tiles. */
function LearnedRow({ counts }: { counts: PhoneProfileCounts }) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).profile;
  const tiles: [number | null, string][] = [
    [counts.stories, s.stories],
    [counts.videos, s.videos],
    [counts.sentences, s.sentences],
    [counts.words, s.words],
  ];
  return (
    <dl className="mt-7 hidden gap-4 md:grid md:grid-cols-4">
      {tiles.map(
        ([value, label]) =>
          value !== null && (
            <div
              key={label}
              className="flex min-w-0 flex-col-reverse justify-end rounded-[22px] border border-[color:var(--lu-card-edge,transparent)] px-6 py-5"
              style={{ background: PROFILE_LOOK.card }}
            >
              <dt className="text-left text-[15px]" style={{ color: PROFILE_LOOK.mute }} dir="auto">
                {label}
              </dt>
              <dd className="text-left text-[30px] leading-tight font-extrabold text-[color:var(--lu-ink,#fff)] tabular-nums">
                {value.toLocaleString("en-US")}
              </dd>
            </div>
          ),
      )}
    </dl>
  );
}

/** Laptop only: four plain facts about the account, in one row of tiles under the profile. */
function AccountRow({
  email,
  isPremium,
  memberSince,
  country,
}: {
  email: string;
  isPremium: boolean;
  memberSince: string | null;
  country: string | null;
}) {
  const { t, locale } = useLocale();
  const s = profileV2Strings(locale);
  const countryName = country
    ? (new Intl.DisplayNames([locale ?? "en"], { type: "region" }).of(country.toUpperCase()) ??
      country.toUpperCase())
    : null;
  const tiles: { label: string; value: ReactNode }[] = [
    { label: s.emailLabel, value: <span dir="ltr">{email}</span> },
    {
      label: s.planLabel,
      value: (
        <span style={{ color: isPremium ? PROFILE_LOOK.blue : undefined }}>
          {isPremium ? t.common.premium : t.common.freePlan}
        </span>
      ),
    },
    { label: s.memberSinceLabel, value: memberSince ? formatLongDate(memberSince, locale) : "—" },
    {
      label: s.countryLabel,
      value: countryName ? (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`fi fi-${country} !block !h-3.5 !w-5 rounded-[3px] bg-center`}
          />
          {countryName}
        </span>
      ) : (
        "—"
      ),
    },
  ];
  return (
    <section className="mt-7 hidden md:block">
      <h2 className="mb-3.5 text-left text-[19px] font-bold" dir="auto">
        {s.accountTitle}
      </h2>
      <dl className="grid grid-cols-4 gap-4">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="min-w-0 rounded-[22px] border border-[color:var(--lu-card-edge,transparent)] px-6 py-6 transition-colors duration-150 hover:border-[color:var(--lu-card-hover-edge,#3a3a3d)] hover:bg-[#232326]"
            style={{ background: PROFILE_LOOK.card }}
          >
            <dt className="text-left text-[14px]" style={{ color: PROFILE_LOOK.mute }} dir="auto">
              {tile.label}
            </dt>
            <dd
              className="mt-1.5 truncate text-left text-[16.5px] font-bold text-[color:var(--lu-ink,#fff)]"
              dir="auto"
            >
              {tile.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Laptop only: two quiet cards under the account row, Add a feature and Rating. */
function QuickCards() {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const [rating, setRating] = useState(false);
  const card =
    "group flex min-w-0 cursor-pointer items-center gap-5 rounded-[22px] border border-[color:var(--lu-card-edge,transparent)] px-6 py-6 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[color:var(--lu-card-hover-edge,#3a3a3d)] hover:bg-[#252528] focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:outline-none active:translate-y-0 active:scale-[0.99]";
  const tile =
    "grid size-[52px] shrink-0 place-items-center rounded-[15px] transition-transform duration-150 group-hover:scale-110 [&_svg]:size-[24px]";
  return (
    <section className="mt-7 hidden grid-cols-2 gap-4 md:grid">
      <Link
        href="/learn/settings?tab=suggest"
        className={card}
        style={{ background: PROFILE_LOOK.card }}
      >
        <span
          className={tile}
          style={{ background: TILES.blue.fill, color: TILES.blue.ink }}
          aria-hidden="true"
        >
          <Lightbulb />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-bold text-[color:var(--lu-ink,#fff)]" dir="auto">
            {s.addFeature}
          </span>
          <span
            className="mt-1 block text-[14.5px]"
            style={{ color: PROFILE_LOOK.mute }}
            dir="auto"
          >
            {s.suggestHint}
          </span>
        </span>
        <ChevronRight
          className="size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
          style={{ color: PROFILE_LOOK.mute }}
          aria-hidden
        />
      </Link>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setRating(true)}
        className={card}
        style={{ background: PROFILE_LOOK.card }}
      >
        <span
          className={tile}
          style={{ background: TILES.pink.fill, color: TILES.pink.ink }}
          aria-hidden="true"
        >
          <Smile />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-bold text-[color:var(--lu-ink,#fff)]" dir="auto">
            {s.rating}
          </span>
          <span
            className="mt-1 block text-[14.5px]"
            style={{ color: PROFILE_LOOK.mute }}
            dir="auto"
          >
            {s.ratingHint}
          </span>
        </span>
        <ChevronRight
          className="size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
          style={{ color: PROFILE_LOOK.mute }}
          aria-hidden
        />
      </button>
      <RatingModal open={rating} onOpenChange={setRating} lessonId="settings" mode="settings" />
    </section>
  );
}

export interface ProfileViewProps {
  userId: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  /** The language being learned ("en" or "de"). */
  learnLanguage: string;
  xp: number;
  /**
   * The level the learner chose (profiles.starting_level, null or 0 = not chosen). Given (a learner of
   * English), the level row shows it and opens the level sheet; left out, the row shows the XP level.
   */
  chosenLevel?: number | null;
  isPremium: boolean;
  /** Laptop layout (permission profileLaptop): no back/gear row above md, the Premium card beside the details. */
  wide?: boolean;
  /** Laptop only: the account row under the profile. */
  account?: { memberSince: string | null; country: string | null };
  /** Laptop only (permission laptopVisual): what was learned so far, the numbers that used to stand on Home. */
  counts?: PhoneProfileCounts;
  /** The starting level and daily goal forms, shown in the Edit sheet. */
  editExtras: ReactNode;
}

/**
 * The phone Profile page (permission profileV2), laid out like the owner's reference: back arrow and
 * the settings gear on top, a big picture, the name with a blue Edit button, the @handle with a copy
 * button, the language spoken and the level as five dots, the bio; then the learner's own numbers,
 * plan and level where the reference had its VIP card.
 */
export function ProfileView(props: ProfileViewProps) {
  const { t, locale } = useLocale();
  const s = profileV2Strings(locale);
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const name = props.displayName?.trim() || props.email.split("@")[0] || props.email;
  const handle = handleOf(props.email);
  const uiLanguage = locale ?? "en";
  const names = new Intl.DisplayNames([uiLanguage], { type: "language" });
  const speaks = names.of(uiLanguage) ?? uiLanguage;
  const learning = names.of(props.learnLanguage) ?? props.learnLanguage;
  const level = getLearnerLevel(props.xp);
  const levelIndex = LEARNER_LEVELS.findIndex((item) => item.name === level.level.name);

  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (canGoBackInSite()) {
      event.preventDefault();
      router.back();
    }
  }

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(`@${handle}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // A browser without clipboard access: nothing to report, the handle is on screen.
    }
  }

  return (
    <div dir="ltr" className="text-[color:var(--lu-ink,#fff)]">
      <div className={cn("flex h-12 items-center justify-between", props.wide && "md:hidden")}>
        <Link
          href="/learn"
          onClick={goBack}
          aria-label={phoneBarStrings(locale).back}
          className="-ms-2 grid size-11 place-items-center rounded-full active:bg-[color:var(--lu-soft,rgba(255,255,255,0.1))]"
        >
          <ChevronLeft className="size-7" aria-hidden="true" />
        </Link>
        <Link
          href="/learn/settings?tab=settings"
          aria-label={s.settings}
          className="-me-2 grid size-11 place-items-center rounded-full active:bg-[color:var(--lu-soft,rgba(255,255,255,0.1))]"
        >
          <Settings className="size-[26px]" aria-hidden="true" />
        </Link>
      </div>

      <div className={cn(props.wide && "md:grid md:grid-cols-[minmax(0,1fr)_420px] md:gap-7")}>
        <div
          className={cn(
            props.wide &&
              "md:rounded-[28px] md:bg-[color:var(--lu-card,#1f1f21)] md:p-10 md:shadow-[inset_0_0_0_1px_var(--lu-card-edge,transparent)]",
          )}
        >
          <div className={cn(props.wide && "md:flex md:items-center md:gap-7")}>
            <div
              className={cn(
                "mt-4 grid size-[104px] shrink-0 place-items-center overflow-hidden rounded-full",
                props.wide && "md:mt-0 md:size-[132px]",
              )}
            >
              <Picture
                userId={props.userId}
                displayName={props.displayName}
                email={props.email}
                avatarUrl={props.avatarUrl}
              />
            </div>

            <div className={cn(props.wide && "md:min-w-0 md:flex-1")}>
              <div
                className={cn(
                  "mt-5 flex items-center justify-between gap-3",
                  props.wide && "md:mt-0",
                )}
              >
                <h1
                  className={cn(
                    "min-w-0 truncate text-left text-[29px] leading-tight font-extrabold",
                    props.wide && "md:text-[32px]",
                  )}
                >
                  {name}
                </h1>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-5 text-[17px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(79,142,247,0.8)] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--lu-card,#1f1f21)] focus-visible:outline-none active:translate-y-0 active:scale-95 [&_svg]:transition-transform hover:[&_svg]:-rotate-12"
                  style={{ background: PROFILE_LOOK.blue }}
                >
                  <Pencil className="size-4" aria-hidden="true" />
                  {s.edit}
                </button>
              </div>

              <div className="mt-1.5 flex items-center gap-2" style={{ color: PROFILE_LOOK.mute }}>
                <span className="truncate text-[15.5px]">@{handle}</span>
                <button
                  type="button"
                  onClick={copyHandle}
                  aria-label={copied ? s.copied : s.copy}
                  className="grid size-8 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-[color:var(--lu-soft,rgba(255,255,255,0.1))] hover:text-[color:var(--lu-ink,#fff)] focus-visible:ring-2 focus-visible:ring-[#4f8ef7] focus-visible:outline-none active:scale-90"
                >
                  {copied ? (
                    <Check
                      className="size-[17px]"
                      style={{ color: PROFILE_LOOK.green }}
                      aria-hidden
                    />
                  ) : (
                    <Copy className="size-[17px]" aria-hidden />
                  )}
                </button>
              </div>
            </div>
          </div>

          <dl
            className={cn(
              "mt-4 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-[14px]",
              props.wide &&
                "md:mt-7 md:gap-y-3 md:border-t md:border-[color:var(--lu-card-line,#333336)] md:pt-7 md:text-[15.5px]",
            )}
          >
            <dt
              className="border-r pr-3 text-left"
              style={{ color: PROFILE_LOOK.mute, borderColor: PROFILE_LOOK.line }}
            >
              {s.speaks}
            </dt>
            <dd className="text-[15px] font-bold">{speaks}</dd>
            <dt
              className="border-r pr-3 text-left"
              style={{ color: PROFILE_LOOK.mute, borderColor: PROFILE_LOOK.line }}
            >
              {s.levelOf.replace("{lang}", learning)}
            </dt>
            {props.chosenLevel !== undefined ? (
              <dd className="flex items-center">
                <LevelRow startingLevel={props.chosenLevel} learning={learning} />
              </dd>
            ) : (
              <dd className="flex items-center gap-3">
                <span className="text-[15px] font-bold" style={{ color: PROFILE_LOOK.green }}>
                  {learnerLevelSupportLabel(level.level.name, t)}
                </span>
                <span className="flex items-center gap-[3px]" aria-hidden="true">
                  {LEARNER_LEVELS.map((item, index) => (
                    <span
                      key={item.name}
                      className="h-[7px] w-[11px] rounded-full"
                      style={{
                        background: index <= levelIndex ? PROFILE_LOOK.green : PROFILE_LOOK.dotOff,
                      }}
                    />
                  ))}
                </span>
              </dd>
            )}
          </dl>

          <p
            className="mt-5 text-left text-[17px] leading-snug break-words"
            style={{ color: props.bio ? "var(--lu-bio,#e8e8ea)" : PROFILE_LOOK.mute }}
            dir="auto"
          >
            {props.bio || s.noBio}
          </p>
        </div>
        <PremiumCard isPremium={props.isPremium} wide={props.wide} />
      </div>

      {props.wide && props.counts && <LearnedRow counts={props.counts} />}

      {props.wide && props.account && (
        <AccountRow email={props.email} isPremium={props.isPremium} {...props.account} />
      )}

      {props.wide && <QuickCards />}

      {editing && (
        <EditSheet
          initialName={props.displayName ?? ""}
          initialBio={props.bio ?? ""}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            router.refresh();
          }}
        >
          {props.editExtras}
        </EditSheet>
      )}
    </div>
  );
}

export function EditSheet({
  initialName,
  initialBio,
  onClose,
  onSaved,
  children,
}: {
  initialName: string;
  initialBio: string;
  onClose: () => void;
  onSaved: () => void;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const [name, setName] = useState(initialName);
  const [bio, setBio] = useState(initialBio);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save() {
    setError(null);
    startTransition(async () => {
      const result = await saveProfileEditAction({ displayName: name, bio });
      if (!result.ok) {
        setError(result.error ?? s.errorGeneric);
        return;
      }
      onSaved();
    });
  }

  const field =
    "w-full rounded-2xl border border-transparent px-4 text-[16px] text-[color:var(--lu-ink,#fff)] outline-none placeholder:text-[color:var(--lu-placeholder,#77777b)] focus:border-[#4f8ef7]";

  return (
    <div
      className="fixed inset-0 z-[85] flex items-end"
      role="dialog"
      aria-modal="true"
      aria-label={s.editHeading}
    >
      <LockBodyScroll />
      <button
        type="button"
        aria-label={s.cancel}
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      <div
        dir="ltr"
        className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] px-5 pt-3 pb-8"
        style={{ background: PROFILE_LOOK.sheet, color: PROFILE_LOOK.ink }}
      >
        <div
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[color:var(--lu-grab,rgba(255,255,255,0.2))]"
          aria-hidden="true"
        />
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[20px] font-bold">{s.editHeading}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={s.cancel}
            className="grid size-9 place-items-center rounded-full"
            style={{ background: PROFILE_LOOK.field }}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <label
          className="mb-1.5 block text-left text-[14px] font-semibold"
          style={{ color: PROFILE_LOOK.mute }}
        >
          {s.nameLabel}
        </label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value.slice(0, 50))}
          autoComplete="name"
          dir="auto"
          className={cn(field, "h-12")}
          style={{ background: PROFILE_LOOK.field }}
        />

        <label
          className="mt-4 mb-1.5 block text-left text-[14px] font-semibold"
          style={{ color: PROFILE_LOOK.mute }}
        >
          {s.bioLabel}
        </label>
        <textarea
          value={bio}
          onChange={(event) => setBio(event.target.value.slice(0, MAX_BIO_LENGTH))}
          placeholder={s.bioPlaceholder}
          rows={3}
          dir="auto"
          className={cn(field, "resize-none py-3 leading-snug")}
          style={{ background: PROFILE_LOOK.field }}
        />
        <p className="mt-1 text-end text-[12px] tabular-nums" style={{ color: PROFILE_LOOK.mute }}>
          {bio.length}/{MAX_BIO_LENGTH}
        </p>

        {error && (
          <p role="alert" className="mt-2 text-left text-[14px] text-[#f05252]" dir="auto">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={save}
          disabled={pending || name.trim().length === 0}
          className="mt-3 h-12 w-full rounded-2xl text-[16px] font-bold text-white transition-opacity disabled:opacity-50"
          style={{ background: PROFILE_LOOK.blue }}
        >
          {pending ? s.saving : s.save}
        </button>

        <div className={`mt-7 flex flex-col gap-4 ${PHONE_CARDS}`}>{children}</div>
      </div>
    </div>
  );
}
