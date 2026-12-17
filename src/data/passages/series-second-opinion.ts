import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fourth B2 series: "Second Opinion", seven episodes about an emergency room, a diagnosis machine and the doctors who disagree with it (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s4 (gen.mjs).
 */

export const SECOND_OPINION_EPISODES: PassageSeed[] = [
  {
    slug: "the-new-colleague",
    order: 33,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "The New Colleague",
    titleAr: "الزميل الجديد",
    summary:
      "Riverside General has a new member of staff. It never sleeps, it never gets tired, and Dr. Walsh cannot stand it.",
    summaryAr:
      "لدى مستشفى ريفرسايد العام موظف جديد. لا ينام أبداً، ولا يتعب أبداً، والدكتور والش لا يطيقه.",
    cast: { Walsh: "calm-male", Rachel: "ash", Hannah: "zara", "Mr. Duffy": "david" },
    sections: [
      {
        title: "Sage",
        titleAr: "سيج",
        lines: [
          {
            en: "On the first Monday of March, the emergency department at Riverside General received a colleague who had never been to medical school.",
            ar: "في أول يوم اثنين من شهر مارس، استقبل قسم الطوارئ في مستشفى ريفرسايد العام زميلاً لم يدخل كلية الطب قط.",
          },
          {
            en: "It was called Sage: a piece of software that read every patient's symptoms, tests and history, and suggested what might be wrong.",
            ar: "كان اسمه سيج: برنامج يقرأ أعراض كل مريض وفحوصه وتاريخه الطبي، ويقترح ما قد يكون السبب.",
          },
          {
            en: "The hospital had paid four million dollars for it, which was roughly what it had refused to spend on new beds for six years.",
            ar: "كان المستشفى قد دفع ثمنه أربعة ملايين دولار، وهو تقريباً المبلغ الذي رفض أن ينفقه على أسرّة جديدة طوال ست سنوات.",
          },
          {
            who: "Walsh",
            en: "Four million dollars for a calculator with opinions.",
            ar: "أربعة ملايين دولار من أجل آلة حاسبة لها آراء.",
          },
          {
            en: "Dr. Alan Walsh had run the department for nineteen years. He was sixty-one, brilliant and famously difficult.",
            ar: "كان الدكتور آلان والش يدير القسم منذ تسعة عشر عاماً. كان في الحادية والستين، لامعاً وصعب المراس على نحو معروف.",
          },
          {
            who: "Rachel",
            en: "It's a tool, Alan. Nobody's asking you to marry it.",
            ar: "إنه أداة يا آلان. لا أحد يطلب منك أن تتزوجه.",
          },
        ],
        question: {
          en: 'What does Walsh\'s comment about the "calculator" suggest?',
          ar: 'ماذا يوحي تعليق والش عن "الآلة الحاسبة"؟',
          options: [
            { en: "He thinks Sage is too cheap", ar: "يظن أن سيج رخيص جداً" },
            { en: "He wants to learn how to use it", ar: "يريد أن يتعلّم كيف يستعمله" },
            {
              en: "He doesn't believe a machine should make medical judgments",
              ar: "لا يؤمن بأن على الآلة أن تصدر أحكاماً طبية",
            },
            {
              en: "He thinks Sage is better at math than doctors",
              ar: "يظن أن سيج أفضل في الرياضيات من الأطباء",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Indigestion",
        titleAr: "عسر الهضم",
        lines: [
          {
            en: "At four in the afternoon, a delivery driver named Frank Duffy came in holding his stomach.",
            ar: "في الرابعة عصراً، دخل سائق توصيل اسمه فرانك دافي وهو يمسك بطنه.",
          },
          {
            who: "Mr. Duffy",
            en: "It's just indigestion, doc. I had a chili dog for lunch. Two, actually.",
            ar: "إنه مجرد عسر هضم يا دكتور. أكلتُ نقانق بالفلفل على الغداء. اثنتين في الحقيقة.",
          },
          {
            en: "He was fifty-two, slightly overweight and very keen to get back to his van before his boss noticed.",
            ar: "كان في الثانية والخمسين، زائد الوزن قليلاً، وحريصاً جداً على العودة إلى شاحنته قبل أن يلاحظ مديره.",
          },
          {
            en: "Walsh examined him in four minutes, listened to his chest and wrote a prescription for antacids.",
            ar: "فحصه والش في أربع دقائق، واستمع إلى صدره وكتب له وصفة مضادات حموضة.",
          },
          {
            who: "Walsh",
            en: "Fewer chili dogs, Mr. Duffy. You can go.",
            ar: "قلّل من النقانق بالفلفل يا سيد دافي. يمكنك أن تذهب.",
          },
          {
            en: "Then Hannah, the charge nurse, turned her screen around. A red box was flashing in the corner.",
            ar: "ثم أدارت هانا، رئيسة الممرّضات في المناوبة، شاشتها. كان مربع أحمر يومض في الزاوية.",
          },
        ],
        question: {
          en: "Why did Mr. Duffy want to leave quickly?",
          ar: "لماذا أراد السيد دافي أن يغادر بسرعة؟",
          options: [
            {
              en: "He didn't want his boss to notice he was gone",
              ar: "لم يكن يريد أن يلاحظ مديره غيابه",
            },
            { en: "He was afraid of hospitals", ar: "كان يخاف من المستشفيات" },
            { en: "He wanted another chili dog", ar: "أراد نقانق أخرى بالفلفل" },
            { en: "Walsh was rude to him", ar: "كان والش فظاً معه" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Ninety-One Percent",
        titleAr: "واحد وتسعون بالمئة",
        lines: [
          {
            en: 'The box said: "Probability of heart attack: 91%. Recommend blood test and heart monitoring."',
            ar: 'كان المربع يقول: "احتمال نوبة قلبية: 91%. يُنصح بفحص دم ومراقبة القلب."',
          },
          {
            who: "Walsh",
            en: "Ninety-one percent. Based on what? A chili dog and a pair of tired eyes?",
            ar: "واحد وتسعون بالمئة. بناءً على ماذا؟ نقانق بالفلفل وعينين متعبتين؟",
          },
          {
            en: "Rachel Moore, thirty-four, had trained under Walsh. She respected him more than anyone, which was precisely why she hesitated.",
            ar: "كانت راشيل مور، في الرابعة والثلاثين، قد تدرّبت تحت إشراف والش. كانت تحترمه أكثر من أي أحد، ولهذا بالضبط تردّدت.",
          },
          {
            who: "Rachel",
            en: "It costs us one blood test, Alan. If it's wrong, he loses an hour. If it's right, he doesn't lose anything else.",
            ar: "يكلّفنا فحص دم واحداً يا آلان. إذا كان مخطئاً، يخسر ساعة. وإذا كان محقاً، لن يخسر شيئاً آخر.",
          },
          {
            en: "Walsh looked at her for a long moment, then shrugged as if the decision were beneath him.",
            ar: "نظر إليها والش لحظة طويلة، ثم هزّ كتفيه كأن القرار أدنى من مستواه.",
          },
          {
            en: "Forty minutes later, the test came back. Frank Duffy was in the early stages of a heart attack.",
            ar: "بعد أربعين دقيقة، جاءت نتيجة الفحص. كان فرانك دافي في المراحل الأولى من نوبة قلبية.",
          },
        ],
        question: {
          en: "What was Rachel's main argument for the test?",
          ar: "ما كانت حجّة راشيل الرئيسية لإجراء الفحص؟",
          options: [
            { en: "Sage is always right", ar: "سيج محق دائماً" },
            { en: "Walsh was too old to judge", ar: "والش كبير جداً على الحكم" },
            { en: "The hospital needed the money from tests", ar: "المستشفى بحاجة إلى مال الفحوص" },
            {
              en: "The test was cheap compared to the risk of being wrong",
              ar: "الفحص رخيص مقارنة بخطر الخطأ",
            },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "In Writing",
        titleAr: "كتابةً",
        lines: [
          {
            en: 'Mr. Duffy was in surgery by six and eating hospital jelly by Thursday. He sent Sage a thank-you card, addressed to "the computer".',
            ar: 'كان السيد دافي في غرفة العمليات بحلول السادسة، ويأكل هلام المستشفى بحلول الخميس. أرسل إلى سيج بطاقة شكر، معنونة إلى "الكمبيوتر".',
          },
          {
            en: "The story went round the hospital in a day. By Friday, it had reached the board of directors.",
            ar: "انتشرت القصة في المستشفى في يوم واحد. وبحلول الجمعة، كانت قد وصلت إلى مجلس الإدارة.",
          },
          {
            en: "On Monday, a new policy appeared in every doctor's inbox, signed by the director herself.",
            ar: "يوم الاثنين، ظهرت سياسة جديدة في بريد كل طبيب، موقّعة من المديرة نفسها.",
          },
          {
            en: '"Any doctor who overrides a Sage recommendation must justify the decision in writing, within twenty-four hours."',
            ar: '"على كل طبيب يتجاوز توصية من سيج أن يبرّر قراره كتابةً، خلال أربع وعشرين ساعة."',
          },
          {
            who: "Hannah",
            en: "In other words, the computer gets a vote, and you get homework.",
            ar: "بعبارة أخرى، للكمبيوتر صوت، ولكم واجب منزلي.",
          },
          {
            who: "Walsh",
            en: "Then I shall become a very prolific writer.",
            ar: "إذن سأصبح كاتباً غزير الإنتاج جداً.",
          },
        ],
        question: {
          en: "What does Walsh mean by his last remark?",
          ar: "ماذا يقصد والش بملاحظته الأخيرة؟",
          options: [
            { en: "He plans to write a book about Sage", ar: "ينوي أن يكتب كتاباً عن سيج" },
            {
              en: "He will keep disagreeing with Sage, whatever the cost",
              ar: "سيستمر في مخالفة سيج مهما كانت الكلفة",
            },
            { en: "He is going to retire and become a writer", ar: "سيتقاعد ويصبح كاتباً" },
            { en: "He has accepted the new policy happily", ar: "قبل السياسة الجديدة بسرور" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What is the central conflict set up in this episode?",
      ar: "ما الصراع الأساسي الذي تطرحه هذه الحلقة؟",
      options: [
        { en: "Mr. Duffy against his boss", ar: "السيد دافي ضد مديره" },
        { en: "Hannah against the hospital director", ar: "هانا ضد مديرة المستشفى" },
        { en: "Rachel against her own family", ar: "راشيل ضد عائلتها" },
        {
          en: "An experienced doctor's judgment against a machine's",
          ar: "حكم طبيب خبير ضد حكم آلة",
        },
      ],
      answer: 3,
    },
    words: [
      {
        word: "colleague",
        sentence: "received a ___ who had never been to medical school.",
        hintAr: "زميل.",
      },
      { word: "indigestion", sentence: "It's just ___, doc.", hintAr: "عسر الهضم." },
      { word: "probability", sentence: '"___ of heart attack: 91%.', hintAr: "احتمال." },
      { word: "precisely", sentence: "which was ___ why she hesitated.", hintAr: "بالضبط." },
      {
        word: "prolific",
        sentence: "Then I shall become a very ___ writer.",
        hintAr: "غزير الإنتاج.",
      },
    ],
  },
  {
    slug: "low-risk",
    order: 34,
    level: "B2",
    tone: "serious",
    icon: "heart",
    title: "Low Risk",
    titleAr: "خطر منخفض",
    summary:
      "Three weeks of written justifications later, a twelve-year-old arrives with a stomach ache. Sage and Walsh disagree, and Rachel has to choose.",
    summaryAr:
      "بعد ثلاثة أسابيع من التبريرات المكتوبة، تصل فتاة في الثانية عشرة تشكو ألماً في بطنها. يختلف سيج ووالش، وعلى راشيل أن تختار.",
    cast: { Hannah: "zara", Walsh: "calm-male", Rachel: "ash", "Mrs. Chen": "autumn" },
    sections: [
      {
        title: "Thirty-One Reports",
        titleAr: "واحد وثلاثون تقريراً",
        lines: [
          {
            en: "In three weeks, Walsh overrode Sage thirty-one times and wrote thirty-one reports, each one longer and more sarcastic than the last.",
            ar: "في ثلاثة أسابيع، تجاوز والش سيج واحداً وثلاثين مرة وكتب واحداً وثلاثين تقريراً، كل واحد أطول وأكثر سخرية من سابقه.",
          },
          {
            en: 'Report number twelve was four pages long and quoted Shakespeare. Report twenty ended with the words "and I have a medical degree".',
            ar: 'كان التقرير رقم اثني عشر من أربع صفحات ويقتبس من شكسبير. وانتهى التقرير العشرون بعبارة "وأنا أحمل شهادة في الطب".',
          },
          {
            who: "Hannah",
            en: "The director reads them out at lunch, you know. People bring popcorn.",
            ar: "المديرة تقرؤها بصوت عالٍ على الغداء، أتعلم. الناس يُحضرون الفشار.",
          },
          {
            who: "Walsh",
            en: "Good. Then at least someone in this building is reading.",
            ar: "جيد. إذن على الأقل هناك من يقرأ في هذا المبنى.",
          },
          {
            en: "Rachel had overridden Sage only twice. Both times, she had spent an evening writing a defense of a decision she was no longer sure of.",
            ar: "لم تتجاوز راشيل سيج إلا مرتين. وفي المرتين، قضت أمسية تكتب دفاعاً عن قرار لم تعد متأكدة منه.",
          },
          {
            en: "Slowly, without noticing, she had started to agree with the machine simply because it was easier.",
            ar: "ببطء، ومن دون أن تلاحظ، بدأت توافق الآلة لمجرد أن ذلك أسهل.",
          },
        ],
        question: {
          en: "Why had Rachel started to agree with Sage more often?",
          ar: "لماذا بدأت راشيل توافق سيج أكثر؟",
          options: [
            { en: "Sage had never made a mistake", ar: "لم يخطئ سيج قط" },
            { en: "Walsh told her to", ar: "طلب منها والش ذلك" },
            {
              en: "Disagreeing cost her time and effort",
              ar: "كانت المخالفة تكلّفها وقتاً وجهداً",
            },
            { en: "She wanted to impress the director", ar: "أرادت أن تُعجب المديرة" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "Lily",
        titleAr: "ليلي",
        lines: [
          {
            en: "On a Friday evening in April, a woman carried her daughter in through the sliding doors.",
            ar: "في مساء يوم جمعة من شهر أبريل، حملت امرأة ابنتها إلى الداخل عبر الأبواب المنزلقة.",
          },
          {
            who: "Mrs. Chen",
            en: "She's had a stomach ache since this morning. She's never like this. She hasn't even asked for her tablet.",
            ar: "عندها ألم في البطن منذ الصباح. هي ليست هكذا أبداً. لم تطلب حتى جهازها اللوحي.",
          },
          {
            en: "Lily Chen was twelve, pale and unusually quiet. Her temperature was slightly high, and the pain seemed to move around.",
            ar: "كانت ليلي تشن في الثانية عشرة، شاحبة وهادئة على غير عادتها. كانت حرارتها مرتفعة قليلاً، وبدا أن الألم يتنقّل.",
          },
          {
            en: "Hannah entered the symptoms. Sage answered in two seconds, in a calm green box.",
            ar: "أدخلت هانا الأعراض. أجاب سيج في ثانيتين، في مربع أخضر هادئ.",
          },
          {
            en: 'Sage gave her a score of low risk: "Probable viral infection. Discharge home with fluids and rest."',
            ar: 'أعطاها سيج درجة خطر منخفض: "عدوى فيروسية محتملة. تخرج إلى البيت مع السوائل والراحة."',
          },
          {
            who: "Mrs. Chen",
            en: "Viral? So it's nothing? That's good, isn't it?",
            ar: "فيروسية؟ إذن لا شيء؟ هذا جيد، أليس كذلك؟",
          },
        ],
        question: {
          en: "How did Mrs. Chen know something was wrong with Lily?",
          ar: "كيف عرفت السيدة تشن أن ليلي ليست على ما يرام؟",
          options: [
            { en: "Lily was behaving unlike herself", ar: "كانت ليلي تتصرف على غير طبيعتها" },
            { en: "Sage sent her a message", ar: "أرسل لها سيج رسالة" },
            { en: "Lily had a very high fever", ar: "كانت عند ليلي حرارة مرتفعة جداً" },
            { en: "The school called her", ar: "اتصلت بها المدرسة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Two Opinions",
        titleAr: "رأيان",
        lines: [
          {
            en: "Walsh had been passing. He stopped, pressed gently on the lower right side of Lily's stomach and watched her face.",
            ar: "كان والش يمرّ. توقّف، وضغط برفق على الجانب السفلي الأيمن من بطن ليلي وراقب وجهها.",
          },
          {
            en: "She did not cry out. But for a fraction of a second, she stopped breathing.",
            ar: "لم تصرخ. لكنها لجزء من الثانية، توقّفت عن التنفّس.",
          },
          {
            who: "Walsh",
            en: "I don't like it. Keep her overnight. Observation, bloods in the morning, a scan if anything changes.",
            ar: "لا يعجبني هذا. أبقوها الليلة. تحت المراقبة، وتحاليل دم في الصباح، وصورة أشعة إذا تغيّر أي شيء.",
          },
          {
            en: "Then his pager went off. A car accident, three patients arriving. He was gone before anyone could answer.",
            ar: "ثم رنّ جهاز النداء الخاص به. حادث سيارة، وثلاثة مرضى في الطريق. ذهب قبل أن يتمكّن أحد من الرد.",
          },
          {
            who: "Hannah",
            en: "Rachel, we have no beds. There are nine people in the corridor. Keeping a low-risk child means writing another report.",
            ar: "راشيل، ليس عندنا أسرّة. هناك تسعة أشخاص في الممرّ. إبقاء طفلة منخفضة الخطر يعني كتابة تقرير آخر.",
          },
          {
            en: "Rachel looked at the green box, then at the corridor, then at the clock. It was nearly midnight. She signed the discharge.",
            ar: "نظرت راشيل إلى المربع الأخضر، ثم إلى الممرّ، ثم إلى الساعة. كانت قرابة منتصف الليل. وقّعت على الخروج.",
          },
        ],
        question: {
          en: "Which factors pushed Rachel toward sending Lily home?",
          ar: "ما العوامل التي دفعت راشيل إلى إرسال ليلي إلى البيت؟",
          options: [
            { en: "Mrs. Chen asked to leave", ar: "طلبت السيدة تشن المغادرة" },
            { en: "Walsh agreed with Sage", ar: "وافق والش سيج" },
            { en: "Lily felt better", ar: "شعرت ليلي بتحسّن" },
            {
              en: "No beds, the late hour and the extra report",
              ar: "عدم وجود أسرّة، والوقت المتأخر، والتقرير الإضافي",
            },
          ],
          answer: 3,
          evidence: 4,
        },
      },
      {
        title: "Three in the Morning",
        titleAr: "الثالثة صباحاً",
        lines: [
          {
            who: "Rachel",
            en: "Plenty of fluids and rest, Mrs. Chen. If the pain gets worse, come straight back. Any time, day or night.",
            ar: "الكثير من السوائل والراحة يا سيدة تشن. إذا اشتدّ الألم، عودي فوراً. في أي وقت، ليلاً أو نهاراً.",
          },
          {
            en: "She worked until two, wrote no report, and fell asleep on the sofa in the staff room with her shoes on.",
            ar: "عملت حتى الثانية، ولم تكتب أي تقرير، ونامت على الأريكة في غرفة الطاقم وحذاؤها في قدميها.",
          },
          {
            en: "At ten past three, Hannah shook her awake. Her face said everything before her mouth did.",
            ar: "في الثالثة وعشر دقائق، هزّتها هانا لتوقظها. قال وجهها كل شيء قبل أن يقوله فمها.",
          },
          {
            who: "Hannah",
            en: "The Chen girl is back. Ambulance. Her appendix has burst.",
            ar: "ابنة عائلة تشن عادت. بسيارة إسعاف. انفجرت الزائدة الدودية عندها.",
          },
          {
            en: "In the corridor, Mrs. Chen was standing very still, holding the printed sheet as if it were evidence.",
            ar: "في الممرّ، كانت السيدة تشن واقفة بلا حراك، تمسك الورقة المطبوعة كأنها دليل.",
          },
          {
            en: "She did not shout. She looked at Rachel, and that was worse.",
            ar: "لم تصرخ. نظرت إلى راشيل، وكان ذلك أسوأ.",
          },
        ],
        question: {
          en: 'Why was Mrs. Chen\'s silence "worse" than shouting?',
          ar: 'لماذا كان صمت السيدة تشن "أسوأ" من الصراخ؟',
          options: [
            { en: "Rachel could not hear her", ar: "لم تستطع راشيل أن تسمعها" },
            {
              en: "It made Rachel face her own responsibility directly",
              ar: "جعل راشيل تواجه مسؤوليتها مباشرة",
            },
            { en: "It meant Mrs. Chen was not upset", ar: "كان يعني أن السيدة تشن لم تكن منزعجة" },
            { en: "Hospitals have rules about noise", ar: "للمستشفيات قواعد بشأن الضجيج" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What mistake does this episode suggest Rachel made?",
      ar: "ما الخطأ الذي توحي هذه الحلقة بأن راشيل ارتكبته؟",
      options: [
        {
          en: "She let pressure and the machine replace her own judgment",
          ar: "سمحت للضغط وللآلة بأن يحلّا محلّ حكمها",
        },
        { en: "She ignored what Sage recommended", ar: "تجاهلت ما أوصى به سيج" },
        { en: "She was rude to Mrs. Chen", ar: "كانت فظّة مع السيدة تشن" },
        { en: "She fell asleep during an operation", ar: "نامت أثناء عملية جراحية" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "sarcastic",
        sentence: "each one longer and more ___ than the last.",
        hintAr: "ساخر.",
      },
      {
        word: "defense",
        sentence: "writing a ___ of a decision she was no longer sure of.",
        hintAr: "دفاع.",
      },
      { word: "pale", sentence: "Lily Chen was twelve, ___ and unusually quiet.", hintAr: "شاحب." },
      { word: "overnight", sentence: "Keep her ___.", hintAr: "طوال الليل." },
      { word: "appendix", sentence: "Her ___ has burst.", hintAr: "الزائدة الدودية." },
    ],
  },
  {
    slug: "a-simple-statement",
    order: 35,
    level: "B2",
    tone: "serious",
    icon: "mail",
    title: "A Simple Statement",
    titleAr: "بيان بسيط",
    summary:
      "Lily survives, but somebody has to be responsible. The company that sold Sage has already decided who: it would like Rachel to sign one page.",
    summaryAr:
      "تنجو ليلي، لكن لا بد أن يتحمّل أحد المسؤولية. الشركة التي باعت سيج قرّرت مسبقاً من يكون: تريد من راشيل أن توقّع صفحة واحدة.",
    cast: { Rachel: "ash", Marcus: "russ", Walsh: "calm-male", Hannah: "zara" },
    sections: [
      {
        title: "The Morning After",
        titleAr: "صباح اليوم التالي",
        lines: [
          {
            en: "Lily survived the surgery, though the infection had spread and she would need at least ten days in intensive care.",
            ar: "نجت ليلي من العملية الجراحية، مع أن الالتهاب قد انتشر وستحتاج عشرة أيام على الأقل في العناية المركّزة.",
          },
          {
            en: "Rachel sat outside the unit until the sun came up, reading Lily's file again and again, as if the ending might change.",
            ar: "جلست راشيل خارج الوحدة حتى طلعت الشمس، تقرأ ملف ليلي مرة بعد مرة، كأن النهاية قد تتغيّر.",
          },
          {
            en: "Every fact pointed the same way. The machine had been wrong, but she was the one who had signed.",
            ar: "كل حقيقة كانت تشير إلى الاتجاه نفسه. الآلة كانت مخطئة، لكنها هي من وقّعت.",
          },
          {
            who: "Hannah",
            en: "You need to go home and sleep. You're no use to anyone like this.",
            ar: "عليكِ أن تذهبي إلى البيت وتنامي. لا فائدة منكِ لأحد وأنتِ هكذا.",
          },
          {
            who: "Rachel",
            en: "Sage looked at the same numbers I did. Why did it say low risk?",
            ar: "سيج نظر إلى الأرقام نفسها التي نظرتُ إليها. لماذا قال خطر منخفض؟",
          },
          {
            who: "Hannah",
            en: "That's a very good question. Maybe ask the people who built it.",
            ar: "هذا سؤال جيد جداً. ربما اسألي الذين صنعوه.",
          },
        ],
        question: {
          en: "Why did Rachel keep reading Lily's file?",
          ar: "لماذا ظلّت راشيل تقرأ ملف ليلي؟",
          options: [
            { en: "She had to send it to the director", ar: "كان عليها أن ترسله إلى المديرة" },
            {
              en: "She was struggling to accept what had happened",
              ar: "كانت تعاني لتتقبّل ما حدث",
            },
            { en: "She was looking for a mistake by Hannah", ar: "كانت تبحث عن خطأ ارتكبته هانا" },
            { en: "She was preparing for an exam", ar: "كانت تستعدّ لامتحان" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Marcus",
        titleAr: "ماركوس",
        lines: [
          {
            en: "At eleven, a man in an elegant grey suit found her in the cafeteria. He carried two coffees and a thin leather folder.",
            ar: "في الحادية عشرة، وجدها رجل ببدلة رمادية أنيقة في الكافتيريا. كان يحمل قهوتين وملفاً جلدياً رفيعاً.",
          },
          {
            who: "Marcus",
            en: "Dr. Moore? Marcus Bell, from Halden Health. We make Sage. I'm so sorry about last night. Truly.",
            ar: "الدكتورة مور؟ ماركوس بيل، من هالدن هيلث. نحن نصنع سيج. أنا آسف جداً لما حدث الليلة الماضية. حقاً.",
          },
          {
            en: "He was charming, patient and warm. He asked about Lily before he asked about anything else, and he remembered her name.",
            ar: "كان لطيفاً وصبوراً ودافئاً. سأل عن ليلي قبل أن يسأل عن أي شيء آخر، وتذكّر اسمها.",
          },
          {
            en: "Then he opened the folder. Inside was a single page, already typed, with a space at the bottom for her name.",
            ar: "ثم فتح الملف. في داخله كانت صفحة واحدة، مطبوعة مسبقاً، وفي أسفلها مكان لاسمها.",
          },
          {
            who: "Marcus",
            en: "It's a simple statement. It just says that the final decision was made by a doctor, which is true.",
            ar: "إنه بيان بسيط. يقول فقط إن القرار الأخير اتخذه طبيب، وهذا صحيح.",
          },
          {
            who: "Rachel",
            en: 'It also says that Sage "performed within expected parameters". Did it?',
            ar: 'ويقول أيضاً إن سيج "عمل ضمن المعايير المتوقّعة". هل فعل ذلك؟',
          },
        ],
        question: {
          en: "What makes Marcus's approach effective?",
          ar: "ما الذي يجعل أسلوب ماركوس فعّالاً؟",
          options: [
            { en: "He threatens Rachel openly", ar: "يهدّد راشيل علناً" },
            { en: "He offers Rachel money", ar: "يعرض على راشيل مالاً" },
            { en: "He explains how Sage works", ar: "يشرح كيف يعمل سيج" },
            {
              en: "He is kind first, so his request feels harmless",
              ar: "يكون لطيفاً أولاً، فيبدو طلبه غير مؤذٍ",
            },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "Within Parameters",
        titleAr: "ضمن المعايير",
        lines: [
          {
            who: "Marcus",
            en: "Technically, yes. Sage gives probabilities, Doctor. Low risk isn't no risk. Every doctor knows that.",
            ar: "تقنياً، نعم. سيج يعطي احتمالات يا دكتورة. الخطر المنخفض ليس انعدام الخطر. كل طبيب يعرف ذلك.",
          },
          {
            en: "It was a clever answer, and Rachel noticed that it moved the whole weight of the mistake onto her, without raising its voice.",
            ar: "كانت إجابة ذكية، ولاحظت راشيل أنها نقلت ثقل الخطأ كله إليها، من دون أن ترفع صوتها.",
          },
          { who: "Rachel", en: "And if I don't sign?", ar: "وإذا لم أوقّع؟" },
          {
            who: "Marcus",
            en: "Then lawyers will read every report you've ever written, and Mrs. Chen will spend three years in court instead of with her daughter.",
            ar: "عندها سيقرأ المحامون كل تقرير كتبتِه في حياتك، وستقضي السيدة تشن ثلاث سنوات في المحكمة بدلاً من أن تقضيها مع ابنتها.",
          },
          {
            en: "He said it gently, as though he were worried about Mrs. Chen. Rachel understood that it was a threat only after he had gone.",
            ar: "قالها بلطف، كأنه قلق على السيدة تشن. لم تفهم راشيل أنها كانت تهديداً إلا بعد أن غادر.",
          },
          {
            en: "He left the folder on the table, with a pen on top of it, and the second coffee untouched.",
            ar: "ترك الملف على الطاولة، وفوقه قلم، والقهوة الثانية لم تُمسّ.",
          },
        ],
        question: {
          en: "Why did Rachel only realize later that Marcus had threatened her?",
          ar: "لماذا لم تدرك راشيل إلا لاحقاً أن ماركوس هدّدها؟",
          options: [
            {
              en: "He disguised it as concern for Mrs. Chen",
              ar: "أخفاه في صورة قلق على السيدة تشن",
            },
            { en: "She was not listening to him", ar: "لم تكن تستمع إليه" },
            { en: "He wrote it in the statement", ar: "كتبه في البيان" },
            { en: "Hannah explained it to her", ar: "شرحته لها هانا" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Walsh",
        titleAr: "والش",
        lines: [
          {
            en: "She expected Walsh to be pleased. He had been right about Lily, after all, and he had never missed a chance to say so.",
            ar: "توقّعت أن يكون والش مسروراً. فقد كان محقاً بشأن ليلي في النهاية، ولم يكن يفوّت فرصة ليقول ذلك.",
          },
          {
            en: "Instead, he read Marcus's statement twice, folded it carefully, and put it in his own pocket.",
            ar: "بدلاً من ذلك، قرأ بيان ماركوس مرتين، وطواه بعناية، ووضعه في جيبه.",
          },
          {
            who: "Walsh",
            en: "Don't sign anything. Not today, not tired, and not alone.",
            ar: "لا توقّعي على أي شيء. ليس اليوم، وليس وأنتِ متعبة، وليس وحدك.",
          },
          {
            who: "Rachel",
            en: "You were right, Alan. You told me to keep her overnight.",
            ar: "كنتَ محقاً يا آلان. قلتَ لي أن أبقيها الليلة.",
          },
          {
            who: "Walsh",
            en: "I was lucky. And then I walked away to a car accident without making sure anyone had heard me. That part is mine.",
            ar: "كنتُ محظوظاً. ثم مشيتُ إلى حادث السيارة من دون أن أتأكّد أن أحداً سمعني. هذا الجزء يقع عليّ.",
          },
          {
            en: "It was the first time in eleven years that Rachel had heard him admit to anything.",
            ar: "كانت المرة الأولى منذ أحد عشر عاماً التي تسمعه فيها راشيل يعترف بأي شيء.",
          },
        ],
        question: {
          en: "What does Walsh's reaction reveal about him?",
          ar: "ماذا يكشف ردّ فعل والش عنه؟",
          options: [
            { en: "He only cares about being right", ar: "لا يهمّه إلا أن يكون محقاً" },
            { en: "He wants Rachel to lose her job", ar: "يريد أن تخسر راشيل عملها" },
            { en: "He can accept his share of the blame", ar: "يستطيع أن يتحمّل نصيبه من اللوم" },
            { en: "He agrees with Marcus", ar: "يتّفق مع ماركوس" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What is Marcus really asking Rachel to do?",
      ar: "ماذا يطلب ماركوس من راشيل حقاً؟",
      options: [
        { en: "Apologize to Mrs. Chen", ar: "أن تعتذر للسيدة تشن" },
        {
          en: "Take all the blame so the company is protected",
          ar: "أن تتحمّل اللوم كله لتُحمى الشركة",
        },
        { en: "Stop using Sage completely", ar: "أن تتوقّف عن استعمال سيج تماماً" },
        { en: "Write a report about Walsh", ar: "أن تكتب تقريراً عن والش" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "intensive",
        sentence: "she would need at least ten days in ___ care.",
        hintAr: "مركّز، مكثّف.",
      },
      {
        word: "elegant",
        sentence: "a man in an ___ grey suit found her in the cafeteria.",
        hintAr: "أنيق.",
      },
      {
        word: "parameters",
        sentence: 'Sage "performed within expected ___".',
        hintAr: "معايير، حدود.",
      },
      {
        word: "threat",
        sentence: "Rachel understood that it was a ___ only after he had gone.",
        hintAr: "تهديد.",
      },
      { word: "lucky", sentence: "I was ___.", hintAr: "محظوظ." },
    ],
  },
  {
    slug: "what-the-nurses-saw",
    order: 36,
    level: "B2",
    tone: "serious",
    icon: "book",
    title: "What the Nurses Saw",
    titleAr: "ما رأته الممرّضات",
    summary:
      "Lily was not the first child Sage got wrong. The nurses have been keeping count, and Walsh has been keeping something too.",
    summaryAr:
      "لم تكن ليلي أول طفلة أخطأ سيج في حالتها. الممرّضات كنّ يعددن، ووالش أيضاً كان يحتفظ بشيء.",
    cast: { Hannah: "zara", Rachel: "ash", Walsh: "calm-male" },
    sections: [
      {
        title: "The Pattern",
        titleAr: "النمط",
        lines: [
          {
            en: "Three days later, when the department was quiet, Hannah asked Rachel to come to the supply room and closed the door behind them.",
            ar: "بعد ثلاثة أيام، حين كان القسم هادئاً، طلبت هانا من راشيل أن تأتي إلى غرفة المستلزمات وأغلقت الباب خلفهما.",
          },
          {
            who: "Hannah",
            en: "I need to show you something. I should have shown somebody a month ago.",
            ar: "أريد أن أريكِ شيئاً. كان يجب أن أريه لأحد قبل شهر.",
          },
          {
            en: "From the bottom drawer of a filing cabinet, behind boxes of bandages, she took out a school notebook with a cartoon cat on the cover.",
            ar: "من الدرج السفلي لخزانة الملفات، خلف علب الضمادات، أخرجت دفتراً مدرسياً على غلافه قطة كرتونية.",
          },
          {
            en: "Inside, in neat handwriting, were the dates, ages and symptoms of children who had come through the department since March.",
            ar: "في داخله، بخط مرتّب، كانت تواريخ وأعمار وأعراض الأطفال الذين مرّوا بالقسم منذ مارس.",
          },
          {
            who: "Hannah",
            en: "Eleven children. Every time, Sage scored them lower than we would have. Every single time.",
            ar: "أحد عشر طفلاً. في كل مرة، أعطاهم سيج درجة أقل مما كنا سنعطيهم. في كل مرة على الإطلاق.",
          },
          { who: "Rachel", en: "Why didn't you report this?", ar: "لماذا لم تبلّغي عن هذا؟" },
        ],
        question: {
          en: "Why does Hannah say she should have shown someone earlier?",
          ar: "لماذا تقول هانا إنه كان يجب أن تُري أحداً قبل ذلك؟",
          options: [
            { en: "The notebook belongs to someone else", ar: "الدفتر ملك شخص آخر" },
            {
              en: "She feels partly responsible for what happened to Lily",
              ar: "تشعر أنها مسؤولة جزئياً عمّا حدث لليلي",
            },
            { en: "She wants to be promoted", ar: "تريد أن تُرقّى" },
            { en: "Walsh asked her to wait", ar: "طلب منها والش أن تنتظر" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Who Listens to Nurses",
        titleAr: "من يستمع إلى الممرّضات",
        lines: [
          {
            who: "Hannah",
            en: "I did. Twice. I filled in the form, and the company sent back a brochure about how accurate their software is.",
            ar: "بلّغتُ. مرتين. ملأتُ الاستمارة، فأرسلت الشركة كتيّباً عن مدى دقّة برنامجها.",
          },
          {
            who: "Hannah",
            en: "When a nurse says something feels wrong, people call it a feeling. When a doctor says it, they call it a diagnosis.",
            ar: "عندما تقول ممرّضة إن شيئاً ما يبدو خاطئاً، يسمّيه الناس شعوراً. وعندما يقوله طبيب، يسمّونه تشخيصاً.",
          },
          {
            en: "Rachel turned the pages slowly. Some of the children had been fine. Two had come back, and one had gone to another hospital.",
            ar: "قلّبت راشيل الصفحات ببطء. بعض الأطفال كانوا بخير. اثنان عادا، وواحد ذهب إلى مستشفى آخر.",
          },
          {
            en: "Nobody had connected them, because nobody had looked at them together, except a nurse with a notebook.",
            ar: "لم يربط أحد بينها، لأن أحداً لم ينظر إليها مجتمعة، باستثناء ممرّضة معها دفتر.",
          },
          { who: "Rachel", en: "Can I copy this?", ar: "هل أستطيع أن أنسخ هذا؟" },
          {
            who: "Hannah",
            en: "Copy it, read it, frame it. Just don't let them call it a feeling.",
            ar: "انسخيه، اقرئيه، ضعيه في إطار. فقط لا تدعيهم يسمّونه شعوراً.",
          },
        ],
        question: {
          en: "What point is Hannah making about nurses and doctors?",
          ar: "ما الفكرة التي تطرحها هانا عن الممرّضات والأطباء؟",
          options: [
            { en: "Nurses make more mistakes than doctors", ar: "الممرّضات يخطئن أكثر من الأطباء" },
            { en: "Doctors should become nurses", ar: "على الأطباء أن يصبحوا ممرّضين" },
            { en: "Nurses do not like doctors", ar: "الممرّضات لا يحببن الأطباء" },
            {
              en: "The same observation is valued differently depending on who makes it",
              ar: "الملاحظة نفسها تُقدَّر بشكل مختلف بحسب من يقولها",
            },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "The Locked Drawer",
        titleAr: "الدرج المقفل",
        lines: [
          {
            en: "That evening Rachel went to Walsh's office to show him the notebook. He was not there, but his desk drawer was open.",
            ar: "في ذلك المساء ذهبت راشيل إلى مكتب والش لتريه الدفتر. لم يكن هناك، لكن درج مكتبه كان مفتوحاً.",
          },
          {
            en: "It was normally locked. Everyone knew it, and everyone assumed it held whisky.",
            ar: "كان مقفلاً عادةً. الجميع كانوا يعرفون ذلك، وكانوا يفترضون أن فيه ويسكي.",
          },
          {
            en: "Instead, it held a thick pile of paper, held together with a large black clip.",
            ar: "بدلاً من ذلك، كانت فيه كومة سميكة من الأوراق، مثبّتة بمشبك أسود كبير.",
          },
          {
            en: "They were his reports. Not the thirty-one sarcastic ones from the lunchroom, but forty others, careful and serious, that he had never sent.",
            ar: "كانت تقاريره. ليست التقارير الساخرة الواحد والثلاثين التي تُقرأ في غرفة الغداء، بل أربعون أخرى، دقيقة وجادّة، لم يرسلها قط.",
          },
          {
            en: "Each one described a case where he had agreed with Sage, but had checked anyway, and explained exactly why.",
            ar: "كل واحد منها كان يصف حالة وافق فيها سيج، لكنه تحقّق رغم ذلك، وشرح بالضبط لماذا.",
          },
          { en: "Six of the forty were children.", ar: "ستة من الأربعين كانوا أطفالاً." },
        ],
        question: {
          en: "What does the discovery in the drawer suggest about Walsh?",
          ar: "ماذا يوحي اكتشاف الدرج عن والش؟",
          options: [
            { en: "He secretly drinks at work", ar: "يشرب سراً في العمل" },
            { en: "He never really looked at Sage's results", ar: "لم ينظر حقاً إلى نتائج سيج قط" },
            {
              en: "He takes Sage more seriously than he pretends",
              ar: "يأخذ سيج بجدية أكثر مما يتظاهر",
            },
            { en: "He wants to work for Halden Health", ar: "يريد أن يعمل لدى هالدن هيلث" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Caught",
        titleAr: "ضُبطت",
        lines: [
          { who: "Walsh", en: "Found my whisky, then?", ar: "وجدتِ الويسكي إذن؟" },
          {
            en: "He was standing in the doorway. Rachel could not tell whether he was angry or relieved.",
            ar: "كان واقفاً عند الباب. لم تستطع راشيل أن تعرف إن كان غاضباً أم مرتاحاً.",
          },
          {
            who: "Rachel",
            en: "Why didn't you send these? They're the best thing anyone has written about Sage.",
            ar: "لماذا لم ترسل هذه؟ إنها أفضل ما كتبه أحد عن سيج.",
          },
          {
            who: "Walsh",
            en: "Because the rule only asks for reports when I disagree. Nobody asked what I noticed when I agreed.",
            ar: "لأن القاعدة لا تطلب تقارير إلا عندما أخالف. لم يسأل أحد عمّا لاحظته عندما وافقت.",
          },
          {
            who: "Walsh",
            en: "And frankly, I was afraid that if I sent them, someone would say the old man finally admitted the machine was useful.",
            ar: "وبصراحة، كنتُ أخاف أنني إذا أرسلتها، فسيقول أحدهم إن العجوز اعترف أخيراً بأن الآلة مفيدة.",
          },
          {
            en: "Rachel put Hannah's notebook next to his pile of paper. Neither of them spoke for a long time.",
            ar: "وضعت راشيل دفتر هانا بجانب كومة أوراقه. لم يتكلّم أيّ منهما وقتاً طويلاً.",
          },
        ],
        question: {
          en: "Why didn't Walsh send the forty reports?",
          ar: "لماذا لم يرسل والش التقارير الأربعين؟",
          options: [
            {
              en: "His pride, and because the rule did not require them",
              ar: "كبرياؤه، ولأن القاعدة لم تكن تطلبها",
            },
            { en: "He thought they were badly written", ar: "ظنّ أنها مكتوبة بشكل سيئ" },
            { en: "The company asked him not to", ar: "طلبت منه الشركة ألا يفعل" },
            { en: "He had lost the key to the drawer", ar: "أضاع مفتاح الدرج" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What do Hannah's notebook and Walsh's reports have in common?",
      ar: "ما المشترك بين دفتر هانا وتقارير والش؟",
      options: [
        { en: "Both were written for the company", ar: "كلاهما كُتب للشركة" },
        { en: "Both praise Sage without question", ar: "كلاهما يمدح سيج بلا نقاش" },
        { en: "Both are about adults only", ar: "كلاهما عن البالغين فقط" },
        {
          en: "Both are careful human observations that nobody had asked for",
          ar: "كلاهما ملاحظات بشرية دقيقة لم يطلبها أحد",
        },
      ],
      answer: 3,
    },
    words: [
      {
        word: "cabinet",
        sentence: "From the bottom drawer of a filing ___, behind boxes of bandages",
        hintAr: "خزانة.",
      },
      { word: "neat", sentence: "Inside, in ___ handwriting, were the dates", hintAr: "مرتّب." },
      {
        word: "brochure",
        sentence: "the company sent back a ___ about how accurate their software is.",
        hintAr: "كتيّب.",
      },
      { word: "clip", sentence: "held together with a large black ___.", hintAr: "مشبك." },
      {
        word: "relieved",
        sentence: "Rachel could not tell whether he was angry or ___.",
        hintAr: "مرتاح.",
      },
    ],
  },
  {
    slug: "the-fine-print",
    order: 37,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "The Fine Print",
    titleAr: "الأحرف الصغيرة",
    summary:
      "Rachel goes looking for the reason Sage underestimates children, and finds it on page eighty-four of a contract nobody read.",
    summaryAr:
      "تبحث راشيل عن سبب استخفاف سيج بحالات الأطفال، فتجده في الصفحة الرابعة والثمانين من عقد لم يقرأه أحد.",
    cast: { Rachel: "ash", Walsh: "calm-male", Marcus: "russ", Hannah: "zara" },
    sections: [
      {
        title: "Page Eighty-Four",
        titleAr: "الصفحة الرابعة والثمانون",
        lines: [
          {
            en: "The contract with Halden Health was one hundred and twelve pages long. The hospital's lawyers had read it. The doctors had not been invited to.",
            ar: "كان العقد مع هالدن هيلث من مئة واثنتي عشرة صفحة. قرأه محامو المستشفى. أما الأطباء فلم يُدعَوا إلى قراءته.",
          },
          {
            en: "Rachel read it on two night shifts, with a highlighter and a great deal of coffee.",
            ar: "قرأته راشيل خلال مناوبتين ليليتين، مع قلم تظليل وكثير من القهوة.",
          },
          {
            en: "On page eighty-four, in a footnote, she found it: Sage had been trained almost entirely on adults.",
            ar: "في الصفحة الرابعة والثمانين، في حاشية، وجدته: سيج تدرّب بالكامل تقريباً على بيانات البالغين.",
          },
          {
            en: "Patients under sixteen made up less than three percent of the data it had learned from.",
            ar: "المرضى دون السادسة عشرة كانوا أقل من ثلاثة بالمئة من البيانات التي تعلّم منها.",
          },
          {
            who: "Rachel",
            en: "Three percent. A child's appendix doesn't behave like an adult's. It hides, it moves, it waits.",
            ar: "ثلاثة بالمئة. الزائدة الدودية عند الطفل لا تتصرّف مثل زائدة البالغ. تختبئ، وتتنقّل، وتنتظر.",
          },
          {
            who: "Walsh",
            en: "So it wasn't wrong about Lily by accident. It was wrong by design.",
            ar: "إذن لم يخطئ في حالة ليلي بالصدفة. بل أخطأ بحكم تصميمه.",
          },
        ],
        question: {
          en: 'What does Walsh mean by "wrong by design"?',
          ar: 'ماذا يقصد والش بعبارة "أخطأ بحكم تصميمه"؟',
          options: [
            { en: "Someone programmed Sage to hurt children", ar: "برمج أحدهم سيج ليؤذي الأطفال" },
            {
              en: "The error came from how Sage was built and trained",
              ar: "نتج الخطأ عن طريقة بناء سيج وتدريبه",
            },
            { en: "Sage was designed by children", ar: "صمّم الأطفال سيج" },
            { en: "The design of the hospital was bad", ar: "كان تصميم المستشفى سيئاً" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Warning",
        titleAr: "التحذير",
        lines: [
          {
            en: 'There was more. In an appendix to the contract, Halden had written that Sage was "not validated for pediatric use".',
            ar: 'كان هناك المزيد. في ملحق العقد، كتبت هالدن أن سيج "غير معتمد للاستخدام مع الأطفال".',
          },
          {
            who: "Hannah",
            en: "So they told us. In a sentence nobody would ever read.",
            ar: "إذن أخبرونا. في جملة لن يقرأها أحد أبداً.",
          },
          {
            en: "Yet the software itself showed no warning when a child's details were entered. The box was green, exactly as it was for adults.",
            ar: "ومع ذلك، لم يكن البرنامج نفسه يُظهر أي تحذير عند إدخال بيانات طفل. كان المربع أخضر، تماماً كما في حالة البالغين.",
          },
          {
            who: "Walsh",
            en: "A warning that lives in a contract is not a warning. It's an alibi.",
            ar: "التحذير الذي يعيش في عقد ليس تحذيراً. إنه ذريعة.",
          },
          {
            en: "Rachel thought of the calm green box on the screen, and of how much she had wanted, that night, to believe it.",
            ar: "فكّرت راشيل في المربع الأخضر الهادئ على الشاشة، وفي كم كانت تريد، تلك الليلة، أن تصدّقه.",
          },
          {
            who: "Rachel",
            en: 'If the screen had said "not tested on children", I would never have sent her home.',
            ar: 'لو قالت الشاشة "لم يُختبر على الأطفال"، لما أرسلتها إلى البيت أبداً.',
          },
        ],
        question: {
          en: 'Why does Walsh call the contract warning "an alibi"?',
          ar: 'لماذا يسمّي والش تحذير العقد "ذريعة"؟',
          options: [
            { en: "It was written by the police", ar: "كتبته الشرطة" },
            { en: "It explains where Lily was that night", ar: "يشرح أين كانت ليلي تلك الليلة" },
            { en: "It warns doctors very clearly", ar: "يحذّر الأطباء بوضوح شديد" },
            {
              en: "It protects the company without actually warning anyone",
              ar: "يحمي الشركة دون أن يحذّر أحداً فعلياً",
            },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "Marcus Again",
        titleAr: "ماركوس مرة أخرى",
        lines: [
          {
            en: "When Rachel called Halden Health, Marcus answered on the first ring, as though he had been expecting her.",
            ar: "عندما اتصلت راشيل بهالدن هيلث، أجاب ماركوس من الرنّة الأولى، كأنه كان ينتظرها.",
          },
          {
            who: "Marcus",
            en: "Dr. Moore. I hope you're getting some rest.",
            ar: "الدكتورة مور. آمل أنكِ تحصلين على بعض الراحة.",
          },
          {
            who: "Rachel",
            en: "Page eighty-four, Mr. Bell. Three percent children. And a warning that never appears on the screen.",
            ar: "الصفحة الرابعة والثمانون يا سيد بيل. ثلاثة بالمئة أطفال. وتحذير لا يظهر على الشاشة أبداً.",
          },
          {
            en: "There was a pause so short that most people would have missed it. Rachel did not.",
            ar: "كانت هناك وقفة قصيرة جداً لدرجة أن معظم الناس كانوا سيفوّتونها. لكن راشيل لم تفوّتها.",
          },
          {
            who: "Marcus",
            en: "The hospital chose not to buy the pediatric package. That was their decision, not ours. I'd be careful who you blame.",
            ar: "المستشفى اختار ألا يشتري حزمة الأطفال. كان ذلك قراره، لا قرارنا. كنتُ لأحذر ممّن تلومين.",
          },
          {
            en: "Rachel put down the phone. Somewhere in the building, someone had saved money by not protecting children, and had never been told.",
            ar: "أغلقت راشيل الهاتف. في مكان ما في المبنى، وفّر أحدهم المال بعدم حماية الأطفال، ولم يُخبَر بذلك قط.",
          },
        ],
        question: {
          en: "What did Rachel notice in Marcus's pause?",
          ar: "ماذا لاحظت راشيل في وقفة ماركوس؟",
          options: [
            { en: "That the line was bad", ar: "أن الخط كان سيئاً" },
            { en: "That her question had caught him off guard", ar: "أن سؤالها فاجأه" },
            { en: "That he was eating", ar: "أنه كان يأكل" },
            { en: "That he agreed with her", ar: "أنه يوافقها" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Package",
        titleAr: "الحزمة",
        lines: [
          {
            en: "The next morning Walsh walked into the director's office without knocking, which was not unusual, and without shouting, which was.",
            ar: "في الصباح التالي دخل والش مكتب المديرة من دون أن يطرق الباب، وهذا لم يكن غريباً، ومن دون أن يصرخ، وهذا كان غريباً.",
          },
          {
            en: "He put three things on her desk: the contract, Hannah's notebook and his own forty reports.",
            ar: "وضع ثلاثة أشياء على مكتبها: العقد، ودفتر هانا، وتقاريره الأربعين.",
          },
          {
            who: "Walsh",
            en: "The children's package cost two hundred thousand dollars. You saved it. A twelve-year-old paid for it instead.",
            ar: "حزمة الأطفال كانت تكلّف مئتي ألف دولار. أنتِ وفّرتِها. وطفلة في الثانية عشرة دفعت الثمن بدلاً منكِ.",
          },
          {
            en: "The director did not argue. She read for twenty minutes in silence, then picked up the phone and cancelled her lunch.",
            ar: "لم تجادل المديرة. قرأت عشرين دقيقة في صمت، ثم رفعت الهاتف وألغت غداءها.",
          },
          {
            en: "By the afternoon, a hearing had been scheduled for the following Thursday. Halden Health had been invited to attend, and so had Rachel.",
            ar: "بحلول العصر، كان قد حُدّد موعد جلسة استماع يوم الخميس التالي. دُعيت هالدن هيلث إلى الحضور، وكذلك راشيل.",
          },
          {
            who: "Hannah",
            en: "A hearing. With lawyers. And all I wanted was someone to read my notebook.",
            ar: "جلسة استماع. مع محامين. وكل ما أردته هو أن يقرأ أحد دفتري.",
          },
        ],
        question: {
          en: "Why did the director cancel her lunch?",
          ar: "لماذا ألغت المديرة غداءها؟",
          options: [
            {
              en: "She was angry with Walsh for not knocking",
              ar: "كانت غاضبة من والش لأنه لم يطرق الباب",
            },
            { en: "She was not hungry after the coffee", ar: "لم تكن جائعة بعد القهوة" },
            {
              en: "She realised the situation was serious and needed action",
              ar: "أدركت أن الوضع خطير ويحتاج إلى تحرّك",
            },
            {
              en: "Marcus asked her to meet him instead",
              ar: "طلب منها ماركوس أن تقابله بدلاً من ذلك",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Who does this episode suggest is responsible for Lily's case?",
      ar: "من توحي هذه الحلقة بأنه مسؤول عن حالة ليلي؟",
      options: [
        {
          en: "Several people and decisions, not only Rachel",
          ar: "عدّة أشخاص وقرارات، لا راشيل وحدها",
        },
        { en: "Only Rachel", ar: "راشيل وحدها" },
        { en: "Only Hannah", ar: "هانا وحدها" },
        { en: "Nobody at all", ar: "لا أحد على الإطلاق" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "highlighter",
        sentence: "with a ___ and a great deal of coffee.",
        hintAr: "قلم تظليل.",
      },
      {
        word: "footnote",
        sentence: "On page eighty-four, in a ___, she found it",
        hintAr: "حاشية.",
      },
      { word: "alibi", sentence: "It's an ___.", hintAr: "ذريعة، حجّة غياب." },
      {
        word: "pause",
        sentence: "There was a ___ so short that most people would have missed it.",
        hintAr: "وقفة، توقّف قصير.",
      },
      {
        word: "hearing",
        sentence: "a ___ had been scheduled for the following Thursday.",
        hintAr: "جلسة استماع.",
      },
    ],
  },
  {
    slug: "page-twelve",
    order: 38,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "Page Twelve",
    titleAr: "الصفحة الثانية عشرة",
    summary:
      "The hearing. Halden Health has a clever lawyer, a careful slideshow and a copy of the one document Walsh never wanted anyone to read.",
    summaryAr:
      "جلسة الاستماع. لدى هالدن هيلث محامٍ ذكي، وعرض شرائح مُعدّ بعناية، ونسخة من الوثيقة الوحيدة التي لم يُرد والش أن يقرأها أحد.",
    cast: {
      Marcus: "russ",
      Walsh: "calm-male",
      Rachel: "ash",
      "Mrs. Chen": "autumn",
      Hannah: "zara",
    },
    sections: [
      {
        title: "The Room",
        titleAr: "القاعة",
        lines: [
          {
            en: "The hearing took place in a windowless room on the fourth floor, around a table that was far too long for the number of people who wanted to sit at it.",
            ar: "جرت جلسة الاستماع في قاعة بلا نوافذ في الطابق الرابع، حول طاولة أطول بكثير من عدد الناس الذين أرادوا الجلوس إليها.",
          },
          {
            en: "On one side sat the board, the director and two lawyers. On the other sat Rachel, Walsh, Hannah and, at the very end, Mrs. Chen.",
            ar: "على جانب جلس مجلس الإدارة والمديرة ومحاميان. وعلى الجانب الآخر جلست راشيل ووالش وهانا، وفي الطرف الأخير، السيدة تشن.",
          },
          {
            en: "Marcus Bell stood at the front with a remote control and forty-two slides. He had rehearsed them, and it showed.",
            ar: "وقف ماركوس بيل في المقدّمة ومعه جهاز تحكّم واثنتان وأربعون شريحة. كان قد تدرّب عليها، وكان ذلك واضحاً.",
          },
          {
            who: "Marcus",
            en: "Sage has reviewed nine thousand patients at Riverside since March. It has been right far more often than any single human being in this building.",
            ar: "راجع سيج تسعة آلاف مريض في ريفرسايد منذ مارس. وكان محقاً أكثر بكثير من أي إنسان واحد في هذا المبنى.",
          },
          { who: "Hannah", en: "Except with children.", ar: "إلا مع الأطفال." },
          {
            en: "Marcus smiled at her the way a teacher smiles at a student who has interrupted with the wrong answer.",
            ar: "ابتسم لها ماركوس كما يبتسم معلّم لطالب قاطعه بإجابة خاطئة.",
          },
        ],
        question: {
          en: "What does Marcus's smile at Hannah suggest?",
          ar: "ماذا توحي ابتسامة ماركوس لهانا؟",
          options: [
            { en: "He agrees with her completely", ar: "يوافقها تماماً" },
            { en: "He doesn't take her seriously", ar: "لا يأخذها على محمل الجد" },
            { en: "He wants to hire her", ar: "يريد أن يوظّفها" },
            { en: "He is a former teacher", ar: "كان معلّماً في السابق" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "Page Twelve",
        titleAr: "الصفحة الثانية عشرة",
        lines: [
          {
            who: "Marcus",
            en: "We've heard a lot about Sage's mistakes. I'd like to talk, for a moment, about human ones.",
            ar: "سمعنا الكثير عن أخطاء سيج. أودّ أن أتحدّث للحظة عن أخطاء البشر.",
          },
          {
            en: "He nodded to an assistant, who placed a copy of Walsh's forty unsent reports in front of every member of the board.",
            ar: "أومأ إلى مساعد، فوضع نسخة من تقارير والش الأربعين غير المرسلة أمام كل عضو في المجلس.",
          },
          {
            who: "Marcus",
            en: "The director kindly shared these with us. If the board would please turn to page twelve.",
            ar: "المديرة تفضّلت بمشاركتها معنا. لو تكرّم المجلس بالانتقال إلى الصفحة الثانية عشرة.",
          },
          {
            en: "Walsh closed his eyes. He knew page twelve by heart.",
            ar: "أغمض والش عينيه. كان يحفظ تلك الصفحة عن ظهر قلب.",
          },
          {
            en: "It described a woman with a sore leg whom Walsh had been about to send home. Sage had flagged a blood clot. Sage had been right.",
            ar: "كانت تصف امرأة تتألّم من ساقها كان والش على وشك إرسالها إلى البيت. نبّه سيج إلى جلطة دموية. وكان سيج محقاً.",
          },
          {
            en: 'At the bottom, in Walsh\'s own handwriting: "The machine saw what I did not. I am grateful, and slightly embarrassed."',
            ar: 'في الأسفل، بخط والش نفسه: "رأت الآلة ما لم أره. أنا ممتنّ، ومحرج قليلاً."',
          },
        ],
        question: {
          en: "Why did Walsh close his eyes?",
          ar: "لماذا أغمض والش عينيه؟",
          options: [
            {
              en: "He knew which private mistake was about to be shown",
              ar: "كان يعرف أيّ خطأ خاص به سيُعرض",
            },
            { en: "He was falling asleep", ar: "كان يغفو" },
            { en: "The light was too bright", ar: "كان الضوء ساطعاً جداً" },
            { en: "He was praying for Lily", ar: "كان يدعو لليلي" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Walsh Stands Up",
        titleAr: "والش ينهض",
        lines: [
          {
            who: "Marcus",
            en: "Even Dr. Walsh, Sage's fiercest critic, admits the machine sees better than he does.",
            ar: "حتى الدكتور والش، أشدّ منتقدي سيج، يعترف بأن الآلة ترى أفضل منه.",
          },
          {
            en: "Every head turned to Walsh. Rachel expected anger. Instead he stood up slowly, holding his own copy.",
            ar: "التفتت كل الرؤوس إلى والش. توقّعت راشيل الغضب. لكنه بدلاً من ذلك نهض ببطء، ممسكاً نسخته.",
          },
          {
            who: "Walsh",
            en: "I wrote that, and I meant it. Sage caught my mistake. I'm not ashamed of page twelve. It's the most honest page in this room.",
            ar: "كتبتُ ذلك، وكنتُ أعنيه. سيج ضبط خطئي. لستُ خجلاً من الصفحة الثانية عشرة. إنها أصدق صفحة في هذه القاعة.",
          },
          {
            who: "Walsh",
            en: "But turn to page thirty. There, I caught Sage's mistake with a child. The machine checked me, and I checked the machine.",
            ar: "لكن انتقلوا إلى الصفحة الثلاثين. هناك، ضبطتُ خطأ سيج مع طفل. الآلة راجعتني، وأنا راجعتُ الآلة.",
          },
          {
            who: "Walsh",
            en: "The question was never who is smarter. It's whether anybody is allowed to check the other, and whether anyone is told what the machine cannot do.",
            ar: "لم يكن السؤال يوماً من الأذكى. بل هل يُسمح لأحد بأن يراجع الآخر، وهل يُخبَر أحد بما لا تستطيع الآلة فعله.",
          },
          {
            en: "Marcus clicked to his next slide, but nobody was looking at it anymore.",
            ar: "انتقل ماركوس بالنقر إلى الشريحة التالية، لكن لم يعد أحد ينظر إليها.",
          },
        ],
        question: {
          en: "How does Walsh turn Marcus's argument around?",
          ar: "كيف يقلب والش حجّة ماركوس؟",
          options: [
            {
              en: "By denying that he wrote page twelve",
              ar: "بإنكار أنه كتب الصفحة الثانية عشرة",
            },
            { en: "By attacking Marcus personally", ar: "بمهاجمة ماركوس شخصياً" },
            { en: "By leaving the room", ar: "بمغادرة القاعة" },
            {
              en: "By showing that checking works in both directions",
              ar: "بإظهار أن المراجعة تعمل في الاتجاهين",
            },
          ],
          answer: 3,
          evidence: 4,
        },
      },
      {
        title: "Two Statements",
        titleAr: "بيانان",
        lines: [
          {
            en: "Then Mrs. Chen raised her hand, as if she were in a classroom, and the room went quiet.",
            ar: "ثم رفعت السيدة تشن يدها، كأنها في صفّ دراسي، فساد الصمت في القاعة.",
          },
          {
            who: "Mrs. Chen",
            en: "I don't care who is cleverer, the doctor or the computer. I want the next mother to see on the screen what nobody told me.",
            ar: "لا يهمّني من الأذكى، الطبيب أم الكمبيوتر. أريد أن ترى الأم التالية على الشاشة ما لم يخبرني به أحد.",
          },
          {
            en: "Rachel took Marcus's statement out of her bag. It was still unsigned. She laid it flat on the table and put a second page beside it.",
            ar: "أخرجت راشيل بيان ماركوس من حقيبتها. كان ما يزال غير موقّع. وضعته مسطّحاً على الطاولة ووضعت بجانبه صفحة ثانية.",
          },
          {
            who: "Rachel",
            en: "This is my statement. I sent Lily home. I was tired, the box was green, and agreeing was easier than thinking. That part is mine.",
            ar: "هذا بياني. أرسلتُ ليلي إلى البيت. كنتُ متعبة، والمربع كان أخضر، والموافقة كانت أسهل من التفكير. هذا الجزء يقع عليّ.",
          },
          {
            who: "Rachel",
            en: "But a safe system should never make the wrong choice the easiest one. This one did, and somebody knew.",
            ar: "لكن النظام الآمن يجب ألا يجعل الخيار الخاطئ هو الأسهل أبداً. هذا النظام فعل ذلك، وكان هناك من يعرف.",
          },
          {
            en: "The director looked at the two pages for a long time. Then she turned to Marcus and asked him how much the children's package cost now.",
            ar: "نظرت المديرة إلى الصفحتين وقتاً طويلاً. ثم التفتت إلى ماركوس وسألته كم تكلّف حزمة الأطفال الآن.",
          },
        ],
        question: {
          en: "Why is Rachel's statement powerful?",
          ar: "لماذا كان بيان راشيل مؤثّراً؟",
          options: [
            { en: "She blames Walsh for everything", ar: "تلوم والش على كل شيء" },
            { en: "She asks the company for money", ar: "تطلب مالاً من الشركة" },
            {
              en: "She admits her own fault and still exposes the system's flaw",
              ar: "تعترف بخطئها وتكشف مع ذلك عيب النظام",
            },
            {
              en: "She says Sage should be switched off forever",
              ar: "تقول إن سيج يجب أن يُطفأ إلى الأبد",
            },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What changes in the hearing room?",
      ar: "ما الذي يتغيّر في قاعة الاستماع؟",
      options: [
        {
          en: "Marcus convinces everyone that Rachel alone is to blame",
          ar: "ماركوس يقنع الجميع بأن راشيل وحدها الملومة",
        },
        { en: "The board decides to fire Walsh", ar: "يقرّر المجلس طرد والش" },
        {
          en: "The focus moves from blaming one person to fixing the system",
          ar: "ينتقل التركيز من لوم شخص واحد إلى إصلاح النظام",
        },
        { en: "Mrs. Chen leaves without speaking", ar: "تغادر السيدة تشن دون أن تتكلّم" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "slides",
        sentence: "with a remote control and forty-two ___.",
        hintAr: "شرائح عرض.",
      },
      {
        word: "rehearsed",
        sentence: "He had ___ them, and it showed.",
        hintAr: "تدرّب على، أجرى بروفة.",
      },
      { word: "clot", sentence: "Sage had flagged a blood ___.", hintAr: "جلطة." },
      { word: "grateful", sentence: "I am ___, and slightly embarrassed.", hintAr: "ممتنّ." },
      { word: "unsigned", sentence: "It was still ___.", hintAr: "غير موقَّع." },
    ],
  },
  {
    slug: "recommend-coffee",
    order: 39,
    level: "B2",
    tone: "inspiring",
    icon: "coffee",
    title: "Recommend: Coffee",
    titleAr: "توصية: قهوة",
    summary:
      "The board decides, Lily goes home, and Walsh finally asks Sage for a second opinion about himself. The last episode.",
    summaryAr:
      "يقرّر المجلس، وتعود ليلي إلى البيت، ويطلب والش أخيراً من سيج رأياً ثانياً في نفسه. الحلقة الأخيرة.",
    cast: {
      Walsh: "calm-male",
      Rachel: "ash",
      Hannah: "zara",
      Marcus: "russ",
      "Mrs. Chen": "autumn",
    },
    sections: [
      {
        title: "The Decision",
        titleAr: "القرار",
        lines: [
          {
            en: "Two weeks later, the board voted to keep Sage, but on three conditions that Rachel, Walsh and Hannah had written together over four long evenings.",
            ar: "بعد أسبوعين، صوّت المجلس على إبقاء سيج، لكن بثلاثة شروط كتبتها راشيل ووالش وهانا معاً خلال أربع أمسيات طويلة.",
          },
          {
            en: "First: whenever a patient is under sixteen, a red line appears across the top of the screen, saying exactly what Sage was not trained to do.",
            ar: "أولاً: كلما كان المريض دون السادسة عشرة، يظهر خط أحمر أعلى الشاشة، يقول بالضبط ما لم يُدرَّب سيج على فعله.",
          },
          {
            en: "Second: every decision records both opinions, the machine's and the human's, side by side. Not only the disagreements. All of them.",
            ar: "ثانياً: كل قرار يسجّل الرأيين، رأي الآلة ورأي الإنسان، جنباً إلى جنب. ليس الاختلافات فقط. بل كلها.",
          },
          {
            en: "Third: any nurse can flag a case for a second look, and that flag counts exactly as much as a doctor's.",
            ar: "ثالثاً: تستطيع أي ممرّضة أن تضع علامة على حالة لتُراجَع مرة ثانية، وتلك العلامة تُحتسب تماماً مثل علامة الطبيب.",
          },
          {
            who: "Hannah",
            en: "So my notebook is now hospital policy. I should have bought a nicer one.",
            ar: "إذن صار دفتري سياسة المستشفى. كان عليّ أن أشتري دفتراً أجمل.",
          },
          {
            who: "Walsh",
            en: "Keep the cat. The cat has earned it.",
            ar: "احتفظي بالقطة. القطة تستحق ذلك.",
          },
        ],
        question: {
          en: "What is the main idea behind the second condition?",
          ar: "ما الفكرة الأساسية وراء الشرط الثاني؟",
          options: [
            { en: "Doctors must always obey Sage", ar: "يجب أن يطيع الأطباء سيج دائماً" },
            {
              en: "Disagreeing should no longer be punished with extra work",
              ar: "يجب ألا تُعاقَب المخالفة بعمل إضافي بعد الآن",
            },
            { en: "Only nurses can use Sage", ar: "الممرّضات وحدهن يستطعن استعمال سيج" },
            { en: "Sage must be switched off at night", ar: "يجب إطفاء سيج في الليل" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Halden",
        titleAr: "هالدن",
        lines: [
          {
            en: "Halden Health agreed to install the children's package for free and to retrain Sage on data from four children's hospitals.",
            ar: "وافقت هالدن هيلث على تركيب حزمة الأطفال مجاناً وإعادة تدريب سيج على بيانات من أربعة مستشفيات للأطفال.",
          },
          {
            en: "Officially, it was a gesture of goodwill. Unofficially, it was considerably cheaper than a court case.",
            ar: "رسمياً، كانت لفتة حسن نية. أما بشكل غير رسمي، فكانت أرخص بكثير من قضية في المحكمة.",
          },
          {
            en: "On his last visit, Marcus found Rachel in the cafeteria again. This time he brought only one coffee, and it was for her.",
            ar: "في زيارته الأخيرة، وجد ماركوس راشيل في الكافتيريا مرة أخرى. هذه المرة أحضر قهوة واحدة فقط، وكانت لها.",
          },
          {
            who: "Marcus",
            en: "Off the record, Dr. Moore? I'm glad you didn't sign. I have a daughter. She's nine.",
            ar: "بعيداً عن التسجيل يا دكتورة مور؟ أنا سعيد لأنكِ لم توقّعي. عندي ابنة. عمرها تسع سنوات.",
          },
          {
            who: "Rachel",
            en: "Then make sure the red line is very easy to read, Mr. Bell.",
            ar: "إذن تأكّد أن الخط الأحمر سهل القراءة جداً يا سيد بيل.",
          },
          {
            en: "He nodded, and for once he had nothing clever to say.",
            ar: "أومأ برأسه، ولأول مرة لم يكن عنده ما يقوله من كلام ذكي.",
          },
        ],
        question: {
          en: "Why does Marcus mention his daughter?",
          ar: "لماذا يذكر ماركوس ابنته؟",
          options: [
            { en: "To ask Rachel to be her doctor", ar: "ليطلب من راشيل أن تكون طبيبتها" },
            { en: "To change the subject from Sage", ar: "ليغيّر الموضوع بعيداً عن سيج" },
            {
              en: "To show that, as a parent, he understands why she refused",
              ar: "ليُظهر أنه، كأب، يفهم لماذا رفضت",
            },
            {
              en: "Because his daughter uses Sage at school",
              ar: "لأن ابنته تستعمل سيج في المدرسة",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Lily Goes Home",
        titleAr: "ليلي تعود إلى البيت",
        lines: [
          {
            en: "On a bright Saturday in May, Lily walked out of the children's ward on her own feet, holding a balloon shaped like a cat.",
            ar: "في يوم سبت مشمس من شهر مايو، خرجت ليلي من جناح الأطفال على قدميها، تمسك بالوناً على شكل قطة.",
          },
          {
            en: 'Before she left, she asked to see "the computer that got it wrong". Hannah showed her the screen, and the new red line.',
            ar: 'قبل أن تغادر، طلبت أن ترى "الكمبيوتر الذي أخطأ". فأرتها هانا الشاشة، والخط الأحمر الجديد.',
          },
          {
            who: "Mrs. Chen",
            en: "That line is for you, sweetheart. For all the kids after you.",
            ar: "هذا الخط من أجلكِ يا حبيبتي. من أجل كل الأطفال الذين سيأتون بعدكِ.",
          },
          {
            en: 'Lily studied it seriously, then typed a short message underneath with one finger: "Be more careful with kids. From Lily."',
            ar: 'تأمّلته ليلي بجدية، ثم كتبت تحته بإصبع واحدة رسالة قصيرة: "كن أكثر حذراً مع الأطفال. من ليلي."',
          },
          {
            en: "Hannah did not delete it. As far as anyone knows, it is still there.",
            ar: "لم تحذفها هانا. وعلى حدّ علم الجميع، ما زالت هناك.",
          },
          {
            who: "Rachel",
            en: "Goodbye, Lily. Please don't ever come back. I mean that in the nicest possible way.",
            ar: "مع السلامة يا ليلي. أرجوكِ لا تعودي أبداً. أعني ذلك بألطف طريقة ممكنة.",
          },
        ],
        question: {
          en: 'What does Rachel mean by "Please don\'t ever come back"?',
          ar: 'ماذا تقصد راشيل بعبارة "أرجوكِ لا تعودي أبداً"؟',
          options: [
            {
              en: "She hopes Lily stays healthy and never needs the hospital",
              ar: "تتمنّى أن تبقى ليلي بصحة جيدة وألا تحتاج المستشفى أبداً",
            },
            { en: "She does not like Lily", ar: "لا تحبّ ليلي" },
            { en: "She is leaving the hospital herself", ar: "هي نفسها ستغادر المستشفى" },
            { en: "Lily was rude to the nurses", ar: "كانت ليلي فظّة مع الممرّضات" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "A Second Opinion",
        titleAr: "رأي ثانٍ",
        lines: [
          {
            en: "That night, at the end of a fourteen-hour shift, Walsh sat down at Sage's screen and, to Rachel's astonishment, typed in his own symptoms.",
            ar: "في تلك الليلة، في نهاية مناوبة من أربع عشرة ساعة، جلس والش أمام شاشة سيج، ولدهشة راشيل، أدخل أعراضه هو.",
          },
          {
            en: '"Male, sixty-one. Aching back. Irritable. Has not slept properly since March." Sage thought about it for two seconds.',
            ar: '"ذكر، واحد وستون عاماً. ألم في الظهر. سريع الانفعال. لم ينم جيداً منذ مارس." فكّر سيج في الأمر ثانيتين.',
          },
          {
            en: '"Probable exhaustion. Recommend: rest, and a vacation of at least two weeks."',
            ar: '"إرهاق محتمل. يُنصح: بالراحة، وبإجازة لا تقلّ عن أسبوعين."',
          },
          {
            who: "Walsh",
            en: "Hm. I'd like a second opinion. Dr. Moore?",
            ar: "همم. أودّ رأياً ثانياً. دكتورة مور؟",
          },
          {
            who: "Rachel",
            en: "I agree with the machine. But first, coffee. Two coffees. And you can write me a report about it.",
            ar: "أوافق الآلة. لكن أولاً، قهوة. قهوتان. ويمكنك أن تكتب لي تقريراً عن ذلك.",
          },
          {
            en: "Walsh laughed, a real laugh, the first in months. On the screen, side by side, the two opinions waited patiently to be recorded.",
            ar: "ضحك والش، ضحكة حقيقية، الأولى منذ أشهر. وعلى الشاشة، جنباً إلى جنب، انتظر الرأيان بصبر أن يُسجَّلا.",
          },
        ],
        question: {
          en: "Why is it significant that Walsh asks Sage about himself?",
          ar: "لماذا من المهم أن يسأل والش سيج عن نفسه؟",
          options: [
            { en: "It shows that he is seriously ill", ar: "يُظهر أنه مريض بشدة" },
            {
              en: "It shows that he wants to retire tomorrow",
              ar: "يُظهر أنه يريد أن يتقاعد غداً",
            },
            { en: "It proves that Sage is always right", ar: "يثبت أن سيج محق دائماً" },
            {
              en: "It shows he has accepted the machine as a colleague, not a rival",
              ar: "يُظهر أنه تقبّل الآلة زميلاً لا منافساً",
            },
          ],
          answer: 3,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What is the series' final message about doctors and machines?",
      ar: "ما الرسالة الأخيرة للمسلسل عن الأطباء والآلات؟",
      options: [
        { en: "Machines should replace doctors", ar: "يجب أن تحلّ الآلات محلّ الأطباء" },
        {
          en: "They work best when each checks the other honestly",
          ar: "يعملان بأفضل شكل حين يراجع كل منهما الآخر بصدق",
        },
        { en: "Doctors should never use computers", ar: "يجب ألا يستعمل الأطباء الحواسيب أبداً" },
        { en: "Only nurses can be trusted", ar: "لا يمكن الوثوق إلا بالممرّضات" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "conditions",
        sentence: "but on three ___ that Rachel, Walsh and Hannah had written together",
        hintAr: "شروط.",
      },
      { word: "goodwill", sentence: "Officially, it was a gesture of ___.", hintAr: "حسن النية." },
      { word: "balloon", sentence: "holding a ___ shaped like a cat.", hintAr: "بالون." },
      {
        word: "astonishment",
        sentence: "to Rachel's ___, typed in his own symptoms.",
        hintAr: "دهشة.",
      },
      { word: "irritable", sentence: "Aching back. ___.", hintAr: "سريع الانفعال." },
    ],
  },
];

export const SECOND_OPINION_EXAMS: Record<string, PassageExamSeed> = {
  "the-new-colleague": [
    q(
      "How long had Walsh run the department?",
      "منذ متى يدير والش القسم؟",
      2,
      ["Six years", "ست سنوات"],
      ["Four years", "أربع سنوات"],
      ["Nineteen years", "تسعة عشر عاماً"],
      ["Thirty-four years", "أربعة وثلاثين عاماً"],
    ),
    tf(
      "Walsh examined Mr. Duffy for a long time before deciding.",
      "فحص والش السيد دافي وقتاً طويلاً قبل أن يقرّر.",
      false,
    ),
    q(
      "What does the hospital's spending on Sage suggest about its priorities?",
      "ماذا يوحي إنفاق المستشفى على سيج عن أولوياته؟",
      0,
      [
        "It prefers new technology to basic needs like beds",
        "يفضّل التكنولوجيا الجديدة على الاحتياجات الأساسية كالأسرّة",
      ],
      ["It has more money than it needs", "عنده مال أكثر مما يحتاج"],
      ["It cares mostly about its doctors", "يهتم بأطبائه قبل كل شيء"],
      ["It wants to replace all the nurses", "يريد أن يستبدل كل الممرّضات"],
    ),
    tf("Mr. Duffy thanked Sage with a card.", "شكر السيد دافي سيج ببطاقة.", true),
    q(
      'What does Hannah\'s comment about "homework" express?',
      'ماذا يعبّر تعليق هانا عن "الواجب المنزلي"؟',
      3,
      ["Excitement about the new rule", "حماسة للقاعدة الجديدة"],
      ["A wish to go back to school", "رغبة في العودة إلى المدرسة"],
      ["Anger at Mr. Duffy", "غضب من السيد دافي"],
      [
        "Dry humor about doctors losing power to a machine",
        "سخرية جافة من فقدان الأطباء سلطتهم لصالح آلة",
      ],
    ),
  ],
  "low-risk": [
    q(
      "How many reports had Walsh written in three weeks?",
      "كم تقريراً كتب والش في ثلاثة أسابيع؟",
      1,
      ["Twelve", "اثني عشر"],
      ["Thirty-one", "واحداً وثلاثين"],
      ["Two", "اثنين"],
      ["Twenty", "عشرين"],
    ),
    tf("Walsh stayed with Lily until Rachel decided.", "بقي والش مع ليلي حتى قرّرت راشيل.", false),
    q(
      "What did Walsh notice when he pressed Lily's stomach?",
      "ماذا لاحظ والش عندما ضغط على بطن ليلي؟",
      2,
      ["She screamed loudly", "صرخت بصوت عالٍ"],
      ["She laughed", "ضحكت"],
      ["She stopped breathing for a moment", "توقّفت عن التنفّس للحظة"],
      ["She fell asleep", "نامت"],
    ),
    tf(
      "Rachel did not write a report about Lily that night.",
      "لم تكتب راشيل تقريراً عن ليلي تلك الليلة.",
      true,
    ),
    q(
      'What does Hannah\'s face "saying everything" imply?',
      'ماذا يعني أن وجه هانا "قال كل شيء"؟',
      3,
      ["Hannah was angry with Rachel for sleeping", "كانت هانا غاضبة من راشيل لأنها نامت"],
      ["Hannah had good news", "كان عند هانا خبر سار"],
      ["Hannah was too tired to speak", "كانت هانا متعبة جداً فلم تتكلم"],
      ["Rachel understood the bad news before she heard it", "فهمت راشيل الخبر السيئ قبل أن تسمعه"],
    ),
  ],
  "a-simple-statement": [
    q(
      "How long will Lily need in intensive care?",
      "كم ستحتاج ليلي في العناية المركّزة؟",
      0,
      ["At least ten days", "عشرة أيام على الأقل"],
      ["One night", "ليلة واحدة"],
      ["Three years", "ثلاث سنوات"],
      ["Two hours", "ساعتين"],
    ),
    tf(
      "Marcus asked about Lily before talking about the statement.",
      "سأل ماركوس عن ليلي قبل أن يتحدّث عن البيان.",
      true,
    ),
    q(
      "What does Marcus's phrase \"low risk isn't no risk\" do?",
      'ماذا تفعل عبارة ماركوس "الخطر المنخفض ليس انعدام الخطر"؟',
      2,
      ["It proves that Sage was wrong", "تثبت أن سيج كان مخطئاً"],
      ["It comforts Mrs. Chen", "تواسي السيدة تشن"],
      [
        "It protects Sage by putting responsibility on the doctor",
        "تحمي سيج بإلقاء المسؤولية على الطبيب",
      ],
      ["It explains how the surgery went", "تشرح كيف جرت العملية"],
    ),
    tf(
      "Walsh told Rachel to sign the statement quickly.",
      "طلب والش من راشيل أن توقّع البيان بسرعة.",
      false,
    ),
    q(
      'Why does Walsh say "That part is mine"?',
      'لماذا يقول والش "هذا الجزء يقع عليّ"؟',
      3,
      ["He wants credit for saving Lily", "يريد الفضل في إنقاذ ليلي"],
      ["He caused the car accident", "هو من تسبّب في حادث السيارة"],
      ["He wrote Marcus's statement", "هو من كتب بيان ماركوس"],
      [
        "He left without making sure his advice was followed",
        "غادر من دون أن يتأكّد أن نصيحته اتُّبعت",
      ],
    ),
  ],
  "what-the-nurses-saw": [
    q(
      "How many children were in Hannah's notebook?",
      "كم طفلاً كان في دفتر هانا؟",
      1,
      ["Six", "ستة"],
      ["Eleven", "أحد عشر"],
      ["Forty", "أربعون"],
      ["Thirty-one", "واحد وثلاثون"],
    ),
    tf(
      "Hannah had never told the company about the problem.",
      "لم تخبر هانا الشركة بالمشكلة قط.",
      false,
    ),
    q(
      "Why had nobody noticed the pattern before?",
      "لماذا لم يلاحظ أحد النمط من قبل؟",
      2,
      ["Sage hid the cases", "أخفى سيج الحالات"],
      ["The children were all fine", "كان الأطفال كلهم بخير"],
      ["Nobody had looked at the cases together", "لم ينظر أحد إلى الحالات مجتمعة"],
      ["The director had lost the files", "أضاعت المديرة الملفات"],
    ),
    tf(
      "Everyone thought Walsh kept whisky in his drawer.",
      "ظنّ الجميع أن والش يحتفظ بالويسكي في درجه.",
      true,
    ),
    q(
      "What was Walsh afraid people would say?",
      "ماذا كان والش يخاف أن يقول الناس؟",
      0,
      ["That he had finally admitted the machine was useful", "أنه اعترف أخيراً بأن الآلة مفيدة"],
      ["That he was too young to lead", "أنه أصغر من أن يقود"],
      ["That he drank at work", "أنه يشرب في العمل"],
      ["That he had copied Hannah's notebook", "أنه نسخ دفتر هانا"],
    ),
  ],
  "the-fine-print": [
    q(
      "How long was the contract?",
      "كم صفحة كان العقد؟",
      3,
      ["Eighty-four pages", "أربعاً وثمانين صفحة"],
      ["Three pages", "ثلاث صفحات"],
      ["Forty pages", "أربعين صفحة"],
      ["One hundred and twelve pages", "مئة واثنتي عشرة صفحة"],
    ),
    tf(
      "The software showed a special warning for children.",
      "كان البرنامج يُظهر تحذيراً خاصاً للأطفال.",
      false,
    ),
    q(
      "According to Marcus, who decided not to buy the children's package?",
      "بحسب ماركوس، من قرّر عدم شراء حزمة الأطفال؟",
      1,
      ["Dr. Walsh", "الدكتور والش"],
      ["The hospital", "المستشفى"],
      ["Hannah", "هانا"],
      ["Mrs. Chen", "السيدة تشن"],
    ),
    tf("Walsh did not shout in the director's office.", "لم يصرخ والش في مكتب المديرة.", true),
    q(
      "What does Hannah's last line suggest?",
      "ماذا يوحي سطر هانا الأخير؟",
      0,
      ["A small, honest action has grown into something huge", "فعل صغير وصادق تحوّل إلى شيء ضخم"],
      ["She is happy to meet the lawyers", "هي سعيدة بلقاء المحامين"],
      ["She regrets writing the notebook", "تندم على كتابة الدفتر"],
      ["She wants to become a lawyer", "تريد أن تصبح محامية"],
    ),
  ],
  "page-twelve": [
    q(
      "How many patients had Sage reviewed since March?",
      "كم مريضاً راجع سيج منذ مارس؟",
      2,
      ["Forty-two", "اثنين وأربعين"],
      ["Forty", "أربعين"],
      ["Nine thousand", "تسعة آلاف"],
      ["Twelve", "اثني عشر"],
    ),
    tf(
      "Marcus got Walsh's reports from the director.",
      "حصل ماركوس على تقارير والش من المديرة.",
      true,
    ),
    q(
      "What does page thirty describe?",
      "ماذا تصف الصفحة الثلاثون؟",
      0,
      [
        "A case where Walsh caught Sage's mistake with a child",
        "حالة ضبط فيها والش خطأ سيج مع طفل",
      ],
      ["A woman with a blood clot", "امرأة مصابة بجلطة دموية"],
      ["Lily's surgery", "عملية ليلي الجراحية"],
      ["The price of Sage", "سعر سيج"],
    ),
    tf("Rachel finally signed Marcus's statement.", "وقّعت راشيل أخيراً بيان ماركوس.", false),
    q(
      "What does the director's final question suggest?",
      "ماذا يوحي سؤال المديرة الأخير؟",
      1,
      ["She wants to cancel the contract immediately", "تريد أن تلغي العقد فوراً"],
      ["She is ready to fix what the hospital got wrong", "هي مستعدّة لإصلاح ما أخطأ فيه المستشفى"],
      ["She wants to buy Marcus a coffee", "تريد أن تشتري لماركوس قهوة"],
      ["She thinks Sage is too cheap", "تظن أن سيج رخيص جداً"],
    ),
  ],
  "recommend-coffee": [
    q(
      "How many conditions did the board set?",
      "كم شرطاً وضع المجلس؟",
      3,
      ["Two", "اثنين"],
      ["Four", "أربعة"],
      ["Sixteen", "ستة عشر"],
      ["Three", "ثلاثة"],
    ),
    tf(
      "Halden Health charged the hospital for the children's package.",
      "تقاضت هالدن هيلث من المستشفى ثمن حزمة الأطفال.",
      false,
    ),
    q(
      "What did Lily type under the red line?",
      "ماذا كتبت ليلي تحت الخط الأحمر؟",
      2,
      ["Thank you, Sage", "شكراً يا سيج"],
      ["I'm never coming back", "لن أعود أبداً"],
      ["Be more careful with kids", "كن أكثر حذراً مع الأطفال"],
      ["My name is Lily", "اسمي ليلي"],
    ),
    tf("Rachel agreed with Sage's advice for Walsh.", "وافقت راشيل على نصيحة سيج لوالش.", true),
    q(
      'What does the "unofficial" reason for Halden\'s offer reveal?',
      'ماذا يكشف السبب "غير الرسمي" لعرض هالدن؟',
      0,
      [
        "The company acted mainly to avoid a costly court case",
        "تصرّفت الشركة أساساً لتتجنّب قضية مكلفة في المحكمة",
      ],
      ["The company loves children's hospitals", "الشركة تحبّ مستشفيات الأطفال"],
      ["Marcus paid for it himself", "دفع ماركوس الثمن بنفسه"],
      ["The hospital had too much money", "كان عند المستشفى مال كثير جداً"],
    ),
  ],
};
