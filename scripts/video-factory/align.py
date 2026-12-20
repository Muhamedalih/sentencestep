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


# The aligner listens to the whole voice track once, in 20 s pieces with 1 s of context on each side; every
# window is then a slice of that (wav2vec2 gives one frame per 320 samples = 20 ms).
HOP = 320
LETTER_GAP = 0.6
_EM = {}


def emissions(wave):
    key = id(wave)
    if key not in _EM:
        model, _ = aligner()
        CH, CTX = 20 * SR, SR
        parts = []
        for a in range(0, len(wave), CH):
            lo, hi = max(0, a - CTX), min(len(wave), a + CH + CTX)
            with torch.inference_mode():
                em, _ = model(wave[lo:hi][None].to(DEV))
                em = torch.log_softmax(em, dim=-1)[0].cpu()
            k0 = (a - lo) // HOP
            k1 = k0 + (min(a + CH, len(wave)) - a) // HOP
            parts.append(em[k0:k1])
        _EM.clear()
        _EM[key] = torch.cat(parts)
    return _EM[key]


def align_window(wave, t0, t1, words):
    """Align `words` (display tokens) inside [t0, t1] seconds of `wave`. Returns per word {start,end,score} or None."""
    _, labels = aligner()
    d = {c: i for i, c in enumerate(labels)}
    allem = emissions(wave)
    f0 = max(0, int(t0 * SR / HOP))
    f1 = min(allem.shape[0], int(t1 * SR / HOP))
    em = allem[f0:f1][None]
    ratio = HOP / SR
    t0 = f0 * ratio

    tokens, owner = [], []
    for wi, w in enumerate(words):
        sp = "|".join(spoken(w))
        for c in sp:
            if c in d:
                tokens.append(d[c]); owner.append(wi)
    # CTC needs a frame per token plus one between each pair of equal neighbours ("ll", "ee"): a window
    # shorter than that cannot hold the words, and forced_align would raise instead of answering.
    repeats = sum(1 for x, y in zip(tokens, tokens[1:]) if x == y)
    if not tokens or len(tokens) + repeats > em.shape[1]:
        return [None] * len(words)
    ali, scores = torchaudio.functional.forced_align(em, torch.tensor([tokens], dtype=torch.int32), blank=0)
    ali, scores = ali[0], scores[0].exp()
    spans = torchaudio.functional.merge_tokens(ali, scores)
    letters = [[] for _ in words]
    for sp, wi in zip(spans, owner):
        if labels[sp.token] != "|":
            letters[wi].append((t0 + sp.start * ratio, t0 + sp.end * ratio, sp.score))
    # In a long window the aligner may leave a word's letters seconds apart ("Woo": W O at 118.5 and the
    # second O at 129.1, over music), which made a word 11 s long and the sentence run across the gap. A word
    # is said in one go: keep the group with most letters, on a tie the one nearest its neighbour words.
    res = [None] * len(words)
    for wi, ls in enumerate(letters):
        if not ls:
            continue
        groups = [[ls[0]]]
        for l in ls[1:]:
            (groups[-1].append(l) if l[0] - groups[-1][-1][1] <= LETTER_GAP else groups.append([l]))
        if len(groups) > 1:
            prev_end = next((letters[j][-1][1] for j in range(wi - 1, -1, -1) if letters[j]), None)
            next_start = next((letters[j][0][0] for j in range(wi + 1, len(words)) if letters[j]), None)

            def near(g):
                d = [abs(g[0][0] - prev_end)] if prev_end is not None else []
                d += [abs(next_start - g[-1][1])] if next_start is not None else []
                return min(d) if d else 0

            ls = max(groups, key=lambda g: (len(g), -near(g)))
        sc = [l[2] for l in ls]
        res[wi] = {"start": ls[0][0], "end": ls[-1][1], "score": round(sum(sc) / len(sc), 3)}
    return res


SENT_END = re.compile(r"[.?!…][\"')\]]*$")
MAX_UNIT_S = 45


