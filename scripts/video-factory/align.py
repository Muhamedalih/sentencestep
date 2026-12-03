"""Word-level timing for a video's speech.

Steps: (1) Demucs separates the voice from music/effects, (2) Whisper large-v3 writes the
text (unless a known text is given), (3) wav2vec2 (LV60K, English) forced-aligns every word
to the voice, giving a start and end per word plus a confidence score.

usage:
  python align.py AUDIO.wav OUT.json [--known LESSON_WINDOWS.json]

--known: [{"id": "...", "start": s, "end": e, "text": "..."}]  (align a known text inside
          each window instead of transcribing)
"""
import json, os, re, sys, time

import torch
import torchaudio

DEV = "cuda" if torch.cuda.is_available() else "cpu"
SR = 16000
WHISPER_DIR = "D:/VoiceStudio/models"


def log(*a):
    print(*a, file=sys.stderr, flush=True)


def read_wav(path):
    import soundfile as sf
    data, s = sf.read(path, dtype="float32", always_2d=True)
    return torch.from_numpy(data.T.copy()), s


def load_mono(path, sr=SR):
    wav, s = read_wav(path)
    if s != sr:
        wav = torchaudio.functional.resample(wav, s, sr)
    return wav


def separate_voice(path, cache):
    if os.path.exists(cache):
        return load_mono(cache)[0]
    from demucs.pretrained import get_model
    from demucs.apply import apply_model

    model = get_model("htdemucs").to(DEV).eval()
    wav, s = read_wav(path)
    wav = torchaudio.functional.resample(wav, s, model.samplerate)
    if wav.shape[0] == 1:
        wav = wav.repeat(2, 1)
    ref = wav.mean(0)
    wav = (wav - ref.mean()) / (ref.std() + 1e-8)
    with torch.no_grad():
        out = apply_model(model, wav[None].to(DEV), split=True, overlap=0.25, progress=False)[0]
    vocals = out[model.sources.index("vocals")].cpu() * (ref.std() + 1e-8) + ref.mean()
    vocals = torchaudio.functional.resample(vocals.mean(0, keepdim=True), model.samplerate, SR)
    import soundfile as sf
    sf.write(cache, vocals[0].numpy(), SR)
    del model
    torch.cuda.empty_cache()
    return vocals[0]


def transcribe(vocals_path):
    import subprocess
    out = vocals_path.replace(".vocals.wav", ".whisper.json")
    if not os.path.exists(out):
        here = os.path.dirname(os.path.abspath(__file__))
        subprocess.run([SYSTEM_PY, os.path.join(here, "transcribe.py"), vocals_path, out], check=True,
                       creationflags=0x08000000 if os.name == "nt" else 0)
    return json.load(open(out, encoding="utf-8"))


SYSTEM_PY = "C:/Users/G5/AppData/Local/Programs/Python/Python312/python.exe"


# ---------- forced alignment ----------
_BUNDLE = None


def aligner():
    global _BUNDLE
    if _BUNDLE is None:
        b = torchaudio.pipelines.WAV2VEC2_ASR_LARGE_LV60K_960H
        _BUNDLE = (b.get_model().to(DEV).eval(), b.get_labels())
    return _BUNDLE


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(n):
    n = int(n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_words(n % 100))
    if n < 10000 and n % 1000 != 0 and 1100 <= n <= 1999:
        return num_words(n // 100) + " " + num_words(n % 100)
    return num_words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num_words(n % 1000))


def spoken(word):
    """What the aligner should look for: upper-case letters, apostrophes, digits spelled out."""
    w = word.replace("’", "'")
    w = re.sub(r"\d+", lambda m: " " + num_words(m.group()) + " ", w)
    w = w.replace("%", " percent ").replace("&", " and ")
    return re.sub(r"[^A-Za-z' ]", "", w).upper().split()


