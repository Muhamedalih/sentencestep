"""The video's own English captions, cleaned for a lesson.

The Admin picks the text's source for each video. "captions": the lesson's text is copied from the
video's captions word for word (the aligner only finds where each word is said): its manual ones, or
YouTube's automatic ones when it has no manual ones (their capitals and ">>" cleaned). "speech": speech
recognition writes the text. With "captions" and no captions at all, speech recognition writes it too.

usage (a test): python captions.py <youtube id> [--auto]
"""
import html, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import split  # noqa: E402

# Sound tags and music: [CHUCKLES], (laughs), ♪ ... ♪
TAGS = re.compile(r"\[[^\]]*\]|\([^)]*\)|[♪♫]+[^♪♫]*[♪♫]*|<[^>]+>")
# A speaker's name in capitals before the line: "ANNA: ...", ">> NARRATOR: ..."
SPEAKER = re.compile(r"^(?:>>\s*)?[A-Z][A-Z .'\-]{1,30}:\s+")
SENT_END = re.compile(r"[.?!…][\"')\]]*$")
MAX_WINDOW = 30.0
GAP_CUT = 1.5


def english_track(meta):
    """The language code of the manual English captions, or None."""
    return _english_code(meta.get("subtitles") or {})


def auto_track(meta):
    """The language code of YouTube's automatic English captions (the original language's first), or None."""
    auto = meta.get("automatic_captions") or {}
    for code in ("en-orig", "en"):
        if code in auto:
            return code
    return None


def _english_code(subs):
    codes = [c for c in subs if c.lower() == "en" or c.lower().startswith("en-") or c.lower().startswith("en_")]
    codes = [c for c in codes if "live_chat" not in c]
    if not codes:
        return None
    return "en" if "en" in codes else sorted(codes)[0]


def clean_text(text):
    text = html.unescape(text).replace("\n", " ")
    text = TAGS.sub(" ", text)
    text = SPEAKER.sub("", text.strip())
    text = re.sub(r"(^|\s)>>\s*", r"\1", text)  # the speaker change mark of automatic captions
    text = re.sub(r"(^|\s)[-–—]\s+", r"\1", text)  # "- Hi. - Hello." (two speakers in one cue)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def spell_line(text):
    """Numbers spelled the same way the lesson spells them."""
    words = [{"w": w, "start": 0.0, "end": 1.0} for w in text.split()]
    out = []
    for w in words:
        b = split.bare(w["w"])
        if b in split.FILLERS or (not b and not re.search(r"\d", w["w"])):
            continue  # the lesson drops fillers (um, uh, huh) and lone symbols too
        out.extend(x["w"] for x in split.spell(w))
    return " ".join(out)


def parse_json3(data):
    cues = []
    for ev in data.get("events", []):
        segs = ev.get("segs")
        if not segs or "tStartMs" not in ev:
            continue
        text = clean_text("".join(s.get("utf8", "") for s in segs))
        if not re.search(r"[A-Za-z0-9]", text):
            continue
        s = ev["tStartMs"] / 1000
        e = s + ev.get("dDurationMs", 0) / 1000
        cues.append({"s": round(s, 2), "e": round(max(e, s + 0.2), 2), "t": text})
    cues.sort(key=lambda c: c["s"])
    # Roll-up duplicates: the same line shown twice in a row.
    out = []
    for c in cues:
        if out and c["t"] == out[-1]["t"] and c["s"] - out[-1]["e"] < 0.5:
            out[-1]["e"] = max(out[-1]["e"], c["e"])
        else:
            out.append(c)
    return out


def fetch(yt, vid, meta, work, auto=False):
    """[{s, e, t}] of the manual English captions, or None when the video has none."""
    code = auto_track(meta) if auto else english_track(meta)
    if not code:
        return None
    base = os.path.join(work, "captions")
    for f in os.listdir(work):
        if f.startswith("captions.") and f.endswith(".json3"):
            os.remove(os.path.join(work, f))
    yt("--skip-download", "--write-auto-subs" if auto else "--write-subs", "--sub-langs", code,
       "--sub-format", "json3", "-o", base, "--", vid)
    got = [f for f in os.listdir(work) if f.startswith("captions.") and f.endswith(".json3")]
    if not got:
        return None
    data = json.load(open(os.path.join(work, got[0]), encoding="utf-8"))
    cues = parse_json3(data)
    if cues and auto:
        cues = fix_capitals(cues)
    return cues or None


