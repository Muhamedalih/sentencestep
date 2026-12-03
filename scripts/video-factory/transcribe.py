"""Whisper large-v3 on the GPU (system Python: ctranslate2 4.9 + the cuDNN 9 DLLs from VoiceStudio's torch).
usage: python transcribe.py VOCALS_16K_MONO.wav OUT.json"""
import json, os, sys, wave

os.add_dll_directory("D:/VoiceStudio/project/.venv/Lib/site-packages/torch/lib")
os.environ["PATH"] = "D:/VoiceStudio/project/.venv/Lib/site-packages/torch/lib;" + os.environ["PATH"]
import numpy as np
from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
with wave.open(src) as w:
    assert w.getframerate() == 16000 and w.getnchannels() == 1, "need 16 kHz mono"
    raw = w.readframes(w.getnframes())
    width = w.getsampwidth()
audio = (np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0) if width == 2 else np.frombuffer(raw, np.float32)

m = WhisperModel("large-v3", device="cuda", compute_type="int8_float32", download_root="D:/VoiceStudio/models")
segs, _ = m.transcribe(audio, language="en", word_timestamps=True, vad_filter=True, beam_size=5,
                       condition_on_previous_text=False)
res = [{"start": s.start, "end": s.end, "text": s.text.strip(),
        "words": [{"w": x.word.strip(), "start": x.start, "end": x.end, "p": round(x.probability, 3)} for x in s.words]}
       for s in segs]
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
