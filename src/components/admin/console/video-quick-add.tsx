"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { BTN, INPUT } from "@/components/admin/console/ui";
import { answerAr } from "@/lib/admin/arabic";
import { queueFactoryVideoAction } from "@/lib/video-dictation/factory-actions";

/** A link straight into the factory's queue, with its usual choices (B1, the video's own subtitles). */
export function VideoQuickAdd() {
  const router = useRouter();
  const [link, setLink] = useState("");
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await queueFactoryVideoAction({
        link,
        level: "B1",
        from: "",
        to: "",
        textFrom: "captions",
      });
      if (result.error) {
        setMessage({ text: answerAr(result.error), isError: true });
        return;
      }
      setMessage({ text: answerAr(result.success ?? "Saved."), isError: false });
      setLink("");
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="flex gap-2.5">
        <input
          value={link}
          onChange={(event) => setLink(event.target.value)}
          aria-label="رابط يوتيوب"
          placeholder="رابط يوتيوب"
          className={INPUT}
        />
        <button type="submit" disabled={pending || !link.trim()} className={BTN}>
          {pending ? "لحظة…" : "جهّز"}
        </button>
      </div>
      {message && (
        <p
          role={message.isError ? "alert" : "status"}
          className={`mt-2 text-[13px] ${message.isError ? "text-danger" : "text-success"}`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
}
