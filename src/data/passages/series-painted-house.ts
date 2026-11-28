import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The second series (permission passageSeries): "The Painted House", seven A2 episodes about a new
 * night guard, a famous painting and the old woman who comes to see it, each ending on a question the
 * next one answers (see src/lib/passages/series.ts). The past tense carries the story and the
 * dialogue is quick, like the other A2 passages.
 */

export const PAINTED_HOUSE_EPISODES: PassageSeed[] = [
  // ───────────────────────────────────────────────────────── 16 · episode 1
  {
    slug: "the-light-in-the-window",
    order: 16,
    level: "A2",
    tone: "serious",
    icon: "house",
    title: "The Light in the Window",
    titleAr: "الضوء في النافذة",
    summary: "Nina is the new night guard. In an old painting, every window is dark. Almost.",
    summaryAr: "نينا هي حارسة الليل الجديدة. في لوحة قديمة كل النوافذ مظلمة. تقريباً.",
    cast: { Nina: "ash", "Mr. Hayes": "calm-male", June: "autumn", Owen: "russ" },
    sections: [
      {
        title: "The New Job",
        titleAr: "العمل الجديد",
        lines: [
          {
            en: "Nina started a new job at a small museum. She was the night guard.",
            ar: "بدأت نينا عملاً جديداً في متحف صغير. كانت حارسة الليل.",
          },
          {
            who: "Mr. Hayes",
            en: "The job is simple. Walk, look, and never touch anything.",
            ar: "العمل بسيط. امشي، وانظري، ولا تلمسي أي شيء أبداً.",
          },
          { who: "Nina", en: "Never? Not even the chairs?", ar: "أبداً؟ ولا حتى الكراسي؟" },
          { who: "Mr. Hayes", en: "Especially the old chairs.", ar: "وخصوصاً الكراسي القديمة." },
          {
            en: "Then he stopped in front of a big painting. It showed a white house by the sea.",
            ar: "ثم توقف أمام لوحة كبيرة. كان فيها بيت أبيض على شاطئ البحر.",
          },
          {
            who: "Nina",
            en: "It's beautiful. But why are all the windows dark?",
            ar: "إنها جميلة. لكن لماذا كل النوافذ مظلمة؟",
          },
          { who: "Mr. Hayes", en: "Because nobody is home.", ar: "لأنه لا أحد في البيت." },
          { en: "He did not smile when he said it.", ar: "ولم يبتسم وهو يقولها." },
        ],
        question: {
          en: "What did Mr. Hayes tell Nina?",
          ar: "ماذا قال السيد هيز لنينا؟",
          options: [
            { en: "To clean the old chairs", ar: "أن تنظف الكراسي القديمة" },
            { en: "Never to touch anything", ar: "ألّا تلمس أي شيء أبداً" },
            { en: "To sell the painting", ar: "أن تبيع اللوحة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Woman on the Bench",
        titleAr: "المرأة على المقعد",
        lines: [
          {
            en: "Before closing time, Nina bought a postcard of the painting for her mom.",
            ar: "قبل وقت الإغلاق، اشترت نينا لأمها بطاقة بريدية عليها صورة اللوحة.",
          },
          {
            en: "An old woman was still sitting on the bench, right in front of the house.",
            ar: "كانت امرأة مسنّة ما تزال جالسة على المقعد، أمام البيت تماماً.",
          },
          {
            who: "Nina",
            en: "Excuse me, ma'am. We're closing now.",
            ar: "عفواً يا سيدتي. سنغلق الآن.",
          },
          {
            who: "June",
            en: "I know, dear. I come here every day.",
            ar: "أعرف يا عزيزتي. أنا آتي إلى هنا كل يوم.",
          },
          {
            who: "Nina",
            en: "Every day? Don't you get bored?",
            ar: "كل يوم؟ ألا تشعرين بالملل؟",
          },
          {
            who: "June",
            en: "Never. A house like this needs someone to look at it.",
            ar: "أبداً. بيت كهذا يحتاج إلى من ينظر إليه.",
          },
          {
            en: "She stood up slowly. Nina noticed a little blue paint on her finger.",
            ar: "نهضت ببطء. ولاحظت نينا قليلاً من الصبغ الأزرق على إصبعها.",
          },
          {
            who: "June",
            en: "Good night. Watch the windows.",
            ar: "ليلة سعيدة. انتبهي للنوافذ.",
          },
        ],
        question: {
          en: "How often does June come to the museum?",
          ar: "كم مرة تأتي جون إلى المتحف؟",
          options: [
            { en: "Once a year", ar: "مرة في السنة" },
            { en: "Only on Sundays", ar: "أيام الأحد فقط" },
            { en: "Every day", ar: "كل يوم" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Two O'Clock",
        titleAr: "الساعة الثانية",
        lines: [
          {
            en: "At night, the museum was very quiet. Nina's friend Owen called her.",
            ar: "في الليل كان المتحف هادئاً جداً. اتصل بها صديقها أوين.",
          },
          { who: "Owen", en: "So? Are you scared yet?", ar: "ها؟ هل بدأتِ تخافين؟" },
          {
            who: "Nina",
            en: "No. I have coffee, a big flashlight and three hundred paintings.",
            ar: "لا. معي قهوة ومصباح يدوي كبير وثلاثمئة لوحة.",
          },
          {
            who: "Owen",
            en: "That is exactly how scary movies start.",
            ar: "هكذا بالضبط تبدأ أفلام الرعب.",
          },
          {
            en: "Nina laughed. But at two o'clock, all the cameras went black.",
            ar: "ضحكت نينا. لكن في الساعة الثانية اسودّت كل شاشات الكاميرات.",
          },
          {
            en: "They came back fifteen minutes later. Everything looked normal.",
            ar: "وعادت بعد خمس عشرة دقيقة. بدا كل شيء طبيعياً.",
          },
          {
            en: "Then Nina walked past the house by the sea, and she stopped.",
            ar: "ثم مرّت نينا بجانب البيت الذي على البحر، فتوقفت.",
          },
        ],
        question: {
          en: "What happened at two o'clock?",
          ar: "ماذا حدث في الساعة الثانية؟",
          options: [
            { en: "The cameras went black", ar: "اسودّت شاشات الكاميرات" },
            { en: "Owen came to the museum", ar: "جاء أوين إلى المتحف" },
            { en: "A painting fell down", ar: "سقطت لوحة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "One Window",
        titleAr: "نافذة واحدة",
        lines: [
          {
            en: "There was a small yellow light in one window.",
            ar: "كان في إحدى النوافذ ضوء أصفر صغير.",
          },
          {
            en: "She turned off the lamp above the painting. The window was still yellow.",
            ar: "أطفأت المصباح الذي فوق اللوحة. وبقيت النافذة صفراء.",
          },
          {
            who: "Owen",
            en: "You're tired, Nina. It was always there.",
            ar: "أنتِ متعبة يا نينا. كان هناك دائماً.",
          },
          {
            en: "Nina took the postcard out of her pocket. In the picture, every window was dark.",
            ar: "أخرجت نينا البطاقة البريدية من جيبها. في الصورة كانت كل النوافذ مظلمة.",
          },
          {
            en: "She moved closer. The yellow was shiny. The paint was still wet.",
            ar: "اقتربت أكثر. كان اللون الأصفر لامعاً. الصبغ ما يزال رطباً.",
          },
          { who: "Nina", en: "Owen... somebody is home.", ar: "أوين... في البيت أحد." },
        ],
        question: {
          en: "How did Nina know the light was new?",
          ar: "كيف عرفت نينا أن الضوء جديد؟",
          options: [
            { en: "Owen told her", ar: "أخبرها أوين" },
            { en: "Her postcard showed a dark window", ar: "في بطاقتها كانت النافذة مظلمة" },
            { en: "Mr. Hayes wrote her a note", ar: "كتب لها السيد هيز ورقة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What was strange about Nina's first night?",
      ar: "ما الغريب في ليلة نينا الأولى؟",
      options: [
        { en: "The museum had no paintings", ar: "لم تكن في المتحف أي لوحة" },
        { en: "June slept on the bench all night", ar: "نامت جون على المقعد طوال الليل" },
        {
          en: "A window in an old painting got a new light",
          ar: "ظهر ضوء جديد في نافذة بلوحة قديمة",
        },
      ],
      answer: 2,
    },
    words: [
      {
        word: "museum",
        sentence: "Nina started a new job at a small ___.",
        hintAr: "متحف.",
      },
      {
        word: "painting",
        sentence: "Then he stopped in front of a big ___.",
        hintAr: "لوحة فنية.",
      },
      {
        word: "postcard",
        sentence: "Nina took the ___ out of her pocket.",
        hintAr: "بطاقة بريدية.",
      },
      {
        word: "paint",
        sentence: "Nina noticed a little blue ___ on her finger.",
        hintAr: "صبغ، دهان.",
      },
      { word: "shiny", sentence: "The yellow was ___.", hintAr: "لامع." },
    ],
  },
];

export const PAINTED_HOUSE_EXAMS: Record<string, PassageExamSeed> = {
  "the-light-in-the-window": [
    q(
      "What is Nina's new job?",
      "ما هو عمل نينا الجديد؟",
      1,
      ["A painter", "رسّامة"],
      ["A night guard", "حارسة ليلية"],
      ["A driver", "سائقة"],
    ),
    tf("The house in the painting is by the sea.", "البيت الذي في اللوحة على شاطئ البحر.", true),
    q(
      "What did Nina buy for her mom?",
      "ماذا اشترت نينا لأمها؟",
      0,
      ["A postcard", "بطاقة بريدية"],
      ["A flashlight", "مصباحاً يدوياً"],
      ["A chair", "كرسياً"],
    ),
    q(
      "What did Nina see on June's finger?",
      "ماذا رأت نينا على إصبع جون؟",
      2,
      ["A ring", "خاتماً"],
      ["A little coffee", "قليلاً من القهوة"],
      ["Blue paint", "صبغاً أزرق"],
    ),
    tf("The cameras came back after one hour.", "عادت الكاميرات بعد ساعة واحدة.", false),
  ],
};
