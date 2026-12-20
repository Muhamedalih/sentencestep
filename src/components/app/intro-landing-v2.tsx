"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Volume2 } from "lucide-react";

import { GoogleIcon } from "@/components/auth/google-icon";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { Logo } from "@/components/layout/logo";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { detectInAppBrowser } from "@/lib/analytics/attribution";
import { signInWithGoogle } from "@/lib/supabase/auth-actions";
import { cn } from "@/lib/utils";

/**
 * The intro lesson's five sentences, in order — the approved short opener text
 * (owner, 2026-11-10: «اعتمد النص»), copied here rather than read from the
 * database so the start page needs no request to show them.
 */
const OPENER_SENTENCES = [
  "Learning English can be simple.",
  "You listen, you type, you learn.",
  "Make a mistake, try again.",
  "English starts to feel natural.",
  "Take your first step.",
] as const;

const TYPE_INTERVAL_MS = 110;
const SENTENCE_PAUSE_MS = 2200;
const START_DELAY_MS = 800;

/**
 * Permission welcomeV2: the start page «فحمي هادئ» (approved mock-up
 * reports/welcome-mockup-2026-12-20/v3.html). IntroLanding renders this in its
 * place and keeps every decision (when it shows, continuing, signing in); this
 * is only the page. Two equal buttons side by side: «Start the first lesson»
 * and «Continue with Google», which signs a visitor in or makes their account
 * in one tap — the owner wants more visitors signed up, so it is never hidden.
 * Email accounts keep «Sign in» at the top.
 */
export function IntroLandingV2({
  onContinue,
  onEmailSignIn,
  persistLocale,
  signingIn,
  headerExtra,
}: {
  onContinue: () => void;
  onEmailSignIn: () => void;
  /** Saves the language showing as the visitor's, so the page after signing in already has one. */
  persistLocale: () => Promise<void>;
  signingIn: boolean;
  /** The short first run's language chips, when it has them. */
  headerExtra?: ReactNode;
}) {
  const { t } = useLocale();
  const strings = t.introLanding;
  const googleFormRef = useRef<HTMLFormElement>(null);
  const [goingToGoogle, setGoingToGoogle] = useState(false);

  // Google refuses its sign-in page inside Facebook's and Instagram's browsers; the sign-up page
  // there shows the open in browser strip instead, so the button leads to it.
  async function handleGoogle() {
    setGoingToGoogle(true);
    await persistLocale();
    if (detectInAppBrowser(navigator.userAgent)) {
      window.location.href = "/register";
      return;
    }
    googleFormRef.current?.requestSubmit();
  }

  const googleButton = (full: boolean) => (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={goingToGoogle}
      className={cn(
        "wv2-google inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-6 text-base font-bold disabled:opacity-80",
        full && "w-full",
      )}
    >
      {goingToGoogle ? (
        <Loader2 aria-hidden="true" className="size-5 animate-spin" />
      ) : (
        <GoogleIcon className="size-5" />
      )}
      {t.auth.googleSignIn}
    </button>
  );

  return (
    <div
      data-welcome-v2=""
      className="bg-background fixed inset-0 z-100 flex flex-col max-md:overflow-y-auto max-md:overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={strings.v2Heading}
    >
      <LockBodyScroll />
      <form ref={googleFormRef} action={signInWithGoogle} hidden>
        <input type="hidden" name="next" value="/learn" />
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 md:px-14 md:pt-6">
        <Logo />
        <div className="flex items-center gap-3">
          {headerExtra}
          <Button
            variant="outline"
            size="sm"
            className="font-semibold"
            disabled={signingIn}
            onClick={onEmailSignIn}
          >
            {t.common.signIn}
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col md:justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 pt-4 md:grid-cols-2 md:gap-20 md:px-14 md:pt-0"
        >
          <div dir="auto" className="flex flex-col items-start">
            <h1 className="text-[1.8rem] leading-snug font-bold text-balance md:text-4xl md:leading-tight xl:text-5xl">
              {strings.v2Heading}
            </h1>
            <p className="text-muted-foreground mt-3 max-w-lg text-[0.95rem] leading-relaxed md:mt-5 md:text-lg">
              {strings.v2Subtitle}
            </p>
            <div className="mt-8 hidden flex-wrap items-center gap-3.5 md:flex">
              <Button size="lg" className="h-14 px-8 text-base font-bold" onClick={onContinue}>
                {strings.v2Start}
              </Button>
              {googleButton(false)}
            </div>
            <p className="text-muted-foreground/80 mt-3 hidden text-sm md:block">
              {strings.v2GoogleNote}
            </p>
          </div>

          <OpenerCard />
        </motion.div>

        <div className="mx-auto mt-5 w-full max-w-6xl px-5 md:mt-14 md:px-14">
          <InsideStrip />
        </div>
      </div>

      {/* Phone: both buttons stay in reach at the bottom, the main one first. */}
      <div className="from-background via-background sticky bottom-0 mt-4 bg-gradient-to-b from-0% via-25% to-transparent px-5 pt-3 pb-6 md:hidden">
        <Button size="lg" className="h-14 w-full text-base font-bold" onClick={onContinue}>
          {strings.v2Start}
        </Button>
        <div className="mt-3">{googleButton(true)}</div>
        <p className="text-muted-foreground/80 mt-2.5 text-center text-xs">
          {strings.v2GoogleNoteShort}
        </p>
      </div>
    </div>
  );
}

