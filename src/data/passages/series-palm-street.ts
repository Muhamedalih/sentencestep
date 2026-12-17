import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fourth A2 series: "The House on Palm Street", seven episodes about a family whose new house was also sold to an old man (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s4 (gen.mjs).
 */

export const PALM_STREET_EPISODES: PassageSeed[] = [
  {
    slug: "the-key-does-not-turn",
    order: 37,
    level: "A2",
    tone: "funny",
    icon: "map",
    title: "The Key Doesn't Turn",
    titleAr: "المفتاح لا يدور",
    summary:
      "The Parkers sell everything in Michigan and drive three days to their new house in Florida. They have the key. They don't have the house.",
    summaryAr:
      "يبيع آل باركر كل شيء في ميشيغان ويقودون ثلاثة أيام إلى بيتهم الجديد في فلوريدا. معهم المفتاح. لكن ليس معهم البيت.",
    cast: { Zoe: "zara", Dan: "russ", Jen: "ash", Walter: "calm-male" },
    sections: [
      {
        title: "Goodbye, Snow",
        titleAr: "وداعاً أيها الثلج",
        lines: [
          {
            en: "The Parkers lived in a small apartment in Michigan, where it snowed from November to April.",
            ar: "كان آل باركر يسكنون في شقة صغيرة في ميشيغان، حيث يتساقط الثلج من نوفمبر إلى أبريل.",
          },
          {
            en: "In March, Jen got a job as an art teacher in a small town in Florida.",
            ar: "في مارس، حصلت جين على عمل كمعلّمة فنون في بلدة صغيرة في فلوريدا.",
          },
          {
            en: "Dan worked on his laptop, so he could work anywhere.",
            ar: "كان دان يعمل على حاسوبه المحمول، فكان يستطيع أن يعمل في أي مكان.",
          },
          {
            en: "Their daughter Zoe was twelve. She did not want to move.",
            ar: "كانت ابنتهما زوي في الثانية عشرة. لم تكن تريد أن تنتقل.",
          },
          {
            who: "Zoe",
            en: "All my friends are here. In Florida I only know a fish.",
            ar: "كل أصدقائي هنا. في فلوريدا لا أعرف إلا سمكة.",
          },
          {
            en: "The fish was Captain, her goldfish. He was coming too, in a big glass jar.",
            ar: "كانت السمكة كابتن، سمكتها الذهبية. كان سيأتي أيضاً، في برطمان زجاجي كبير.",
          },
        ],
        question: {
          en: "Why did the Parkers move to Florida?",
          ar: "لماذا انتقل آل باركر إلى فلوريدا؟",
          options: [
            { en: "Zoe wanted to live near the sea", ar: "أرادت زوي أن تسكن قرب البحر" },
            { en: "Jen got a new job there", ar: "حصلت جين على عمل جديد هناك" },
            { en: "Dan lost his job", ar: "خسر دان عمله" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Perfect House",
        titleAr: "البيت المثالي",
        lines: [
          {
            en: "They found the house on a website. It was perfect, and it was cheap.",
            ar: "وجدوا البيت على موقع إلكتروني. كان مثالياً، وكان رخيصاً.",
          },
          {
            en: "It was white, with a blue door and a lemon tree in the garden.",
            ar: "كان أبيض، بباب أزرق وشجرة ليمون في الحديقة.",
          },
          {
            en: "The seller was a man called Mr. Moss. He lived in New York.",
            ar: "كان البائع رجلاً اسمه السيد موس. كان يعيش في نيويورك.",
          },
          {
            en: "He showed them every room on a video call. He was friendly and young.",
            ar: "أراهم كل غرفة في مكالمة فيديو. كان ودوداً وشاباً.",
          },
          {
            en: "The Parkers sent him a deposit of forty thousand dollars. A week later, a key came in the mail.",
            ar: "أرسل آل باركر له عربوناً قدره أربعون ألف دولار. وبعد أسبوع، وصل مفتاح بالبريد.",
          },
          {
            who: "Jen",
            en: "Our first real house! With a tree! Zoe, you can have the big room.",
            ar: "أول بيت حقيقي لنا! مع شجرة! زوي، يمكنك أن تأخذي الغرفة الكبيرة.",
          },
        ],
        question: {
          en: "How did the Parkers see the house?",
          ar: "كيف رأى آل باركر البيت؟",
          options: [
            { en: "They visited it in March", ar: "زاروه في مارس" },
            { en: "A friend sent them photos", ar: "أرسل لهم صديق صوراً" },
            { en: "On a video call with the seller", ar: "في مكالمة فيديو مع البائع" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Palm Street",
        titleAr: "شارع النخيل",
        lines: [
          {
            en: "They drove for three days with a small truck full of boxes.",
            ar: "قادوا ثلاثة أيام بشاحنة صغيرة مليئة بالصناديق.",
          },
          {
            en: "Captain's jar sat on Zoe's knees all the way.",
            ar: "جلس برطمان كابتن على ركبتي زوي طوال الطريق.",
          },
          {
            en: "At ten at night, they arrived at fourteen Palm Street. The air was warm and sweet.",
            ar: "في العاشرة ليلاً، وصلوا إلى البيت رقم أربعة عشر في شارع النخيل. كان الهواء دافئاً وعذباً.",
          },
          {
            en: "The house was just like the video. The lemon tree was even bigger.",
            ar: "كان البيت تماماً كما في الفيديو. وكانت شجرة الليمون أكبر حتى.",
          },
          {
            who: "Dan",
            en: "Home, sweet home. Zoe, do you want to open the door?",
            ar: "البيت، البيت الحلو. زوي، هل تريدين أن تفتحي الباب؟",
          },
          {
            en: "Zoe put the key in the door. It went in, but it did not turn.",
            ar: "وضعت زوي المفتاح في الباب. دخل، لكنه لم يدُر.",
          },
        ],
        question: {
          en: "What happened when Zoe tried the key?",
          ar: "ماذا حدث عندما جرّبت زوي المفتاح؟",
          options: [
            { en: "It went in, but it did not turn", ar: "دخل، لكنه لم يدُر" },
            { en: "It opened the door at once", ar: "فتح الباب فوراً" },
            { en: "It broke in the door", ar: "انكسر في الباب" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "The Man in the Door",
        titleAr: "الرجل عند الباب",
        lines: [
          {
            en: "Dan tried. Jen tried. Then a light went on upstairs.",
            ar: "جرّب دان. جرّبت جين. ثم أُضيء نور في الطابق العلوي.",
          },
          {
            en: "The blue door opened. An old man stood there in a long night shirt, with a golf club in his hands.",
            ar: "انفتح الباب الأزرق. وقف هناك رجل عجوز بقميص نوم طويل، ومعه مضرب غولف في يديه.",
          },
          {
            who: "Walter",
            en: "Who are you? What are you doing at my door?",
            ar: "من أنتم؟ ماذا تفعلون عند بابي؟",
          },
          {
            who: "Dan",
            en: "Your door? Sir, we live here. We bought this house.",
            ar: "بابك؟ يا سيدي، نحن نسكن هنا. اشترينا هذا البيت.",
          },
          {
            who: "Walter",
            en: "No, young man. I live here. I've lived here for forty years.",
            ar: "لا أيها الشاب. أنا أسكن هنا. أسكن هنا منذ أربعين سنة.",
          },
          {
            en: "Captain swam in a small circle. Nobody said a word.",
            ar: "سبح كابتن في دائرة صغيرة. لم يقل أحد كلمة.",
          },
        ],
        question: {
          en: "What did the old man have in his hands?",
          ar: "ماذا كان الرجل العجوز يحمل في يديه؟",
          options: [
            { en: "A key", ar: "مفتاح" },
            { en: "A golf club", ar: "مضرب غولف" },
            { en: "A phone", ar: "هاتف" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What is the Parkers' big problem?",
      ar: "ما مشكلة آل باركر الكبيرة؟",
      options: [
        { en: "Their truck is broken", ar: "شاحنتهم معطّلة" },
        { en: "The house is too small", ar: "البيت صغير جداً" },
        { en: "Somebody else lives in their house", ar: "شخص آخر يسكن في بيتهم" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "apartment",
        sentence: "The Parkers lived in a small ___ in Michigan",
        hintAr: "شقة.",
      },
      { word: "goldfish", sentence: "The fish was Captain, her ___.", hintAr: "سمكة ذهبية." },
      { word: "seller", sentence: "The ___ was a man called Mr. Moss.", hintAr: "البائع." },
      {
        word: "deposit",
        sentence: "The Parkers sent him a ___ of forty thousand dollars.",
        hintAr: "عربون.",
      },
      { word: "lemon", sentence: "The ___ tree was even bigger.", hintAr: "ليمون." },
    ],
  },
  {
    slug: "one-house-two-families",
    order: 38,
    level: "A2",
    tone: "funny",
    icon: "house",
    title: "One House, Two Families",
    titleAr: "بيت واحد وعائلتان",
    summary:
      "The police come, the papers come out, and the Parkers learn the truth about Mr. Moss. Then Zoe looks at a wall of old photos.",
    summaryAr:
      "تأتي الشرطة، وتخرج الأوراق، ويعرف آل باركر الحقيقة عن السيد موس. ثم تنظر زوي إلى حائط عليه صور قديمة.",
    cast: { Walter: "calm-male", "Officer Ruiz": "autumn", Dan: "russ", Zoe: "zara" },
    sections: [
      {
        title: "Papers",
        titleAr: "أوراق",
        lines: [
          {
            who: "Walter",
            en: "I'm calling the police. You can wait in your truck.",
            ar: "سأتصل بالشرطة. يمكنكم أن تنتظروا في شاحنتكم.",
          },
          {
            en: "Twenty minutes later, Officer Ruiz arrived. She looked tired.",
            ar: "بعد عشرين دقيقة، وصلت الضابطة رويز. كانت تبدو متعبة.",
          },
          {
            en: "She looked at the old man's papers. His name was Walter Moss, and the house was his.",
            ar: "نظرت إلى أوراق الرجل العجوز. كان اسمه والتر موس، وكان البيت بيته.",
          },
          {
            en: "Then she looked at the Parkers' contract. She read it twice.",
            ar: "ثم نظرت إلى عقد آل باركر. قرأته مرتين.",
          },
          {
            who: "Officer Ruiz",
            en: "I'm sorry, folks. This contract isn't real.",
            ar: "آسفة يا جماعة. هذا العقد ليس حقيقياً.",
          },
          {
            who: "Officer Ruiz",
            en: "Somebody took the photos of this house and sold it to you online.",
            ar: "شخص ما أخذ صور هذا البيت وباعه لكم عبر الإنترنت.",
          },
        ],
        question: {
          en: "Whose house is it?",
          ar: "بيت من هذا؟",
          options: [
            { en: "Walter Moss's", ar: "بيت والتر موس" },
            { en: "The Parkers'", ar: "بيت آل باركر" },
            { en: "Officer Ruiz's", ar: "بيت الضابطة رويز" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Forty Thousand Dollars",
        titleAr: "أربعون ألف دولار",
        lines: [
          {
            en: "Dan called Mr. Moss in New York. The number did not work.",
            ar: "اتصل دان بالسيد موس في نيويورك. لم يكن الرقم يعمل.",
          },
          {
            en: "The website was gone too. Their forty thousand dollars were gone.",
            ar: "وكان الموقع قد اختفى أيضاً. واختفت معه الأربعون ألف دولار.",
          },
          {
            en: "Jen sat down on the grass. Zoe held Captain's jar very tight.",
            ar: "جلست جين على العشب. وأمسكت زوي برطمان كابتن بقوة.",
          },
          {
            who: "Officer Ruiz",
            en: "Do you have a hotel for tonight?",
            ar: "هل عندكم فندق لهذه الليلة؟",
          },
          {
            who: "Dan",
            en: "It's eleven at night, and it's a holiday weekend. Everything is full.",
            ar: "الساعة الحادية عشرة ليلاً، وإنها عطلة نهاية أسبوع. كل شيء ممتلئ.",
          },
          {
            en: "Walter looked at the girl with the fish. He made an unhappy noise.",
            ar: "نظر والتر إلى الفتاة التي معها السمكة. أصدر صوتاً متضايقاً.",
          },
        ],
        question: {
          en: "Why can't the Parkers find a hotel?",
          ar: "لماذا لا يجد آل باركر فندقاً؟",
          options: [
            { en: "They have no money", ar: "ليس عندهم مال" },
            { en: "Hotels don't take fish", ar: "الفنادق لا تقبل الأسماك" },
            { en: "It's late and everything is full", ar: "الوقت متأخر وكل شيء ممتلئ" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "One Night",
        titleAr: "ليلة واحدة",
        lines: [
          {
            who: "Walter",
            en: "You can sleep in the living room. One night. Only one.",
            ar: "يمكنكم أن تناموا في غرفة الجلوس. ليلة واحدة. واحدة فقط.",
          },
          {
            who: "Walter",
            en: "And the fish stays in the kitchen.",
            ar: "والسمكة تبقى في المطبخ.",
          },
          {
            en: "The Parkers slept on an old green sofa and on the floor.",
            ar: "نام آل باركر على أريكة خضراء قديمة وعلى الأرض.",
          },
          {
            en: "In the morning, the house smelled of coffee and pancakes.",
            ar: "في الصباح، كانت رائحة القهوة والفطائر تملأ البيت.",
          },
          {
            who: "Walter",
            en: "Don't say thank you. I always make too many.",
            ar: "لا تقولوا شكراً. أنا دائماً أُعدّ الكثير.",
          },
          {
            en: "But there were five plates on the table, and one small dish of fish food.",
            ar: "لكن كان على الطاولة خمسة صحون، وطبق صغير فيه طعام السمك.",
          },
        ],
        question: {
          en: "What did Walter make for breakfast?",
          ar: "ماذا أعدّ والتر للفطور؟",
          options: [
            { en: "Eggs and toast", ar: "بيض وخبز محمّص" },
            { en: "Coffee and pancakes", ar: "قهوة وفطائر" },
            { en: "Nothing", ar: "لا شيء" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Wall",
        titleAr: "الحائط",
        lines: [
          {
            en: "After breakfast, Zoe walked around the living room.",
            ar: "بعد الفطور، تجوّلت زوي في غرفة الجلوس.",
          },
          {
            en: "One wall was full of old family photos in small black frames.",
            ar: "كان أحد الحيطان مليئاً بصور عائلية قديمة في إطارات سوداء صغيرة.",
          },
          {
            en: "A wedding. A baby. A young Walter with a fish bigger than Captain.",
            ar: "عرس. طفل رضيع. والتر شاباً مع سمكة أكبر من كابتن.",
          },
          {
            en: "Then Zoe stopped. In one photo, a young man smiled at the camera.",
            ar: "ثم توقّفت زوي. في إحدى الصور، كان شاب يبتسم للكاميرا.",
          },
          {
            en: "It was a friendly smile. Zoe knew it. She saw it on a video call in March.",
            ar: "كانت ابتسامة ودودة. عرفتها زوي. رأتها في مكالمة فيديو في مارس.",
          },
          {
            who: "Zoe",
            en: "Dad? Mom? Come here. Look at this man.",
            ar: "أبي؟ أمي؟ تعاليا إلى هنا. انظرا إلى هذا الرجل.",
          },
        ],
        question: {
          en: "Why did Zoe stop at one photo?",
          ar: "لماذا توقّفت زوي عند إحدى الصور؟",
          options: [
            {
              en: "She knew the man's smile from the video call",
              ar: "عرفت ابتسامة الرجل من مكالمة الفيديو",
            },
            { en: "The man had a big fish", ar: "كان مع الرجل سمكة كبيرة" },
            { en: "It was a photo of a wedding", ar: "كانت صورة عرس" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What do the Parkers learn in this episode?",
      ar: "ماذا يعرف آل باركر في هذه الحلقة؟",
      options: [
        { en: "Walter wants to sell the house", ar: "والتر يريد أن يبيع البيت" },
        { en: "Somebody sold them a house that wasn't his", ar: "شخص ما باعهم بيتاً ليس له" },
        { en: "The hotel is free tonight", ar: "الفندق مجاني الليلة" },
      ],
      answer: 1,
    },
    words: [
      { word: "online", sentence: "sold it to you ___.", hintAr: "عبر الإنترنت." },
      { word: "contract", sentence: "Then she looked at the Parkers' ___.", hintAr: "عقد." },
      { word: "hotel", sentence: "Do you have a ___ for tonight?", hintAr: "فندق." },
      {
        word: "pancakes",
        sentence: "the house smelled of coffee and ___.",
        hintAr: "فطائر محلّاة.",
      },
      {
        word: "frames",
        sentence: "One wall was full of old family photos in small black ___.",
        hintAr: "إطارات.",
      },
    ],
  },
  {
    slug: "kevin",
    order: 39,
    level: "A2",
    tone: "serious",
    icon: "smartphone",
    title: "Kevin",
    titleAr: "كيفن",
    summary:
      "Walter loves his nephew, and he doesn't want to hear one bad word about him. Then his phone rings.",
    summaryAr: "يحب والتر ابن أخيه، ولا يريد أن يسمع عنه كلمة سيئة واحدة. ثم يرنّ هاتفه.",
    cast: { Walter: "calm-male", Zoe: "zara", Dan: "russ", Kevin: "david" },
    sections: [
      {
        title: "The Photo",
        titleAr: "الصورة",
        lines: [
          {
            who: "Walter",
            en: "That's my nephew, Kevin. My brother's boy.",
            ar: "هذا ابن أخي، كيفن. ابن أخي الراحل.",
          },
          {
            who: "Zoe",
            en: "Mr. Moss, this is the man from the video call. He sold us your house.",
            ar: "سيد موس، هذا هو الرجل من مكالمة الفيديو. لقد باعنا بيتك.",
          },
          {
            en: "Walter took the photo off the wall and looked at it for a long time.",
            ar: "أنزل والتر الصورة عن الحائط ونظر إليها وقتاً طويلاً.",
          },
          {
            who: "Walter",
            en: "No. Kevin is a good boy. He helps me with my computer and my bills.",
            ar: "لا. كيفن ولد طيّب. يساعدني في حاسوبي وفواتيري.",
          },
          {
            who: "Walter",
            en: "His father died when he was nine. I taught him to fish.",
            ar: "مات أبوه عندما كان في التاسعة. أنا علّمته صيد السمك.",
          },
          {
            who: "Dan",
            en: "Sir, we're sorry. But this is the man.",
            ar: "يا سيدي، نحن آسفون. لكن هذا هو الرجل.",
          },
        ],
        question: {
          en: "Who is Kevin?",
          ar: "من هو كيفن؟",
          options: [
            { en: "Walter's son", ar: "ابن والتر" },
            { en: "Walter's nephew", ar: "ابن أخي والتر" },
            { en: "Walter's neighbor", ar: "جار والتر" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Get Out",
        titleAr: "اخرجوا",
        lines: [
          {
            en: "Walter's face went red. He put the photo back on the wall, very carefully.",
            ar: "احمرّ وجه والتر. أعاد الصورة إلى الحائط بحذر شديد.",
          },
          {
            who: "Walter",
            en: "You come to my house at night, you eat my pancakes, and now this?",
            ar: "تأتون إلى بيتي ليلاً، وتأكلون فطائري، والآن هذا؟",
          },
          {
            who: "Walter",
            en: "Please take your boxes and your fish and go.",
            ar: "من فضلكم خذوا صناديقكم وسمكتكم واذهبوا.",
          },
          {
            en: "Dan called Officer Ruiz. She was kind, but she could not do much.",
            ar: "اتصل دان بالضابطة رويز. كانت لطيفة، لكنها لم تستطع أن تفعل الكثير.",
          },
          {
            en: "She needed proof. A smile in a photo was not proof.",
            ar: "كانت تحتاج دليلاً. ابتسامة في صورة ليست دليلاً.",
          },
          {
            en: "Outside, Jen looked at the truck. They had no house and no money for a hotel.",
            ar: "في الخارج، نظرت جين إلى الشاحنة. لم يكن عندهم بيت ولا مال لفندق.",
          },
        ],
        question: {
          en: "What did Officer Ruiz need?",
          ar: "ماذا كانت الضابطة رويز تحتاج؟",
          options: [
            { en: "A new contract", ar: "عقد جديد" },
            { en: "More photos", ar: "صور أكثر" },
            { en: "Proof", ar: "دليل" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Jar",
        titleAr: "البرطمان",
        lines: [
          {
            en: "Zoe carried Captain's jar to the truck. She was crying quietly.",
            ar: "حملت زوي برطمان كابتن إلى الشاحنة. كانت تبكي بهدوء.",
          },
          {
            en: "The jar was heavy. At the door, her hands slipped.",
            ar: "كان البرطمان ثقيلاً. عند الباب، انزلقت يداها.",
          },
          {
            en: "Walter caught it. Some water went on his shoes, but Captain was fine.",
            ar: "التقطه والتر. انسكب بعض الماء على حذائه، لكن كابتن كان بخير.",
          },
          { who: "Walter", en: "Careful. He's a good fish.", ar: "انتبهي. إنه سمكة طيبة." },
          { who: "Zoe", en: "He's my only friend in Florida.", ar: "إنه صديقي الوحيد في فلوريدا." },
          {
            en: "Walter gave her the jar. For a moment, he did not look angry. He looked sad.",
            ar: "أعطاها والتر البرطمان. للحظة، لم يبدُ غاضباً. بدا حزيناً.",
          },
        ],
        question: {
          en: "Who caught the jar?",
          ar: "من التقط البرطمان؟",
          options: [
            { en: "Walter", ar: "والتر" },
            { en: "Dan", ar: "دان" },
            { en: "Zoe", ar: "زوي" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Uncle Walt",
        titleAr: "العمّ والت",
        lines: [
          {
            en: "Then Walter's phone rang. He looked at it, and his face changed.",
            ar: "ثم رنّ هاتف والتر. نظر إليه، وتغيّر وجهه.",
          },
          { who: "Walter", en: "It's Kevin.", ar: "إنه كيفن." },
          {
            en: "He put the phone on speaker. Everybody was very quiet.",
            ar: "شغّل مكبّر الصوت في الهاتف. كان الجميع صامتين جداً.",
          },
          {
            who: "Kevin",
            en: "Uncle Walt! How are you? Listen, I'm coming for your birthday on Saturday.",
            ar: "عمّي والت! كيف حالك؟ اسمع، سآتي في عيد ميلادك يوم السبت.",
          },
          {
            who: "Kevin",
            en: "I have a big surprise for you. See you soon!",
            ar: "عندي مفاجأة كبيرة لك. أراك قريباً!",
          },
          {
            who: "Walter",
            en: "Stay until Saturday. All of you. Then we'll see.",
            ar: "ابقوا حتى السبت. كلكم. ثم سنرى.",
          },
        ],
        question: {
          en: "When is Kevin coming?",
          ar: "متى سيأتي كيفن؟",
          options: [
            { en: "Tonight", ar: "الليلة" },
            { en: "On Saturday", ar: "يوم السبت" },
            { en: "Next month", ar: "الشهر القادم" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why does Walter ask the Parkers to stay?",
      ar: "لماذا يطلب والتر من آل باركر أن يبقوا؟",
      options: [
        {
          en: "He wants to see Kevin with them on Saturday",
          ar: "يريد أن يرى كيفن معهم يوم السبت",
        },
        { en: "He needs help with his garden", ar: "يحتاج مساعدة في حديقته" },
        { en: "He wants their money", ar: "يريد مالهم" },
      ],
      answer: 0,
    },
    words: [
      { word: "nephew", sentence: "That's my ___, Kevin.", hintAr: "ابن الأخ." },
      { word: "bills", sentence: "He helps me with my computer and my ___.", hintAr: "فواتير." },
      { word: "proof", sentence: "She needed ___.", hintAr: "دليل." },
      { word: "slipped", sentence: "At the door, her hands ___.", hintAr: "انزلقت." },
      { word: "speaker", sentence: "He put the phone on ___.", hintAr: "مكبّر الصوت." },
    ],
  },
  {
    slug: "four-days",
    order: 40,
    level: "A2",
    tone: "funny",
    icon: "sun",
    title: "Four Days",
    titleAr: "أربعة أيام",
    summary:
      "Four days in one small house. Dan fixes things, Jen paints, Zoe learns chess, and Walter finds something in his bank account.",
    summaryAr:
      "أربعة أيام في بيت صغير واحد. دان يصلح الأشياء، وجين ترسم، وزوي تتعلّم الشطرنج، ووالتر يجد شيئاً في حسابه المصرفي.",
    cast: { Dan: "russ", Walter: "calm-male", Zoe: "zara", Carla: "autumn" },
    sections: [
      {
        title: "Little Jobs",
        titleAr: "أعمال صغيرة",
        lines: [
          {
            en: "The next four days were strange, and a little bit nice.",
            ar: "كانت الأيام الأربعة التالية غريبة، ولطيفة قليلاً.",
          },
          {
            en: "Dan fixed the garden fence and the noisy kitchen door.",
            ar: "أصلح دان سياج الحديقة وباب المطبخ المزعج.",
          },
          {
            who: "Dan",
            en: "Twenty years of noise, Walter. Now listen. Nothing.",
            ar: "عشرون سنة من الضجيج يا والتر. والآن اسمع. لا شيء.",
          },
          {
            who: "Walter",
            en: "I liked that noise. It was company.",
            ar: "كنتُ أحب ذلك الصوت. كان يؤنسني.",
          },
          {
            en: "Jen painted the old mailbox blue, the same blue as the door.",
            ar: "طلت جين صندوق البريد القديم بالأزرق، بنفس زرقة الباب.",
          },
          {
            en: "Walter said nothing. But every morning, there were five plates on the table.",
            ar: "لم يقل والتر شيئاً. لكن كل صباح، كان على الطاولة خمسة صحون.",
          },
        ],
        question: {
          en: "What did Dan fix?",
          ar: "ماذا أصلح دان؟",
          options: [
            { en: "The truck and the mailbox", ar: "الشاحنة وصندوق البريد" },
            { en: "The roof and the windows", ar: "السقف والنوافذ" },
            { en: "The fence and the kitchen door", ar: "السياج وباب المطبخ" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Chess",
        titleAr: "الشطرنج",
        lines: [
          {
            en: "In the evenings, Walter sat at a small table with an old wooden box.",
            ar: "في المساء، كان والتر يجلس إلى طاولة صغيرة ومعه صندوق خشبي قديم.",
          },
          { who: "Zoe", en: "What's in the box?", ar: "ماذا يوجد في الصندوق؟" },
          { who: "Walter", en: "Do you play chess?", ar: "هل تلعبين الشطرنج؟" },
          { who: "Zoe", en: "No. It looks boring.", ar: "لا. يبدو مملاً." },
          {
            who: "Walter",
            en: "It is boring. For about two days. Sit down.",
            ar: "إنه ممل. لمدة يومين تقريباً. اجلسي.",
          },
          {
            en: "Walter was a math teacher for thirty-five years. He was a very good teacher.",
            ar: "كان والتر معلّم رياضيات لخمسة وثلاثين عاماً. كان معلّماً جيداً جداً.",
          },
          {
            en: "On the third evening, Zoe won a game. Walter laughed for the first time.",
            ar: "في المساء الثالث، فازت زوي في مباراة. ضحك والتر لأول مرة.",
          },
        ],
        question: {
          en: "What was Walter's job?",
          ar: "ماذا كان عمل والتر؟",
          options: [
            { en: "He was a math teacher", ar: "كان معلّم رياضيات" },
            { en: "He was a police officer", ar: "كان ضابط شرطة" },
            { en: "He sold houses", ar: "كان يبيع البيوت" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Twelve Thousand",
        titleAr: "اثنا عشر ألفاً",
        lines: [
          {
            en: "On Thursday, Walter asked Dan for help with his bank website.",
            ar: "يوم الخميس، طلب والتر من دان المساعدة في موقع بنكه.",
          },
          {
            who: "Walter",
            en: "Kevin always does this. He has my password.",
            ar: "كيفن يفعل هذا دائماً. معه كلمة المرور الخاصة بي.",
          },
          {
            en: "Dan opened the page. Then he went very quiet.",
            ar: "فتح دان الصفحة. ثم صمت تماماً.",
          },
          {
            en: "Every month, money went from Walter's account to another account. Small amounts, but many.",
            ar: "كل شهر، كان المال يذهب من حساب والتر إلى حساب آخر. مبالغ صغيرة، لكنها كثيرة.",
          },
          {
            who: "Dan",
            en: "Walter, it's twelve thousand dollars. In two years.",
            ar: "والتر، إنها اثنا عشر ألف دولار. في سنتين.",
          },
          {
            en: "Walter sat down slowly. He did not say Kevin's name. He did not need to.",
            ar: "جلس والتر ببطء. لم يقل اسم كيفن. لم يكن بحاجة إلى ذلك.",
          },
        ],
        question: {
          en: "How much money was missing?",
          ar: "كم من المال كان مفقوداً؟",
          options: [
            { en: "Forty thousand dollars", ar: "أربعون ألف دولار" },
            { en: "Twelve thousand dollars", ar: "اثنا عشر ألف دولار" },
            { en: "Two thousand dollars", ar: "ألفا دولار" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Saturday",
        titleAr: "السبت",
        lines: [
          {
            en: "They made a plan. When Kevin arrived, Dan would call Officer Ruiz.",
            ar: "وضعوا خطة. عندما يصل كيفن، سيتصل دان بالضابطة رويز.",
          },
          {
            en: "On Saturday, Jen made a cake. Walter wore his best shirt.",
            ar: "يوم السبت، صنعت جين كعكة. ولبس والتر أفضل قميص عنده.",
          },
          {
            en: "At four o'clock, a car stopped in front of the house.",
            ar: "في الساعة الرابعة، توقّفت سيارة أمام البيت.",
          },
          {
            en: "But it was not Kevin. A woman got out, with two kids and a big suitcase.",
            ar: "لكنه لم يكن كيفن. نزلت امرأة، ومعها طفلان وحقيبة سفر كبيرة.",
          },
          {
            who: "Carla",
            en: "Hi! Is this fourteen Palm Street? I bought this house in April.",
            ar: "مرحباً! هل هذا البيت رقم أربعة عشر في شارع النخيل؟ اشتريتُ هذا البيت في أبريل.",
          },
          { who: "Walter", en: "Of course you did.", ar: "طبعاً اشتريتِه." },
        ],
        question: {
          en: "Who got out of the car?",
          ar: "من نزل من السيارة؟",
          options: [
            { en: "Kevin", ar: "كيفن" },
            { en: "Officer Ruiz", ar: "الضابطة رويز" },
            { en: "A woman with two kids", ar: "امرأة مع طفلين" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What did Walter learn about Kevin this week?",
      ar: "ماذا عرف والتر عن كيفن هذا الأسبوع؟",
      options: [
        { en: "Kevin was sick", ar: "كيفن كان مريضاً" },
        { en: "Kevin took his money too", ar: "كيفن أخذ ماله أيضاً" },
        { en: "Kevin was a teacher", ar: "كيفن كان معلّماً" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "fence",
        sentence: "Dan fixed the garden ___ and the noisy kitchen door.",
        hintAr: "سياج.",
      },
      { word: "chess", sentence: "Do you play ___?", hintAr: "الشطرنج." },
      { word: "password", sentence: "He has my ___.", hintAr: "كلمة المرور." },
      {
        word: "account",
        sentence: "money went from Walter's ___ to another account",
        hintAr: "حساب.",
      },
      {
        word: "suitcase",
        sentence: "A woman got out, with two kids and a big ___.",
        hintAr: "حقيبة سفر.",
      },
    ],
  },
  {
    slug: "the-third-family",
    order: 41,
    level: "A2",
    tone: "funny",
    icon: "coffee",
    title: "The Third Family",
    titleAr: "العائلة الثالثة",
    summary:
      "Carla paid for the house too. Kevin doesn't come to the party. But Zoe has an idea, and it starts with one message.",
    summaryAr:
      "كارلا دفعت ثمن البيت أيضاً. كيفن لا يأتي إلى الحفلة. لكن عند زوي فكرة، وتبدأ برسالة واحدة.",
    cast: { Carla: "autumn", Walter: "calm-male", Dan: "russ", Zoe: "zara" },
    sections: [
      {
        title: "Thirty Thousand",
        titleAr: "ثلاثون ألفاً",
        lines: [
          {
            en: "The woman's name was Carla. She was a nurse from Texas.",
            ar: "كان اسم المرأة كارلا. كانت ممرّضة من تكساس.",
          },
          {
            en: "She had a contract from Mr. Moss, and a key. Her key didn't turn either.",
            ar: "كان معها عقد من السيد موس، ومفتاح. ومفتاحها لم يدُر أيضاً.",
          },
          {
            who: "Carla",
            en: "I sent him thirty thousand dollars. It was all my money.",
            ar: "أرسلتُ له ثلاثين ألف دولار. كان ذلك كل مالي.",
          },
          {
            en: "Jen took her hand. Dan made coffee. Walter looked at the ceiling.",
            ar: "أمسكت جين يدها. أعدّ دان القهوة. نظر والتر إلى السقف.",
          },
          {
            who: "Walter",
            en: "Is anybody else coming? Should I buy more eggs?",
            ar: "هل سيأتي أحد آخر؟ هل عليّ أن أشتري بيضاً أكثر؟",
          },
          {
            en: "Nobody laughed. Then Carla's little boy laughed, and everybody laughed too.",
            ar: "لم يضحك أحد. ثم ضحك ابن كارلا الصغير، فضحك الجميع.",
          },
        ],
        question: {
          en: "How much money did Carla send?",
          ar: "كم من المال أرسلت كارلا؟",
          options: [
            { en: "Thirty thousand dollars", ar: "ثلاثين ألف دولار" },
            { en: "Forty thousand dollars", ar: "أربعين ألف دولار" },
            { en: "Twelve thousand dollars", ar: "اثني عشر ألف دولار" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "No Kevin",
        titleAr: "لا كيفن",
        lines: [
          {
            en: "They waited for Kevin. Five o'clock. Six o'clock. Seven.",
            ar: "انتظروا كيفن. الساعة الخامسة. السادسة. السابعة.",
          },
          {
            en: "At eight, Walter's phone buzzed. It was a message.",
            ar: "في الثامنة، اهتزّ هاتف والتر. كانت رسالة.",
          },
          {
            en: '"So sorry, Uncle Walt. Can\'t come. Big problem at work. Happy birthday! Kevin."',
            ar: '"آسف جداً يا عمّي والت. لا أستطيع المجيء. مشكلة كبيرة في العمل. عيد ميلاد سعيد! كيفن."',
          },
          {
            who: "Walter",
            en: "He doesn't have a job. He lost it last year. He told me.",
            ar: "ليس عنده عمل. خسره في السنة الماضية. هو أخبرني.",
          },
          {
            en: "Walter blew out the candles alone. He made a wish, but he didn't say it.",
            ar: "أطفأ والتر الشموع وحده. تمنّى أمنية، لكنه لم يقلها.",
          },
          {
            en: "Six people and one fish sat in the small kitchen and ate cake in silence.",
            ar: "جلس ستة أشخاص وسمكة واحدة في المطبخ الصغير وأكلوا الكعكة بصمت.",
          },
        ],
        question: {
          en: "Why didn't Kevin come?",
          ar: "لماذا لم يأتِ كيفن؟",
          options: [
            { en: "He was sick", ar: "كان مريضاً" },
            { en: "His car broke", ar: "تعطّلت سيارته" },
            { en: "He said he had a problem at work", ar: "قال إن عنده مشكلة في العمل" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Zoe's Idea",
        titleAr: "فكرة زوي",
        lines: [
          {
            en: "That night, Zoe sat on the stairs with Dan's laptop.",
            ar: "في تلك الليلة، جلست زوي على الدرج ومعها حاسوب دان المحمول.",
          },
          {
            who: "Zoe",
            en: "Dad, look. Mr. Moss has a new ad. Same house, new price.",
            ar: "أبي، انظر. عند السيد موس إعلان جديد. البيت نفسه، بسعر جديد.",
          },
          {
            who: "Dan",
            en: "He's selling it again? This man is unbelievable.",
            ar: "يبيعه مرة أخرى؟ هذا الرجل لا يُصدَّق.",
          },
          {
            who: "Zoe",
            en: "So let's buy it. With cash. In person.",
            ar: "إذن لنشترِه. نقداً. وجهاً لوجه.",
          },
          {
            en: "Dan looked at his daughter. Walter came out of the kitchen with a cup of tea.",
            ar: "نظر دان إلى ابنته. خرج والتر من المطبخ ومعه كوب شاي.",
          },
          { who: "Walter", en: "I like this girl. Go on.", ar: "تعجبني هذه الفتاة. أكملي." },
        ],
        question: {
          en: "What did Zoe find on the laptop?",
          ar: "ماذا وجدت زوي على الحاسوب؟",
          options: [
            { en: "A photo of Kevin", ar: "صورة لكيفن" },
            { en: "A new ad for the same house", ar: "إعلاناً جديداً للبيت نفسه" },
            { en: "Walter's bank page", ar: "صفحة بنك والتر" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "One Message",
        titleAr: "رسالة واحدة",
        lines: [
          {
            en: "Zoe wrote the message. Walter checked every word, like a teacher.",
            ar: "كتبت زوي الرسالة. راجع والتر كل كلمة، كأنه معلّم.",
          },
          {
            en: '"Hello Mr. Moss. I love your house. I can pay fifty thousand dollars in cash."',
            ar: '"مرحباً سيد موس. أحب بيتك. أستطيع أن أدفع خمسين ألف دولار نقداً."',
          },
          {
            en: "\"I don't like computers. Can we meet? I'm near Tampa.\"",
            ar: '"لا أحب الحواسيب. هل يمكن أن نلتقي؟ أنا قرب تامبا."',
          },
          {
            en: "They sent it at midnight. Nobody could sleep.",
            ar: "أرسلوها عند منتصف الليل. لم يستطع أحد أن ينام.",
          },
          {
            en: "At six in the morning, the laptop made a small sound.",
            ar: "في السادسة صباحاً، أصدر الحاسوب صوتاً صغيراً.",
          },
          {
            en: '"Yes. Tuesday, three o\'clock, the Blue Pelican Café. Bring the cash."',
            ar: '"نعم. الثلاثاء، الساعة الثالثة، مقهى البجعة الزرقاء. أحضر النقود."',
          },
        ],
        question: {
          en: "Where does Mr. Moss want to meet?",
          ar: "أين يريد السيد موس أن يلتقي؟",
          options: [
            { en: "At the Blue Pelican Café", ar: "في مقهى البجعة الزرقاء" },
            { en: "At fourteen Palm Street", ar: "في البيت رقم أربعة عشر في شارع النخيل" },
            { en: "At the police station", ar: "في مركز الشرطة" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What is Zoe's plan?",
      ar: "ما خطة زوي؟",
      options: [
        { en: "To buy a new house in Tampa", ar: "أن تشتري بيتاً جديداً في تامبا" },
        { en: "To call Kevin's mother", ar: "أن تتصل بأم كيفن" },
        {
          en: 'To meet "Mr. Moss" as a buyer with cash',
          ar: 'أن تلتقي "السيد موس" كمشترٍ معه نقود',
        },
      ],
      answer: 2,
    },
    words: [
      {
        word: "stairs",
        sentence: "That night, Zoe sat on the ___ with Dan's laptop.",
        hintAr: "الدرج.",
      },
      { word: "unbelievable", sentence: "This man is ___.", hintAr: "لا يُصدَّق." },
      { word: "daughter", sentence: "Dan looked at his ___.", hintAr: "ابنة." },
      { word: "ad", sentence: "Mr. Moss has a new ___.", hintAr: "إعلان." },
      { word: "cash", sentence: "Bring the ___.", hintAr: "النقود." },
    ],
  },
  {
    slug: "the-blue-pelican",
    order: 42,
    level: "A2",
    tone: "serious",
    icon: "briefcase",
    title: "The Blue Pelican",
    titleAr: "البجعة الزرقاء",
    summary:
      "Tuesday, three o'clock. Jen has a bag full of paper, Walter has a newspaper, and Mr. Moss comes in wearing sunglasses.",
    summaryAr:
      "الثلاثاء، الساعة الثالثة. مع جين حقيبة مليئة بالورق، ومع والتر جريدة، ويدخل السيد موس وهو يلبس نظارة شمسية.",
    cast: { Zoe: "zara", Dan: "russ", Kevin: "david", Jen: "ash", Walter: "calm-male" },
    sections: [
      {
        title: "The Plan",
        titleAr: "الخطة",
        lines: [
          { en: "On Tuesday, everybody had a job.", ar: "يوم الثلاثاء، كان لكل واحد مهمة." },
          {
            en: "Jen was the buyer. She had a bag full of paper, not money.",
            ar: "كانت جين هي المشترية. كان معها حقيبة مليئة بالورق، لا بالمال.",
          },
          {
            en: "Officer Ruiz sat at the bar in a big beach hat. Nobody looked at her twice.",
            ar: "جلست الضابطة رويز عند البار بقبعة شاطئ كبيرة. لم ينظر إليها أحد مرتين.",
          },
          {
            en: "Walter sat at a small table near the window, behind a newspaper.",
            ar: "جلس والتر إلى طاولة صغيرة قرب النافذة، خلف جريدة.",
          },
          {
            who: "Zoe",
            en: "Why can't I go in? It's my plan!",
            ar: "لماذا لا أستطيع أن أدخل؟ إنها خطتي!",
          },
          {
            who: "Dan",
            en: "Because you're twelve. We wait in the truck.",
            ar: "لأنك في الثانية عشرة. سننتظر في الشاحنة.",
          },
        ],
        question: {
          en: "Where did Walter sit?",
          ar: "أين جلس والتر؟",
          options: [
            { en: "At the bar", ar: "عند البار" },
            { en: "Behind a newspaper near the window", ar: "خلف جريدة قرب النافذة" },
            { en: "In the truck with Zoe", ar: "في الشاحنة مع زوي" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Three O'Clock",
        titleAr: "الساعة الثالثة",
        lines: [
          {
            en: "At three o'clock, a young man came in. He wore sunglasses and a baseball cap.",
            ar: "في الساعة الثالثة، دخل شاب. كان يلبس نظارة شمسية وقبعة بيسبول.",
          },
          {
            en: "He was thin and very nervous. He looked at the door every minute.",
            ar: "كان نحيفاً ومتوتراً جداً. كان ينظر إلى الباب كل دقيقة.",
          },
          {
            who: "Kevin",
            en: "Are you Jen? I'm Mr. Moss. Nice to meet you.",
            ar: "هل أنتِ جين؟ أنا السيد موس. سعيد بلقائك.",
          },
          {
            who: "Jen",
            en: "Nice to meet you too. The money is in this bag.",
            ar: "وأنا سعيدة بلقائك أيضاً. المال في هذه الحقيبة.",
          },
          {
            en: "Kevin put a key on the table. Jen knew that key very well. She had one in her pocket.",
            ar: "وضع كيفن مفتاحاً على الطاولة. كانت جين تعرف ذلك المفتاح جيداً. كان في جيبها واحد مثله.",
          },
          {
            who: "Kevin",
            en: "Here's your key. Welcome to your new home.",
            ar: "هذا مفتاحك. أهلاً بك في بيتك الجديد.",
          },
        ],
        question: {
          en: "What did Kevin put on the table?",
          ar: "ماذا وضع كيفن على الطاولة؟",
          options: [
            { en: "A contract", ar: "عقداً" },
            { en: "Some money", ar: "بعض المال" },
            { en: "A key", ar: "مفتاحاً" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Hello, Kevin",
        titleAr: "مرحباً يا كيفن",
        lines: [
          {
            en: "Then a chair moved by the window. Walter stood up and folded his paper.",
            ar: "ثم تحرّك كرسي قرب النافذة. وقف والتر وطوى جريدته.",
          },
          { who: "Walter", en: "Hello, Kevin.", ar: "مرحباً يا كيفن." },
          {
            en: "Kevin took off his sunglasses. His face was as white as the table.",
            ar: "خلع كيفن نظارته الشمسية. كان وجهه أبيض كالطاولة.",
          },
          {
            who: "Kevin",
            en: "Uncle Walt. What are you doing here?",
            ar: "عمّي والت. ماذا تفعل هنا؟",
          },
          {
            who: "Walter",
            en: "I'm having my birthday party. You didn't come to it, so I came to you. Sit down.",
            ar: "أُقيم حفلة عيد ميلادي. لم تأتِ إليها، فجئتُ أنا إليك. اجلس.",
          },
          {
            en: "Kevin sat down. For a long time, he looked only at his hands.",
            ar: "جلس كيفن. لوقت طويل، لم ينظر إلا إلى يديه.",
          },
        ],
        question: {
          en: "How did Kevin's face look?",
          ar: "كيف بدا وجه كيفن؟",
          options: [
            { en: "Very white", ar: "أبيض جداً" },
            { en: "Red and angry", ar: "أحمر وغاضب" },
            { en: "Happy", ar: "سعيد" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Back Door",
        titleAr: "الباب الخلفي",
        lines: [
          {
            who: "Kevin",
            en: "I lost my job. Then I borrowed money from some bad people. I was afraid of them.",
            ar: "خسرتُ عملي. ثم اقترضتُ مالاً من أناس سيئين. كنتُ خائفاً منهم.",
          },
          {
            who: "Kevin",
            en: "I wanted to pay it all back. Everybody. I really did.",
            ar: "أردتُ أن أُعيد كل شيء. للجميع. حقاً أردتُ ذلك.",
          },
          {
            who: "Walter",
            en: "You took my money too. You only had to ask me, Kevin.",
            ar: "أخذتَ مالي أيضاً. كان يكفي أن تطلب مني يا كيفن.",
          },
          {
            en: "Kevin's eyes were wet. Then he saw the woman in the beach hat. She was standing up.",
            ar: "امتلأت عينا كيفن بالدموع. ثم رأى المرأة ذات قبعة الشاطئ. كانت تقف.",
          },
          {
            en: "Kevin jumped up and ran through the kitchen and out of the back door.",
            ar: "قفز كيفن وركض عبر المطبخ وخرج من الباب الخلفي.",
          },
          {
            en: "Officer Ruiz ran after him, but the street was empty. Kevin was gone.",
            ar: "ركضت الضابطة رويز خلفه، لكن الشارع كان خالياً. كان كيفن قد اختفى.",
          },
        ],
        question: {
          en: "How did Kevin get away?",
          ar: "كيف هرب كيفن؟",
          options: [
            { en: "In Dan's truck", ar: "في شاحنة دان" },
            { en: "Through the kitchen and the back door", ar: "عبر المطبخ والباب الخلفي" },
            { en: "Through the front window", ar: "عبر النافذة الأمامية" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why did Kevin take people's money?",
      ar: "لماذا أخذ كيفن مال الناس؟",
      options: [
        {
          en: "He lost his job and owed money to bad people",
          ar: "خسر عمله وكان مديناً لأناس سيئين",
        },
        { en: "He wanted a big house", ar: "أراد بيتاً كبيراً" },
        { en: "Walter told him to", ar: "طلب منه والتر ذلك" },
      ],
      answer: 0,
    },
    words: [
      { word: "buyer", sentence: "Jen was the ___.", hintAr: "المشتري." },
      { word: "sunglasses", sentence: "He wore ___ and a baseball cap.", hintAr: "نظارة شمسية." },
      { word: "nervous", sentence: "He was thin and very ___.", hintAr: "متوتر." },
      { word: "pocket", sentence: "She had one in her ___.", hintAr: "جيب." },
      { word: "borrowed", sentence: "Then I ___ money from some bad people.", hintAr: "اقترضتُ." },
    ],
  },
  {
    slug: "fourteen-palm-street",
    order: 43,
    level: "A2",
    tone: "inspiring",
    icon: "house",
    title: "Fourteen Palm Street",
    titleAr: "البيت رقم أربعة عشر في شارع النخيل",
    summary:
      "Nobody speaks on the way home. But somebody is waiting at the house with a box. The last episode.",
    summaryAr:
      "لا يتكلم أحد في طريق العودة. لكن شخصاً ما ينتظر عند البيت ومعه صندوق. الحلقة الأخيرة.",
    cast: { Kevin: "david", Walter: "calm-male", Dan: "russ", Zoe: "zara" },
    sections: [
      {
        title: "The Front Steps",
        titleAr: "الدرجات الأمامية",
        lines: [
          {
            en: "Nobody spoke in the truck on the way home. Walter looked out of the window.",
            ar: "لم يتكلم أحد في الشاحنة في طريق العودة. نظر والتر من النافذة.",
          },
          {
            en: "When they arrived, the house was dark. But somebody was sitting on the front steps.",
            ar: "عندما وصلوا، كان البيت مظلماً. لكن شخصاً ما كان يجلس على الدرجات الأمامية.",
          },
          {
            en: "It was Kevin. He had a shoe box on his knees.",
            ar: "كان كيفن. كان على ركبتيه صندوق أحذية.",
          },
          {
            who: "Kevin",
            en: "I didn't know where to go. So I came home.",
            ar: "لم أعرف إلى أين أذهب. فجئتُ إلى البيت.",
          },
          {
            en: "Walter got out of the truck slowly. He stood in front of his nephew.",
            ar: "نزل والتر من الشاحنة ببطء. وقف أمام ابن أخيه.",
          },
          {
            who: "Walter",
            en: "Get up, Kevin. Come inside. We need to talk.",
            ar: "انهض يا كيفن. ادخل. علينا أن نتكلم.",
          },
        ],
        question: {
          en: "What did Kevin have on his knees?",
          ar: "ماذا كان على ركبتي كيفن؟",
          options: [
            { en: "A goldfish jar", ar: "برطمان سمكة" },
            { en: "A bag of money", ar: "حقيبة مال" },
            { en: "A shoe box", ar: "صندوق أحذية" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Box",
        titleAr: "الصندوق",
        lines: [
          {
            en: "In the box there were papers: names, dates and amounts of money.",
            ar: "كان في الصندوق أوراق: أسماء وتواريخ ومبالغ مالية.",
          },
          {
            who: "Kevin",
            en: "Everybody is here. The Parkers, Carla, you, and two more families.",
            ar: "الجميع هنا. آل باركر، وكارلا، وأنت، وعائلتان أخريان.",
          },
          {
            who: "Kevin",
            en: "I still have thirty thousand dollars. I can give it back tomorrow.",
            ar: "ما زال عندي ثلاثون ألف دولار. أستطيع أن أُعيدها غداً.",
          },
          {
            en: "Then Kevin took out his phone and called Officer Ruiz himself.",
            ar: "ثم أخرج كيفن هاتفه واتصل بالضابطة رويز بنفسه.",
          },
          {
            who: "Kevin",
            en: "I'm tired of running. I want to stop.",
            ar: "تعبتُ من الهروب. أريد أن أتوقّف.",
          },
          {
            en: "Walter put his hand on Kevin's shoulder, like a father.",
            ar: "وضع والتر يده على كتف كيفن، كأنه أب.",
          },
        ],
        question: {
          en: "Who called the police this time?",
          ar: "من اتصل بالشرطة هذه المرة؟",
          options: [
            { en: "Walter", ar: "والتر" },
            { en: "Kevin", ar: "كيفن" },
            { en: "Zoe", ar: "زوي" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Rent",
        titleAr: "الإيجار",
        lines: [
          {
            en: "In June, Kevin went to prison for two years. Every week, he writes a letter to Walter.",
            ar: "في يونيو، دخل كيفن السجن لسنتين. كل أسبوع، يكتب رسالة إلى والتر.",
          },
          {
            en: "The Parkers got back most of their money, but not all of it.",
            ar: "استعاد آل باركر معظم مالهم، لكن ليس كله.",
          },
          {
            en: "One Sunday, Walter asked them to sit down at the kitchen table.",
            ar: "في أحد أيام الأحد، طلب منهم والتر أن يجلسوا إلى طاولة المطبخ.",
          },
          {
            who: "Walter",
            en: "The upstairs is empty. Three rooms and a little bathroom. Take them.",
            ar: "الطابق العلوي فارغ. ثلاث غرف وحمّام صغير. خذوها.",
          },
          {
            who: "Dan",
            en: "Walter, we can't pay much rent.",
            ar: "والتر، لا نستطيع أن ندفع إيجاراً كبيراً.",
          },
          {
            who: "Walter",
            en: "The rent is pancakes on Sundays and chess with Zoe on Wednesdays.",
            ar: "الإيجار فطائر أيام الأحد وشطرنج مع زوي أيام الأربعاء.",
          },
        ],
        question: {
          en: "What rent does Walter want?",
          ar: "ما الإيجار الذي يريده والتر؟",
          options: [
            { en: "Pancakes and chess", ar: "فطائر وشطرنج" },
            { en: "Forty thousand dollars", ar: "أربعين ألف دولار" },
            { en: "A new fence", ar: "سياجاً جديداً" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Please Knock",
        titleAr: "من فضلك اطرق الباب",
        lines: [
          {
            en: "So the Parkers stayed. Jen started her job. Zoe made two friends at school.",
            ar: "فبقي آل باركر. بدأت جين عملها. وكوّنت زوي صديقتين في المدرسة.",
          },
          {
            en: "Captain got a bigger jar by the kitchen window, next to Walter's chair.",
            ar: "حصل كابتن على برطمان أكبر قرب نافذة المطبخ، بجانب كرسي والتر.",
          },
          {
            en: "Jen painted a new sign for the blue mailbox.",
            ar: "رسمت جين لافتة جديدة لصندوق البريد الأزرق.",
          },
          {
            en: 'It said: "Moss and Parker. Fourteen Palm Street. Please knock."',
            ar: 'كُتب عليها: "موس وباركر. البيت رقم أربعة عشر، شارع النخيل. من فضلك اطرق الباب."',
          },
          {
            who: "Zoe",
            en: 'Walter, why "please knock"?',
            ar: 'والتر، لماذا "من فضلك اطرق الباب"؟',
          },
          {
            who: "Walter",
            en: "Because the last people who came here had a key. Now, chess.",
            ar: "لأن آخر الناس الذين جاؤوا إلى هنا كان معهم مفتاح. والآن، الشطرنج.",
          },
        ],
        question: {
          en: "What did Jen make for the mailbox?",
          ar: "ماذا صنعت جين لصندوق البريد؟",
          options: [
            { en: "A new key", ar: "مفتاحاً جديداً" },
            { en: "A lemon cake", ar: "كعكة ليمون" },
            { en: "A new sign", ar: "لافتة جديدة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "How does the story end?",
      ar: "كيف تنتهي القصة؟",
      options: [
        { en: "The Parkers go back to Michigan", ar: "يعود آل باركر إلى ميشيغان" },
        { en: "The Parkers live in Walter's house with him", ar: "يسكن آل باركر في بيت والتر معه" },
        { en: "Walter sells the house to Carla", ar: "والتر يبيع البيت لكارلا" },
      ],
      answer: 1,
    },
    words: [
      { word: "box", sentence: "In the ___ there were papers", hintAr: "صندوق." },
      {
        word: "shoulder",
        sentence: "Walter put his hand on Kevin's ___, like a father.",
        hintAr: "كتف.",
      },
      { word: "prison", sentence: "Kevin went to ___ for two years.", hintAr: "السجن." },
      { word: "rent", sentence: "we can't pay much ___.", hintAr: "الإيجار." },
      { word: "upstairs", sentence: "The ___ is empty.", hintAr: "الطابق العلوي." },
    ],
  },
];

export const PALM_STREET_EXAMS: Record<string, PassageExamSeed> = {
  "the-key-does-not-turn": [
    q(
      "Where did the Parkers live before?",
      "أين كان آل باركر يسكنون من قبل؟",
      0,
      ["In Michigan", "في ميشيغان"],
      ["In New York", "في نيويورك"],
      ["In Texas", "في تكساس"],
    ),
    tf("Zoe was happy to move to Florida.", "كانت زوي سعيدة بالانتقال إلى فلوريدا.", false),
    q(
      "What color is the door of the house?",
      "ما لون باب البيت؟",
      1,
      ["Red", "أحمر"],
      ["Blue", "أزرق"],
      ["White", "أبيض"],
    ),
    tf("The key came in the mail.", "وصل المفتاح بالبريد.", true),
    q(
      "How long has the old man lived in the house?",
      "منذ كم يسكن الرجل العجوز في البيت؟",
      2,
      ["Four years", "أربع سنوات"],
      ["Fourteen years", "أربع عشرة سنة"],
      ["Forty years", "أربعين سنة"],
    ),
  ],
  "one-house-two-families": [
    q(
      "Who called the police?",
      "من اتصل بالشرطة؟",
      1,
      ["Dan", "دان"],
      ["Walter", "والتر"],
      ["Jen", "جين"],
    ),
    tf("The number of Mr. Moss in New York worked.", "رقم السيد موس في نيويورك كان يعمل.", false),
    q(
      "Where did the Parkers sleep?",
      "أين نام آل باركر؟",
      2,
      ["In a hotel", "في فندق"],
      ["In their truck", "في شاحنتهم"],
      ["In Walter's living room", "في غرفة الجلوس عند والتر"],
    ),
    tf("Walter put five plates on the table.", "وضع والتر خمسة صحون على الطاولة.", true),
    q(
      "Where did Walter want the fish to stay?",
      "أين أراد والتر أن تبقى السمكة؟",
      0,
      ["In the kitchen", "في المطبخ"],
      ["In the garden", "في الحديقة"],
      ["In the truck", "في الشاحنة"],
    ),
  ],
  kevin: [
    q(
      "What does Kevin help Walter with?",
      "في ماذا يساعد كيفن والتر؟",
      2,
      ["His car and his garden", "سيارته وحديقته"],
      ["Cooking and cleaning", "الطبخ والتنظيف"],
      ["His computer and his bills", "حاسوبه وفواتيره"],
    ),
    tf("Walter taught Kevin to fish.", "علّم والتر كيفن صيد السمك.", true),
    q(
      "What did Walter ask the Parkers to do?",
      "ماذا طلب والتر من آل باركر؟",
      0,
      ["To take their things and go", "أن يأخذوا أغراضهم ويذهبوا"],
      ["To call Kevin", "أن يتصلوا بكيفن"],
      ["To cook dinner", "أن يُعدّوا العشاء"],
    ),
    tf("Captain fell on the floor.", "سقط كابتن على الأرض.", false),
    q(
      "What does Kevin have for Walter?",
      "ماذا عند كيفن لوالتر؟",
      1,
      ["A new phone", "هاتف جديد"],
      ["A big surprise", "مفاجأة كبيرة"],
      ["A cake", "كعكة"],
    ),
  ],
  "four-days": [
    q(
      "What color did Jen paint the mailbox?",
      "بأي لون طلت جين صندوق البريد؟",
      0,
      ["Blue", "أزرق"],
      ["White", "أبيض"],
      ["Green", "أخضر"],
    ),
    tf("Walter liked the noise of the kitchen door.", "كان والتر يحب صوت باب المطبخ.", true),
    q(
      "Who won a game of chess on the third evening?",
      "من فاز في مباراة شطرنج في المساء الثالث؟",
      2,
      ["Walter", "والتر"],
      ["Dan", "دان"],
      ["Zoe", "زوي"],
    ),
    tf(
      "Walter says Kevin's name when he sees the bank page.",
      "يقول والتر اسم كيفن عندما يرى صفحة البنك.",
      false,
    ),
    q(
      "What did Jen make on Saturday?",
      "ماذا صنعت جين يوم السبت؟",
      1,
      ["Pancakes", "فطائر"],
      ["A cake", "كعكة"],
      ["A big dinner", "عشاءً كبيراً"],
    ),
  ],
  "the-third-family": [
    q(
      "Where is Carla from?",
      "من أين كارلا؟",
      1,
      ["Michigan", "ميشيغان"],
      ["Texas", "تكساس"],
      ["New York", "نيويورك"],
    ),
    tf("Kevin has a job.", "عند كيفن عمل.", false),
    q(
      "How much money does Zoe say she can pay?",
      "كم من المال تقول زوي إنها تستطيع أن تدفع؟",
      0,
      ["Fifty thousand dollars", "خمسين ألف دولار"],
      ["Thirty thousand dollars", "ثلاثين ألف دولار"],
      ["Four hundred dollars", "أربعمئة دولار"],
    ),
    tf("Walter checked Zoe's message.", "راجع والتر رسالة زوي.", true),
    q(
      "When is the meeting?",
      "متى اللقاء؟",
      2,
      ["On Saturday at four", "يوم السبت في الرابعة"],
      ["On Monday at noon", "يوم الاثنين عند الظهر"],
      ["On Tuesday at three", "يوم الثلاثاء في الثالثة"],
    ),
  ],
  "the-blue-pelican": [
    q(
      "What was in Jen's bag?",
      "ماذا كان في حقيبة جين؟",
      2,
      ["Fifty thousand dollars", "خمسون ألف دولار"],
      ["A cake", "كعكة"],
      ["Paper", "ورق"],
    ),
    tf("Zoe went into the café.", "دخلت زوي المقهى.", false),
    q(
      "What did Kevin wear?",
      "ماذا كان كيفن يلبس؟",
      0,
      ["Sunglasses and a baseball cap", "نظارة شمسية وقبعة بيسبول"],
      ["A beach hat", "قبعة شاطئ"],
      ["A suit and tie", "بدلة وربطة عنق"],
    ),
    tf("Kevin said sorry for the money.", "اعتذر كيفن عن المال.", false),
    q(
      "Who ran after Kevin?",
      "من ركض خلف كيفن؟",
      1,
      ["Walter", "والتر"],
      ["Officer Ruiz", "الضابطة رويز"],
      ["Jen", "جين"],
    ),
  ],
  "fourteen-palm-street": [
    q(
      "Where was Kevin sitting?",
      "أين كان كيفن يجلس؟",
      0,
      ["On the front steps", "على الدرجات الأمامية"],
      ["In the café", "في المقهى"],
      ["Under the lemon tree", "تحت شجرة الليمون"],
    ),
    tf("The Parkers got back all their money.", "استعاد آل باركر كل مالهم.", false),
    q(
      "How often does Kevin write to Walter?",
      "كم مرة يكتب كيفن إلى والتر؟",
      2,
      ["Every day", "كل يوم"],
      ["Once a year", "مرة في السنة"],
      ["Every week", "كل أسبوع"],
    ),
    tf("The upstairs has three rooms.", "في الطابق العلوي ثلاث غرف.", true),
    q(
      "Where is Captain's new jar?",
      "أين برطمان كابتن الجديد؟",
      1,
      ["In Zoe's room", "في غرفة زوي"],
      ["By the kitchen window", "قرب نافذة المطبخ"],
      ["On the front steps", "على الدرجات الأمامية"],
    ),
  ],
};
