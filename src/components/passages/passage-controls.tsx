"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Gauge, Headphones, Languages } from "lucide-react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { formatPlaybackRate } from "@/lib/passages/prefs";
import { cn } from "@/lib/utils";

/**
 * The reader's three switches, in one small toolbar in the header: listen-only
 * (hides the text so the part has to be understood by ear), the narration speed
 * and the Arabic translation. A switch that is on sits raised in the toolbar,
 * lit with the brand colour; each press has the same sink-and-spring feel as
 * every Passages button. Each one is a per-device preference; on a phone only the
 * icons stay, so the toolbar never crowds the back link.
 */

/** How many visits to the reader show the phone toolbar's names before they fold to icons. */
const PEEK_VISITS = 3;
const PEEK_KEY = "reader-toolbar-peeks";
/** How long the names stay open on arrival, and after a switch is pressed. */
const PEEK_ARRIVAL_MS = 2200;
const PEEK_PRESS_MS = 1500;

/**
 * Permission microMotion (08 expanding buttons): on a phone the toolbar is icons only, so for the
 * first few visits its names open beside the icons and fold away after a moment, and a pressed
 * switch opens its own name for a moment ("Translation" as it turns on). A laptop always shows them.
 */
function usePeek(on: boolean) {
  const [peek, setPeek] = useState<string | null>(null);
  const timer = useRef(0);
  const show = (which: string, ms: number) => {
    window.clearTimeout(timer.current);
    setPeek(which);
    timer.current = window.setTimeout(() => setPeek(null), ms);
  };
  useEffect(() => {
    if (!on) return;
    let seen = PEEK_VISITS;
    try {
      seen = Number(localStorage.getItem(PEEK_KEY) ?? 0);
      if (seen < PEEK_VISITS) localStorage.setItem(PEEK_KEY, String(seen + 1));
    } catch {
      // storage off: no arrival peek
    }
    if (seen >= PEEK_VISITS) return;
    const start = window.setTimeout(() => {
      setPeek("all");
      timer.current = window.setTimeout(() => setPeek(null), PEEK_ARRIVAL_MS);
    }, 500);
    return () => window.clearTimeout(start);
  }, [on]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { peek, show };
}

/** A switch's name: always beside the icon on a laptop; on a phone only while it peeks (see usePeek). */
function SwitchName({ text, peeking }: { text: string; peeking: boolean | null }) {
  if (peeking === null) return <span className="hidden md:inline">{text}</span>;
  return (
    <span
      className={cn(
        "overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 ease-out motion-reduce:transition-none md:max-w-none md:opacity-100",
        peeking ? "max-w-32 opacity-100" : "max-w-0 opacity-0 max-md:-ms-1.5",
      )}
    >
      {text}
    </span>
  );
}

function ToolbarSwitch({
  active = false,
  disabled = false,
  label,
  title,
  onClick,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  label: string;
  title?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={label}
      title={title}
      className={cn(
        "passage-btn focus-visible:ring-ring flex h-8 items-center gap-1.5 rounded-xl px-2.5 text-[0.82rem] font-medium outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3 pointer-coarse:h-10",
        active
          ? "bg-background text-primary shadow-[0_1px_2px_rgb(0_0_0/0.28),0_0_0_1px_color-mix(in_oklab,var(--primary)_38%,transparent)]"
          : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] disabled:hover:bg-transparent",
      )}
    >
      {children}
    </button>
  );
}

export function PassageControls({
  examOnly = false,
  audioAvailable,
  listenOnly,
  listenOnlyLocked = false,
  onToggleListenOnly,
  rate,
  onCycleRate,
  translationAvailable,
  translation,
  onToggleTranslation,
}: {
  /** The full exam is on screen: nothing is read aloud there, so only the translation switch stays. */
  examOnly?: boolean;
  /** The current part has a clip for every sentence. */
  audioAvailable: boolean;
  /** What this part looks like right now: true while the text is hidden. */
  listenOnly: boolean;
  /** The switch is held still (while a question is open the text is already blurred or revealed, and changing mode would only confuse). */
  listenOnlyLocked?: boolean;
  onToggleListenOnly: () => void;
  rate: number;
  onCycleRate: () => void;
  translationAvailable: boolean;
  translation: boolean;
  onToggleTranslation: () => void;
}) {
  const { t } = useLocale();
  const microMotion = useFeatures().rollouts.microMotion;
  const { peek, show } = usePeek(microMotion);
  /** null without the permission (the plain laptop-only names). */
  const peeking = (which: string) => (microMotion ? peek === "all" || peek === which : null);
  const pressed = (which: string, action: () => void) => () => {
    action();
    if (microMotion) show(which, PEEK_PRESS_MS);
  };

  if (examOnly && !translationAvailable) return null;

  return (
    <div className="bg-foreground/[0.06] flex items-center gap-0.5 rounded-2xl p-1">
      {!examOnly && (
        <ToolbarSwitch
          active={listenOnly && audioAvailable}
          disabled={!audioAvailable || listenOnlyLocked}
          label={t.passages.listenOnly}
          title={audioAvailable ? undefined : t.passages.audioMissing}
          onClick={pressed("listen", onToggleListenOnly)}
        >
          <Headphones className="size-4" aria-hidden="true" />
          <SwitchName text={t.passages.listenOnly} peeking={peeking("listen")} />
        </ToolbarSwitch>
      )}

      {!examOnly && (
        <ToolbarSwitch
          disabled={!audioAvailable}
          label={`${t.passages.speed}: ${formatPlaybackRate(rate)}`}
          onClick={onCycleRate}
        >
          <Gauge className="size-4" aria-hidden="true" />
          <span className="min-w-[2.25rem] text-start tabular-nums" dir="ltr">
            {formatPlaybackRate(rate)}
          </span>
        </ToolbarSwitch>
      )}

      {translationAvailable && (
        <ToolbarSwitch
          active={translation}
          label={t.passages.translation}
          onClick={pressed("translation", onToggleTranslation)}
        >
          <Languages className="size-4" aria-hidden="true" />
          <SwitchName text={t.passages.translation} peeking={peeking("translation")} />
        </ToolbarSwitch>
      )}
    </div>
  );
}