/** The three parts of the site, under the page (laptop) or as small chips (phone). */
function InsideStrip() {
  const { t } = useLocale();
  const s = t.introLanding;
  const items = [
    ["A Long Layover", "#3B4A7A", s.v2InsideLessons, s.v2InsideLessonsBody],
    ["The Red Book", "#7A2E3A", s.v2InsideSeries, s.v2InsideSeriesBody],
    ["Word Lists", "#2F5E55", s.v2InsideWords, s.v2InsideWordsBody],
  ] as const;
  return (
    <>
      <div className="flex flex-wrap gap-2 md:hidden">
        {items.map(([, , title]) => (
          <span
            key={title}
            className="border-border text-muted-foreground rounded-full border px-3 py-1.5 text-xs"
          >
            {title}
          </span>
        ))}
      </div>
      <div
        dir="auto"
        className="border-border bg-card hidden grid-cols-3 overflow-hidden rounded-2xl border md:grid"
      >
        {items.map(([cover, color, title, body], index) => (
          <div
            key={title}
            className={cn(
              "flex items-center gap-3.5 px-5 py-4",
              index > 0 && "border-border border-s",
            )}
          >
            <span
              aria-hidden="true"
              dir="ltr"
              className="flex h-[58px] w-[46px] shrink-0 items-end rounded-md p-1.5 font-serif text-[8.5px] leading-tight font-semibold text-white"
              style={{ background: color }}
            >
              {cover}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-semibold">{title}</span>
              <span className="text-muted-foreground mt-0.5 block text-[0.8rem]">{body}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * The lesson card: types the intro lesson's sentences one after another, each with its translation
 * once it is done. A tap (or Tab and Enter) hands it to the visitor: an invisible input takes the
 * keys, so a phone's keyboard opens too. A right letter stays, a wrong one turns orange until the
 * right one comes, as in a real lesson.
 */
function OpenerCard() {
  const { t } = useLocale();
  const s = t.introLanding;
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(reducedMotion ? OPENER_SENTENCES[0].length : 0);
  const [wrong, setWrong] = useState(false);
  const [manual, setManual] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const sentence: string = OPENER_SENTENCES[index] ?? OPENER_SENTENCES[0];
  const done = typed >= sentence.length;
  const translation = s.v2OpenerTranslations[index] ?? "";

  // Plays by itself until the visitor takes over.
  useEffect(() => {
    if (manual || reducedMotion) return;
    const timer = window.setTimeout(
      () => {
        if (typed < sentence.length) {
          setTyped(typed + 1);
          return;
        }
        setIndex((index + 1) % OPENER_SENTENCES.length);
        setTyped(0);
      },
      typed === 0 && index === 0 ? START_DELAY_MS : done ? SENTENCE_PAUSE_MS : TYPE_INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [manual, reducedMotion, typed, index, sentence.length, done]);

  function takeOver() {
    if (!manual) {
      setManual(true);
      position.current = { index: 0, typed: 0 };
      setIndex(0);
      setTyped(0);
      setWrong(false);
    }
    inputRef.current?.focus();
  }

  // Keys can come faster than renders (and a phone may hand over several at once), so each one
  // reads and moves the position kept here, not the one from the last render.
  const position = useRef({ index: 0, typed: 0 });

  function press(char: string) {
    const at = position.current;
    const current = OPENER_SENTENCES[at.index] ?? OPENER_SENTENCES[0];
    if (at.typed >= current.length) {
      if (at.index < OPENER_SENTENCES.length - 1) {
        position.current = { index: at.index + 1, typed: 0 };
        setIndex(at.index + 1);
        setTyped(0);
        setWrong(false);
      }
      return;
    }
    if (char.toLowerCase() === (current[at.typed] ?? "").toLowerCase()) {
      position.current = { index: at.index, typed: at.typed + 1 };
      setTyped(at.typed + 1);
      setWrong(false);
    } else {
      setWrong(true);
    }
  }

  const hint = !manual
    ? s.v2CardHint
    : done
      ? index < OPENER_SENTENCES.length - 1
        ? s.v2CardNext
        : s.v2CardDone
      : s.v2CardTyping;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={s.v2CardHint}
      onClick={takeOver}
      onKeyDown={(event) => {
        if (!manual && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          takeOver();
        }
      }}
      className="border-border relative cursor-text overflow-hidden rounded-[22px] border bg-gradient-to-b from-[#202127] to-[#1c1d22] shadow-[0_5px_0_#121317,0_30px_60px_-30px_rgba(0,0,0,0.6)] outline-none focus-within:border-[#4b57b8] focus-visible:border-[#4b57b8] [html:not(.dark)_&]:from-white [html:not(.dark)_&]:to-white [html:not(.dark)_&]:shadow-[0_5px_0_#d9dadf]"
    >
      <input
        ref={inputRef}
        aria-label={s.v2CardTyping}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value=""
        onChange={(event) => {
          for (const char of event.target.value) press(char);
        }}
        className="absolute size-px opacity-0"
      />
      <div className="flex items-center gap-3 px-5 pt-4 md:px-7 md:pt-5">
        <span className="text-muted-foreground text-[0.8rem] font-semibold whitespace-nowrap">
          {s.v2CardLabel} ·{" "}
          <span className="text-foreground" dir="ltr">
            First Steps
          </span>
        </span>
        <span className="ms-auto flex gap-1.5" dir="ltr" aria-hidden="true">
          {OPENER_SENTENCES.map((_, dot) => (
            <i
              key={dot}
              className={cn(
                "h-[5px] rounded-full transition-all duration-300",
                dot < index
                  ? "w-[22px] bg-[#4b57b8]"
                  : dot === index
                    ? "bg-primary w-[34px]"
                    : "bg-input w-[22px]",
              )}
            />
          ))}
        </span>
      </div>

      <div className="min-h-[170px] px-5 pt-6 pb-1.5 text-left md:min-h-[250px] md:px-7 md:pt-11 md:pb-2.5">
        <p
          dir="ltr"
          className="font-serif text-[1.75rem] leading-[1.3] font-semibold tracking-[-0.01em] md:text-[2.75rem]"
        >
          {sentence.split("").map((char, at) => (
            <span
              key={at}
              className={cn(
                at < typed ? "text-foreground" : "text-foreground/25",
                at === typed && wrong && "text-[#ff7a45]",
                at === typed && manual && "border-primary -ms-px border-s-[3px]",
              )}
            >
              {char}
            </span>
          ))}
        </p>
        <div className="bg-border mt-4 h-[3px] overflow-hidden rounded-full">
          <div
            className="bg-primary h-full transition-[width] duration-150"
            style={{ width: `${Math.round((typed / sentence.length) * 100)}%` }}
          />
        </div>
        {translation && (
          <p
            dir="auto"
            className={cn(
              "text-muted-foreground mt-4 text-start text-[0.95rem] transition-all duration-300 md:text-[1.15rem]",
              done ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
          >
            {translation}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 px-5 pt-3 pb-4 md:px-7 md:pb-5">
        <span
          aria-hidden="true"
          className="bg-primary text-primary-foreground grid size-11 shrink-0 place-items-center rounded-[14px] shadow-[0_3px_0_#4b57b8]"
        >
          <Volume2 className="size-5" />
        </span>
        <span className="text-primary text-[0.9rem] font-semibold">{hint}</span>
        <span className="text-muted-foreground/70 ms-auto hidden text-xs md:inline">
          {s.v2WrongNote}
        </span>
      </div>
    </div>
  );
}
