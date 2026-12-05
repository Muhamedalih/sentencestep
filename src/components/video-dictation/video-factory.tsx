"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";

import type { FactoryItem, FactoryState } from "@/lib/video-dictation/factory-admin";
import {
  addFactorySentenceAction,
  deleteFactoryVideoAction,
  markFactorySpotAction,
  publishFactoryVideoAction,
  queueFactoryVideoAction,
  retryFactoryVideoAction,
  saveFactoryEditsAction,
  unpublishFactoryVideoAction,
} from "@/lib/video-dictation/factory-actions";
import { checkFactoryLesson, PASS_SCORE } from "@/lib/video-dictation/factory-checks";
import { carryStarts } from "@/lib/video-dictation/factory-input";
import { thumbnailUrl } from "@/lib/video-dictation/format";
import { splitWords } from "@/lib/video-dictation/words";

import { useYouTubePlayer } from "./use-youtube-player";

/**
 * Admin > Video factory (the approved mock-up of 2026-12-03): a link goes into the queue, the owner's PC
 * prepares it (the voice separated, the English written, every word timed), and the finished lesson is
 * checked here (the video with each word lit as it is said) before it is published for Admins.
 */

const LEVELS = ["A1", "A2", "B1", "B2"] as const;
const BLUE = "#2d6cdf";
const GREEN = "#2e9d63";
const RED = "#ef5f5f";
const OK_GREEN = "#4cc38a";

const TEXT_FROM = [
  {
    value: "captions",
    title: "Copy the video's subtitles",
    note: "The text is copied from YouTube's subtitles: the manual ones if the video has them, otherwise YouTube's automatic ones (capitals and “>>” cleaned).",
  },
  {
    value: "speech",
    title: "Our speech system",
    note: "Our own system writes the text from the voice (for videos with no subtitles, or bad ones).",
  },
] as const;

/** The PC counts as connected when it checked in within this many seconds (it checks every 30 s). */
const CONNECTED_SECONDS = 90;

const STATE_LABEL: Record<FactoryItem["status"], string> = {
  queued: "Waiting",
  working: "Working on your PC",
  ready: "Ready to check",
  published: "Admins only",
  failed: "Failed",
};

const STATE_CLASS: Record<FactoryItem["status"], string> = {
  queued: "text-muted-foreground border-border",
  working: "text-[#8fb4ff] border-[#2d4f8f]",
  ready: "text-[#7fd6a5] border-[#2e6b4a]",
  published: "text-foreground border-[#555]",
  failed: "text-[#ef9a9a] border-[#7a3333]",
};

const REVIEW_LABEL: Record<string, string> = {
  "unsure-text": "unsure text (Whisper was not sure)",
  "long-pause-inside": "long pause inside",
};

function reviewText(reason: string): string {
  if (REVIEW_LABEL[reason]) return REVIEW_LABEL[reason];
  const [kind, word] = reason.split(":");
  if (kind === "long-word") return `long word “${word}”`;
  if (kind === "tiny-word") return `very short word “${word}”`;
  return reason;
}

function sentenceCount(item: FactoryItem): number | null {
  return item.lesson ? item.lesson.sentences.length : null;
}

function wordCounts(item: FactoryItem): { timed: number; all: number } | null {
  if (!item.lesson) return null;
  let timed = 0;
  let all = 0;
  for (const sentence of item.lesson.sentences) {
    const count = splitWords(sentence.en).length;
    all += count;
    if (item.wordStarts[sentence.id]?.length === count) timed += count;
  }
  return { timed, all };
}

function clock(seconds: number): string {
  return seconds.toFixed(2);
}

function minutes(seconds: number | null): string {
  if (seconds === null) return "—";
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m > 0 ? `${m} min ${s} s` : `${s} s`;
}

