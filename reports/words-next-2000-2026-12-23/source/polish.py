"""
Cuts, places and levels the recordings of record.mjs the way the first thousand were made: 120 ms before the
word, about 230 ms after it, -16 LUFS, no peak over -1.9 dB, mono mp3 at 96 kbit/s.

  python polish.py <clips folder>        (raw/f, raw/m -> f, m; what is already made is skipped)
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from scipy.signal import lfilter

SR = 44100
LEAD, TAIL, STEP = int(0.12 * SR), int(0.15 * SR), 441
# ITU-R BS.1770 K-weighting at 44.1 kHz
SHELF = ([1.5308412300, -2.6509799952, 1.1690790799], [1.0, -1.6636551132, 0.7125954281])
PASS = ([1.0, -2.0, 1.0], [1.0, -1.9891696736, 0.9891990357])


def pcm(path):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
    return np.frombuffer(out.stdout, np.float32).astype(float)


def loudness(a):
    k = lfilter(*PASS, lfilter(*SHELF, a))
    n = int(0.1 * SR)
    p = np.array([(k[i : i + n] ** 2).mean() for i in range(0, max(1, len(k) - n), n // 4)])
    p = p[-0.691 + 10 * np.log10(p + 1e-12) > -50]
    if not len(p):
        return -99.0
    p = p[p > p.mean() * 0.1]
    return -0.691 + 10 * np.log10(p.mean())


def make(src, dst):
    a = pcm(src)
    e = np.array([np.sqrt((a[i : i + STEP] ** 2).mean()) for i in range(0, len(a) - STEP, STEP)])
    db = 20 * np.log10(e / e.max() + 1e-7)
    on = np.where(db > -40)[0]
    # a breath after the word: a quiet stretch of its own, after a gap
    while len(on) > 1:
        gaps = np.where(np.diff(on) > 6)[0]
        if not len(gaps) or db[on[gaps[-1] + 1] :].max() > -29:
            break
        on = on[: gaps[-1] + 1]
    first, last = max(0, on[0] * STEP - 441), min(len(a), (on[-1] + 1) * STEP + int(0.08 * SR))
    a = a[first:last].copy()
    fade = min(len(a) // 4, int(0.06 * SR))
    a[:220] *= np.linspace(0, 1, 220)
    a[-fade:] *= np.linspace(1, 0, fade)
    a = a * 10 ** ((-16 - loudness(a)) / 20)
    a = np.concatenate([np.zeros(LEAD - 441), a, np.zeros(TAIL)]).astype(np.float32)
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
         "alimiter=limit=0.8:attack=2:release=40:level=disabled", "-c:a", "libmp3lame", "-b:a", "96k", dst],
        input=a.tobytes(), check=True)


def main():
    root = sys.argv[1]
    jobs = []
    for voice in "fm":
        os.makedirs(f"{root}/{voice}", exist_ok=True)
        for name in os.listdir(f"{root}/raw/{voice}"):
            if not os.path.exists(f"{root}/{voice}/{name}"):
                jobs.append((f"{root}/raw/{voice}/{name}", f"{root}/{voice}/{name}"))
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(lambda job: make(*job), jobs))
    print(len(jobs), "made")


if __name__ == "__main__":
    main()
