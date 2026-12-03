"""Word times for the OLD file lessons, keeping their sentences exactly as they are.

For every lesson in LESSONS.json (made by `npx tsx scripts/video-factory/export-lessons.ts`), the sound is
fetched to this PC, the voice is separated (Demucs) and the wav2vec2 aligner times every word of each
sentence's own text inside that sentence's window (no Whisper: the text is known). The result goes to
<drafts>/<lesson id>.align.json; scripts/video-prep/word-times.ts checks it and fills word-times.json.
The audio is deleted after each lesson.

usage: python retime.py LESSONS.json [--drafts C:/Looma-tools/video-prep/drafts] [--redo] [--keep-audio]
"""
import json, os, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from prepare import VENV_PY, FFMPEG_DIR, NO_WINDOW, yt  # noqa: E402


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def retime(lesson, drafts, redo=False, keep_audio=False):
    out_path = os.path.join(drafts, f"{lesson['id']}.align.json")
    if os.path.exists(out_path) and not redo:
        return "kept (already done)"
    work = os.path.join(HERE, "jobs-old", lesson["id"])
    os.makedirs(work, exist_ok=True)
    wav = os.path.join(work, "audio.wav")
    if not os.path.exists(wav):
        yt("-f", "bestaudio", "-x", "--audio-format", "wav", "--postprocessor-args", "ExtractAudio:-ar 16000 -ac 1",
           "--ffmpeg-location", FFMPEG_DIR, "-o", os.path.join(work, "audio.%(ext)s"), "--", lesson["youtubeId"])
    known = [{"id": s["id"], "start": s["start"], "end": s["end"], "text": s["text"]} for s in lesson["sentences"]]
    known_path = os.path.join(work, "known.json")
    json.dump(known, open(known_path, "w", encoding="utf-8"), ensure_ascii=False)
    aligned_path = os.path.join(work, "aligned.json")
    subprocess.run([VENV_PY, os.path.join(HERE, "align.py"), wav, aligned_path, "--known", known_path],
                   check=True, creationflags=NO_WINDOW)
    aligned = json.load(open(aligned_path, encoding="utf-8"))
    result = {
        "id": lesson["id"],
        "youtubeId": lesson["youtubeId"],
        "made": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "sentences": {
            s["id"]: {
                "text": s["text"],
                "starts": [w["start"] for w in s["words"]],
                "ends": [w["end"] for w in s["words"]],
            }
            for s in aligned["sentences"]
        },
    }
    json.dump(result, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if not keep_audio:
        for f in ("audio.wav", "audio.vocals.wav"):
            p = os.path.join(work, f)
            if os.path.exists(p):
                os.remove(p)
    return "done"


def main():
    lessons = json.load(open(sys.argv[1], encoding="utf-8"))
    drafts = arg("--drafts", "C:/Looma-tools/video-prep/drafts")
    t0 = time.time()
    failed = []
    for i, lesson in enumerate(lessons, 1):
        t = time.time()
        try:
            what = retime(lesson, drafts, "--redo" in sys.argv, "--keep-audio" in sys.argv)
        except Exception as e:  # one bad video never stops the others
            what = f"FAILED: {e}"
            failed.append(lesson["id"])
        print(f"[{i}/{len(lessons)}] {lesson['id']}: {what} ({time.time() - t:.0f} s)", flush=True)
    print(f"finished in {(time.time() - t0) / 60:.1f} min; failed: {failed or 'none'}", flush=True)


if __name__ == "__main__":
    main()
