"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { detectInAppBrowser } from "@/lib/analytics/attribution";
import { FIVE_WORDS, OBJECTS, OBJECT_WORDS, OPENING } from "@/lib/first-visit/content";
import { setPreferredLanguageAction } from "@/lib/i18n/locale-actions";
import { LOCALE_META, SUPPORT_LOCALES, type SupportLocale } from "@/lib/i18n/locales";
import { settleLearnLanguage } from "@/lib/learn-choice";
import { TARGET_LANGUAGES, isTargetLanguage, type TargetLanguage } from "@/lib/learn-language";
import { signInWithGoogle } from "@/lib/supabase/auth-actions";
import { cn } from "@/lib/utils";

import { Flag, LogoStairs, Wordmark } from "./drawings";
import { Head, Sheet, startClock, useFiveWords, useLive, wait } from "./parts";
import { note, playClip, wake, warm } from "./sound";
import styles from "./first-visit.module.css";

/**
 * The first screen of the site for a new visitor (permission firstVisit): the logo's staircase cuts the
 * word «open» in two; a tap or a pull on it opens the site and says the word. It is in the page's own
 * HTML, so it shows before any script runs. Signing in stays one tap away. The panel over the button
 * holds the visitor's language and the one to learn, both already chosen: most visitors touch neither.
 * For a learner of German the word is «offen» (approved mock-up: reports/start-languages-2026-12-22).
 */
export function Opening({
  language,
  learn,
  onLanguage,
  onLearn,
  onOpen,
  onOpened,
}: {
  language: SupportLocale;
  learn: TargetLanguage;
  onLanguage: (language: SupportLocale) => void;
  onLearn: (learn: TargetLanguage) => void;
  /** The door starts to open. */
  onOpen: () => void;
  /** It has opened: the next screen may come. */
  onOpened: () => void;
}) {
  const t = OPENING[language];
  const dir = language === "ar" ? "rtl" : "ltr";
  const live = useLive();
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [opening, setOpening] = useState(false);
  const [bar, setBar] = useState<0 | 1 | 2 | 3>(0);
  const [headed, setHeaded] = useState(false);
  const words = useFiveWords(0);
  const [picking, setPicking] = useState<"mine" | "learn" | null>(null);
  const [swapped, setSwapped] = useState(false);
  const first = FIVE_WORDS[learn][0]!;
  const [leaving, setLeaving] = useState(false);
  const google = useRef<HTMLFormElement>(null);
  const start = useRef<{ x: number; y: number; far: number } | null>(null);
  const begun = useRef(false);

  useEffect(
    () => warm([first.clip, ...OBJECTS.map((name) => OBJECT_WORDS[learn][name].clip)]),
    [learn, first],
  );

  async function open() {
    if (begun.current || leaving) return;
    begun.current = true;
    wake();
    startClock();
    setDragging(false);
    setOpening(true);
    setPull(1.02);
    onOpen();
    void playClip(first.clip, first.word, undefined, learn);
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

  /** Saves the two languages showing as the visitor's, so the page after signing in already has them. */
  async function leaveFor(go: () => void) {
    setLeaving(true);
    await Promise.all([
      setPreferredLanguageAction(language).catch(() => undefined),
      settleLearnLanguage(learn),
    ]);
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

  /** The word on the staircase changes to the language's own, and is heard. */
  function pickLearn(next: TargetLanguage) {
    setPicking(null);
    if (next === learn) return;
    wake();
    onLearn(next);
    setSwapped(true);
    const { clip, word } = FIVE_WORDS[next][0]!;
    void playClip(clip, word, undefined, next);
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
    <span
      key={first.word}
      className={cn(styles.openWord, swapped && styles.openWordNew)}
      aria-hidden="true"
    >
      {first.word}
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
        <Head learn={learn} lit={words.lit} news={words.news} hidden={!headed} />
        <div className={styles.behind}>
          <div>
            <LogoStairs n={bar} />
            <b className={cn(bar > 1 && styles.seen)}>{t.means[learn]}</b>
          </div>
        </div>
        <button
          type="button"
          className={cn(
            styles.seam,
            !dragging && !opening && styles.seamIdle,
            dragging && styles.seamDragged,
          )}
          aria-label={`${first.word}: ${t.hint}`}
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
            <button type="button" className={styles.pill} disabled={leaving} onClick={signIn}>
              {t.signIn}
            </button>
          </div>
          <div className={styles.frontFoot} dir={dir}>
            <p>{t.hint}</p>
            <div className={styles.twoLanguages}>
              {(
                [
                  ["mine", language, t.mine, LOCALE_META[language].nativeLabel],
                  ["learn", learn, t.learn, t.names[learn]],
                ] as const
              ).map(([which, id, label, name]) => (
                <button
                  key={which}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setPicking(which)}
                >
                  <Flag of={id} />
                  <span>
                    <small>{label}</small>
                    <b>{name}</b>
                  </span>
                </button>
              ))}
            </div>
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
          <Sheet
            title={picking === "mine" ? t.askMine : t.askLearn}
            onClose={() => setPicking(null)}
          >
            <LanguageList
              chosen={picking === "mine" ? language : learn}
              languages={
                picking === "mine"
                  ? SUPPORT_LOCALES.map((id) => ({ id, name: LOCALE_META[id].nativeLabel }))
                  : TARGET_LANGUAGES.map((id) => ({ id, name: t.names[id], holds: t.holds[id] }))
              }
              dir={dir}
              onPick={(id) => {
                if (isTargetLanguage(id)) return pickLearn(id);
                setPicking(null);
                onLanguage(id);
              }}
            />
          </Sheet>
        )}
      </div>
    </div>
  );
}

type AnyLanguage = SupportLocale | TargetLanguage;

/** The rows of a sheet: a flag, the language, what it holds, and a tick on the chosen one. */
function LanguageList({
  chosen,
  languages,
  dir,
  onPick,
}: {
  chosen: AnyLanguage;
  languages: readonly { id: AnyLanguage; name: string; holds?: string }[];
  dir: "ltr" | "rtl";
  onPick: (id: AnyLanguage) => void;
}) {
  return (
    <div className={styles.languages} dir={dir}>
      {languages.map(({ id, name, holds }) => (
        <button key={id} type="button" aria-pressed={id === chosen} onClick={() => onPick(id)}>
          <Flag of={id} />
          <span>
            <b>{name}</b>
            {holds && <small>{holds}</small>}
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 12.500 4.500 4.500L19 7.500" />
          </svg>
        </button>
      ))}
    </div>
  );
}
