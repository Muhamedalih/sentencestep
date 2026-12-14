"use client";

import Link from "next/link";
import { Suspense, use, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Flame, Play, BookOpen, X } from "lucide-react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { useLocale } from "@/components/providers/locale-provider";
import {
  guestGateStrings,
  guestNextOf,
  guestTapOf,
  type GuestGateStrings,
  type GuestTap,
} from "@/lib/home-maps/guest-strings";
import type { GuestGateEpisode } from "@/lib/home-maps/guest-episode";
import { signInWithGoogle } from "@/lib/supabase/auth-actions";

import styles from "./guest-gate.module.css";

/**
 * The guest Home (permission guestSeriesHome): a visitor without an account sees the phone's Home exactly
 * as a learner does, and the first tap on anything in it (a task, an episode, a stop, the Words tab) opens
 * this sheet instead: the episode's drawing, a headline about what was tapped, Google and email sign-up.
 * After signing up the learner lands where they tapped. ✕ (or a tap on the dim page) closes it; the next
 * tap opens it again, so nothing starts without an account. Values as in the approved mock-up
 * (reports/guest-series-home-mockup-v2-2026-12-14.html).
 */
export function GuestGate({
  episode,
  children,
}: {
  /** Streams in with the day's tasks; null when the day has no series episode. */
  episode: Promise<GuestGateEpisode | null>;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const s = guestGateStrings(locale);
  const [open, setOpen] = useState<{ tap: GuestTap; next: string } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Where the day's episode opens, for a tap on the day's box (whose steps are not links).
  const [dayHref, setDayHref] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    // The promise React streams from the server is a bare thenable (its `then` returns nothing), so it is
    // wrapped in a real Promise before chaining.
    Promise.resolve(episode)
      .then((day) => {
        if (live) setDayHref(day?.href ?? null);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [episode]);

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    const clicked = event.target as HTMLElement;
    // Only the maps and their tabs are closed; the notes above them (the «جديد» line) work as usual.
    if (!clicked.closest("[role='tabpanel'], [role='tablist']")) return;
    const target = clicked.closest<HTMLElement>("a, button, [role='button'], [role='tab']");
    // The tab already shown does nothing anyway.
    if (target?.getAttribute("role") === "tab" && target.getAttribute("aria-selected") === "true") {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    // A tap on the day's box itself (its steps are not links) is the day's episode.
    const href = target?.getAttribute("href") ?? null;
    const tap =
      !target && clicked.closest("[class*='strip']")
        ? "listen"
        : guestTapOf({ href, id: target?.id || null });
    setOpen({ tap, next: guestNextOf(tap, href ?? (tap === "listen" ? dayHref : null)) });
  }

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tap = open?.tap ?? "listen";
  const next = open?.next ?? "/learn";
  const gets = [
    { icon: <Play aria-hidden="true" />, text: s.gets[0] },
    { icon: <Flame aria-hidden="true" />, text: s.gets[1] },
    { icon: <BookOpen aria-hidden="true" />, text: s.gets[2] },
  ];

  return (
    <>
      <div onClickCapture={onClickCapture}>{children}</div>
      <div
        className={styles.shade}
        data-open={open ? "" : undefined}
        aria-hidden={open ? undefined : true}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(null);
        }}
      >
        <div
          className={styles.sheet}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-gate-title"
          // Never reachable by Tab while it is closed.
          inert={open ? undefined : true}
        >
          <div className={styles.hero}>
            <span className={styles.grab} aria-hidden="true" />
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              aria-label={s.close}
              onClick={() => setOpen(null)}
            >
              <X aria-hidden="true" />
            </button>
            <Suspense fallback={null}>
              <HeroArt episode={episode} tap={tap} s={s} />
            </Suspense>
          </div>
          <div className={styles.body} dir={locale === "ar" ? "rtl" : "ltr"}>
            <h2 id="guest-gate-title" className={styles.title}>
              {s.title[tap]}
            </h2>
            <p className={styles.sub}>{s.sub[tap]}</p>
            <ul className={styles.gets}>
              {gets.map(({ icon, text }) => (
                <li key={text}>
                  <span className={styles.getIcon}>{icon}</span>
                  {text}
                </li>
              ))}
            </ul>
            <form action={signInWithGoogle}>
              <input type="hidden" name="next" value={next} />
              <button type="submit" className={styles.google}>
                <GoogleIcon className="size-[17px]" />
                {s.google}
              </button>
            </form>
            <Link href={`/register?next=${encodeURIComponent(next)}`} className={styles.email}>
              {s.email}
            </Link>
            <span className={styles.fine}>{s.fine}</span>
            <p className={styles.have}>
              {s.haveAccount}{" "}
              <Link href={`/login?next=${encodeURIComponent(next)}`}>{s.signIn}</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/** The episode's drawing and its line, once the day's tasks are read. */
function HeroArt({
  episode: pending,
  tap,
  s,
}: {
  episode: Promise<GuestGateEpisode | null>;
  tap: GuestTap;
  s: GuestGateStrings;
}) {
  const episode = use(pending);
  if (!episode) return null;
  const tag =
    tap === "words"
      ? s.tagWords
      : tap === "listen"
        ? s.tagEpisode(episode.series, episode.number, episode.minutes)
        : s.tagSeries(episode.series, episode.total);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small local SVG drawing */}
      <img className={styles.art} src={episode.art} alt="" />
      <span className={styles.tag} dir="auto">
        {tag}
      </span>
    </>
  );
}
