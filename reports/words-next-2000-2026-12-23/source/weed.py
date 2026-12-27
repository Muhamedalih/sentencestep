"""
Takes out the recordings Whisper heard as another word that does not sound the same (the man's voice now and
then comes back cut), so that record.mjs makes them again. They are moved to <clips folder>/bad/<voice>.

  python weed.py <clips folder>
"""
import json, os, re, sys

root = sys.argv[1]
# Heard as a word that sounds the same, or as the same word in two: right.
SAME = set("""altogether accompany adore appoint archaeologist bury cite desert enforce gentleman kneel mail owe roam
seize sew site steal tale tend tumor infect clause coarse dissent feat oversee rustle taut prospective""".split())
plain = lambda text: re.sub(r"[^a-z]", "", text.lower())

for voice in "fm":
    heard = json.load(open(f"{root}/heard-{voice}.json", encoding="utf8"))
    wrong = [n for n, said in heard.items() if n not in SAME and all(plain(h) != plain(n) for h in said)]
    print(voice, len(wrong), "taken out:", " ".join(sorted(wrong)))
    for n in wrong:
        for kind in ("raw/", ""):
            os.makedirs(f"{root}/bad/{kind}{voice}", exist_ok=True)
            os.replace(f"{root}/{kind}{voice}/{n}.mp3", f"{root}/bad/{kind}{voice}/{n}.mp3")
        heard.pop(n)
    json.dump(heard, open(f"{root}/heard-{voice}.json", "w", encoding="utf8"), indent=0)
