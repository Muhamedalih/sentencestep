import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The sixth B1 series: "Notes to Myself", seven episodes about a journalist who has lost two years of her life and is warned by recordings and notes she made herself (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const NOTES_TO_MYSELF_EPISODES: PassageSeed[] = [
  {
    slug: "the-man-with-the-flowers",
    order: 48,
    level: "B1",
    tone: "serious",
    icon: "heart",
    title: "The Man with the Flowers",
    titleAr: "الرجل صاحب الزهور",
    summary:
      "Julia wakes up in a hospital and has lost two years of her life. The only person who can warn her is herself.",
    summaryAr:
      "تستيقظ جوليا في مستشفى وقد فقدت سنتين من حياتها. والشخص الوحيد الذي يستطيع أن يحذّرها هو نفسها.",
    cast: { Julia: "ash", Pat: "autumn", Adam: "calm-male" },
    sections: [
      {
        title: "The Wrong Year",
        titleAr: "السنة الخطأ",
        lines: [
          {
            en: "Julia Reed opened her eyes and saw a white ceiling that she didn't know.",
            ar: "فتحت جوليا ريد عينيها ورأت سقفاً أبيض لا تعرفه.",
          },
          {
            en: "Her head was aching, and her left arm was wrapped in a thick bandage.",
            ar: "كان رأسها يؤلمها، وذراعها اليسرى ملفوفة بضمادة سميكة.",
          },
          {
            who: "Pat",
            en: "Good morning, sunshine. I'm Pat, your nurse. Can you tell me what year it is?",
            ar: "صباح الخير يا مشرقة. أنا بات، ممرّضتك. هل تستطيعين أن تقولي لي في أي سنة نحن؟",
          },
          {
            en: "Julia answered at once. The nurse wrote something down and stopped smiling.",
            ar: "أجابت جوليا فوراً. كتبت الممرّضة شيئاً وتوقّفت عن الابتسام.",
          },
          { who: "Pat", en: "That was two years ago, dear.", ar: "كان ذلك قبل سنتين يا عزيزتي." },
        ],
        question: {
          en: "How did the nurse discover the problem?",
          ar: "كيف اكتشفت الممرّضة المشكلة؟",
          options: [
            { en: "She asked Julia what year it was", ar: "سألت جوليا في أي سنة هم" },
            { en: "She looked at Julia's arm", ar: "نظرت إلى ذراع جوليا" },
            { en: "She read a note on the bed", ar: "قرأت ورقة على السرير" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Two Empty Years",
        titleAr: "سنتان فارغتان",
        lines: [
          {
            who: "Pat",
            en: "You had a car crash on Friday night. You have a concussion, and some of your memory is gone.",
            ar: "تعرّضتِ لحادث سيارة ليلة الجمعة. عندك ارتجاج في الدماغ، وضاع جزء من ذاكرتك.",
          },
          { who: "Julia", en: "Will it come back?", ar: "هل ستعود؟" },
          {
            who: "Pat",
            en: "Sometimes it does, in little pieces. Sometimes it doesn't.",
            ar: "أحياناً تعود، في قطع صغيرة. وأحياناً لا تعود.",
          },
          {
            en: "Julia was a journalist. She asked questions for a living, and now she was the story.",
            ar: "كانت جوليا صحفية. كان عملها طرح الأسئلة، والآن صارت هي القصة.",
          },
          {
            en: "She tried to remember her last summer, her last birthday, her last breakfast. There was only fog.",
            ar: "حاولت أن تتذكّر صيفها الأخير، وعيد ميلادها الأخير، وفطورها الأخير. لم يكن هناك إلا ضباب.",
          },
        ],
        question: {
          en: "What did Pat say about Julia's memory?",
          ar: "ماذا قالت بات عن ذاكرة جوليا؟",
          options: [
            { en: "It will return by Friday", ar: "ستعود قبل يوم الجمعة" },
            { en: "It is gone for ever", ar: "ضاعت إلى الأبد" },
            { en: "It may or may not come back", ar: "قد تعود وقد لا تعود" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Blue Ink",
        titleAr: "حبر أزرق",
        lines: [
          {
            en: "In the afternoon, Pat came back to change the bandage. She unwrapped it slowly.",
            ar: "بعد الظهر، عادت بات لتغيّر الضمادة. فكّتها ببطء.",
          },
          {
            who: "Pat",
            en: "We weren't sure if we should wash this off. Did you write it?",
            ar: "لم نكن متأكدين إن كان علينا أن نغسل هذا. هل أنتِ من كتبه؟",
          },
          {
            en: "There were words on Julia's skin, in blue ink. The letters were crooked, but the handwriting was hers.",
            ar: "كانت هناك كلمات على جلد جوليا بحبر أزرق. كانت الحروف مائلة، لكن الخط خطها.",
          },
          { en: '"Don\'t trust the man with the flowers."', ar: '"لا تثقي بالرجل صاحب الزهور."' },
          {
            who: "Julia",
            en: "I must have written it after the crash. Before I passed out.",
            ar: "لا بد أنني كتبته بعد الحادث. قبل أن أفقد الوعي.",
          },
        ],
        question: {
          en: "Where was the message?",
          ar: "أين كانت الرسالة؟",
          options: [
            { en: "In her coat", ar: "في معطفها" },
            { en: "On her own arm", ar: "على ذراعها هي" },
            { en: "On the ceiling", ar: "على السقف" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "A Visitor",
        titleAr: "زائر",
        lines: [
          {
            en: "There was a soft knock at the door. Pat looked out and smiled.",
            ar: "كانت هناك طرقة خفيفة على الباب. نظرت بات إلى الخارج وابتسمت.",
          },
          {
            who: "Pat",
            en: "You've got a visitor. He's been sleeping in the corridor for three nights, poor man.",
            ar: "عندكِ زائر. إنه ينام في الممر منذ ثلاث ليالٍ، المسكين.",
          },
          {
            en: "A tall man with tired eyes came in. His shirt was wrinkled, and his hands were shaking a little.",
            ar: "دخل رجل طويل بعينين متعبتين. كان قميصه مجعّداً ويداه ترتجفان قليلاً.",
          },
          {
            en: "In those hands, he was holding a large bunch of yellow flowers.",
            ar: "وفي هاتين اليدين كان يحمل باقة كبيرة من الزهور الصفراء.",
          },
          {
            who: "Adam",
            en: "Julia? They told me you might not know me.",
            ar: "جوليا؟ قالوا لي إنكِ قد لا تعرفينني.",
          },
          { who: "Adam", en: "I'm Adam. I'm your husband.", ar: "أنا آدم. أنا زوجك." },
        ],
        question: {
          en: "What did the visitor say?",
          ar: "ماذا قال الزائر؟",
          options: [
            { en: "He was married to Julia", ar: "إنه زوج جوليا" },
            { en: "He was her doctor", ar: "إنه طبيبها" },
            { en: "He had caused the crash", ar: "إنه تسبّب في الحادث" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why is Julia afraid of Adam?",
      ar: "لماذا تخاف جوليا من آدم؟",
      options: [
        { en: "He shouted at the nurse", ar: "صرخ على الممرّضة" },
        {
          en: "He came with flowers, just as her note warned",
          ar: "جاء ومعه زهور، تماماً كما حذّرت كتابتها",
        },
        { en: "He knows what year it is", ar: "يعرف في أي سنة هم" },
      ],
      answer: 1,
    },
    words: [
      { word: "concussion", sentence: "You have a ___", hintAr: "ارتجاج في الدماغ." },
      { word: "memory", sentence: "some of your ___ is gone.", hintAr: "ذاكرة." },
      { word: "fog", sentence: "There was only ___.", hintAr: "ضباب." },
      { word: "wrapped", sentence: "her left arm was ___ in a thick bandage.", hintAr: "ملفوف." },
      { word: "visitor", sentence: "You've got a ___.", hintAr: "زائر." },
    ],
  },
  {
    slug: "a-stranger-at-home",
    order: 49,
    level: "B1",
    tone: "serious",
    icon: "house",
    title: "A Stranger at Home",
    titleAr: "غريب في البيت",
    summary:
      "Julia goes home with a man she doesn't know. She gives him a test, and he gets every answer right.",
    summaryAr: "تعود جوليا إلى البيت مع رجل لا تعرفه. تمتحنه، فيجيب عن كل سؤال بشكل صحيح.",
    cast: { Julia: "ash", Adam: "calm-male" },
    sections: [
      {
        title: "Questions",
        titleAr: "أسئلة",
        lines: [
          {
            en: "The house had a red door and a garden full of herbs. Julia had never seen it before.",
            ar: "كان للبيت باب أحمر وحديقة مليئة بالأعشاب. لم تره جوليا من قبل.",
          },
          {
            en: "According to Adam, she had chosen the door herself.",
            ar: "حسب كلام آدم، هي من اختارت الباب بنفسها.",
          },
          {
            who: "Julia",
            en: "I'm going to ask you some questions. If you're my husband, they'll be easy.",
            ar: "سأطرح عليك بعض الأسئلة. إذا كنتَ زوجي، فستكون سهلة.",
          },
          {
            who: "Adam",
            en: "You interviewed me on our first date too. You brought a notebook.",
            ar: "لقد أجريتِ معي مقابلة في أول موعد لنا أيضاً. أحضرتِ دفتراً.",
          },
          { who: "Julia", en: "What do I take in my coffee?", ar: "ماذا أضع في قهوتي؟" },
          {
            who: "Adam",
            en: "Three sugars. You tell people it's one.",
            ar: "ثلاث ملاعق سكر. وتقولين للناس إنها واحدة.",
          },
        ],
        question: {
          en: "How did Julia test Adam?",
          ar: "كيف امتحنت جوليا آدم؟",
          options: [
            { en: "She hid his keys", ar: "أخفت مفاتيحه" },
            { en: "She called his mother", ar: "اتّصلت بأمه" },
            { en: "She asked about her own habits", ar: "سألته عن عاداتها هي" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Empty Frame",
        titleAr: "الإطار الفارغ",
        lines: [
          {
            en: "He knew about her fear of moths. He knew the song she sang when she was nervous.",
            ar: "كان يعرف خوفها من العث. وكان يعرف الأغنية التي تغنّيها عندما تتوتّر.",
          },
          {
            en: "On the wall of the stairs, there were seven frames with holiday photos. The eighth was empty.",
            ar: "على جدار الدرج كانت هناك سبعة إطارات فيها صور عطلات. وكان الثامن فارغاً.",
          },
          { who: "Julia", en: "What was in this one?", ar: "ماذا كان في هذا؟" },
          {
            who: "Adam",
            en: "Our wedding. You took it down about a month ago. You never said why.",
            ar: "زفافنا. أنزلتِها قبل نحو شهر. ولم تقولي السبب أبداً.",
          },
          {
            en: "Julia looked at her left hand. There was a pale line on her finger, but there was no ring.",
            ar: "نظرت جوليا إلى يدها اليسرى. كان على إصبعها خط باهت، لكن لم يكن هناك خاتم.",
          },
        ],
        question: {
          en: "What was missing from Julia's hand?",
          ar: "ما الذي كان مفقوداً من يد جوليا؟",
          options: [
            { en: "Her wedding ring", ar: "خاتم زواجها" },
            { en: "Her watch", ar: "ساعتها" },
            { en: "Her glove", ar: "قفازها" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Old Hiding Place",
        titleAr: "المخبأ القديم",
        lines: [
          {
            en: "That night, she couldn't sleep. She asked herself one question: where would I hide something?",
            ar: "في تلك الليلة، لم تستطع النوم. سألت نفسها سؤالاً واحداً: أين كنتُ سأخفي شيئاً؟",
          },
          {
            en: "When she was a girl, she had always hidden her money in the kitchen, in the tin where nobody looked.",
            ar: "عندما كانت طفلة، كانت تخبّئ نقودها دائماً في المطبخ، في العلبة التي لا ينظر فيها أحد.",
          },
          {
            en: "She took it down from the cupboard. She pushed her fingers into the coffee and felt paper.",
            ar: "أنزلتها من الخزانة. أدخلت أصابعها في القهوة وشعرت بورقة.",
          },
          {
            en: 'It was her handwriting again, neat and calm this time: "He\'s lying about Friday."',
            ar: 'كان خطها مرة أخرى، مرتّباً وهادئاً هذه المرة: "إنه يكذب بشأن يوم الجمعة."',
          },
        ],
        question: {
          en: "How did Julia find the second note?",
          ar: "كيف وجدت جوليا الورقة الثانية؟",
          options: [
            { en: "Adam gave it to her", ar: "أعطاها آدم إياها" },
            { en: "She looked in her childhood hiding place", ar: "بحثت في مخبأ طفولتها" },
            { en: "It fell out of a frame", ar: "سقطت من إطار" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Friday",
        titleAr: "الجمعة",
        lines: [
          {
            en: "At breakfast, she tried to sound relaxed.",
            ar: "على الفطور، حاولت أن يبدو صوتها هادئاً.",
          },
          {
            who: "Julia",
            en: "Where were you on Friday, when I had the crash?",
            ar: "أين كنتَ يوم الجمعة عندما وقع لي الحادث؟",
          },
          {
            en: "Adam was good at many things, but his ears turned red.",
            ar: "كان آدم جيداً في أشياء كثيرة، لكن أذنيه احمرّتا.",
          },
          {
            who: "Adam",
            en: "Here. At home. I was watching football.",
            ar: "هنا. في البيت. كنتُ أشاهد كرة القدم.",
          },
          {
            en: "While he was washing the cups, she put her hand into the pocket of his coat.",
            ar: "وبينما كان يغسل الأكواب، أدخلت يدها في جيب معطفه.",
          },
          {
            en: "She found a receipt from a gas station. Friday, 9:52 p.m., Mill Road. It was the road where she had crashed.",
            ar: "وجدت إيصالاً من محطة وقود. الجمعة 9:52 مساءً، طريق ميل. كان الطريق الذي وقع فيه حادثها.",
          },
        ],
        question: {
          en: "What did the receipt prove?",
          ar: "ماذا أثبت الإيصال؟",
          options: [
            { en: "Adam had bought the flowers", ar: "اشترى آدم الزهور" },
            { en: "Adam loved football", ar: "يحب آدم كرة القدم" },
            { en: "Adam had been near the crash", ar: "كان آدم قرب مكان الحادث" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why is Julia confused about Adam?",
      ar: "لماذا جوليا محتارة بشأن آدم؟",
      options: [
        {
          en: "He knows her very well, but he is hiding something",
          ar: "يعرفها جيداً جداً، لكنه يخفي شيئاً",
        },
        { en: "He answers all her questions wrong", ar: "يجيب عن كل أسئلتها خطأً" },
        { en: "He wants her to leave the house", ar: "يريدها أن تترك البيت" },
      ],
      answer: 0,
    },
    words: [
      { word: "herbs", sentence: "a garden full of ___.", hintAr: "أعشاب عطرية." },
      { word: "moths", sentence: "He knew about her fear of ___.", hintAr: "حشرات العث." },
      { word: "cupboard", sentence: "She took it down from the ___.", hintAr: "خزانة." },
      { word: "relaxed", sentence: "she tried to sound ___.", hintAr: "مرتاح، هادئ." },
      { word: "receipt", sentence: "She found a ___ from a gas station.", hintAr: "إيصال." },
    ],
  },
  {
    slug: "the-editor",
    order: 50,
    level: "B1",
    tone: "serious",
    icon: "briefcase",
    title: "The Editor",
    titleAr: "رئيس التحرير",
    summary:
      "Everybody loves Mr. Vance. He brings chocolates, he tells jokes, and he only wants one little thing.",
    summaryAr:
      "الجميع يحب السيد فانس. يحضر الشوكولاتة ويروي النكات، ولا يريد إلا شيئاً صغيراً واحداً.",
    cast: { "Mr. Vance": "david", Julia: "ash", Adam: "calm-male", Kim: "zara" },
    sections: [
      {
        title: "Chocolates",
        titleAr: "شوكولاتة",
        lines: [
          {
            en: "On Monday, a silver-haired man in a beautiful suit rang the bell. Julia remembered him at once.",
            ar: "يوم الاثنين، رنّ الجرس رجل فضّي الشعر يرتدي بدلة جميلة. تذكّرته جوليا فوراً.",
          },
          {
            en: "He was her boss. Harold Vance had been the editor of the City Post for twenty years.",
            ar: 'كان رئيسها في العمل. هارولد فانس رئيس تحرير "سيتي بوست" منذ عشرين عاماً.',
          },
          {
            who: "Mr. Vance",
            en: "My favorite journalist! I brought chocolates. Flowers are for sad people.",
            ar: "صحفيتي المفضّلة! أحضرتُ شوكولاتة. الزهور للحزانى.",
          },
          {
            en: "He told two jokes, he admired the garden, and he picked a leaf off his jacket, next to the white rose he wore every day.",
            ar: "روى نكتتين، وأُعجب بالحديقة، وأزال ورقة شجر عن سترته، بجانب الوردة البيضاء التي يضعها كل يوم.",
          },
          {
            en: "For the first time since the crash, Julia felt safe.",
            ar: "لأول مرة منذ الحادث، شعرت جوليا بالأمان.",
          },
        ],
        question: {
          en: "Why did Julia feel safe with Mr. Vance?",
          ar: "لماذا شعرت جوليا بالأمان مع السيد فانس؟",
          options: [
            { en: "She remembered him from before", ar: "كانت تتذكّره من قبل" },
            { en: "He was her father", ar: "كان والدها" },
            { en: "He was a police officer", ar: "كان شرطياً" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "One Little Thing",
        titleAr: "شيء صغير واحد",
        lines: [
          {
            who: "Mr. Vance",
            en: "Before I go, one little thing. The office needs your laptop. Just some boring updates.",
            ar: "قبل أن أذهب، شيء صغير واحد. المكتب يحتاج حاسوبك. مجرد تحديثات مملّة.",
          },
          {
            en: "Adam frowned, but Julia had already handed it over.",
            ar: "عبس آدم، لكن جوليا كانت قد سلّمته إياه.",
          },
          {
            who: "Mr. Vance",
            en: "Were you working on anything special, before the crash? Do you remember?",
            ar: "هل كنتِ تعملين على شيء خاص قبل الحادث؟ هل تتذكّرين؟",
          },
          {
            who: "Julia",
            en: "Nothing. Two years are just gone.",
            ar: "لا شيء. سنتان ضاعتا ببساطة.",
          },
          {
            who: "Mr. Vance",
            en: "Poor girl. Don't force it. Some things are better forgotten.",
            ar: "يا مسكينة. لا تجهدي نفسك. بعض الأشياء من الأفضل أن تُنسى.",
          },
        ],
        question: {
          en: "What did Mr. Vance take away?",
          ar: "ماذا أخذ السيد فانس معه؟",
          options: [
            { en: "Her notebook", ar: "دفترها" },
            { en: "A photo frame", ar: "إطار صورة" },
            { en: "Her work computer", ar: "حاسوب عملها" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Truth About Friday",
        titleAr: "الحقيقة عن يوم الجمعة",
        lines: [
          {
            en: "When the door closed, Julia put the receipt on the table in front of Adam.",
            ar: "عندما أُغلق الباب، وضعت جوليا الإيصال على الطاولة أمام آدم.",
          },
          { who: "Julia", en: "Football? On Mill Road?", ar: "كرة قدم؟ في طريق ميل؟" },
          {
            who: "Adam",
            en: "You called me that night. You said somebody was following your car, and then the line went dead.",
            ar: "اتّصلتِ بي تلك الليلة. قلتِ إن أحداً يلاحق سيارتك، ثم انقطع الخط.",
          },
          {
            who: "Adam",
            en: "I drove up and down that road until I found you. I've never been so frightened in my life.",
            ar: "قدتُ السيارة ذهاباً وإياباً في ذلك الطريق حتى وجدتك. لم أخف هكذا في حياتي قط.",
          },
          { who: "Julia", en: "Then why did you lie?", ar: "إذن لماذا كذبت؟" },
          {
            who: "Adam",
            en: 'Because a week before, you made me promise. "If anything happens to me, say you know nothing."',
            ar: 'لأنكِ قبل أسبوع جعلتِني أعدك. "إذا حدث لي شيء، قل إنك لا تعرف شيئاً."',
          },
        ],
        question: {
          en: "Why had Adam been on Mill Road?",
          ar: "لماذا كان آدم في طريق ميل؟",
          options: [
            { en: "He was following her", ar: "كان يلاحقها" },
            { en: "He was looking for her", ar: "كان يبحث عنها" },
            { en: "He was watching football", ar: "كان يشاهد كرة القدم" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Behind the Paper",
        titleAr: "خلف الورق",
        lines: [
          {
            en: "Julia's best friend at work, Kim, called that evening. She was whispering.",
            ar: "اتّصلت كيم، أفضل صديقات جوليا في العمل، في ذلك المساء. كانت تهمس.",
          },
          {
            who: "Kim",
            en: "You had a secret story. You wouldn't tell me. You only said it was about somebody we all liked.",
            ar: "كان عندكِ قصة سرّية. لم تقبلي أن تخبريني. قلتِ فقط إنها عن شخص نحبه جميعاً.",
          },
          {
            en: "Julia went to the stairs and took down the empty frame. She turned it over and opened the back.",
            ar: "ذهبت جوليا إلى الدرج وأنزلت الإطار الفارغ. قلبته وفتحت ظهره.",
          },
          {
            en: "A third note was waiting behind the grey paper.",
            ar: "كانت ورقة ثالثة تنتظر خلف الورق الرمادي.",
          },
          { en: 'It said: "4417. Don\'t tell Adam."', ar: 'كُتب فيها: "4417. لا تخبري آدم."' },
        ],
        question: {
          en: "What did Kim know about the secret story?",
          ar: "ماذا كانت كيم تعرف عن القصة السرّية؟",
          options: [
            { en: "It was about a person everyone liked", ar: "كانت عن شخص يحبه الجميع" },
            { en: "It was about a famous singer", ar: "كانت عن مغنٍّ مشهور" },
            { en: "It was already printed", ar: "كانت قد طُبعت" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What should Julia find suspicious about Mr. Vance's visit?",
      ar: "ما الذي يجب أن يثير شك جوليا في زيارة السيد فانس؟",
      options: [
        { en: "He told her two bad jokes", ar: "روى لها نكتتين سيئتين" },
        { en: "He didn't eat any chocolate", ar: "لم يأكل أي شوكولاتة" },
        {
          en: "He wanted her laptop and asked what she remembered",
          ar: "أراد حاسوبها وسألها عمّا تتذكّره",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "journalist", sentence: "My favorite ___!", hintAr: "صحفي." },
      { word: "rose", sentence: "the white ___ he wore every day.", hintAr: "وردة." },
      {
        word: "frowned",
        sentence: "Adam ___, but Julia had already handed it over.",
        hintAr: "عبس.",
      },
      { word: "updates", sentence: "Just some boring ___.", hintAr: "تحديثات." },
      { word: "frame", sentence: "took down the empty ___.", hintAr: "إطار." },
    ],
  },
  {
    slug: "the-number",
    order: 51,
    level: "B1",
    tone: "serious",
    icon: "waves",
    title: "Forty-Four Seventeen",
    titleAr: "أربعة وأربعون سبعة عشر",
    summary:
      "Julia has a number and no idea what it means. The answer smells of water and old towels.",
    summaryAr: "عند جوليا رقم ولا تعرف معناه. والجواب تفوح منه رائحة الماء والمناشف القديمة.",
    cast: { Kim: "zara", Julia: "ash" },
    sections: [
      {
        title: "Guessing",
        titleAr: "تخمين",
        lines: [
          {
            en: "It wasn't a birthday, and it wasn't an address. It didn't open her phone or her bank account.",
            ar: "لم يكن تاريخ ميلاد، ولم يكن عنواناً. لم يفتح هاتفها ولا حسابها في البنك.",
          },
          {
            who: "Kim",
            en: "Maybe it's the price of something. Maybe you were buying a very ugly car.",
            ar: "ربما هو سعر شيء ما. ربما كنتِ تشترين سيارة قبيحة جداً.",
          },
          {
            en: "They were sitting in Kim's kitchen. Julia had told Adam that she was going for a walk.",
            ar: "كانتا جالستين في مطبخ كيم. كانت جوليا قد قالت لآدم إنها ذاهبة لتتمشّى.",
          },
          {
            who: "Julia",
            en: "I lied to him, and my ears didn't even turn red. What kind of wife am I?",
            ar: "كذبتُ عليه، ولم تحمرّ أذناي حتى. أي نوع من الزوجات أنا؟",
          },
          {
            who: "Kim",
            en: "A careful one. You always had a reason.",
            ar: "زوجة حذرة. كان عندكِ دائماً سبب.",
          },
        ],
        question: {
          en: "How did Julia feel about lying to Adam?",
          ar: "كيف شعرت جوليا لأنها كذبت على آدم؟",
          options: [
            { en: "She thought it was funny", ar: "ظنت أنه مضحك" },
            { en: "She was proud of it", ar: "كانت فخورة به" },
            { en: "She felt bad about it", ar: "شعرت بالسوء" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Smell",
        titleAr: "الرائحة",
        lines: [
          {
            en: "Kim held the note up to the window. Then she held it up to her nose.",
            ar: "رفعت كيم الورقة نحو النافذة. ثم رفعتها إلى أنفها.",
          },
          {
            who: "Kim",
            en: "That's strange. It smells like a swimming pool.",
            ar: "هذا غريب. رائحتها مثل مسبح.",
          },
          {
            en: "Julia turned the paper over. On the back, very small, there was a printed blue fish.",
            ar: "قلبت جوليا الورقة. على ظهرها كانت سمكة زرقاء مطبوعة صغيرة جداً.",
          },
          {
            who: "Julia",
            en: "I know that fish. It's on the tickets at the City Pool. I used to swim there every Tuesday.",
            ar: "أعرف تلك السمكة. إنها على تذاكر مسبح المدينة. كنتُ أسبح هناك كل ثلاثاء.",
          },
        ],
        question: {
          en: "What helped them to understand the note?",
          ar: "ما الذي ساعدهما على فهم الورقة؟",
          options: [
            { en: "Its smell and a picture of a fish", ar: "رائحتها وصورة سمكة" },
            { en: "A phone call from Adam", ar: "اتصال من آدم" },
            { en: "A story in the newspaper", ar: "قصة في الجريدة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Locker Nine",
        titleAr: "الخزانة رقم تسعة",
        lines: [
          {
            en: "At the City Pool, the number opened a locker at the end of the last row.",
            ar: "في مسبح المدينة، فتح الرقم خزانة في آخر صف.",
          },
          {
            en: "Inside, under an old green towel, lay a small voice recorder.",
            ar: "بداخلها، تحت منشفة خضراء قديمة، كان هناك جهاز تسجيل صوت صغير.",
          },
          {
            en: "There was also an envelope. When Julia shook it, something gold fell into her hand.",
            ar: "كان هناك ظرف أيضاً. عندما هزّته جوليا، سقط في يدها شيء ذهبي.",
          },
          {
            who: "Kim",
            en: "Your wedding ring! You told everyone at work that you'd lost it.",
            ar: "خاتم زواجك! قلتِ للجميع في العمل إنكِ أضعتِه.",
          },
          {
            en: "Julia tried it on. It fitted perfectly over the pale line.",
            ar: "جرّبته جوليا. كان مناسباً تماماً فوق الخط الباهت.",
          },
        ],
        question: {
          en: "What did Julia learn about her ring?",
          ar: "ماذا عرفت جوليا عن خاتمها؟",
          options: [
            { en: "Adam had sold it", ar: "باعه آدم" },
            { en: "She had hidden it herself", ar: "هي نفسها أخفته" },
            { en: "It belonged to Kim", ar: "كان لكيم" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Two Men Smiling",
        titleAr: "رجلان يبتسمان",
        lines: [
          {
            en: "At the very bottom of the locker was a photograph from some public event.",
            ar: "في أسفل الخزانة تماماً كانت صورة من مناسبة عامة.",
          },
          {
            en: 'Two men in suits were shaking hands and smiling at the camera. Behind them, a sign said "Children\'s Hospital".',
            ar: 'كان رجلان ببدلتين يتصافحان ويبتسمان للكاميرا. وخلفهما لافتة تقول "مستشفى الأطفال".',
          },
          {
            who: "Kim",
            en: "That's Mr. Vance, on the left. Who's the other one?",
            ar: "هذا السيد فانس، على اليسار. من الآخر؟",
          },
          {
            en: "Julia's mouth went dry. She had eaten breakfast with the other one.",
            ar: "جفّ فم جوليا. لقد تناولت الفطور مع الآخر.",
          },
          {
            who: "Julia",
            en: "It's Adam. And this morning, he told me they had never met.",
            ar: "إنه آدم. وهذا الصباح قال لي إنهما لم يلتقيا قط.",
          },
        ],
        question: {
          en: "Why did the photo frighten Julia?",
          ar: "لماذا أخافت الصورة جوليا؟",
          options: [
            { en: "It showed her crash", ar: "أظهرت حادثها" },
            { en: "She wasn't in it", ar: "لم تكن هي فيها" },
            { en: "Adam had lied about knowing Mr. Vance", ar: "كذب آدم بشأن معرفته بالسيد فانس" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What makes the locker so important?",
      ar: "ما الذي يجعل الخزانة مهمة جداً؟",
      options: [
        {
          en: "It holds things that Julia hid before the crash",
          ar: "فيها أشياء أخفتها جوليا قبل الحادث",
        },
        { en: "It belongs to Mr. Vance", ar: "إنها للسيد فانس" },
        { en: "It is full of money", ar: "إنها مليئة بالمال" },
      ],
      answer: 0,
    },
    words: [
      { word: "shook", sentence: "When Julia ___ it, something gold fell", hintAr: "هزّ." },
      { word: "wife", sentence: "What kind of ___ am I?", hintAr: "زوجة." },
      { word: "locker", sentence: "the number opened a ___", hintAr: "خزانة صغيرة بقفل." },
      { word: "towel", sentence: "under an old green ___", hintAr: "منشفة." },
      {
        word: "fitted",
        sentence: "It ___ perfectly over the pale line.",
        hintAr: "كان على المقاس.",
      },
    ],
  },
  {
    slug: "my-own-voice",
    order: 52,
    level: "B1",
    tone: "serious",
    icon: "music",
    title: "My Own Voice",
    titleAr: "صوتي أنا",
    summary:
      "Julia presses the button and listens to a woman who knows everything. The woman is herself.",
    summaryAr: "تضغط جوليا الزر وتستمع إلى امرأة تعرف كل شيء. وتلك المرأة هي نفسها.",
    cast: { Julia: "ash", Adam: "calm-male" },
    sections: [
      {
        title: "Play",
        titleAr: "تشغيل",
        lines: [
          {
            en: "Julia sat down on the bench between the lockers. Kim had gone to get the car.",
            ar: "جلست جوليا على المقعد بين الخزائن. كانت كيم قد ذهبت لتحضر السيارة.",
          },
          {
            en: "She pressed the button, and a tired voice filled the empty room.",
            ar: "ضغطت الزر، فملأ صوت متعب الغرفة الفارغة.",
          },
          {
            who: "Julia",
            en: '"My name is Julia Reed. If you\'re listening to this, then I was right to be afraid."',
            ar: '"اسمي جوليا ريد. إذا كنتَ تستمع إلى هذا، فقد كنتُ محقّة في خوفي."',
          },
          {
            en: "It was the strangest interview of her life: the journalist and the witness were the same person.",
            ar: "كانت أغرب مقابلة في حياتها: الصحفية والشاهدة شخص واحد.",
          },
        ],
        question: {
          en: "Whose voice did Julia hear?",
          ar: "صوت من سمعت جوليا؟",
          options: [
            { en: "The voice of Kim", ar: "صوت كيم" },
            { en: "Her own voice", ar: "صوتها هي" },
            { en: "The voice of a detective", ar: "صوت محقّق" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Children's Wing",
        titleAr: "جناح الأطفال",
        lines: [
          {
            who: "Julia",
            en: '"Our readers gave two million dollars to build a new wing for the children\'s hospital."',
            ar: '"تبرّع قرّاؤنا بمليوني دولار لبناء جناح جديد لمستشفى الأطفال."',
          },
          {
            who: "Julia",
            en: '"Nobody has built anything. I went there. It\'s a field with one goat in it."',
            ar: '"لم يبنِ أحد شيئاً. ذهبتُ إلى هناك. إنه حقل فيه معزاة واحدة."',
          },
          {
            who: "Julia",
            en: '"He says the donations were sent to the builders on a Friday. He\'s lying about Friday."',
            ar: '"يقول إن التبرّعات أُرسلت إلى البنّائين يوم جمعة. إنه يكذب بشأن يوم الجمعة."',
          },
          {
            en: "Julia stopped the recorder. The second note had never been about the crash, or about Adam's football.",
            ar: "أوقفت جوليا الجهاز. الورقة الثانية لم تكن قط عن الحادث، ولا عن كرة القدم التي ذكرها آدم.",
          },
        ],
        question: {
          en: "What had really happened to the two million dollars?",
          ar: "ماذا حدث حقاً للمليوني دولار؟",
          options: [
            { en: "It was never used to build the wing", ar: "لم تُستعمل قط لبناء الجناح" },
            { en: "It was given back to the readers", ar: "أُعيدت إلى القرّاء" },
            { en: "It was spent on a farm", ar: "أُنفقت على مزرعة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "A Terrible Liar",
        titleAr: "كذّاب فاشل",
        lines: [
          {
            who: "Julia",
            en: '"Adam is the builder. He signed the contract, shook the man\'s hand and never got one dollar."',
            ar: '"آدم هو البنّاء. وقّع العقد وصافح الرجل ولم يستلم دولاراً واحداً."',
          },
          {
            who: "Julia",
            en: "\"I hid my ring, so nobody would connect him with my story. He doesn't know, and he mustn't.\"",
            ar: '"أخفيتُ خاتمي كي لا يربط أحد بينه وبين قصتي. إنه لا يعرف، ويجب ألا يعرف."',
          },
          {
            who: "Julia",
            en: "\"He's a terrible liar. His ears turn red. That's why I married him.\"",
            ar: '"إنه كذّاب فاشل. تحمرّ أذناه. لهذا تزوّجته."',
          },
          {
            en: "Julia laughed, and then she noticed that her face was wet.",
            ar: "ضحكت جوليا، ثم لاحظت أن وجهها مبلّل.",
          },
          {
            who: "Julia",
            en: '"And the man with the flowers is—"',
            ar: '"والرجل صاحب الزهور هو—"',
          },
          {
            en: "The small light on the recorder turned red, then black. The battery was dead.",
            ar: "تحوّل الضوء الصغير في الجهاز إلى الأحمر ثم انطفأ. نفدت البطارية.",
          },
        ],
        question: {
          en: "Why had Julia hidden her ring?",
          ar: "لماذا أخفت جوليا خاتمها؟",
          options: [
            { en: "She wanted to sell it", ar: "أرادت أن تبيعه" },
            { en: "She was angry with Adam", ar: "كانت غاضبة من آدم" },
            { en: "She wanted to protect Adam", ar: "أرادت أن تحمي آدم" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Red Ears",
        titleAr: "أذنان حمراوان",
        lines: [
          {
            en: "Something moved behind her. Adam was standing at the end of the lockers with her coat over his arm.",
            ar: "تحرّك شيء خلفها. كان آدم واقفاً في آخر الخزائن ومعطفها على ذراعه.",
          },
          {
            who: "Adam",
            en: "It's cold outside. Kim told me where you were. I'm sorry, I said I'd never met him.",
            ar: "الجو بارد في الخارج. أخبرتني كيم أين أنتِ. أنا آسف، قلتُ إنني لم ألتقِ به قط.",
          },
          {
            who: "Adam",
            en: "I didn't want you to worry about money. We've been broke since that contract.",
            ar: "لم أرد أن تقلقي بشأن المال. نحن مفلسان منذ ذلك العقد.",
          },
          {
            en: "His ears were as red as their front door. Julia held up her hand and showed him the ring.",
            ar: "كانت أذناه حمراوين مثل باب بيتهما. رفعت جوليا يدها وأرته الخاتم.",
          },
          {
            en: 'On the wall beside them hung that day\'s City Post: "Tonight, a prize for the man who helped our children."',
            ar: 'على الجدار بجانبهما كانت معلّقة جريدة "سيتي بوست" لذلك اليوم: "الليلة، جائزة للرجل الذي ساعد أطفالنا."',
          },
          {
            en: "Under the words, Harold Vance was smiling. In his jacket, as always, there was a fresh white rose.",
            ar: "تحت الكلمات كان هارولد فانس يبتسم. وفي سترته، كالعادة، وردة بيضاء ندية.",
          },
        ],
        question: {
          en: "What did the newspaper show?",
          ar: "ماذا أظهرت الجريدة؟",
          options: [
            { en: "Adam signing a contract", ar: "آدم يوقّع عقداً" },
            { en: "Mr. Vance wearing his white rose", ar: "السيد فانس ومعه وردته البيضاء" },
            { en: "Julia's car after the crash", ar: "سيارة جوليا بعد الحادث" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: 'Who is "the man with the flowers"?',
      ar: 'من هو "الرجل صاحب الزهور"؟',
      options: [
        { en: "Mr. Vance, who wears a rose every day", ar: "السيد فانس، الذي يضع وردة كل يوم" },
        { en: "Adam, who came to the hospital", ar: "آدم، الذي جاء إلى المستشفى" },
        { en: "A man who sells flowers at the pool", ar: "رجل يبيع الزهور عند المسبح" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "witness",
        sentence: "the journalist and the ___ were the same person.",
        hintAr: "شاهد.",
      },
      { word: "donations", sentence: "the ___ were sent to the builders", hintAr: "تبرّعات." },
      { word: "builder", sentence: "Adam is the ___.", hintAr: "بنّاء." },
      { word: "liar", sentence: "He's a terrible ___.", hintAr: "كذّاب." },
      { word: "broke", sentence: "We've been ___ since that contract.", hintAr: "مفلس." },
    ],
  },
  {
    slug: "the-white-rose",
    order: 53,
    level: "B1",
    tone: "serious",
    icon: "briefcase",
    title: "The White Rose",
    titleAr: "الوردة البيضاء",
    summary:
      "They know who did it, but they can't prove a single thing. So Julia decides to use the only weapon she has.",
    summaryAr:
      "يعرفون من الفاعل، لكنهم لا يستطيعون إثبات شيء واحد. فتقرّر جوليا أن تستعمل السلاح الوحيد الذي عندها.",
    cast: { Kim: "zara", Julia: "ash", Adam: "calm-male", "Mr. Vance": "david" },
    sections: [
      {
        title: "No Evidence",
        titleAr: "لا دليل",
        lines: [
          {
            en: "That afternoon, four hours before the ceremony, three people sat around Kim's kitchen table.",
            ar: "في ذلك العصر، قبل الحفل بأربع ساعات، جلس ثلاثة أشخاص حول طاولة مطبخ كيم.",
          },
          {
            en: 'With a new battery, the recorder finished its sentence: "Harold Vance."',
            ar: 'ببطارية جديدة، أكمل جهاز التسجيل جملته: "هارولد فانس."',
          },
          {
            who: "Kim",
            en: "It isn't enough. That's only your opinion with a date on it. Where are the papers?",
            ar: "هذا لا يكفي. هذا مجرد رأيك وعليه تاريخ. أين الأوراق؟",
          },
          {
            who: "Julia",
            en: "On my laptop. I gave it to him myself, and I said thank you for the chocolates.",
            ar: "على حاسوبي. أعطيته إياه بنفسي، وشكرته على الشوكولاتة.",
          },
        ],
        question: {
          en: "Why was the recording not enough?",
          ar: "لماذا لم يكن التسجيل كافياً؟",
          options: [
            { en: "Nobody could hear it well", ar: "لم يستطع أحد أن يسمعه جيداً" },
            { en: "It gave no proof", ar: "لم يقدّم أي دليل" },
            { en: "It was in another language", ar: "كان بلغة أخرى" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Silver Car",
        titleAr: "السيارة الفضية",
        lines: [
          {
            who: "Adam",
            en: "What about the crash? Somebody pushed you off that road. There was silver paint on your door.",
            ar: "وماذا عن الحادث؟ دفعك أحد خارج ذلك الطريق. كان هناك طلاء فضي على باب سيارتك.",
          },
          {
            who: "Kim",
            en: "Vance drives a silver one! Nobody has seen his car since that weekend. He comes to work by taxi.",
            ar: "فانس يقود سيارة فضية! ولم يرَ أحد سيارته منذ تلك العطلة. إنه يأتي إلى العمل بسيارة أجرة.",
          },
          {
            who: "Adam",
            en: "So he read your story and followed you. Then he let me sit in that corridor and shake his hand.",
            ar: "إذن قرأ قصتك ولاحقك. ثم تركني جالساً في ذلك الممر وصافحني.",
          },
          {
            en: "Nobody said anything for a while. It is a terrible thing to stop liking someone.",
            ar: "لم يقل أحد شيئاً لبعض الوقت. من الصعب جداً أن تتوقّف عن حب شخص كنتَ تحبه.",
          },
        ],
        question: {
          en: "What made them suspect Mr. Vance's car?",
          ar: "ما الذي جعلهم يشكّون في سيارة السيد فانس؟",
          options: [
            { en: "Silver paint and a car that disappeared", ar: "طلاء فضي وسيارة اختفت" },
            { en: "A photo of the crash", ar: "صورة للحادث" },
            { en: "A phone call from a garage", ar: "اتصال من ورشة" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The Only Weapon",
        titleAr: "السلاح الوحيد",
        lines: [
          {
            who: "Julia",
            en: "He's only afraid of one thing: my memory. He asked about it twice.",
            ar: "إنه يخاف من شيء واحد فقط: ذاكرتي. سأل عنها مرتين.",
          },
          { who: "Kim", en: "But your memory is empty.", ar: "لكن ذاكرتك فارغة." },
          {
            who: "Julia",
            en: "He doesn't know that. Not for certain.",
            ar: "هو لا يعرف ذلك. ليس على وجه اليقين.",
          },
          {
            who: "Adam",
            en: "You want to bluff. With no papers, no laptop and a concussion.",
            ar: "تريدين أن تخدعيه. من دون أوراق ولا حاسوب ومع ارتجاج في الدماغ.",
          },
          {
            who: "Julia",
            en: "I've also got you two. Where can we buy a very big bunch of flowers?",
            ar: "وعندي أنتما أيضاً. أين يمكننا أن نشتري باقة زهور كبيرة جداً؟",
          },
        ],
        question: {
          en: "What was Julia's plan?",
          ar: "ماذا كانت خطة جوليا؟",
          options: [
            { en: "To steal the laptop back", ar: "أن تسرق الحاسوب" },
            { en: "To leave the city", ar: "أن تترك المدينة" },
            { en: "To pretend that she remembered", ar: "أن تتظاهر بأنها تتذكّر" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Backstage",
        titleAr: "خلف المسرح",
        lines: [
          {
            en: "The theater was full by eight. Behind the curtain, Harold Vance was practicing his speech in a mirror.",
            ar: "امتلأ المسرح بحلول الثامنة. خلف الستارة، كان هارولد فانس يتدرّب على خطابه أمام مرآة.",
          },
          {
            en: "A tiny microphone was already fixed to his jacket, just under the rose.",
            ar: "كان ميكروفون صغير جداً مثبّتاً على سترته، تحت الوردة مباشرة.",
          },
          {
            who: "Mr. Vance",
            en: "Julia! You should be in bed. And you've brought me flowers.",
            ar: "جوليا! يجب أن تكوني في السرير. وأحضرتِ لي زهوراً.",
          },
          {
            who: "Julia",
            en: "Flowers are for sad people. You taught me that.",
            ar: "الزهور للحزانى. أنتَ علّمتني ذلك.",
          },
          {
            en: "His smile stayed exactly where it was, but his eyes went to the door.",
            ar: "بقيت ابتسامته في مكانها تماماً، لكن عينيه اتّجهتا إلى الباب.",
          },
          { who: "Mr. Vance", en: "How much do you remember?", ar: "كم تتذكّرين؟" },
        ],
        question: {
          en: "Where was the microphone?",
          ar: "أين كان الميكروفون؟",
          options: [
            { en: "In Julia's hand", ar: "في يد جوليا" },
            { en: "Under Mr. Vance's rose", ar: "تحت وردة السيد فانس" },
            { en: "Behind the mirror", ar: "خلف المرآة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What is dangerous about Julia's plan?",
      ar: "ما الخطر في خطة جوليا؟",
      options: [
        { en: "The theater is almost empty", ar: "المسرح فارغ تقريباً" },
        { en: "Adam doesn't agree to help", ar: "لا يوافق آدم على المساعدة" },
        { en: "She has no proof and remembers nothing", ar: "ليس عندها دليل ولا تتذكّر شيئاً" },
      ],
      answer: 2,
    },
    words: [
      { word: "opinion", sentence: "That's only your ___", hintAr: "رأي." },
      { word: "taxi", sentence: "He comes to work by ___.", hintAr: "سيارة أجرة." },
      { word: "certain", sentence: "Not for ___.", hintAr: "مؤكّد." },
      { word: "bluff", sentence: "You want to ___.", hintAr: "يخدع بالتظاهر." },
      { word: "microphone", sentence: "A tiny ___ was already fixed", hintAr: "ميكروفون." },
    ],
  },
  {
    slug: "the-man-with-the-coffee",
    order: 54,
    level: "B1",
    tone: "inspiring",
    icon: "coffee",
    title: "Behind the Curtain",
    titleAr: "خلف الستارة",
    summary:
      "Julia looks the most popular man in the city in the eye and tells the best lie of her life. The last episode.",
    summaryAr:
      "تنظر جوليا في عيني أكثر رجل محبوب في المدينة وتقول أفضل كذبة في حياتها. الحلقة الأخيرة.",
    cast: { Julia: "ash", "Mr. Vance": "david", Adam: "calm-male", Kim: "zara" },
    sections: [
      {
        title: "The Bluff",
        titleAr: "الخدعة",
        lines: [
          { who: "Julia", en: "I remember everything.", ar: "أتذكّر كل شيء." },
          {
            en: "She remembered nothing. But she had interviewed frightened men before, and she knew how to be silent.",
            ar: "لم تكن تتذكّر شيئاً. لكنها أجرت مقابلات مع رجال خائفين من قبل، وكانت تعرف كيف تصمت.",
          },
          {
            who: "Mr. Vance",
            en: "The doctors said two years were gone.",
            ar: "قال الأطباء إن سنتين ضاعتا.",
          },
          {
            who: "Julia",
            en: "They came back last night. The field, the goat, the donations. Your silver car in my mirror.",
            ar: "عادتا الليلة الماضية. الحقل، والمعزاة، والتبرّعات. وسيارتك الفضية في مرآتي.",
          },
          {
            en: "He put down his speech. For a moment, he looked like an old man in an expensive suit.",
            ar: "وضع خطابه جانباً. للحظة، بدا كرجل عجوز في بدلة غالية.",
          },
        ],
        question: {
          en: "How did Julia make Mr. Vance nervous?",
          ar: "كيف جعلت جوليا السيد فانس يتوتّر؟",
          options: [
            { en: "She listed facts as if she remembered them", ar: "عدّدت حقائق كأنها تتذكّرها" },
            { en: "She shouted at him", ar: "صرخت عليه" },
            { en: "She called the police", ar: "اتّصلت بالشرطة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "One Word Too Many",
        titleAr: "كلمة زائدة",
        lines: [
          {
            who: "Julia",
            en: "And I remember you, standing over me with a flashlight, deciding not to call for help.",
            ar: "وأتذكّرك واقفاً فوقي بمصباح يدوي، تقرّر ألا تطلب المساعدة.",
          },
          {
            who: "Mr. Vance",
            en: "That's impossible! Your eyes were closed the whole time!",
            ar: "هذا مستحيل! كانت عيناكِ مغمضتين طوال الوقت!",
          },
          {
            en: "The words hung in the air. He heard them himself, about one second too late.",
            ar: "بقيت الكلمات معلّقة في الهواء. سمعها هو نفسه، متأخراً نحو ثانية واحدة.",
          },
          {
            who: "Julia",
            en: "You're right. They were. I don't remember any of it.",
            ar: "أنتَ محق. كانتا كذلك. أنا لا أتذكّر أي شيء من ذلك.",
          },
          {
            who: "Mr. Vance",
            en: "Clever girl. But it's your word against mine, and everybody loves me.",
            ar: "فتاة ذكية. لكنها كلمتك ضد كلمتي، والجميع يحبني.",
          },
        ],
        question: {
          en: "Which mistake did Mr. Vance make?",
          ar: "ما الخطأ الذي ارتكبه السيد فانس؟",
          options: [
            { en: "He forgot his speech", ar: "نسي خطابه" },
            { en: "He gave back the laptop", ar: "أعاد الحاسوب" },
            { en: "He showed that he had been at the crash", ar: "كشف أنه كان في مكان الحادث" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Under the Rose",
        titleAr: "تحت الوردة",
        lines: [
          {
            en: "It was strangely quiet on the other side of the curtain. Eight hundred people had stopped talking.",
            ar: "كان الجانب الآخر من الستارة هادئاً بشكل غريب. ثمانمئة شخص توقّفوا عن الكلام.",
          },
          {
            en: "Mr. Vance looked down at his rose, and then at the tiny microphone under it. Its light was green.",
            ar: "نظر السيد فانس إلى وردته، ثم إلى الميكروفون الصغير تحتها. كان ضوؤه أخضر.",
          },
          {
            who: "Kim",
            en: "Good evening, sir! I'm doing the sound tonight. You were wonderfully clear.",
            ar: "مساء الخير يا سيدي! أنا مسؤولة الصوت الليلة. كان صوتك واضحاً بشكل رائع.",
          },
          {
            en: "The curtain opened by itself, or perhaps Adam was holding the rope.",
            ar: "انفتحت الستارة وحدها، أو ربما كان آدم يمسك الحبل.",
          },
          {
            en: "Nobody clapped. In the third row, two police officers were already standing up.",
            ar: "لم يصفّق أحد. في الصف الثالث، كان شرطيّان قد وقفا بالفعل.",
          },
        ],
        question: {
          en: "How did the audience learn the truth?",
          ar: "كيف عرف الجمهور الحقيقة؟",
          options: [
            { en: "They read it in the newspaper", ar: "قرؤوها في الجريدة" },
            { en: "They heard it through the microphone", ar: "سمعوها عبر الميكروفون" },
            { en: "Adam told them on the stage", ar: "أخبرهم آدم على المسرح" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Fourth Note",
        titleAr: "الورقة الرابعة",
        lines: [
          {
            en: "The police found the silver car in a garage outside the city, and most of the money in another country.",
            ar: "وجدت الشرطة السيارة الفضية في ورشة خارج المدينة، ومعظم المال في بلد آخر.",
          },
          {
            en: "By spring, there were walls where the goat used to stand. Adam's company was building them.",
            ar: "بحلول الربيع، ارتفعت جدران في المكان الذي كانت تقف فيه المعزاة. كانت شركة آدم تبنيها.",
          },
          {
            en: "Julia's two years never came back. She read about them in her own articles, like a stranger's diary.",
            ar: "لم تعد سنتا جوليا أبداً. قرأت عنهما في مقالاتها هي، كأنها يوميات شخص غريب.",
          },
          {
            who: "Adam",
            en: "I could tell you about our first date.",
            ar: "يمكنني أن أحكي لكِ عن أول موعد لنا.",
          },
          {
            who: "Julia",
            en: "Don't tell me. Take me. I'll bring a notebook.",
            ar: "لا تحكِ لي. خذني إليه. سأحضر دفتراً.",
          },
          {
            en: 'That night, she wrote a new note and pushed it deep into the coffee: "Trust the man with the red ears."',
            ar: 'في تلك الليلة، كتبت ورقة جديدة ودفنتها عميقاً في القهوة: "ثقي بالرجل ذي الأذنين الحمراوين."',
          },
        ],
        question: {
          en: "What did Julia ask Adam to do?",
          ar: "ماذا طلبت جوليا من آدم أن يفعل؟",
          options: [
            { en: "Write down their story", ar: "أن يكتب قصتهما" },
            { en: "Leave the city with her", ar: "أن يترك المدينة معها" },
            { en: "Repeat their first date", ar: "أن يعيد أول موعد لهما" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why can Julia be happy without her lost years?",
      ar: "لماذا تستطيع جوليا أن تكون سعيدة من دون سنواتها المفقودة؟",
      options: [
        {
          en: "She knows who to trust and can start again",
          ar: "تعرف بمن تثق وتستطيع أن تبدأ من جديد",
        },
        { en: "She has become very rich", ar: "صارت غنية جداً" },
        { en: "She has forgotten Mr. Vance completely", ar: "نسيت السيد فانس تماماً" },
      ],
      answer: 0,
    },
    words: [
      { word: "suit", sentence: "an old man in an expensive ___.", hintAr: "بدلة." },
      { word: "deciding", sentence: "___ not to call for help.", hintAr: "يقرّر." },
      { word: "curtain", sentence: "on the other side of the ___.", hintAr: "ستارة." },
      { word: "articles", sentence: "She read about them in her own ___", hintAr: "مقالات." },
      { word: "company", sentence: "Adam's ___ was building them.", hintAr: "شركة." },
    ],
  },
];

export const NOTES_TO_MYSELF_EXAMS: Record<string, PassageExamSeed> = {
  "the-man-with-the-flowers": [
    q(
      "When did the crash happen?",
      "متى وقع الحادث؟",
      2,
      ["On Monday morning", "صباح الاثنين"],
      ["Two years ago", "قبل سنتين"],
      ["On Friday night", "ليلة الجمعة"],
    ),
    tf("Julia works as a journalist.", "تعمل جوليا صحفية.", true),
    q(
      "How long had Adam been at the hospital?",
      "كم بقي آدم في المستشفى؟",
      0,
      ["Three nights", "ثلاث ليالٍ"],
      ["One hour", "ساعة واحدة"],
      ["Two weeks", "أسبوعين"],
    ),
    tf("The handwriting on the arm was the nurse's.", "كان الخط على الذراع خط الممرّضة.", false),
    q(
      "What color were Adam's flowers?",
      "ما لون زهور آدم؟",
      1,
      ["White", "بيضاء"],
      ["Yellow", "صفراء"],
      ["Red", "حمراء"],
    ),
  ],
  "a-stranger-at-home": [
    q(
      "What color was the door of the house?",
      "ما لون باب البيت؟",
      1,
      ["Blue", "أزرق"],
      ["Red", "أحمر"],
      ["White", "أبيض"],
    ),
    tf(
      "Julia really takes one sugar in her coffee.",
      "تضع جوليا حقاً ملعقة سكر واحدة في قهوتها.",
      false,
    ),
    q(
      "What had been in the eighth frame?",
      "ماذا كان في الإطار الثامن؟",
      0,
      ["A wedding photo", "صورة زفاف"],
      ["A newspaper story", "قصة من جريدة"],
      ["A photo of a garden", "صورة حديقة"],
    ),
    tf(
      "Adam's ears turned red when he talked about Friday.",
      "احمرّت أذنا آدم عندما تحدّث عن يوم الجمعة.",
      true,
    ),
    q(
      "Where did Adam say he was on Friday night?",
      "أين قال آدم إنه كان ليلة الجمعة؟",
      2,
      ["At a gas station", "في محطة وقود"],
      ["At work", "في العمل"],
      ["At home", "في البيت"],
    ),
  ],
  "the-editor": [
    q(
      "What did Mr. Vance bring for Julia?",
      "ماذا أحضر السيد فانس لجوليا؟",
      1,
      ["Yellow flowers", "زهوراً صفراء"],
      ["Chocolates", "شوكولاتة"],
      ["A new laptop", "حاسوباً جديداً"],
    ),
    tf(
      "Mr. Vance has been an editor for twenty years.",
      "السيد فانس رئيس تحرير منذ عشرين عاماً.",
      true,
    ),
    q(
      "What did Julia say in her call to Adam on Friday?",
      "ماذا قالت جوليا في اتصالها بآدم يوم الجمعة؟",
      2,
      ["She had finished her story", "إنها أنهت قصتها"],
      ["She was at a gas station", "إنها في محطة وقود"],
      ["Someone was following her car", "إن أحداً يلاحق سيارتها"],
    ),
    tf("Kim spoke very loudly on the phone.", "تحدّثت كيم بصوت عالٍ جداً على الهاتف.", false),
    q(
      "Where was the third note?",
      "أين كانت الورقة الثالثة؟",
      0,
      ["In the back of a frame", "في ظهر إطار"],
      ["In a box of chocolates", "في علبة شوكولاتة"],
      ["In Kim's desk", "في مكتب كيم"],
    ),
  ],
  "the-number": [
    q(
      "What did Julia tell Adam before she left?",
      "ماذا قالت جوليا لآدم قبل أن تخرج؟",
      0,
      ["She was going for a walk", "إنها ذاهبة لتتمشّى"],
      ["She was going swimming", "إنها ذاهبة لتسبح"],
      ["She was going to work", "إنها ذاهبة إلى العمل"],
    ),
    tf("Julia used to swim on Tuesdays.", "كانت جوليا تسبح أيام الثلاثاء.", true),
    q(
      "What was inside the envelope?",
      "ماذا كان في الظرف؟",
      1,
      ["A key", "مفتاح"],
      ["A ring", "خاتم"],
      ["A ticket", "تذكرة"],
    ),
    tf("The photo was taken at the City Pool.", "التُقطت الصورة في مسبح المدينة.", false),
    q(
      "What animal was printed on the paper?",
      "أي حيوان كان مطبوعاً على الورقة؟",
      2,
      ["A bird", "طائر"],
      ["A cat", "قطة"],
      ["A fish", "سمكة"],
    ),
  ],
  "my-own-voice": [
    q(
      "What did Julia see in the field?",
      "ماذا رأت جوليا في الحقل؟",
      2,
      ["A new building", "مبنى جديداً"],
      ["Two builders", "بنّاءين اثنين"],
      ["A goat", "معزاة"],
    ),
    tf("Adam received two million dollars.", "استلم آدم مليوني دولار.", false),
    q(
      "Why did the recording stop?",
      "لماذا توقّف التسجيل؟",
      1,
      ["Adam took the recorder", "أخذ آدم الجهاز"],
      ["The battery ran out", "نفدت البطارية"],
      ["Water got into it", "دخله الماء"],
    ),
    tf("Adam brought Julia's coat to the pool.", "أحضر آدم معطف جوليا إلى المسبح.", true),
    q(
      "How many dollars did the readers give?",
      "كم دولاراً تبرّع القرّاء؟",
      0,
      ["Two million", "مليونين"],
      ["Two hundred", "مئتين"],
      ["Twenty million", "عشرين مليوناً"],
    ),
  ],
  "the-white-rose": [
    q(
      "How many people were in Kim's kitchen?",
      "كم شخصاً كان في مطبخ كيم؟",
      0,
      ["Three", "ثلاثة"],
      ["Four", "أربعة"],
      ["Two", "اثنان"],
    ),
    tf(
      "Mr. Vance still drives his car to work.",
      "ما زال السيد فانس يقود سيارته إلى العمل.",
      false,
    ),
    q(
      "What was Mr. Vance doing behind the curtain?",
      "ماذا كان السيد فانس يفعل خلف الستارة؟",
      1,
      ["Eating chocolates", "يأكل الشوكولاتة"],
      ["Practicing his speech", "يتدرّب على خطابه"],
      ["Calling a taxi", "يطلب سيارة أجرة"],
    ),
    tf("Julia's door had silver paint on it.", "كان على باب سيارة جوليا طلاء فضي.", true),
    q(
      "What did Julia bring to the theater?",
      "ماذا أحضرت جوليا إلى المسرح؟",
      2,
      ["Her laptop", "حاسوبها"],
      ["A box of chocolates", "علبة شوكولاتة"],
      ["A bunch of flowers", "باقة زهور"],
    ),
  ],
  "the-man-with-the-coffee": [
    q(
      "How many people were in the theater?",
      "كم شخصاً كان في المسرح؟",
      1,
      ["Eighty", "ثمانون"],
      ["Eight hundred", "ثمانمئة"],
      ["Two thousand", "ألفان"],
    ),
    tf("Julia's memory came back before the ceremony.", "عادت ذاكرة جوليا قبل الحفل.", false),
    q(
      "Who controlled the sound that evening?",
      "من كان مسؤولاً عن الصوت ذلك المساء؟",
      0,
      ["Kim", "كيم"],
      ["Adam", "آدم"],
      ["A police officer", "شرطي"],
    ),
    tf("The children's wing is being built now.", "يُبنى جناح الأطفال الآن.", true),
    q(
      "Where did Julia put her new note?",
      "أين وضعت جوليا ورقتها الجديدة؟",
      2,
      ["Behind a frame", "خلف إطار"],
      ["In a locker", "في خزانة المسبح"],
      ["In the coffee", "في القهوة"],
    ),
  ],
};
