"""One YouTube link -> a draft video lesson (English sentences, stops, every word's start and end).

usage: python prepare.py <youtube link or id> [--start S] [--end E] [--slug my-video] [--level B1] [--keep-audio]
                         [--text captions|speech]

Writes jobs/<youtubeId>/lesson.json. The audio is fetched to this PC only for the measurement and deleted
at the end (unless --keep-audio). Runs with the system Python; the GPU steps run in VoiceStudio's venv.
"""
import json, os, re, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import captions  # noqa: E402
import split  # noqa: E402

# No console window flashes up for the helper programs when the worker runs in the background.
NO_WINDOW = 0x08000000 if os.name == "nt" else 0
VENV_PY = "D:/VoiceStudio/project/.venv/Scripts/python.exe"
FFMPEG_DIR = "C:/Users/G5/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin"


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def youtube_id(s):
    m = re.search(r"(?:v=|youtu\.be/|shorts/|embed/|live/)([\w-]{11})", s)
    if m:
        return m.group(1)
    if re.fullmatch(r"[\w-]{11}", s):
        return s
    raise SystemExit(f"not a YouTube link or id: {s}")


def slugify(title):
    s = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return "-".join(s.split("-")[:7]) or "video"


def yt(*a):
    return subprocess.run([sys.executable, "-m", "yt_dlp", "--js-runtimes", "node", "--no-playlist", "-q",
                           "--no-warnings", *a], check=True, capture_output=True, text=True, encoding="utf-8",
                          creationflags=NO_WINDOW)


def step(msg, t0):
    print(f"[{time.time() - t0:6.1f}s] {msg}", flush=True)


STRAY_SCORE = 0.1
STRAY_GAP = 1.0


def snap_stray_edges(words):
    """A window's first (or last) word the aligner could not hear (score ~0) is put at the window's
    edge, often seconds away from the others ("Do" at 42.3 s, "you wanna build a snowman?" at 49.3 s):
    it is moved next to its neighbour, where it is really said."""
    timed = [w for w in words if w.get("start") is not None]
    if len(timed) < 2:
        return
    first, second = timed[0], timed[1]
    if (first.get("score") or 0) < STRAY_SCORE and second["start"] - first["end"] > STRAY_GAP:
        length = min(max(first["end"] - first["start"], 0.12), 0.4)
        first["start"], first["end"] = round(second["start"] - length, 3), round(second["start"], 3)
    last, before = timed[-1], timed[-2]
    if (last.get("score") or 0) < STRAY_SCORE and last["start"] - before["end"] > STRAY_GAP:
        length = min(max(last["end"] - last["start"], 0.12), 0.4)
        last["start"], last["end"] = round(before["end"], 3), round(before["end"] + length, 3)


def speech_spans(vocals_path, start=None, end=None):
    """[start, end] of every stretch where the separated voice track is loud (somebody speaks): the
    site's check 2 asks that each one has a sentence over it. Frames of 0.1 s; the loudness bar follows
    the track (a quiet track gets a lower bar, never below 0.004); short dips are joined, blips dropped."""
    import wave
    import numpy as np
    with wave.open(vocals_path) as w:
        rate, width, raw = w.getframerate(), w.getsampwidth(), w.readframes(w.getnframes())
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0 if width == 2 else np.frombuffer(raw, np.float32)
    hop = int(rate * 0.1)
    n = len(x) // hop
    if n == 0:
        return []
    rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1))
    bar = max(0.004, float(np.percentile(rms, 90)) * 0.12)
    spans, cur = [], None
    for i, loud in enumerate(rms >= bar):
        t = i * 0.1
        if loud:
            if cur and t - cur[1] <= 0.5:
                cur[1] = t + 0.1
            else:
                if cur:
                    spans.append(cur)
                cur = [t, t + 0.1]
    if cur:
        spans.append(cur)
    spans = [[round(a, 2), round(b, 2)] for a, b in spans if b - a >= 0.6
             and (start is None or b > start) and (end is None or a < end)]
    return spans


