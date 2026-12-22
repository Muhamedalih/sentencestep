import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fifth B2 series: "Box 212", seven episodes about a bank robbery in which nothing is stolen (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const BOX_212_EPISODES: PassageSeed[] = [
  {
    slug: "ten-oh-four",
    order: 40,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "The Polite Robber",
    titleAr: "اللص المهذّب",
    summary:
      "A man in a perfect grey suit robs a bank and asks for nothing that a robber should want.",
    summaryAr: "رجل ببدلة رمادية مثالية يسطو على بنك ولا يطلب شيئاً مما يريده اللصوص عادةً.",
    cast: { Stranger: "david", Olivia: "ash", Briggs: "calm-male", Helen: "zara", Harlan: "russ" },
    sections: [
      {
        title: "A Courteous Robbery",
        titleAr: "سطو مهذّب",
        lines: [
          {
            en: "At 10:04 on a Thursday, an elderly man in an immaculate grey suit walked into Harlan's Bank and removed his hat.",
            ar: "في الساعة 10:04 من يوم خميس، دخل رجل مسنّ ببدلة رمادية لا تشوبها شائبة إلى بنك هارلان وخلع قبعته.",
          },
          {
            who: "Stranger",
            en: "Good morning. I'm afraid this is a robbery. Please don't be alarmed.",
            ar: "صباح الخير. يؤسفني أن هذا سطو. أرجو ألا تفزعوا.",
          },
          {
            en: "He was holding a black pistol rather awkwardly, the way other people hold a wet umbrella.",
            ar: "كان يمسك مسدساً أسود بشكل مرتبك، كما يمسك الناس مظلة مبلّلة.",
          },
          {
            who: "Olivia",
            en: "Do you want me to put the money in a bag, sir?",
            ar: "هل تريد أن أضع المال في كيس يا سيدي؟",
          },
          {
            who: "Stranger",
            en: "Good heavens, no. I'd like you to lock the doors and then have a seat.",
            ar: "يا إلهي، لا. أودّ أن تقفلي الأبواب ثم تتفضّلي بالجلوس.",
          },
        ],
        question: {
          en: "What was unusual about the robber's behaviour?",
          ar: "ما الغريب في سلوك اللص؟",
          options: [
            { en: "He threatened to shoot the teller", ar: "هدّد بإطلاق النار على موظفة الصندوق" },
            { en: "He was polite and refused the money", ar: "كان مهذّباً ورفض المال" },
            { en: "He hid his face behind a mask", ar: "أخفى وجهه خلف قناع" },
            { en: "He ran away after four minutes", ar: "هرب بعد أربع دقائق" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "The Negotiator",
        titleAr: "المفاوِضة",
        lines: [
          {
            en: "By eleven, the street was full of sirens, and Commander Briggs had a sniper on every roof.",
            ar: "بحلول الحادية عشرة، امتلأ الشارع بصفارات الإنذار، ووضع القائد بريغز قنّاصاً على كل سطح.",
          },
          {
            who: "Briggs",
            en: "One gunman, eleven hostages. Give me the order, and it's over before lunch.",
            ar: "مسلّح واحد وأحد عشر رهينة. أعطوني الأمر وينتهي كل شيء قبل الغداء.",
          },
          {
            en: "Helen Ross had been a hostage negotiator for sixteen years, and she had never lost anybody.",
            ar: "كانت هيلين روس مفاوِضة في قضايا الرهائن منذ ستة عشر عاماً، ولم تفقد أحداً قط.",
          },
          {
            who: "Helen",
            en: "Impatient men make widows, Commander. Get me a telephone and a cup of tea.",
            ar: "الرجال قليلو الصبر يصنعون الأرامل أيها القائد. أحضر لي هاتفاً وكوب شاي.",
          },
        ],
        question: {
          en: "What does Helen think of Briggs's suggestion?",
          ar: "ما رأي هيلين في اقتراح بريغز؟",
          options: [
            { en: "It is the cheapest solution", ar: "إنه الحل الأرخص" },
            { en: "It would work only at night", ar: "لن ينجح إلا في الليل" },
            { en: "It needs more police officers", ar: "يحتاج إلى عدد أكبر من الشرطة" },
            { en: "It is hasty and could cost lives", ar: "إنه متسرّع وقد يكلّف أرواحاً" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "Not a Cent",
        titleAr: "ولا سنتاً واحداً",
        lines: [
          {
            en: "He answered on the second ring, as if he had been expecting an ordinary customer.",
            ar: "أجاب عند الرنّة الثانية، كأنه ينتظر زبوناً عادياً.",
          },
          {
            who: "Helen",
            en: "My name is Helen. I'd like everybody to go home tonight, including you. What are your demands?",
            ar: "اسمي هيلين. أودّ أن يعود الجميع إلى بيوتهم الليلة، وأنت منهم. ما مطالبك؟",
          },
          {
            who: "Stranger",
            en: "Only one. I don't want a cent. I want safe deposit box 212 opened on live television.",
            ar: "مطلب واحد فقط. لا أريد سنتاً واحداً. أريد أن تُفتح خزنة الأمانات رقم 212 على الهواء مباشرة.",
          },
          { who: "Helen", en: "And if it stays closed?", ar: "وإذا بقيت مغلقة؟" },
          {
            who: "Stranger",
            en: "Then at five o'clock, I'm afraid, we shall all be terribly disappointed.",
            ar: "عندها، في الخامسة، يؤسفني أننا سنُصاب جميعاً بخيبة أمل كبيرة.",
          },
        ],
        question: {
          en: "What exactly does the man want?",
          ar: "ماذا يريد الرجل بالضبط؟",
          options: [
            { en: "To have one box opened in public", ar: "أن تُفتح خزنة واحدة أمام الناس" },
            { en: "To appear on a television quiz", ar: "أن يظهر في مسابقة تلفزيونية" },
            { en: "To receive the contents of the bank", ar: "أن يحصل على محتويات البنك" },
            { en: "To leave the city by five o'clock", ar: "أن يغادر المدينة قبل الخامسة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Left Hand",
        titleAr: "اليد اليسرى",
        lines: [
          {
            en: "Preston Harlan, the president of the bank, arrived in a long black car and a remarkable temper.",
            ar: "وصل بريستون هارلان، رئيس البنك، بسيارة سوداء طويلة ومزاج عاصف.",
          },
          {
            who: "Harlan",
            en: "This is an outrage! Do you know what this does to our reputation?",
            ar: "هذه فضيحة! هل تعرفون ماذا يفعل هذا بسمعتنا؟",
          },
          {
            en: "Helen noticed that he hadn't asked about the hostages. The phone was still in her hand.",
            ar: "لاحظت هيلين أنه لم يسأل عن الرهائن. كان الهاتف لا يزال في يدها.",
          },
          {
            who: "Stranger",
            en: "Is that Mr. Harlan? Ask him what's in the box, please. And watch his left hand.",
            ar: "هل هذا السيد هارلان؟ اسأليه من فضلك ماذا يوجد في الخزنة. وراقبي يده اليسرى.",
          },
          {
            en: "She asked. Harlan's face didn't move at all, but his left hand slid into his pocket and closed around something small.",
            ar: "سألته. لم يتحرّك وجه هارلان أبداً، لكن يده اليسرى انزلقت إلى جيبه وأطبقت على شيء صغير.",
          },
        ],
        question: {
          en: "How did Harlan react to the question?",
          ar: "كيف تصرّف هارلان عند سماع السؤال؟",
          options: [
            { en: "He demanded to speak to the robber", ar: "طالب بالحديث مع اللص" },
            { en: "He laughed and gave her a list", ar: "ضحك وأعطاها قائمة" },
            { en: "He gripped something in his pocket", ar: "قبض على شيء في جيبه" },
            { en: "He asked if the hostages were safe", ar: "سأل إن كان الرهائن بأمان" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why does the case puzzle Helen from the beginning?",
      ar: "لماذا تحيّر القضية هيلين منذ البداية؟",
      options: [
        { en: "The robber keeps changing his demands", ar: "يغيّر اللص مطالبه باستمرار" },
        {
          en: "The victim seems more nervous than the robber",
          ar: "تبدو الضحية أكثر توتّراً من اللص",
        },
        { en: "Nobody knows how many hostages there are", ar: "لا أحد يعرف عدد الرهائن" },
        { en: "The police have refused to come", ar: "رفضت الشرطة أن تأتي" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "immaculate",
        sentence: "an elderly man in an ___ grey suit",
        hintAr: "نظيف ومرتّب تماماً.",
      },
      { word: "sniper", sentence: "Commander Briggs had a ___ on every roof.", hintAr: "قنّاص." },
      { word: "hostages", sentence: "One gunman, eleven ___.", hintAr: "رهائن." },
      { word: "demands", sentence: "What are your ___?", hintAr: "مطالب." },
      { word: "reputation", sentence: "Do you know what this does to our ___?", hintAr: "سمعة." },
    ],
  },
  {
    slug: "four-minutes-slow",
    order: 41,
    level: "B2",
    tone: "serious",
    icon: "house",
    title: "Four Minutes Slow",
    titleAr: "متأخرة أربع دقائق",
    summary:
      "The robber makes tea, repairs a clock and finds a light switch in the dark. Helen begins to wonder who he used to be.",
    summaryAr:
      "يصنع اللص الشاي ويصلح ساعة ويجد مفتاح الضوء في الظلام. وتبدأ هيلين تتساءل من كان في الماضي.",
    cast: { Harlan: "russ", Helen: "zara", Olivia: "ash", Briggs: "calm-male", Stranger: "david" },
    sections: [
      {
        title: "Policy",
        titleAr: "السياسة المتّبعة",
        lines: [
          {
            who: "Harlan",
            en: "Our boxes are strictly confidential. I couldn't tell you who rents it even if I wanted to.",
            ar: "خزائننا سرّية تماماً. لا يمكنني أن أخبركِ من يستأجرها حتى لو أردت.",
          },
          {
            who: "Helen",
            en: "Have you ever seen what's inside?",
            ar: "هل رأيتَ ما بداخلها يوماً؟",
          },
          {
            who: "Harlan",
            en: "Never. I had no idea that box existed until this morning.",
            ar: "أبداً. لم أكن أعرف بوجود تلك الخزنة حتى هذا الصباح.",
          },
          {
            en: "He had answered before she finished the question. In Helen's experience, honest people needed a moment to think.",
            ar: "كان قد أجاب قبل أن تنهي السؤال. من خبرة هيلين، يحتاج الصادقون إلى لحظة ليفكّروا.",
          },
        ],
        question: {
          en: "What made Helen doubt Harlan's answer?",
          ar: "ما الذي جعل هيلين تشك في جواب هارلان؟",
          options: [
            { en: "He replied suspiciously fast", ar: "أجاب بسرعة مريبة" },
            { en: "He contradicted the hostages", ar: "ناقض كلام الرهائن" },
            { en: "He refused to look at the bank", ar: "رفض أن ينظر إلى البنك" },
            { en: "He admitted that he was lying", ar: "اعترف بأنه يكذب" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Tea for Twelve",
        titleAr: "شاي لاثني عشر",
        lines: [
          {
            en: "At one o'clock, the robber allowed the teller, Olivia, to speak on the telephone.",
            ar: "في الواحدة، سمح اللص لموظفة الصندوق أوليفيا أن تتحدّث على الهاتف.",
          },
          {
            who: "Olivia",
            en: "We're fine. Honestly, he's lovely. He made tea for everybody, and he warmed the pot first.",
            ar: "نحن بخير. بصراحة، إنه لطيف جداً. صنع الشاي للجميع، وسخّن الإبريق أولاً.",
          },
          {
            who: "Olivia",
            en: "He stood on a chair and corrected the clock. He said it had been four minutes slow since 1996.",
            ar: "وقف على كرسي وصحّح الساعة. قال إنها متأخرة أربع دقائق منذ عام 1996.",
          },
          {
            en: "Olivia had worked there for three years, and she had never known where the cups were kept. He had known.",
            ar: "كانت أوليفيا تعمل هناك منذ ثلاث سنوات، ولم تعرف قط أين تُحفظ الأكواب. أما هو فكان يعرف.",
          },
        ],
        question: {
          en: "Which detail suggested that he knew the building?",
          ar: "أي تفصيل دلّ على أنه يعرف المبنى؟",
          options: [
            { en: "He avoided all the cameras", ar: "تجنّب كل الكاميرات" },
            { en: "He had a map in his jacket", ar: "كانت معه خريطة في سترته" },
            { en: "He knew where to find the cups", ar: "كان يعرف أين يجد الأكواب" },
            { en: "He called Olivia by her name", ar: "نادى أوليفيا باسمها" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Fire or Water",
        titleAr: "نار أم ماء",
        lines: [
          {
            who: "Helen",
            en: "He used to work here. I need your staff records, Mr. Harlan, as far back as 1996.",
            ar: "كان يعمل هنا. أحتاج سجلات موظفيك يا سيد هارلان، حتى عام 1996.",
          },
          {
            who: "Harlan",
            en: "Unfortunately, those were destroyed. There was a fire in the basement.",
            ar: "للأسف، لقد أُتلفت. كان هناك حريق في القبو.",
          },
          {
            who: "Briggs",
            en: "Your assistant just told me it was a flood.",
            ar: "مساعدك أخبرني للتو أنه كان فيضاناً.",
          },
          {
            who: "Harlan",
            en: "A fire, and then a flood. When they put out the fire.",
            ar: "حريق، ثم فيضان. عندما أطفؤوا الحريق.",
          },
          {
            en: "For the first time that day, Briggs and Helen exchanged a glance that contained no disagreement.",
            ar: "لأول مرة في ذلك اليوم، تبادل بريغز وهيلين نظرة لا خلاف فيها.",
          },
        ],
        question: {
          en: "Why did Briggs begin to agree with Helen?",
          ar: "لماذا بدأ بريغز يتفق مع هيلين؟",
          options: [
            { en: "The robber had fired a shot", ar: "أطلق اللص رصاصة" },
            { en: "She had shown him the records", ar: "أرته السجلات" },
            { en: "The hostages had been released", ar: "أُطلق سراح الرهائن" },
            { en: "Harlan's story was clearly invented", ar: "كانت قصة هارلان مختلقة بوضوح" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "The Missing Face",
        titleAr: "الوجه المفقود",
        lines: [
          {
            en: "Through the bank's own security camera, Helen studied the staff photographs that hung in the lobby.",
            ar: "عبر كاميرا المراقبة في البنك نفسه، تفحّصت هيلين صور الموظفين المعلّقة في الردهة.",
          },
          {
            en: "In the picture from 1996, somebody had carefully cut out a man in the front row.",
            ar: "في صورة عام 1996، كان أحد قد قصّ بعناية رجلاً في الصف الأمامي.",
          },
          {
            en: "Ten minutes later, the newspaper archive sent her a headline: HEAD CASHIER CONVICTED OF EMBEZZLEMENT.",
            ar: 'بعد عشر دقائق، أرسل إليها أرشيف الجريدة عنواناً: "إدانة رئيس الصندوق بالاختلاس."',
          },
          {
            en: "She read the name beneath it twice, and then she picked up the phone.",
            ar: "قرأت الاسم تحته مرتين، ثم رفعت سماعة الهاتف.",
          },
          { who: "Helen", en: "Good afternoon, Mr. Penn.", ar: "مساء الخير يا سيد بن." },
          {
            who: "Stranger",
            en: 'Nobody has called me "mister" for thirty years.',
            ar: 'لم ينادني أحد بكلمة "سيد" منذ ثلاثين عاماً.',
          },
        ],
        question: {
          en: "How did Helen find out his name?",
          ar: "كيف عرفت هيلين اسمه؟",
          options: [
            { en: "Harlan finally confessed it", ar: "اعترف به هارلان أخيراً" },
            { en: "An old newspaper had printed it", ar: "كانت جريدة قديمة قد نشرته" },
            { en: "It was written under the clock", ar: "كان مكتوباً تحت الساعة" },
            { en: "Olivia recognized his voice", ar: "عرفت أوليفيا صوته" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What does the cut photograph suggest?",
      ar: "إلامَ تشير الصورة المقصوصة؟",
      options: [
        { en: "The robber never worked at the bank", ar: "لم يعمل اللص في البنك قط" },
        { en: "The photographer made a mistake", ar: "أخطأ المصوّر" },
        { en: "Somebody wanted Penn to be forgotten", ar: "أراد أحدهم أن يُنسى بن" },
        { en: "Olivia had something to hide", ar: "كان عند أوليفيا ما تخفيه" },
      ],
      answer: 2,
    },
    words: [
      { word: "confidential", sentence: "Our boxes are strictly ___.", hintAr: "سرّي." },
      { word: "records", sentence: "I need your staff ___", hintAr: "سجلات." },
      {
        word: "glance",
        sentence: "exchanged a ___ that contained no disagreement.",
        hintAr: "نظرة سريعة.",
      },
      { word: "cashier", sentence: "HEAD ___ CONVICTED OF EMBEZZLEMENT.", hintAr: "أمين الصندوق." },
      { word: "embezzlement", sentence: "HEAD CASHIER CONVICTED OF ___.", hintAr: "اختلاس." },
    ],
  },
  {
    slug: "thirty-years-of-interest",
    order: 42,
    level: "B2",
    tone: "serious",
    icon: "wallet",
    title: "Thirty Years of Interest",
    titleAr: "فوائد ثلاثين عاماً",
    summary:
      "Arthur Penn went to prison for a theft he never committed. Now he wants the truth back, with interest.",
    summaryAr:
      "دخل آرثر بن السجن بسبب سرقة لم يرتكبها قط. والآن يريد أن يستردّ الحقيقة، مع الفوائد.",
    cast: { Arthur: "david", Helen: "zara", Briggs: "calm-male", Harlan: "russ", Olivia: "ash" },
    sections: [
      {
        title: "Eleven Minutes",
        titleAr: "إحدى عشرة دقيقة",
        lines: [
          {
            who: "Arthur",
            en: "In March 1996, four hundred thousand dollars vanished. The jury needed eleven minutes to decide it was me.",
            ar: "في مارس 1996، اختفى أربعمئة ألف دولار. احتاجت هيئة المحلّفين إلى إحدى عشرة دقيقة لتقرّر أنني الفاعل.",
          },
          { who: "Helen", en: "And was it?", ar: "وهل كنتَ أنت؟" },
          {
            who: "Arthur",
            en: "I once walked two miles in the snow to return a pencil, Miss Ross.",
            ar: "ذات مرة مشيتُ ميلين في الثلج لأعيد قلم رصاص يا آنسة روس.",
          },
          {
            en: "His sentence was six years. His wife visited him every Sunday, and in the fifth winter, the visits stopped.",
            ar: "كان الحكم عليه ست سنوات. كانت زوجته تزوره كل يوم أحد، وفي الشتاء الخامس توقّفت الزيارات.",
          },
          {
            who: "Arthur",
            en: "She never doubted me. I'd have liked her to live long enough to be proved right.",
            ar: "لم تشك فيّ قط. كنتُ أودّ أن تعيش بما يكفي لترى أنها كانت على حق.",
          },
        ],
        question: {
          en: "Why does Arthur mention the pencil?",
          ar: "لماذا يذكر آرثر قلم الرصاص؟",
          options: [
            { en: "To show that he was poor", ar: "ليُظهر أنه كان فقيراً" },
            { en: "To explain how he was caught", ar: "ليشرح كيف قُبض عليه" },
            { en: "To prove how honest he is", ar: "ليثبت كم هو أمين" },
            { en: "To make Helen feel guilty", ar: "ليجعل هيلين تشعر بالذنب" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Second Ledger",
        titleAr: "دفتر الحسابات الثاني",
        lines: [
          {
            who: "Helen",
            en: "Then who took the money, and how do you know?",
            ar: "إذن من أخذ المال، وكيف تعرف ذلك؟",
          },
          {
            who: "Arthur",
            en: "The numbers were wrong for months, so I had written a second ledger. Every withdrawal was there, with Preston Harlan's signature.",
            ar: "كانت الأرقام خاطئة منذ أشهر، لذلك كنتُ قد كتبتُ دفتر حسابات ثانياً. كان فيه كل سحب، مع توقيع بريستون هارلان.",
          },
          {
            who: "Arthur",
            en: "Like a fool, I handed it to him on a Friday and asked for an explanation. On Monday, the police came for me.",
            ar: "وكالأحمق، سلّمته إياه يوم جمعة وطلبتُ تفسيراً. ويوم الاثنين جاءت الشرطة لتأخذني.",
          },
          {
            who: "Helen",
            en: "And you think he kept it? A clever man would have burned it.",
            ar: "وتظن أنه احتفظ به؟ الرجل الذكي كان سيحرقه.",
          },
          {
            who: "Arthur",
            en: "Clever, yes. But he is also vain, and vain men keep trophies.",
            ar: "ذكي، نعم. لكنه مغرور أيضاً، والمغرورون يحتفظون بتذكارات انتصاراتهم.",
          },
        ],
        question: {
          en: "What did the second ledger record?",
          ar: "ماذا سجّل دفتر الحسابات الثاني؟",
          options: [
            { en: "Arthur's plans for a robbery", ar: "خطط آرثر للسطو" },
            { en: "Money that Harlan had taken out", ar: "المال الذي سحبه هارلان" },
            { en: "The names of dishonest customers", ar: "أسماء زبائن غير أمناء" },
            { en: "Payments to the jury", ar: "مدفوعات لهيئة المحلّفين" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Pressure",
        titleAr: "ضغط",
        lines: [
          {
            en: "Outside, the crowd had doubled, and the mayor had telephoned three times.",
            ar: "في الخارج، تضاعف الحشد، واتّصل رئيس البلدية ثلاث مرات.",
          },
          {
            who: "Briggs",
            en: "It's a touching story. It's also what every guilty man tells his cellmate. At five, we go in.",
            ar: "إنها قصة مؤثّرة. وهي أيضاً ما يقوله كل مذنب لزميل زنزانته. في الخامسة سنقتحم.",
          },
          { who: "Helen", en: "Give me until six.", ar: "أعطني حتى السادسة." },
          {
            en: "Then Harlan took her gently by the elbow and lowered his voice.",
            ar: "ثم أمسك هارلان مرفقها برفق وخفض صوته.",
          },
          {
            who: "Harlan",
            en: "Offer him two million, in cash, and a car. My own money. No cameras, no box, and we all forget about it.",
            ar: "اعرضي عليه مليونين نقداً وسيارة. من مالي الخاص. بلا كاميرات ولا خزنة، وننسى الأمر جميعاً.",
          },
        ],
        question: {
          en: "What did Harlan want in return for his money?",
          ar: "ماذا أراد هارلان مقابل ماله؟",
          options: [
            { en: "For the box to remain closed", ar: "أن تبقى الخزنة مغلقة" },
            { en: "For the hostages to be paid", ar: "أن يُدفع للرهائن" },
            { en: "For Helen to be replaced", ar: "أن تُستبدل هيلين" },
            { en: "For the mayor to thank him", ar: "أن يشكره رئيس البلدية" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "An Interesting Offer",
        titleAr: "عرض مثير",
        lines: [
          {
            who: "Helen",
            en: "Two million dollars, Arthur, for not opening a box he's never heard of.",
            ar: "مليونا دولار يا آرثر، مقابل عدم فتح خزنة لم يسمع بها قط.",
          },
          {
            en: "He laughed until he coughed, and it sounded as if he hadn't laughed for a long time.",
            ar: "ضحك حتى سعل، وبدا كأنه لم يضحك منذ زمن طويل.",
          },
          {
            who: "Arthur",
            en: "He's offering me my own life back, with interest. Tell him it's generous, and tell him no.",
            ar: "إنه يعرض عليّ حياتي نفسها، مع الفوائد. قولي له إنه عرض سخي، وقولي له لا.",
          },
          {
            en: "He put the receiver down on the counter and forgot to hang up. Helen heard footsteps, and then a frightened whisper.",
            ar: "وضع السماعة على المنضدة ونسي أن يغلق الخط. سمعت هيلين خطوات، ثم همساً خائفاً.",
          },
          {
            who: "Olivia",
            en: "Miss Ross? You should know something. He isn't doing this alone.",
            ar: "آنسة روس؟ يجب أن تعرفي شيئاً. إنه لا يفعل هذا وحده.",
          },
        ],
        question: {
          en: "How did Olivia manage to speak secretly?",
          ar: "كيف استطاعت أوليفيا أن تتكلّم سراً؟",
          options: [
            { en: "She had her own mobile phone", ar: "كان معها هاتفها المحمول" },
            { en: "Arthur gave her permission", ar: "سمح لها آرثر" },
            { en: "She wrote a note to the police", ar: "كتبت ورقة للشرطة" },
            { en: "Arthur had left the line open", ar: "ترك آرثر الخط مفتوحاً" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why does Harlan's offer make him look guilty?",
      ar: "لماذا يجعل عرض هارلان مظهره مظهر المذنب؟",
      options: [
        { en: "He is known for being generous", ar: "هو معروف بالكرم" },
        { en: "Nobody pays so much to hide nothing", ar: "لا أحد يدفع كل هذا ليخفي لا شيء" },
        { en: "The money belongs to the hostages", ar: "المال ملك للرهائن" },
        { en: "Arthur had already asked for cash", ar: "كان آرثر قد طلب المال نقداً" },
      ],
      answer: 1,
    },
    words: [
      { word: "jury", sentence: "The ___ needed eleven minutes", hintAr: "هيئة المحلّفين." },
      { word: "sentence", sentence: "His ___ was six years.", hintAr: "حكم بالسجن." },
      { word: "ledger", sentence: "I had written a second ___.", hintAr: "دفتر حسابات." },
      { word: "vain", sentence: "he is also ___", hintAr: "مغرور بنفسه." },
      { word: "generous", sentence: "Tell him it's ___, and tell him no.", hintAr: "سخي." },
    ],
  },
  {
    slug: "the-eleventh-hostage",
    order: 43,
    level: "B2",
    tone: "serious",
    icon: "pizza",
    title: "The Eleventh Hostage",
    titleAr: "الرهينة الحادية عشرة",
    summary: "Eleven people are being held at gunpoint. One of them is enjoying herself.",
    summaryAr: "أحد عشر شخصاً محتجزون تحت تهديد السلاح. واحدة منهم تستمتع بوقتها.",
    cast: {
      Olivia: "ash",
      Arthur: "david",
      Helen: "zara",
      Briggs: "calm-male",
      Harlan: "russ",
      "Mrs. Whitlock": "autumn",
    },
    sections: [
      {
        title: "Sandwiches",
        titleAr: "شطائر",
        lines: [
          {
            who: "Olivia",
            en: "He ordered lunch, and he asked every one of us what we wanted. Every one except her.",
            ar: "لقد طلب الغداء، وسأل كل واحد منا ماذا يريد. كل واحد إلا هي.",
          },
          {
            who: "Olivia",
            en: 'He just said, "Egg, no crust, and a peppermint tea." And she nodded.',
            ar: 'قال فقط: "بيض بلا أطراف الخبز، وشاي بالنعناع." وهزّت رأسها.',
          },
          {
            who: "Arthur",
            en: "Olivia, my dear, your soup is getting cold.",
            ar: "أوليفيا يا عزيزتي، حساؤك يبرد.",
          },
          {
            en: 'The line went dead. Helen wrote four words on her notepad: "Who doesn\'t like crusts?"',
            ar: 'انقطع الخط. كتبت هيلين على دفترها: "من لا يحب أطراف الخبز؟"',
          },
        ],
        question: {
          en: "What had Olivia noticed about lunch?",
          ar: "ماذا لاحظت أوليفيا بشأن الغداء؟",
          options: [
            { en: "Arthur ate nothing himself", ar: "لم يأكل آرثر شيئاً" },
            { en: "One sandwich was missing", ar: "كانت شطيرة ناقصة" },
            { en: "The food had come from Harlan", ar: "جاء الطعام من هارلان" },
            {
              en: "Arthur already knew one woman's taste",
              ar: "كان آرثر يعرف ذوق إحدى النساء مسبقاً",
            },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "The Woman in the Corner",
        titleAr: "المرأة في الزاوية",
        lines: [
          {
            en: "Helen examined the hostages on the screen, one by one. Most of them were pale, and one was asleep.",
            ar: "تفحّصت هيلين الرهائن على الشاشة واحداً واحداً. كان معظمهم شاحبين، وأحدهم نائماً.",
          },
          {
            en: "In the corner, beneath the corrected clock, an old lady in a blue coat was calmly knitting.",
            ar: "في الزاوية، تحت الساعة المصحّحة، كانت سيدة مسنّة بمعطف أزرق تحيك الصوف بهدوء.",
          },
          {
            who: "Briggs",
            en: "Shock. People do odd things when they're terrified.",
            ar: "صدمة. يفعل الناس أشياء غريبة عندما يُرعبون.",
          },
          {
            who: "Helen",
            en: "Look at her hands, Commander. She hasn't dropped a stitch in five hours.",
            ar: "انظر إلى يديها أيها القائد. لم تُخطئ غرزة واحدة منذ خمس ساعات.",
          },
        ],
        question: {
          en: "Why does Helen reject Briggs's explanation?",
          ar: "لماذا ترفض هيلين تفسير بريغز؟",
          options: [
            { en: "The woman has fallen asleep", ar: "نامت المرأة" },
            { en: "The woman's hands are perfectly steady", ar: "يدا المرأة ثابتتان تماماً" },
            { en: "The woman is shouting at Arthur", ar: "تصرخ المرأة على آرثر" },
            { en: "The woman has asked to leave", ar: "طلبت المرأة المغادرة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Twenty-Eight Years",
        titleAr: "ثمانية وعشرون عاماً",
        lines: [
          {
            who: "Helen",
            en: "Mr. Harlan, do you recognize that lady?",
            ar: "سيد هارلان، هل تعرف تلك السيدة؟",
          },
          {
            en: "He put on his glasses, and the colour drained out of his face.",
            ar: "لبس نظارته، وهرب اللون من وجهه.",
          },
          {
            who: "Harlan",
            en: "That's Dorothy Whitlock. She was my secretary for twenty-eight years.",
            ar: "هذه دوروثي ويتلوك. كانت سكرتيرتي ثمانية وعشرين عاماً.",
          },
          {
            who: "Helen",
            en: "Twenty-eight years. She must know a great deal about you.",
            ar: "ثمانية وعشرون عاماً. لا بد أنها تعرف عنك الكثير.",
          },
          {
            who: "Harlan",
            en: "She made coffee, and she typed letters. When she retired, we gave her a very nice clock.",
            ar: "كانت تصنع القهوة وتطبع الرسائل. وعندما تقاعدت، أهديناها ساعة جميلة جداً.",
          },
        ],
        question: {
          en: "What does Harlan's description of Dorothy reveal?",
          ar: "ماذا يكشف وصف هارلان لدوروثي؟",
          options: [
            { en: "He had always underestimated her", ar: "كان دائماً يقلّل من شأنها" },
            { en: "He admired her intelligence", ar: "كان معجباً بذكائها" },
            { en: "He had been afraid of her for years", ar: "كان يخافها منذ سنوات" },
            { en: "He had forgotten who she was", ar: "نسي من تكون" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Whose Idea?",
        titleAr: "فكرة من؟",
        lines: [
          {
            en: "Helen called the bank again and asked, very politely, to speak to the lady in blue.",
            ar: "اتّصلت هيلين بالبنك مرة أخرى، وطلبت بأدب شديد أن تتحدّث مع السيدة ذات المعطف الأزرق.",
          },
          {
            who: "Helen",
            en: "Mrs. Whitlock, are you comfortable?",
            ar: "سيدة ويتلوك، هل أنتِ مرتاحة؟",
          },
          {
            who: "Mrs. Whitlock",
            en: "Perfectly, dear. I chose the chair myself.",
            ar: "تماماً يا عزيزتي. اخترتُ الكرسي بنفسي.",
          },
          {
            who: "Helen",
            en: "May I ask whose idea this was?",
            ar: "هل لي أن أسأل فكرة من كانت هذه؟",
          },
          {
            en: "There was a pause, and the needles stopped clicking.",
            ar: "ساد صمت قصير، وتوقّفت الإبرتان عن الطقطقة.",
          },
          {
            who: "Mrs. Whitlock",
            en: "Mine, naturally. Arthur can't even park illegally.",
            ar: "فكرتي بالطبع. آرثر لا يستطيع حتى أن يوقف سيارته في مكان ممنوع.",
          },
        ],
        question: {
          en: "Who had planned the robbery?",
          ar: "من خطّط للسطو؟",
          options: [
            { en: "Arthur, while he was in prison", ar: "آرثر، عندما كان في السجن" },
            { en: "Olivia, the young teller", ar: "أوليفيا، موظفة الصندوق الشابة" },
            { en: "Harlan's retired secretary", ar: "سكرتيرة هارلان المتقاعدة" },
            { en: "Harlan, to hide his debts", ar: "هارلان، ليخفي ديونه" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why is Mrs. Whitlock a dangerous opponent for Harlan?",
      ar: "لماذا تُعدّ السيدة ويتلوك خصماً خطيراً لهارلان؟",
      options: [
        { en: "She is stronger than Arthur", ar: "هي أقوى من آرثر" },
        { en: "She worked beside him and saw everything", ar: "عملت بجانبه ورأت كل شيء" },
        { en: "She has a friend in the police", ar: "عندها صديق في الشرطة" },
        { en: "She owns half of the bank", ar: "تملك نصف البنك" },
      ],
      answer: 1,
    },
    words: [
      { word: "crust", sentence: "Egg, no ___, and a peppermint tea.", hintAr: "طرف الخبز." },
      {
        word: "knitting",
        sentence: "an old lady in a blue coat was calmly ___.",
        hintAr: "تحيك الصوف.",
      },
      { word: "stitch", sentence: "She hasn't dropped a ___ in five hours.", hintAr: "غرزة." },
      { word: "secretary", sentence: "She was my ___ for twenty-eight years.", hintAr: "سكرتيرة." },
      { word: "needles", sentence: "the ___ stopped clicking.", hintAr: "إبر الحياكة." },
    ],
  },
  {
    slug: "the-key-in-the-wool",
    order: 44,
    level: "B2",
    tone: "serious",
    icon: "mail",
    title: "The Key in the Wool",
    titleAr: "المفتاح في الصوف",
    summary:
      "Box 212 needs two keys. One is hidden in a ball of wool, and the other is in the pocket of a very frightened man.",
    summaryAr:
      "تحتاج الخزنة 212 إلى مفتاحين. أحدهما مخبّأ في كرة صوف، والآخر في جيب رجل خائف جداً.",
    cast: {
      "Mrs. Whitlock": "autumn",
      Helen: "zara",
      Olivia: "ash",
      Arthur: "david",
      Briggs: "calm-male",
    },
    sections: [
      {
        title: "A Coward with a Pension",
        titleAr: "جبانة براتب تقاعدي",
        lines: [
          {
            who: "Mrs. Whitlock",
            en: "I typed the false statement that convicted him. I didn't know it was false, not at first.",
            ar: "أنا من طبع الإفادة الكاذبة التي أدانته. لم أكن أعرف أنها كاذبة، ليس في البداية.",
          },
          {
            who: "Mrs. Whitlock",
            en: "That same night, I saw Mr. Harlan carry a green ledger down to box 212.",
            ar: "في الليلة نفسها، رأيتُ السيد هارلان يحمل دفتر حسابات أخضر إلى الخزنة 212.",
          },
          {
            who: "Helen",
            en: "And you said nothing for thirty years.",
            ar: "ولم تقولي شيئاً طوال ثلاثين عاماً.",
          },
          {
            who: "Mrs. Whitlock",
            en: "I had two children and a mortgage. I was a coward, dear, with an excellent pension.",
            ar: "كان عندي طفلان وقرض منزل. كنتُ جبانة يا عزيزتي، براتب تقاعدي ممتاز.",
          },
          {
            en: "When she retired, she looked up Arthur Penn in the telephone book and invited him to tea.",
            ar: "عندما تقاعدت، بحثت عن آرثر بن في دليل الهاتف ودعته إلى الشاي.",
          },
        ],
        question: {
          en: "Why had Mrs. Whitlock stayed silent?",
          ar: "لماذا سكتت السيدة ويتلوك؟",
          options: [
            { en: "Harlan had promised to confess", ar: "وعد هارلان بأن يعترف" },
            { en: "She believed that Arthur was guilty", ar: "كانت تعتقد أن آرثر مذنب" },
            { en: "She was afraid of losing her income", ar: "خافت أن تفقد دخلها" },
            { en: "She had lost the green ledger", ar: "أضاعت الدفتر الأخضر" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Two Keys",
        titleAr: "مفتاحان",
        lines: [
          {
            en: "She turned the ball of wool over in her lap and pulled at the end.",
            ar: "قلبت كرة الصوف في حضنها وسحبت طرفها.",
          },
          {
            en: "Out of the blue wool fell a small brass key.",
            ar: "سقط من الصوف الأزرق مفتاح نحاسي صغير.",
          },
          {
            who: "Mrs. Whitlock",
            en: "The bank's key. I borrowed it on my last day. They checked my handbag, but nobody searches knitting.",
            ar: "مفتاح البنك. استعرته في يومي الأخير. فتّشوا حقيبتي، لكن لا أحد يفتّش الصوف.",
          },
          {
            who: "Helen",
            en: "Every box has two locks. Who has the customer's key?",
            ar: "لكل خزنة قفلان. من معه مفتاح الزبون؟",
          },
          {
            who: "Mrs. Whitlock",
            en: "Watch his left pocket, dear. It's been in there since 1996.",
            ar: "راقبي جيبه الأيسر يا عزيزتي. إنه هناك منذ عام 1996.",
          },
        ],
        question: {
          en: "Where had she hidden the bank's key?",
          ar: "أين أخفت مفتاح البنك؟",
          options: [
            { en: "In her knitting", ar: "في صوف الحياكة" },
            { en: "In a telephone book", ar: "في دليل هاتف" },
            { en: "Under the slow clock", ar: "تحت الساعة المتأخرة" },
            { en: "In Arthur's hat", ar: "في قبعة آرثر" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Loaded with Water",
        titleAr: "محشو بالماء",
        lines: [
          {
            en: "Olivia had been staring at the pistol on the counter. A drop of water was forming at the end of it.",
            ar: "كانت أوليفيا تحدّق في المسدس على المنضدة. كانت قطرة ماء تتكوّن في طرفه.",
          },
          {
            who: "Olivia",
            en: "Arthur, is that thing leaking?",
            ar: "آرثر، هل هذا الشيء يسرّب الماء؟",
          },
          {
            who: "Arthur",
            en: "I'm afraid so. It was four dollars, and my grandson chose it.",
            ar: "أخشى ذلك. كان ثمنه أربعة دولارات، واختاره حفيدي.",
          },
          {
            en: "Somebody giggled. Then all eleven of them were laughing, and even the man who had been asleep joined in.",
            ar: "ضحك أحدهم ضحكة مكتومة. ثم ضحك الأحد عشر جميعاً، وشاركهم حتى الرجل الذي كان نائماً.",
          },
          {
            en: "On the other end of the line, Helen closed her eyes. She now knew something that could save him or kill him.",
            ar: "في الطرف الآخر من الخط، أغمضت هيلين عينيها. صارت تعرف شيئاً قد ينقذه وقد يقتله.",
          },
        ],
        question: {
          en: "What did the hostages discover about the pistol?",
          ar: "ماذا اكتشف الرهائن عن المسدس؟",
          options: [
            { en: "It belonged to Commander Briggs", ar: "كان للقائد بريغز" },
            { en: "It had been stolen from the vault", ar: "سُرق من الخزينة" },
            { en: "It was old but still worked", ar: "كان قديماً لكنه يعمل" },
            { en: "It was only a toy", ar: "كان مجرد لعبة" },
          ],
          answer: 3,
          evidence: 0,
        },
      },
      {
        title: "Out of Time",
        titleAr: "انتهى الوقت",
        lines: [
          {
            who: "Helen",
            en: "Commander, the gun is a toy. Nobody in there is in danger, except him.",
            ar: "أيها القائد، المسدس لعبة. لا أحد هناك في خطر إلا هو.",
          },
          {
            who: "Briggs",
            en: "According to whom? The robber? If you're mistaken, I'll be writing eleven letters to eleven families.",
            ar: "حسب كلام من؟ اللص؟ إذا كنتِ مخطئة، فسأكتب إحدى عشرة رسالة إلى إحدى عشرة عائلة.",
          },
          {
            en: "It was a reasonable answer, and that was the worst thing about it.",
            ar: "كان جواباً معقولاً، وكان ذلك أسوأ ما فيه.",
          },
          {
            who: "Helen",
            en: "Then send me in. Unarmed, with a camera and Mr. Harlan.",
            ar: "إذن أرسلني إلى الداخل. من دون سلاح، ومعي كاميرا والسيد هارلان.",
          },
          {
            en: "Before Briggs could reply, the mayor's order came through the radio. At 5:59, every light in the bank went out.",
            ar: "قبل أن يجيب بريغز، وصل أمر رئيس البلدية عبر الراديو. في الساعة 5:59، انطفأت كل أضواء البنك.",
          },
        ],
        question: {
          en: "Why didn't Briggs simply believe Helen?",
          ar: "لماذا لم يصدّق بريغز هيلين ببساطة؟",
          options: [
            { en: "He secretly worked for Harlan", ar: "كان يعمل سراً لصالح هارلان" },
            { en: "A mistake could cost innocent lives", ar: "قد يكلّف الخطأ أرواحاً بريئة" },
            { en: "He had never met her before", ar: "لم يلتقِ بها من قبل" },
            { en: "He had seen the gun being fired", ar: "رأى المسدس يُطلق النار" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What makes the situation suddenly more dangerous?",
      ar: "ما الذي يجعل الوضع أخطر فجأة؟",
      options: [
        { en: "Mrs. Whitlock has lost her key", ar: "أضاعت السيدة ويتلوك مفتاحها" },
        { en: "Arthur has decided to run away", ar: "قرّر آرثر أن يهرب" },
        {
          en: "The police are about to enter in the dark",
          ar: "الشرطة على وشك أن تقتحم في الظلام",
        },
        { en: "The hostages have become angry", ar: "غضب الرهائن" },
      ],
      answer: 2,
    },
    words: [
      { word: "mortgage", sentence: "I had two children and a ___.", hintAr: "قرض منزل." },
      { word: "brass", sentence: "fell a small ___ key.", hintAr: "نحاس أصفر." },
      { word: "leaking", sentence: "is that thing ___?", hintAr: "يسرّب." },
      {
        word: "mistaken",
        sentence: "If you're ___, I'll be writing eleven letters",
        hintAr: "مخطئ.",
      },
      { word: "unarmed", sentence: "___, with a camera and Mr. Harlan.", hintAr: "بلا سلاح." },
    ],
  },
  {
    slug: "lights-out",
    order: 45,
    level: "B2",
    tone: "serious",
    icon: "coffee",
    title: "Eleven Volunteers",
    titleAr: "أحد عشر متطوّعاً",
    summary:
      "In the dark, the hostages do something that no police manual has ever described. Then two keys turn at last.",
    summaryAr: "في الظلام، يفعل الرهائن شيئاً لم يصفه أي دليل للشرطة. ثم يدور المفتاحان أخيراً.",
    cast: { Arthur: "david", Olivia: "ash", Briggs: "calm-male", Helen: "zara", Harlan: "russ" },
    sections: [
      {
        title: "The Circle",
        titleAr: "الدائرة",
        lines: [
          {
            who: "Arthur",
            en: "Everybody, please lie down near the back wall. When they come, they'll be looking for me.",
            ar: "أرجوكم جميعاً، استلقوا قرب الجدار الخلفي. عندما يأتون، سيبحثون عني.",
          },
          {
            en: "He placed the toy on the floor, straightened his tie and stood alone in the middle of the lobby.",
            ar: "وضع اللعبة على الأرض، وعدّل ربطة عنقه، ووقف وحده في وسط الردهة.",
          },
          {
            who: "Olivia",
            en: "No. If they want you, they can climb over me.",
            ar: "لا. إذا أرادوك، فليمرّوا من فوقي.",
          },
          {
            en: "She sat down in front of him. One by one, the others followed, until eleven hostages were guarding their robber in a circle.",
            ar: "جلست أمامه. وتبعها الآخرون واحداً بعد آخر، حتى صار أحد عشر رهينة يحرسون لصّهم في دائرة.",
          },
        ],
        question: {
          en: "What did the hostages do for Arthur?",
          ar: "ماذا فعل الرهائن من أجل آرثر؟",
          options: [
            { en: "They formed a human shield", ar: "شكّلوا درعاً بشرياً" },
            { en: "They showed him the back exit", ar: "أروه المخرج الخلفي" },
            { en: "They took away his toy gun", ar: "أخذوا مسدسه اللعبة" },
            { en: "They hid him inside the vault", ar: "أخفوه داخل الخزينة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "An Unusual View",
        titleAr: "مشهد غير مألوف",
        lines: [
          {
            en: "Briggs was watching through a night camera, with his hand raised to give the signal.",
            ar: "كان بريغز يراقب عبر كاميرا ليلية، ويده مرفوعة ليعطي الإشارة.",
          },
          {
            en: "He had seen hostages cry, faint and pray. He had never seen them volunteer.",
            ar: "رأى رهائن يبكون ويُغمى عليهم ويصلّون. لكنه لم يرَهم يتطوّعون قط.",
          },
          {
            who: "Briggs",
            en: "Hold your positions. Nobody moves. Miss Ross, you may have your ten minutes.",
            ar: "ابقوا في مواقعكم. لا يتحرّك أحد. آنسة روس، لكِ عشر دقائق.",
          },
          { who: "Helen", en: "And the mayor?", ar: "ورئيس البلدية؟" },
          { who: "Briggs", en: "The radio seems to be broken.", ar: "يبدو أن الراديو معطّل." },
        ],
        question: {
          en: "What did Briggs really mean about the radio?",
          ar: "ماذا قصد بريغز حقاً بكلامه عن الراديو؟",
          options: [
            { en: "It needed a new battery", ar: "يحتاج إلى بطارية جديدة" },
            { en: "Helen had damaged it", ar: "هيلين أتلفته" },
            { en: "He was going to ignore the order", ar: "سيتجاهل الأمر" },
            { en: "The mayor should come in person", ar: "على رئيس البلدية أن يأتي بنفسه" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "A Sudden Change of Heart",
        titleAr: "تغيّر مفاجئ في الرأي",
        lines: [
          {
            en: 'Twenty microphones were waiting on the pavement. "What\'s in the box, Mr. Harlan?" the reporters shouted.',
            ar: 'كان عشرون ميكروفوناً في الانتظار على الرصيف. صرخ الصحفيون: "ماذا في الخزنة يا سيد هارلان؟"',
          },
          {
            en: "Helen expected him to refuse. Instead, he hesitated, looked into the nearest camera and smiled.",
            ar: "توقّعت هيلين أن يرفض. لكنه تردّد ونظر إلى أقرب كاميرا وابتسم.",
          },
          {
            who: "Harlan",
            en: "Harlan's Bank has nothing to conceal. Let's open it, by all means, and put an end to this nonsense.",
            ar: "ليس عند بنك هارلان ما يخفيه. لنفتحها بكل سرور، ونضع حداً لهذا الهراء.",
          },
          {
            en: "An hour earlier, he had offered two million dollars to prevent it. The smile bothered Helen more than the pistol ever had.",
            ar: "قبل ساعة، كان قد عرض مليوني دولار ليمنع ذلك. أقلقت تلك الابتسامة هيلين أكثر مما أقلقها المسدس.",
          },
        ],
        question: {
          en: "Why was Helen uneasy about Harlan's decision?",
          ar: "لماذا أقلق قرار هارلان هيلين؟",
          options: [
            { en: "He had insulted the reporters", ar: "أهان الصحفيين" },
            { en: "He agreed far too willingly", ar: "وافق بسهولة مريبة" },
            { en: "He wanted to go in alone", ar: "أراد أن يدخل وحده" },
            { en: "He had forgotten his key", ar: "نسي مفتاحه" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Box 212",
        titleAr: "الخزنة 212",
        lines: [
          {
            en: "The vault smelled of cold metal. Olivia held the camera, and four million people held their breath.",
            ar: "كانت تفوح من الخزينة رائحة المعدن البارد. حملت أوليفيا الكاميرا، وحبس أربعة ملايين شخص أنفاسهم.",
          },
          {
            en: "Arthur turned the brass key. Harlan produced its twin from his left pocket and turned it without any hurry.",
            ar: "أدار آرثر المفتاح النحاسي. وأخرج هارلان توأمه من جيبه الأيسر وأداره من دون أي عجلة.",
          },
          {
            who: "Arthur",
            en: "Thirty years. I've dreamed about this sound.",
            ar: "ثلاثون عاماً. لقد حلمتُ بهذا الصوت.",
          },
          {
            en: "The little door swung open. Arthur bent down, looked inside and put out a hand to steady himself.",
            ar: "انفتح الباب الصغير. انحنى آرثر ونظر إلى الداخل، ومدّ يده ليستند إلى شيء.",
          },
          {
            en: "There was no ledger. There was nothing in box 212 but dust.",
            ar: "لم يكن هناك دفتر حسابات. لم يكن في الخزنة 212 إلا الغبار.",
          },
        ],
        question: {
          en: "What did they find in the box?",
          ar: "ماذا وجدوا في الخزنة؟",
          options: [
            { en: "The green ledger", ar: "دفتر الحسابات الأخضر" },
            { en: "Two million dollars", ar: "مليوني دولار" },
            { en: "A letter from Harlan", ar: "رسالة من هارلان" },
            { en: "Absolutely nothing useful", ar: "لا شيء مفيداً على الإطلاق" },
          ],
          answer: 3,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why did Harlan agree to open the box?",
      ar: "لماذا وافق هارلان على فتح الخزنة؟",
      options: [
        { en: "He already knew that it was empty", ar: "كان يعرف مسبقاً أنها فارغة" },
        { en: "He was afraid of Mrs. Whitlock", ar: "كان يخاف من السيدة ويتلوك" },
        { en: "He hoped to find the money there", ar: "كان يأمل أن يجد المال فيها" },
        { en: "The mayor forced him to do it", ar: "أجبره رئيس البلدية على ذلك" },
      ],
      answer: 0,
    },
    words: [
      { word: "volunteer", sentence: "He had never seen them ___.", hintAr: "يتطوّع." },
      { word: "lobby", sentence: "stood alone in the middle of the ___.", hintAr: "ردهة." },
      { word: "conceal", sentence: "Harlan's Bank has nothing to ___.", hintAr: "يخفي." },
      { word: "nonsense", sentence: "put an end to this ___.", hintAr: "هراء." },
      {
        word: "twin",
        sentence: "Harlan produced its ___ from his left pocket",
        hintAr: "توأم، نظير مطابق.",
      },
    ],
  },
  {
    slug: "nothing-was-stolen",
    order: 46,
    level: "B2",
    tone: "inspiring",
    icon: "heart",
    title: "Nothing Was Stolen",
    titleAr: "لم يُسرق شيء",
    summary:
      "The box is empty, the plan has failed, and Preston Harlan can't resist one last speech. The last episode.",
    summaryAr:
      "الخزنة فارغة، والخطة فشلت، وبريستون هارلان لا يستطيع مقاومة خطاب أخير. الحلقة الأخيرة.",
    cast: {
      Harlan: "russ",
      Helen: "zara",
      "Mrs. Whitlock": "autumn",
      Briggs: "calm-male",
      Arthur: "david",
    },
    sections: [
      {
        title: "A Vain Man",
        titleAr: "رجل مغرور",
        lines: [
          {
            en: "Harlan turned to the camera like a man who has just won an election.",
            ar: "التفت هارلان إلى الكاميرا كرجل فاز للتو في انتخابات.",
          },
          {
            who: "Harlan",
            en: "Of course it's empty, you pathetic old thief! I emptied it myself, the night before the trial!",
            ar: "بالطبع إنها فارغة أيها اللص العجوز البائس! أنا أفرغتها بنفسي، في الليلة التي سبقت المحاكمة!",
          },
          {
            en: "The echo travelled around the vault and came back. Nobody said a word.",
            ar: "دار الصدى في أرجاء الخزينة ثم عاد. لم ينطق أحد بكلمة.",
          },
          {
            who: "Helen",
            en: "This morning, you had no idea that box existed.",
            ar: "هذا الصباح، لم تكن تعرف بوجود تلك الخزنة.",
          },
          {
            en: "Harlan opened his mouth. For once in his life, there was no speech in it.",
            ar: "فتح هارلان فمه. ولأول مرة في حياته، لم يكن فيه خطاب.",
          },
        ],
        question: {
          en: "What was Harlan's fatal mistake?",
          ar: "ما خطأ هارلان القاتل؟",
          options: [
            { en: "He left his key in the lock", ar: "ترك مفتاحه في القفل" },
            { en: "He admitted having emptied the box", ar: "اعترف بأنه أفرغ الخزنة" },
            { en: "He tried to escape from the vault", ar: "حاول الهرب من الخزينة" },
            { en: "He offered money to the reporters", ar: "عرض المال على الصحفيين" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Real Plan",
        titleAr: "الخطة الحقيقية",
        lines: [
          {
            who: "Mrs. Whitlock",
            en: "Thank you, Preston. We knew it was empty, dear. I dusted that box for twenty-eight years.",
            ar: "شكراً لك يا بريستون. كنا نعرف أنها فارغة يا عزيزي. لقد مسحتُ الغبار عن تلك الخزنة ثمانية وعشرين عاماً.",
          },
          {
            who: "Mrs. Whitlock",
            en: "We never needed the ledger. We needed you, a camera and somebody to laugh at.",
            ar: "لم نكن نحتاج دفتر الحسابات أبداً. كنا نحتاجك أنت، وكاميرا، وشخصاً تسخر منه.",
          },
          {
            who: "Helen",
            en: "So the two million wasn't for the box, Mr. Harlan. It was for the silence.",
            ar: "إذن لم يكن المليونان ثمناً للخزنة يا سيد هارلان. كانا ثمناً للصمت.",
          },
          {
            who: "Briggs",
            en: "Mr. Harlan, what exactly did you empty out of that box, the night before the trial?",
            ar: "سيد هارلان، ما الذي أفرغته بالضبط من تلك الخزنة في الليلة التي سبقت المحاكمة؟",
          },
          {
            en: "Harlan demanded his lawyer. Four million witnesses watched him do it.",
            ar: "طالب هارلان بمحاميه. وشاهده أربعة ملايين شاهد وهو يفعل ذلك.",
          },
        ],
        question: {
          en: "What had the plan depended on all along?",
          ar: "على ماذا اعتمدت الخطة منذ البداية؟",
          options: [
            { en: "Harlan's need to show off", ar: "حاجة هارلان إلى التباهي" },
            { en: "The discovery of the ledger", ar: "العثور على دفتر الحسابات" },
            { en: "The mayor's secret support", ar: "دعم سري من رئيس البلدية" },
            { en: "A mistake by the police", ar: "خطأ من الشرطة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Eleven Witnesses",
        titleAr: "أحد عشر شاهداً",
        lines: [
          {
            en: "Holding up a bank is a serious crime, even with a water pistol, and Arthur expected to be punished.",
            ar: "السطو على بنك جريمة خطيرة، حتى لو كان بمسدس ماء، وكان آرثر يتوقّع أن يُعاقب.",
          },
          {
            en: "In court, all eleven hostages testified that they had attended a rather pleasant tea party.",
            ar: "في المحكمة، شهد الرهائن الأحد عشر جميعاً بأنهم حضروا حفلة شاي لطيفة إلى حد ما.",
          },
          {
            en: "The judge gave Arthur two hundred hours of community service, and she cancelled the conviction of 1996.",
            ar: "حكمت القاضية على آرثر بمئتي ساعة من خدمة المجتمع، وألغت إدانة عام 1996.",
          },
          {
            en: "It took her eleven minutes. Arthur had timed it.",
            ar: "استغرق ذلك منها إحدى عشرة دقيقة. كان آرثر قد حسب الوقت.",
          },
          {
            who: "Arthur",
            en: "I only wish that Ellen had been there. She'd have worn her green hat.",
            ar: "كنتُ أتمنّى فقط لو كانت إيلين هناك. لارتدت قبعتها الخضراء.",
          },
        ],
        question: {
          en: "What happened to Arthur's old conviction?",
          ar: "ماذا حدث لإدانة آرثر القديمة؟",
          options: [
            { en: "It was increased by six years", ar: "زيدت ست سنوات" },
            { en: "It was confirmed by the jury", ar: "أكّدتها هيئة المحلّفين" },
            { en: "It was transferred to Mrs. Whitlock", ar: "نُقلت إلى السيدة ويتلوك" },
            { en: "It was officially cancelled", ar: "أُلغيت رسمياً" },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "On Time",
        titleAr: "في الموعد",
        lines: [
          {
            en: "Arthur did his community service at a school, where he taught mathematics to children who hated it.",
            ar: "أدّى آرثر خدمة المجتمع في مدرسة، حيث علّم الرياضيات لأطفال يكرهونها.",
          },
          {
            en: "He finished his two hundred hours in March. He has never mentioned it to the children, because he has no intention of leaving.",
            ar: "أنهى ساعاته المئتين في مارس. لم يذكر ذلك للأطفال قط، لأنه لا ينوي الرحيل.",
          },
          {
            en: "In December, Helen received a parcel. It contained a long blue scarf, without a single dropped stitch.",
            ar: "في ديسمبر، تسلّمت هيلين طرداً. كان فيه وشاح أزرق طويل، من دون غرزة واحدة ساقطة.",
          },
          {
            en: 'The note said: "In case you ever need to hide something. Dorothy."',
            ar: 'قالت الورقة: "في حال احتجتِ يوماً أن تخفي شيئاً. دوروثي."',
          },
          {
            en: "The bank has a new name now, and a new photograph in the lobby. The clock above it has not lost a minute since.",
            ar: "صار للبنك اسم جديد الآن، وصورة جديدة في الردهة. والساعة فوقها لم تتأخر دقيقة واحدة منذ ذلك الحين.",
          },
        ],
        question: {
          en: "Why hasn't Arthur told the children?",
          ar: "لماذا لم يخبر آرثر الأطفال؟",
          options: [
            { en: "He is ashamed of his past", ar: "يخجل من ماضيه" },
            { en: "The judge has forbidden it", ar: "منعته القاضية" },
            { en: "He is going to keep teaching them", ar: "سيستمر في تعليمهم" },
            { en: "He has already left the school", ar: "غادر المدرسة" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What did Arthur truly win back?",
      ar: "ماذا استعاد آرثر حقاً؟",
      options: [
        { en: "His job as head cashier", ar: "وظيفته رئيساً للصندوق" },
        { en: "His good name", ar: "سمعته الطيبة" },
        { en: "The four hundred thousand dollars", ar: "الأربعمئة ألف دولار" },
        { en: "The green ledger", ar: "دفتر الحسابات الأخضر" },
      ],
      answer: 1,
    },
    words: [
      { word: "pathetic", sentence: "you ___ old thief!", hintAr: "بائس مثير للشفقة." },
      { word: "trial", sentence: "the night before the ___!", hintAr: "محاكمة." },
      { word: "testified", sentence: "all eleven hostages ___", hintAr: "شهد في المحكمة." },
      { word: "conviction", sentence: "she cancelled the ___ of 1996.", hintAr: "إدانة." },
      { word: "scarf", sentence: "a long blue ___", hintAr: "وشاح." },
    ],
  },
];

export const BOX_212_EXAMS: Record<string, PassageExamSeed> = {
  "ten-oh-four": [
    q(
      "How long has Helen been a negotiator?",
      "منذ متى تعمل هيلين مفاوِضة؟",
      3,
      ["For six months", "منذ ستة أشهر"],
      ["For eleven years", "منذ أحد عشر عاماً"],
      ["For thirty years", "منذ ثلاثين عاماً"],
      ["For sixteen years", "منذ ستة عشر عاماً"],
    ),
    tf(
      "The robber held his gun like an experienced criminal.",
      "كان اللص يمسك مسدسه كمجرم خبير.",
      false,
    ),
    q(
      "What deadline did the robber set?",
      "ما المهلة التي حدّدها اللص؟",
      0,
      ["Five in the afternoon", "الخامسة عصراً"],
      ["Four minutes past ten", "العاشرة وأربع دقائق"],
      ["Midnight", "منتصف الليل"],
      ["Lunchtime the next day", "وقت الغداء في اليوم التالي"],
    ),
    tf("Harlan worried about the bank's good name.", "قلق هارلان على سمعة البنك.", true),
    q(
      "What did the man do before announcing the robbery?",
      "ماذا فعل الرجل قبل أن يعلن السطو؟",
      2,
      ["He cut the telephone line", "قطع خط الهاتف"],
      ["He opened an account", "فتح حساباً"],
      ["He took off his hat", "خلع قبعته"],
      ["He asked for a cup of tea", "طلب كوب شاي"],
    ),
  ],
  "four-minutes-slow": [
    q(
      "What did Olivia say about the robber's character?",
      "ماذا قالت أوليفيا عن طباع اللص؟",
      0,
      ["That he was lovely", "إنه لطيف جداً"],
      ["That he was terrifying", "إنه مرعب"],
      ["That he was confused", "إنه مشوّش"],
      ["That he was arrogant", "إنه متكبّر"],
    ),
    tf("The clock had been wrong for many years.", "كانت الساعة غير مضبوطة منذ سنوات طويلة.", true),
    q(
      "What did Harlan claim about box 212?",
      "ماذا ادّعى هارلان عن الخزنة 212؟",
      3,
      ["It belonged to his father", "كانت لوالده"],
      ["It had been burned in a fire", "احترقت في حريق"],
      ["It was full of old records", "كانت مليئة بالسجلات القديمة"],
      ["He had not known about it before", "لم يكن يعرف بها من قبل"],
    ),
    tf(
      "The staff records arrived within ten minutes.",
      "وصلت سجلات الموظفين خلال عشر دقائق.",
      false,
    ),
    q(
      "Where were the staff photographs?",
      "أين كانت صور الموظفين؟",
      1,
      ["In Harlan's car", "في سيارة هارلان"],
      ["In the lobby", "في الردهة"],
      ["In the basement", "في القبو"],
      ["In the newspaper archive", "في أرشيف الجريدة"],
    ),
  ],
  "thirty-years-of-interest": [
    q(
      "How much money disappeared in 1996?",
      "كم من المال اختفى عام 1996؟",
      2,
      ["Two million dollars", "مليونا دولار"],
      ["Eleven thousand dollars", "أحد عشر ألف دولار"],
      ["Four hundred thousand dollars", "أربعمئة ألف دولار"],
      ["Six hundred dollars", "ستمئة دولار"],
    ),
    tf("Arthur's wife believed that he was guilty.", "كانت زوجة آرثر تعتقد أنه مذنب.", false),
    q(
      "When did Arthur give Harlan the evidence?",
      "متى أعطى آرثر الدليل لهارلان؟",
      0,
      ["On a Friday", "يوم جمعة"],
      ["On a Monday", "يوم اثنين"],
      ["On a Sunday", "يوم أحد"],
      ["After his release from prison", "بعد خروجه من السجن"],
    ),
    tf("Helen asked Briggs for more time.", "طلبت هيلين من بريغز وقتاً أكثر.", true),
    q(
      "How did Arthur react to the two million dollars?",
      "كيف كان رد آرثر على المليوني دولار؟",
      1,
      ["He asked for three million", "طلب ثلاثة ملايين"],
      ["He laughed and refused", "ضحك ورفض"],
      ["He became furious", "استشاط غضباً"],
      ["He accepted at once", "قبل فوراً"],
    ),
  ],
  "the-eleventh-hostage": [
    q(
      "What drink did Arthur order for Mrs. Whitlock?",
      "أي مشروب طلبه آرثر للسيدة ويتلوك؟",
      0,
      ["Peppermint tea", "شاي بالنعناع"],
      ["Black coffee", "قهوة سوداء"],
      ["Hot soup", "حساءً ساخناً"],
      ["Lemon water", "ماءً بالليمون"],
    ),
    tf(
      "Briggs thought the old lady was in shock.",
      "ظن بريغز أن السيدة المسنّة في حالة صدمة.",
      true,
    ),
    q(
      "What present did the bank give Dorothy when she left?",
      "ما الهدية التي قدّمها البنك لدوروثي عند تقاعدها؟",
      3,
      ["A gold ring", "خاتماً ذهبياً"],
      ["A blue coat", "معطفاً أزرق"],
      ["A week in Italy", "أسبوعاً في إيطاليا"],
      ["A clock", "ساعة"],
    ),
    tf(
      "Harlan failed to recognize his former secretary.",
      "لم يتعرّف هارلان على سكرتيرته السابقة.",
      false,
    ),
    q(
      "Where was Mrs. Whitlock sitting?",
      "أين كانت السيدة ويتلوك جالسة؟",
      2,
      ["Next to the main door", "بجانب الباب الرئيسي"],
      ["Behind the counter", "خلف المنضدة"],
      ["Under the clock", "تحت الساعة"],
      ["In Harlan's office", "في مكتب هارلان"],
    ),
  ],
  "the-key-in-the-wool": [
    q(
      "What color was the ledger that Mrs. Whitlock saw?",
      "ما لون دفتر الحسابات الذي رأته السيدة ويتلوك؟",
      3,
      ["Blue", "أزرق"],
      ["Black", "أسود"],
      ["Red", "أحمر"],
      ["Green", "أخضر"],
    ),
    tf("Arthur's grandson had chosen the pistol.", "حفيد آرثر هو من اختار المسدس.", true),
    q(
      "How did Mrs. Whitlock find Arthur again?",
      "كيف عثرت السيدة ويتلوك على آرثر من جديد؟",
      0,
      ["In the telephone book", "في دليل الهاتف"],
      ["Through the prison", "عن طريق السجن"],
      ["In a newspaper advertisement", "في إعلان بجريدة"],
      ["Through his grandson", "عن طريق حفيده"],
    ),
    tf("The bank found the key in her handbag.", "وجد البنك المفتاح في حقيبتها.", false),
    q(
      "Who gave the order to turn off the lights?",
      "من أمر بإطفاء الأضواء؟",
      1,
      ["Briggs", "بريغز"],
      ["The mayor", "رئيس البلدية"],
      ["Harlan", "هارلان"],
      ["Helen", "هيلين"],
    ),
  ],
  "lights-out": [
    q(
      "How much time did Briggs give Helen?",
      "كم من الوقت أعطى بريغز هيلين؟",
      1,
      ["One hour", "ساعة واحدة"],
      ["Ten minutes", "عشر دقائق"],
      ["Thirty minutes", "ثلاثين دقيقة"],
      ["Until midnight", "حتى منتصف الليل"],
    ),
    tf("Arthur wanted the hostages to protect him.", "أراد آرثر أن يحميه الرهائن.", false),
    q(
      "Who filmed the opening of the box?",
      "من صوّر فتح الخزنة؟",
      2,
      ["Briggs", "بريغز"],
      ["A reporter", "صحفي"],
      ["Olivia", "أوليفيا"],
      ["Helen", "هيلين"],
    ),
    tf("Harlan had a key to box 212.", "كان عند هارلان مفتاح للخزنة 212.", true),
    q(
      "Where was the crowd of reporters?",
      "أين كان حشد الصحفيين؟",
      3,
      ["Inside the vault", "داخل الخزينة"],
      ["On the roof", "على السطح"],
      ["In the lobby", "في الردهة"],
      ["On the pavement", "على الرصيف"],
    ),
  ],
  "nothing-was-stolen": [
    q(
      "How many people saw Harlan's confession?",
      "كم شخصاً شاهد اعتراف هارلان؟",
      0,
      ["Four million", "أربعة ملايين"],
      ["Eleven", "أحد عشر"],
      ["Two hundred", "مئتان"],
      ["Four thousand", "أربعة آلاف"],
    ),
    tf(
      "Mrs. Whitlock was surprised that the box was empty.",
      "تفاجأت السيدة ويتلوك بأن الخزنة فارغة.",
      false,
    ),
    q(
      "What did Arthur teach at the school?",
      "ماذا درّس آرثر في المدرسة؟",
      3,
      ["History", "التاريخ"],
      ["Knitting", "الحياكة"],
      ["Music", "الموسيقى"],
      ["Mathematics", "الرياضيات"],
    ),
    tf(
      "The hostages spoke kindly of Arthur in court.",
      "تحدّث الرهائن بلطف عن آرثر في المحكمة.",
      true,
    ),
    q(
      "What did Helen receive in December?",
      "ماذا تسلّمت هيلين في ديسمبر؟",
      1,
      ["A brass key", "مفتاحاً نحاسياً"],
      ["A handmade scarf", "وشاحاً مصنوعاً يدوياً"],
      ["A water pistol", "مسدس ماء"],
      ["A new clock", "ساعة جديدة"],
    ),
  ],
};
