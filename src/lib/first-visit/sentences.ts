import type { Outcome, Tier } from "@/lib/level-test/engine";

/**
 * The three sentences of the first visit (permission firstVisit) that check the level a visitor chose:
 * the next one is always the one that tells the most, and the answers are kept, because the words test
 * starts from them (see engine.ts, kind "sent"). Pure and client-safe.
 */
export type SentenceLevel = 1 | 2 | 3 | 4;
const SENTENCE_LEVELS: readonly SentenceLevel[] = [1, 2, 3, 4];

export interface SentenceAnswer {
  /** Which step of the bank the sentence was from (1 to 4). */
  k: SentenceLevel;
  out: Outcome;
}

export const SENTENCES_ASKED = 3;
const A_LEVEL_AT_MOST = 3;

export interface BankSentence {
  clip: string;
  en: string;
  right: string;
  wrong: readonly [string, string];
}

export type SentenceBank = Readonly<Record<SentenceLevel, readonly BankSentence[]>>;

/** Real lines of our texts with their recordings, three to a step. */
export const SENTENCE_BANK: SentenceBank = {
  1: [
    {
      clip: "q11",
      en: "When is your birthday?",
      right: "متى عيد ميلادك؟",
      wrong: ["أين بيتك؟", "كم أخاً عندك؟"],
    },
    {
      clip: "q12",
      en: "The chair can talk!",
      right: "الكرسي يتكلم!",
      wrong: ["الكرسي مكسور!", "الكرسي ثقيل!"],
    },
    {
      clip: "q13",
      en: "It's Nina, with snow in her hair.",
      right: "إنها نينا، والثلج في شعرها.",
      wrong: ["إنها نينا، وفي يدها زهرة.", "إنها نينا، ومعها أختها."],
    },
  ],
  2: [
    {
      clip: "q22",
      en: "If you talk about this, you will lose your job.",
      right: "إن تكلمتِ في هذا فستخسرين عملك.",
      wrong: ["إن تكلمتِ معه فسيعطيك عملاً.", "تكلمي عن عملك قبل أن تنسي."],
    },
    {
      clip: "q21",
      en: "It was the happiest meeting of the year.",
      right: "كان أسعد اجتماع في العام.",
      wrong: ["كان آخر اجتماع في العام.", "كان أطول اجتماع في العام."],
    },
    {
      clip: "q23",
      en: "So I painted the house that I wanted to have.",
      right: "فرسمت البيت الذي تمنيت أن يكون لي.",
      wrong: ["فصبغت البيت الذي اشتريته.", "فبعت البيت الذي كنت أسكنه."],
    },
  ],
  3: [
    {
      clip: "q33",
      en: "But at seven in the morning, Danny was banging on her door.",
      right: "في السابعة صباحاً كان داني يطرق بابها بقوة.",
      wrong: ["في السابعة صباحاً أصلح داني بابها.", "في السابعة صباحاً أغلق داني بابها بهدوء."],
    },
    {
      clip: "q32",
      en: "And beneath it all was a voice, lower and warmer than she had imagined.",
      right: "وتحت كل ذلك صوت أخفض وأدفأ مما تخيّلت.",
      wrong: ["وفوق كل ذلك صوت أعلى مما تحتمل.", "ولم تسمع أي صوت كما توقعت."],
    },
    {
      clip: "q31",
      en: "All you have to do is dance, wave and not fall.",
      right: "كل ما عليك أن ترقص وتلوّح ولا تسقط.",
      wrong: ["لا يُسمح لك بالرقص حتى لا تسقط.", "ارقص مع الموج ولا تخف."],
    },
  ],
  4: [
    {
      clip: "q41",
      en: "The director looked from one to the other, and his smile began to slip.",
      right: "نظر المدير بينهما، وبدأت ابتسامته تتلاشى.",
      wrong: ["نظر المدير بينهما، ثم انزلق وسقط.", "نظر المدير بينهما، وابتسم أكثر."],
    },
    {
      clip: "q43",
      en: "Before she could say a word, a chair scraped across the floor behind her.",
      right: "قبل أن تتكلم، احتكّ كرسي بالأرض خلفها.",
      wrong: ["قبل أن تتكلم، جلست على كرسي خلفها.", "قالت كلمة، فسقط الكرسي أمامها."],
    },
    {
      clip: "q42",
      en: "The vote was postponed for sixty days, which, in the language of politics, meant that somebody was reconsidering.",
      right: "أُجّل التصويت، أي أن أحداً يعيد النظر.",
      wrong: ["أُلغي التصويت، لأن أحداً لم يحضر.", "انتهى التصويت بعد ستين يوماً."],
    },
  ],
};

/** How likely each of the five levels is (index 0 is level 1). */
export type LevelChances = readonly number[];

/** How many choose each level, and how far from it they usually are: people place themselves too low. */
const COMMON = [0.3, 0.27, 0.22, 0.14, 0.07];
const LEANS = [0.7, 0.6, 0.35, 0.05, -0.15];

const normal = (all: readonly number[]) => {
  const total = all.reduce((sum, one) => sum + one, 0);
  return all.map((one) => one / total);
};

/** The chance that someone at this level (0 to 4) gets a sentence of step `k` right. */
const rightAt = (level: number, k: SentenceLevel) =>
  0.15 + 0.85 / (1 + Math.exp(-3.2 * (level - (k - 0.5))));

export function startChances(claim: Tier): LevelChances {
  return normal(
    COMMON.map((common, i) => common * Math.exp(-((i + LEANS[i]! - (claim - 1)) ** 2) / 1.445)),
  );
}

export function afterSentence(
  chances: LevelChances,
  k: SentenceLevel,
  right: boolean,
): LevelChances {
  return normal(chances.map((one, i) => one * (right ? rightAt(i, k) : 1 - rightAt(i, k))));
}

/** The step to ask from next: the one expected to leave the least doubt. */
export function nextSentence(
  chances: LevelChances,
  asked: readonly SentenceAnswer[],
): SentenceLevel {
  let best: SentenceLevel = 1;
  let least = Infinity;
  for (const k of SENTENCE_LEVELS) {
    if (asked.filter((one) => one.k === k).length >= A_LEVEL_AT_MOST) continue;
    const right = chances.reduce((sum, one, i) => sum + one * rightAt(i, k), 0);
    let doubt = 0;
    for (const [weight, was] of [
      [right, true],
      [1 - right, false],
    ] as const)
      doubt -=
        weight *
        afterSentence(chances, k, was).reduce(
          (sum, one) => (one > 0 ? sum + one * Math.log(one) : sum),
          0,
        );
    if (doubt < least) {
      least = doubt;
      best = k;
    }
  }
  return best;
}

/** The sentence itself: the first of the step not asked yet. */
export function sentenceOf(
  k: SentenceLevel,
  asked: readonly SentenceAnswer[],
  from: SentenceBank = SENTENCE_BANK,
): BankSentence {
  const n = asked.filter((one) => one.k === k).length;
  const bank = from[k];
  return bank[Math.min(n, bank.length - 1)]!;
}

export function levelOf(chances: LevelChances): Tier {
  return (chances.indexOf(Math.max(...chances)) + 1) as Tier;
}