def prepare(link, start=None, end=None, slug=None, level="B1", keep_audio=False, status=None, redo=False,
            text="captions"):
    t0 = time.time()
    status = status or (lambda s: None)
    vid = youtube_id(link)
    work = os.path.join(HERE, "jobs", vid)
    os.makedirs(work, exist_ok=True)

    status("reading the video's details")
    meta = json.loads(yt("-J", "--", vid).stdout)
    w, h = meta.get("width") or 16, meta.get("height") or 9
    step(f"{meta['title']} ({meta.get('duration')} s)", t0)

    # The Admin's choice. "captions": the video's own captions are the text, copied as-is (its manual ones,
    # else YouTube's automatic ones); speech recognition writes it only when there are none. "speech":
    # speech recognition writes it.
    cues, kind, captions_error = None, None, None
    if text != "speech":
        status("reading the captions")
        cues_path = os.path.join(work, "captions.any.json")
        if os.path.exists(cues_path) and not redo:
            got = json.load(open(cues_path, encoding="utf-8"))
            cues, kind = got.get("cues") or None, got.get("kind")
        else:
            try:
                cues, kind = captions.fetch_any(yt, vid, meta, work)
                json.dump({"kind": kind, "cues": cues or []}, open(cues_path, "w", encoding="utf-8"), ensure_ascii=False)
            except subprocess.CalledProcessError as e:
                # YouTube can refuse the caption file (HTTP 429, or a PO token it now wants) even though the
                # video has captions: the speech system writes the text instead, as when there are none,
                # and nothing is cached so a later redo tries the captions again.
                lines = [ln for ln in (e.stderr or "").splitlines() if ln.strip()]
                captions_error = (lines[-1] if lines else str(e))[:300]
                cues, kind = None, None
        if not cues:
            kind = None
    step(f"captions: {f'{len(cues)} ({kind})' if cues else 'none'} (asked for {text})"
         + (f" - could not download them: {captions_error}" if captions_error else ""), t0)
    known_path = None
    if cues:
        known_path = os.path.join(work, "windows.json")
        json.dump(captions.windows(cues, start, end), open(known_path, "w", encoding="utf-8"), ensure_ascii=False)

    aligned_path = os.path.join(work, {"manual": "aligned.captions.json", "auto": "aligned.auto.json"}.get(kind, "aligned.json"))
    have = os.path.exists(aligned_path) and not redo  # the words are timed already: only rebuild the sentences
    status("fetching the sound")
    wav = os.path.join(work, "audio.wav")
    if not have and not os.path.exists(wav):
        yt("-f", "bestaudio", "-x", "--audio-format", "wav", "--postprocessor-args", "ExtractAudio:-ar 16000 -ac 1",
           "--ffmpeg-location", FFMPEG_DIR, "-o", os.path.join(work, "audio.%(ext)s"), "--", vid)
    step("sound fetched", t0)

    status("separating the voice, writing the words and timing every word")
    if not have:
        subprocess.run([VENV_PY, os.path.join(HERE, "align.py"), wav, aligned_path]
                       + (["--known", known_path] if known_path else []), check=True, creationflags=NO_WINDOW)
    vocals = os.path.join(work, "audio.vocals.wav")
    speech = speech_spans(vocals, start, end) if os.path.exists(vocals) else []
    step("words timed", t0)

    status("building the sentences")
    aligned = json.load(open(aligned_path, encoding="utf-8"))
    for window in aligned["sentences"]:
        snap_stray_edges(window["words"])
    words = [x for s in aligned["sentences"] for x in s["words"]]
    if start is not None:
        words = [x for x in words if x["start"] is None or x["start"] >= start]
    if end is not None:
        words = [x for x in words if x["end"] is None or x["end"] <= end]
    sents = split.build(words)
    # The clip ends at the video's real end at most; the last sentence never runs past the clip.
    clip_end = round(min(float(meta.get("duration") or 0) or 1e9, sents[-1]["end"] + 1), 2) if sents else None
    if sents:
        sents[-1]["end"] = min(sents[-1]["end"], clip_end)
    slug = slug or slugify(meta["title"])

    duration = int(round(meta.get("duration") or 0))
    text_from = {"manual": "the video manual English captions, copied as-is",
                 "auto": "YouTube's automatic English captions, copied as-is (capitals cleaned)"}.get(
        kind, "Whisper large-v3 on the voice separated by Demucs")
    lesson = {
        "id": slug,
        "youtubeId": vid,
        "portrait": h > w,
        "title": meta["title"],
        "channel": meta.get("channel") or meta.get("uploader") or "",
        "channelUrl": meta.get("channel_url") or meta.get("uploader_url") or "",
        "level": level,
        "durationSeconds": duration,
        "clipStartSeconds": max(0, int(sents[0]["start"])) if sents else 0,
        "clipEndSeconds": clip_end if sents else duration,
        "textSource": "captions" if cues else "trial",
        "sourceNote": (f"{meta['title']} by {meta.get('channel') or meta.get('uploader')} on YouTube "
                       f"(https://www.youtube.com/watch?v={vid}). Text: "
                       f"{text_from}, every word timed by a wav2vec2 forced aligner on this PC "
                       f"({time.strftime('%Y-%m-%d')}); a trial lesson for Admins until the owner checks it."),
        "sentences": [{
            "id": f"{slug}-s{i + 1}",
            "startSeconds": s["start"],
            "endSeconds": s["end"],
            "en": s["en"],
            "ar": "",
            "wordTranslations": [],
        } for i, s in enumerate(sents)],
    }
    out = {
        "lesson": lesson,
        "wordStarts": {f"{slug}-s{i + 1}": [x["start"] for x in s["words"]] for i, s in enumerate(sents)},
        "wordEnds": {f"{slug}-s{i + 1}": [x["end"] for x in s["words"]] for i, s in enumerate(sents)},
        "review": {f"{slug}-s{i + 1}": s["review"] for i, s in enumerate(sents) if s["review"]},
        "evidence": {
            "text": "captions" if cues else "speech",
            "captions": kind,
            "asked": text,
            "captionsError": captions_error,
            "cues": captions.evidence_cues(cues, start, end) if cues else [],
            "speech": speech,
        },
        "made": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "seconds": round(time.time() - t0, 1),
    }
    json.dump(out, open(os.path.join(work, "lesson.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if not keep_audio:
        for f in ("audio.wav", "audio.vocals.wav"):
            p = os.path.join(work, f)
            if os.path.exists(p):
                os.remove(p)
    step(f"done: {len(sents)} sentences, {sum(len(s['words']) for s in sents)} words, "
         f"{len(out['review'])} to look at -> {os.path.join(work, 'lesson.json')}", t0)
    return out


if __name__ == "__main__":
    a = sys.argv[1]
    s, e = arg("--start"), arg("--end")
    prepare(a, float(s) if s else None, float(e) if e else None, arg("--slug"), arg("--level", "B1"),
            "--keep-audio" in sys.argv, redo="--redo" in sys.argv, text=arg("--text", "captions"))
