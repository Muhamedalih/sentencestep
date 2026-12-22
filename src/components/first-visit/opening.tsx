"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { detectInAppBrowser } from "@/lib/analytics/attribution";
import { OPENING } from "@/lib/first-visit/content";
import { setPreferredLanguageAction } from "@/lib/i18n/locale-actions";
import { LOCALE_META, SUPPORT_LOCALES, type SupportLocale } from "@/lib/i18n/locales";
import type { TargetLanguage } from "@/lib/learn-language";
import { signInWithGoogle } from "@/lib/supabase/auth-actions";
import { cn } from "@/lib/utils";

import { LogoStairs, Wordmark } from "./drawings";
import { Head, Sheet, startClock, useFiveWords, useLive, wait } from "./parts";
import { note, playClip, wake, warm } from "./sound";
import styles from "./first-visit.module.css";

/**
 * The first screen of the site for a new visitor (permission firstVisit): the logo's staircase cuts the
 * word «open» in two; a tap or a pull on it opens the site and says the word. It is in the page's own
 * HTML, so it shows before any script runs. Signing in stays one tap away, and the pill at the top holds
 * the site's language and the language to learn.
 */
export function Opening({
  language,
  onLanguage,
  onOpen,
  onOpened,
}: {
  language: SupportLocale;
  onLanguage: (language: SupportLocale) => void;
  /** The door starts to open. */
  onOpen: (learn: TargetLanguage) => void;
  /** It has opened: the next screen may come. */
  onOpened: () => void;
}) {
  const t = OPENING[language];
  const live = useLive();
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [opening, setOpening] = useState(false);
  const [bar, setBar] = useState<0 | 1 | 2 | 3>(0);
  const [headed, setHeaded] = useState(false);
  const words = useFiveWords(0);
  const [picking, setPicking] = useState(false);
  const [learn, setLearn] = useState<TargetLanguage>("en");
  const [leaving, setLeaving] = useState(false);
  const google = useRef<HTMLFormElement>(null);
  const start = useRef<{ x: number; y: number; far: number } | null>(null);
  const begun = useRef(false);

  useEffect(() => warm(["open", "door", "book", "window"]), []);

  async function open() {
    if (begun.current || leaving) return;
    begun.current = true;
    wake();
    startClock();
    setDragging(false);
    setOpening(true);
    setPull(1.02);
    onOpen(learn);
    void playClip("open", "open");
    await wait(420);
    for (const n of [1, 2, 3] as const) {
      if (!live()) return;
      setBar(n);
      note(n - 1);
      await wait(260);
    }
    if (!live()) return;
    setHeaded(true);
    words.light(1);
    await wait(700);
    if (live()) onOpened();
  }

  /** Saves the language showing as the visitor's, so the page after signing in already has one. */
  async function leaveFor(go: () => void) {
    setLeaving(true);
    await setPreferredLanguageAction(language).catch(() => undefined);
    go();
  }
  const signIn = () => leaveFor(() => window.location.assign("/login"));
  // Google refuses its page inside Facebook's and Instagram's browsers; the sign-up page there shows
  // how to open the site outside them instead.
  const withGoogle = () =>
    leaveFor(() => {
      if (detectInAppBrowser(navigator.userAgent)) window.location.assign("/register");
      else google.current?.requestSubmit();
    });

  async function pickLearn(next: TargetLanguage) {
    setLearn(next);
    await fetch("/api/learn-language", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: next, asked: true }),
    }).catch(() => undefined);
  }

  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    if (begun.current || event.button > 0) return;
    start.current = { x: event.clientX, y: event.clientY, far: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };
  const drag = (event: PointerEvent<HTMLButtonElement>) => {
    const from = start.current;
    if (!from) return;
    from.far =
      Math.hypot(event.clientX - from.x, event.clientY - from.y) / event.currentTarget.clientWidth;
    setPull(Math.min(0.9, from.far * 1.5));
  };
  const drop = (cancelled: boolean) => {
    const from = start.current;
    if (!from) return;
    start.current = null;
    setDragging(false);
    // A tap or a real pull opens it; a small slip closes it again.
    if (!cancelled && (from.far < 0.02 || from.far > 0.07)) void open();
    else setPull(0);
  };

  const word = (
    <span className={styles.openWord} aria-hidden="true">
      open
    </span>
  );
  return (
    <div
      className={styles.layer}
      role="dialog"
      aria-modal="true"
      aria-label={t.go}
      lang={language}
      dir="ltr"
    >
      <LockBodyScroll />
      <form ref={google} action={signInWithGoogle} hidden>
        <input type="hidden" name="next" value="/learn" />
      </form>
      <div className={styles.app}>
        <Head lit={words.lit} news={words.news} hidden={!headed} />
        <div className={styles.behind}>
          <div>
            <LogoStairs n={bar} />
            <b className={cn(bar > 1 && styles.seen)}>{t.means}</b>
          </div>
        </div>
        <button
          type="button"
          className={cn(
            styles.seam,
            !dragging && !opening && styles.seamIdle,
            dragging && styles.seamDragged,
          )}
          aria-label={`open: ${t.hint}`}
          disabled={opening}
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={() => drop(false)}
          onPointerCancel={() => drop(true)}
          // Enter and Space: a pointer's own click arrives after `drop` and finds it begun.
          onClick={() => void open()}
        >
          <span
            className={cn(styles.half, styles.upper)}
            style={pull ? { transform: `translate(${-pull * 22}%, ${-pull * 100}%)` } : undefined}
          >
            <i />
            {word}
          </span>
          <span
            className={cn(styles.half, styles.lower)}
            style={pull ? { transform: `translate(${pull * 22}%, ${pull * 100}%)` } : undefined}
          >
            <i className={styles.pinkEdge} />
            <span className={styles.lowerDoor}>{word}</span>
          </span>
        </button>
        <div
          className={cn(styles.front, opening && styles.frontGone)}
          style={pull && !opening ? { opacity: 1 - Math.min(1, pull * 3) } : undefined}
          inert={opening}
        >
          <div className={styles.frontHead}>
            <Wordmark />
            <span className={styles.pills}>
              <button type="button" className={styles.pill} onClick={() => setPicking(true)}>
                {LOCALE_META[language].nativeLabel}
              </button>
              <button type="button" className={styles.pill} disabled={leaving} onClick={signIn}>
                {t.signIn}
              </button>
            </span>
          </div>
          <div className={styles.frontFoot}>
            <p dir="auto">{t.hint}</p>
            <button
              type="button"
              className={cn(styles.button, styles.buttonDoor)}
              onClick={() => void open()}
            >
              {t.go}
            </button>
            <button
              type="button"
              className={cn(styles.button, styles.buttonWhite)}
              disabled={leaving}
              onClick={withGoogle}
            >
              <GoogleIcon className={styles.googleIcon} />
              {t.google}
            </button>
          </div>
        </div>
        {picking && (
          <Sheet title={t.language} onClose={() => setPicking(false)}>
            <div className={styles.options}>
              {SUPPORT_LOCALES.map((one) => (
                <button
                  key={one}
                  type="button"
                  lang={one}
                  aria-pressed={one === language}
                  onClick={() => onLanguage(one)}
                >
                  {LOCALE_META[one].nativeLabel}
                </button>
              ))}
            </div>
            <p dir="auto">{t.learn}</p>
            <div className={styles.options}>
              {(["en", "de"] as const).map((one) => (
                <button
                  key={one}
                  type="button"
                  aria-pressed={one === learn}
                  onClick={() => void pickLearn(one)}
                >
                  {one === "en" ? t.english : t.german}
                </button>
              ))}
            </div>
            <button type="button" className={styles.button} onClick={() => setPicking(false)}>
              {t.done}
            </button>
          </Sheet>
        )}
      </div>
    </div>
  );
}
