"use client";

import { Fragment, useState, useTransition, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Copy, Crown, Minus, Pencil, Settings, X } from "lucide-react";

import { InitialsAvatar } from "@/components/app/initials-avatar";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { phoneBarStrings } from "@/components/app/phone-bar/strings";
import { canGoBackInSite } from "@/components/layout/back-button";
import { useLocale } from "@/components/providers/locale-provider";
import {
  getLearnerLevel,
  LEARNER_LEVELS,
  learnerLevelSupportLabel,
} from "@/lib/progress/learner-level";
import { MAX_BIO_LENGTH } from "@/lib/supabase/display-name";
import { saveProfileEditAction } from "@/lib/supabase/profile-v2-actions";
import { cn } from "@/lib/utils";

import { PHONE_CARDS, PROFILE_LOOK, profileV2Strings } from "./strings";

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

/** In place of the reference's VIP card: what Premium opens, free against Premium, and the plans. */
function PremiumCard({ isPremium, wide }: { isPremium: boolean; wide?: boolean }) {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const navy = "#1b3b8f";
  return (
    <section
      className={cn("mt-8 rounded-[28px] px-5 pt-6 pb-5", wide && "md:mt-0")}
      style={{ background: "linear-gradient(180deg,#eaf2ff 0%,#e3edfd 100%)" }}
    >
      <div className="grid grid-cols-[1fr_58px_68px] items-center gap-y-0">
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
        className="mt-5 flex h-[52px] w-full items-center justify-center rounded-full text-[17px] font-bold text-white transition-transform active:scale-[0.98]"
        style={{ background: "linear-gradient(90deg,#9cc0ff 0%,#5b93f7 55%,#4f8ef7 100%)" }}
        dir="auto"
      >
        {isPremium ? s.extendPremium : s.seeAllPremium}
      </Link>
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
  isPremium: boolean;
  /** Laptop layout (permission profileLaptop): no back/gear row above md, the Premium card beside the details. */
  wide?: boolean;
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
    <div dir="ltr" className="text-white">
      <div className={cn("flex h-12 items-center justify-between", props.wide && "md:hidden")}>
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

      <div
        className={cn(
          props.wide && "md:grid md:grid-cols-[minmax(0,1fr)_360px] md:items-start md:gap-12",
        )}
      >
        <div>
          <div
            className={cn(
              "mt-4 grid size-[104px] place-items-center overflow-hidden rounded-full",
              props.wide && "md:mt-0",
            )}
          >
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
        </div>
        <PremiumCard isPremium={props.isPremium} wide={props.wide} />
      </div>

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

        <div className={`mt-7 flex flex-col gap-4 ${PHONE_CARDS}`}>{children}</div>
      </div>
    </div>
  );
}