def align_window(wave, t0, t1, words):
    """Align `words` (display tokens) inside [t0, t1] seconds of `wave`. Returns per word {start,end,score} or None."""
    model, labels = aligner()
    d = {c: i for i, c in enumerate(labels)}
    t0, t1 = max(0.0, t0), min(len(wave) / SR, t1)
    a, b = int(t0 * SR), int(t1 * SR)
    seg = wave[a:b]
    with torch.inference_mode():
        em, _ = model(seg[None].to(DEV))
        em = torch.log_softmax(em, dim=-1).cpu()
    ratio = (b - a) / SR / em.shape[1]  # seconds per frame (~0.02)

    tokens, owner = [], []
    for wi, w in enumerate(words):
        sp = "|".join(spoken(w))
        for c in sp:
            if c in d:
                tokens.append(d[c]); owner.append(wi)
    if not tokens or len(tokens) > em.shape[1]:
        return [None] * len(words)
    ali, scores = torchaudio.functional.forced_align(em, torch.tensor([tokens], dtype=torch.int32), blank=0)
    ali, scores = ali[0], scores[0].exp()
    spans = torchaudio.functional.merge_tokens(ali, scores)
    res = [None] * len(words)
    for sp, wi in zip(spans, owner):
        if labels[sp.token] == "|":
            continue
        st, en = t0 + sp.start * ratio, t0 + sp.end * ratio
        r = res[wi]
        if r is None:
            res[wi] = {"start": st, "end": en, "s": [sp.score]}
        else:
            r["end"] = en; r["s"].append(sp.score)
    for r in res:
        if r:
            s = r.pop("s")
            r["score"] = round(sum(s) / len(s), 3)
    return res


def finish(res):
    out = []
    for r in res:
        if r is None:
            out.append(None); continue
        out.append({"start": round(r["start"], 3), "end": round(r["end"], 3), "score": r.get("score")})
    return out


def main():
    audio, out_path = sys.argv[1], sys.argv[2]
    known = None
    if "--known" in sys.argv:
        known = json.load(open(sys.argv[sys.argv.index("--known") + 1], encoding="utf-8"))
    t = time.time()
    base = os.path.splitext(audio)[0]
    vocals = separate_voice(audio, base + ".vocals.wav")
    log(f"voice separated {time.time()-t:.1f}s")
    result = {"audio": audio, "sentences": []}
    if known is None:
        segs = transcribe(base + ".vocals.wav")
        log(f"transcribed {time.time()-t:.1f}s, {len(segs)} segments")
        windows = []
        # Whisper's own word times are rough (0.1-0.3 s) but never seconds off: a segment is cut where its
        # words leave a pause of a second or more, so the aligner never searches a long stretch of music.
        for s in segs:
            run = []
            for w in s["words"]:
                if run and w["start"] - run[-1]["end"] >= 1.0:
                    windows.append(run); run = []
                if w["w"]:
                    run.append(w)
            if run:
                windows.append(run)
        windows = [{"id": f"run{i+1}", "start": r[0]["start"], "end": r[-1]["end"],
                    "text": " ".join(w["w"] for w in r), "whisper": r} for i, r in enumerate(windows)]
    else:
        windows = known
    for wdw in windows:
        words = wdw["text"].split()
        if "whisper" in wdw and len(words) != len(wdw["whisper"]):
            words = [w["w"].replace(" ", "") for w in wdw["whisper"]]
        pad = 0.5 if "whisper" in wdw else 0.35
        res = align_window(vocals, wdw["start"] - pad, wdw["end"] + pad, words)
        item = {"id": wdw["id"], "start": wdw["start"], "end": wdw["end"], "text": wdw["text"],
                "words": [dict(w=w, **(r or {"start": None, "end": None, "score": None})) for w, r in zip(words, finish(res))]}
        if "whisper" in wdw:
            item["whisper"] = wdw["whisper"]
            for w, wh in zip(item["words"], wdw["whisper"]):
                w["p"] = wh.get("p")
        result["sentences"].append(item)
    log(f"aligned {time.time()-t:.1f}s")
    json.dump(result, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
