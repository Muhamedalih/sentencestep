import unittest

import split


def W(text, t=0.0, d=0.3, gap=0.05, p=0.95):
    out = []
    for tok in text.split():
        if tok.startswith("|"):  # "|1.5" = a pause of 1.5 s here
            t += float(tok[1:])
            continue
        out.append({"w": tok, "start": round(t, 3), "end": round(t + d, 3), "p": p})
        t += d + gap
    return out


class SplitTest(unittest.TestCase):
    def test_sentence_ends(self):
        s = split.build(W("It locks its claws. Then the next one crawls over it."))
        self.assertEqual([x["en"] for x in s], ["It locks its claws.", "Then the next one crawls over it."])

    def test_fillers_dropped_and_short_joined(self):
        s = split.build(W("Um, may I have it back, please? Okay. Well, why didn't you tell me?"))
        self.assertEqual(s[0]["en"], "May I have it back, please? Okay.")
        self.assertNotIn("Um", " ".join(x["en"] for x in s))

    def test_long_pause_cuts_without_punctuation(self):
        s = split.build(W("we went to the river |2.0 and then the rain came down"))
        self.assertEqual(len(s), 2)

    def test_long_sentence_cut_at_comma(self):
        text = "When the traffic slows down, the ants begin to let go and crawl away, letting the bridge get thinner and thinner until it breaks."
        s = split.build(W(text))
        self.assertTrue(all(len(x["words"]) <= split.MAX_WORDS for x in s))
        self.assertTrue(s[0]["en"].endswith(","))

    def test_numbers_spelled(self):
        s = split.build(W("You're on your own at 13. In 1850, 25% of them left."))
        self.assertEqual(s[0]["en"], "You're on your own at thirteen.")
        self.assertIn("eighteen fifty,", s[1]["en"])
        self.assertIn("twenty-five percent", s[1]["en"])
        self.assertEqual(len(s[1]["words"]), len(s[1]["en"].split()))

    def test_stops_do_not_overlap(self):
        s = split.build(W("One two three four. Five six seven eight. Nine ten eleven twelve."))
        for a, b in zip(s, s[1:]):
            self.assertLessEqual(a["end"], b["words"][0]["start"])
            self.assertLessEqual(a["end"], b["start"] + 1e-6)
            self.assertGreaterEqual(a["end"], a["words"][-1]["end"])

    def test_two_voices_at_once_do_not_overlap(self):
        # The aligner's last word of one speaker ends after the next speaker's first word starts.
        a = W("Oh my, having a little sneezing fit, are we?", t=87.88)
        b = W("Yeah, I think you were right.", t=a[-1]["start"] - 0.02)
        s = split.build(a + b)
        self.assertEqual(len(s), 2)
        self.assertLessEqual(s[0]["end"], s[1]["start"])
        self.assertLess(s[0]["start"], s[0]["end"])

    def test_words_match_text(self):
        s = split.build(W("Hello there, my friend. 3 cats ran 1st."))
        for x in s:
            self.assertEqual([w["w"] for w in x["words"]], x["en"].split())

    def test_cut_piece_keeps_small_letter(self):
        s = split.build(W("That's good, because without greenhouse gases, |1.5 our planet would freeze."))
        self.assertEqual(s[1]["en"], "our planet would freeze.")
        self.assertEqual(s[1]["words"][0]["w"], "our")

    def test_ordinal(self):
        self.assertEqual(split.ordinal("twenty-one"), "twenty-first")
        self.assertEqual(split.ordinal("twelve"), "twelfth")
        self.assertEqual(split.ordinal("twenty"), "twentieth")


if __name__ == "__main__":
    unittest.main()
