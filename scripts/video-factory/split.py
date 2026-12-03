"""Aligned words -> lesson sentences (pure: no audio, no GPU; unit-tested in test_split.py).

Input: the aligner's words in order, each {"w": "token with punctuation", "start", "end", "p"?}.
Output: sentences [{"en", "start", "end", "words": [{"w", "start", "end"}], "review": [reasons]}].

Rules (the same spirit as the youtube-video-lessons skill):
* a sentence ends at . ? ! ; a pause of GAP_HARD seconds also ends one even without punctuation;
* filler sounds (um, uh, hmm...) are dropped, and a piece left with nothing is dropped;
* a piece shorter than MIN_WORDS joins its neighbour when the pause between them is short;
* a piece longer than MAX_WORDS is cut at its best comma (or longest pause);
* digits are spelled out (the typing screen types letters only), the time of a number shared by its words;
* stops: start = first word - LEAD (never before the previous end), end = last word + TAIL but at least
  NEXT_GAP before the next sentence's first word.
"""
import re

GAP_HARD = 1.2
MIN_WORDS = 3
MAX_WORDS = 18
LEAD = 0.15
TAIL = 0.30
NEXT_GAP = 0.10
MERGE_GAP = 0.8

FILLERS = {"um", "uh", "uhm", "umm", "hmm", "hm", "mm", "mmm", "mhm", "er", "erm", "ah", "huh"}
ENDS = re.compile(r"[.?!…][\"')\]]*$")
COMMA = re.compile(r"[,;:—–-][\"')\]]*$")

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(n):
    n = int(n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else "-" + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_words(n % 100))
    if 1100 <= n <= 1999 and n % 100 != 0:  # years: 1850 -> eighteen fifty
        return num_words(n // 100) + " " + num_words(n % 100)
    if 2000 <= n <= 2099 and n % 1000 != 0 and n > 2009:
        return "twenty " + num_words(n % 100)
    if n < 1_000_000:
        return num_words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num_words(n % 1000))
    return num_words(n // 1_000_000) + " million" + ("" if n % 1_000_000 == 0 else " " + num_words(n % 1_000_000))


def bare(token):
    return re.sub(r"[^a-z']", "", token.lower())


def spell(word):
    """A token with digits -> list of tokens in words, punctuation kept on the last one."""
    tok = word["w"]
    if not re.search(r"\d", tok):
        return [word]
    m = re.match(r"^([\"'(]*)(\$?)([\d,]*\.?\d+)(%|st|nd|rd|th|s)?([^\w]*)$", tok)
    if not m:
        return [word]
    pre, dollar, num, suf, post = m.groups()
    num = num.replace(",", "")
    if "." in num:
        a, b = num.split(".")
        text = num_words(a or 0) + " point " + " ".join(ONES[int(c)] for c in b)
    else:
        text = num_words(num)
    if suf in ("st", "nd", "rd", "th"):
        text = ordinal(text)
    elif suf == "s":  # 1990s, 20s
        text = text[:-1] + "ies" if text.endswith("y") else text + "s"
    if suf == "%":
        text += " percent"
    if dollar:
        text += " dollars" if num != "1" else " dollar"
    parts = text.split()
    t0, t1 = word["start"], word["end"]
    step = (t1 - t0) / len(parts)
    out = []
    for i, p in enumerate(parts):
        w = dict(word, w=(pre if i == 0 else "") + p + (post if i == len(parts) - 1 else ""))
        w["start"], w["end"] = round(t0 + i * step, 3), round(t0 + (i + 1) * step, 3)
        out.append(w)
    return out


ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}


def ordinal(text):
    head, _, last = text.rpartition(" ")
    sep_head, dash, unit = last.rpartition("-")
    if unit in ORD:
        unit = ORD[unit]
    elif unit.endswith("y"):
        unit = unit[:-1] + "ieth"
    else:
        unit += "th"
    last = (sep_head + dash + unit) if dash else unit
    return (head + " " + last).strip()


