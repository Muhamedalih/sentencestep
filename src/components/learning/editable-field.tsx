"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  type ChangeEvent,
  type ClipboardEvent,
  type MutableRefObject,
  type RefObject,
} from "react";

/**
 * A stand-in for the hidden typing <input> that is not a form field at all (a `contenteditable` box).
 * Chrome on Android shows its strip of key, card and pin icons above the keyboard for every form field
 * (<input>, <textarea>) a page focuses, whatever `autocomplete` says; an element that is not a form field
 * is outside its autofill entirely, so the strip never appears. It behaves like the controlled input:
 * each edit is handed over as `onChange({ target: { value } })`, and the box is put back to `value`
 * (the typing engine's answer) right after, so a refused letter disappears exactly like in the input.
 * `inputRef` points at it, so `.focus()` and "is it the active element" work unchanged.
 */
export function EditableField({
  inputRef,
  value,
  onChange,
  onPaste,
  disabled,
  className,
  label,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onPaste?: (event: ClipboardEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  className?: string;
  label: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  // The engine only ever calls focus() and compares it with document.activeElement.
  useLayoutEffect(() => {
    const ref = inputRef as MutableRefObject<HTMLElement | null>;
    const box = boxRef.current;
    ref.current = box;
    return () => {
      if (ref.current === box) ref.current = null;
    };
  }, [inputRef]);

  /** Puts the box back to the engine's answer, with the caret at its end. */
  const sync = useCallback(() => {
    const box = boxRef.current;
    if (!box) return;
    const wanted = valueRef.current;
    if (box.textContent === wanted) return;
    box.textContent = wanted;
    if (document.activeElement !== box) return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(box);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  useLayoutEffect(sync, [value, sync]);

  return (
    <div
      ref={boxRef}
      role="textbox"
      aria-label={label}
      tabIndex={disabled ? -1 : 0}
      contentEditable={!disabled}
      suppressContentEditableWarning
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      inputMode="text"
      dir="ltr"
      className={className}
      style={{ whiteSpace: "pre-wrap" }}
      onInput={(event) => {
        const text = (event.currentTarget.textContent ?? "").replace(/ /g, " ");
        const target = { value: text } as HTMLInputElement;
        onChange({ target, currentTarget: target } as ChangeEvent<HTMLInputElement>);
        // After React has applied the engine's answer: a refused letter is taken out again.
        requestAnimationFrame(sync);
      }}
      onKeyDown={(event) => {
        // A sentence has one line: Enter adds nothing.
        if (event.key === "Enter") event.preventDefault();
      }}
      onPaste={(event) => {
        event.preventDefault();
        onPaste?.(event as unknown as ClipboardEvent<HTMLInputElement>);
      }}
      onDrop={(event) => event.preventDefault()}
    />
  );
}
