import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The seventh B2 series: "Seven Seconds", seven episodes about the silence somebody made in a cockpit recording (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s6 (gen.mjs).
 */

export const SEVEN_SECONDS_EPISODES: PassageSeed[] = [
  {
    slug: "the-hero-of-flight-616",
    order: 54,
    level: "B2",
    tone: "serious",
    icon: "plane",
    title: "The Hero of Flight 616",
    titleAr: "بطل الرحلة 616",
    summary:
      "A captain lands a dying plane on a frozen lake. Miriam only has to sign one paper, but she hears something strange: silence.",
    summaryAr:
      "قائد طائرة يهبط بطائرة تحتضر على بحيرة متجمّدة. على مريام أن توقّع ورقة واحدة فقط، لكنها تسمع شيئاً غريباً: الصمت.",
    cast: { Holt: "calm-male", Dex: "russ", Miriam: "zara" },
    sections: [
      {
        title: "Seven Days",
        titleAr: "سبعة أيام",
        lines: [
          {
            en: "On a bitter January night, both engines of Flight 616 swallowed ice and stopped.",
            ar: "في ليلة قارسة من ليالي كانون الثاني، ابتلع محرّكا الرحلة 616 الجليد وتوقّفا.",
          },
          {
            en: "The plane glided through the darkness for four minutes, until Captain Douglas Avery brought it down on a frozen lake.",
            ar: "انسابت الطائرة في الظلام أربع دقائق، إلى أن هبط بها القائد دوغلاس إيفري على بحيرة متجمّدة.",
          },
          {
            en: "Forty-four people were on board, and forty-four people walked away.",
            ar: "كان على متنها أربعة وأربعون شخصاً، ونجا الأربعة والأربعون جميعاً.",
          },
          {
            en: "Now his face was on every bus in the city, and in seven days the mayor would give him a medal.",
            ar: "والآن صارت صورته على كل حافلة في المدينة، وبعد سبعة أيام سيمنحه رئيس البلدية وساماً.",
          },
          {
            who: "Holt",
            en: "All I need is your signature, Miriam. Listen to the recording, sign the transcript, and let people enjoy their hero.",
            ar: "كل ما أحتاج إليه هو توقيعك يا مريام. استمعي إلى التسجيل، ووقّعي النص المكتوب، ودعي الناس يفرحون ببطلهم.",
          },
        ],
        question: {
          en: "What does Director Holt seem to expect from Miriam?",
          ar: "ماذا يبدو أن المدير هولت يتوقّع من مريام؟",
          options: [
            { en: "A long and careful investigation", ar: "تحقيقاً طويلاً ودقيقاً" },
            { en: "A speech for the medal ceremony", ar: "خطاباً لحفل الوسام" },
            { en: "A quick approval without any trouble", ar: "موافقة سريعة بلا متاعب" },
            { en: "A new recording of the captain", ar: "تسجيلاً جديداً للقائد" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Woman Who Ruins Good Stories",
        titleAr: "المرأة التي تفسد القصص الجميلة",
        lines: [
          {
            en: "Miriam was the best listener in the accident office, and the least popular person at its parties.",
            ar: "كانت مريام أفضل مستمعة في مكتب الحوادث، وأقل الناس شعبية في حفلاته.",
          },
          {
            en: "She trusted sounds more than people, because a sound had never tried to impress her.",
            ar: "كانت تثق بالأصوات أكثر من الناس، لأن أي صوت لم يحاول قط أن يثير إعجابها.",
          },
          {
            en: "Her young assistant, Dex, collected noises the way other people collect stamps. He could recognize eleven kinds of toast.",
            ar: "كان مساعدها الشاب ديكس يجمع الأصوات كما يجمع غيره الطوابع. وكان يستطيع أن يميّز أحد عشر نوعاً من الخبز المحمّص من صوته.",
          },
          {
            who: "Dex",
            en: "You know what they say about you? That you ruin good stories.",
            ar: "هل تعرفين ماذا يقولون عنكِ؟ إنكِ تفسدين القصص الجميلة.",
          },
          { who: "Miriam", en: "Only the ones that aren't true.", ar: "فقط تلك التي ليست حقيقية." },
        ],
        question: {
          en: "Why does Miriam prefer sounds to people?",
          ar: "لماذا تفضّل مريام الأصوات على الناس؟",
          options: [
            { en: "Sounds don't pretend", ar: "الأصوات لا تتظاهر" },
            { en: "Sounds are easier to collect", ar: "جمع الأصوات أسهل" },
            { en: "People speak too quietly", ar: "الناس يتكلّمون بصوت خافت جداً" },
            { en: "Dex taught her to", ar: "ديكس علّمها ذلك" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Page Nine",
        titleAr: "الصفحة التاسعة",
        lines: [
          {
            en: "She put on her headphones and closed her eyes. The recording lasted thirty-one minutes.",
            ar: "وضعت سمّاعاتها وأغمضت عينيها. كان التسجيل مدته إحدى وثلاثون دقيقة.",
          },
          {
            en: "She heard a conversation about soup, then a terrible bang, and then the captain's calm voice: \"We've lost both engines.\"",
            ar: 'سمعت حديثاً عن الحساء، ثم دويّاً هائلاً، ثم صوت القائد الهادئ: "فقدنا المحرّكين."',
          },
          {
            en: "The airline had kindly typed the transcript for her, and every line matched, until page nine.",
            ar: "كانت شركة الطيران قد تكرّمت بطباعة النص لها، وتطابق كل سطر، حتى الصفحة التاسعة.",
          },
          {
            en: 'There, between two ordinary sentences, somebody had put a single word in brackets: "[silence]."',
            // Square brackets are a stage direction to the voice: with them the word is not read.
            say: 'There, between two ordinary sentences, somebody had put a single word in brackets: "silence."',
            ar: 'هناك، بين جملتين عاديتين، وضع أحدهم كلمة واحدة بين قوسين: "[صمت]."',
          },
          {
            who: "Miriam",
            en: "It lasts seven seconds. Their plane is falling out of the sky, and nobody says a word?",
            ar: "يدوم سبع ثوانٍ. طائرتهم تسقط من السماء، ولا أحد يقول كلمة؟",
          },
        ],
        question: {
          en: "What makes Miriam curious on page nine?",
          ar: "ما الذي أثار فضول مريام في الصفحة التاسعة؟",
          options: [
            { en: "The captain was rude to someone", ar: "كان القائد فظّاً مع أحدهم" },
            { en: "The pilots were quiet at the worst moment", ar: "صمت الطياران في أسوأ لحظة" },
            { en: "A page of the transcript was missing", ar: "كانت صفحة من النص ناقصة" },
            { en: "The typing was full of mistakes", ar: "كانت الطباعة مليئة بالأخطاء" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Impossible Silence",
        titleAr: "صمت مستحيل",
        lines: [
          {
            who: "Dex",
            en: "Maybe they were concentrating. My grandmother turns off the radio when she parks.",
            ar: "ربما كانا يركّزان. جدتي تطفئ الراديو عندما تركن السيارة.",
          },
          {
            who: "Miriam",
            en: "I'm not worried about the pilots, Dex. When two engines stop, three alarms start screaming in the cockpit.",
            ar: "لستُ قلقة بشأن الطيارين يا ديكس. عندما يتوقّف محرّكان، تبدأ ثلاثة أجهزة إنذار بالصراخ في قمرة القيادة.",
          },
          {
            en: "She played it again. They were screaming before the seven seconds, and they were screaming after them.",
            ar: "أعادت تشغيله. كانت تصرخ قبل الثواني السبع، وكانت تصرخ بعدها.",
          },
          {
            who: "Miriam",
            en: "People can choose to be silent. Alarms can't.",
            ar: "يستطيع الناس أن يختاروا الصمت. أما أجهزة الإنذار فلا.",
          },
          {
            en: "Dex turned the volume as high as it would go. Out of the emptiness came one small, sharp sound: click.",
            ar: "رفع ديكس الصوت إلى أقصى حد. ومن قلب الفراغ خرج صوت واحد صغير حادّ: طقّة.",
          },
        ],
        question: {
          en: "Why are the alarms so important to Miriam?",
          ar: "لماذا أجهزة الإنذار مهمة جداً لمريام؟",
          options: [
            { en: "They woke the passengers up", ar: "أيقظت الركّاب" },
            { en: "They show that the engines were old", ar: "تُظهر أن المحرّكين كانا قديمين" },
            { en: "They made the captain nervous", ar: "أصابت القائد بالتوتّر" },
            { en: "They prove that the silence isn't natural", ar: "تثبت أن الصمت ليس طبيعياً" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What is Miriam beginning to suspect?",
      ar: "بماذا بدأت مريام تشكّ؟",
      options: [
        { en: "The plane never landed on a lake", ar: "لم تهبط الطائرة على بحيرة قط" },
        { en: "Somebody has changed the recording", ar: "غيّر أحدهم التسجيل" },
        { en: "Dex has broken her equipment", ar: "أفسد ديكس أجهزتها" },
        { en: "The two pilots disliked each other", ar: "كان الطياران يكرهان بعضهما" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "glided",
        sentence: "The plane ___ through the darkness for four minutes",
        hintAr: "انسابت في الجو.",
      },
      { word: "medal", sentence: "the mayor would give him a ___.", hintAr: "وسام." },
      { word: "impress", sentence: "a sound had never tried to ___ her.", hintAr: "يثير إعجاب." },
      {
        word: "headphones",
        sentence: "She put on her ___ and closed her eyes.",
        hintAr: "سمّاعات الرأس.",
      },
      {
        word: "cockpit",
        sentence: "three alarms start screaming in the ___.",
        hintAr: "قمرة القيادة.",
      },
    ],
  },
  {
    slug: "word-by-word",
    order: 55,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "Word by Word",
    titleAr: "كلمة بكلمة",
    summary: "The hero tells his story perfectly. That is exactly what worries Miriam.",
    summaryAr: "يروي البطل قصته بإتقان. وهذا بالضبط ما يقلق مريام.",
    cast: { "Captain Avery": "david", Miriam: "zara", Dex: "russ" },
    sections: [
      {
        title: "A Beautiful Story",
        titleAr: "قصة جميلة",
        lines: [
          {
            en: "Captain Avery lived alone, but there were two coffee cups on his table. One of them was perfectly clean.",
            ar: "كان القائد إيفري يعيش وحيداً، لكن كان على طاولته فنجانا قهوة. كان أحدهما نظيفاً تماماً.",
          },
          {
            en: "He was sixty-one, extremely polite, and visibly tired of being famous.",
            ar: "كان في الحادية والستين، مهذّباً للغاية، ومتعباً من الشهرة بشكل واضح.",
          },
          {
            who: "Captain Avery",
            en: "I looked for the darkest place below us, because darkness meant ice, and lights meant families.",
            ar: "بحثتُ عن أظلم مكان تحتنا، لأن الظلام كان يعني الجليد، والأضواء كانت تعني عائلات.",
          },
          {
            who: "Captain Avery",
            en: "Then I put her down as gently as a sleeping child.",
            ar: "ثم أنزلتها برفق كأنها طفل نائم.",
          },
          {
            en: "It was a beautiful story. Miriam had heard it on three television shows, and not one syllable had ever changed.",
            ar: "كانت قصة جميلة. سمعتها مريام في ثلاثة برامج تلفزيونية، ولم يتغيّر فيها مقطع واحد.",
          },
        ],
        question: {
          en: "What bothers Miriam about the captain's story?",
          ar: "ما الذي يزعج مريام في قصة القائد؟",
          options: [
            { en: "It is too short", ar: "إنها قصيرة جداً" },
            { en: "It makes him look weak", ar: "تجعله يبدو ضعيفاً" },
            { en: "Nobody else has ever heard it", ar: "لم يسمعها أحد غيرها" },
            { en: "It is always exactly the same", ar: "إنها دائماً هي نفسها بالضبط" },
          ],
          answer: 3,
          evidence: 4,
        },
      },
      {
        title: "Something Missing",
        titleAr: "شيء مفقود",
        lines: [
          {
            who: "Miriam",
            en: "People who remember something usually tell it a little differently every time. You never do.",
            ar: "من يتذكّر شيئاً يرويه عادةً بشكل مختلف قليلاً في كل مرة. وأنتَ لا تفعل ذلك أبداً.",
          },
          {
            who: "Captain Avery",
            en: "Perhaps I've had to tell it too often.",
            ar: "ربما اضطررتُ إلى روايتها مرات أكثر من اللازم.",
          },
          {
            who: "Miriam",
            en: "Then tell me about the seven seconds after the engines stopped.",
            ar: "إذن أخبرني عن الثواني السبع التي تلت توقّف المحرّكين.",
          },
          {
            en: "His polished smile stayed where it was, but his eyes went somewhere else.",
            ar: "بقيت ابتسامته المصقولة في مكانها، لكن عينيه ذهبتا إلى مكان آخر.",
          },
          {
            en: "He looked like a man searching his own pockets for something he was sure he had brought.",
            ar: "بدا كرجل يفتّش جيوبه عن شيء كان متأكّداً أنه أحضره.",
          },
        ],
        question: {
          en: "What does the image of the pockets suggest?",
          ar: "بماذا توحي صورة الجيوب؟",
          options: [
            { en: "He has stolen something important", ar: "سرق شيئاً مهماً" },
            { en: "He honestly can't find the memory", ar: "إنه حقاً لا يجد الذكرى" },
            { en: "He wants to pay her to leave", ar: "يريد أن يدفع لها كي ترحل" },
            { en: "He is preparing a clever lie", ar: "يجهّز كذبة ذكية" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Forty-One Clicks",
        titleAr: "إحدى وأربعون طقّة",
        lines: [
          {
            en: "Back at the office, Dex had borrowed a pilot's seat from a museum, and he was happily trapped in it.",
            ar: "في المكتب، كان ديكس قد استعار مقعد طيار من متحف، وكان عالقاً فيه بسعادة.",
          },
          {
            who: "Dex",
            en: "I've tested forty-one clicks: pens, glasses, umbrellas, my own left knee. Now listen to this one.",
            ar: "اختبرتُ إحدى وأربعين طقّة: أقلاماً ونظّارات ومظلّات وركبتي اليسرى. والآن اسمعي هذه.",
          },
          {
            en: "He pressed the metal circle on his chest, and all the straps of the harness fell open.",
            ar: "ضغط على الدائرة المعدنية فوق صدره، فانفتحت كل أحزمة المقعد.",
          },
          {
            who: "Dex",
            en: "That click is a buckle. Four minutes from the ice, somebody opened his harness.",
            ar: "تلك الطقّة إبزيم. قبل أربع دقائق من الجليد، فتح أحدهم حزامه.",
          },
          {
            who: "Miriam",
            en: "No pilot would do that, unless he felt that he couldn't breathe.",
            ar: "لا يفعل أي طيار ذلك، إلا إذا شعر أنه لا يستطيع التنفّس.",
          },
        ],
        question: {
          en: "What does Miriam think the click reveals?",
          ar: "ماذا تكشف الطقّة في رأي مريام؟",
          options: [
            { en: "One of the pilots was in panic", ar: "أصيب أحد الطيارين بالذعر" },
            { en: "The seat had been badly made", ar: "كان المقعد سيئ الصنع" },
            { en: "The pilots were ready to jump", ar: "كان الطياران مستعدّين للقفز" },
            { en: "Someone else entered the cockpit", ar: "دخل شخص آخر إلى القمرة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Morning After",
        titleAr: "صباح اليوم التالي",
        lines: [
          {
            en: "There was something else, and for once Dex wasn't smiling.",
            ar: "كان هناك شيء آخر، ولأول مرة لم يكن ديكس يبتسم.",
          },
          {
            who: "Dex",
            en: "Those seconds were never silent. Somebody turned the volume down by hand, and then saved the file again.",
            ar: "لم تكن تلك الثواني صامتة قط. خفض أحدهم الصوت يدوياً ثم حفظ الملف من جديد.",
          },
          {
            who: "Miriam",
            en: "Can you tell when it was tampered with?",
            ar: "هل تستطيع أن تعرف متى جرى العبث به؟",
          },
          {
            who: "Dex",
            en: "The morning after the accident. A whole day before it reached this office.",
            ar: "صباح اليوم التالي للحادث. قبل أن يصل إلى هذا المكتب بيوم كامل.",
          },
          {
            en: "Just then the phone rang. It was Director Holt, asking very pleasantly why she hadn't signed yet.",
            ar: "في تلك اللحظة رنّ الهاتف. كان المدير هولت يسأل بلطف شديد لماذا لم توقّع بعد.",
          },
        ],
        question: {
          en: "What had been done to the recording?",
          ar: "ماذا فُعل بالتسجيل؟",
          options: [
            { en: "It had been copied and sold", ar: "نُسخ وبيع" },
            { en: "The ending had been cut off", ar: "قُصّت نهايته" },
            { en: "Part of it had been made quieter", ar: "جُعل جزء منه أخفض صوتاً" },
            { en: "New voices had been added", ar: "أُضيفت أصوات جديدة" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why does the date of the change matter?",
      ar: "لماذا يهمّ تاريخ التغيير؟",
      options: [
        { en: "It points to somebody at the airline", ar: "يشير إلى شخص في شركة الطيران" },
        { en: "It proves that Dex made a mistake", ar: "يثبت أن ديكس أخطأ" },
        { en: "It shows that the captain was asleep", ar: "يُظهر أن القائد كان نائماً" },
        { en: "It means the medal is a copy", ar: "يعني أن الوسام نسخة" },
      ],
      answer: 0,
    },
    words: [
      { word: "visibly", sentence: "and ___ tired of being famous.", hintAr: "بشكل واضح." },
      { word: "polished", sentence: "His ___ smile stayed where it was", hintAr: "مصقول، متقن." },
      {
        word: "harness",
        sentence: "all the straps of the ___ fell open.",
        hintAr: "حزام أمان بأحزمة متعدّدة.",
      },
      { word: "buckle", sentence: "That click is a ___.", hintAr: "إبزيم." },
      { word: "tampered", sentence: "Can you tell when it was ___ with?", hintAr: "عُبث به." },
    ],
  },
  {
    slug: "behind-the-wheel",
    order: 56,
    level: "B2",
    tone: "serious",
    icon: "map",
    title: "Behind the Wheel",
    titleAr: "خلف المقود",
    summary:
      "The young first officer loved flying more than anything. So why is she driving a school bus?",
    summaryAr: "كانت مساعدة القائد الشابة تحب الطيران أكثر من أي شيء. فلماذا تقود حافلة مدرسية؟",
    cast: { Lena: "ash", Miriam: "zara" },
    sections: [
      {
        title: "Maple Street",
        titleAr: "شارع مايبل",
        lines: [
          {
            en: "Lena Ortiz was twenty-eight, and she had wanted to fly since she was six.",
            ar: "كانت لينا أورتيز في الثامنة والعشرين، وكانت تريد أن تطير منذ أن كانت في السادسة.",
          },
          {
            en: 'Two weeks after the accident, she resigned. The airline said that it was "surprised," and then it changed the subject.',
            ar: 'بعد أسبوعين من الحادث استقالت. قالت شركة الطيران إنها "متفاجئة"، ثم غيّرت الموضوع.',
          },
          {
            en: "Miriam found her at seven in the morning, in heavy snow. She was driving a school bus.",
            ar: "وجدتها مريام في السابعة صباحاً، تحت ثلج كثيف. كانت تقود حافلة مدرسية.",
          },
          {
            who: "Lena",
            en: "If you're a journalist, I have nothing to say. If you're a parent, he forgot his lunch again.",
            ar: "إن كنتِ صحفية فليس عندي ما أقوله. وإن كنتِ أمّاً فقد نسي ابنك غداءه مرة أخرى.",
          },
          {
            who: "Miriam",
            en: "I'm neither. I listen to cockpit recordings.",
            ar: "لستُ هذه ولا تلك. أنا أستمع إلى تسجيلات قمرة القيادة.",
          },
          {
            en: "Lena's hands tightened on the wheel. Then she nodded towards the empty seat behind her.",
            ar: "اشتدّت قبضة لينا على المقود. ثم أشارت برأسها إلى المقعد الفارغ خلفها.",
          },
        ],
        question: {
          en: "What does the airline's reaction suggest?",
          ar: "بماذا يوحي ردّ فعل شركة الطيران؟",
          options: [
            { en: "It was deeply sad to lose her", ar: "كانت حزينة جداً لخسارتها" },
            { en: "It wanted her to come back", ar: "أرادت أن تعود" },
            { en: "It didn't want to discuss her reasons", ar: "لم ترد أن تناقش أسبابها" },
            { en: "It had never heard of her", ar: "لم تسمع بها قط" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "A Clever Answer",
        titleAr: "جواب ذكي",
        lines: [
          {
            who: "Lena",
            en: "He taught me everything. When other captains sent me for coffee, he brought coffee to me.",
            ar: "علّمني كل شيء. عندما كان قادة آخرون يرسلونني لإحضار القهوة، كان هو يحضر القهوة لي.",
          },
          {
            who: "Miriam",
            en: "Who was flying when you reached the lake?",
            ar: "من كان يقود عندما وصلتم إلى البحيرة؟",
          },
          {
            who: "Lena",
            en: 'It says "Captain Avery" on the medal, doesn\'t it?',
            ar: 'مكتوب "القائد إيفري" على الوسام، أليس كذلك؟',
          },
          {
            en: "It was a clever answer, because it wasn't an answer at all.",
            ar: "كان جواباً ذكياً، لأنه لم يكن جواباً على الإطلاق.",
          },
          {
            en: "Behind them, eleven children were singing badly and with great confidence.",
            ar: "خلفهما، كان أحد عشر طفلاً يغنّون غناءً سيئاً وبثقة كبيرة.",
          },
        ],
        question: {
          en: "How does Lena react to Miriam's question?",
          ar: "كيف تتعامل لينا مع سؤال مريام؟",
          options: [
            { en: "She answers it honestly", ar: "تجيب عنه بصدق" },
            { en: "She avoids it without telling a lie", ar: "تتجنّبه من غير أن تكذب" },
            { en: "She becomes angry and shouts", ar: "تغضب وتصرخ" },
            { en: "She asks the children to answer", ar: "تطلب من الأطفال أن يجيبوا" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "A Red Light",
        titleAr: "إشارة حمراء",
        lines: [
          {
            who: "Miriam",
            en: "Somebody opened his harness, four minutes from the ice. What happened next?",
            ar: "فتح أحدهم حزامه قبل أربع دقائق من الجليد. ماذا حدث بعد ذلك؟",
          },
          {
            en: "The bus stopped at a red light, and for a moment Lena seemed to stop too.",
            ar: "توقّفت الحافلة عند إشارة حمراء، وللحظة بدا أن لينا توقّفت أيضاً.",
          },
          {
            who: "Lena",
            en: "Forty-four people went home that night. Please, leave it alone.",
            ar: "عاد أربعة وأربعون شخصاً إلى بيوتهم تلك الليلة. أرجوكِ، دعي الأمر وشأنه.",
          },
          {
            who: "Miriam",
            en: "You're very loyal. But nobody gives up the sky because everything went well.",
            ar: "أنتِ وفيّة جداً. لكن لا أحد يتخلّى عن السماء لأن كل شيء سار على ما يرام.",
          },
          {
            who: "Lena",
            en: "Every day somebody asked me how it felt to sit next to a hero. I got tired of smiling.",
            ar: "كل يوم كان أحدهم يسألني عن شعوري وأنا أجلس بجانب بطل. تعبتُ من الابتسام.",
          },
        ],
        question: {
          en: "Why did Lena really leave the airline?",
          ar: "لماذا تركت لينا شركة الطيران حقاً؟",
          options: [
            { en: "She was offered a better salary", ar: "عُرض عليها راتب أفضل" },
            { en: "She had become afraid of flying", ar: "صارت تخاف من الطيران" },
            { en: "She had argued with the captain", ar: "تشاجرت مع القائد" },
            { en: "She couldn't keep hiding the truth", ar: "لم تعد تستطيع إخفاء الحقيقة" },
          ],
          answer: 3,
          evidence: 4,
        },
      },
      {
        title: "The Third Second",
        titleAr: "الثانية الثالثة",
        lines: [
          {
            en: "The children climbed down, and the bus was suddenly enormous and empty.",
            ar: "نزل الأطفال، وصارت الحافلة فجأة ضخمة وفارغة.",
          },
          {
            who: "Miriam",
            en: "I'll find out anyway. We've already recovered the first two seconds.",
            ar: "سأعرف على أي حال. لقد استعدنا الثانيتين الأوليين.",
          },
          {
            who: "Lena",
            en: "Then stop before the fifth. I'm not asking for me. I'm asking for him.",
            ar: "إذن توقّفي قبل الخامسة. لا أطلب هذا من أجلي. أطلبه من أجله هو.",
          },
          {
            en: "That night, Miriam played the third second eleven times. Somebody was breathing under the alarms.",
            ar: "في تلك الليلة، شغّلت مريام الثانية الثالثة إحدى عشرة مرة. كان أحدهم يتنفّس تحت أصوات الإنذار.",
          },
          {
            en: "The breaths were fast and shallow, like those of a man drowning on dry land.",
            ar: "كانت الأنفاس سريعة وضحلة، كأنفاس رجل يغرق على أرض يابسة.",
          },
        ],
        question: {
          en: "What does Lena want to protect?",
          ar: "ماذا تريد لينا أن تحمي؟",
          options: [
            { en: "The captain's feelings", ar: "مشاعر القائد" },
            { en: "Her own reputation", ar: "سمعتها هي" },
            { en: "The children on the bus", ar: "أطفال الحافلة" },
            { en: "The airline's money", ar: "أموال شركة الطيران" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What can we guess about the fifth second?",
      ar: "ماذا يمكننا أن نخمّن عن الثانية الخامسة؟",
      options: [
        { en: "It is really silent", ar: "إنها صامتة حقاً" },
        { en: "It proves that Lena was asleep", ar: "تثبت أن لينا كانت نائمة" },
        { en: "It would hurt Captain Avery to hear it", ar: "سماعها سيجرح القائد إيفري" },
        { en: "It contains a message for Miriam", ar: "فيها رسالة إلى مريام" },
      ],
      answer: 2,
    },
    words: [
      { word: "tightened", sentence: "Lena's hands ___ on the wheel.", hintAr: "اشتدّت." },
      {
        word: "badly",
        sentence: "eleven children were singing ___ and with great confidence.",
        hintAr: "بشكل سيئ.",
      },
      { word: "loyal", sentence: "You're very ___.", hintAr: "وفيّ." },
      { word: "shallow", sentence: "The breaths were fast and ___", hintAr: "ضحل، غير عميق." },
      {
        word: "parent",
        sentence: "If you're a ___, he forgot his lunch again.",
        hintAr: "أحد الوالدين.",
      },
    ],
  },
  {
    slug: "seat-1a",
    order: 57,
    level: "B2",
    tone: "serious",
    icon: "heart",
    title: "Seat 1A",
    titleAr: "المقعد 1A",
    summary:
      "Thirty-one passengers tell the same story. The thirty-second is a retired judge, and she invites Miriam to tea.",
    summaryAr:
      "واحد وثلاثون راكباً يروون القصة نفسها. والثانية والثلاثون قاضية متقاعدة تدعو مريام إلى الشاي.",
    cast: { "Mrs. Kessler": "autumn", Dex: "russ", Miriam: "zara" },
    sections: [
      {
        title: "Tea with a Judge",
        titleAr: "شاي مع قاضية",
        lines: [
          {
            en: "Miriam and Dex called thirty-one passengers, and all of them said how wonderful the captain was.",
            ar: "اتصلت مريام وديكس بواحد وثلاثين راكباً، وكلهم قالوا كم كان القائد رائعاً.",
          },
          {
            en: "They used the same words, in the same order, like a choir that had practiced for weeks.",
            ar: "استخدموا الكلمات نفسها، بالترتيب نفسه، كجوقة تدرّبت أسابيع.",
          },
          {
            en: "Only Mrs. Kessler, who was seventy-nine and had sat in seat 1A, invited them to tea.",
            ar: "وحدها السيدة كيسلر، وهي في التاسعة والسبعين وكانت في المقعد 1A، دعتهما إلى الشاي.",
          },
          {
            who: "Mrs. Kessler",
            en: "I was a judge for thirty years. I know what it sounds like when forty people have agreed on a story.",
            ar: "كنتُ قاضية ثلاثين عاماً. أعرف كيف يكون الكلام عندما يتّفق أربعون شخصاً على قصة.",
          },
        ],
        question: {
          en: "Why is the choir a good comparison?",
          ar: "لماذا يُعدّ التشبيه بالجوقة مناسباً؟",
          options: [
            { en: "The passengers were all singers", ar: "كان الركّاب كلهم مغنّين" },
            { en: "Their answers sounded prepared", ar: "بدت إجاباتهم مُعدّة مسبقاً" },
            { en: "They were calling from a concert", ar: "كانوا يتّصلون من حفلة موسيقية" },
            { en: "They all disliked the captain", ar: "كانوا كلهم يكرهون القائد" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "On the Ice",
        titleAr: "على الجليد",
        lines: [
          {
            who: "Mrs. Kessler",
            en: "When we stopped, the ice was already cracking. The captain went back into the dark cabin five times.",
            ar: "عندما توقّفنا، كان الجليد يتشقّق بالفعل. عاد القائد إلى المقصورة المظلمة خمس مرات.",
          },
          {
            who: "Mrs. Kessler",
            en: "There was no stretcher, so he carried me out on his back. He gave my grandson his own coat.",
            ar: "لم تكن هناك نقّالة، فحملني على ظهره إلى الخارج. وأعطى حفيدي معطفه هو.",
          },
          { who: "Dex", en: "So he really is a hero.", ar: "إذن هو بطل حقاً." },
          {
            who: "Mrs. Kessler",
            en: "On the ice, young man, he was the bravest person I have ever seen.",
            ar: "على الجليد أيها الشاب، كان أشجع إنسان رأيته في حياتي.",
          },
          {
            en: 'Miriam wrote down three of those words and underlined them: "on the ice."',
            ar: 'كتبت مريام كلمتين من ذلك الكلام ووضعت تحتهما خطاً: "على الجليد".',
          },
        ],
        question: {
          en: "Why does Miriam underline those words?",
          ar: "لماذا وضعت مريام خطاً تحت تلك الكلمات؟",
          options: [
            { en: "She doesn't understand them", ar: "لا تفهمها" },
            { en: "She wants to visit the lake", ar: "تريد أن تزور البحيرة" },
            { en: "She thinks that the judge is lying", ar: "تظن أن القاضية تكذب" },
            {
              en: "The praise doesn't include the flight itself",
              ar: "المديح لا يشمل الرحلة نفسها",
            },
          ],
          answer: 3,
          evidence: 4,
        },
      },
      {
        title: "The Open Door",
        titleAr: "الباب المفتوح",
        lines: [
          { who: "Miriam", en: "And before the ice?", ar: "وقبل الجليد؟" },
          {
            en: "The old judge looked into her tea for a long time, as if the answer were printed at the bottom.",
            ar: "نظرت القاضية العجوز طويلاً في شايها، كأن الجواب مطبوع في قاعه.",
          },
          {
            who: "Mrs. Kessler",
            en: "The bang had broken the lock. The cockpit door had swung open, and I could see both of them.",
            ar: "كان الدويّ قد كسر القفل. انفتح باب القمرة على مصراعيه، وكنتُ أستطيع أن أراهما معاً.",
          },
          {
            who: "Mrs. Kessler",
            en: "He was sitting with his hands in his lap, like a boy outside the principal's office.",
            ar: "كان جالساً ويداه في حضنه، كصبي ينتظر خارج مكتب المدير.",
          },
          {
            who: "Mrs. Kessler",
            en: "The young lady was flying the plane.",
            ar: "كانت الشابة هي التي تقود الطائرة.",
          },
        ],
        question: {
          en: "What did the judge see from her seat?",
          ar: "ماذا رأت القاضية من مقعدها؟",
          options: [
            { en: "Lena was in charge, not the captain", ar: "كانت لينا هي المسؤولة لا القائد" },
            { en: "The two pilots were arguing", ar: "كان الطياران يتشاجران" },
            { en: "Nobody was in the cockpit", ar: "لم يكن أحد في القمرة" },
            { en: "The captain was opening the door", ar: "كان القائد يفتح الباب" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "A Present",
        titleAr: "هدية",
        lines: [
          {
            who: "Miriam",
            en: "Forty-four people knew this, and not one of them told a journalist?",
            ar: "أربعة وأربعون شخصاً عرفوا هذا، ولم يخبر أحد منهم صحفياً؟",
          },
          {
            who: "Mrs. Kessler",
            en: "On the shore, he kept asking somebody to call his wife. She had died in the spring.",
            ar: "على الشاطئ، ظلّ يطلب أن يتّصل أحد بزوجته. كانت قد توفّيت في الربيع.",
          },
          {
            en: "Dex put down his cup without making any noise at all.",
            ar: "وضع ديكس فنجانه من غير أن يصدر أي صوت على الإطلاق.",
          },
          {
            who: "Mrs. Kessler",
            en: "So we looked at one another, and we agreed. It was the only present we had to give him.",
            ar: "فنظر بعضنا إلى بعض واتّفقنا. كانت الهدية الوحيدة التي نستطيع أن نقدّمها له.",
          },
          {
            who: "Mrs. Kessler",
            en: "But ask yourself, my dear, who else has found our kindness so convenient.",
            ar: "لكن اسألي نفسك يا عزيزتي، من غيرنا وجد لطفنا هذا مناسباً جداً له.",
          },
        ],
        question: {
          en: "Why did the passengers keep the secret?",
          ar: "لماذا كتم الركّاب السرّ؟",
          options: [
            { en: "The airline had paid them", ar: "دفعت لهم شركة الطيران" },
            { en: "They were afraid of the captain", ar: "كانوا يخافون من القائد" },
            { en: "They felt sorry for a grieving man", ar: "أشفقوا على رجل حزين فقد زوجته" },
            { en: "They hadn't noticed anything", ar: "لم يلاحظوا شيئاً" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the judge want Miriam to understand at the end?",
      ar: "ماذا تريد القاضية أن تفهمه مريام في النهاية؟",
      options: [
        { en: "Kindness is always a mistake", ar: "اللطف خطأ دائماً" },
        { en: "Someone is using the secret for himself", ar: "هناك من يستغلّ السرّ لمصلحته" },
        { en: "Lena should give back her salary", ar: "على لينا أن تعيد راتبها" },
        { en: "The captain's wife is still alive", ar: "زوجة القائد ما زالت حية" },
      ],
      answer: 1,
    },
    words: [
      { word: "agreed", sentence: "when forty people have ___ on a story.", hintAr: "اتّفقوا." },
      { word: "stretcher", sentence: "There was no ___", hintAr: "نقّالة." },
      { word: "swung", sentence: "The cockpit door had ___ open", hintAr: "انفتح متأرجحاً." },
      { word: "lap", sentence: "He was sitting with his hands in his ___", hintAr: "حضن." },
      {
        word: "convenient",
        sentence: "who else has found our kindness so ___.",
        hintAr: "مناسب، مريح.",
      },
    ],
  },
  {
    slug: "fourteen-hours",
    order: 58,
    level: "B2",
    tone: "serious",
    icon: "sun",
    title: "Fourteen Hours",
    titleAr: "أربع عشرة ساعة",
    summary: "One page among nine thousand explains everything. Director Holt has already read it.",
    summaryAr: "صفحة واحدة من بين تسعة آلاف تفسّر كل شيء. والمدير هولت قرأها من قبل.",
    cast: { Dex: "russ", Miriam: "zara", Holt: "calm-male" },
    sections: [
      {
        title: "Nine Thousand Pages",
        titleAr: "تسعة آلاف صفحة",
        lines: [
          {
            en: "The airline had sent them nine thousand pages, hoping that nobody would ever read them all. Dex read them all.",
            ar: "أرسلت لهم شركة الطيران تسعة آلاف صفحة، على أمل ألّا يقرأها أحد كلها. قرأها ديكس كلها.",
          },
          {
            who: "Dex",
            en: "Look at this roster. On the night of the accident, he had been on duty for fourteen hours.",
            ar: "انظري إلى جدول المناوبات هذا. في ليلة الحادث، كان قد مضى عليه أربع عشرة ساعة في العمل.",
          },
          {
            who: "Dex",
            en: "It was his sixth day in a row. He had asked for a rest twice since the funeral, and twice he was denied.",
            ar: "كان ذلك يومه السادس على التوالي. طلب إجازة مرتين منذ الجنازة، ورُفض طلبه مرتين.",
          },
          {
            en: 'Miriam read the second email. It ended with five words: "I am not myself lately."',
            ar: 'قرأت مريام الرسالة الثانية. كانت تنتهي بخمس كلمات: "لستُ على طبيعتي هذه الأيام."',
          },
        ],
        question: {
          en: "What do the emails reveal about the airline?",
          ar: "ماذا تكشف الرسائل عن شركة الطيران؟",
          options: [
            { en: "It had given him a long holiday", ar: "منحته إجازة طويلة" },
            { en: "It had been warned and did nothing", ar: "جرى تحذيرها ولم تفعل شيئاً" },
            { en: "It had never received his messages", ar: "لم تتلقّ رسائله قط" },
            { en: "It wanted to replace him with Lena", ar: "أرادت أن تستبدله بلينا" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Cheaper Than the Truth",
        titleAr: "أرخص من الحقيقة",
        lines: [
          {
            who: "Miriam",
            en: "If people learn that he froze, they will ask why. And the answer is on this page.",
            ar: "إذا عرف الناس أنه تجمّد، فسيسألون لماذا. والجواب في هذه الصفحة.",
          },
          {
            who: "Dex",
            en: "So a hero is cheaper than a tired man.",
            ar: "إذن البطل أرخص من رجل متعب.",
          },
          {
            en: "The passengers had kept quiet out of kindness. Those seconds were hidden by the airline for a very different reason.",
            ar: "سكت الركّاب بدافع اللطف. أما تلك الثواني فأخفتها شركة الطيران لسبب مختلف تماماً.",
          },
          {
            en: "Miriam ran her finger down the page. That same week, sixty-two other captains had been given the same hours.",
            ar: "مرّرت مريام إصبعها على الصفحة. في الأسبوع نفسه، أُعطي اثنان وستون قائداً آخر الساعات نفسها.",
          },
        ],
        question: {
          en: "Why does the number sixty-two matter?",
          ar: "لماذا يهمّ الرقم اثنان وستون؟",
          options: [
            { en: "Those captains had complained about Lena", ar: "اشتكى أولئك القادة من لينا" },
            { en: "It was the captain's age", ar: "كان ذلك عمر القائد" },
            { en: "All of them had received medals", ar: "حصلوا كلهم على أوسمة" },
            { en: "The same thing could happen again", ar: "يمكن أن يتكرّر الأمر نفسه" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "One Good Story",
        titleAr: "قصة جميلة واحدة",
        lines: [
          {
            who: "Holt",
            en: "The ceremony is the day after tomorrow, Miriam. What you're holding would break an old man's heart.",
            ar: "الحفل بعد غد يا مريام. ما تمسكينه بيدك سيكسر قلب رجل عجوز.",
          },
          { who: "Miriam", en: "You knew.", ar: "كنتَ تعرف." },
          {
            who: "Holt",
            en: "I knew that forty-four people were alive, and that this city badly needed one good story. Was I wrong?",
            ar: "كنتُ أعرف أن أربعة وأربعين شخصاً أحياء، وأن هذه المدينة بحاجة ماسّة إلى قصة جميلة واحدة. هل كنتُ مخطئاً؟",
          },
          {
            en: "He wasn't a monster, and that was what made it so difficult.",
            ar: "لم يكن وحشاً، وهذا ما جعل الأمر صعباً جداً.",
          },
          {
            who: "Miriam",
            en: "And what will you tell the families of the next plane?",
            ar: "وماذا ستقول لعائلات ركّاب الطائرة القادمة؟",
          },
          {
            who: "Holt",
            en: "Sign the transcript, or I'll find somebody who will.",
            ar: "وقّعي النص، وإلا وجدتُ من يوقّعه.",
          },
        ],
        question: {
          en: "How does Holt defend himself?",
          ar: "كيف يدافع هولت عن نفسه؟",
          options: [
            { en: "He says that the recording is broken", ar: "يقول إن التسجيل معطوب" },
            { en: "He blames the first officer for the ice", ar: "يلوم مساعدة القائد على الجليد" },
            { en: "He says that the story does people good", ar: "يقول إن القصة تنفع الناس" },
            { en: "He claims that he never saw the page", ar: "يزعم أنه لم يرَ الصفحة قط" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Fifth Second",
        titleAr: "الثانية الخامسة",
        lines: [
          {
            en: "That evening Dex cleaned the fifth second, and a young woman's voice slowly rose out of the noise.",
            ar: "في ذلك المساء، نقّى ديكس الثانية الخامسة، فارتفع ببطء من بين الضجيج صوت امرأة شابة.",
          },
          {
            en: '"Captain?" it said. And then, much more quietly: "Douglas?"',
            ar: 'قال الصوت: "أيها القائد؟" ثم بهدوء أشدّ: "دوغلاس؟"',
          },
          {
            who: "Dex",
            en: "He has no idea, does he? Everybody knows except him.",
            ar: "إنه لا يدري، أليس كذلك؟ الجميع يعرف إلا هو.",
          },
          {
            en: "Miriam thought of two coffee cups, and of sixty-two tired pilots somewhere above the clouds.",
            ar: "فكّرت مريام في فنجاني قهوة، وفي اثنين وستين طياراً متعباً في مكان ما فوق الغيوم.",
          },
          {
            en: "Then she put the recording in her bag and walked out into the snow.",
            ar: "ثم وضعت التسجيل في حقيبتها وخرجت إلى الثلج.",
          },
        ],
        question: {
          en: "What does Dex suddenly understand?",
          ar: "ماذا فهم ديكس فجأة؟",
          options: [
            { en: "The captain truly believes his own story", ar: "القائد يصدّق قصته حقاً" },
            { en: "The captain has been lying to everybody", ar: "القائد كان يكذب على الجميع" },
            { en: "Lena never spoke in the cockpit", ar: "لم تتكلّم لينا في القمرة قط" },
            { en: "The voice on the tape is his wife's", ar: "الصوت في التسجيل هو صوت زوجته" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What two things is Miriam weighing at the end?",
      ar: "بين أي أمرين توازن مريام في النهاية؟",
      options: [
        { en: "Her salary and her free time", ar: "راتبها ووقت فراغها" },
        {
          en: "One man's peace and many people's safety",
          ar: "راحة بال رجل واحد وسلامة أناس كثيرين",
        },
        { en: "Lena's career and Dex's future", ar: "مسيرة لينا ومستقبل ديكس" },
        { en: "The medal and the newspaper prize", ar: "الوسام وجائزة الصحيفة" },
      ],
      answer: 1,
    },
    words: [
      { word: "roster", sentence: "Look at this ___.", hintAr: "جدول المناوبات." },
      {
        word: "froze",
        sentence: "If people learn that he ___, they will ask why.",
        hintAr: "تجمّد في مكانه.",
      },
      { word: "denied", sentence: "and twice he was ___.", hintAr: "رُفض طلبه." },
      { word: "cheaper", sentence: "So a hero is ___ than a tired man.", hintAr: "أرخص." },
      {
        word: "clouds",
        sentence: "sixty-two tired pilots somewhere above the ___.",
        hintAr: "الغيوم.",
      },
    ],
  },
  {
    slug: "two-cups",
    order: 59,
    level: "B2",
    tone: "serious",
    icon: "coffee",
    title: "Two Cups",
    titleAr: "فنجانان",
    summary:
      "Miriam puts a small speaker on the captain's table. He is about to meet a man he doesn't remember: himself.",
    summaryAr:
      "تضع مريام مكبّر صوت صغيراً على طاولة القائد. وهو على وشك أن يلتقي رجلاً لا يتذكّره: نفسه.",
    cast: { Miriam: "zara", "Captain Avery": "david" },
    sections: [
      {
        title: "The Clean Cup",
        titleAr: "الفنجان النظيف",
        lines: [
          {
            en: "He opened the door in his uniform shirt, with a page of his speech in one hand.",
            ar: "فتح الباب بقميص زيّه الرسمي، وفي إحدى يديه صفحة من خطابه.",
          },
          {
            en: "This time Miriam noticed the name painted on the clean cup: Eleanor.",
            ar: "هذه المرة لاحظت مريام الاسم المرسوم على الفنجان النظيف: إليانور.",
          },
          {
            who: "Miriam",
            en: "I have something that belongs to you, Captain. You can ask me to leave, and I will.",
            ar: "عندي شيء يخصّك أيها القائد. تستطيع أن تطلب مني أن أرحل، وسأفعل.",
          },
          {
            who: "Captain Avery",
            en: "People who bring good news don't usually begin like that.",
            ar: "من يحملون أخباراً سارّة لا يبدؤون هكذا عادةً.",
          },
          {
            en: "But he moved the cups a little, and he made room for her on the table.",
            ar: "لكنه حرّك الفنجانين قليلاً، وأفسح لها مكاناً على الطاولة.",
          },
        ],
        question: {
          en: "Whose cup is the clean one?",
          ar: "لمن الفنجان النظيف؟",
          options: [
            { en: "His first officer's", ar: "لمساعدته في القيادة" },
            { en: "A visitor's from the airline", ar: "لزائر من شركة الطيران" },
            { en: "His late wife's", ar: "لزوجته الراحلة" },
            { en: "Miriam's own", ar: "لمريام نفسها" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Man on the Tape",
        titleAr: "الرجل في التسجيل",
        lines: [
          {
            en: "She put a small speaker between the two cups and pressed the button.",
            ar: "وضعت مكبّر صوت صغيراً بين الفنجانين وضغطت على الزر.",
          },
          {
            en: "First came the alarms, then the click, and then the breathless sound of a man who couldn't find any air.",
            ar: "جاءت أولاً أجهزة الإنذار، ثم الطقّة، ثم صوت لاهث لرجل لا يجد الهواء.",
          },
          {
            en: 'And then the young voice: "Captain? Douglas?" Nobody answered her.',
            ar: 'ثم الصوت الشاب: "أيها القائد؟ دوغلاس؟" ولم يجبها أحد.',
          },
          {
            en: "He listened to it once, with both hands flat on the table. He didn't ask to hear it again.",
            ar: "استمع إليه مرة واحدة، وكفّاه منبسطتان على الطاولة. لم يطلب أن يسمعه مرة أخرى.",
          },
          {
            who: "Captain Avery",
            en: "That man isn't flying a plane.",
            ar: "هذا الرجل لا يقود طائرة.",
          },
        ],
        question: {
          en: "How do we know that the recording has hurt him?",
          ar: "كيف نعرف أن التسجيل آلمه؟",
          options: [
            { en: "He can't bear to play it twice", ar: "لا يحتمل أن يسمعه مرتين" },
            { en: "He throws the speaker away", ar: "يرمي مكبّر الصوت" },
            { en: "He laughs at the young voice", ar: "يضحك من الصوت الشاب" },
            { en: "He calls his first officer at once", ar: "يتّصل بمساعدته فوراً" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Gap",
        titleAr: "الفجوة",
        lines: [
          {
            who: "Captain Avery",
            en: "But I remember it. I remember the dark ice, and her calm voice, and my hands on the controls.",
            ar: "لكنني أتذكّر. أتذكّر الجليد المظلم، وصوتها الهادئ، ويديّ على أجهزة القيادة.",
          },
          {
            who: "Miriam",
            en: "The mind hates an empty space. It fills the gap with whatever ought to be there.",
            ar: "العقل يكره المكان الفارغ. فيملأ الفجوة بما كان ينبغي أن يكون فيها.",
          },
          {
            who: "Captain Avery",
            en: "So I'm the hero of a story that I imagined.",
            ar: "إذن أنا بطل قصة تخيّلتُها.",
          },
          {
            who: "Miriam",
            en: "Not on the ice. Every person you carried out of that plane is real.",
            ar: "ليس على الجليد. كل شخص حملته من تلك الطائرة حقيقي.",
          },
          {
            en: "He looked at Eleanor's cup, as if she might disagree.",
            ar: "نظر إلى فنجان إليانور، كأنها قد تعترض.",
          },
        ],
        question: {
          en: "How does Miriam explain his false memory?",
          ar: "كيف تفسّر مريام ذاكرته الخاطئة؟",
          options: [
            { en: "He invented it to become famous", ar: "اخترعها ليصبح مشهوراً" },
            { en: "The airline forced him to learn it", ar: "أجبرته شركة الطيران على حفظها" },
            { en: "He saw it in a television film", ar: "رآها في فيلم تلفزيوني" },
            { en: "His mind quietly filled in what was missing", ar: "أكمل عقله الناقص بهدوء" },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "Snow",
        titleAr: "ثلج",
        lines: [
          {
            who: "Captain Avery",
            en: "Lena knew. She gave up the sky, and she let me smile on the side of every bus.",
            ar: "كانت لينا تعرف. تخلّت عن السماء، وتركتني أبتسم على جانب كل حافلة.",
          },
          {
            who: "Miriam",
            en: "She did it because she cares about you. But sixty-two captains are working your hours tonight.",
            ar: "فعلت ذلك لأنها تهتمّ بك. لكن اثنين وستين قائداً يعملون الليلة بساعات مثل ساعاتك.",
          },
          {
            en: "He was silent for so long that the snow outside covered her footprints.",
            ar: "صمت طويلاً حتى غطّى الثلج في الخارج آثار قدميها.",
          },
          {
            who: "Captain Avery",
            en: "Go home, Miriam. The ceremony is at noon, and I have a speech to finish.",
            ar: "عودي إلى بيتك يا مريام. الحفل عند الظهر، وعندي خطاب يجب أن أنهيه.",
          },
          {
            en: "She walked away without knowing whether she had helped a man or destroyed one.",
            ar: "مضت وهي لا تعرف إن كانت قد ساعدت رجلاً أم دمّرته.",
          },
        ],
        question: {
          en: "What troubles Miriam as she leaves?",
          ar: "ما الذي يقلق مريام وهي تغادر؟",
          options: [
            {
              en: "She has lost the only copy of the recording",
              ar: "أضاعت النسخة الوحيدة من التسجيل",
            },
            {
              en: "She can't tell if she did the right thing",
              ar: "لا تعرف إن كانت قد فعلت الصواب",
            },
            { en: "She is afraid that she will miss the ceremony", ar: "تخشى أن يفوتها الحفل" },
            { en: "She believes that the captain hates Lena", ar: "تعتقد أن القائد يكره لينا" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What do we still not know about the captain?",
      ar: "ما الذي لا نعرفه بعد عن القائد؟",
      options: [
        { en: "What he will say at the ceremony", ar: "ماذا سيقول في الحفل" },
        { en: "Whether he remembers the ice", ar: "إن كان يتذكّر الجليد" },
        { en: "Whose name is on the cup", ar: "اسم من على الفنجان" },
        { en: "Whether he knows his first officer", ar: "إن كان يعرف مساعدته" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "breathless",
        sentence: "the ___ sound of a man who couldn't find any air.",
        hintAr: "لاهث.",
      },
      {
        word: "gap",
        sentence: "It fills the ___ with whatever ought to be there.",
        hintAr: "فجوة.",
      },
      { word: "imagined", sentence: "So I'm the hero of a story that I ___.", hintAr: "تخيّلتُ." },
      { word: "disagree", sentence: "as if she might ___.", hintAr: "تعترض، تخالف الرأي." },
      { word: "destroyed", sentence: "whether she had helped a man or ___ one.", hintAr: "دمّرت." },
    ],
  },
  {
    slug: "the-last-two-seconds",
    order: 60,
    level: "B2",
    tone: "inspiring",
    icon: "plane",
    title: "The Last Two Seconds",
    titleAr: "الثانيتان الأخيرتان",
    summary:
      "Twenty minutes before the medal, Dex finally hears the captain's whisper. It changes everything again.",
    summaryAr: "قبل الوسام بعشرين دقيقة، يسمع ديكس أخيراً همسة القائد. وهي تغيّر كل شيء من جديد.",
    cast: { Dex: "russ", Miriam: "zara", "Captain Avery": "david", Lena: "ash" },
    sections: [
      {
        title: "Eleven Forty",
        titleAr: "الحادية عشرة وأربعون دقيقة",
        lines: [
          {
            en: "By half past eleven the hall was full. The airline had the front row, and Holt had an unsigned transcript.",
            ar: "عند الحادية عشرة والنصف كانت القاعة ممتلئة. احتلّت شركة الطيران الصف الأول، وكان مع هولت نص غير موقّع.",
          },
          {
            en: "At eleven forty Miriam's phone rang. It was Dex, and he was shouting.",
            ar: "في الحادية عشرة وأربعين دقيقة رنّ هاتف مريام. كان ديكس، وكان يصرخ.",
          },
          {
            who: "Dex",
            en: "I've cleaned the sixth second! There's a whisper in it, and it isn't hers. It's his!",
            ar: "لقد نقّيتُ الثانية السادسة! فيها همسة، وليست همستها. إنها همسته هو!",
          },
          {
            en: 'She pressed the phone to her ear. Through the alarms came an old man\'s voice, broken but clear: "You have control."',
            ar: 'ضغطت الهاتف على أذنها. ومن بين أجهزة الإنذار جاء صوت رجل عجوز، متكسّر لكنه واضح: "القيادة لكِ."',
          },
          {
            en: 'And in the seventh second, a young one answered: "I have control."',
            ar: 'وفي الثانية السابعة، أجاب صوت شاب: "القيادة لي."',
          },
        ],
        question: {
          en: "What do the last two seconds show?",
          ar: "ماذا تُظهر الثانيتان الأخيرتان؟",
          options: [
            { en: "Lena took the plane by force", ar: "أخذت لينا الطائرة بالقوة" },
            { en: "The captain chose to hand the plane over", ar: "اختار القائد أن يسلّم الطائرة" },
            { en: "The pilots had switched off the alarms", ar: "أطفأ الطياران أجهزة الإنذار" },
            { en: "Dex had recorded his own voice", ar: "سجّل ديكس صوته هو" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "What the Words Mean",
        titleAr: "معنى الكلمات",
        lines: [
          {
            who: "Dex",
            en: "I thought pilots only said that on television.",
            ar: "ظننتُ أن الطيارين لا يقولون ذلك إلا في التلفزيون.",
          },
          {
            who: "Miriam",
            en: "It's how a captain gives the plane to somebody else. He didn't only freeze, Dex. He knew it, and he said so.",
            ar: "هكذا يسلّم القائد الطائرة إلى شخص آخر. لم يتجمّد فحسب يا ديكس. لقد أدرك ذلك وقاله.",
          },
          {
            en: "In seven seconds, a proud man had noticed his own weakness, and he had trusted somebody younger with forty-four lives.",
            ar: "في سبع ثوانٍ، لاحظ رجل معتزّ بنفسه ضعفه، وائتمن من هي أصغر منه على أربعة وأربعين حياة.",
          },
          {
            en: "Miriam ran towards the stage, but he was already standing at the microphone.",
            ar: "ركضت مريام نحو المنصّة، لكنه كان قد وقف أمام الميكروفون.",
          },
        ],
        question: {
          en: "Why does the whisper matter so much to Miriam?",
          ar: "لماذا تهمّ الهمسة مريام إلى هذا الحد؟",
          options: [
            { en: "It proves that the airline was right", ar: "تثبت أن شركة الطيران كانت على حق" },
            { en: "It means that Lena made a mistake", ar: "تعني أن لينا أخطأت" },
            { en: "It will make her famous on television", ar: "ستجعلها مشهورة في التلفزيون" },
            { en: "It shows courage inside his worst moment", ar: "تُظهر شجاعة في أسوأ لحظاته" },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "The Speech",
        titleAr: "الخطاب",
        lines: [
          {
            who: "Captain Avery",
            en: "I was going to tell you a beautiful story today. I've told it so often that I believed it.",
            ar: "كنتُ سأروي لكم اليوم قصة جميلة. رويتها مرات كثيرة حتى صدّقتها.",
          },
          {
            who: "Captain Avery",
            en: "The truth is that I froze. The pilot who saved us is standing at the back, and she came here by school bus.",
            ar: "الحقيقة أنني تجمّدت. والطيارة التي أنقذتنا واقفة في الخلف، وقد جاءت إلى هنا بحافلة مدرسية.",
          },
          {
            en: "Nobody breathed. He took the medal out of its box, walked down the steps, and put it around Lena's neck.",
            ar: "حبس الجميع أنفاسهم. أخرج الوسام من علبته، ونزل الدرجات، ووضعه حول عنق لينا.",
          },
          {
            who: "Lena",
            en: "You went back into that cabin five times, Captain. You can't give all of it away.",
            ar: "لقد عدتَ إلى تلك المقصورة خمس مرات أيها القائد. لا تستطيع أن تتنازل عن كل شيء.",
          },
          {
            en: "Forty-two people stood up at the same moment, and this time nobody had practiced.",
            ar: "وقف اثنان وأربعون شخصاً في اللحظة نفسها، وهذه المرة لم يتدرّب أحد.",
          },
        ],
        question: {
          en: "What does Lena mean by her answer?",
          ar: "ماذا تقصد لينا بجوابها؟",
          options: [
            {
              en: "He still deserves respect for what he did",
              ar: "ما زال يستحق الاحترام على ما فعله",
            },
            { en: "He should keep the medal in his house", ar: "عليه أن يحتفظ بالوسام في بيته" },
            { en: "He must pay for the damaged cabin", ar: "عليه أن يدفع ثمن المقصورة المتضرّرة" },
            { en: "He has told the story badly", ar: "لقد روى القصة بشكل سيئ" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Page Nine, Corrected",
        titleAr: "الصفحة التاسعة بعد التصحيح",
        lines: [
          {
            en: "Afterwards, Miriam gave him her headphones. He played the last two seconds four times, and then he finally smiled.",
            ar: "بعد ذلك، أعطته مريام سمّاعاتها. شغّل الثانيتين الأخيرتين أربع مرات، ثم ابتسم أخيراً.",
          },
          {
            en: "By evening the airline's hours were on every front page, and no captain has flown a fourteen-hour day since.",
            ar: "وبحلول المساء كانت ساعات شركة الطيران على كل صفحة أولى، ولم يطر أي قائد أربع عشرة ساعة في يوم منذ ذلك الحين.",
          },
          {
            en: "In spring, Lena returned to the sky. In seat 1A sat a retired captain, holding two cups of coffee.",
            ar: "في الربيع، عادت لينا إلى السماء. وفي المقعد 1A جلس قائد متقاعد يحمل فنجاني قهوة.",
          },
          {
            en: "And Miriam signed the transcript at last. The silence on page nine was gone, and six quiet words had taken its place.",
            ar: "ووقّعت مريام النص أخيراً. اختفى الصمت من الصفحة التاسعة، وحلّت محله كلمات هادئة قليلة.",
          },
        ],
        question: {
          en: "Who was the second cup of coffee probably for?",
          ar: "لمن كان فنجان القهوة الثاني على الأرجح؟",
          options: [
            { en: "For Director Holt", ar: "للمدير هولت" },
            { en: "For Mrs. Kessler", ar: "للسيدة كيسلر" },
            { en: "For Lena, the captain of the flight", ar: "للينا، قائدة الرحلة" },
            { en: "For the mayor of the city", ar: "لرئيس بلدية المدينة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What idea of courage does the story leave us with?",
      ar: "أي فكرة عن الشجاعة تتركها لنا القصة؟",
      options: [
        { en: "Brave people never feel any fear", ar: "الشجعان لا يشعرون بأي خوف أبداً" },
        {
          en: "Courage matters only when people are watching",
          ar: "لا تهمّ الشجاعة إلا عندما يشاهدنا الناس",
        },
        { en: "A real hero always works alone", ar: "البطل الحقيقي يعمل وحده دائماً" },
        {
          en: "Admitting that you can't can also be brave",
          ar: "الاعتراف بأنك لا تستطيع قد يكون شجاعة أيضاً",
        },
      ],
      answer: 3,
    },
    words: [
      {
        word: "control",
        sentence: 'broken but clear: "You have ___."',
        hintAr: "السيطرة، القيادة.",
      },
      { word: "weakness", sentence: "a proud man had noticed his own ___", hintAr: "ضعف." },
      { word: "stage", sentence: "Miriam ran towards the ___", hintAr: "منصّة." },
      { word: "pilot", sentence: "The ___ who saved us is standing at the back", hintAr: "طيار." },
      { word: "neck", sentence: "and put it around Lena's ___.", hintAr: "عنق." },
    ],
  },
];

export const SEVEN_SECONDS_EXAMS: Record<string, PassageExamSeed> = {
  "the-hero-of-flight-616": [
    q(
      "How long did the plane fly without engines?",
      "كم من الوقت طارت الطائرة بلا محرّكات؟",
      2,
      ["Seven seconds", "سبع ثوانٍ"],
      ["Thirty-one minutes", "إحدى وثلاثين دقيقة"],
      ["Four minutes", "أربع دقائق"],
      ["Seven days", "سبعة أيام"],
    ),
    tf("Several passengers were lost in the accident.", "فُقد عدة ركّاب في الحادث.", false),
    q(
      "Who prepared the transcript?",
      "من أعدّ النص المكتوب؟",
      0,
      ["The airline", "شركة الطيران"],
      ["Miriam", "مريام"],
      ["Captain Avery", "القائد إيفري"],
      ["The mayor", "رئيس البلدية"],
    ),
    tf(
      "The alarms could be heard after the seven seconds.",
      "كان يمكن سماع أجهزة الإنذار بعد الثواني السبع.",
      true,
    ),
    q(
      "What did they hear inside the silence?",
      "ماذا سمعا داخل الصمت؟",
      3,
      ["A scream", "صرخة"],
      ["Music", "موسيقى"],
      ["A bang", "دويّاً"],
      ["A click", "طقّة"],
    ),
  ],
  "word-by-word": [
    q(
      "How many coffee cups were on the captain's table?",
      "كم فنجان قهوة كان على طاولة القائد؟",
      1,
      ["One", "واحد"],
      ["Two", "اثنان"],
      ["Three", "ثلاثة"],
      ["None", "لا شيء"],
    ),
    tf(
      "The captain described the seven seconds in detail.",
      "وصف القائد الثواني السبع بالتفصيل.",
      false,
    ),
    q(
      "Where did Dex get the pilot's seat?",
      "من أين حصل ديكس على مقعد الطيار؟",
      3,
      ["From the airline", "من شركة الطيران"],
      ["From Captain Avery", "من القائد إيفري"],
      ["From the lake", "من البحيرة"],
      ["From a museum", "من متحف"],
    ),
    tf(
      "Director Holt was in a hurry for the signature.",
      "كان المدير هولت مستعجلاً على التوقيع.",
      true,
    ),
    q(
      "Why does Miriam mistrust the captain's story?",
      "لماذا لا تثق مريام بقصة القائد؟",
      2,
      ["He told it while laughing", "رواها وهو يضحك"],
      ["He asked for money", "طلب مالاً"],
      ["Real memories change a little", "الذكريات الحقيقية تتغيّر قليلاً"],
      ["Holt had warned her", "حذّرها هولت"],
    ),
  ],
  "behind-the-wheel": [
    q(
      "What did Miriam say that she does?",
      "ماذا قالت مريام إنها تعمل؟",
      0,
      ["She listens to cockpit recordings", "تستمع إلى تسجيلات قمرة القيادة"],
      ["She writes for a newspaper", "تكتب في صحيفة"],
      ["She teaches music to children", "تعلّم الأطفال الموسيقى"],
      ["She repairs buses", "تصلّح الحافلات"],
    ),
    tf("Captain Avery treated Lena with respect.", "كان القائد إيفري يعامل لينا باحترام.", true),
    q(
      "When did Lena resign?",
      "متى استقالت لينا؟",
      1,
      ["Before the accident", "قبل الحادث"],
      ["Two weeks after the accident", "بعد أسبوعين من الحادث"],
      ["On the same night", "في الليلة نفسها"],
      ["Six years later", "بعد ست سنوات"],
    ),
    tf(
      "Lena told Miriam exactly who landed the plane.",
      "أخبرت لينا مريام بالضبط من هبط بالطائرة.",
      false,
    ),
    q(
      "What did Miriam hear in the third second?",
      "ماذا سمعت مريام في الثانية الثالثة؟",
      3,
      ["Singing", "غناءً"],
      ["A door", "باباً"],
      ["A telephone", "هاتفاً"],
      ["Fast breathing", "تنفّساً سريعاً"],
    ),
  ],
  "seat-1a": [
    q(
      "What was Mrs. Kessler's job?",
      "ماذا كانت مهنة السيدة كيسلر؟",
      3,
      ["Pilot", "طيارة"],
      ["Doctor", "طبيبة"],
      ["Singer", "مغنّية"],
      ["Judge", "قاضية"],
    ),
    tf(
      "The captain carried Mrs. Kessler out of the plane.",
      "حمل القائد السيدة كيسلر إلى خارج الطائرة.",
      true,
    ),
    q(
      "Why could Mrs. Kessler see into the cockpit?",
      "لماذا استطاعت السيدة كيسلر أن ترى داخل القمرة؟",
      0,
      ["The lock was broken", "كان القفل مكسوراً"],
      ["Lena had invited her", "دعتها لينا"],
      ["She had a key", "كان معها مفتاح"],
      ["She was standing up", "كانت واقفة"],
    ),
    tf("The captain's wife was waiting on the shore.", "كانت زوجة القائد تنتظر على الشاطئ.", false),
    q(
      "What did the captain give to the judge's grandson?",
      "ماذا أعطى القائد لحفيد القاضية؟",
      2,
      ["His medal", "وسامه"],
      ["His cup", "فنجانه"],
      ["His coat", "معطفه"],
      ["His phone", "هاتفه"],
    ),
  ],
  "fourteen-hours": [
    q(
      "How long had the captain been working that day?",
      "كم ساعة عمل القائد في ذلك اليوم؟",
      0,
      ["Fourteen hours", "أربع عشرة ساعة"],
      ["Four hours", "أربع ساعات"],
      ["Six hours", "ست ساعات"],
      ["Two hours", "ساعتين"],
    ),
    tf(
      "The airline sent only one page to Miriam's office.",
      "أرسلت شركة الطيران صفحة واحدة فقط إلى مكتب مريام.",
      false,
    ),
    q(
      "What did Holt threaten to do?",
      "بماذا هدّد هولت؟",
      2,
      ["Call the captain", "أن يتّصل بالقائد"],
      ["Cancel the ceremony", "أن يلغي الحفل"],
      ["Get another person to sign", "أن يجعل شخصاً آخر يوقّع"],
      ["Send Dex back to school", "أن يعيد ديكس إلى المدرسة"],
    ),
    tf("The captain had asked for time to rest.", "كان القائد قد طلب وقتاً ليرتاح.", true),
    q(
      "Whose voice was in the fifth second?",
      "صوت من كان في الثانية الخامسة؟",
      1,
      ["Mrs. Kessler's", "صوت السيدة كيسلر"],
      ["Lena's", "صوت لينا"],
      ["Miriam's", "صوت مريام"],
      ["A passenger's", "صوت أحد الركّاب"],
    ),
  ],
  "two-cups": [
    q(
      "What was the captain holding when he opened the door?",
      "ماذا كان القائد يمسك عندما فتح الباب؟",
      3,
      ["His medal", "وسامه"],
      ["A clean cup", "فنجاناً نظيفاً"],
      ["A photo of Eleanor", "صورة لإليانور"],
      ["Part of his speech", "جزءاً من خطابه"],
    ),
    tf("He played the recording several times.", "شغّل التسجيل عدة مرات.", false),
    q(
      "What did Miriam say was real?",
      "ما الذي قالت مريام إنه حقيقي؟",
      1,
      ["The story on television", "القصة في التلفزيون"],
      ["The people he had saved", "الناس الذين أنقذهم"],
      ["The silence on page nine", "الصمت في الصفحة التاسعة"],
      ["The airline's surprise", "مفاجأة شركة الطيران"],
    ),
    tf(
      "The captain finally understood why Lena had resigned.",
      "فهم القائد أخيراً لماذا استقالت لينا.",
      true,
    ),
    q(
      "When would the ceremony take place?",
      "متى سيُقام الحفل؟",
      0,
      ["At noon", "عند الظهر"],
      ["At midnight", "عند منتصف الليل"],
      ["In the spring", "في الربيع"],
      ["A month later", "بعد شهر"],
    ),
  ],
  "the-last-two-seconds": [
    q(
      "Who called Miriam before the ceremony?",
      "من اتّصل بمريام قبل الحفل؟",
      2,
      ["Director Holt", "المدير هولت"],
      ["Lena", "لينا"],
      ["Dex", "ديكس"],
      ["Mrs. Kessler", "السيدة كيسلر"],
    ),
    tf("The captain kept the medal for himself.", "احتفظ القائد بالوسام لنفسه.", false),
    q(
      "How did Lena get to the ceremony?",
      "كيف وصلت لينا إلى الحفل؟",
      0,
      ["By school bus", "بحافلة مدرسية"],
      ["By plane", "بالطائرة"],
      ["With Captain Avery", "مع القائد إيفري"],
      ["On foot", "سيراً على الأقدام"],
    ),
    tf("The airline's long hours became public.", "انكشفت للناس ساعات شركة الطيران الطويلة.", true),
    q(
      "What did Lena do in the spring?",
      "ماذا فعلت لينا في الربيع؟",
      1,
      ["She bought a school bus", "اشترت حافلة مدرسية"],
      ["She started flying again", "عادت إلى الطيران"],
      ["She moved to the lake", "انتقلت إلى البحيرة"],
      ["She worked with Miriam", "عملت مع مريام"],
    ),
  ],
};
