"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ImagePlus, Lightbulb, X } from "lucide-react";

import { TILES } from "@/components/app/phone-bar/phone-top-bar";
import { useLocale } from "@/components/providers/locale-provider";

import { phoneButton } from "./security-section";
import { PROFILE_LOOK, profileV2Strings } from "./strings";

const MAX_IMAGES = 3;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_LENGTH = 2000;

type Picked = { file: File; url: string };

/**
 * «Add a feature» (permission profileV2): one tidy box where a learner writes the feature they want
 * and adds up to 3 pictures. Sent to /api/feature-suggestions; read in Admin > Suggestions.
 */
export function SuggestFeatureForm() {
  const { locale } = useLocale();
  const s = profileV2Strings(locale);
  const [message, setMessage] = useState("");
  const [picked, setPicked] = useState<Picked[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pickedRef = useRef(picked);
  pickedRef.current = picked;

  // The previews' object URLs are let go when the page is left.
  useEffect(() => () => pickedRef.current.forEach((item) => URL.revokeObjectURL(item.url)), []);

  function add(files: FileList | null) {
    if (!files) return;
    setError(null);
    const room = MAX_IMAGES - picked.length;
    const next: Picked[] = [];
    for (const file of Array.from(files).slice(0, room)) {
      if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_BYTES) {
        setError(s.errorPicture);
        continue;
      }
      next.push({ file, url: URL.createObjectURL(file) });
    }
    setPicked((current) => [...current, ...next]);
  }

  function remove(index: number) {
    setPicked((current) => {
      const item = current[index];
      if (item) URL.revokeObjectURL(item.url);
      return current.filter((_, i) => i !== index);
    });
  }

  async function send() {
    if (!message.trim()) {
      setError(s.errorEmpty);
      return;
    }
    setError(null);
    setSending(true);
    try {
      const form = new FormData();
      form.set("message", message.trim());
      for (const item of picked) form.append("images", item.file);
      const response = await fetch("/api/feature-suggestions", { method: "POST", body: form });
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      if (!response.ok || !body.ok) {
        setError(
          body.code === "empty"
            ? s.errorEmpty
            : body.code === "picture"
              ? s.errorPicture
              : s.errorGeneric,
        );
        return;
      }
      picked.forEach((item) => URL.revokeObjectURL(item.url));
      setPicked([]);
      setMessage("");
      setSent(true);
    } catch {
      setError(s.errorGeneric);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <section
        dir="ltr"
        className="flex flex-col items-center gap-3 rounded-[24px] px-6 py-10 text-center shadow-[inset_0_0_0_1px_var(--lu-card-edge,transparent)]"
        style={{ background: PROFILE_LOOK.card, color: PROFILE_LOOK.ink }}
      >
        <CheckCircle2
          className="size-14"
          style={{ color: PROFILE_LOOK.green }}
          aria-hidden="true"
        />
        <h2 className="text-left text-[20px] font-bold" dir="auto">
          {s.sentTitle}
        </h2>
        <p className="text-left text-[15px]" style={{ color: PROFILE_LOOK.mute }} dir="auto">
          {s.sentBody}
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className={`mt-3 ${phoneButton.quiet}`}
        >
          {s.sendAnother}
        </button>
      </section>
    );
  }

  return (
    <section
      dir="ltr"
      className="rounded-[24px] p-5 shadow-[inset_0_0_0_1px_var(--lu-card-edge,transparent)]"
      style={{ background: PROFILE_LOOK.card, color: PROFILE_LOOK.ink }}
    >
      <div className="mb-5 flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-2xl"
          style={{ background: TILES.blue.fill, color: TILES.blue.ink }}
        >
          <Lightbulb className="size-[21px]" />
        </span>
        <p
          className="text-left text-[15px] leading-snug"
          style={{ color: "var(--lu-sub,#c7c7cc)" }}
          dir="auto"
        >
          {s.suggestSubtitle}
        </p>
      </div>

      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value.slice(0, MAX_LENGTH))}
        placeholder={s.suggestPlaceholder}
        rows={6}
        dir="auto"
        disabled={sending}
        className="w-full resize-none rounded-2xl border border-transparent px-4 py-3.5 text-[16px] leading-relaxed text-[color:var(--lu-ink,#fff)] outline-none placeholder:text-[color:var(--lu-placeholder,#77777b)] focus:border-[#4f8ef7]"
        style={{ background: PROFILE_LOOK.field }}
      />
      <p className="mt-1 text-end text-[12px] tabular-nums" style={{ color: PROFILE_LOOK.mute }}>
        {message.length}/{MAX_LENGTH}
      </p>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-semibold" dir="auto">
          {s.addPictures}
        </span>
        <span className="text-[12.5px]" style={{ color: PROFILE_LOOK.mute }} dir="auto">
          {s.picturesHint}
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2.5 md:grid-cols-8 md:gap-3">
        {picked.map((item, index) => (
          <div key={item.url} className="relative aspect-square overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- a local preview of the learner's own pick (blob: URL) */}
            <img src={item.url} alt="" className="size-full object-cover" />
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={sending}
              aria-label={s.removePicture}
              className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full bg-black/70 text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        {picked.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={sending}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed text-[12.5px] font-semibold transition-colors active:bg-[color:var(--lu-press,rgba(255,255,255,0.05))]"
            style={{ borderColor: "var(--lu-dash,#3f3f44)", color: PROFILE_LOOK.mute }}
          >
            <ImagePlus className="size-6" aria-hidden="true" />
            <span dir="ltr" className="tabular-nums">
              {picked.length}/{MAX_IMAGES}
            </span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => {
          add(event.target.files);
          event.target.value = "";
        }}
      />

      {error && (
        <p
          role="alert"
          className="mt-4 text-left text-[14px] text-[color:var(--lu-danger-ink,#ff7b7b)]"
          dir="auto"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={send}
        disabled={sending || !message.trim()}
        className={`mt-5 ${phoneButton.primary}`}
      >
        {sending ? s.sending : s.send}
      </button>
    </section>
  );
}
