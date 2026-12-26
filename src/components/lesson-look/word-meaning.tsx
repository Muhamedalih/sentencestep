"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import styles from "./look.module.css";

/**
 * A word's meaning over the word itself (permission lessonLook). Every word carries its own, unseen until the
 * learner is on it, so one fades as the next comes. It stays inside the sentence's own width: a long meaning
 * over the first or last word of a line moves inwards.
 */
export function WordMeaning({ text, dir, on }: { text: string; dir: "rtl" | "ltr"; on: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    const meaning = ref.current;
    const word = meaning?.parentElement;
    const words = word?.parentElement;
    if (!on || !meaning || !word || !words) return;
    function place() {
      const middle = word!.offsetLeft + word!.offsetWidth / 2;
      const half = meaning!.offsetWidth / 2;
      const right = words!.clientWidth - (middle + half);
      setShift(middle < half ? half - middle : right < 0 ? right : 0);
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(words);
    return () => observer.disconnect();
  }, [on, text]);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-word-meaning=""
      data-on={on ? "" : undefined}
      dir={dir}
      className={styles.meaning}
      style={{ "--shift": `${shift}px` } as CSSProperties}
    >
      {text}
    </span>
  );
}

/** The key that was pressed instead of the letter, under it. A space is drawn, or there would be nothing to see. */
export function PressedKey({ char }: { char: string }) {
  return (
    <span aria-hidden="true" dir="auto" className={styles.pressed}>
      {char.trim() === "" ? "␣" : char}
    </span>
  );
}