def fetch_any(yt, vid, meta, work):
    """(cues, "manual" | "auto"): the manual English captions, else YouTube's automatic ones; (None, None)
    when the video has neither."""
    cues = fetch(yt, vid, meta, work)
    if cues:
        return cues, "manual"
    cues = fetch(yt, vid, meta, work, auto=True)
    return (cues, "auto") if cues else (None, None)


WORD = re.compile(r"[A-Za-z][A-Za-z']*")


def fix_capitals(cues):
    """YouTube's automatic captions shout whole stretches ("YOU'RE A GOOD looking group."): a word in
    capitals takes the way the same word is written elsewhere in the captions ("Marty"), else small
    letters ("I" stays); then every sentence starts with a capital."""
    seen = {}
    for c in cues:
        for w in WORD.findall(c["t"]):
            if not (w.isupper() and len(w) > 1):
                seen.setdefault(w.lower(), {}).setdefault(w, 0)
                seen[w.lower()][w] += 1

    def word(m):
        w = m.group(0)
        if w == "A":  # "A GOOD" (a sentence's first word gets its capital back below)
            return "a"
        if not (w.isupper() and len(w) > 1):
            return w
        low = w.lower()
        if low == "i" or low.startswith("i'"):
            return "I" + low[1:]
        forms = seen.get(low)
        if forms:
            # The commonest form, a capital one only when the word never appears in small letters.
            if low in forms:
                return low
            return max(forms.items(), key=lambda kv: kv[1])[0]
        return low

    out, start = [], True
    for c in cues:
        t = WORD.sub(word, c["t"])
        parts = re.split(r"([.?!…][\"')\]]*\s+)", t)
        for i in range(0, len(parts), 2):
            if (i > 0 or start) and parts[i]:
                parts[i] = parts[i][0].upper() + parts[i][1:]
        t = "".join(parts)
        start = bool(SENT_END.search(t))
        out.append({**c, "t": t})
    return out


def windows(cues, start=None, end=None):
    """Caption cues joined into sentence-sized windows for the aligner: a window ends after . ? !, at a
    pause of GAP_CUT s or at MAX_WINDOW s."""
    cues = [c for c in cues if (start is None or c["e"] > start) and (end is None or c["s"] < end)]
    out, cur = [], []
    for i, c in enumerate(cues):
        cur.append(c)
        nxt = cues[i + 1] if i + 1 < len(cues) else None
        if (nxt is None or SENT_END.search(c["t"]) or nxt["s"] - c["e"] >= GAP_CUT
                or c["e"] - cur[0]["s"] >= MAX_WINDOW):
            out.append(cur)
            cur = []
    return [{"id": f"cap{i + 1}", "start": w[0]["s"], "end": w[-1]["e"],
             "text": " ".join(x["t"] for x in w), "caption": True} for i, w in enumerate(out)]


def evidence_cues(cues, start=None, end=None):
    """The cues as the site's checks read them: text cleaned and numbers spelled like the lesson."""
    return [{"s": c["s"], "e": c["e"], "t": spell_line(c["t"])} for c in cues
            if (start is None or c["e"] > start) and (end is None or c["s"] < end)]


if __name__ == "__main__":
    import prepare
    vid = prepare.youtube_id(sys.argv[1])
    meta = json.loads(prepare.yt("-J", "--", vid).stdout)
    work = os.path.join(HERE, "jobs", vid)
    os.makedirs(work, exist_ok=True)
    cues = fetch(prepare.yt, vid, meta, work, auto="--auto" in sys.argv)
    print("manual captions:", english_track(meta), "automatic:", auto_track(meta), "cues:", len(cues or []))
    for w in windows(cues or [])[:8]:
        print(w["start"], w["end"], w["text"])
