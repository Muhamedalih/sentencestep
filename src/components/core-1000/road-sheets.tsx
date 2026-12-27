"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useUpgradeSwap } from "@/components/billing/use-upgrade-swap";
import { MapIcon } from "@/components/home-maps/icons";
import path from "@/components/home-maps/words-path.module.css";
import { useLocale } from "@/components/providers/locale-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadCoreWordClipsAction } from "@/lib/core-1000/audio-action";
import { upgradePhase } from "@/lib/billing/upgrade-swap";
import { freeStrings } from "@/lib/core-1000/free-strings";
import { setHref, type CorePart, type CoreWord } from "@/lib/core-1000/model";
import type { RoadPlace } from "@/lib/core-1000/one-road";
import { wordsPathStrings } from "@/lib/home-maps/path-strings";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

import { say } from "./core-sheet";
import { useClips } from "./desk/use-clips";
import { PartArt } from "./part-art";
import type { FreeStart } from "./free-start";
import { useFreeStrings, useRoadStrings } from "./use-road-strings";
import styles from "./words-road.module.css";

/** The old road's sheet (words-path.tsx) for a part of «الأساس»: its picture, a title and what is under it. */
function Sheet({
  part,
  title,
  sub,
  onClose,
  children,
}: {
  part: CorePart;
  title: string;
  sub: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const close = useRef<HTMLButtonElement>(null);
  const swap = useUpgradeSwap(onClose);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      // The upgrade pop-up took this sheet's place: the focus is its own now.
      if (upgradePhase() !== "open") before?.focus?.({ preventScroll: true });
    };
    // Opened afresh for every place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <LockBodyScroll />
      <div className={path.veil} data-swap={swap} onClick={onClose} aria-hidden="true" />
      <div
        className={path.sheet}
        data-swap={swap}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <span className={path.grab} aria-hidden="true" />
        <button
          ref={close}
          type="button"
          className={path.close}
          aria-label={s.close}
          onClick={onClose}
        >
          <MapIcon name="close" size={18} />
        </button>
        <div className={path.sheetHead}>
          <span className={path.sheetCover}>
            <PartArt stage={part.stage} part={part.n} />
          </span>
          <div>
            <b>{title}</b>
            <small>{sub}</small>
          </div>
        </div>
        {children}
      </div>
    </>
  );
}

/** Words that say themselves when tapped, the known ones ticked. */
function SheetWords({
  words,
  ticked,
  topic,
}: {
  words: readonly CoreWord[];
  ticked: ReadonlySet<string>;
  /** The German topic they are from (permission germanSame). */
  topic?: string;
}) {
  return topic ? (
    <TopicWords words={words} ticked={ticked} topic={topic} />
  ) : (
    <CoreWords words={words} ticked={ticked} />
  );
}

function TopicWords({
  words,
  ticked,
  topic,
}: {
  words: readonly CoreWord[];
  ticked: ReadonlySet<string>;
  topic: string;
}) {
  const clip = useClips(
    words.map((word) => word.word),
    topic,
  );
  return <WordButtons words={words} ticked={ticked} clipOf={(word) => clip(word.word)} />;
}

