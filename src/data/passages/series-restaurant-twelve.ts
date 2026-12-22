import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The sixth A1 series: "Restaurant Twelve", seven episodes about a restaurant owner who washes dishes in his own restaurant (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const RESTAURANT_TWELVE_EPISODES: PassageSeed[] = [
  {
    slug: "the-old-shoes",
    order: 51,
    level: "A1",
    tone: "funny",
    icon: "pizza",
    title: "The Old Shoes",
    titleAr: "الحذاء القديم",
    summary:
      "Grace has thirty restaurants and a very big house. Today she puts on old shoes and looks for a job.",
    summaryAr: "عند غريس ثلاثون مطعماً وبيت كبير جداً. اليوم تلبس حذاءً قديماً وتبحث عن عمل.",
    cast: { Grace: "autumn", Rick: "russ", Luis: "david", Penny: "ash" },
    sections: [
      {
        title: "One Letter",
        titleAr: "رسالة واحدة",
        lines: [
          {
            en: "Grace Bell is sixty-two. She is the owner of thirty burger restaurants.",
            ar: "غريس بيل عمرها اثنان وستون عاماً. إنها مالكة ثلاثين مطعم برغر.",
          },
          {
            en: "One morning, a letter comes to her house. There is no name on it.",
            ar: "في صباح أحد الأيام، تصل رسالة إلى بيتها. لا يوجد اسم عليها.",
          },
          {
            en: 'It says: "Restaurant twelve is a bad place. Please come and see."',
            ar: 'تقول الرسالة: "المطعم رقم اثني عشر مكان سيّئ. أرجوك تعالي وانظري."',
          },
          {
            en: "Grace reads it two times. Then she looks at her nice shoes.",
            ar: "تقرأها غريس مرتين. ثم تنظر إلى حذائها الجميل.",
          },
          { who: "Grace", en: "No. Not with these shoes.", ar: "لا. ليس بهذا الحذاء." },
        ],
        question: {
          en: "What does the letter say about restaurant twelve?",
          ar: "ماذا تقول الرسالة عن المطعم رقم اثني عشر؟",
          options: [
            { en: "It is very big", ar: "إنه كبير جداً" },
            { en: "It is closed", ar: "إنه مغلق" },
            { en: "It is a bad place", ar: "إنه مكان سيّئ" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "You Start Now",
        titleAr: "تبدئين الآن",
        lines: [
          {
            en: "Two hours later, a woman in old shoes walks into restaurant twelve.",
            ar: "بعد ساعتين، تدخل امرأة بحذاء قديم إلى المطعم رقم اثني عشر.",
          },
          {
            en: "The manager is a tall man with a gold watch. His name is Rick.",
            ar: "المدير رجل طويل يلبس ساعة ذهبية. اسمه ريك.",
          },
          { who: "Grace", en: "Hello. I'm looking for a job.", ar: "مرحباً. أبحث عن عمل." },
          {
            who: "Rick",
            en: "You? You are very old. Can you wash dishes?",
            ar: "أنتِ؟ أنتِ كبيرة جداً في السن. هل تستطيعين غسل الصحون؟",
          },
          { who: "Grace", en: "Yes. I have two hands.", ar: "نعم. عندي يدان." },
          { who: "Rick", en: "Good. You start now.", ar: "جيد. تبدئين الآن." },
        ],
        question: {
          en: "What is Grace's new job?",
          ar: "ما عمل غريس الجديد؟",
          options: [
            { en: "She washes dishes", ar: "تغسل الصحون" },
            { en: "She cooks burgers", ar: "تطبخ البرغر" },
            { en: "She is the manager", ar: "هي المديرة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Rule Number One",
        titleAr: "القاعدة رقم واحد",
        lines: [
          {
            en: "Rick gives her an old apron. It is dirty, and it is too long.",
            ar: "يعطيها ريك مريلة قديمة. إنها متّسخة وطويلة جداً عليها.",
          },
          { who: "Rick", en: "Rule number one: no questions.", ar: "القاعدة رقم واحد: لا أسئلة." },
          { who: "Grace", en: "Why?", ar: "لماذا؟" },
          { who: "Rick", en: "That is a question.", ar: "هذا سؤال." },
          {
            en: "A young waitress laughs. Her name is Penny. She stops when Rick looks at her.",
            ar: "تضحك نادلة شابة. اسمها بيني. تتوقّف عندما ينظر ريك إليها.",
          },
          {
            who: "Penny",
            en: "Welcome to restaurant twelve. The door is there, if you want to run.",
            ar: "أهلاً بكِ في المطعم رقم اثني عشر. الباب هناك، إذا أردتِ أن تهربي.",
          },
        ],
        question: {
          en: "What is Rick's first rule?",
          ar: "ما القاعدة الأولى عند ريك؟",
          options: [
            { en: "No shoes", ar: "لا أحذية" },
            { en: "No questions", ar: "لا أسئلة" },
            { en: "No water", ar: "لا ماء" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Cook",
        titleAr: "الطبّاخ",
        lines: [
          {
            en: "The kitchen is hot and small. There is no soap, and the water is cold.",
            ar: "المطبخ حارّ وصغير. لا يوجد صابون، والماء بارد.",
          },
          {
            en: "The cook is a big, quiet man. His name is Luis.",
            ar: "الطبّاخ رجل ضخم وهادئ. اسمه لويس.",
          },
          {
            who: "Luis",
            en: "Are you okay? Drink some water. You are new.",
            ar: "هل أنتِ بخير؟ اشربي بعض الماء. أنتِ جديدة.",
          },
          {
            en: "At ten at night, Grace is very tired. She has broken three plates.",
            ar: "في العاشرة ليلاً، غريس متعبة جداً. لقد كسرت ثلاثة صحون.",
          },
          {
            en: "Then she sees something. Luis looks left. He looks right. He puts something in his bag, and he runs out.",
            ar: "ثم ترى شيئاً. ينظر لويس يساراً. ينظر يميناً. يضع شيئاً في حقيبته ويخرج راكضاً.",
          },
        ],
        question: {
          en: "What does Luis do at the end?",
          ar: "ماذا يفعل لويس في النهاية؟",
          options: [
            { en: "He breaks a plate", ar: "يكسر صحناً" },
            { en: "He talks to Rick", ar: "يتحدّث مع ريك" },
            { en: "He puts something in his bag", ar: "يضع شيئاً في حقيبته" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does nobody in the restaurant know?",
      ar: "ما الذي لا يعرفه أحد في المطعم؟",
      options: [
        { en: "Grace is the owner", ar: "غريس هي المالكة" },
        { en: "Rick has a watch", ar: "عند ريك ساعة" },
        { en: "The water is cold", ar: "الماء بارد" },
      ],
      answer: 0,
    },
    words: [
      { word: "shoes", sentence: "Then she looks at her nice ___.", hintAr: "حذاء." },
      { word: "gold", sentence: "The manager is a tall man with a ___ watch.", hintAr: "ذهبي." },
      { word: "apron", sentence: "Rick gives her an old ___.", hintAr: "مريلة." },
      { word: "soap", sentence: "There is no ___, and the water is cold.", hintAr: "صابون." },
      { word: "plates", sentence: "She has broken three ___.", hintAr: "صحون." },
    ],
  },
  {
    slug: "ten-burgers",
    order: 52,
    level: "A1",
    tone: "serious",
    icon: "heart",
    title: "Ten Burgers",
    titleAr: "عشر قطع برغر",
    summary: "Grace follows Luis in the dark. Is the nice cook a thief?",
    summaryAr: "تتبع غريس لويس في الظلام. هل الطبّاخ اللطيف لص؟",
    cast: { Grace: "autumn", Luis: "david", Rick: "russ", Penny: "ash" },
    sections: [
      {
        title: "In the Dark",
        titleAr: "في الظلام",
        lines: [
          {
            en: "Grace runs out after Luis. It is dark, and her feet hurt.",
            ar: "تركض غريس خلف لويس. الظلام في كل مكان، وقدماها تؤلمانها.",
          },
          {
            en: "He walks fast. He goes past the bank and past the school.",
            ar: "يمشي بسرعة. يمرّ بجانب البنك وبجانب المدرسة.",
          },
          {
            who: "Grace",
            en: "What is in that bag? My money? My food?",
            ar: "ماذا في تلك الحقيبة؟ مالي؟ طعامي؟",
          },
          {
            en: "He stops behind the church. Eight people are waiting there. Three of them are children.",
            ar: "يتوقّف خلف الكنيسة. ثمانية أشخاص ينتظرون هناك. ثلاثة منهم أطفال.",
          },
        ],
        question: {
          en: "Who is waiting behind the church?",
          ar: "من ينتظر خلف الكنيسة؟",
          options: [
            { en: "Rick and Penny", ar: "ريك وبيني" },
            { en: "Eight people", ar: "ثمانية أشخاص" },
            { en: "Two police officers", ar: "شرطيان" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Bag",
        titleAr: "الحقيبة",
        lines: [
          {
            en: "Luis opens his bag, and Grace looks from behind a tree.",
            ar: "يفتح لويس حقيبته، وتنظر غريس من خلف شجرة.",
          },
          {
            en: "The bag is full of burgers. There are ten of them, and they are still warm.",
            ar: "الحقيبة مليئة بالبرغر. هناك عشر قطع، وما زالت دافئة.",
          },
          {
            who: "Luis",
            en: "Slowly, my friends. One for everybody.",
            ar: "على مهلكم يا أصدقائي. واحدة لكل شخص.",
          },
          {
            en: "A little girl takes hers with two hands. She is very hungry.",
            ar: "تأخذ بنت صغيرة قطعتها بكلتا يديها. إنها جائعة جداً.",
          },
          {
            en: "Grace is not angry now. She can't speak.",
            ar: "غريس ليست غاضبة الآن. لا تستطيع الكلام.",
          },
        ],
        question: {
          en: "What does Luis do with the burgers?",
          ar: "ماذا يفعل لويس بالبرغر؟",
          options: [
            { en: "He sells them", ar: "يبيعها" },
            { en: "He eats them", ar: "يأكلها" },
            { en: "He gives them to hungry people", ar: "يعطيها لأناس جائعين" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Trash",
        titleAr: "القمامة",
        lines: [
          {
            who: "Luis",
            en: "Grace? Is that you behind the tree?",
            ar: "غريس؟ هل هذه أنتِ خلف الشجرة؟",
          },
          { who: "Grace", en: "No. Yes. Sorry.", ar: "لا. نعم. آسفة." },
          {
            who: "Luis",
            en: "Every night Rick puts the old burgers in the trash. Good food!",
            ar: "كل ليلة يضع ريك البرغر القديم في القمامة. طعام جيد!",
          },
          {
            who: "Luis",
            en: "I take it from there. Am I a thief?",
            ar: "أنا آخذه من هناك. هل أنا لص؟",
          },
          { who: "Grace", en: "No, Luis. You are not a thief.", ar: "لا يا لويس. أنتَ لستَ لصاً." },
        ],
        question: {
          en: "Where does Luis get the burgers?",
          ar: "من أين يأخذ لويس البرغر؟",
          options: [
            { en: "From the trash", ar: "من القمامة" },
            { en: "From his house", ar: "من بيته" },
            { en: "From another restaurant", ar: "من مطعم آخر" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Two Hundred Dollars",
        titleAr: "مئتا دولار",
        lines: [
          {
            en: "The next morning, Rick is standing on a chair. His face is red.",
            ar: "في الصباح التالي، يقف ريك على كرسي. وجهه أحمر.",
          },
          {
            who: "Rick",
            en: "Two hundred dollars are missing! Again! We have a thief!",
            ar: "مئتا دولار مفقودة! مرة أخرى! عندنا لص!",
          },
          {
            en: "He looks at Luis. Everybody looks at Luis.",
            ar: "ينظر إلى لويس. الجميع ينظر إلى لويس.",
          },
          { who: "Penny", en: "It's not him, Rick.", ar: "ليس هو يا ريك." },
          {
            who: "Rick",
            en: "No questions! Go to work! And Penny, bring me that glass jar.",
            ar: "لا أسئلة! اذهبوا إلى العمل! وأنتِ يا بيني، أحضري لي ذلك الوعاء الزجاجي.",
          },
        ],
        question: {
          en: "Who does Rick look at?",
          ar: "إلى من ينظر ريك؟",
          options: [
            { en: "Grace", ar: "غريس" },
            { en: "Luis", ar: "لويس" },
            { en: "A customer", ar: "زبون" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What does Grace learn about Luis?",
      ar: "ماذا تعرف غريس عن لويس؟",
      options: [
        { en: "He wants to be the manager", ar: "يريد أن يكون المدير" },
        { en: "He takes money every week", ar: "يأخذ المال كل أسبوع" },
        { en: "He is a good man", ar: "إنه رجل طيّب" },
      ],
      answer: 2,
    },
    words: [
      { word: "burgers", sentence: "The bag is full of ___.", hintAr: "برغر." },
      { word: "hungry", sentence: "She is very ___.", hintAr: "جائع." },
      { word: "trash", sentence: "Rick puts the old burgers in the ___.", hintAr: "قمامة." },
      { word: "thief", sentence: "Am I a ___?", hintAr: "لص." },
      { word: "children", sentence: "Three of them are ___.", hintAr: "أطفال." },
    ],
  },
  {
    slug: "the-glass-jar",
    order: 53,
    level: "A1",
    tone: "serious",
    icon: "wallet",
    title: "The Glass Jar",
    titleAr: "الوعاء الزجاجي",
    summary:
      "Penny is a very good waitress. So why is she always poor? The answer is in a glass jar.",
    summaryAr: "بيني نادلة ممتازة. فلماذا هي فقيرة دائماً؟ الجواب في وعاء زجاجي.",
    cast: { Penny: "ash", Rick: "russ", Grace: "autumn" },
    sections: [
      {
        title: "Thank You, Penny",
        titleAr: "شكراً يا بيني",
        lines: [
          {
            en: "Penny is nineteen. She works at night and goes to school in the day.",
            ar: "بيني عمرها تسعة عشر عاماً. تعمل في الليل وتذهب إلى المدرسة في النهار.",
          },
          {
            en: "The customers love her. They put money for her in a glass jar.",
            ar: "الزبائن يحبونها. يضعون لها المال في وعاء زجاجي.",
          },
          {
            en: "Tonight the jar is full. Grace smiles at her.",
            ar: "الليلة الوعاء ممتلئ. تبتسم غريس لها.",
          },
          {
            who: "Grace",
            en: "These are your tips! Good job, Penny!",
            ar: "هذا هو بقشيشك! أحسنتِ يا بيني!",
          },
          { who: "Penny", en: "Mine? No. Wait and see.", ar: "لي؟ لا. انتظري وانظري." },
        ],
        question: {
          en: "When does Penny go to school?",
          ar: "متى تذهب بيني إلى المدرسة؟",
          options: [
            { en: "At night", ar: "في الليل" },
            { en: "In the day", ar: "في النهار" },
            { en: "On Sundays", ar: "أيام الأحد" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "For the Plates",
        titleAr: "من أجل الصحون",
        lines: [
          {
            en: "At ten o'clock, Rick takes the jar. He puts the money in his jacket.",
            ar: "في العاشرة، يأخذ ريك الوعاء. يضع المال في سترته.",
          },
          { who: "Grace", en: "Why do you take her money?", ar: "لماذا تأخذ مالها؟" },
          {
            who: "Rick",
            en: "It's for the broken plates. You broke three of them, old lady.",
            ar: "إنه من أجل الصحون المكسورة. أنتِ كسرتِ ثلاثة منها أيتها العجوز.",
          },
          {
            en: "Penny looks at the floor. Her shoes have holes in them.",
            ar: "تنظر بيني إلى الأرض. في حذائها ثقوب.",
          },
          {
            who: "Rick",
            en: "Do you have a problem? You can go home. For ever.",
            ar: "هل عندكِ مشكلة؟ يمكنكِ أن تذهبي إلى البيت. إلى الأبد.",
          },
        ],
        question: {
          en: "Where does Rick put the money?",
          ar: "أين يضع ريك المال؟",
          options: [
            { en: "In his jacket", ar: "في سترته" },
            { en: "In the bank", ar: "في البنك" },
            { en: "In Penny's bag", ar: "في حقيبة بيني" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The Letters",
        titleAr: "الرسائل",
        lines: [
          {
            en: "After work, Penny and Grace sit on the back steps. They share some cold fries.",
            ar: "بعد العمل، تجلس بيني وغريس على الدرج الخلفي. تتقاسمان بطاطا مقلية باردة.",
          },
          {
            who: "Grace",
            en: "Tell the owner. She can help you.",
            ar: "أخبري المالكة. هي تستطيع مساعدتك.",
          },
          {
            who: "Penny",
            en: "The owner? I write to her every week.",
            ar: "المالكة؟ أكتب لها كل أسبوع.",
          },
          {
            who: "Penny",
            en: "Forty letters, Grace. Forty! She never answers.",
            ar: "أربعون رسالة يا غريس. أربعون! لا تجيب أبداً.",
          },
          { en: "Grace stops eating. Her face is white.", ar: "تتوقّف غريس عن الأكل. وجهها أبيض." },
        ],
        question: {
          en: "How often does Penny write to the owner?",
          ar: "كم مرة تكتب بيني للمالكة؟",
          options: [
            { en: "Every day", ar: "كل يوم" },
            { en: "Every year", ar: "كل سنة" },
            { en: "Every week", ar: "كل أسبوع" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Rich People",
        titleAr: "الأغنياء",
        lines: [
          {
            who: "Penny",
            en: "She is rich. Rich people don't read letters from a waitress.",
            ar: "إنها غنية. الأغنياء لا يقرأون رسائل من نادلة.",
          },
          { who: "Grace", en: "Maybe she doesn't have them.", ar: "ربما ليست عندها." },
          {
            who: "Penny",
            en: "I give them to Rick. He sends them for me.",
            ar: "أعطيها لريك. هو يرسلها لي.",
          },
          {
            en: "Grace looks at the light in Rick's office. She has a very bad feeling.",
            ar: "تنظر غريس إلى الضوء في مكتب ريك. عندها شعور سيّئ جداً.",
          },
          { who: "Grace", en: "When does he go home, Penny?", ar: "متى يذهب إلى البيت يا بيني؟" },
        ],
        question: {
          en: "Who takes Penny's letters?",
          ar: "من يأخذ رسائل بيني؟",
          options: [
            { en: "Rick", ar: "ريك" },
            { en: "Luis", ar: "لويس" },
            { en: "Grace", ar: "غريس" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What does Grace want to do now?",
      ar: "ماذا تريد غريس أن تفعل الآن؟",
      options: [
        { en: "Buy new shoes for Penny", ar: "أن تشتري حذاءً جديداً لبيني" },
        { en: "Look inside Rick's office", ar: "أن تنظر داخل مكتب ريك" },
        { en: "Go home and sleep", ar: "أن تذهب إلى البيت وتنام" },
      ],
      answer: 1,
    },
    words: [
      { word: "customers", sentence: "The ___ love her.", hintAr: "زبائن." },
      { word: "tips", sentence: "These are your ___!", hintAr: "بقشيش." },
      { word: "jacket", sentence: "He puts the money in his ___.", hintAr: "سترة." },
      { word: "fries", sentence: "They share some cold ___.", hintAr: "بطاطا مقلية." },
      { word: "rich", sentence: "___ people don't read letters from a waitress.", hintAr: "غني." },
    ],
  },
  {
    slug: "forty-letters",
    order: 54,
    level: "A1",
    tone: "serious",
    icon: "mail",
    title: "Forty Letters",
    titleAr: "أربعون رسالة",
    summary:
      "Rick goes home at eleven. At five past eleven, Grace is in his office with a small light.",
    summaryAr:
      "يذهب ريك إلى البيت في الحادية عشرة. وفي الحادية عشرة وخمس دقائق، غريس في مكتبه مع ضوء صغير.",
    cast: { Grace: "autumn", Luis: "david", Rick: "russ" },
    sections: [
      {
        title: "The Key",
        titleAr: "المفتاح",
        lines: [
          {
            en: "It is eleven at night. Rick locks his office and goes home.",
            ar: "الساعة الحادية عشرة ليلاً. يقفل ريك مكتبه ويذهب إلى البيت.",
          },
          {
            who: "Grace",
            en: "Luis, do you have a key for that door?",
            ar: "لويس، هل معك مفتاح لذلك الباب؟",
          },
          {
            who: "Luis",
            en: "No. But I have a spoon and a lot of time.",
            ar: "لا. لكن معي ملعقة ووقت كثير.",
          },
          {
            en: "He opens the door in four minutes. The spoon is not a spoon now.",
            ar: "يفتح الباب في أربع دقائق. الملعقة لم تعد ملعقة الآن.",
          },
          {
            who: "Luis",
            en: "I'm going to stay here and look at the street.",
            ar: "سأبقى هنا وأراقب الشارع.",
          },
        ],
        question: {
          en: "How does Luis open the door?",
          ar: "كيف يفتح لويس الباب؟",
          options: [
            { en: "With a spoon", ar: "بملعقة" },
            { en: "With a key", ar: "بمفتاح" },
            { en: "With his foot", ar: "بقدمه" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Under the Desk",
        titleAr: "تحت المكتب",
        lines: [
          {
            en: "The office is nice. It has a big sofa and a new television.",
            ar: "المكتب جميل. فيه أريكة كبيرة وتلفاز جديد.",
          },
          {
            who: "Grace",
            en: "So the kitchen has no soap, but Rick has a sofa.",
            ar: "إذن المطبخ بلا صابون، لكن ريك عنده أريكة.",
          },
          {
            en: "Under the desk, she finds a box full of letters.",
            ar: "تحت المكتب، تجد صندوقاً مليئاً بالرسائل.",
          },
          {
            en: 'On every letter there is the same name: "Mrs. Grace Bell, the owner."',
            ar: 'على كل رسالة الاسم نفسه: "السيدة غريس بيل، المالكة."',
          },
        ],
        question: {
          en: "What does Grace find under the desk?",
          ar: "ماذا تجد غريس تحت المكتب؟",
          options: [
            { en: "A new television", ar: "تلفازاً جديداً" },
            { en: "A lot of soap", ar: "كثيراً من الصابون" },
            { en: "A box of letters", ar: "صندوق رسائل" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Dear Mrs. Bell",
        titleAr: "عزيزتي السيدة بيل",
        lines: [
          { en: "Grace sits on the floor and reads.", ar: "تجلس غريس على الأرض وتقرأ." },
          {
            en: '"Dear Mrs. Bell, Luis is sick, but Rick says he must work."',
            ar: '"عزيزتي السيدة بيل، لويس مريض، لكن ريك يقول إن عليه أن يعمل."',
          },
          {
            en: '"Dear Mrs. Bell, today is my birthday. Please send us a new manager."',
            ar: '"عزيزتي السيدة بيل، اليوم عيد ميلادي. أرجوكِ أرسلي لنا مديراً جديداً."',
          },
          {
            en: '"Dear Mrs. Bell, do you read these letters? I think you are a nice person."',
            ar: '"عزيزتي السيدة بيل، هل تقرأين هذه الرسائل؟ أظن أنكِ إنسانة لطيفة."',
          },
          {
            en: "Grace reads all forty. Then she puts her hand on her eyes.",
            ar: "تقرأ غريس الأربعين كلها. ثم تضع يدها على عينيها.",
          },
        ],
        question: {
          en: "What does Penny ask for on her birthday?",
          ar: "ماذا تطلب بيني في عيد ميلادها؟",
          options: [
            { en: "A new television", ar: "تلفازاً جديداً" },
            { en: "A new manager", ar: "مديراً جديداً" },
            { en: "More plates", ar: "صحوناً أكثر" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Light",
        titleAr: "الضوء",
        lines: [
          { who: "Luis", en: "Grace! His car! He is coming back!", ar: "غريس! سيارته! إنه عائد!" },
          {
            en: "Grace puts the box back. She runs to the door, but it is too late.",
            ar: "تعيد غريس الصندوق إلى مكانه. تركض إلى الباب، لكن فات الأوان.",
          },
          {
            en: "The light goes on. Rick is standing there with his gold watch and no smile.",
            ar: "يُضاء النور. ريك واقف هناك مع ساعته الذهبية وبلا ابتسامة.",
          },
          {
            who: "Rick",
            en: "You ask questions. You look at everything. You are not a dishwasher.",
            ar: "أنتِ تسألين. وتنظرين إلى كل شيء. أنتِ لستِ عاملة صحون.",
          },
          { en: "He comes very close and looks at her face.", ar: "يقترب كثيراً وينظر إلى وجهها." },
          { who: "Rick", en: "I know who you are.", ar: "أنا أعرف من أنتِ." },
        ],
        question: {
          en: "Why does Luis call Grace?",
          ar: "لماذا ينادي لويس غريس؟",
          options: [
            { en: "He is hungry", ar: "إنه جائع" },
            { en: "He has the key", ar: "معه المفتاح" },
            { en: "Rick is coming back", ar: "ريك عائد" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "Why did Grace never answer Penny?",
      ar: "لماذا لم تجب غريس بيني أبداً؟",
      options: [
        { en: "Rick kept all the letters", ar: "احتفظ ريك بكل الرسائل" },
        { en: "She doesn't like Penny", ar: "لا تحب بيني" },
        { en: "Penny wrote the wrong name", ar: "كتبت بيني اسماً خاطئاً" },
      ],
      answer: 0,
    },
    words: [
      { word: "spoon", sentence: "I have a ___ and a lot of time.", hintAr: "ملعقة." },
      { word: "night", sentence: "It is eleven at ___.", hintAr: "ليل." },
      { word: "sofa", sentence: "It has a big ___ and a new television.", hintAr: "أريكة." },
      { word: "letters", sentence: "she finds a box full of ___.", hintAr: "رسائل." },
      { word: "manager", sentence: "Please send us a new ___.", hintAr: "مدير." },
    ],
  },
  {
    slug: "the-red-dots",
    order: 55,
    level: "A1",
    tone: "funny",
    icon: "pizza",
    title: "The Red Dots",
    titleAr: "النقاط الحمراء",
    summary:
      "Suddenly Rick is very, very nice to Grace. She eats, she sits down, and she makes a plan.",
    summaryAr: "فجأة يصبح ريك لطيفاً جداً جداً مع غريس. تأكل وتجلس وتضع خطة.",
    cast: { Rick: "russ", Grace: "autumn", Penny: "ash", Luis: "david" },
    sections: [
      {
        title: "Big Mistake",
        titleAr: "خطأ كبير",
        lines: [
          { who: "Grace", en: "So, who am I?", ar: "إذن، من أنا؟" },
          {
            who: "Rick",
            en: "You are an inspector! You work for the city!",
            ar: "أنتِ مفتّشة! تعملين للمدينة!",
          },
          {
            en: "Grace opens her mouth. Then she closes it again. She likes this idea.",
            ar: "تفتح غريس فمها. ثم تغلقه من جديد. تعجبها هذه الفكرة.",
          },
          {
            who: "Grace",
            en: "Rule number one, Rick. No questions.",
            ar: "القاعدة رقم واحد يا ريك. لا أسئلة.",
          },
          {
            en: "Rick smiles for the first time. He has very big teeth.",
            ar: "يبتسم ريك لأول مرة. أسنانه كبيرة جداً.",
          },
        ],
        question: {
          en: "What does Rick do for the first time?",
          ar: "ماذا يفعل ريك لأول مرة؟",
          options: [
            { en: "He washes a plate", ar: "يغسل صحناً" },
            { en: "He smiles", ar: "يبتسم" },
            { en: "He says sorry", ar: "يعتذر" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "A New Rick",
        titleAr: "ريك الجديد",
        lines: [
          {
            en: "The next day, there is soap in the kitchen, and the water is hot.",
            ar: "في اليوم التالي، هناك صابون في المطبخ، والماء ساخن.",
          },
          {
            who: "Rick",
            en: "Sit down, please! Do you want a milkshake? Two milkshakes?",
            ar: "اجلسي من فضلك! هل تريدين مخفوق الحليب؟ اثنين؟",
          },
          {
            en: "He washes the dishes. He sings. Penny looks at Luis with big eyes.",
            ar: "يغسل الصحون. ويغنّي. تنظر بيني إلى لويس بعينين كبيرتين.",
          },
          { who: "Penny", en: "Is he sick?", ar: "هل هو مريض؟" },
          {
            who: "Luis",
            en: "I don't know, but don't call a doctor.",
            ar: "لا أعرف، لكن لا تتّصلي بطبيب.",
          },
        ],
        question: {
          en: "What does Rick offer Grace?",
          ar: "ماذا يقدّم ريك لغريس؟",
          options: [
            { en: "A milkshake", ar: "مخفوق الحليب" },
            { en: "A gold watch", ar: "ساعة ذهبية" },
            { en: "A new apron", ar: "مريلة جديدة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Nail Polish",
        titleAr: "طلاء الأظافر",
        lines: [
          {
            en: "Grace drinks her milkshake and thinks about the missing money.",
            ar: "تشرب غريس مخفوق الحليب وتفكّر في المال المفقود.",
          },
          {
            who: "Grace",
            en: "Penny, that is a pretty color on your nails. Can I have it?",
            ar: "بيني، هذا لون جميل على أظافرك. هل يمكنني أن آخذه؟",
          },
          {
            who: "Penny",
            en: "The nail polish? Sure. It's red.",
            ar: "طلاء الأظافر؟ طبعاً. إنه أحمر.",
          },
          {
            en: "On Friday night, Grace is alone with the money for five minutes.",
            ar: "في ليلة الجمعة، تكون غريس وحدها مع المال خمس دقائق.",
          },
          {
            en: "She puts one small red dot on every twenty-dollar bill.",
            ar: "تضع نقطة حمراء صغيرة على كل ورقة من فئة عشرين دولاراً.",
          },
        ],
        question: {
          en: "What does Grace put on the money?",
          ar: "ماذا تضع غريس على المال؟",
          options: [
            { en: "Her name", ar: "اسمها" },
            { en: "Some soap", ar: "بعض الصابون" },
            { en: "Red dots", ar: "نقاطاً حمراء" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Six Hundred",
        titleAr: "ستمئة",
        lines: [
          {
            en: "She counts it two times. There are six hundred dollars.",
            ar: "تعدّه مرتين. هناك ستمئة دولار.",
          },
          {
            en: "She doesn't go home. She sits in her car across the street and waits.",
            ar: "لا تذهب إلى البيت. تجلس في سيارتها في الجهة المقابلة من الشارع وتنتظر.",
          },
          {
            en: "At midnight, somebody walks to the back door. He has a key.",
            ar: "عند منتصف الليل، يمشي شخص نحو الباب الخلفي. معه مفتاح.",
          },
          {
            en: "She can't see his face in the dark. But she sees something gold on his arm.",
            ar: "لا تستطيع أن ترى وجهه في الظلام. لكنها ترى شيئاً ذهبياً على ذراعه.",
          },
          {
            who: "Grace",
            en: "Good night, Rick. See you tomorrow.",
            ar: "تصبح على خير يا ريك. أراك غداً.",
          },
        ],
        question: {
          en: "How does Grace know it is Rick?",
          ar: "كيف تعرف غريس أنه ريك؟",
          options: [
            { en: "She hears his voice", ar: "تسمع صوته" },
            { en: "She sees his gold watch", ar: "ترى ساعته الذهبية" },
            { en: "He says hello", ar: "يقول مرحباً" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What is Grace's plan?",
      ar: "ما خطة غريس؟",
      options: [
        { en: "To find the red dots later", ar: "أن تجد النقاط الحمراء لاحقاً" },
        { en: "To buy a new restaurant", ar: "أن تشتري مطعماً جديداً" },
        { en: "To give the money to Penny", ar: "أن تعطي المال لبيني" },
      ],
      answer: 0,
    },
    words: [
      { word: "teeth", sentence: "He has very big ___.", hintAr: "أسنان." },
      { word: "dishes", sentence: "He washes the ___.", hintAr: "صحون." },
      { word: "nails", sentence: "that is a pretty color on your ___.", hintAr: "أظافر." },
      { word: "dot", sentence: "one small red ___ on every twenty-dollar bill.", hintAr: "نقطة." },
      { word: "arm", sentence: "she sees something gold on his ___.", hintAr: "ذراع." },
    ],
  },
  {
    slug: "the-police-car",
    order: 56,
    level: "A1",
    tone: "serious",
    icon: "camera",
    title: "The Police Car",
    titleAr: "سيارة الشرطة",
    summary:
      "Rick calls the police. They find money in a bag, and everybody looks at Grace. Why is she so quiet?",
    summaryAr:
      "يتّصل ريك بالشرطة. يجدون مالاً في حقيبة، وينظر الجميع إلى غريس. لماذا هي صامتة هكذا؟",
    cast: { Rick: "russ", Officer: "calm-male", Luis: "david", Penny: "ash", Grace: "autumn" },
    sections: [
      {
        title: "Saturday Morning",
        titleAr: "صباح السبت",
        lines: [
          {
            en: "There is a police car in front of restaurant twelve. The customers look through the window.",
            ar: "هناك سيارة شرطة أمام المطعم رقم اثني عشر. ينظر الزبائن من النافذة.",
          },
          {
            who: "Rick",
            en: "Two hundred dollars, officer! Gone! And I know who has it.",
            ar: "مئتا دولار أيها الشرطي! اختفت! وأنا أعرف من أخذها.",
          },
          {
            en: "He walks to the kitchen and points at Luis.",
            ar: "يمشي إلى المطبخ ويشير إلى لويس.",
          },
          {
            who: "Officer",
            en: "Sir, can I look in your bag?",
            ar: "سيدي، هل يمكنني أن أنظر في حقيبتك؟",
          },
          {
            who: "Luis",
            en: "Of course. I have nothing to hide.",
            ar: "بالطبع. ليس عندي ما أخفيه.",
          },
        ],
        question: {
          en: "How much money is gone, Rick says?",
          ar: "كم المال المفقود كما يقول ريك؟",
          options: [
            { en: "Six hundred dollars", ar: "ستمئة دولار" },
            { en: "Two hundred dollars", ar: "مئتا دولار" },
            { en: "Twelve dollars", ar: "اثنا عشر دولاراً" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Ten Bills",
        titleAr: "عشر أوراق نقدية",
        lines: [
          {
            en: "The kitchen is quiet. Only the fries are making noise.",
            ar: "المطبخ هادئ. البطاطا المقلية وحدها تصدر صوتاً.",
          },
          {
            en: "The officer is wearing black gloves. He opens Luis's bag and puts his hand inside.",
            ar: "يلبس الشرطي قفازين أسودين. يفتح حقيبة لويس ويضع يده بداخلها.",
          },
          {
            en: "He takes out a clean shirt, a book for children and ten twenty-dollar bills.",
            ar: "يُخرج قميصاً نظيفاً وكتاباً للأطفال وعشر أوراق من فئة عشرين دولاراً.",
          },
          {
            who: "Luis",
            en: "That is not my money. I don't know that money!",
            ar: "هذا ليس مالي. لا أعرف هذا المال!",
          },
          { who: "Rick", en: "They all say that.", ar: "كلهم يقولون هذا." },
        ],
        question: {
          en: "What is NOT in Luis's bag?",
          ar: "ما الشيء غير الموجود في حقيبة لويس؟",
          options: [
            { en: "A gold watch", ar: "ساعة ذهبية" },
            { en: "A book", ar: "كتاب" },
            { en: "A clean shirt", ar: "قميص نظيف" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Say Something",
        titleAr: "قولي شيئاً",
        lines: [
          {
            who: "Penny",
            en: "Luis is not a thief! Grace, you know him! Say something!",
            ar: "لويس ليس لصاً! غريس، أنتِ تعرفينه! قولي شيئاً!",
          },
          {
            en: "Grace looks at the bills. Every bill has a small red dot.",
            ar: "تنظر غريس إلى الأوراق النقدية. على كل ورقة نقطة حمراء صغيرة.",
          },
          {
            en: "She thinks fast. Ten bills are here. So where are the other twenty?",
            ar: "تفكّر بسرعة. عشر أوراق هنا. إذن أين العشرون الأخرى؟",
          },
          { who: "Grace", en: "I'm going home.", ar: "أنا ذاهبة إلى البيت." },
          {
            who: "Penny",
            en: "What? Now? He gave you water! He was good to you!",
            ar: "ماذا؟ الآن؟ لقد أعطاكِ ماءً! كان لطيفاً معكِ!",
          },
        ],
        question: {
          en: "What does Grace see on every bill?",
          ar: "ماذا ترى غريس على كل ورقة نقدية؟",
          options: [
            { en: "Rick's name", ar: "اسم ريك" },
            { en: "Some ketchup", ar: "بعض الكاتشب" },
            { en: "A red dot", ar: "نقطة حمراء" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Rain",
        titleAr: "المطر",
        lines: [
          {
            en: "Grace takes off her apron and puts it on the table. She doesn't look at Penny.",
            ar: "تخلع غريس مريلتها وتضعها على الطاولة. لا تنظر إلى بيني.",
          },
          {
            en: "Luis sits in the back of the police car. He is crying.",
            ar: "يجلس لويس في الخلف في سيارة الشرطة. إنه يبكي.",
          },
          {
            en: "Grace walks away in the rain. Then she takes out her phone.",
            ar: "تمشي غريس بعيداً تحت المطر. ثم تُخرج هاتفها.",
          },
          {
            who: "Grace",
            en: "Hello, it's me. I need the black car tomorrow. And my good shoes.",
            ar: "مرحباً، هذه أنا. أحتاج السيارة السوداء غداً. وحذائي الجيد.",
          },
          { en: "She looks at her feet.", ar: "تنظر إلى قدميها." },
          {
            who: "Grace",
            en: "No. Not the shoes. Only the car.",
            ar: "لا. ليس الحذاء. السيارة فقط.",
          },
        ],
        question: {
          en: "What does Grace need tomorrow?",
          ar: "ماذا تحتاج غريس غداً؟",
          options: [
            { en: "Her good shoes", ar: "حذاءها الجيد" },
            { en: "The black car", ar: "السيارة السوداء" },
            { en: "An umbrella", ar: "مظلة" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What does Grace know, but not say?",
      ar: "ماذا تعرف غريس ولا تقوله؟",
      options: [
        { en: "Penny took the money", ar: "بيني أخذت المال" },
        { en: "Luis wants a new job", ar: "لويس يريد عملاً جديداً" },
        { en: "Most of the money is still missing", ar: "معظم المال ما زال مفقوداً" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "police",
        sentence: "There is a ___ car in front of restaurant twelve.",
        hintAr: "شرطة.",
      },
      { word: "gloves", sentence: "The officer is wearing black ___.", hintAr: "قفازات." },
      { word: "bag", sentence: "He opens Luis's ___", hintAr: "حقيبة." },
      {
        word: "table",
        sentence: "Grace takes off her apron and puts it on the ___.",
        hintAr: "طاولة.",
      },
      { word: "black", sentence: "I need the ___ car tomorrow.", hintAr: "أسود." },
    ],
  },
  {
    slug: "the-owner",
    order: 57,
    level: "A1",
    tone: "inspiring",
    icon: "heart",
    title: "The Owner",
    titleAr: "المالكة",
    summary:
      "A long black car stops at restaurant twelve. Rick puts on a new tie. The last episode.",
    summaryAr:
      "تتوقّف سيارة سوداء طويلة أمام المطعم رقم اثني عشر. يلبس ريك ربطة عنق جديدة. الحلقة الأخيرة.",
    cast: { Rick: "russ", Penny: "ash", Grace: "autumn", Luis: "david" },
    sections: [
      {
        title: "The Black Car",
        titleAr: "السيارة السوداء",
        lines: [
          {
            en: "On Sunday morning, a long black car stops in front of restaurant twelve.",
            ar: "في صباح الأحد، تتوقّف سيارة سوداء طويلة أمام المطعم رقم اثني عشر.",
          },
          {
            who: "Rick",
            en: "It's the owner! Everybody smile! Penny, smile!",
            ar: "إنها المالكة! ليبتسم الجميع! بيني، ابتسمي!",
          },
          {
            en: "The car door opens. First, they see an old, dirty shoe.",
            ar: "ينفتح باب السيارة. أولاً يرون حذاءً قديماً متّسخاً.",
          },
          {
            who: "Rick",
            en: "No, no, no. Dishwasher, you are late! Go to the kitchen!",
            ar: "لا، لا، لا. يا عاملة الصحون، أنتِ متأخرة! اذهبي إلى المطبخ!",
          },
          {
            who: "Grace",
            en: "Good morning, Rick. My name is Grace Bell. This is my restaurant.",
            ar: "صباح الخير يا ريك. اسمي غريس بيل. هذا مطعمي.",
          },
        ],
        question: {
          en: "What do they see first?",
          ar: "ماذا يرون أولاً؟",
          options: [
            { en: "An old shoe", ar: "حذاءً قديماً" },
            { en: "A new tie", ar: "ربطة عنق جديدة" },
            { en: "A big hat", ar: "قبعة كبيرة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "How Much?",
        titleAr: "كم؟",
        lines: [
          {
            en: "Penny puts her hand on her mouth. Behind Grace, Luis gets out of the car.",
            ar: "تضع بيني يدها على فمها. خلف غريس، ينزل لويس من السيارة.",
          },
          {
            who: "Grace",
            en: "Rick, how much money was missing on Friday?",
            ar: "ريك، كم المال الذي كان مفقوداً يوم الجمعة؟",
          },
          {
            who: "Rick",
            en: "Two hundred dollars. It was in his bag!",
            ar: "مئتا دولار. كانت في حقيبته!",
          },
          {
            who: "Grace",
            en: "No. I counted it on Friday night. It was six hundred.",
            ar: "لا. أنا عددته ليلة الجمعة. كان ستمئة.",
          },
          {
            en: "Rick's smile goes away. He looks at the door.",
            ar: "تختفي ابتسامة ريك. ينظر إلى الباب.",
          },
        ],
        question: {
          en: "Who gets out of the car behind Grace?",
          ar: "من ينزل من السيارة خلف غريس؟",
          options: [
            { en: "The officer", ar: "الشرطي" },
            { en: "Luis", ar: "لويس" },
            { en: "A customer", ar: "زبون" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Twenty Red Dots",
        titleAr: "عشرون نقطة حمراء",
        lines: [
          { who: "Grace", en: "Open your wallet, please.", ar: "افتح محفظتك من فضلك." },
          { who: "Rick", en: "My wallet? Why? This is my money!", ar: "محفظتي؟ لماذا؟ هذا مالي!" },
          {
            who: "Penny",
            en: "Rule number one, Rick. No questions.",
            ar: "القاعدة رقم واحد يا ريك. لا أسئلة.",
          },
          {
            en: "There are twenty bills in the wallet, and on every bill there is a small red dot.",
            ar: "في المحفظة عشرون ورقة نقدية، وعلى كل ورقة نقطة حمراء صغيرة.",
          },
          { who: "Penny", en: "That's my nail polish!", ar: "هذا طلاء أظافري!" },
          {
            en: "The police car is back. This time, it is for Rick.",
            ar: "عادت سيارة الشرطة. هذه المرة، من أجل ريك.",
          },
        ],
        question: {
          en: "What is in Rick's wallet?",
          ar: "ماذا في محفظة ريك؟",
          options: [
            { en: "Penny's letters", ar: "رسائل بيني" },
            { en: "Nothing", ar: "لا شيء" },
            { en: "Bills with red dots", ar: "أوراق نقدية عليها نقاط حمراء" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Dear Penny",
        titleAr: "عزيزتي بيني",
        lines: [
          {
            who: "Grace",
            en: "I'm sorry, Luis. I needed that wallet. Do you want to be the new manager?",
            ar: "أنا آسفة يا لويس. كنتُ أحتاج تلك المحفظة. هل تريد أن تكون المدير الجديد؟",
          },
          {
            who: "Luis",
            en: "Yes. But every night, ten burgers go to the church.",
            ar: "نعم. لكن كل ليلة، تذهب عشر قطع برغر إلى الكنيسة.",
          },
          {
            who: "Grace",
            en: "Not ten. Fifty. And they are going to be fresh.",
            ar: "ليس عشراً. خمسون. وستكون طازجة.",
          },
          {
            en: "Then she gives Penny a big envelope. There are forty answers inside.",
            ar: "ثم تعطي بيني ظرفاً كبيراً. بداخله أربعون جواباً.",
          },
          {
            en: "The first one says: \"Dear Penny, I'm sorry I'm late. You are right about everything.\"",
            ar: 'يقول الأول: "عزيزتي بيني، أنا آسفة على التأخير. أنتِ محقّة في كل شيء."',
          },
          {
            en: "Now Grace washes dishes in restaurant twelve every Monday. She still breaks the plates.",
            ar: "والآن تغسل غريس الصحون في المطعم رقم اثني عشر كل اثنين. وما زالت تكسر الصحون.",
          },
        ],
        question: {
          en: "What is in Penny's envelope?",
          ar: "ماذا في ظرف بيني؟",
          options: [
            { en: "Four hundred dollars", ar: "أربعمئة دولار" },
            { en: "Forty answers", ar: "أربعون جواباً" },
            { en: "A photo of Grace", ar: "صورة لغريس" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does Grace learn in restaurant twelve?",
      ar: "ماذا تتعلّم غريس في المطعم رقم اثني عشر؟",
      options: [
        { en: "An owner must see and listen", ar: "على المالك أن يرى ويستمع" },
        { en: "Washing dishes is easy", ar: "غسل الصحون سهل" },
        { en: "Waitresses need better shoes", ar: "تحتاج النادلات إلى أحذية أفضل" },
      ],
      answer: 0,
    },
    words: [
      { word: "dirty", sentence: "they see an old, ___ shoe.", hintAr: "متّسخ." },
      { word: "restaurant", sentence: "This is my ___.", hintAr: "مطعم." },
      { word: "wallet", sentence: "Open your ___, please.", hintAr: "محفظة." },
      { word: "fresh", sentence: "they are going to be ___.", hintAr: "طازج." },
      { word: "right", sentence: "You are ___ about everything.", hintAr: "محقّ." },
    ],
  },
];

export const RESTAURANT_TWELVE_EXAMS: Record<string, PassageExamSeed> = {
  "the-old-shoes": [
    q(
      "How many restaurants does Grace have?",
      "كم مطعماً عند غريس؟",
      1,
      ["Twelve", "اثنا عشر"],
      ["Thirty", "ثلاثون"],
      ["Sixty-two", "اثنان وستون"],
    ),
    tf("The apron is clean and new.", "المريلة نظيفة وجديدة.", false),
    q(
      "Who is nice to Grace in the kitchen?",
      "من لطيف مع غريس في المطبخ؟",
      0,
      ["Luis", "لويس"],
      ["Rick", "ريك"],
      ["A customer", "زبون"],
    ),
    tf("Grace breaks some plates on her first day.", "تكسر غريس بعض الصحون في يومها الأول.", true),
    q(
      "What does Penny do in the restaurant?",
      "ماذا تعمل بيني في المطعم؟",
      2,
      ["She is the cook", "هي الطبّاخة"],
      ["She is the owner", "هي المالكة"],
      ["She is a waitress", "هي نادلة"],
    ),
  ],
  "ten-burgers": [
    q(
      "How many burgers are in the bag?",
      "كم قطعة برغر في الحقيبة؟",
      0,
      ["Ten", "عشر"],
      ["Three", "ثلاث"],
      ["Eight", "ثمانٍ"],
    ),
    tf("Grace hides behind a car.", "تختبئ غريس خلف سيارة.", false),
    q(
      "What does Rick say is missing?",
      "ماذا يقول ريك إنه مفقود؟",
      2,
      ["Ten burgers", "عشر قطع برغر"],
      ["His gold watch", "ساعته الذهبية"],
      ["Two hundred dollars", "مئتا دولار"],
    ),
    tf("Penny thinks Luis is the thief.", "تظن بيني أن لويس هو اللص.", false),
    q(
      "How are the burgers?",
      "كيف حال البرغر؟",
      1,
      ["Very cold", "بارد جداً"],
      ["Still warm", "ما زال دافئاً"],
      ["Very small", "صغير جداً"],
    ),
  ],
  "the-glass-jar": [
    q(
      "How old is Penny?",
      "كم عمر بيني؟",
      2,
      ["Twenty-nine", "تسعة وعشرون"],
      ["Forty", "أربعون"],
      ["Nineteen", "تسعة عشر"],
    ),
    tf("The customers don't like Penny.", "الزبائن لا يحبون بيني.", false),
    q(
      "What is wrong with Penny's shoes?",
      "ما المشكلة في حذاء بيني؟",
      1,
      ["They are too big", "كبير جداً"],
      ["They have holes", "فيه ثقوب"],
      ["They are wet", "مبلّل"],
    ),
    tf("Penny has written forty letters.", "كتبت بيني أربعين رسالة.", true),
    q(
      "What do Grace and Penny eat on the steps?",
      "ماذا تأكل غريس وبيني على الدرج؟",
      0,
      ["Cold fries", "بطاطا مقلية باردة"],
      ["Hot burgers", "برغر ساخناً"],
      ["Cake", "كعكاً"],
    ),
  ],
  "forty-letters": [
    q(
      "What time does Rick go home?",
      "متى يذهب ريك إلى البيت؟",
      1,
      ["At ten", "في العاشرة"],
      ["At eleven", "في الحادية عشرة"],
      ["At four", "في الرابعة"],
    ),
    tf("Rick's office has a big sofa.", "في مكتب ريك أريكة كبيرة.", true),
    q(
      "Whose name is on every letter?",
      "اسم من على كل رسالة؟",
      0,
      ["Grace Bell's", "غريس بيل"],
      ["Rick's", "ريك"],
      ["Luis's", "لويس"],
    ),
    tf("Grace reads only one letter.", "تقرأ غريس رسالة واحدة فقط.", false),
    q(
      "What does Luis do when Grace is in the office?",
      "ماذا يفعل لويس عندما تكون غريس في المكتب؟",
      2,
      ["He cooks", "يطبخ"],
      ["He sleeps on the sofa", "ينام على الأريكة"],
      ["He watches the street", "يراقب الشارع"],
    ),
  ],
  "the-red-dots": [
    q(
      "What color is the nail polish?",
      "ما لون طلاء الأظافر؟",
      2,
      ["Gold", "ذهبي"],
      ["White", "أبيض"],
      ["Red", "أحمر"],
    ),
    tf("Grace tells Rick that she is the owner.", "تخبر غريس ريك أنها المالكة.", false),
    q(
      "How much money does Grace count?",
      "كم المال الذي تعدّه غريس؟",
      0,
      ["Six hundred dollars", "ستمئة دولار"],
      ["Two hundred dollars", "مئتا دولار"],
      ["Twenty dollars", "عشرون دولاراً"],
    ),
    tf("Rick washes the dishes and sings.", "يغسل ريك الصحون ويغنّي.", true),
    q(
      "When does somebody come to the back door?",
      "متى يأتي شخص إلى الباب الخلفي؟",
      1,
      ["At ten in the morning", "في العاشرة صباحاً"],
      ["At midnight", "عند منتصف الليل"],
      ["At lunch", "وقت الغداء"],
    ),
  ],
  "the-police-car": [
    q(
      "What day is it?",
      "ما اليوم؟",
      0,
      ["Saturday", "السبت"],
      ["Monday", "الاثنين"],
      ["Friday", "الجمعة"],
    ),
    tf(
      "Luis doesn't want the officer to look in his bag.",
      "لا يريد لويس أن ينظر الشرطي في حقيبته.",
      false,
    ),
    q(
      "How many bills are in the bag?",
      "كم ورقة نقدية في الحقيبة؟",
      1,
      ["Two", "اثنتان"],
      ["Ten", "عشر"],
      ["Thirty", "ثلاثون"],
    ),
    tf("Penny is angry with Grace.", "بيني غاضبة من غريس.", true),
    q(
      "What is the weather like when Grace leaves?",
      "كيف الطقس عندما تغادر غريس؟",
      2,
      ["It is sunny", "مشمس"],
      ["It is snowing", "مثلج"],
      ["It is raining", "ماطر"],
    ),
  ],
  "the-owner": [
    q(
      "What day does the black car come?",
      "في أي يوم تأتي السيارة السوداء؟",
      1,
      ["On Friday", "يوم الجمعة"],
      ["On Sunday", "يوم الأحد"],
      ["On Monday", "يوم الاثنين"],
    ),
    tf("Luis is the new manager.", "لويس هو المدير الجديد.", true),
    q(
      "How many burgers go to the church now?",
      "كم قطعة برغر تذهب إلى الكنيسة الآن؟",
      2,
      ["Ten", "عشر"],
      ["Twenty", "عشرون"],
      ["Fifty", "خمسون"],
    ),
    tf("Grace never washes dishes again.", "لا تغسل غريس الصحون مرة أخرى أبداً.", false),
    q(
      "How does Penny know the red color?",
      "كيف تعرف بيني اللون الأحمر؟",
      0,
      ["It is her nail polish", "إنه طلاء أظافرها"],
      ["It is Rick's tie", "إنه لون ربطة عنق ريك"],
      ["It is ketchup", "إنه كاتشب"],
    ),
  ],
};
