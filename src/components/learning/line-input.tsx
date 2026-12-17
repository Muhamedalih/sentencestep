"use client";

import { useCallback, type ChangeEvent, type ComponentPropsWithoutRef, type Ref } from "react";

import { useFeatures } from "@/components/providers/feature-provider";

type InputProps = ComponentPropsWithoutRef<"input">;

/** Marks the one-line textarea, so the page's own Enter and arrow-key shortcuts treat it as the input it stands in for. */
export const LINE_INPUT_ATTR = "data-line-input";

/**
 * The textarea's Enter: never a line break. Chrome, Safari and Firefox all let a page cancel
 * these two; keydown is left alone, so every Enter shortcut sees the same keydown an input gives.
 */
function blockLineBreak(event: InputEvent) {
  if (event.inputType === "insertLineBreak" || event.inputType === "insertParagraph") {
    event.preventDefault();
  }
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

/**
 * A typing field for answers (permission "noKeyStrip", or `box` for a screen that always wants it).
 *
 * Chrome on Android draws its own strip above the keyboard (a key for passwords, a card, a location
 * pin) on every <input> a page focuses, whatever its `autocomplete` says, and never on a <textarea>.
 * With the permission on, this is a one-line <textarea> (no wrapping, no line breaks, no resize
 * handle) that takes the same props, value, events and ref methods (focus, blur, selection) as the
 * <input> it replaces; with it off, it is that <input>. Only answer fields use it: sign-in, payment
 * and contact fields stay <input>s, so autofill keeps working where it helps.
 */
export function LineInput({
  inputRef,
  box = false,
  type,
  onChange,
  className,
  ...props
}: InputProps & { inputRef?: Ref<HTMLInputElement>; box?: boolean }) {
  const useBox = useFeatures().rollouts.noKeyStrip || box;

  const setBoxRef = useCallback(
    (element: HTMLTextAreaElement | null) => {
      // Everything that holds this ref only calls what a textarea shares with an input.
      assignRef(inputRef, element as unknown as HTMLInputElement | null);
      if (!element) return;
      element.addEventListener("beforeinput", blockLineBreak);
      return () => {
        element.removeEventListener("beforeinput", blockLineBreak);
        assignRef(inputRef, null);
      };
    },
    [inputRef],
  );

  if (!useBox) {
    return (
      <input ref={inputRef} type={type} onChange={onChange} className={className} {...props} />
    );
  }

  return (
    <textarea
      ref={setBoxRef}
      {...(props as ComponentPropsWithoutRef<"textarea">)}
      {...{ [LINE_INPUT_ATTR]: "" }}
      rows={1}
      wrap="off"
      onChange={(event) => {
        // A line break that slipped past beforeinput (an old keyboard) is dropped here.
        const element = event.currentTarget;
        if (/[\r\n]/.test(element.value)) element.value = element.value.replace(/[\r\n]+/g, "");
        onChange?.(event as unknown as ChangeEvent<HTMLInputElement>);
      }}
      className={`${className ?? ""} resize-none overflow-hidden`}
    />
  );
}
