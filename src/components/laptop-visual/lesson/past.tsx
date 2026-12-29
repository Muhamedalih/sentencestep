"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import type { CompletedStorySentence } from "@/components/learning/story-previous-sentences";
import { pv } from "@/components/phone-visual/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { useSentenceReplay } from "@/hooks/use-sentence-replay";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./lesson.module.css";

/**
 * The sentences already typed, as one quiet list at the lesson's left (permission laptopVisual); a press
 * plays one again. It can be hidden, which leaves a small button with their number in its place. A daily
 * lesson keeps its picture above the list.
 */
export function LaptopLessonPast({
  sentences,
  picture,
  hidden,
  onToggle,
  voiceId,
}: {
  sentences: readonly CompletedStorySentence[];
  picture?: ReactNode;
  hidden: boolean;
  onToggle: () => void;
  voiceId?: string | null;
}) {
  const { locale, dir, t } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  const replay = useSentenceReplay(voiceId);
  const list = useRef<HTMLOListElement>(null);
  const count = sentences.length;
  // The newest stays in view once the list is longer than the page.
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [count, hidden]);

  if (hidden)
    return (
      <div className={styles.past}>
        {(count > 0 || picture) && (
          <button
            type="button"
            className={styles.handle}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onToggle}
            aria-label={t.lesson.storyPanelShow}
            title={t.lesson.storyPanelShow}
          >
            <PanelLeftOpen size={20} aria-hidden="true" />
            {count > 0 && <em>{count}</em>}
          </button>
        )}
      </div>
    );
  return (
    <div className={styles.past} data-line={count > 0 || picture ? "" : undefined} dir="ltr">
      {(count > 0 || picture) && (
        <div className={styles.list}>
          {picture && <div className={styles.picture}>{picture}</div>}
          <div className={styles.top}>
            <span className={pv.ar}>{s.past}</span>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={onToggle}
              aria-label={t.lesson.storyPanelHide}
              title={t.lesson.storyPanelHide}
            >
              <PanelLeftClose size={18} aria-hidden="true" />
            </button>
          </div>
          <ol ref={list} data-past-list="">
            {sentences.map((sentence) => (
              <li key={sentence.id}>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() =>
                    void replay({
                      id: sentence.id,
                      text: sentence.text,
                      audioUrl: sentence.audioUrl,
                    })
                  }
                >
                  <i>{sentence.number}</i>
                  <span>
                    {sentence.shown ?? sentence.text}
                    {sentence.translation && sentence.translation !== sentence.text && (
                      <small className={pv.ar} dir={dir} style={{ textAlign: "left" }}>
                        {sentence.translation}
                      </small>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
