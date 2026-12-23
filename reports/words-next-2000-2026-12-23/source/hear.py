"""
Hears the recordings back with Whisper, each word by itself: a quick model first, then the large one for the
words the quick one heard otherwise. What each heard is kept in heard-<voice>.json in the clips folder, and
what was heard before is skipped.

  python hear.py <clips folder> <f|m>
"""
import json, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

LIBS = "D:/VoiceStudio/project/.venv/Lib/site-packages/torch/lib"
os.add_dll_directory(LIBS)
os.environ["PATH"] = LIBS + ";" + os.environ["PATH"]
os.environ.setdefault("HF_HUB_OFFLINE", "1")
import numpy as np
from faster_whisper import WhisperModel

root, voice = sys.argv[1:3]
path = f"{root}/heard-{voice}.json"
heard = json.load(open(path, encoding="utf8")) if os.path.exists(path) else {}
names = sorted(n[:-4] for n in os.listdir(f"{root}/{voice}") if n.endswith(".mp3"))
plain = lambda text: re.sub(r"[^a-z]", "", text.lower())
right = lambda word: any(plain(one) == plain(word) for one in heard.get(word, []))


def pcm(word):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{root}/{voice}/{word}.mp3", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
    return np.concatenate([np.zeros(4000, np.float32), np.frombuffer(out.stdout, np.float32), np.zeros(8000, np.float32)])


for at, (name, folder) in enumerate([("small.en", None), ("large-v3", "D:/VoiceStudio/models")]):
    todo = [w for w in names if len(heard.get(w, [])) <= at and not right(w)]
    if not todo:
        continue
    started = time.time()
    model = WhisperModel(name, device="cuda", compute_type="int8_float32", download_root=folder)
    with ThreadPoolExecutor(3) as pool:
        for n, (word, sound) in enumerate(zip(todo, pool.map(pcm, todo)), 1):
            parts, _ = model.transcribe(sound, language="en", beam_size=3, temperature=0, condition_on_previous_text=False, without_timestamps=True)
            heard.setdefault(word, []).append(" ".join(p.text.strip() for p in parts))
            if n % 100 == 0 or n == len(todo):
                json.dump(heard, open(path, "w", encoding="utf8"), indent=0)
                print(voice, name, n, "of", len(todo), round(time.time() - started), "s", flush=True)
    del model
print(voice, "not heard as written:", " ".join(f"{w}={'/'.join(heard[w])}" for w in names if not right(w)))
