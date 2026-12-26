"""The listening half of scripts/measure-clip-starts.ts: where in its recording a part of a known line starts.

Three steps, all on this computer. Two speech models each line the known text up with the sound, which
says roughly when each word begins. Then the sound itself decides: the start is put inside the pause
the reader makes just before the words (a sentence's or a comma's), so nothing of the word before is
heard and nothing of the first word is lost. With no pause there, the quietest instant is taken. Last,
a model that is not told the text listens from that second: the earliest start where it hears the
wanted words first is kept, and a line where it never does is printed, to be listened to by a person.

Usage: python scripts/measure-clip-starts.py jobs.json starts.json
"""

import json
import re
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer

RATE = 16000
STEP = 200  # loudness readings a second
LEAD = 0.09  # seconds of the pause kept before the first word
SAME = 0.06  # two starts closer than this are one
NUMBERS = "zero one two three four five six seven eight nine ten eleven twelve".split()


def load(path):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"],
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def loudness(sound):
    hop, size = RATE // STEP, 320
    count = max(1, (len(sound) - size) // hop)
    index = np.arange(size)[None, :] + hop * np.arange(count)[:, None]
    power = (sound[np.minimum(index, len(sound) - 1)] ** 2).mean(1)
    return 10 * np.log10(power + 1e-12)


def word_times(model, tokenizer, sound, text):
    """(letters before the word, its start, its end) for each word of the text."""
    seconds = len(sound) / RATE
    # The model takes up to 30 seconds; a short line gets a short window, which is much faster.
    frames = min(3000, int(np.ceil((seconds + 1) / 2) * 200))
    padded = np.concatenate([sound, np.zeros(max(0, frames * 160 - len(sound)), np.float32)])
    features = model.feature_extractor(padded[: frames * 160], padding=0)[:, :frames]
    if features.shape[1] < frames:
        features = np.pad(features, ((0, 0), (0, frames - features.shape[1])))
    found = model.find_alignment(
        tokenizer, [tokenizer.encode(" " + text)], model.encode(features), min(3000, int(seconds * 100))
    )[0]
    words, position = [], 0
    for word in found:
        if not word["tokens"] or word["tokens"][0] >= tokenizer.eot:
            continue
        gap = len(word["word"]) - len(word["word"].lstrip())
        words.append((position - 1 + gap, float(word["start"]), float(word["end"])))
        position += len(word["word"])
    return words


def settle(level, start, low, high):
    """The start, moved into the pause nearest to it between `low` and `high` seconds."""
    quiet = max(np.percentile(level, 90) - 32, np.percentile(level, 3) + 6)
    first, last = max(0, int(low * STEP)), min(len(level), int(high * STEP))
    pauses, opened = [], None
    for index in range(first, last + 1):
        silent = index < last and level[index] < quiet
        if silent and opened is None:
            opened = index
        elif not silent and opened is not None:
            if index - opened >= 8:
                pauses.append((opened, index))
            opened = None
    if pauses:
        a, b = max(pauses, key=lambda p: (p[1] - p[0]) - 0.35 * abs(p[1] - start * STEP))
        while a > 0 and level[a - 1] < quiet:
            a -= 1
        while b < len(level) - 1 and level[b] < quiet:
            b += 1
        return max(a / STEP + 0.02, b / STEP + 0.01 - LEAD)
    a, b = max(first, int((start - 0.12) * STEP)), min(last, int((start + 0.08) * STEP))
    return (a + int(np.argmin(level[a:b]))) / STEP if b > a else start


def measure(words, level, at):
    """The start of the part standing after `at` letters, by one model's word times (None: not found)."""
    before = [word for word in words if word[0] < at]
    after = [word for word in words if word[0] >= at]
    if not before or not after:
        return None
    start, end = after[0][1], after[0][2]
    low = max(before[-1][1] + 0.08, start - 0.6)
    high = min(start + 0.35, end + 0.05) if end > start + 0.1 else start + 0.35
    return settle(level, start, low, high)


def first_words(text):
    words = re.findall(r"[a-z0-9]+", re.sub(r"['\u2019]", "", text.lower()))
    return [str(NUMBERS.index(word)) if word in NUMBERS else word for word in words[:2]]


def hears(model, sound, second, text):
    """Whether a listener who does not know the text hears its first words first from this second."""
    part = sound[int(second * RATE) : int((second + 3.2) * RATE)]
    segments, _ = model.transcribe(
        part,
        language="en",
        beam_size=1,
        without_timestamps=True,
        condition_on_previous_text=False,
        chunk_length=5,
    )
    return first_words(" ".join(segment.text for segment in segments)) == first_words(text)


def main():
    jobs = json.load(open(sys.argv[1], encoding="utf8"))
    models = [
        WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=6)
        for name in ("base.en", "small.en")
    ]
    tokenizers = [
        Tokenizer(model.hf_tokenizer, False, task="transcribe", language="en") for model in models
    ]
    result = {}
    for done, job in enumerate(jobs, 1):
        sound = load(job["file"])
        level = loudness(sound)
        times = [
            word_times(model, tokenizer, sound, job["text"])
            for model, tokenizer in zip(models, tokenizers)
        ]
        for at in job["at"]:
            text = job["text"][at:]
            found = sorted(
                start for start in (measure(words, level, at) for words in times) if start is not None
            )
            if not found:
                print(f"  not measured: {text[:60]}", flush=True)
                continue
            low, high = found[0], found[-1]
            # A tenth earlier or later is only for a first word both models cut, or a word before it left in.
            tries = ([low, high] if high - low > SAME else [high]) + [low - 0.1, high + 0.1]
            start = next(
                (try_ for try_ in tries if try_ > 0 and hears(models[0], sound, try_, text)), None
            )
            if start is None:
                start = tries[0]
                print(f"  listen to it: {job['clip']} from {start:.2f}: {text[:60]}", flush=True)
            result.setdefault(job["clip"], {})[at] = round(start, 2)
        if done % 25 == 0:
            print(f"  {done} of {len(jobs)}", flush=True)
    json.dump(result, open(sys.argv[2], "w", encoding="utf8"))


main()