export function VideoFactory({ state, openId }: { state: FactoryState; openId: string | null }) {
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(openId);
  // The clock is read in the browser only (the server's time would not match it while hydrating).
  const [now, setNow] = useState<number | null>(null);

  // The queue moves while the PC works: read it again every 8 s while something is waiting or working,
  // every 30 s otherwise (for the "connected" dot).
  const busy = state.items.some((item) => item.status === "queued" || item.status === "working");
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(
      () => {
        setNow(Date.now());
        router.refresh();
      },
      busy ? 8000 : 30000,
    );
    return () => window.clearInterval(timer);
  }, [busy, router]);

  const seenAgo =
    state.workerSeenAt && now !== null
      ? Math.max(0, (now - Date.parse(state.workerSeenAt)) / 1000)
      : null;
  const connected = seenAgo !== null && seenAgo < CONNECTED_SECONDS;
  const openItem = state.items.find((item) => item.id === open && item.lesson) ?? null;

  function openRow(id: string) {
    setOpen(id);
    window.history.replaceState(null, "", `/admin/video/factory?open=${id}`);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Video factory</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Paste a YouTube link. Your PC times every word; the lesson appears here to check.
          </p>
        </div>
        <span className="text-muted-foreground inline-flex items-center gap-2 text-[13px]">
          <span
            className="inline-block size-2 rounded-full"
            style={{ background: connected ? GREEN : "#7a3333" }}
          />
          {now === null
            ? "Your PC: …"
            : seenAgo === null
              ? "Your PC: never connected"
              : connected
                ? `Your PC: connected · last seen ${Math.round(seenAgo)} s ago`
                : `Your PC: not connected · last seen ${minutes(seenAgo)} ago`}
        </span>
      </div>

      {!state.ready && (
        <div className="rounded-xl border border-[#7a3333] p-4 text-sm text-[#ef9a9a]">
          The factory&apos;s table is not in the database yet (migration
          20250363000000_video_factory.sql), or this server has no service role.
        </div>
      )}

      <NewVideo onQueued={() => router.refresh()} />

      <section className="bg-card border-border rounded-xl border p-[18px]">
        <p className="text-muted-foreground mb-2 text-xs tracking-wide uppercase">Queue</p>
        {state.items.length === 0 ? (
          <p className="text-muted-foreground text-sm">Nothing yet. Paste a link above.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-muted-foreground border-border border-b text-left">
                <th className="px-1.5 py-2 font-medium">Video</th>
                <th className="px-1.5 py-2 font-medium">State</th>
                <th className="px-1.5 py-2 font-medium">Sentences</th>
                <th className="px-1.5 py-2 font-medium">Words timed</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {state.items.map((item) => (
                <QueueRow
                  key={item.id}
                  item={item}
                  selected={item.id === open}
                  onOpen={() => openRow(item.id)}
                  onChanged={() => router.refresh()}
                />
              ))}
            </tbody>
          </table>
        )}
      </section>

      {openItem && (
        <CheckPanel
          key={`${openItem.id}:${openItem.status}`}
          item={openItem}
          onChanged={() => router.refresh()}
          onClosed={() => {
            setOpen(null);
            window.history.replaceState(null, "", "/admin/video/factory");
            router.refresh();
          }}
        />
      )}
    </div>
  );
}

function Message({ text }: { text: { ok: boolean; message: string } | null }) {
  if (!text) return null;
  return (
    <p className={`mt-2 text-[13px] ${text.ok ? "text-[#7fd6a5]" : "text-[#ef9a9a]"}`}>
      {text.message}
    </p>
  );
}

