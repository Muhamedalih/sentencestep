"use client";

import { useState, useTransition, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Copy, Pencil, Settings, X } from "lucide-react";

import { InitialsAvatar } from "@/components/app/initials-avatar";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { phoneBarStrings } from "@/components/app/phone-bar/strings";
import { canGoBackInSite } from "@/components/layout/back-button";
import { useLocale } from "@/components/providers/locale-provider";
import { formatLongDate } from "@/lib/i18n/format-date";
import {
  getLearnerLevel,
  LEARNER_LEVELS,
  learnerLevelSupportLabel,
} from "@/lib/progress/learner-level";
import { MAX_BIO_LENGTH } from "@/lib/supabase/display-name";
import { saveProfileEditAction } from "@/lib/supabase/profile-v2-actions";
import { cn } from "@/lib/utils";

import { PROFILE_LOOK, profileV2Strings } from "./strings";

/** The @handle under the name: the start of the learner's own email, as letters, digits, dots and underscores. */
function handleOf(email: string): string {
  return (email.split("@")[0] ?? "").toLowerCase().replace(/[^a-z0-9._]/g, "") || "learner";
}

function Picture({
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

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="flex flex-col items-center gap-1 rounded-2xl py-3.5 text-center"
      style={{ background: PROFILE_LOOK.field }}
    >
      <span className="text-[22px] leading-none font-extrabold text-white tabular-nums" dir="ltr">
        {value}
      </span>
      <span className="text-[12.5px] font-semibold" style={{ color: PROFILE_LOOK.mute }} dir="auto">
        {label}
      </span>
    </div>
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
  streakDays: number;
  sessionCount: number;
  wordsLearned: number;
  isPremium: boolean;
  premiumUntil: string | null;
  memberSince: string | null;
  country: string | null;
  /** The level card (Home's level, read on the server), drawn under the numbers. */
  levelCard?: ReactNode;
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
  const countryName = props.country
    ? (new Intl.DisplayNames([uiLanguage], { type: "region" }).of(props.country.toUpperCase()) ??
      props.country.toUpperCase())
    : null;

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
    <div dir="ltr" className="text-white">
      <div className="flex h-12 items-center justify-between">
        <Link
          href="/learn"
          onClick={goBack}
          aria-label={phoneBarStrings(locale).back}
          className="-ms-2 grid size-11 place-items-center rounded-full active:bg-white/10"
        >
          <ChevronLeft className="size-7" aria-hidden="true" />
        </Link>
        <Link
          href="/learn/settings?tab=settings"
          aria-label={s.settings}
          className="-me-2 grid size-11 place-items-center rounded-full active:bg-white/10"
        >
          <Settings className="size-[26px]" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-4 grid size-[104px] place-items-center overflow-hidden rounded-full">
        <Picture
          userId={props.userId}
          displayName={props.displayName}
          email={props.email}
          avatarUrl={props.avatarUrl}
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <h1 className="min-w-0 truncate text-left text-[29px] leading-tight font-extrabold">
          {name}
        </h1>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="flex h-[42px] shrink-0 items-center gap-1.5 rounded-full px-5 text-[17px] font-bold text-white transition-transform active:scale-95"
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
          className="grid size-8 place-items-center rounded-lg active:bg-white/10"
        >
          {copied ? (
            <Check className="size-[17px]" style={{ color: PROFILE_LOOK.green }} aria-hidden />
          ) : (
            <Copy className="size-[17px]" aria-hidden />
          )}
        </button>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-[14px]">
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
      </dl>

      <p
        className="mt-5 text-left text-[17px] leading-snug break-words"
        style={{ color: props.bio ? "#e8e8ea" : PROFILE_LOOK.mute }}
        dir="auto"
      >
        {props.bio || s.noBio}
      </p>

      <section className="mt-7 rounded-[24px] p-4" style={{ background: PROFILE_LOOK.card }}>
        <h2 className="mb-3 text-left text-[17px] font-bold">{s.yourNumbers}</h2>
        <div className="grid grid-cols-2 gap-2.5">
          <Stat value={props.xp} label={t.settings.xpLabel} />
          <Stat value={props.streakDays} label={t.lesson.streakLabel} />
          <Stat value={props.sessionCount} label={t.stats.sessionsLabel} />
          <Stat value={props.wordsLearned} label={t.settings.wordsLearnedLabel} />
        </div>

        <div
          className="mt-4 flex items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: PROFILE_LOOK.line }}
        >
          <div className="min-w-0">
            <span
              className="inline-block rounded-full px-3 py-1 text-[13px] font-bold"
              style={
                props.isPremium
                  ? { background: PROFILE_LOOK.blue, color: "#fff" }
                  : { background: PROFILE_LOOK.field, color: "#d4d4d8" }
              }
              dir="auto"
            >
              {props.isPremium ? t.common.premium : t.common.freePlan}
            </span>
            {props.isPremium && props.premiumUntil && (
              <p
                className="mt-1.5 text-left text-[13px]"
                style={{ color: PROFILE_LOOK.mute }}
                dir="auto"
              >
                {t.premium.premiumUntil.replace(
                  "{date}",
                  formatLongDate(props.premiumUntil, locale),
                )}
              </p>
            )}
          </div>
          <Link
            href="/upgrade"
            data-no-upgrade-modal={props.isPremium ? "" : undefined}
            className="shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold text-white active:bg-white/10"
            style={{ borderColor: PROFILE_LOOK.line }}
            dir="auto"
          >
            {props.isPremium ? t.premium.extendHeading : t.common.upgrade}
          </Link>
        </div>

        {(props.memberSince || countryName) && (
          <p
            className="mt-3 flex flex-wrap items-center gap-x-1.5 text-left text-[13px]"
            style={{ color: PROFILE_LOOK.mute }}
            dir="auto"
          >
            {props.memberSince && (
              <span>
                {t.settings.memberSinceLabel.replace(
                  "{date}",
                  formatLongDate(props.memberSince, locale),
                )}
              </span>
            )}
            {props.memberSince && countryName && <span aria-hidden="true">·</span>}
            {countryName && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`fi fi-${props.country} !block !h-3 !w-4 rounded-[2px] bg-center`}
                />
                {countryName}
              </span>
            )}
          </p>
        )}
      </section>

      {props.levelCard && <div className="mt-5">{props.levelCard}</div>}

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

function EditSheet({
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
    "w-full rounded-2xl border border-transparent px-4 text-[16px] text-white outline-none placeholder:text-[#77777b] focus:border-[#4f8ef7]";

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
        className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] px-5 pt-3 pb-8 text-white"
        style={{ background: "#1c1c1e" }}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/20" aria-hidden="true" />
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

        <div className="mt-7 flex flex-col gap-4">{children}</div>
      </div>
    </div>
  );
}