def sentence_units(segs):
    """Whisper's words -> pieces that end where a sentence ends.

    Whisper's segments (and its word times at their edges) are not sentences: when a line is followed by a
    long silence it often hangs the NEXT sentence's first word on the end of the segment, with a time just
    after the last real word ("Did they know we were coming? They" + 24 s of music + "like us?"). Cutting
    the aligner's windows at Whisper's pauses then forced "They" into the wrong place. So the windows are
    cut only after . ? ! and each spans the whole stretch up to the next one: the aligner itself finds
    where every word is said. A piece longer than MAX_UNIT_S (no punctuation at all) is cut at its
    longest pause after a comma, or its longest pause."""
    words = [w for s in segs for w in s["words"] if w["w"]]
    words.sort(key=lambda w: w["start"])
    units, cur = [], []
    for w in words:
        cur.append(w)
        if SENT_END.search(w["w"]):
            units.append(cur); cur = []
    if cur:
        units.append(cur)

    def cut(u):
        if u[-1]["end"] - u[0]["start"] <= MAX_UNIT_S or len(u) < 2:
            return [u]
        best = max(range(len(u) - 1), key=lambda i: (u[i + 1]["start"] - u[i]["end"])
                   + (5 if re.search(r"[,;:]$", u[i]["w"]) else 0))
        return cut(u[:best + 1]) + cut(u[best + 1:])

    return [p for u in units for p in cut(u)]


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
        windows = sentence_units(segs)
        windows = [{"id": f"run{i+1}", "start": r[0]["start"], "end": r[-1]["end"],
                    "text": " ".join(w["w"] for w in r), "whisper": r} for i, r in enumerate(windows)]
    else:
        windows = known
    prev_said = 0.0
    for k, wdw in enumerate(windows):
        words = wdw["text"].split()
        if "whisper" in wdw and len(words) != len(wdw["whisper"]):
            words = [w["w"].replace(" ", "") for w in wdw["whisper"]]
        if "whisper" in wdw:
            # The window starts 0.5 s before Whisper's first word (Whisper puts a sentence's first word too
            # EARLY, not too late; reaching further back let a weak "How" slide into the silence before it),
            # never back into the sentence before (the last word the aligner found there is the floor, else a
            # weak "And" snaps onto the end of "layer."), and runs on to the next sentence's start (max 3 s).
            next_start = windows[k + 1]["start"] if k + 1 < len(windows) else wdw["end"] + 2.0
            t0 = max(wdw["start"] - 0.5, prev_said + 0.02)
            t1 = max(wdw["end"] + 0.5, min(next_start, wdw["end"] + 3.0))
        elif wdw.get("caption"):
            # Caption times are hints (often 0.3-0.8 s off): a wider window, never back into the words
            # already placed, and not far into the next caption line.
            next_start = windows[k + 1]["start"] if k + 1 < len(windows) else wdw["end"] + 2.0
            t0 = max(wdw["start"] - 0.8, prev_said + 0.02)
            t1 = max(wdw["end"] + 0.3, min(wdw["end"] + 0.8, next_start + 0.5))
        else:
            t0, t1 = wdw["start"] - 0.35, wdw["end"] + 0.35
        res = align_window(vocals, t0, t1, words)
        item = {"id": wdw["id"], "start": wdw["start"], "end": wdw["end"], "text": wdw["text"],
                "words": [dict(w=w, **(r or {"start": None, "end": None, "score": None})) for w, r in zip(words, finish(res))]}
        said = [w["end"] for w in item["words"] if w.get("end") is not None]
        if said:
            prev_said = max(prev_said, max(said))
        if "whisper" in wdw:
            item["whisper"] = wdw["whisper"]
            for w, wh in zip(item["words"], wdw["whisper"]):
                w["p"] = wh.get("p")
        result["sentences"].append(item)
    log(f"aligned {time.time()-t:.1f}s")
    json.dump(result, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