function NewVideo({ onQueued }: { onQueued: () => void }) {
  const [link, setLink] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("B1");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [textFrom, setTextFrom] = useState<"captions" | "speech">("captions");
  const [message, setMessage] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, start] = useTransition();
  const field =
    "bg-background border-border text-foreground rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-[#2d6cdf]";

  return (
    <section className="bg-card border-border rounded-xl border p-[18px]">
      <p className="text-muted-foreground mb-2 text-xs tracking-wide uppercase">New video</p>
      <form
        className="flex flex-wrap items-center gap-2.5"
        onSubmit={(event) => {
          event.preventDefault();
          start(async () => {
            const result = await queueFactoryVideoAction({ link, level, from, to, textFrom });
            if (result.error) setMessage({ ok: false, message: result.error });
            else {
              setMessage({ ok: true, message: result.success ?? "Added." });
              setLink("");
              setFrom("");
              setTo("");
              onQueued();
            }
          });
        }}
      >
        <input
          className={`${field} min-w-[320px] flex-1`}
          placeholder="https://www.youtube.com/watch?v=…"
          value={link}
          onChange={(event) => setLink(event.target.value)}
          aria-label="YouTube link"
        />
        <select
          className={field}
          value={level}
          onChange={(event) => setLevel(event.target.value as (typeof LEVELS)[number])}
          aria-label="Level"
        >
          {LEVELS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input
          className={`${field} w-[92px]`}
          placeholder="from 0:00"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          aria-label="From"
        />
        <input
          className={`${field} w-[92px]`}
          placeholder="to end"
          value={to}
          onChange={(event) => setTo(event.target.value)}
          aria-label="To"
        />
        <button
          type="submit"
          disabled={pending || !link.trim()}
          className="rounded-lg px-[18px] py-2.5 text-sm text-white disabled:opacity-50"
          style={{ background: BLUE }}
        >
          {pending ? "Adding…" : "Prepare"}
        </button>
        <div className="flex w-full flex-wrap gap-2.5" role="radiogroup" aria-label="Text from">
          {TEXT_FROM.map((option) => {
            const on = textFrom === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setTextFrom(option.value)}
                className="border-border min-w-[260px] flex-1 rounded-[10px] border px-3.5 py-3 text-left"
                style={on ? { borderColor: BLUE, background: "rgba(45,108,223,0.10)" } : undefined}
              >
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span
                    className="inline-block size-3 rounded-full border-2"
                    style={{
                      borderColor: on ? BLUE : "#555",
                      background: on ? `radial-gradient(${BLUE} 45%, transparent 50%)` : undefined,
                    }}
                  />
                  {option.title}
                </span>
                <span className="text-muted-foreground mt-1 block text-[12.5px]">
                  {option.note}
                </span>
              </button>
            );
          })}
        </div>
      </form>
      <p className="text-muted-foreground mt-2.5 text-xs">
        You choose for each video. If you pick subtitles and the video has none at all, it says so
        and uses our speech system. Optional: from / to keep only part of a long video. Nothing is
        shown to learners until you publish.
      </p>
      <Message text={message} />
    </section>
  );
}