def clean(words):
    out = []
    for w in words:
        if w.get("start") is None or not w["w"].strip():
            continue
        b = bare(w["w"])
        if b in FILLERS:
            # keep the sentence end it may carry ("..., huh?") on the word before it
            if ENDS.search(w["w"]) and out and not ENDS.search(out[-1]["w"]):
                out[-1] = dict(out[-1], w=re.sub(r"[,;:]$", "", out[-1]["w"]) + w["w"][-1])
            continue
        if not b and not re.search(r"\d", w["w"]):
            continue  # a lone symbol
        out.extend(spell(w))
    # a capital letter after a dropped filler at the start of a sentence stays as it was (Whisper already wrote it)
    return out


def pieces(words):
    """Cut at sentence ends and at long pauses."""
    cur, out = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        gap = (nxt["start"] - w["end"]) if nxt else 99
        if ENDS.search(w["w"]) or gap >= GAP_HARD:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def gap_between(a, b):
    return b[0]["start"] - a[-1]["end"]


def join_short(ps):
    ps = [p for p in ps if p]
    changed = True
    while changed:
        changed = False
        for i, p in enumerate(ps):
            if len(p) >= MIN_WORDS or len(ps) == 1:
                continue
            gl = gap_between(ps[i - 1], p) if i > 0 else 99
            gr = gap_between(p, ps[i + 1]) if i + 1 < len(ps) else 99
            if min(gl, gr) > MERGE_GAP:
                continue
            if gl <= gr + 0.05 and len(ps[i - 1]) + len(p) <= MAX_WORDS:
                ps[i - 1:i + 1] = [ps[i - 1] + p]
            elif gr < 99 and len(p) + len(ps[i + 1]) <= MAX_WORDS:
                ps[i:i + 2] = [p + ps[i + 1]]
            else:
                continue
            changed = True
            break
    return ps


def cut_long(p):
    if len(p) <= MAX_WORDS:
        return [p]
    best, best_score = None, -1
    for i in range(MIN_WORDS - 1, len(p) - MIN_WORDS):
        gap = p[i + 1]["start"] - p[i]["end"]
        score = gap + (0.5 if COMMA.search(p[i]["w"]) else 0) - abs(i + 1 - len(p) / 2) * 0.01
        if score > best_score:
            best, best_score = i, score
    if best is None:
        return [p]
    return cut_long(p[:best + 1]) + cut_long(p[best + 1:])


def tidy_text(p, new_sentence=True):
    """A piece that starts a sentence starts with a capital (also in its word list, which must match the
    text); a piece cut out of the middle of a sentence keeps Whisper's small letter."""
    if new_sentence:
        p[0] = dict(p[0], w=p[0]["w"][:1].upper() + p[0]["w"][1:])
    return " ".join(w["w"] for w in p)


def review_reasons(p):
    r = []
    probs = [w.get("p") for w in p if w.get("p") is not None]
    if probs and sum(probs) / len(probs) < 0.6:
        r.append("unsure-text")
    for w in p:
        d = w["end"] - w["start"]
        if d > 1.5:
            r.append(f"long-word:{w['w']}")
        if d < 0.03 and len(bare(w["w"])) >= 3:
            r.append(f"tiny-word:{w['w']}")
    for a, b in zip(p, p[1:]):
        if b["start"] - a["end"] > GAP_HARD:
            r.append("long-pause-inside")
    return r


def build(words):
    ws = clean(words)
    ps = []
    for p in join_short(pieces(ws)):
        ps.extend(cut_long(p))
    out = []
    for i, p in enumerate(ps):
        prev_stop = out[-1]["end"] if out else 0.0
        start = min(max(p[0]["start"] - LEAD, prev_stop, 0.0), p[0]["start"])
        end = p[-1]["end"] + TAIL
        if i + 1 < len(ps):
            nxt = ps[i + 1][0]["start"]
            end = min(end, nxt - NEXT_GAP)
            if end < p[-1]["end"]:  # speech runs on: stop half way between the two words
                end = (p[-1]["end"] + nxt) / 2
            # Two voices at once (the aligner gives the last word an end after the next speaker's first
            # word): the sentence stops where the next one starts, never after it.
            end = min(end, nxt)
        out.append({
            "en": tidy_text(p, i == 0 or bool(ENDS.search(ps[i - 1][-1]["w"]))),
            "start": round(start, 2),
            "end": round(end, 2),
            "lastWordEnd": p[-1]["end"],
            "words": [{"w": w["w"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for w in p],
            "review": review_reasons(p),
        })
    for s in out:
        s.pop("lastWordEnd")
    return out
