import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fifth A2 series: "Who Killed the Cake?", seven episodes about a baking contest and the person who ruins the cakes (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const KILLED_THE_CAKE_EPISODES: PassageSeed[] = [
  {
    slug: "salt",
    order: 44,
    level: "A2",
    tone: "funny",
    icon: "camera",
    title: "Salt",
    titleAr: "ملح",
    summary:
      "Six bakers, one big white tent and ten million people watching at home. Then the judge bites into a lemon cake.",
    summaryAr:
      "ستة خبّازين وخيمة بيضاء كبيرة وعشرة ملايين شخص يشاهدون من بيوتهم. ثم يأخذ الحكم قضمة من كعكة ليمون.",
    cast: {
      Hazel: "ash",
      Vince: "calm-male",
      "Mr. Marsh": "david",
      Dolores: "autumn",
      Bianca: "zara",
    },
    sections: [
      {
        title: "The Big White Tent",
        titleAr: "الخيمة البيضاء الكبيرة",
        lines: [
          {
            en: "Hazel had the smallest job on the biggest baking show on television.",
            ar: "كان لدى هيزل أصغر وظيفة في أكبر برنامج خبز على التلفاز.",
          },
          {
            en: "Every morning, she filled forty jars and wrote a label for each one.",
            ar: "كل صباح، كانت تملأ أربعين مرطباناً وتكتب ملصقاً لكل واحد.",
          },
          {
            en: 'The show was called "The Golden Spoon", and it was fifty years old.',
            ar: 'كان البرنامج يُدعى "الملعقة الذهبية"، وعمره خمسون عاماً.',
          },
          {
            who: "Vince",
            en: "Good evening! Six bakers, seven days, and a prize of fifty thousand dollars!",
            ar: "مساء الخير! ستة خبّازين وسبعة أيام وجائزة قدرها خمسون ألف دولار!",
          },
          {
            en: "Vince was the host. He had perfect hair and never ate cake.",
            ar: "كان فينس مقدّم البرنامج. شعره مثالي ولا يأكل الكعك أبداً.",
          },
        ],
        question: {
          en: "What did Hazel do every morning?",
          ar: "ماذا كانت هيزل تفعل كل صباح؟",
          options: [
            { en: "She tasted all the cakes", ar: "تتذوّق كل الكعكات" },
            { en: "She filled jars and wrote labels", ar: "تملأ المرطبانات وتكتب الملصقات" },
            { en: "She did Vince's hair", ar: "تصفّف شعر فينس" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Two Cakes",
        titleAr: "كعكتان",
        lines: [
          {
            en: "The judge, Mr. Marsh, was seventy-one and wore white gloves.",
            ar: "كان الحكم، السيد مارش، في الحادية والسبعين ويلبس قفازين أبيضين.",
          },
          {
            en: "First, he tried a strawberry cake. A woman called Bianca made it.",
            ar: "أولاً، جرّب كعكة فراولة. صنعتها امرأة تُدعى بيانكا.",
          },
          {
            who: "Mr. Marsh",
            en: "Light, sweet and very modern. Wonderful.",
            ar: "خفيفة وحلوة وعصرية جداً. رائعة.",
          },
          { who: "Bianca", en: "I know. Thank you.", ar: "أعرف. شكراً لك." },
          {
            en: "Next came Dolores. She was seventy, the oldest baker in the tent.",
            ar: "بعدها جاءت دولوريس. كانت في السبعين، أكبر الخبّازين سناً في الخيمة.",
          },
          {
            who: "Dolores",
            en: "It's only a lemon cake, but I've made it for fifty years.",
            ar: "إنها مجرد كعكة ليمون، لكنني أصنعها منذ خمسين عاماً.",
          },
        ],
        question: {
          en: "What did Bianca make?",
          ar: "ماذا صنعت بيانكا؟",
          options: [
            { en: "A strawberry cake", ar: "كعكة فراولة" },
            { en: "A lemon cake", ar: "كعكة ليمون" },
            { en: "A chocolate cake", ar: "كعكة شوكولاتة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "One Bite",
        titleAr: "قضمة واحدة",
        lines: [
          {
            en: "Mr. Marsh took a big bite of the lemon cake. He closed his eyes and smiled.",
            ar: "أخذ السيد مارش قضمة كبيرة من كعكة الليمون. أغمض عينيه وابتسم.",
          },
          { who: "Mr. Marsh", en: "Delicious.", ar: "لذيذة." },
          { en: "Then he touched his ear, and his face changed.", ar: "ثم لمس أذنه، وتغيّر وجهه." },
          { who: "Mr. Marsh", en: "This cake is full of salt!", ar: "هذه الكعكة مليئة بالملح!" },
          {
            who: "Dolores",
            en: 'That\'s impossible. I used the jar on my table. It says "sugar".',
            ar: 'هذا مستحيل. استعملتُ المرطبان الذي على طاولتي. مكتوب عليه "سكر".',
          },
          {
            en: "Dolores started to cry, and all the cameras moved closer.",
            ar: "بدأت دولوريس تبكي، واقتربت كل الكاميرات أكثر.",
          },
        ],
        question: {
          en: "What did Mr. Marsh do before he talked about the salt?",
          ar: "ماذا فعل السيد مارش قبل أن يتكلّم عن الملح؟",
          options: [
            { en: "He drank some water", ar: "شرب بعض الماء" },
            { en: "He took off his gloves", ar: "خلع قفازيه" },
            { en: "He touched his ear", ar: "لمس أذنه" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Label",
        titleAr: "الملصق",
        lines: [
          {
            en: "After the show, Vince put a finger in the jar and tasted it.",
            ar: "بعد البرنامج، وضع فينس إصبعه في المرطبان وتذوّقه.",
          },
          {
            who: "Vince",
            en: "Salt. And whose handwriting is this on the label?",
            ar: "ملح. ولمن خط اليد هذا على الملصق؟",
          },
          {
            who: "Hazel",
            en: "It's mine. But I put sugar in that jar!",
            ar: "إنه خطي. لكنني وضعتُ سكراً في ذلك المرطبان!",
          },
          {
            who: "Vince",
            en: "Then find out who changed it. You have until Sunday, or you're fired.",
            ar: "إذن اكتشفي من غيّره. لديكِ حتى يوم الأحد، وإلا فأنتِ مطرودة.",
          },
          {
            en: "That night, Hazel wrote six names on a piece of paper. One of them killed a cake.",
            ar: "في تلك الليلة، كتبت هيزل ستة أسماء على ورقة. واحد منهم قتل كعكة.",
          },
        ],
        question: {
          en: "What will happen if Hazel finds nothing by Sunday?",
          ar: "ماذا سيحدث إذا لم تجد هيزل شيئاً حتى الأحد؟",
          options: [
            { en: "Dolores will go home", ar: "ستذهب دولوريس إلى بيتها" },
            { en: "She will lose her job", ar: "ستفقد عملها" },
            { en: "The show will stop", ar: "سيتوقّف البرنامج" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why is Hazel in trouble?",
      ar: "لماذا هيزل في مشكلة؟",
      options: [
        {
          en: 'Her label said "sugar", but the jar had salt in it',
          ar: 'ملصقها يقول "سكر"، لكن المرطبان فيه ملح',
        },
        { en: "She ate Bianca's cake", ar: "أكلت كعكة بيانكا" },
        { en: "She cried in front of the cameras", ar: "بكت أمام الكاميرات" },
      ],
      answer: 0,
    },
    words: [
      { word: "tent", sentence: "the oldest baker in the ___.", hintAr: "خيمة." },
      { word: "label", sentence: "wrote a ___ for each one.", hintAr: "ملصق." },
      { word: "prize", sentence: "a ___ of fifty thousand dollars!", hintAr: "جائزة." },
      { word: "salt", sentence: "This cake is full of ___!", hintAr: "ملح." },
      { word: "sugar", sentence: "But I put ___ in that jar!", hintAr: "سكر." },
    ],
  },
  {
    slug: "the-cold-oven",
    order: 45,
    level: "A2",
    tone: "funny",
    icon: "pizza",
    title: "The Cold Oven",
    titleAr: "الفرن البارد",
    summary: "Hazel thinks Bianca did it. Then something terrible happens to Bianca's cake too.",
    summaryAr: "تظن هيزل أن بيانكا هي الفاعلة. ثم يحدث شيء فظيع لكعكة بيانكا أيضاً.",
    cast: { Hazel: "ash", Gus: "russ", Bianca: "zara", Vince: "calm-male" },
    sections: [
      {
        title: "Flat",
        titleAr: "مسطّحة",
        lines: [
          {
            en: "On the second day, everybody made a chocolate cake. Hazel watched Bianca all morning.",
            ar: "في اليوم الثاني، صنع الجميع كعكة شوكولاتة. راقبت هيزل بيانكا طوال الصباح.",
          },
          {
            en: "Bianca wanted to win more than anyone, so she was number one on Hazel's list.",
            ar: "كانت بيانكا تريد الفوز أكثر من الجميع، لذلك كانت رقم واحد في قائمة هيزل.",
          },
          {
            en: "At noon, Bianca opened her oven and screamed.",
            ar: "عند الظهر، فتحت بيانكا فرنها وصرخت.",
          },
          {
            en: "Her cake was flat and wet, like an old chocolate shoe.",
            ar: "كانت كعكتها مسطّحة ومبلّلة، مثل حذاء شوكولاتة قديم.",
          },
          {
            who: "Bianca",
            en: "It's cold! Somebody turned off my oven!",
            ar: "إنه بارد! أطفأ أحد ما فرني!",
          },
        ],
        question: {
          en: "How did Bianca's cake look?",
          ar: "كيف بدت كعكة بيانكا؟",
          options: [
            { en: "Tall and light", ar: "عالية وخفيفة" },
            { en: "Black and burnt", ar: "سوداء ومحترقة" },
            { en: "Flat and wet", ar: "مسطّحة ومبلّلة" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Another Chance",
        titleAr: "فرصة أخرى",
        lines: [
          {
            en: "Vince ran to her with a camera behind him. He almost looked happy.",
            ar: "ركض فينس إليها وخلفه كاميرا. كان يبدو سعيداً تقريباً.",
          },
          {
            who: "Vince",
            en: "First salt, and now this! Who is the cake killer? Don't go away!",
            ar: "أولاً الملح، والآن هذا! من قاتل الكعك؟ لا تذهبوا بعيداً!",
          },
          {
            en: "He gave Bianca another chance. She could bake again in the evening.",
            ar: "أعطى بيانكا فرصة أخرى. كان بإمكانها أن تخبز من جديد في المساء.",
          },
          { en: "Bianca dried her eyes very quickly.", ar: "مسحت بيانكا دموعها بسرعة كبيرة." },
          {
            en: "Hazel crossed out a name on her list. Now she had five.",
            ar: "شطبت هيزل اسماً من قائمتها. والآن بقي عندها خمسة.",
          },
        ],
        question: {
          en: "What did Vince give Bianca?",
          ar: "ماذا أعطى فينس بيانكا؟",
          options: [
            { en: "Another chance to bake", ar: "فرصة أخرى للخبز" },
            { en: "A new oven", ar: "فرناً جديداً" },
            { en: "Some money", ar: "بعض المال" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Man Behind the Camera",
        titleAr: "الرجل خلف الكاميرا",
        lines: [
          {
            en: "Gus was the oldest cameraman on the show. He was slow, kind and always hungry.",
            ar: "كان غاس أقدم مصوّر في البرنامج. كان بطيئاً وطيّباً وجائعاً دائماً.",
          },
          {
            who: "Gus",
            en: "My camera was on all morning. It saw every oven.",
            ar: "كانت كاميرتي تعمل طوال الصباح. رأت كل الأفران.",
          },
          { who: "Hazel", en: "Can we watch the film?", ar: "هل يمكننا أن نشاهد الفيلم؟" },
          {
            who: "Gus",
            en: "Not for free. I'd like a piece of cake. Without salt.",
            ar: "ليس مجاناً. أريد قطعة كعك. من دون ملح.",
          },
          {
            en: "So that night, they sat in his little van with a big cake and a small screen.",
            ar: "لذلك جلسا في تلك الليلة في سيارته الصغيرة مع كعكة كبيرة وشاشة صغيرة.",
          },
        ],
        question: {
          en: "What did Gus want for his help?",
          ar: "ماذا أراد غاس مقابل مساعدته؟",
          options: [
            { en: "A new camera", ar: "كاميرا جديدة" },
            { en: "A piece of cake", ar: "قطعة كعك" },
            { en: "Fifty dollars", ar: "خمسين دولاراً" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Hand",
        titleAr: "اليد",
        lines: [
          {
            en: "For an hour, nothing happened. Gus ate half of the cake.",
            ar: "لمدة ساعة، لم يحدث شيء. أكل غاس نصف الكعكة.",
          },
          {
            en: "Then, at 10:42, somebody walked past Bianca's oven.",
            ar: "ثم في الساعة 10:42، مرّ شخص بجانب فرن بيانكا.",
          },
          {
            who: "Hazel",
            en: "Stop! Go back! Look at that hand!",
            ar: "توقّف! ارجع! انظر إلى تلك اليد!",
          },
          {
            en: "They couldn't see a face. They only saw a hand, and it turned the button to zero.",
            ar: "لم يستطيعا أن يريا وجهاً. رأيا يداً فقط، وقد أدارت الزر إلى الصفر.",
          },
          {
            en: "The hand was wearing a white glove, and there was something red on one finger.",
            ar: "كانت اليد تلبس قفازاً أبيض، وعلى إصبع واحد شيء أحمر.",
          },
        ],
        question: {
          en: "What could they NOT see in the film?",
          ar: "ما الذي لم يستطيعا رؤيته في الفيلم؟",
          options: [
            { en: "A hand", ar: "يداً" },
            { en: "A white glove", ar: "قفازاً أبيض" },
            { en: "A face", ar: "وجهاً" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What do Hazel and Gus know now?",
      ar: "ماذا يعرف هيزل وغاس الآن؟",
      options: [
        { en: "Bianca's oven was old", ar: "فرن بيانكا كان قديماً" },
        { en: "Somebody with a white glove turned off the oven", ar: "شخص بقفاز أبيض أطفأ الفرن" },
        { en: "Vince baked a cake in secret", ar: "خبز فينس كعكة سراً" },
      ],
      answer: 1,
    },
    words: [
      { word: "chocolate", sentence: "everybody made a ___ cake.", hintAr: "شوكولاتة." },
      { word: "oven", sentence: "Somebody turned off my ___!", hintAr: "فرن." },
      { word: "noon", sentence: "At ___, Bianca opened her oven", hintAr: "الظهر." },
      { word: "half", sentence: "Gus ate ___ of the cake.", hintAr: "نصف." },
      { word: "button", sentence: "it turned the ___ to zero.", hintAr: "زر." },
    ],
  },
  {
    slug: "white-gloves",
    order: 46,
    level: "A2",
    tone: "funny",
    icon: "camera",
    title: "White Gloves",
    titleAr: "القفازان الأبيضان",
    summary:
      "Hazel and Gus follow the judge to his car. What he eats there is the strangest thing they have ever seen.",
    summaryAr: "تتبع هيزل وغاس الحكم إلى سيارته. وما يأكله هناك أغرب شيء رأياه في حياتهما.",
    cast: { Hazel: "ash", Gus: "russ", "Mr. Marsh": "david" },
    sections: [
      {
        title: "After Dark",
        titleAr: "بعد حلول الظلام",
        lines: [
          {
            en: "Only the judge wore white gloves in the tent. Everybody knew that.",
            ar: "الحكم وحده كان يلبس قفازين أبيضين في الخيمة. الجميع يعرف ذلك.",
          },
          {
            who: "Gus",
            en: "He's been the judge for twenty years. Why would he hurt a cake?",
            ar: "إنه الحكم منذ عشرين عاماً. لماذا يؤذي كعكة؟",
          },
          {
            who: "Hazel",
            en: "I don't know. But every night he sits alone in his car.",
            ar: "لا أعرف. لكنه يجلس كل ليلة وحده في سيارته.",
          },
          {
            en: "On Wednesday night, they hid behind some trees near the parking lot.",
            ar: "في ليلة الأربعاء، اختبآ خلف بعض الأشجار قرب موقف السيارات.",
          },
          {
            en: "Mr. Marsh got into his old green car and turned on a small light.",
            ar: "ركب السيد مارش سيارته الخضراء القديمة وأضاء مصباحاً صغيراً.",
          },
        ],
        question: {
          en: "Where did Hazel and Gus hide?",
          ar: "أين اختبأت هيزل وغاس؟",
          options: [
            { en: "In the green car", ar: "في السيارة الخضراء" },
            { en: "Behind some trees", ar: "خلف بعض الأشجار" },
            { en: "Under a table", ar: "تحت طاولة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Dinner",
        titleAr: "العشاء",
        lines: [
          {
            en: "He took something round and white out of his pocket. He took off its skin and bit into it.",
            ar: "أخرج من جيبه شيئاً مستديراً أبيض. نزع قشرته وعضّه.",
          },
          { who: "Gus", en: "Is that an apple?", ar: "هل هذه تفاحة؟" },
          { who: "Hazel", en: "No, Gus. It's an onion.", ar: "لا يا غاس. إنها بصلة." },
          {
            en: "He ate the whole onion like an apple, and his eyes stayed dry.",
            ar: "أكل البصلة كلها كأنها تفاحة، وبقيت عيناه جافتين.",
          },
          {
            en: "After that, he drank a small bottle of hot sauce.",
            ar: "بعد ذلك، شرب زجاجة صغيرة من الصلصة الحارّة.",
          },
          { who: "Gus", en: "I need to sit down.", ar: "أحتاج أن أجلس." },
        ],
        question: {
          en: "What was strange about Mr. Marsh's dinner?",
          ar: "ما الغريب في عشاء السيد مارش؟",
          options: [
            { en: "He ate an onion like an apple", ar: "أكل بصلة كأنها تفاحة" },
            { en: "He ate three cakes", ar: "أكل ثلاث كعكات" },
            { en: "He ate with his gloves on", ar: "أكل وهو يلبس قفازيه" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Two Years",
        titleAr: "سنتان",
        lines: [
          {
            en: "Hazel walked to the car and knocked on the window.",
            ar: "مشت هيزل إلى السيارة وطرقت النافذة.",
          },
          {
            who: "Hazel",
            en: "You can't taste anything, can you?",
            ar: "أنت لا تستطيع أن تتذوّق شيئاً، أليس كذلك؟",
          },
          {
            en: "The old man looked at the onion, then at her. His shoulders fell.",
            ar: "نظر العجوز إلى البصلة ثم إليها. وهبط كتفاه.",
          },
          {
            who: "Mr. Marsh",
            en: "I got sick two years ago. When I got better, my tongue was dead.",
            ar: "مرضتُ قبل سنتين. وعندما تعافيتُ، كان لساني قد مات.",
          },
          {
            who: "Mr. Marsh",
            en: "Lemon, chocolate, onion. For me, everything is paper.",
            ar: "ليمون، شوكولاتة، بصل. كل شيء بالنسبة لي ورق.",
          },
          {
            who: "Mr. Marsh",
            en: "Please don't tell anybody. This job is all I have.",
            ar: "أرجوكما لا تخبرا أحداً. هذا العمل كل ما أملك.",
          },
        ],
        question: {
          en: "What happened to Mr. Marsh two years ago?",
          ar: "ماذا حدث للسيد مارش قبل سنتين؟",
          options: [
            { en: "He lost his gloves", ar: "فقد قفازيه" },
            { en: "He bought a green car", ar: "اشترى سيارة خضراء" },
            { en: "He got sick and couldn't taste food", ar: "مرض ولم يعد يتذوّق الطعام" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Clean Gloves",
        titleAr: "قفازان نظيفان",
        lines: [
          {
            who: "Gus",
            en: "And Bianca's oven? Was that your glove?",
            ar: "وفرن بيانكا؟ هل كان ذلك قفازك؟",
          },
          {
            en: "Mr. Marsh showed them his gloves. They were thin and perfectly clean.",
            ar: "أراهما السيد مارش قفازيه. كانا رقيقين ونظيفين تماماً.",
          },
          {
            en: "The glove in the film was thick, with a red spot. It wasn't his.",
            ar: "القفاز في الفيلم كان سميكاً وعليه بقعة حمراء. لم يكن له.",
          },
          {
            who: "Hazel",
            en: "Wait. If you can't taste, how did you know about the salt?",
            ar: "انتظر. إذا كنتَ لا تتذوّق، فكيف عرفتَ بالملح؟",
          },
          {
            en: "Slowly, Mr. Marsh put his hand to his ear and took out something very small.",
            ar: "ببطء، وضع السيد مارش يده على أذنه وأخرج شيئاً صغيراً جداً.",
          },
          {
            who: "Mr. Marsh",
            en: "Somebody tells me what to say.",
            ar: "هناك من يخبرني ماذا أقول.",
          },
        ],
        question: {
          en: "Why was the glove in the film not Mr. Marsh's?",
          ar: "لماذا لم يكن القفاز في الفيلم للسيد مارش؟",
          options: [
            { en: "It was too small", ar: "كان صغيراً جداً" },
            { en: "It was thick and had a red spot", ar: "كان سميكاً وعليه بقعة حمراء" },
            { en: "It was green", ar: "كان أخضر" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What is Mr. Marsh's big secret?",
      ar: "ما السر الكبير للسيد مارش؟",
      options: [
        {
          en: "He judges cakes, but he can't taste them",
          ar: "يحكم على الكعك، لكنه لا يستطيع تذوّقه",
        },
        { en: "He put salt in the sugar jar", ar: "وضع ملحاً في مرطبان السكر" },
        { en: "He wants to leave the show", ar: "يريد أن يترك البرنامج" },
      ],
      answer: 0,
    },
    words: [
      { word: "judge", sentence: "Only the ___ wore white gloves in the tent.", hintAr: "حكم." },
      { word: "onion", sentence: "He ate the whole ___ like an apple", hintAr: "بصلة." },
      { word: "sauce", sentence: "he drank a small bottle of hot ___.", hintAr: "صلصة." },
      { word: "taste", sentence: "You can't ___ anything, can you?", hintAr: "يتذوّق." },
      { word: "tongue", sentence: "my ___ was dead.", hintAr: "لسان." },
    ],
  },
  {
    slug: "the-voice-in-his-ear",
    order: 47,
    level: "A2",
    tone: "serious",
    icon: "music",
    title: "The Voice in His Ear",
    titleAr: "الصوت في أذنه",
    summary:
      "Hazel puts the tiny earphone in her own ear and listens. She knows that voice. The whole country knows it.",
    summaryAr: "تضع هيزل السماعة الصغيرة في أذنها وتستمع. إنها تعرف ذلك الصوت. البلد كله يعرفه.",
    cast: { Hazel: "ash", Vince: "calm-male", Gus: "russ", Bianca: "zara" },
    sections: [
      {
        title: "Testing, Testing",
        titleAr: "تجربة، تجربة",
        lines: [
          {
            en: "The next morning, Mr. Marsh lent Hazel his earphone. She put it in and walked around the tent.",
            ar: "في الصباح التالي، أعار السيد مارش سماعته لهيزل. وضعتها ومشت حول الخيمة.",
          },
          {
            who: "Vince",
            en: "Good morning, old man. Today, we don't like the carrot cake. Say it's dry.",
            ar: "صباح الخير أيها العجوز. اليوم لا تعجبنا كعكة الجزر. قل إنها جافة.",
          },
          {
            en: "It was the host, and he was standing just outside with a tiny microphone.",
            ar: "كان المقدّم، وكان يقف في الخارج مباشرة مع ميكروفون صغير جداً.",
          },
          {
            who: "Hazel",
            en: "Good morning, Vince. I'm not the old man.",
            ar: "صباح الخير يا فينس. أنا لستُ العجوز.",
          },
          {
            en: "For the first time, a hair on Vince's head was not in its place.",
            ar: "لأول مرة، كانت شعرة في رأس فينس في غير مكانها.",
          },
        ],
        question: {
          en: "What did Vince want the judge to say?",
          ar: "ماذا أراد فينس أن يقول الحكم؟",
          options: [
            { en: "The carrot cake is dry", ar: "كعكة الجزر جافة" },
            { en: "The lemon cake is salty", ar: "كعكة الليمون مالحة" },
            { en: "Bianca must go home", ar: "على بيانكا أن تذهب إلى بيتها" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "People Watch Tears",
        titleAr: "الناس يشاهدون الدموع",
        lines: [
          { who: "Hazel", en: "So you choose who wins!", ar: "إذن أنت من يختار الفائز!" },
          {
            who: "Vince",
            en: "Of course. Two years ago, nobody was watching us anymore.",
            ar: "بالطبع. قبل سنتين، لم يعد أحد يشاهدنا.",
          },
          {
            who: "Vince",
            en: "People don't watch cake, Hazel. They watch tears.",
            ar: "الناس لا يشاهدون الكعك يا هيزل. إنهم يشاهدون الدموع.",
          },
          {
            who: "Vince",
            en: "When Dolores cried, the audience went from ten million to twelve.",
            ar: "عندما بكت دولوريس، ارتفع عدد الجمهور من عشرة ملايين إلى اثني عشر.",
          },
          {
            who: "Hazel",
            en: "Did you put the salt in her jar?",
            ar: "هل وضعتَ الملح في مرطبانها؟",
          },
        ],
        question: {
          en: "Why did Vince like Dolores's tears?",
          ar: "لماذا أعجبت فينس دموع دولوريس؟",
          options: [
            { en: "She was a bad baker", ar: "كانت خبّازة سيئة" },
            { en: "They were not real", ar: "لم تكن حقيقية" },
            { en: "More people watched the show", ar: "شاهد البرنامج عدد أكبر من الناس" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Two Hands",
        titleAr: "يدان",
        lines: [
          {
            who: "Vince",
            en: "No! I use problems. I don't make them.",
            ar: "لا! أنا أستغلّ المشاكل. لا أصنعها.",
          },
          {
            en: "Gus checked his films again. At 10:42 on Tuesday, Vince was live on television.",
            ar: "راجع غاس أفلامه من جديد. في الساعة 10:42 يوم الثلاثاء، كان فينس على الهواء مباشرة.",
          },
          {
            en: "He was holding a cake in each hand, and he wasn't wearing gloves.",
            ar: "كان يحمل كعكة في كل يد، ولم يكن يلبس قفازات.",
          },
          {
            who: "Gus",
            en: "He's a terrible man, but he isn't our cake killer.",
            ar: "إنه رجل فظيع، لكنه ليس قاتل الكعك الذي نبحث عنه.",
          },
          {
            en: "Hazel looked at her list. She was running out of names.",
            ar: "نظرت هيزل إلى قائمتها. كانت الأسماء تنفد.",
          },
        ],
        question: {
          en: "How did Gus know Vince didn't turn off the oven?",
          ar: "كيف عرف غاس أن فينس لم يطفئ الفرن؟",
          options: [
            { en: "Vince was at home", ar: "كان فينس في بيته" },
            {
              en: "Vince was live on television at that time",
              ar: "كان فينس على الهواء في ذلك الوقت",
            },
            { en: "Vince's gloves were clean", ar: "كان قفازا فينس نظيفين" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "No Cream",
        titleAr: "لا كريمة",
        lines: [
          {
            en: "At that moment, somebody screamed in the kitchen.",
            ar: "في تلك اللحظة، صرخ أحد في المطبخ.",
          },
          { who: "Bianca", en: "Help! All the cream is gone!", ar: "النجدة! اختفت كل الكريمة!" },
          {
            en: "The fridge was open. Twenty bottles were empty, and the floor was white with flour.",
            ar: "كانت الثلاجة مفتوحة. عشرون زجاجة فارغة، والأرض بيضاء من الطحين.",
          },
          {
            en: "Hazel got down on her knees. In the flour, there were footprints.",
            ar: "نزلت هيزل على ركبتيها. في الطحين كانت هناك آثار أقدام.",
          },
          {
            en: "They were as small as a baby's hands, and they went under the stage.",
            ar: "كانت صغيرة كيدي طفل رضيع، وكانت تتّجه تحت المسرح.",
          },
        ],
        question: {
          en: "What did Hazel find in the flour?",
          ar: "ماذا وجدت هيزل في الطحين؟",
          options: [
            { en: "Very small footprints", ar: "آثار أقدام صغيرة جداً" },
            { en: "A white glove", ar: "قفازاً أبيض" },
            { en: "A baby", ar: "طفلاً رضيعاً" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What do we learn about Vince?",
      ar: "ماذا نعرف عن فينس؟",
      options: [
        { en: "He killed Dolores's cake", ar: "قتل كعكة دولوريس" },
        { en: "He can't taste anything", ar: "لا يستطيع أن يتذوّق شيئاً" },
        {
          en: "He tells the judge what to say, but he didn't touch the cakes",
          ar: "يخبر الحكم ماذا يقول، لكنه لم يلمس الكعك",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "earphone", sentence: "Mr. Marsh lent Hazel his ___.", hintAr: "سماعة أذن." },
      { word: "tears", sentence: "They watch ___.", hintAr: "دموع." },
      {
        word: "audience",
        sentence: "the ___ went from ten million to twelve.",
        hintAr: "جمهور، مشاهدون.",
      },
      { word: "cream", sentence: "All the ___ is gone!", hintAr: "كريمة." },
      { word: "flour", sentence: "the floor was white with ___.", hintAr: "طحين." },
    ],
  },
  {
    slug: "small-feet",
    order: 48,
    level: "A2",
    tone: "funny",
    icon: "cat",
    title: "Small Feet",
    titleAr: "أقدام صغيرة",
    summary:
      "The cream thief lives under the stage, and it has very bad manners. It also has something that belongs to Dolores.",
    summaryAr: "لص الكريمة يعيش تحت المسرح، وأخلاقه سيئة جداً. وعنده أيضاً شيء يخص دولوريس.",
    cast: { Gus: "russ", Hazel: "ash", Vince: "calm-male", Dolores: "autumn" },
    sections: [
      {
        title: "Under the Stage",
        titleAr: "تحت المسرح",
        lines: [
          {
            en: "Hazel lay down on the floor and looked under the stage with her phone light.",
            ar: "استلقت هيزل على الأرض ونظرت تحت المسرح بضوء هاتفها.",
          },
          { en: "Two bright eyes looked back at her.", ar: "نظرت إليها عينان لامعتان." },
          { who: "Gus", en: "Is it a child?", ar: "هل هو طفل؟" },
          {
            en: "It was a raccoon, fat and happy, with cream all over its face.",
            ar: "كان راكوناً سميناً وسعيداً، والكريمة تغطي وجهه كله.",
          },
          {
            en: "It looked at them, burped and went back to its bottle.",
            ar: "نظر إليهما، وتجشّأ، وعاد إلى زجاجته.",
          },
        ],
        question: {
          en: "What was on the raccoon's face?",
          ar: "ماذا كان على وجه الراكون؟",
          options: [
            { en: "Chocolate", ar: "شوكولاتة" },
            { en: "Cream", ar: "كريمة" },
            { en: "Flour", ar: "طحين" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "A New Star",
        titleAr: "نجم جديد",
        lines: [
          {
            en: "By the evening, the raccoon was famous. Vince gave it a name and a small hat.",
            ar: "بحلول المساء، صار الراكون مشهوراً. أعطاه فينس اسماً وقبعة صغيرة.",
          },
          {
            who: "Vince",
            en: "Fourteen million! Fourteen million people watched Muffin eat butter!",
            ar: "أربعة عشر مليوناً! أربعة عشر مليون شخص شاهدوا مافن يأكل الزبدة!",
          },
          {
            who: "Vince",
            en: "There's your cake killer, Hazel. The case is closed.",
            ar: "هذا هو قاتل الكعك يا هيزل. أُغلقت القضية.",
          },
          {
            who: "Hazel",
            en: "A raccoon can steal cream. But it can't turn a button with a glove on.",
            ar: "يستطيع الراكون أن يسرق الكريمة. لكنه لا يستطيع أن يدير زراً وهو يلبس قفازاً.",
          },
        ],
        question: {
          en: "Why doesn't Hazel believe Vince?",
          ar: "لماذا لا تصدّق هيزل فينس؟",
          options: [
            {
              en: "A raccoon can't turn off an oven with a glove",
              ar: "لا يستطيع الراكون إطفاء فرن بقفاز",
            },
            { en: "The raccoon doesn't like cream", ar: "الراكون لا يحب الكريمة" },
            { en: "Vince gave it a hat", ar: "أعطاه فينس قبعة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Collection",
        titleAr: "المجموعة",
        lines: [
          {
            en: "Late that night, Hazel went back under the stage. Raccoons love to collect things.",
            ar: "في وقت متأخر من تلك الليلة، عادت هيزل تحت المسرح. الراكونات تحب جمع الأشياء.",
          },
          {
            en: "She found four spoons, a gold ring and Vince's other hairbrush.",
            ar: "وجدت أربع ملاعق وخاتماً ذهبياً وفرشاة شعر فينس الأخرى.",
          },
          {
            en: "She also found a thick white oven glove with a red spot on it.",
            ar: "وجدت أيضاً قفاز فرن أبيض سميكاً وعليه بقعة حمراء.",
          },
          {
            en: "Hazel smelled it. It wasn't blood. It was strawberry.",
            ar: "شمّته هيزل. لم يكن دماً. كان فراولة.",
          },
          {
            who: "Hazel",
            en: "Strawberry. Who made a strawberry cake on the first day?",
            ar: "فراولة. من صنع كعكة فراولة في اليوم الأول؟",
          },
        ],
        question: {
          en: "What was the red spot on the glove?",
          ar: "ماذا كانت البقعة الحمراء على القفاز؟",
          options: [
            { en: "Blood", ar: "دم" },
            { en: "Paint", ar: "طلاء" },
            { en: "Strawberry", ar: "فراولة" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Little Bag",
        titleAr: "الكيس الصغير",
        lines: [
          {
            en: "There was one more thing in the corner: a little blue bag with flowers on it.",
            ar: "كان هناك شيء آخر في الزاوية: كيس أزرق صغير عليه زهور.",
          },
          {
            en: "Inside, there was a bit of white powder. Hazel tasted it. Salt.",
            ar: "بداخله كان القليل من مسحوق أبيض. تذوّقته هيزل. ملح.",
          },
          {
            en: "She turned the bag over. Somebody had sewn a name on it with yellow thread.",
            ar: "قلبت الكيس. كان أحد قد خاط عليه اسماً بخيط أصفر.",
          },
          { en: "The name was Dolores.", ar: "كان الاسم دولوريس." },
          { en: "A light went on behind her.", ar: "أُضيء نور خلفها." },
          {
            who: "Dolores",
            en: "Oh, good. I've been looking for that bag everywhere.",
            ar: "آه، جيد. كنتُ أبحث عن ذلك الكيس في كل مكان.",
          },
        ],
        question: {
          en: "How did Hazel know whose bag it was?",
          ar: "كيف عرفت هيزل لمن الكيس؟",
          options: [
            { en: "It smelled of lemon", ar: "كانت رائحته ليموناً" },
            { en: "There was a name on it", ar: "كان عليه اسم" },
            { en: "Gus told her", ar: "أخبرها غاس" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What surprise does Hazel find at the end?",
      ar: "ما المفاجأة التي تجدها هيزل في النهاية؟",
      options: [
        { en: "The salt came from Dolores herself", ar: "الملح جاء من دولوريس نفسها" },
        { en: "The raccoon belongs to Vince", ar: "الراكون لفينس" },
        { en: "Bianca lives under the stage", ar: "تعيش بيانكا تحت المسرح" },
      ],
      answer: 0,
    },
    words: [
      { word: "raccoon", sentence: "It was a ___, fat and happy", hintAr: "راكون." },
      { word: "butter", sentence: "watched Muffin eat ___!", hintAr: "زبدة." },
      { word: "strawberry", sentence: "It was ___.", hintAr: "فراولة." },
      { word: "thread", sentence: "a name on it with yellow ___.", hintAr: "خيط." },
      { word: "powder", sentence: "there was a bit of white ___.", hintAr: "مسحوق." },
    ],
  },
  {
    slug: "half-a-recipe",
    order: 49,
    level: "A2",
    tone: "serious",
    icon: "book",
    title: "Half a Recipe",
    titleAr: "نصف وصفة",
    summary:
      "Dolores explains the salt, Bianca explains the oven, and Hazel learns a secret that is fifty years old.",
    summaryAr: "تشرح دولوريس قصة الملح، وتشرح بيانكا قصة الفرن، وتعرف هيزل سراً عمره خمسون عاماً.",
    cast: { Hazel: "ash", Dolores: "autumn", Bianca: "zara", Gus: "russ" },
    sections: [
      {
        title: "The Test",
        titleAr: "الاختبار",
        lines: [
          {
            who: "Hazel",
            en: "You put salt in your own cake? Why?",
            ar: "وضعتِ ملحاً في كعكتكِ أنتِ؟ لماذا؟",
          },
          {
            who: "Dolores",
            en: "I wanted to test the judge. I'm sorry about your label, dear.",
            ar: "أردتُ أن أختبر الحكم. أنا آسفة بشأن ملصقك يا عزيزتي.",
          },
          {
            who: "Dolores",
            en: "He took a bite, and he smiled. Nobody smiles at that much salt.",
            ar: "أخذ قضمة وابتسم. لا أحد يبتسم لكل هذا الملح.",
          },
          {
            en: "Hazel remembered it now: first the smile, then the hand on his ear.",
            ar: "تذكّرت هيزل الآن: أولاً الابتسامة، ثم اليد على الأذن.",
          },
          {
            who: "Hazel",
            en: "You already knew he couldn't taste.",
            ar: "كنتِ تعرفين مسبقاً أنه لا يستطيع التذوّق.",
          },
          {
            who: "Dolores",
            en: "I needed to be sure, because he didn't remember my cake.",
            ar: "كان يجب أن أتأكّد، لأنه لم يتذكّر كعكتي.",
          },
        ],
        question: {
          en: "How did Dolores know the judge couldn't taste?",
          ar: "كيف عرفت دولوريس أن الحكم لا يستطيع التذوّق؟",
          options: [
            { en: "Vince told her", ar: "أخبرها فينس" },
            { en: "She saw him eat an onion", ar: "رأته يأكل بصلة" },
            { en: "He smiled at a cake full of salt", ar: "ابتسم لكعكة مليئة بالملح" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Eggs",
        titleAr: "البيض",
        lines: [
          {
            en: "The next morning, Hazel put the white glove on Bianca's table.",
            ar: "في الصباح التالي، وضعت هيزل القفاز الأبيض على طاولة بيانكا.",
          },
          {
            who: "Hazel",
            en: "This is yours. You turned off your own oven.",
            ar: "هذا لكِ. أنتِ أطفأتِ فرنكِ بنفسكِ.",
          },
          {
            en: "Bianca's face went as red as her strawberries.",
            ar: "احمرّ وجه بيانكا مثل فراولتها.",
          },
          {
            who: "Bianca",
            en: "I forgot the eggs. Three years of baking school, and I forgot the eggs!",
            ar: "نسيتُ البيض. ثلاث سنوات في مدرسة الخبز، ونسيتُ البيض!",
          },
          {
            who: "Bianca",
            en: "A bad cake goes home. A cold oven gets another chance.",
            ar: "الكعكة السيئة تعود إلى البيت. أما الفرن البارد فيحصل على فرصة أخرى.",
          },
        ],
        question: {
          en: "Why did Bianca turn off her own oven?",
          ar: "لماذا أطفأت بيانكا فرنها بنفسها؟",
          options: [
            {
              en: "She forgot the eggs and wanted to bake again",
              ar: "نسيت البيض وأرادت أن تخبز من جديد",
            },
            { en: "The kitchen was too hot", ar: "كان المطبخ حارّاً جداً" },
            { en: "She wanted to help Dolores", ar: "أرادت أن تساعد دولوريس" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Summer of 1976",
        titleAr: "صيف 1976",
        lines: [
          {
            en: "That evening, Dolores opened her old recipe book. One page was only half a page.",
            ar: "في ذلك المساء، فتحت دولوريس كتاب وصفاتها القديم. كانت إحدى الصفحات نصف صفحة فقط.",
          },
          {
            who: "Dolores",
            en: "In the summer of 1976, I worked in a bakery with a young man. We were twenty.",
            ar: "في صيف 1976، عملتُ في مخبز مع شاب. كنا في العشرين.",
          },
          {
            who: "Dolores",
            en: "One night he tore this page, and the next week he won the first Golden Spoon.",
            ar: "في إحدى الليالي مزّق هذه الصفحة، وفي الأسبوع التالي فاز بأول ملعقة ذهبية.",
          },
          {
            who: "Hazel",
            en: "With your lemon cake. And that young man was Mr. Marsh.",
            ar: "بكعكة الليمون الخاصة بكِ. وذلك الشاب كان السيد مارش.",
          },
          { en: "Dolores closed the book very gently.", ar: "أغلقت دولوريس الكتاب برفق شديد." },
        ],
        question: {
          en: "What did the young man do in 1976?",
          ar: "ماذا فعل الشاب في 1976؟",
          options: [
            { en: "He opened a bakery with Dolores", ar: "افتتح مخبزاً مع دولوريس" },
            { en: "He stole her recipe and won with it", ar: "سرق وصفتها وفاز بها" },
            { en: "He forgot the eggs", ar: "نسي البيض" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Only One Sentence",
        titleAr: "جملة واحدة فقط",
        lines: [
          {
            who: "Gus",
            en: "Tell Vince! He'll put it on television, and you'll win.",
            ar: "أخبري فينس! سيعرضه على التلفاز، وستفوزين.",
          },
          {
            who: "Dolores",
            en: "No. I don't need the prize. I want to hear one sentence from him.",
            ar: "لا. لا أحتاج الجائزة. أريد أن أسمع منه جملة واحدة.",
          },
          {
            who: "Dolores",
            en: "Tomorrow I'll bake that cake again, with sugar this time.",
            ar: "غداً سأخبز تلك الكعكة من جديد، بالسكر هذه المرة.",
          },
          {
            en: "Hazel couldn't sleep. The final was live, and Vince would be in the judge's ear.",
            ar: "لم تستطع هيزل النوم. النهائي على الهواء مباشرة، وفينس سيكون في أذن الحكم.",
          },
          {
            en: "At six in the morning, her phone rang. It was Mr. Marsh.",
            ar: "في السادسة صباحاً، رنّ هاتفها. كان السيد مارش.",
          },
          {
            en: "His earphone was gone, and there were small footprints on his bed.",
            ar: "اختفت سماعته، وكانت هناك آثار أقدام صغيرة على سريره.",
          },
        ],
        question: {
          en: "What does Dolores want most?",
          ar: "ما أكثر شيء تريده دولوريس؟",
          options: [
            { en: "The fifty thousand dollars", ar: "الخمسين ألف دولار" },
            { en: "To hear the judge tell the truth", ar: "أن تسمع الحكم يقول الحقيقة" },
            { en: "To be on television every week", ar: "أن تظهر على التلفاز كل أسبوع" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Who really killed the first two cakes?",
      ar: "من قتل أول كعكتين حقاً؟",
      options: [
        { en: "Vince and Gus", ar: "فينس وغاس" },
        { en: "The raccoon", ar: "الراكون" },
        { en: "The two bakers who made them", ar: "الخبّازتان اللتان صنعتاهما" },
      ],
      answer: 2,
    },
    words: [
      { word: "test", sentence: "I wanted to ___ the judge.", hintAr: "يختبر." },
      { word: "eggs", sentence: "I forgot the ___.", hintAr: "بيض." },
      { word: "recipe", sentence: "Dolores opened her old ___ book.", hintAr: "وصفة طعام." },
      { word: "summer", sentence: "In the ___ of 1976", hintAr: "الصيف." },
      { word: "tore", sentence: "One night he ___ this page", hintAr: "مزّق." },
    ],
  },
  {
    slug: "the-golden-spoon",
    order: 50,
    level: "A2",
    tone: "inspiring",
    icon: "heart",
    title: "The Golden Spoon",
    titleAr: "الملعقة الذهبية",
    summary:
      "The final is live, twenty million people are watching, and nobody can tell the judge what to say. The last episode.",
    summaryAr:
      "النهائي على الهواء، وعشرون مليون شخص يشاهدون، ولا أحد يستطيع أن يخبر الحكم ماذا يقول. الحلقة الأخيرة.",
    cast: { Vince: "calm-male", Hazel: "ash", "Mr. Marsh": "david", Dolores: "autumn" },
    sections: [
      {
        title: "Live",
        titleAr: "على الهواء",
        lines: [
          {
            who: "Vince",
            en: "Welcome to the final! Three bakers, three cakes and one Golden Spoon!",
            ar: "أهلاً بكم في النهائي! ثلاثة خبّازين وثلاث كعكات وملعقة ذهبية واحدة!",
          },
          {
            en: "Then he whispered to Hazel without moving his smile.",
            ar: "ثم همس لهيزل من دون أن تتحرّك ابتسامته.",
          },
          {
            who: "Vince",
            en: "Where is the earphone? He's alone up there!",
            ar: "أين السماعة؟ إنه وحده هناك!",
          },
          { who: "Hazel", en: "Ask Muffin.", ar: "اسأل مافن." },
          {
            en: "Mr. Marsh stood in front of three cakes. His gloves were shaking.",
            ar: "وقف السيد مارش أمام ثلاث كعكات. كان قفازاه يرتجفان.",
          },
        ],
        question: {
          en: "Why was Vince worried?",
          ar: "لماذا كان فينس قلقاً؟",
          options: [
            { en: "Nobody was watching", ar: "لم يكن أحد يشاهد" },
            {
              en: "He couldn't tell the judge what to say",
              ar: "لم يستطع أن يخبر الحكم ماذا يقول",
            },
            { en: "One cake was missing", ar: "كانت كعكة واحدة مفقودة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Three Yellow Slices",
        titleAr: "ثلاث شرائح صفراء",
        lines: [
          {
            en: "He tried the first cake and said nothing. He tried Bianca's cake and said nothing.",
            ar: "جرّب الكعكة الأولى ولم يقل شيئاً. وجرّب كعكة بيانكا ولم يقل شيئاً.",
          },
          {
            en: "Then he stopped in front of the last one. There were three slices of lemon on top, like a flower.",
            ar: "ثم توقّف أمام الأخيرة. كان فوقها ثلاث شرائح ليمون، كأنها زهرة.",
          },
          {
            en: "He didn't take a bite. He took off his white gloves, and he looked at the baker.",
            ar: "لم يأخذ قضمة. خلع قفازيه الأبيضين ونظر إلى الخبّازة.",
          },
          { who: "Mr. Marsh", en: "Dolly?", ar: "دوللي؟" },
          { who: "Dolores", en: "Hello, Peter. You got old.", ar: "مرحباً يا بيتر. لقد كبرتَ." },
        ],
        question: {
          en: "What made Mr. Marsh stop?",
          ar: "ما الذي جعل السيد مارش يتوقّف؟",
          options: [
            { en: "The smell of salt", ar: "رائحة الملح" },
            { en: "A noise under the stage", ar: "صوت تحت المسرح" },
            { en: "The three slices of lemon", ar: "شرائح الليمون الثلاث" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "One Sentence",
        titleAr: "جملة واحدة",
        lines: [
          {
            en: "The tent was completely quiet. Mr. Marsh turned to the camera.",
            ar: "كانت الخيمة هادئة تماماً. التفت السيد مارش إلى الكاميرا.",
          },
          {
            who: "Mr. Marsh",
            en: "I can't taste this cake. I haven't tasted anything for two years.",
            ar: "لا أستطيع أن أتذوّق هذه الكعكة. لم أتذوّق شيئاً منذ سنتين.",
          },
          {
            en: "He opened his wallet and took out a piece of old yellow paper.",
            ar: "فتح محفظته وأخرج قطعة ورق قديمة صفراء.",
          },
          {
            en: "It was half a recipe. He had kept it for fifty years.",
            ar: "كانت نصف وصفة. احتفظ بها خمسين عاماً.",
          },
          {
            who: "Mr. Marsh",
            en: "But I know this cake. It won the first Golden Spoon, and I stole it from her.",
            ar: "لكنني أعرف هذه الكعكة. فازت بأول ملعقة ذهبية، وأنا سرقتها منها.",
          },
          {
            who: "Dolores",
            en: "Thank you. That was the sentence.",
            ar: "شكراً لك. تلك كانت الجملة.",
          },
        ],
        question: {
          en: "What did Mr. Marsh tell twenty million people?",
          ar: "ماذا قال السيد مارش لعشرين مليون شخص؟",
          options: [
            { en: "He stole the cake from Dolores", ar: "سرق الكعكة من دولوريس" },
            { en: "Bianca's cake was the best", ar: "كعكة بيانكا هي الأفضل" },
            { en: "He wanted to marry Dolores", ar: "أراد أن يتزوّج دولوريس" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Half and Half",
        titleAr: "نصف ونصف",
        lines: [
          {
            en: "He put the two halves of the page together, and he gave her the Golden Spoon.",
            ar: "جمع نصفي الصفحة معاً، وأعطاها الملعقة الذهبية.",
          },
          {
            en: "With the prize, Dolores opened a small bakery. Her partner's name is on the door too: Hazel.",
            ar: "بالجائزة، افتتحت دولوريس مخبزاً صغيراً. واسم شريكتها على الباب أيضاً: هيزل.",
          },
          {
            en: "Hazel still writes all the labels, and now everybody checks them twice.",
            ar: "ما زالت هيزل تكتب كل الملصقات، والآن يتأكّد منها الجميع مرتين.",
          },
          {
            en: "Every Sunday, an old man in a green car comes for a piece of lemon cake.",
            ar: "كل يوم أحد، يأتي رجل عجوز بسيارة خضراء ليأخذ قطعة من كعكة الليمون.",
          },
          {
            who: "Mr. Marsh",
            en: "It's strange, Dolly. Today it was a little bit sweet.",
            ar: "الأمر غريب يا دوللي. اليوم كانت حلوة قليلاً.",
          },
          {
            en: "And the show? The new judge is short and fat, and he only gives points for cream.",
            ar: "والبرنامج؟ الحكم الجديد قصير وسمين، ولا يعطي نقاطاً إلا للكريمة.",
          },
        ],
        question: {
          en: "Who is the new judge of the show?",
          ar: "من الحكم الجديد في البرنامج؟",
          options: [
            { en: "Bianca", ar: "بيانكا" },
            { en: "The raccoon", ar: "الراكون" },
            { en: "Gus", ar: "غاس" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why is the ending happy for Mr. Marsh too?",
      ar: "لماذا النهاية سعيدة للسيد مارش أيضاً؟",
      options: [
        { en: "He won the prize again", ar: "فاز بالجائزة من جديد" },
        { en: "Nobody learned his secret", ar: "لم يعرف أحد سره" },
        {
          en: "He told the truth, and he is starting to taste again",
          ar: "قال الحقيقة، وبدأ يتذوّق من جديد",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "final", sentence: "Welcome to the ___!", hintAr: "نهائي." },
      { word: "slices", sentence: "There were three ___ of lemon on top", hintAr: "شرائح." },
      { word: "completely", sentence: "The tent was ___ quiet.", hintAr: "تماماً." },
      { word: "kept", sentence: "He had ___ it for fifty years.", hintAr: "احتفظ بـ." },
      { word: "points", sentence: "he only gives ___ for cream.", hintAr: "نقاط." },
    ],
  },
];

export const KILLED_THE_CAKE_EXAMS: Record<string, PassageExamSeed> = {
  salt: [
    q(
      "How old is the show?",
      "كم عمر البرنامج؟",
      2,
      ["Seven years", "سبع سنوات"],
      ["Seventy years", "سبعون سنة"],
      ["Fifty years", "خمسون سنة"],
    ),
    tf("Vince eats cake every day.", "يأكل فينس الكعك كل يوم.", false),
    q(
      "What does Mr. Marsh wear on his hands?",
      "ماذا يلبس السيد مارش في يديه؟",
      1,
      ["Gold rings", "خواتم ذهبية"],
      ["White gloves", "قفازين أبيضين"],
      ["Nothing", "لا شيء"],
    ),
    tf(
      "Mr. Marsh smiled when he first ate the lemon cake.",
      "ابتسم السيد مارش عندما أكل كعكة الليمون أول مرة.",
      true,
    ),
    q(
      "How many names did Hazel write?",
      "كم اسماً كتبت هيزل؟",
      0,
      ["Six", "ستة"],
      ["Ten", "عشرة"],
      ["Forty", "أربعين"],
    ),
  ],
  "the-cold-oven": [
    q(
      "Who was number one on Hazel's list?",
      "من كان رقم واحد في قائمة هيزل؟",
      0,
      ["Bianca", "بيانكا"],
      ["Dolores", "دولوريس"],
      ["Vince", "فينس"],
    ),
    tf("Bianca cried for a long time.", "بكت بيانكا وقتاً طويلاً.", false),
    q(
      "Where did Hazel and Gus watch the film?",
      "أين شاهد هيزل وغاس الفيلم؟",
      2,
      ["In the tent", "في الخيمة"],
      ["In Vince's office", "في مكتب فينس"],
      ["In a van", "في سيارة صغيرة"],
    ),
    tf("The glove had something red on it.", "كان على القفاز شيء أحمر.", true),
    q(
      "What time did the hand turn off the oven?",
      "متى أطفأت اليد الفرن؟",
      1,
      ["At 9:15", "في الساعة 9:15"],
      ["At 10:42", "في الساعة 10:42"],
      ["At noon", "عند الظهر"],
    ),
  ],
  "white-gloves": [
    q(
      "What color was Mr. Marsh's car?",
      "ما لون سيارة السيد مارش؟",
      2,
      ["White", "بيضاء"],
      ["Red", "حمراء"],
      ["Green", "خضراء"],
    ),
    tf("Gus thought the onion was an apple.", "ظن غاس أن البصلة تفاحة.", true),
    q(
      "What did Mr. Marsh drink?",
      "ماذا شرب السيد مارش؟",
      1,
      ["Lemon juice", "عصير ليمون"],
      ["Hot sauce", "صلصة حارّة"],
      ["Tea", "شاياً"],
    ),
    tf(
      "Mr. Marsh has been the judge for fifty years.",
      "السيد مارش هو الحكم منذ خمسين عاماً.",
      false,
    ),
    q(
      "What did he take out of his ear?",
      "ماذا أخرج من أذنه؟",
      0,
      ["Something very small", "شيئاً صغيراً جداً"],
      ["A piece of cake", "قطعة كعك"],
      ["A white glove", "قفازاً أبيض"],
    ),
  ],
  "the-voice-in-his-ear": [
    q(
      "Where was Vince when he talked to the judge?",
      "أين كان فينس عندما تحدّث مع الحكم؟",
      1,
      ["In his car", "في سيارته"],
      ["Just outside the tent", "خارج الخيمة مباشرة"],
      ["Under the stage", "تحت المسرح"],
    ),
    tf(
      "The show had a small audience two years ago.",
      "كان جمهور البرنامج قليلاً قبل سنتين.",
      true,
    ),
    q(
      "How many cream bottles were empty?",
      "كم زجاجة كريمة كانت فارغة؟",
      0,
      ["Twenty", "عشرون"],
      ["Ten", "عشر"],
      ["Two", "اثنتان"],
    ),
    tf("Vince says he puts salt in cakes.", "يقول فينس إنه يضع الملح في الكعك.", false),
    q(
      "Where did the footprints go?",
      "إلى أين ذهبت آثار الأقدام؟",
      2,
      ["To the parking lot", "إلى موقف السيارات"],
      ["Into the fridge", "إلى داخل الثلاجة"],
      ["Under the stage", "تحت المسرح"],
    ),
  ],
  "small-feet": [
    q(
      "What did Vince call the raccoon?",
      "ماذا سمّى فينس الراكون؟",
      0,
      ["Muffin", "مافن"],
      ["Cookie", "كوكي"],
      ["Spoon", "سبون"],
    ),
    tf("Fourteen million people watched the raccoon.", "شاهد أربعة عشر مليون شخص الراكون.", true),
    q(
      "What did Hazel NOT find under the stage?",
      "ما الذي لم تجده هيزل تحت المسرح؟",
      2,
      ["Four spoons", "أربع ملاعق"],
      ["A gold ring", "خاتماً ذهبياً"],
      ["A camera", "كاميرا"],
    ),
    tf("Dolores was angry when she saw Hazel.", "غضبت دولوريس عندما رأت هيزل.", false),
    q(
      "What color was the little bag?",
      "ما لون الكيس الصغير؟",
      1,
      ["Yellow", "أصفر"],
      ["Blue", "أزرق"],
      ["White", "أبيض"],
    ),
  ],
  "half-a-recipe": [
    q(
      "How long did Bianca go to baking school?",
      "كم سنة درست بيانكا في مدرسة الخبز؟",
      0,
      ["Three years", "ثلاث سنوات"],
      ["One year", "سنة واحدة"],
      ["Fifty years", "خمسين سنة"],
    ),
    tf("Dolores said sorry to Hazel about the label.", "اعتذرت دولوريس لهيزل بشأن الملصق.", true),
    q(
      "How old was Dolores in 1976?",
      "كم كان عمر دولوريس في 1976؟",
      1,
      ["Thirty", "ثلاثين"],
      ["Twenty", "عشرين"],
      ["Seventy", "سبعين"],
    ),
    tf("Dolores wants Vince to tell everybody.", "تريد دولوريس أن يخبر فينس الجميع.", false),
    q(
      "What was missing from Mr. Marsh's room?",
      "ما الذي اختفى من غرفة السيد مارش؟",
      2,
      ["His gloves", "قفازاه"],
      ["His car keys", "مفاتيح سيارته"],
      ["His earphone", "سماعته"],
    ),
  ],
  "the-golden-spoon": [
    q(
      "How many bakers were in the final?",
      "كم خبّازاً كان في النهائي؟",
      0,
      ["Three", "ثلاثة"],
      ["Six", "ستة"],
      ["Two", "اثنان"],
    ),
    tf(
      "Mr. Marsh ate all of Dolores's cake in the final.",
      "أكل السيد مارش كعكة دولوريس كلها في النهائي.",
      false,
    ),
    q(
      "What did Dolores do with the prize?",
      "ماذا فعلت دولوريس بالجائزة؟",
      2,
      ["She gave it to Bianca", "أعطتها لبيانكا"],
      ["She bought a green car", "اشترت سيارة خضراء"],
      ["She opened a bakery", "افتتحت مخبزاً"],
    ),
    tf("Hazel is Dolores's partner now.", "هيزل شريكة دولوريس الآن.", true),
    q(
      "What did Mr. Marsh say about the cake at the end?",
      "ماذا قال السيد مارش عن الكعكة في النهاية؟",
      1,
      ["It was too dry", "كانت جافة جداً"],
      ["It was a little bit sweet", "كانت حلوة قليلاً"],
      ["It needed salt", "كانت تحتاج ملحاً"],
    ),
  ],
};