function QueueRow({
  item,
  selected,
  onOpen,
  onChanged,
}: {
  item: FactoryItem;
  selected: boolean;
  onOpen: () => void;
  onChanged: () => void;
}) {
  const [pending, start] = useTransition();
  const words = wordCounts(item);
  const ghost =
    "border-border text-foreground rounded-lg border px-3.5 py-2 text-sm disabled:opacity-50";
  const run = (action: () => Promise<unknown>) =>
    start(async () => {
      await action();
      onChanged();
    });

  return (
    <tr className={`border-border border-b ${selected ? "bg-[#1a1c20]" : ""}`}>
      <td className="px-1.5 py-3">
        <span className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, allowed by this route's CSP */}
          <img
            src={thumbnailUrl(item.youtubeId)}
            alt=""
            className="h-10 w-[72px] rounded-md object-cover"
          />
          <span>{item.lesson?.title ?? item.youtubeId}</span>
        </span>
      </td>
      <td className="px-1.5 py-3">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs whitespace-nowrap ${STATE_CLASS[item.status]}`}
        >
          {item.status === "failed" && item.error
            ? `Failed: ${item.error}`
            : STATE_LABEL[item.status]}
        </span>
        {item.status === "working" && item.step && (
          <p className="text-muted-foreground mt-1 text-xs">{item.step}</p>
        )}
      </td>
      <td className="px-1.5 py-3 tabular-nums">{sentenceCount(item) ?? "—"}</td>
      <td className="px-1.5 py-3 tabular-nums">{words ? `${words.timed} / ${words.all}` : "—"}</td>
      <td className="px-1.5 py-3 text-right whitespace-nowrap">
        {(item.status === "ready" || item.status === "published") && (
          <button type="button" className={ghost} onClick={onOpen}>
            Open
          </button>
        )}
        {item.status === "failed" && (
          <button
            type="button"
            className={ghost}
            disabled={pending}
            onClick={() => run(() => retryFactoryVideoAction(item.id))}
          >
            Retry
          </button>
        )}
        {(item.status === "failed" || item.status === "queued") && (
          <button
            type="button"
            className={`${ghost} ml-2`}
            disabled={pending}
            onClick={() => run(() => deleteFactoryVideoAction(item.id))}
          >
            Delete
          </button>
        )}
      </td>
    </tr>
  );
}

interface Draft {
  en: string;
  starts: number[] | null;
  /** The sentence goes (a line the video does not say). */
  remove?: boolean;
}

function CheckPanel({
  item,
  onChanged,
  onClosed,
}: {
  item: FactoryItem;
  onChanged: () => void;
  onClosed: () => void;
}) {
  const lesson = item.lesson!;
  const [level, setLevel] = useState(lesson.level);
  const [message, setMessage] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, start] = useTransition();
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [time, setTime] = useState(0);
  const [current, setCurrent] = useState(0);
  const [reviewed, setReviewed] = useState(false);

  const sentences = useMemo(
    () =>
      lesson.sentences.map((sentence) => {
        const draft = drafts[sentence.id];
        const en = draft?.en ?? sentence.en;
        const stored = item.wordStarts[sentence.id];
        const starts =
          draft !== undefined
            ? draft.starts
            : stored && stored.length === splitWords(en).length
              ? stored
              : null;
        return { ...sentence, en, starts, removed: draft?.remove === true };
      }),
    [lesson.sentences, drafts, item.wordStarts],
  );

  const { hostRef, failure, controls } = useYouTubePlayer({
    youtubeId: lesson.youtubeId,
    startSeconds: lesson.clipStartSeconds,
    onState: () => {},
  });

  // The playhead, read every frame while this panel is open.
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const t = controls.getTime();
      setTime(t);
      const at = sentences.findIndex((s) => t >= s.startSeconds && t < s.endSeconds + 0.25);
      if (at >= 0)
        setCurrent((was) => {
          // Another sentence: the word picked belonged to the one before.
          if (was !== at) setPicked(null);
          return at;
        });
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [controls, sentences]);

  const sentence = sentences[current]!;
  const words = splitWords(sentence.en);
  let lit = -1;
  if (sentence.starts && time <= sentence.endSeconds + 0.25) {
    for (let at = 0; at < sentence.starts.length; at += 1)
      if (sentence.starts[at]! <= time) lit = at;
  }

  const dirty = Object.keys(drafts).length > 0;
  // The four checks, run again on every edit (the server runs them once more before publishing).
  const report = useMemo(
    () =>
      checkFactoryLesson(
        sentences
          .filter((s) => !s.removed)
          .map((s) => ({
            id: s.id,
            startSeconds: s.startSeconds,
            endSeconds: s.endSeconds,
            en: s.en,
            starts: s.starts,
          })),
        item.evidence,
      ),
    [sentences, item.evidence],
  );
  const fromCaptions = item.evidence?.text === "captions";
  const canPublish = report.passed && reviewed && !dirty && !pending;
  const lockReason = dirty
    ? "Save your changes first"
    : !report.passed
      ? `Locked until all 4 checks pass (score ${PASS_SCORE}+)`
      : !reviewed
        ? "Tick the box first"
        : undefined;

  function playSpot(from: number) {
    const at = sentences.findIndex((s) => s.endSeconds > from);
    if (at >= 0) setCurrent(at);
    setPicked(null);
    controls.seekTo(Math.max(0, from - 0.3));
    controls.play();
  }
  const ghost =
    "border-border text-foreground rounded-lg border px-3.5 py-2 text-sm disabled:opacity-50";

  function play(at: number) {
    setCurrent(at);
    setPicked(null);
    controls.seekTo(Math.max(0, sentences[at]!.startSeconds - 0.1));
    controls.play();
  }

  function nudge(by: number) {
    if (picked === null || !sentence.starts) return;
    const starts = [...sentence.starts];
    const low = picked > 0 ? starts[picked - 1]! : sentence.startSeconds - 0.5;
    const high = picked < starts.length - 1 ? starts[picked + 1]! : sentence.endSeconds + 0.5;
    starts[picked] = Math.round(Math.min(high, Math.max(low, starts[picked]! + by)) * 1000) / 1000;
    setDrafts((all) => ({ ...all, [sentence.id]: { en: sentence.en, starts } }));
    // Play the word again from a little before it (the next frame's sentence is this one again).
    controls.seekTo(Math.max(sentence.startSeconds, starts[picked]! - 0.6));
    controls.play();
  }

  function act(action: () => Promise<{ error?: string; success?: string }>, after?: () => void) {
    start(async () => {
      const result = await action();
      setMessage(
        result.error
          ? { ok: false, message: result.error }
          : { ok: true, message: result.success ?? "Done." },
      );
      if (!result.error) {
        if (after) after();
        else onChanged();
      }
    });
  }

  return (
    <section className="bg-card border-border rounded-xl border p-[18px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-muted-foreground text-xs tracking-wide uppercase">
            Check — {lesson.title}
          </p>
          <p className="mt-1.5 text-sm">
            Text source:{" "}
            <b style={{ color: fromCaptions ? OK_GREEN : RED }}>
              {fromCaptions
                ? item.evidence?.captions === "auto"
                  ? "Video's subtitles (YouTube automatic, copied as-is)"
                  : "Video's subtitles (manual, copied as-is)"
                : item.evidence?.asked === "speech"
                  ? "Our speech system (your choice)"
                  : "Our speech system (the video has no subtitles)"}
            </b>{" "}
            <span className="text-muted-foreground">
              · {lesson.sentences.length} sentences · made automatically in {minutes(item.seconds)},
              no Claude
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-muted-foreground text-xs tracking-wide">QUALITY SCORE</p>
          <p
            className="text-[40px] leading-tight font-bold tabular-nums"
            style={{ color: report.score >= PASS_SCORE ? OK_GREEN : RED }}
          >
            {report.score} / 100
          </p>
          <p className="text-muted-foreground text-[13px]">needs {PASS_SCORE} to publish</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            className="bg-background border-border rounded-lg border px-3 py-2.5 text-sm"
            value={level}
            onChange={(event) => setLevel(event.target.value as typeof level)}
            aria-label="Level"
          >
            {LEVELS.map((option) => (
              <option key={option} value={option}>
                Level {option}
              </option>
            ))}
          </select>
          {dirty && (
            <button
              type="button"
              className={ghost}
              disabled={pending}
              onClick={() =>
                act(
                  () =>
                    saveFactoryEditsAction(
                      item.id,
                      Object.entries(drafts).map(([id, draft]) => ({
                        id,
                        en: draft.en,
                        wordStarts: draft.starts,
                        remove: draft.remove === true,
                      })),
                    ),
                  () => {
                    setDrafts({});
                    onChanged();
                  },
                )
              }
            >
              Save changes
            </button>
          )}
          <button
            type="button"
            className={ghost}
            disabled={pending}
            onClick={() => {
              if (window.confirm("Delete this video from the factory?"))
                act(() => deleteFactoryVideoAction(item.id), onClosed);
            }}
          >
            Delete
          </button>
          {item.status === "published" ? (
            <button
              type="button"
              className={ghost}
              disabled={pending}
              onClick={() => act(() => unpublishFactoryVideoAction(item.id))}
            >
              Take out of the library
            </button>
          ) : null}
        </div>
      </div>
      <Message text={message} />

      <div className="mt-3.5 grid gap-[18px] lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div
            className={`overflow-hidden rounded-[10px] bg-black ${lesson.portrait ? "mx-auto aspect-[9/16] max-h-[460px]" : "aspect-video"}`}
          >
            <div ref={hostRef} className="size-full" />
          </div>
          {failure && (
            <p className="mt-2 text-[13px] text-[#ef9a9a]">
              The YouTube player could not load ({failure}).
            </p>
          )}
          <div className="bg-background mt-3 rounded-[10px] px-4 py-3.5 text-2xl leading-relaxed">
            {words.map((word, at) => (
              <span key={at}>
                <button
                  type="button"
                  onClick={() => {
                    // Picking a word holds the video, so the sentence (and the word picked) stays put.
                    controls.pause();
                    setPicked(at === picked ? null : at);
                  }}
                  className={`rounded-[5px] px-[3px] ${
                    at === lit ? "text-white" : sentence.starts && at < lit ? "text-[#9aa0a8]" : ""
                  } ${at === picked ? "outline outline-2 outline-[#8fb4ff]" : ""}`}
                  style={at === lit ? { background: BLUE } : undefined}
                >
                  {word}
                </button>{" "}
              </span>
            ))}
            {!sentence.starts && (
              <p className="mt-1 text-xs text-[#ef9a9a]">
                No word times for this sentence: no word lights up.
              </p>
            )}
          </div>
          {item.status !== "published" && (
            <div className="mt-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={reviewed}
                    disabled={!report.passed}
                    onChange={(event) => setReviewed(event.target.checked)}
                  />
                  I reviewed every red spot
                </label>
                <button
                  type="button"
                  className="rounded-lg px-[18px] py-2.5 text-sm text-white disabled:opacity-40"
                  style={{ background: GREEN }}
                  disabled={!canPublish}
                  title={lockReason}
                  onClick={() => act(() => publishFactoryVideoAction(item.id, level, true))}
                >
                  {canPublish
                    ? "Approve & publish for Admins"
                    : "Approve & publish for Admins — locked"}
                </button>
              </div>
              {!canPublish && lockReason && (
                <p className="text-muted-foreground mt-1.5 text-[13px]">{lockReason}.</p>
              )}
            </div>
          )}
          {picked !== null && sentence.starts ? (
            <div className="text-muted-foreground mt-2 flex items-center gap-2 text-[13px]">
              “{words[picked]}” starts at {clock(sentence.starts[picked]!)} s
              <button type="button" className={ghost} onClick={() => nudge(-0.05)}>
                ◀ 0.05 s earlier
              </button>
              <button type="button" className={ghost} onClick={() => nudge(0.05)}>
                0.05 s later ▶
              </button>
            </div>
          ) : (
            <p className="text-muted-foreground mt-2.5 text-xs">
              Click a word to nudge its time · click a sentence to play it · Edit or Remove a
              sentence on its line, then Save changes
            </p>
          )}
        </div>

        <div className="max-h-[640px] overflow-y-auto">
          <p className="text-muted-foreground mb-2 text-xs tracking-wide">4 AUTOMATIC CHECKS</p>
          {report.checks.map((check) => (
            <div
              key={check.id}
              className="border-border mb-2 flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm"
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: check.pass ? OK_GREEN : RED }}
              />
              {check.id} · {check.label}
              <span className="ml-auto text-[13px]" style={{ color: check.pass ? OK_GREEN : RED }}>
                {check.detail}
              </span>
            </div>
          ))}
          {report.spots.length > 0 && (
            <>
              <p className="text-muted-foreground mt-3.5 mb-2 text-xs tracking-wide">
                REVIEW THESE (click to play)
              </p>
              {report.spots.map((spot) => (
                <div
                  key={spot.key}
                  className={`mb-1.5 flex cursor-pointer items-start gap-2 rounded-[10px] bg-[#1b1d21] px-2.5 py-2 text-sm ${spot.ok ? "opacity-50" : ""}`}
                  style={{ borderLeft: `3px solid ${spot.ok ? OK_GREEN : RED}` }}
                  onClick={() => playSpot(spot.at)}
                >
                  <span className="flex-1">{spot.message}</span>
                  {spot.add && (
                    <button
                      type="button"
                      className="border-border shrink-0 rounded-md border px-2 py-0.5 text-xs"
                      disabled={pending || dirty}
                      title={dirty ? "Save your changes first" : undefined}
                      onClick={(event) => {
                        event.stopPropagation();
                        act(() => addFactorySentenceAction(item.id, spot.add));
                      }}
                    >
                      Add this line
                    </button>
                  )}
                  {!spot.blocker && (
                    <button
                      type="button"
                      className="border-border shrink-0 rounded-md border px-2 py-0.5 text-xs"
                      disabled={pending}
                      onClick={(event) => {
                        event.stopPropagation();
                        act(() => markFactorySpotAction(item.id, spot.key, !spot.ok));
                      }}
                    >
                      {spot.ok ? "Undo OK" : "OK as it is"}
                    </button>
                  )}
                </div>
              ))}
            </>
          )}
          <p className="text-muted-foreground mt-3.5 mb-2 text-xs tracking-wide">SENTENCES</p>
          {sentences.map((s, at) => {
            const flags = item.review[s.id] ?? [];
            return (
              <div
                key={s.id}
                className={`group flex cursor-pointer items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-sm ${
                  at === current ? "bg-[#1c1f24]" : ""
                } ${s.removed ? "opacity-50" : ""}`}
                onClick={() => editing !== s.id && play(at)}
                onDoubleClick={() => setEditing(s.id)}
              >
                <span className="text-muted-foreground min-w-[86px] text-xs tabular-nums">
                  {clock(s.startSeconds)}–{clock(s.endSeconds)}
                </span>
                <span className="flex-1">
                  {editing === s.id ? (
                    <input
                      autoFocus
                      defaultValue={s.en}
                      className="bg-background border-border w-full rounded-md border px-2 py-1 text-sm"
                      onKeyDown={(event) => {
                        if (event.key === "Escape") setEditing(null);
                        if (event.key === "Enter") event.currentTarget.blur();
                      }}
                      onBlur={(event) => {
                        const en = event.currentTarget.value.replace(/\s+/g, " ").trim();
                        setEditing(null);
                        if (!en || en === s.en) return;
                        // The words kept keep their measured times; a new word gets one between them.
                        const keep = carryStarts(splitWords(s.en), s.starts, splitWords(en), s);
                        setDrafts((all) => ({ ...all, [s.id]: { en, starts: keep } }));
                      }}
                    />
                  ) : s.removed ? (
                    <s>{s.en}</s>
                  ) : (
                    s.en
                  )}
                  {drafts[s.id] && (
                    <span className="ml-2 text-xs text-[#8fb4ff]">
                      {s.removed ? "will be removed" : "edited"}
                    </span>
                  )}
                  {flags.length > 0 && (
                    <span className="mt-0.5 block text-xs text-[#ef9a9a]">
                      {flags.map(reviewText).join(" · ")}
                    </span>
                  )}
                </span>
                {editing !== s.id && (
                  <span
                    className={`flex shrink-0 gap-1.5 ${at === current || s.removed ? "" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"}`}
                  >
                    {s.removed ? (
                      <button
                        type="button"
                        className="border-border rounded-md border px-2 py-0.5 text-xs"
                        onClick={(event) => {
                          event.stopPropagation();
                          setDrafts((all) => {
                            const next = { ...all };
                            delete next[s.id];
                            return next;
                          });
                        }}
                      >
                        Undo
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="border-border rounded-md border px-2 py-0.5 text-xs"
                          onClick={(event) => {
                            event.stopPropagation();
                            setEditing(s.id);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded-md border border-[#7a3333] px-2 py-0.5 text-xs text-[#ef9a9a]"
                          onClick={(event) => {
                            event.stopPropagation();
                            setDrafts((all) => ({
                              ...all,
                              [s.id]: { en: s.en, starts: s.starts, remove: true },
                            }));
                          }}
                        >
                          Remove
                        </button>
                      </>
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
