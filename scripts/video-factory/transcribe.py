"""Whisper large-v3 on the GPU (system Python: ctranslate2 4.9 + the cuDNN 9 DLLs from VoiceStudio's torch).
usage: python transcribe.py VOCALS_16K_MONO.wav OUT.json"""
import json, os, re, sys, wave

os.add_dll_directory("D:/VoiceStudio/project/.venv/Lib/site-packages/torch/lib")
os.environ["PATH"] = "D:/VoiceStudio/project/.venv/Lib/site-packages/torch/lib;" + os.environ["PATH"]
# The model is already in D:/VoiceStudio/models: load it from there without asking Hugging Face online
# for a newer copy, so a slow or broken line cannot hold up a job.
os.environ.setdefault("HF_HUB_OFFLINE", "1")
import numpy as np
from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
with wave.open(src) as w:
    assert w.getframerate() == 16000 and w.getnchannels() == 1, "need 16 kHz mono"
    raw = w.readframes(w.getnframes())
    width = w.getsampwidth()
audio = (np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0) if width == 2 else np.frombuffer(raw, np.float32)

m = WhisperModel("large-v3", device="cuda", compute_type="int8_float32", download_root="D:/VoiceStudio/models")


def as_rows(segs):
    return [{"start": s.start, "end": s.end, "text": s.text.strip(),
             "words": [{"w": x.word.strip(), "start": x.start, "end": x.end, "p": round(x.probability, 3)}
                       for x in s.words]}
            for s in segs]


# Pass 1: with the speech filter (VAD), the cleanest text and punctuation.
res = as_rows(m.transcribe(audio, language="en", word_timestamps=True, vad_filter=True, beam_size=5,
                           condition_on_previous_text=False)[0])

# Pass 2: without it. In loud scenes (a fight, music under the voices) the filter can call everything
# after some point "no speech" and drop real lines (Kung Fu Panda HTi9MKxCFp4 stopped at 41 s of 210).
# Only lines in the gaps pass 1 left are added, and only when the voice track is not silent there
# (Whisper invents "Thank you." in silence) and they are more than shouts.
SHOUTS = {"oh", "ow", "ah", "aah", "ahh", "whoa", "woah", "ugh", "argh", "oof", "ha", "hah", "huh", "hmm",
          "uh", "um", "hey", "yah", "hyah", "hiyah", "aaah", "agh"}


def loud(a, b):
    x = audio[int(a * 16000):int(b * 16000)]
    return len(x) > 0 and float(np.sqrt((x ** 2).mean())) >= 0.002


def covered(a, b):
    mid = (a + b) / 2
    return any(r["start"] - 0.3 <= mid <= r["end"] + 0.3 for r in res)


extra = []
for row in as_rows(m.transcribe(audio, language="en", word_timestamps=True, vad_filter=False, beam_size=5,
                                condition_on_previous_text=False)[0]):
    bare = [re.sub(r"[^a-z']", "", x["w"].lower()) for x in row["words"]]
    if row["end"] - row["start"] < 0.2 or covered(row["start"], row["end"]) or not loud(row["start"], row["end"]):
        continue
    if all(b in SHOUTS or not b for b in bare):
        continue
    extra.append(row)
res = sorted(res + extra, key=lambda r: r["start"])
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
