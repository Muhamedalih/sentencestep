"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";

import { PronunciationButton } from "@/components/learning/pronunciation-button";
import { useLocale } from "@/components/providers/locale-provider";
import type { StoryWordQuizQuestion } from "@/lib/content/story-word-quiz";

import styles from "./look.module.css";

/** How long the answer stays before the story carries on by itself. */
const ANSWERED_MS = 1250;

/**
 * A story's word question asked inside its own sentence (permission lessonLook): the sentence stays where it
 * was with the word underlined, and the four meanings stand in the translation's place. One pick settles it.
 * The word is said once, in the story's voice, and Shift says it again, as in StoryWordQuiz. That one is the
 * same question on a screen of its own, for whoever does not have this look.
 *
 * On a laptop and a tablet it stands out of the translation's room so that the sentence does not move. Where there is not
 * enough page under it, the whole group is lifted by what is missing, and a long sentence's lines come closer.
 */
export function SentenceQuestion({
  question,
  voiceId,
  onResult,
  onDone,
}: {
  question: StoryWordQuizQuestion;
  voiceId?: string | null;
  /** At the pick. */
  onResult: (correct: boolean) => void;
  /** Once, when the story may carry on. */
  onDone: () => void;
}) {
  const { t, dir } = useLocale();
  const promptId = useId();
  const root = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [flows, setFlows] = useState(false);
  const answered = picked !== null;

  // Latest callbacks via refs: the timer below outlives the render that started it.
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const doneRef = useRef(false);
  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDoneRef.current();
  }, []);

  const choose = useCallback(
    (index: number) => {
      if (picked !== null) return;
      setPicked(index);
      onResultRef.current(index === question.answerIndex);
    },
    [picked, question.answerIndex],
  );

  useEffect(() => {
    if (!answered) return;
    const timer = window.setTimeout(finish, ANSWERED_MS);
    return () => window.clearTimeout(timer);
  }, [answered, finish]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (!answered && /^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index >= question.options.length) return;
        event.preventDefault();
        choose(index);
      } else if (answered && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        finish();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answered, question.options.length, choose, finish]);

  useLayoutEffect(() => {
    const block = root.current;
    const options = block?.querySelector("[role=group]");
    const group = block?.closest<HTMLElement>("[data-look-group]");
    const column = block?.closest<HTMLElement>("[data-look-column]");
    if (!block || !options || !group || !column) return;
    const laptop = window.matchMedia("(min-width: 768px)").matches;
    // It is measured where it will stand, not where its arrival starts from.
    const arriving = new DOMMatrixReadOnly(getComputedStyle(block).transform).m42;
    const measure = () => {
      const frame = column.getBoundingClientRect();
      const bar = column.querySelector("[data-look-bar]")?.getBoundingClientRect();
      const floor = (bar && bar.height > 0 ? bar.top : frame.bottom) - 14;
      const asked = group.querySelector("[data-asked-word]") ?? group;
      return {
        /** What the options lack under them. */
        over: options.getBoundingClientRect().bottom - arriving - floor,
        /** What is free above the sentence. */
        room: (group.firstElementChild ?? group).getBoundingClientRect().top - frame.top,
        /** How far the page may go before the word asked about, and its meaning over it, leave it. */
        reach: asked.getBoundingClientRect().top - frame.top - (laptop ? 48 : 32),
      };
    };
    const cleanUp = () => {
      group.style.transform = "";
      delete group.dataset.tight;
    };
    let { over, room, reach } = measure();
    if (over <= 0) return;
    if (over > (laptop ? room : 0)) {
      // A long sentence on a low screen: its lines come closer first.
      group.dataset.tight = "";
      ({ over, room, reach } = measure());
      if (over <= 0) return cleanUp;
    }
    if (laptop && over <= room) {
      group.style.transform = `translateY(${-Math.ceil(over)}px)`;
      return cleanUp;
    }
    // Still longer than the page: it takes its own height, and the page goes down to it.
    setFlows(true);
    const by = Math.max(0, Math.min(over, reach));
    const frame = requestAnimationFrame(() => column.scrollBy({ top: by, behavior: "smooth" }));
    return () => {
      cancelAnimationFrame(frame);
      cleanUp();
    };
  }, []);

  const correct = picked === question.answerIndex;
  return (
    <div ref={root} className={styles.ask} data-flow={flows ? "" : undefined}>
      <PronunciationButton
        text={question.word}
        autoPlay
        resetKey={question.id}
        kokoroVoiceId={voiceId}
        contentType="story_vocab_word"
        contentId={question.id}
        headless
      />
      <p id={promptId} data-own-dir="" dir={dir}>
        {t.lesson.wordQuiz.promptInSentence}
      </p>
      <span className="sr-only" aria-live="polite">
        {answered && (correct ? t.lesson.wordQuiz.correct : t.lesson.wordQuiz.wrong)}
      </span>
      <div
        role="group"
        aria-labelledby={promptId}
        className={styles.options}
        data-answered={answered ? "" : undefined}
        dir="ltr"
      >
        {question.options.map((text, index) => {
          const right = index === question.answerIndex;
          const state = !answered
            ? undefined
            : right
              ? "right"
              : index === picked
                ? "wrong"
                : "rest";
          return (
            <button
              key={index}
              type="button"
              data-s={state}
              // The typing input keeps its focus, and a phone its keyboard.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(index)}
              aria-keyshortcuts={String(index + 1)}
              aria-disabled={answered}
            >
              <i aria-hidden="true">{index + 1}</i>
              <span dir={dir}>{text}</span>
              {state === "right" && <Check size={22} aria-hidden="true" />}
              {state === "wrong" && <X size={20} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