function CoreWords({ words, ticked }: { words: readonly CoreWord[]; ticked: ReadonlySet<string> }) {
  const [clips, setClips] = useState<Record<string, string>>({});
  const ids = words.map((word) => word.id).join(",");
  const quiet = useQuietCalls();
  useEffect(() => {
    let live = true;
    const asked = ids.split(",");
    void (quiet ? quietCall("wordClips", asked) : loadCoreWordClipsAction(asked))
      .then((found) => live && setClips(found))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [ids, quiet]);
  return <WordButtons words={words} ticked={ticked} clipOf={(word) => clips[word.id]} />;
}

function WordButtons({
  words,
  ticked,
  clipOf,
}: {
  words: readonly CoreWord[];
  ticked: ReadonlySet<string>;
  clipOf: (word: CoreWord) => string | undefined;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  return (
    <div className={path.words} dir="ltr">
      {words.map((word) => {
        const ok = ticked.has(word.id);
        const clip = clipOf(word);
        return (
          <button
            key={word.id}
            type="button"
            data-ok={ok ? "" : undefined}
            disabled={!clip}
            onClick={() => say(clip)}
            aria-label={clip ? s.listen(word.word) : undefined}
          >
            {(ok || clip) && <i aria-hidden="true">{ok ? "✓" : "♪"}</i>}
            {word.word}
          </button>
        );
      })}
    </div>
  );
}

/** What a tap on a set opens before its round. */
export function SetSheet({
  part,
  place,
  studied,
  free,
  onMine,
  onClose,
}: {
  part: CorePart;
  place: RoadPlace;
  /** Words really learned: ticked (never the ones a test counted). */
  studied: ReadonlySet<string>;
  /** The learner's free first station (permission wordsFreeStart); undefined: it does not concern them. */
  free?: FreeStart;
  onMine: () => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const r = useRoadStrings();
  const f = useFreeStrings();
  const ar = locale === "ar";
  const { set, state, locked } = place;

  const link = (href: string, tone: string, label: string) => (
    <Link href={href} prefetch={false} className={path.btn} data-tone={tone}>
      {label}
    </Link>
  );
  let note: string | null = null;
  let buttons: ReactNode;
  if (state === "done") {
    buttons = link(`${setHref(set)}&review=1`, "green", s.review);
  } else if (locked) {
    // A set the test counted in a Premium stage is still a Premium set.
    note = !free?.stage
      ? s.premiumNote
      : free.done
        ? f.whyDone
        : free.stage === set.stage
          ? f.whyOpen(free.stage)
          : f.used(set.stage, free.stage);
    buttons = link("/upgrade", "blue", f.unlock);
  } else if (state === "skip") {
    note = r.skipNote;
    buttons = link(setHref(set), "blue", r.study);
  } else if (state === "now") {
    buttons = link(
      setHref(set),
      "blue",
      place.fresh.length < set.words.length ? s.goOnPart(set.n) : s.startPart(set.n),
    );
  } else {
    note = r.openNote;
    buttons = (
      <>
        <button
          type="button"
          className={path.btn}
          data-tone="blue"
          onClick={() => {
            onClose();
            onMine();
          }}
        >
          {r.goMine}
        </button>
        {link(setHref(set), "outline", s.startAnyway(set.n))}
      </>
    );
  }

  return (
    <Sheet
      part={part}
      title={s.part(set.n)}
      sub={r.setSub(ar ? part.titleAr : part.title, part.stage)}
      onClose={onClose}
    >
      <SheetWords words={set.words} ticked={studied} topic={set.groupId} />
      {note && (
        <p className={path.why} data-tone="grey">
          {note}
        </p>
      )}
      {buttons}
      {state !== "open" && (
        <button type="button" className={path.quiet} onClick={onClose}>
          {s.notNow}
        </button>
      )}
    </Sheet>
  );
}

/** The list button of a part's banner: its 25 words. */
export function PartListSheet({
  part,
  studied,
  locked,
  onClose,
}: {
  part: CorePart;
  studied: ReadonlySet<string>;
  locked: boolean;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const r = useRoadStrings();
  const words = part.sets.flatMap((set) => set.words);
  return (
    <Sheet
      part={part}
      title={locale === "ar" ? part.titleAr : part.title}
      sub={r.listSub(words.length, part.stage)}
      onClose={onClose}
    >
      <div className={styles.list}>
        <SheetWords words={words} ticked={studied} topic={part.sets[0]?.groupId} />
      </div>
      {locked && (
        <Link href="/upgrade" prefetch={false} className={path.btn} data-tone="blue">
          {freeStrings(locale).unlock}
        </Link>
      )}
      <button type="button" className={path.btn} data-tone="outline" onClick={onClose}>
        {s.close}
      </button>
    </Sheet>
  );
}
