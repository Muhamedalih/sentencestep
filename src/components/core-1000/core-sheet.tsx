"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useUpgradeSwap } from "@/components/billing/use-upgrade-swap";
import { useLocale } from "@/components/providers/locale-provider";
import { CORE_TWIN_TOPICS } from "@/data/word-lists/core-1000-map";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { upgradePhase } from "@/lib/billing/upgrade-swap";
import { loadCoreWordClipsAction } from "@/lib/core-1000/audio-action";
import {
  fromTopic,
  setHref,
  twinTopicId,
  type CorePart,
  type CoreSetView,
} from "@/lib/core-1000/model";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

import type { FreeStart } from "./free-start";
import { useCoreMeanings } from "./use-core-meanings";
import { useCoreStrings, useFreeStrings } from "./use-road-strings";
import styles from "./core.module.css";

export function say(word: string, url: string | undefined) {
  if (url) {
    void new Audio(url).play().catch(() => undefined);
    return;
  }
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

/**
 * Screen C of «الأساس» (permission core1000): the sheet a tap on a set opens. The set's five words, each
 * saying itself when tapped, the ones already known ticked; a line on the ones known from a topic; the
 * steps of a round; one button.
 */
export function CoreSheet({
  view,
  part,
  completed,
  free,
  onClose,
}: {
  view: CoreSetView;
  part: CorePart;
  completed: ReadonlySet<string>;
  /** The learner's free first station (permission wordsFreeStart); undefined: it does not concern them. */
  free?: FreeStart;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const f = useFreeStrings();
  const ar = locale === "ar";
  const { ready, meaningOf, dir } = useCoreMeanings();
  const close = useRef<HTMLButtonElement>(null);
  const swap = useUpgradeSwap(onClose);
  const [clips, setClips] = useState<Record<string, string>>({});
  const { set, state, fresh } = view;
  const quiet = useQuietCalls();

  useEffect(() => {
    let live = true;
    const ids = set.words.map((word) => word.id);
    void (quiet ? quietCall("wordClips", ids) : loadCoreWordClipsAction(ids))
      .then((found) => live && setClips(found))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [set, quiet]);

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
    // Opened afresh for every set.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const freshIds = new Set(fresh.map((word) => word.id));
  const twins = set.words.filter((word) => fromTopic(word, completed));
  const topicNames = [
    ...new Set(
      twins.flatMap((word) =>
        word.twins
          .filter((twin) => completed.has(twin))
          .map((twin) => CORE_TWIN_TOPICS[twinTopicId(twin, word.word)])
          .filter((topic): topic is readonly [string, string] => Boolean(topic))
          .map((topic) => (ar ? `«${topic[1]}»` : topic[0])),
      ),
    ),
  ];
  const topics =
    topicNames.length === 0
      ? s.topicsWord
      : topicNames.length === 1
        ? `${ar ? "موضوع " : ""}${topicNames[0]}`
        : topicNames.join(ar ? " و" : " and ");

  let why: string | null = null;
  if (state === "locked")
    why = !free?.stage ? s.premiumNote : free.done ? f.whyDone : f.whyOpen(free.stage);
  else if (fresh.length === 0) why = state === "auto" ? s.allKnown : s.doneNote;
  else if (twins.length > 0) why = s.why(twins.length, topics, fresh.length);

  return (
    <div className={styles.root}>
      <LockBodyScroll />
      <div className={styles.veil} data-swap={swap} onClick={onClose} aria-hidden="true" />
      <div
        className={styles.sheet}
        data-swap={swap}
        role="dialog"
        aria-modal="true"
        aria-label={s.sheetTitle(set.stage, set.part, set.n)}
        dir={ar ? "rtl" : "ltr"}
      >
        <div className={styles.grab} />
        <h3>{s.sheetTitle(set.stage, set.part, set.n)}</h3>
        <div className={styles.sub}>{ar ? part.titleAr : part.title}</div>
        <div className={styles.wl}>
          {set.words.map((word) => {
            const ok = !freshIds.has(word.id);
            return (
              <button
                key={word.id}
                type="button"
                data-ok={ok ? "" : undefined}
                onClick={() => say(word.word, clips[word.id])}
                aria-label={s.listen(word.word)}
              >
                <i aria-hidden="true">{ok ? "✓" : "▶"}</i>
                <b>{word.word}</b>
                <small dir={dir}>{ready ? meaningOf(word) : ""}</small>
              </button>
            );
          })}
        </div>
        {why && <div className={styles.why}>{why}</div>}
        {state !== "locked" && fresh.length > 0 && (
          <div className={styles.steps} aria-hidden="true">
            <div>
              <i>{ar ? "ع" : "Aa"}</i>
              {s.stepMeaning}
            </div>
            <div>
              <i>___</i>
              {s.stepSentence}
            </div>
            <div>
              <i>▶</i>
              {s.stepListen}
            </div>
            <div>
              <i>⌨</i>
              {s.stepType}
            </div>
          </div>
        )}
        {state === "locked" ? (
          <Link href="/upgrade" prefetch={false} className={styles.btn} data-tone="p">
            {free ? f.unlock : s.getPremium}
          </Link>
        ) : fresh.length > 0 ? (
          <Link href={setHref(set)} prefetch={false} className={styles.btn} data-tone="p">
            {s.startSet(fresh.length)}
          </Link>
        ) : (
          <Link
            href={`${setHref(set)}&review=1`}
            prefetch={false}
            className={styles.btn}
            data-tone="o"
          >
            {s.review}
          </Link>
        )}
        <button ref={close} type="button" className={styles.btn} data-tone="q" onClick={onClose}>
          {s.later}
        </button>
      </div>
    </div>
  );
}
