import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fifth A1 series: "Monday Again", seven episodes about a man who lives the same bad Monday until he learns to look at the people in it (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const MONDAY_AGAIN_EPISODES: PassageSeed[] = [
  {
    slug: "a-very-bad-monday",
    order: 44,
    level: "A1",
    tone: "funny",
    icon: "coffee",
    title: "A Very Bad Monday",
    titleAr: "اثنين سيّئ جداً",
    summary:
      "Leo has the worst Monday of his life. He is very happy when it is finished. But is it?",
    summaryAr: "يعيش ليو أسوأ يوم اثنين في حياته. يفرح كثيراً عندما ينتهي. لكن هل انتهى فعلاً؟",
    cast: {
      Radio: "narrator",
      Leo: "russ",
      Ella: "ash",
      "Mr. Dunn": "david",
      "Mrs. Lake": "autumn",
    },
    sections: [
      {
        title: "Seven O'Clock",
        titleAr: "الساعة السابعة",
        lines: [
          {
            who: "Radio",
            en: "Good morning! It is Monday, the third of May. The weather is sunny.",
            ar: "صباح الخير! اليوم الاثنين، الثالث من مايو. الطقس مشمس.",
          },
          {
            en: "Leo opens one eye. He hates Mondays.",
            ar: "يفتح ليو عيناً واحدة. إنه يكره أيام الاثنين.",
          },
          {
            en: "The radio plays a happy song. A dog barks in the street.",
            ar: "تعزف الإذاعة أغنية مرحة. ينبح كلب في الشارع.",
          },
          { who: "Leo", en: "No, no, no. Five more minutes.", ar: "لا، لا، لا. خمس دقائق أخرى." },
          {
            en: "He sleeps for thirty more minutes. Now he is late.",
            ar: "ينام ثلاثين دقيقة أخرى. والآن هو متأخر.",
          },
        ],
        question: {
          en: "What day is it?",
          ar: "ما اليوم؟",
          options: [
            { en: "Sunday", ar: "الأحد" },
            { en: "Monday", ar: "الاثنين" },
            { en: "Friday", ar: "الجمعة" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "The White Shirt",
        titleAr: "القميص الأبيض",
        lines: [
          {
            en: "Leo runs into a café. He is wearing his best white shirt.",
            ar: "يركض ليو إلى مقهى. يلبس أفضل قميص أبيض عنده.",
          },
          {
            en: "A woman turns around with a big coffee in her hand.",
            ar: "تستدير امرأة وفي يدها قهوة كبيرة.",
          },
          { en: "Now the coffee is on Leo's shirt.", ar: "والآن القهوة على قميص ليو." },
          {
            who: "Ella",
            en: "Oh no! I'm so sorry! I'm Ella.",
            ar: "يا إلهي! أنا آسفة جداً! أنا إيلا.",
          },
          { who: "Leo", en: "I'm Leo. And I'm late.", ar: "أنا ليو. وأنا متأخر." },
          {
            en: "He runs to the bus stop. The bus leaves without him.",
            ar: "يركض إلى موقف الحافلة. تغادر الحافلة من دونه.",
          },
        ],
        question: {
          en: "What is on Leo's shirt?",
          ar: "ماذا يوجد على قميص ليو؟",
          options: [
            { en: "Orange juice", ar: "عصير برتقال" },
            { en: "Water", ar: "ماء" },
            { en: "Coffee", ar: "قهوة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Boss",
        titleAr: "المدير",
        lines: [
          {
            en: "Leo works in a shoe shop. His boss is Mr. Dunn.",
            ar: "يعمل ليو في محل أحذية. مديره هو السيد دان.",
          },
          {
            en: "Mr. Dunn never smiles. He looks at the clock and then at the shirt.",
            ar: "السيد دان لا يبتسم أبداً. ينظر إلى الساعة ثم إلى القميص.",
          },
          {
            who: "Mr. Dunn",
            en: "You are late, and you are brown.",
            ar: "أنت متأخر، وأنت بنّي اللون.",
          },
          {
            who: "Leo",
            en: "It's coffee, Mr. Dunn. I'm sorry.",
            ar: "إنها قهوة يا سيد دان. أنا آسف.",
          },
          {
            who: "Mr. Dunn",
            en: "Sorry is not a job. Go and clean the shoes. All the shoes.",
            ar: "الأسف ليس عملاً. اذهب ونظّف الأحذية. كل الأحذية.",
          },
          { en: "There are four hundred shoes in the shop.", ar: "في المحل أربعمئة حذاء." },
        ],
        question: {
          en: "Where does Leo work?",
          ar: "أين يعمل ليو؟",
          options: [
            { en: "In a shoe shop", ar: "في محل أحذية" },
            { en: "In a café", ar: "في مقهى" },
            { en: "On a bus", ar: "في حافلة" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The End of the Day",
        titleAr: "نهاية اليوم",
        lines: [
          {
            en: "At nine in the evening, Leo walks home. An old woman is sitting at the bus stop with a cake.",
            ar: "في التاسعة مساءً، يمشي ليو إلى البيت. امرأة عجوز تجلس في موقف الحافلة ومعها كعكة.",
          },
          {
            who: "Mrs. Lake",
            en: "Good evening. Do you want some cake?",
            ar: "مساء الخير. هل تريد بعض الكعك؟",
          },
          {
            who: "Leo",
            en: "No, thank you. I'm very tired. Good night.",
            ar: "لا، شكراً. أنا متعب جداً. تصبحين على خير.",
          },
          {
            en: "At home, he puts the dirty shirt in the kitchen and goes to bed.",
            ar: "في البيت، يضع القميص المتّسخ في المطبخ ويذهب إلى السرير.",
          },
          {
            who: "Leo",
            en: "Goodbye, Monday. Tomorrow is a new day.",
            ar: "وداعاً أيها الاثنين. غداً يوم جديد.",
          },
          {
            who: "Radio",
            en: "Good morning! It is Monday, the third of May. The weather is sunny.",
            ar: "صباح الخير! اليوم الاثنين، الثالث من مايو. الطقس مشمس.",
          },
        ],
        question: {
          en: "What does the old woman have?",
          ar: "ماذا مع المرأة العجوز؟",
          options: [
            { en: "A dog", ar: "كلب" },
            { en: "A cake", ar: "كعكة" },
            { en: "A shirt", ar: "قميص" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What is strange at the end?",
      ar: "ما الغريب في النهاية؟",
      options: [
        { en: "The radio is broken", ar: "الراديو معطّل" },
        { en: "Leo is not at home", ar: "ليو ليس في البيت" },
        { en: "It is Monday again", ar: "إنه الاثنين من جديد" },
      ],
      answer: 2,
    },
    words: [
      { word: "weather", sentence: "The ___ is sunny.", hintAr: "الطقس." },
      { word: "shirt", sentence: "He is wearing his best white ___.", hintAr: "قميص." },
      { word: "bus", sentence: "The ___ leaves without him.", hintAr: "حافلة." },
      { word: "boss", sentence: "His ___ is Mr. Dunn.", hintAr: "مدير، رئيس العمل." },
      { word: "tomorrow", sentence: "___ is a new day.", hintAr: "غداً." },
    ],
  },
  {
    slug: "the-same-song",
    order: 45,
    level: "A1",
    tone: "funny",
    icon: "music",
    title: "The Same Song",
    titleAr: "الأغنية نفسها",
    summary:
      "The same radio, the same dog, the same coffee. Leo knows everything before it happens.",
    summaryAr: "الإذاعة نفسها، والكلب نفسه، والقهوة نفسها. يعرف ليو كل شيء قبل أن يحدث.",
    cast: { Leo: "russ", Ella: "ash", Driver: "calm-male", "Mr. Dunn": "david" },
    sections: [
      {
        title: "A Clean Shirt",
        titleAr: "قميص نظيف",
        lines: [
          {
            en: "The radio plays the same happy song. The same dog barks.",
            ar: "تعزف الإذاعة الأغنية المرحة نفسها. وينبح الكلب نفسه.",
          },
          { who: "Leo", en: "Very funny. That was yesterday.", ar: "مضحك جداً. كان ذلك أمس." },
          {
            en: "He goes to the kitchen and looks at his shirt.",
            ar: "يذهب إلى المطبخ وينظر إلى قميصه.",
          },
          {
            en: "The shirt is clean. It is white, with no coffee on it.",
            ar: "القميص نظيف. إنه أبيض، وليس عليه قهوة.",
          },
          {
            en: "He looks at his phone. It is Monday again.",
            ar: "ينظر إلى هاتفه. إنه الاثنين من جديد.",
          },
          { who: "Leo", en: "This is a dream. I'm sleeping.", ar: "هذا حلم. أنا نائم." },
        ],
        question: {
          en: "What does Leo see in the kitchen?",
          ar: "ماذا يرى ليو في المطبخ؟",
          options: [
            { en: "A clean white shirt", ar: "قميصاً أبيض نظيفاً" },
            { en: "A dirty shirt", ar: "قميصاً متّسخاً" },
            { en: "A dog", ar: "كلباً" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "One Step to the Left",
        titleAr: "خطوة إلى اليسار",
        lines: [
          {
            en: "Leo walks into the café. The woman with the coffee is there.",
            ar: "يدخل ليو المقهى. المرأة التي معها القهوة هناك.",
          },
          {
            en: "She turns around. Leo takes one step to the left.",
            ar: "تستدير. يخطو ليو خطوة واحدة إلى اليسار.",
          },
          {
            en: "The coffee falls on the floor. His shirt is still white.",
            ar: "تقع القهوة على الأرض. ما زال قميصه أبيض.",
          },
          { who: "Ella", en: "Oh no! I'm so sorry! I'm...", ar: "يا إلهي! أنا آسفة جداً! أنا..." },
          { who: "Leo", en: "You're Ella.", ar: "أنتِ إيلا." },
          { who: "Ella", en: "Yes. How do you know my name?", ar: "نعم. كيف تعرف اسمي؟" },
        ],
        question: {
          en: "Why is Leo's shirt still white?",
          ar: "لماذا ما زال قميص ليو أبيض؟",
          options: [
            { en: "He has two shirts", ar: "عنده قميصان" },
            { en: "Ella has no coffee", ar: "ليس مع إيلا قهوة" },
            { en: "He takes a step to the left", ar: "يخطو خطوة إلى اليسار" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Red Umbrella",
        titleAr: "المظلة الحمراء",
        lines: [
          {
            en: "Today Leo is not late. He gets on the bus and sits behind the driver.",
            ar: "اليوم ليو ليس متأخراً. يركب الحافلة ويجلس خلف السائق.",
          },
          {
            who: "Leo",
            en: "A man with a red umbrella is going to run to the bus.",
            ar: "سيركض رجل معه مظلة حمراء نحو الحافلة.",
          },
          {
            who: "Driver",
            en: "An umbrella? It's sunny, my friend.",
            ar: "مظلة؟ الجو مشمس يا صديقي.",
          },
          {
            en: "Then a man runs to the bus. His umbrella is red.",
            ar: "ثم يركض رجل نحو الحافلة. مظلته حمراء.",
          },
          { who: "Driver", en: "How do you do that?", ar: "كيف تفعل ذلك؟" },
          { who: "Leo", en: "I don't know. I want to stop.", ar: "لا أعرف. أريد أن أتوقّف." },
        ],
        question: {
          en: "What does the man have?",
          ar: "ماذا مع الرجل؟",
          options: [
            { en: "A white dog", ar: "كلب أبيض" },
            { en: "A red umbrella", ar: "مظلة حمراء" },
            { en: "A big cake", ar: "كعكة كبيرة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "One Minute",
        titleAr: "دقيقة واحدة",
        lines: [
          { who: "Mr. Dunn", en: "You are early today.", ar: "أنت مبكّر اليوم." },
          { who: "Leo", en: "Mr. Dunn, is today Monday?", ar: "سيد دان، هل اليوم الاثنين؟" },
          {
            who: "Mr. Dunn",
            en: "All day, Leo. The shoes are waiting.",
            ar: "طوال اليوم يا ليو. الأحذية تنتظر.",
          },
          {
            en: "That night, Leo doesn't sleep. He sits on his bed and watches the clock.",
            ar: "في تلك الليلة، لا ينام ليو. يجلس على سريره ويراقب الساعة.",
          },
          {
            en: "It is 11:59. One more minute, and it is Tuesday.",
            ar: "الساعة 11:59. دقيقة واحدة أخرى، ويأتي الثلاثاء.",
          },
          {
            en: "The clock moves. It does not say 12:00. It says 7:00, and the radio starts to sing.",
            ar: "تتحرّك الساعة. لا تقول 12:00. تقول 7:00، وتبدأ الإذاعة بالغناء.",
          },
        ],
        question: {
          en: "What does Leo do that night?",
          ar: "ماذا يفعل ليو في تلك الليلة؟",
          options: [
            { en: "He watches the clock", ar: "يراقب الساعة" },
            { en: "He cleans his shoes", ar: "ينظّف حذاءه" },
            { en: "He calls Ella", ar: "يتّصل بإيلا" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does Leo learn today?",
      ar: "ماذا يعرف ليو اليوم؟",
      options: [
        { en: "Mr. Dunn is his friend", ar: "السيد دان صديقه" },
        { en: "The same day is starting again and again", ar: "اليوم نفسه يبدأ مرة بعد مرة" },
        { en: "His clock is very old", ar: "ساعته قديمة جداً" },
      ],
      answer: 1,
    },
    words: [
      { word: "dream", sentence: "This is a ___.", hintAr: "حلم." },
      { word: "left", sentence: "Leo takes one step to the ___.", hintAr: "اليسار." },
      { word: "driver", sentence: "sits behind the ___.", hintAr: "سائق." },
      { word: "umbrella", sentence: "A man with a red ___", hintAr: "مظلة." },
      { word: "minute", sentence: "One more ___, and it is Tuesday.", hintAr: "دقيقة." },
    ],
  },
  {
    slug: "no-tomorrow",
    order: 46,
    level: "A1",
    tone: "funny",
    icon: "sun",
    title: "No Tomorrow",
    titleAr: "لا يوجد غد",
    summary:
      "No tomorrow means no rules. Leo eats, dances and buys a very red car. Then he sits down at the bus stop.",
    summaryAr:
      "لا غد يعني لا قواعد. يأكل ليو ويرقص ويشتري سيارة حمراء جداً. ثم يجلس في موقف الحافلة.",
    cast: { Leo: "russ", "Mr. Dunn": "david", Ella: "ash", "Mrs. Lake": "autumn" },
    sections: [
      {
        title: "Ten Donuts",
        titleAr: "عشر كعكات دونات",
        lines: [
          {
            en: "It is Monday number six. Leo is not angry now. He has an idea.",
            ar: "إنه الاثنين رقم ستة. ليو ليس غاضباً الآن. عنده فكرة.",
          },
          {
            who: "Leo",
            en: "There is no tomorrow. So there are no rules!",
            ar: "لا يوجد غد. إذن لا توجد قواعد!",
          },
          { en: "He goes to the café in his pajamas.", ar: "يذهب إلى المقهى ببيجامته." },
          {
            en: "He eats ten donuts and gives his money to a boy with a guitar.",
            ar: "يأكل عشر كعكات دونات ويعطي ماله لصبي معه غيتار.",
          },
          {
            en: "The boy plays, and Leo dances on a table.",
            ar: "يعزف الصبي، ويرقص ليو على طاولة.",
          },
        ],
        question: {
          en: "Why are there no rules for Leo?",
          ar: "لماذا لا توجد قواعد لليو؟",
          options: [
            { en: "He is very rich", ar: "إنه غني جداً" },
            { en: "There is no tomorrow", ar: "لا يوجد غد" },
            { en: "It is a holiday", ar: "إنها عطلة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Ugly Tie",
        titleAr: "ربطة العنق القبيحة",
        lines: [
          { en: "Then he goes to the shoe shop.", ar: "ثم يذهب إلى محل الأحذية." },
          { who: "Leo", en: "Mr. Dunn, your tie is ugly.", ar: "سيد دان، ربطة عنقك قبيحة." },
          { who: "Mr. Dunn", en: "What? You are fired!", ar: "ماذا؟ أنت مطرود!" },
          { who: "Leo", en: "Great! See you tomorrow!", ar: "رائع! أراك غداً!" },
          {
            en: "With all his money from the bank, he buys a fast red car.",
            ar: "وبكل ماله من البنك، يشتري سيارة حمراء سريعة.",
          },
          {
            en: "He drives to the sea and sings very loudly. It is a wonderful Monday.",
            ar: "يقود إلى البحر ويغنّي بصوت عالٍ جداً. إنه اثنين رائع.",
          },
        ],
        question: {
          en: "What does Leo buy?",
          ar: "ماذا يشتري ليو؟",
          options: [
            { en: "A new tie", ar: "ربطة عنق جديدة" },
            { en: "A boat", ar: "قارباً" },
            { en: "A red car", ar: "سيارة حمراء" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Nice to Meet You",
        titleAr: "تشرّفت بمعرفتك",
        lines: [
          {
            en: "But the next morning, the red car is not there. It is Monday number seven.",
            ar: "لكن في الصباح التالي، السيارة الحمراء ليست هناك. إنه الاثنين رقم سبعة.",
          },
          {
            en: "In the café, Leo talks to Ella for two hours. She is funny and kind.",
            ar: "في المقهى، يتحدّث ليو مع إيلا ساعتين. إنها مرحة ولطيفة.",
          },
          { who: "Ella", en: "This is a really nice day, Leo.", ar: "هذا يوم جميل حقاً يا ليو." },
          {
            en: "The next Monday, he runs to her with a big smile.",
            ar: "في الاثنين التالي، يركض إليها بابتسامة كبيرة.",
          },
          { who: "Leo", en: "Ella! Hi!", ar: "إيلا! مرحباً!" },
          { who: "Ella", en: "Hello. Sorry, do I know you?", ar: "مرحباً. عفواً، هل أعرفك؟" },
        ],
        question: {
          en: "Why is Leo sad now?",
          ar: "لماذا ليو حزين الآن؟",
          options: [
            { en: "Ella doesn't know him", ar: "إيلا لا تعرفه" },
            { en: "Ella doesn't like coffee", ar: "إيلا لا تحب القهوة" },
            { en: "The café is closed", ar: "المقهى مغلق" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "At the Bus Stop",
        titleAr: "في موقف الحافلة",
        lines: [
          {
            en: "That evening, Leo sits at the bus stop. He has everything, and he has nothing.",
            ar: "في ذلك المساء، يجلس ليو في موقف الحافلة. عنده كل شيء، وليس عنده شيء.",
          },
          {
            en: "The old woman is there again with her cake.",
            ar: "المرأة العجوز هناك من جديد مع كعكتها.",
          },
          {
            en: "Leo doesn't look at her. It is always the same.",
            ar: "لا ينظر ليو إليها. الأمر نفسه دائماً.",
          },
          {
            who: "Mrs. Lake",
            en: "Good evening. No red car today?",
            ar: "مساء الخير. لا سيارة حمراء اليوم؟",
          },
          { en: "Leo turns his head very slowly.", ar: "يدير ليو رأسه ببطء شديد." },
          {
            who: "Mrs. Lake",
            en: "You're late, Leo. The cake is getting cold.",
            ar: "تأخّرت يا ليو. الكعكة تبرد.",
          },
        ],
        question: {
          en: "What does the old woman remember?",
          ar: "ماذا تتذكّر المرأة العجوز؟",
          options: [
            { en: "Leo's shirt", ar: "قميص ليو" },
            { en: "The red car from another Monday", ar: "السيارة الحمراء من اثنين آخر" },
            { en: "Ella's phone number", ar: "رقم هاتف إيلا" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why is the old woman different from everyone?",
      ar: "لماذا تختلف المرأة العجوز عن الجميع؟",
      options: [
        { en: "She has a cake", ar: "معها كعكة" },
        { en: "She doesn't like Leo", ar: "لا تحب ليو" },
        { en: "She remembers the other Mondays too", ar: "هي أيضاً تتذكّر أيام الاثنين الأخرى" },
      ],
      answer: 2,
    },
    words: [
      { word: "donuts", sentence: "He eats ten ___", hintAr: "كعك الدونات." },
      { word: "dances", sentence: "Leo ___ on a table.", hintAr: "يرقص." },
      { word: "tie", sentence: "your ___ is ugly.", hintAr: "ربطة عنق." },
      { word: "ugly", sentence: "your tie is ___.", hintAr: "قبيح." },
      { word: "car", sentence: "he buys a fast red ___.", hintAr: "سيارة." },
    ],
  },
  {
    slug: "the-woman-with-the-cake",
    order: 47,
    level: "A1",
    tone: "serious",
    icon: "heart",
    title: "One Candle",
    titleAr: "شمعة واحدة",
    summary: "One other person remembers. Her name is Mrs. Lake, and today is always her birthday.",
    summaryAr: "هناك شخص آخر يتذكّر. اسمها السيدة ليك، واليوم دائماً عيد ميلادها.",
    cast: { Leo: "russ", "Mrs. Lake": "autumn" },
    sections: [
      {
        title: "Two People",
        titleAr: "شخصان",
        lines: [
          {
            who: "Leo",
            en: "You remember! You remember the red car!",
            ar: "أنتِ تتذكّرين! أنتِ تتذكّرين السيارة الحمراء!",
          },
          {
            who: "Mrs. Lake",
            en: "Of course. And the pajamas. Nice pajamas.",
            ar: "بالطبع. والبيجاما. بيجاما جميلة.",
          },
          {
            en: "Leo sits down next to her. His hands are shaking.",
            ar: "يجلس ليو بجانبها. يداه ترتجفان.",
          },
          {
            who: "Mrs. Lake",
            en: "This is my Monday number one hundred.",
            ar: "هذا هو الاثنين رقم مئة عندي.",
          },
          { who: "Leo", en: "A hundred? I only have eight!", ar: "مئة؟ أنا عندي ثمانية فقط!" },
          {
            who: "Mrs. Lake",
            en: "Then eat something. It's a long day.",
            ar: "إذن كُل شيئاً. إنه يوم طويل.",
          },
        ],
        question: {
          en: "How many Mondays does Leo have?",
          ar: "كم اثنيناً عند ليو؟",
          options: [
            { en: "Eight", ar: "ثمانية" },
            { en: "Eighteen", ar: "ثمانية عشر" },
            { en: "A hundred", ar: "مئة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Seventy-Five",
        titleAr: "خمسة وسبعون",
        lines: [
          {
            en: "For the first time, Leo eats the cake. It is sweet and very good.",
            ar: "لأول مرة، يأكل ليو الكعكة. إنها حلوة ولذيذة جداً.",
          },
          {
            who: "Leo",
            en: "Why do you have a cake every Monday?",
            ar: "لماذا معكِ كعكة كل اثنين؟",
          },
          {
            who: "Mrs. Lake",
            en: "Today is my birthday. I'm seventy-five. I'm always seventy-five.",
            ar: "اليوم عيد ميلادي. عمري خمسة وسبعون. عمري دائماً خمسة وسبعون.",
          },
          { who: "Leo", en: "Where is your family?", ar: "أين عائلتك؟" },
          { en: "She looks at the street and doesn't answer.", ar: "تنظر إلى الشارع ولا تجيب." },
          { who: "Mrs. Lake", en: "I have one son. He is busy.", ar: "عندي ابن واحد. إنه مشغول." },
        ],
        question: {
          en: "What day is it for Mrs. Lake?",
          ar: "ما هذا اليوم بالنسبة للسيدة ليك؟",
          options: [
            { en: "Her first day at work", ar: "يومها الأول في العمل" },
            { en: "Her son's birthday", ar: "عيد ميلاد ابنها" },
            { en: "Her birthday", ar: "عيد ميلادها" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Small Fire",
        titleAr: "النار الصغيرة",
        lines: [
          {
            en: "There is one candle on the cake. Mrs. Lake takes out a box of matches.",
            ar: "على الكعكة شمعة واحدة. تُخرج السيدة ليك علبة كبريت.",
          },
          { who: "Leo", en: "What do you do now?", ar: "ماذا تفعلين الآن؟" },
          {
            who: "Mrs. Lake",
            en: "The same thing every Monday. I close my eyes, and I make a wish.",
            ar: "الشيء نفسه كل اثنين. أغمض عينيّ وأتمنّى أمنية.",
          },
          {
            en: "She closes her eyes. The street is very quiet.",
            ar: "تغمض عينيها. الشارع هادئ جداً.",
          },
          {
            en: "Leo thinks about his first Monday. He walked past this candle at nine o'clock.",
            ar: "يفكّر ليو في أول اثنين له. مرّ بجانب هذه الشمعة في التاسعة.",
          },
          { who: "Leo", en: "Wait. What do you wish for?", ar: "انتظري. ماذا تتمنّين؟" },
        ],
        question: {
          en: "What does Mrs. Lake do every Monday?",
          ar: "ماذا تفعل السيدة ليك كل اثنين؟",
          options: [
            { en: "She calls her son", ar: "تتّصل بابنها" },
            { en: "She makes a wish", ar: "تتمنّى أمنية" },
            { en: "She buys matches", ar: "تشتري كبريتاً" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Wish",
        titleAr: "الأمنية",
        lines: [
          {
            en: "Mrs. Lake opens her eyes. They are wet.",
            ar: "تفتح السيدة ليك عينيها. إنهما مبلّلتان.",
          },
          {
            who: "Mrs. Lake",
            en: "Tomorrow morning I go to the hospital. The doctor wants to open my heart.",
            ar: "صباح الغد أذهب إلى المستشفى. يريد الطبيب أن يفتح قلبي.",
          },
          {
            who: "Mrs. Lake",
            en: "I'm afraid, Leo. So I make a wish.",
            ar: "أنا خائفة يا ليو. لذلك أتمنّى أمنية.",
          },
          { who: "Leo", en: "What wish?", ar: "أي أمنية؟" },
          {
            who: "Mrs. Lake",
            en: "No Tuesday. Please, no Tuesday.",
            ar: "لا ثلاثاء. أرجوك، لا ثلاثاء.",
          },
          { en: "She blows out the candle.", ar: "تطفئ الشمعة." },
        ],
        question: {
          en: "Why doesn't Mrs. Lake want Tuesday?",
          ar: "لماذا لا تريد السيدة ليك يوم الثلاثاء؟",
          options: [
            { en: "She must go to the hospital", ar: "عليها أن تذهب إلى المستشفى" },
            { en: "She has no money", ar: "ليس عندها مال" },
            { en: "She works on Tuesdays", ar: "تعمل أيام الثلاثاء" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why does Monday start again every day?",
      ar: "لماذا يبدأ الاثنين من جديد كل يوم؟",
      options: [
        { en: "Leo's clock is broken", ar: "ساعة ليو معطّلة" },
        { en: "Mr. Dunn wants more work", ar: "السيد دان يريد عملاً أكثر" },
        { en: "Mrs. Lake wishes for no Tuesday", ar: "السيدة ليك تتمنّى ألا يأتي الثلاثاء" },
      ],
      answer: 2,
    },
    words: [
      { word: "sweet", sentence: "It is ___ and very good.", hintAr: "حلو." },
      { word: "son", sentence: "I have one ___.", hintAr: "ابن." },
      { word: "matches", sentence: "takes out a box of ___.", hintAr: "أعواد كبريت." },
      { word: "doctor", sentence: "The ___ wants to open my heart.", hintAr: "طبيب." },
      { word: "eyes", sentence: "I close my ___, and I make a wish.", hintAr: "عيون." },
    ],
  },
  {
    slug: "the-boy-in-the-red-hat",
    order: 48,
    level: "A1",
    tone: "serious",
    icon: "house",
    title: "The Boy in the Red Hat",
    titleAr: "الولد ذو القبعة الحمراء",
    summary:
      "Leo is very angry with Mrs. Lake. Then he sees an old photo on her wall, and he knows the face.",
    summaryAr: "ليو غاضب جداً من السيدة ليك. ثم يرى صورة قديمة على جدارها، ويعرف الوجه.",
    cast: { Leo: "russ", "Mrs. Lake": "autumn", Ella: "ash" },
    sections: [
      {
        title: "My Tuesday",
        titleAr: "ثلاثائي",
        lines: [
          { who: "Leo", en: "You stole my Tuesday!", ar: "لقد سرقتِ الثلاثاء مني!" },
          { who: "Mrs. Lake", en: "I know. I'm sorry.", ar: "أعرف. أنا آسفة." },
          {
            who: "Leo",
            en: "Then stop! No cake, no candle, no wish!",
            ar: "إذن توقّفي! لا كعكة، لا شمعة، لا أمنية!",
          },
          {
            who: "Mrs. Lake",
            en: "I can't. I'm alone, and I'm afraid.",
            ar: "لا أستطيع. أنا وحدي، وأنا خائفة.",
          },
          {
            en: "Leo is too angry. He gets up and walks away.",
            ar: "ليو غاضب جداً. ينهض ويمشي بعيداً.",
          },
        ],
        question: {
          en: "Why can't Mrs. Lake stop?",
          ar: "لماذا لا تستطيع السيدة ليك أن تتوقّف؟",
          options: [
            { en: "She likes cake", ar: "تحب الكعك" },
            { en: "She is alone and afraid", ar: "إنها وحيدة وخائفة" },
            { en: "Leo is not nice to her", ar: "ليو ليس لطيفاً معها" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "A Question for Ella",
        titleAr: "سؤال لإيلا",
        lines: [
          {
            en: "The next Monday, Leo sits in the café. He doesn't dance, and he doesn't eat donuts.",
            ar: "في الاثنين التالي، يجلس ليو في المقهى. لا يرقص ولا يأكل الدونات.",
          },
          {
            who: "Leo",
            en: "Can I ask you something? You don't know me.",
            ar: "هل يمكنني أن أسألك شيئاً؟ أنتِ لا تعرفينني.",
          },
          {
            who: "Ella",
            en: "Okay. Strangers ask the best questions.",
            ar: "حسناً. الغرباء يسألون أفضل الأسئلة.",
          },
          {
            who: "Leo",
            en: "Somebody is afraid of tomorrow. What can I do?",
            ar: "شخص ما خائف من الغد. ماذا يمكنني أن أفعل؟",
          },
          {
            who: "Ella",
            en: "Easy. Don't take the day away. Go there with them.",
            ar: "الأمر سهل. لا تأخذ اليوم منهم. اذهب إليه معهم.",
          },
          {
            en: "Leo looks at her for a long time. Then he runs.",
            ar: "ينظر ليو إليها طويلاً. ثم يركض.",
          },
        ],
        question: {
          en: "What does Ella say?",
          ar: "ماذا تقول إيلا؟",
          options: [
            { en: "Buy a new clock", ar: "اشترِ ساعة جديدة" },
            { en: "Never talk to strangers", ar: "لا تتحدّث أبداً مع الغرباء" },
            { en: "Go into tomorrow with the person", ar: "اذهب إلى الغد مع ذلك الشخص" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Yellow Door",
        titleAr: "الباب الأصفر",
        lines: [
          {
            en: "Mrs. Lake lives in a small house with a yellow door. She is surprised, but she makes tea.",
            ar: "تسكن السيدة ليك في بيت صغير بابه أصفر. إنها متفاجئة، لكنها تصنع الشاي.",
          },
          {
            who: "Leo",
            en: "I'm sorry about last night. Tell me about your son.",
            ar: "أنا آسف على ليلة أمس. حدّثيني عن ابنك.",
          },
          {
            who: "Mrs. Lake",
            en: "We had a bad fight. That was ten years ago.",
            ar: "تشاجرنا شجاراً كبيراً. كان ذلك قبل عشر سنوات.",
          },
          {
            en: "There is a photo on the wall. A little boy in a red hat is not smiling.",
            ar: "هناك صورة على الجدار. ولد صغير بقبعة حمراء لا يبتسم.",
          },
          {
            en: "Leo goes very close to it. He sees this face every Monday.",
            ar: "يقترب ليو منها كثيراً. إنه يرى هذا الوجه كل اثنين.",
          },
          { who: "Leo", en: "Mrs. Lake, your son is my boss!", ar: "سيدة ليك، ابنك هو مديري!" },
        ],
        question: {
          en: "Who is the boy in the photo?",
          ar: "من الولد في الصورة؟",
          options: [
            { en: "Mr. Dunn", ar: "السيد دان" },
            { en: "Leo", ar: "ليو" },
            { en: "The bus driver", ar: "سائق الحافلة" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "The Red Hat",
        titleAr: "القبعة الحمراء",
        lines: [
          {
            who: "Mrs. Lake",
            en: "You know my Peter? Is he happy?",
            ar: "هل تعرف ابني بيتر؟ هل هو سعيد؟",
          },
          {
            en: "Leo thinks about Mr. Dunn, the shoes and the clock.",
            ar: "يفكّر ليو في السيد دان والأحذية والساعة.",
          },
          { who: "Leo", en: "He is very, very clean.", ar: "إنه نظيف جداً جداً." },
          {
            en: "Mrs. Lake opens a box. The little red hat is inside.",
            ar: "تفتح السيدة ليك صندوقاً. القبعة الحمراء الصغيرة بداخله.",
          },
          {
            who: "Mrs. Lake",
            en: "He was cold every winter, so I made this for him.",
            ar: "كان يشعر بالبرد كل شتاء، فصنعتُ له هذه.",
          },
          {
            who: "Leo",
            en: "Give me a few Mondays. I'm going to bring him to you.",
            ar: "أعطيني بضعة أيام اثنين. سأحضره إليكِ.",
          },
        ],
        question: {
          en: "What is in the box?",
          ar: "ماذا يوجد في الصندوق؟",
          options: [
            { en: "A birthday cake", ar: "كعكة عيد ميلاد" },
            { en: "Old shoes", ar: "أحذية قديمة" },
            { en: "A little red hat", ar: "قبعة حمراء صغيرة" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does Leo want to do now?",
      ar: "ماذا يريد ليو أن يفعل الآن؟",
      options: [
        { en: "Find a new job", ar: "أن يجد عملاً جديداً" },
        { en: "Bring Mr. Dunn to his mother", ar: "أن يحضر السيد دان إلى أمه" },
        { en: "Buy the house with the yellow door", ar: "أن يشتري البيت ذا الباب الأصفر" },
      ],
      answer: 1,
    },
    words: [
      { word: "stole", sentence: "You ___ my Tuesday!", hintAr: "سرقتَ." },
      { word: "tea", sentence: "She is surprised, but she makes ___.", hintAr: "شاي." },
      { word: "wall", sentence: "There is a photo on the ___.", hintAr: "جدار." },
      { word: "hat", sentence: "A little boy in a red ___", hintAr: "قبعة." },
      { word: "winter", sentence: "He was cold every ___", hintAr: "شتاء." },
    ],
  },
  {
    slug: "mr-dunns-mother",
    order: 49,
    level: "A1",
    tone: "funny",
    icon: "wallet",
    title: "Mr. Dunn's Mother",
    titleAr: "أم السيد دان",
    summary:
      "Leo tells his boss to visit his mother. He tries on nine different Mondays, and he is fired nine times.",
    summaryAr: "يطلب ليو من مديره أن يزور أمه. يحاول في تسعة أيام اثنين مختلفة، ويُطرد تسع مرات.",
    cast: { Leo: "russ", "Mr. Dunn": "david", "Mrs. Lake": "autumn" },
    sections: [
      {
        title: "Fired",
        titleAr: "مطرود",
        lines: [
          {
            who: "Leo",
            en: "Mr. Dunn, please visit your mother today.",
            ar: "سيد دان، من فضلك زُر أمك اليوم.",
          },
          { who: "Mr. Dunn", en: "You are fired!", ar: "أنت مطرود!" },
          {
            en: "The next Monday, Leo tries again. He brings a cup of coffee.",
            ar: "في الاثنين التالي، يحاول ليو من جديد. يحضر فنجان قهوة.",
          },
          { who: "Leo", en: "This coffee is from your mother.", ar: "هذه القهوة من أمك." },
          {
            who: "Mr. Dunn",
            en: "You are fired! And this coffee is cold!",
            ar: "أنت مطرود! وهذه القهوة باردة!",
          },
          {
            en: "On the third Monday, Leo writes a song. That is a very big mistake.",
            ar: "في الاثنين الثالث، يكتب ليو أغنية. إنه خطأ كبير جداً.",
          },
        ],
        question: {
          en: "What does Leo bring on the second Monday?",
          ar: "ماذا يحضر ليو في الاثنين الثاني؟",
          options: [
            { en: "A cup of coffee", ar: "فنجان قهوة" },
            { en: "A red hat", ar: "قبعة حمراء" },
            { en: "A letter", ar: "رسالة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Lunch",
        titleAr: "الغداء",
        lines: [
          {
            en: "Now Leo stops talking. He only watches.",
            ar: "الآن يتوقّف ليو عن الكلام. يراقب فقط.",
          },
          {
            en: "At one o'clock, Mr. Dunn closes his office door. Leo looks through the window.",
            ar: "في الواحدة، يغلق السيد دان باب مكتبه. ينظر ليو من النافذة.",
          },
          {
            en: "His boss takes out a small cake with one candle. He looks at it, but he doesn't eat.",
            ar: "يُخرج مديره كعكة صغيرة عليها شمعة واحدة. ينظر إليها، لكنه لا يأكل.",
          },
          {
            en: "He takes his phone. He writes a number. Then he puts the phone away.",
            ar: "يأخذ هاتفه. يكتب رقماً. ثم يضع الهاتف جانباً.",
          },
          {
            who: "Leo",
            en: "He remembers her birthday. He is afraid too.",
            ar: "إنه يتذكّر عيد ميلادها. هو خائف أيضاً.",
          },
        ],
        question: {
          en: "What does Mr. Dunn have in his office?",
          ar: "ماذا عند السيد دان في مكتبه؟",
          options: [
            { en: "A new pair of shoes", ar: "حذاء جديد" },
            { en: "A small cake with a candle", ar: "كعكة صغيرة عليها شمعة" },
            { en: "A photo of Leo", ar: "صورة لليو" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Right Words",
        titleAr: "الكلمات المناسبة",
        lines: [
          {
            en: "That night, Leo sits with Mrs. Lake and eats cake number twenty.",
            ar: "في تلك الليلة، يجلس ليو مع السيدة ليك ويأكل الكعكة رقم عشرين.",
          },
          { who: "Leo", en: "What was the fight about?", ar: "على ماذا كان الشجار؟" },
          {
            who: "Mrs. Lake",
            en: 'Money. I said, "Your shop is a bad idea." It was a stupid thing to say.',
            ar: 'المال. قلتُ: "محلّك فكرة سيئة." كان كلاماً غبياً.',
          },
          { who: "Leo", en: "And what do you want to say now?", ar: "وماذا تريدين أن تقولي الآن؟" },
          {
            who: "Mrs. Lake",
            en: "That I walk past his window every week. The shoes are beautiful.",
            ar: "إنني أمرّ بجانب نافذته كل أسبوع. الأحذية جميلة.",
          },
        ],
        question: {
          en: "What does Mrs. Lake do every week?",
          ar: "ماذا تفعل السيدة ليك كل أسبوع؟",
          options: [
            { en: "She buys new shoes", ar: "تشتري حذاءً جديداً" },
            { en: "She writes to her son", ar: "تكتب لابنها" },
            { en: "She walks past the shop", ar: "تمرّ بجانب المحل" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Closed",
        titleAr: "مغلق",
        lines: [
          {
            en: "It is Monday again. Leo puts his phone away and speaks quietly.",
            ar: "إنه الاثنين من جديد. يضع ليو هاتفه جانباً ويتكلّم بهدوء.",
          },
          {
            who: "Leo",
            en: "She still has your red hat, Mr. Dunn.",
            ar: "ما زالت عندها قبعتك الحمراء يا سيد دان.",
          },
          {
            en: "Mr. Dunn puts down his coffee. His face changes.",
            ar: "يضع السيد دان قهوته. يتغيّر وجهه.",
          },
          {
            who: "Leo",
            en: "And she says the shoes are beautiful. She is alone, and tomorrow she goes to the hospital.",
            ar: "وتقول إن الأحذية جميلة. إنها وحدها، وغداً تذهب إلى المستشفى.",
          },
          { who: "Mr. Dunn", en: "Leo, close the shop.", ar: "ليو، أغلق المحل." },
        ],
        question: {
          en: "Why does Mr. Dunn's face change?",
          ar: "لماذا يتغيّر وجه السيد دان؟",
          options: [
            { en: "His mother still has his red hat", ar: "ما زالت قبعته الحمراء عند أمه" },
            { en: "His coffee is cold", ar: "قهوته باردة" },
            { en: "Leo wants more money", ar: "ليو يريد مالاً أكثر" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "How does Leo find the right words?",
      ar: "كيف يجد ليو الكلمات المناسبة؟",
      options: [
        { en: "He reads a book", ar: "يقرأ كتاباً" },
        { en: "He stops talking and starts watching", ar: "يتوقّف عن الكلام ويبدأ بالمراقبة" },
        { en: "He writes a better song", ar: "يكتب أغنية أفضل" },
      ],
      answer: 1,
    },
    words: [
      { word: "fired", sentence: "You are ___!", hintAr: "مطرود من العمل." },
      { word: "window", sentence: "Leo looks through the ___.", hintAr: "نافذة." },
      { word: "office", sentence: "Mr. Dunn closes his ___ door.", hintAr: "مكتب." },
      { word: "week", sentence: "I walk past his window every ___.", hintAr: "أسبوع." },
      { word: "beautiful", sentence: "The shoes are ___.", hintAr: "جميل." },
    ],
  },
  {
    slug: "good-morning-tuesday",
    order: 50,
    level: "A1",
    tone: "inspiring",
    icon: "sun",
    title: "Good Morning, Tuesday",
    titleAr: "صباح الخير أيها الثلاثاء",
    summary:
      "Everybody comes to the bus stop. There is one cake, one candle and one new wish. The last episode.",
    summaryAr:
      "يأتي الجميع إلى موقف الحافلة. هناك كعكة واحدة وشمعة واحدة وأمنية جديدة واحدة. الحلقة الأخيرة.",
    cast: {
      Leo: "russ",
      "Mr. Dunn": "david",
      "Mrs. Lake": "autumn",
      Radio: "narrator",
      Ella: "ash",
    },
    sections: [
      {
        title: "A Perfect Monday",
        titleAr: "اثنين مثالي",
        lines: [
          {
            en: "Leo knows this day very well now. He knows every person and every problem.",
            ar: "يعرف ليو هذا اليوم جيداً جداً الآن. يعرف كل شخص وكل مشكلة.",
          },
          {
            en: "He holds Ella's coffee before it falls. He gives the barking dog some meat.",
            ar: "يمسك قهوة إيلا قبل أن تقع. ويعطي الكلب النابح بعض اللحم.",
          },
          {
            en: "He tells the driver a joke, and the whole bus laughs.",
            ar: "يحكي للسائق نكتة، وتضحك الحافلة كلها.",
          },
          {
            who: "Leo",
            en: "Come to the bus stop at nine tonight. There is a birthday party.",
            ar: "تعالوا إلى موقف الحافلة في التاسعة الليلة. هناك حفلة عيد ميلاد.",
          },
        ],
        question: {
          en: "What is happening at nine tonight?",
          ar: "ماذا سيحدث في التاسعة الليلة؟",
          options: [
            { en: "A football game", ar: "مباراة كرة قدم" },
            { en: "A birthday party", ar: "حفلة عيد ميلاد" },
            { en: "A big sale", ar: "تخفيضات كبيرة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Nine O'Clock",
        titleAr: "الساعة التاسعة",
        lines: [
          {
            en: "At nine, Mrs. Lake comes with her cake. She stops. The bus stop is full of people.",
            ar: "في التاسعة، تأتي السيدة ليك مع كعكتها. تتوقّف. موقف الحافلة مليء بالناس.",
          },
          {
            en: "One man is standing in front. He is wearing a hat, and it is much too small.",
            ar: "رجل واحد يقف في الأمام. يلبس قبعة، وهي صغيرة جداً عليه.",
          },
          {
            who: "Mr. Dunn",
            en: "Happy birthday, Mom. Is there cake for me?",
            ar: "عيد ميلاد سعيد يا أمي. هل هناك كعك لي؟",
          },
          { who: "Mrs. Lake", en: "Always, Peter. Always.", ar: "دائماً يا بيتر. دائماً." },
          {
            who: "Mr. Dunn",
            en: "Tomorrow I'm going to the hospital with you.",
            ar: "غداً سأذهب معكِ إلى المستشفى.",
          },
          {
            en: "She holds his hand and lights the candle. She closes her eyes, and this time she smiles.",
            ar: "تمسك يده وتشعل الشمعة. تغمض عينيها، وهذه المرة تبتسم.",
          },
        ],
        question: {
          en: "What is Mr. Dunn wearing?",
          ar: "ماذا يلبس السيد دان؟",
          options: [
            { en: "A hat that is too small", ar: "قبعة صغيرة جداً عليه" },
            { en: "A new black tie", ar: "ربطة عنق سوداء جديدة" },
            { en: "Yellow pajamas", ar: "بيجاما صفراء" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "A New Song",
        titleAr: "أغنية جديدة",
        lines: [
          {
            en: "Leo goes to bed. He is afraid to look at the clock.",
            ar: "يذهب ليو إلى السرير. يخاف أن ينظر إلى الساعة.",
          },
          {
            who: "Radio",
            en: "Good morning! The weather is rainy and cold.",
            ar: "صباح الخير! الطقس ماطر وبارد.",
          },
          { who: "Leo", en: "Rainy? Rainy!", ar: "ماطر؟ ماطر!" },
          {
            who: "Radio",
            en: "It is Tuesday, the fourth of May. And here is a new song.",
            ar: "اليوم الثلاثاء، الرابع من مايو. وإليكم أغنية جديدة.",
          },
          {
            en: "Leo jumps on his bed. It is the most beautiful rain in the world.",
            ar: "يقفز ليو على سريره. إنه أجمل مطر في العالم.",
          },
        ],
        question: {
          en: "How does Leo know it is a new day?",
          ar: "كيف يعرف ليو أنه يوم جديد؟",
          options: [
            { en: "Mr. Dunn calls him", ar: "يتّصل به السيد دان" },
            { en: "The dog doesn't bark", ar: "الكلب لا ينبح" },
            { en: "The weather on the radio is different", ar: "الطقس في الإذاعة مختلف" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Hello Again",
        titleAr: "مرحباً من جديد",
        lines: [
          {
            en: "At the hospital, Mr. Dunn is sleeping on a chair. He still has the hat on his head.",
            ar: "في المستشفى، ينام السيد دان على كرسي. ما زالت القبعة على رأسه.",
          },
          {
            en: "A doctor comes out. Mrs. Lake's heart is strong, and she is asking for tea.",
            ar: "يخرج طبيب. قلب السيدة ليك قوي، وهي تطلب الشاي.",
          },
          {
            en: "Later, Leo opens the café door with a big smile, and his coffee falls on his white shirt.",
            ar: "فيما بعد، يفتح ليو باب المقهى بابتسامة كبيرة، وتقع قهوته على قميصه الأبيض.",
          },
          { who: "Leo", en: "I love this shirt!", ar: "أحب هذا القميص!" },
          { en: "A woman with an umbrella is laughing at him.", ar: "امرأة معها مظلة تضحك عليه." },
          {
            who: "Ella",
            en: "Good morning, Leo. Great party yesterday.",
            ar: "صباح الخير يا ليو. كانت حفلة أمس رائعة.",
          },
        ],
        question: {
          en: "Why is Leo so happy about the shirt?",
          ar: "لماذا ليو سعيد جداً بالقميص؟",
          options: [
            { en: "It is a very expensive shirt", ar: "إنه قميص غالٍ جداً" },
            { en: "Today something new is happening", ar: "اليوم يحدث شيء جديد" },
            { en: "Mr. Dunn gave it to him", ar: "أعطاه إياه السيد دان" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why does Tuesday come at last?",
      ar: "لماذا يأتي الثلاثاء أخيراً؟",
      options: [
        { en: "Mrs. Lake is not alone or afraid now", ar: "السيدة ليك ليست وحيدة ولا خائفة الآن" },
        { en: "Leo buys a new radio", ar: "يشتري ليو راديو جديداً" },
        { en: "Mr. Dunn closes the shop", ar: "السيد دان يغلق المحل" },
      ],
      answer: 0,
    },
    words: [
      { word: "person", sentence: "He knows every ___ and every problem.", hintAr: "شخص." },
      { word: "meat", sentence: "He gives the barking dog some ___.", hintAr: "لحم." },
      { word: "party", sentence: "There is a birthday ___.", hintAr: "حفلة." },
      { word: "hand", sentence: "She holds his ___ and lights the candle.", hintAr: "يد." },
      { word: "rainy", sentence: "The weather is ___ and cold.", hintAr: "ماطر." },
    ],
  },
];

export const MONDAY_AGAIN_EXAMS: Record<string, PassageExamSeed> = {
  "a-very-bad-monday": [
    q(
      "What color is Leo's shirt in the morning?",
      "ما لون قميص ليو في الصباح؟",
      0,
      ["White", "أبيض"],
      ["Black", "أسود"],
      ["Blue", "أزرق"],
    ),
    tf("Leo gets on the bus on time.", "يركب ليو الحافلة في الوقت المناسب.", false),
    q(
      "What does Mr. Dunn tell Leo to do?",
      "ماذا يطلب السيد دان من ليو؟",
      1,
      ["Go home", "أن يذهب إلى البيت"],
      ["Clean the shoes", "أن ينظّف الأحذية"],
      ["Buy a new shirt", "أن يشتري قميصاً جديداً"],
    ),
    tf("Leo eats some of the old woman's cake.", "يأكل ليو بعضاً من كعكة المرأة العجوز.", false),
    q(
      "What time does the radio wake Leo?",
      "في أي ساعة توقظ الإذاعة ليو؟",
      2,
      ["At six", "في السادسة"],
      ["At nine", "في التاسعة"],
      ["At seven", "في السابعة"],
    ),
  ],
  "the-same-song": [
    q(
      "Where does the coffee fall this time?",
      "أين تقع القهوة هذه المرة؟",
      2,
      ["On Leo's shirt", "على قميص ليو"],
      ["On the radio", "على الراديو"],
      ["On the floor", "على الأرض"],
    ),
    tf("Ella remembers Leo from yesterday.", "تتذكّر إيلا ليو من أمس.", false),
    q(
      "Where does Leo sit on the bus?",
      "أين يجلس ليو في الحافلة؟",
      0,
      ["Behind the driver", "خلف السائق"],
      ["At the back", "في الخلف"],
      ["Next to Ella", "بجانب إيلا"],
    ),
    tf("Leo is early for work today.", "ليو مبكّر على العمل اليوم.", true),
    q(
      "What time does the clock say after 11:59?",
      "ماذا تقول الساعة بعد 11:59؟",
      1,
      ["12:00", "12:00 منتصف الليل"],
      ["7:00", "7:00 صباحاً"],
      ["9:00", "9:00 صباحاً"],
    ),
  ],
  "no-tomorrow": [
    q(
      "What does Leo wear to the café?",
      "ماذا يلبس ليو إلى المقهى؟",
      0,
      ["His pajamas", "بيجامته"],
      ["A black tie", "ربطة عنق سوداء"],
      ["A red shirt", "قميصاً أحمر"],
    ),
    tf(
      "Mr. Dunn likes what Leo says about his tie.",
      "يعجب السيد دان ما يقوله ليو عن ربطة عنقه.",
      false,
    ),
    q(
      "Where does Leo drive?",
      "إلى أين يقود ليو؟",
      1,
      ["To the shop", "إلى المحل"],
      ["To the sea", "إلى البحر"],
      ["To his mother's house", "إلى بيت أمه"],
    ),
    tf(
      "The red car is still there the next morning.",
      "السيارة الحمراء ما زالت هناك في الصباح التالي.",
      false,
    ),
    q(
      "How long does Leo talk to Ella on Monday number seven?",
      "كم من الوقت يتحدّث ليو مع إيلا في الاثنين رقم سبعة؟",
      2,
      ["Ten minutes", "عشر دقائق"],
      ["All night", "طوال الليل"],
      ["Two hours", "ساعتين"],
    ),
  ],
  "the-woman-with-the-cake": [
    q(
      "How old is Mrs. Lake today?",
      "كم عمر السيدة ليك اليوم؟",
      1,
      ["Sixty-five", "خمسة وستون"],
      ["Seventy-five", "خمسة وسبعون"],
      ["A hundred", "مئة"],
    ),
    tf("Leo eats the cake for the first time.", "يأكل ليو الكعكة لأول مرة.", true),
    q(
      "How many children does Mrs. Lake have?",
      "كم ولداً عند السيدة ليك؟",
      0,
      ["One son", "ابن واحد"],
      ["Two sons", "ابنان"],
      ["No children", "ليس عندها أولاد"],
    ),
    tf("There are ten candles on the cake.", "على الكعكة عشر شمعات.", false),
    q(
      "What does the doctor want to do?",
      "ماذا يريد الطبيب أن يفعل؟",
      2,
      ["Eat some cake", "أن يأكل بعض الكعك"],
      ["Call her son", "أن يتّصل بابنها"],
      ["Open her heart", "أن يفتح قلبها"],
    ),
  ],
  "the-boy-in-the-red-hat": [
    q(
      "What color is Mrs. Lake's door?",
      "ما لون باب السيدة ليك؟",
      0,
      ["Yellow", "أصفر"],
      ["Red", "أحمر"],
      ["White", "أبيض"],
    ),
    tf(
      "Mrs. Lake and her son had a fight ten years ago.",
      "تشاجرت السيدة ليك وابنها قبل عشر سنوات.",
      true,
    ),
    q(
      "What is Mr. Dunn's first name?",
      "ما الاسم الأول للسيد دان؟",
      2,
      ["Leo", "ليو"],
      ["Paul", "بول"],
      ["Peter", "بيتر"],
    ),
    tf("The boy in the photo is smiling.", "الولد في الصورة يبتسم.", false),
    q(
      "Who made the red hat?",
      "من صنع القبعة الحمراء؟",
      1,
      ["Ella", "إيلا"],
      ["Mrs. Lake", "السيدة ليك"],
      ["Mr. Dunn", "السيد دان"],
    ),
  ],
  "mr-dunns-mother": [
    q(
      "What does Leo write on the third Monday?",
      "ماذا يكتب ليو في الاثنين الثالث؟",
      1,
      ["A letter", "رسالة"],
      ["A song", "أغنية"],
      ["A book", "كتاباً"],
    ),
    tf("Mr. Dunn remembers his mother's birthday.", "يتذكّر السيد دان عيد ميلاد أمه.", true),
    q(
      "What was the fight about?",
      "على ماذا كان الشجار؟",
      0,
      ["Mr. Dunn's shop", "محل السيد دان"],
      ["A red hat", "قبعة حمراء"],
      ["A birthday cake", "كعكة عيد ميلاد"],
    ),
    tf("Mrs. Lake thinks the shoes are ugly.", "تظن السيدة ليك أن الأحذية قبيحة.", false),
    q(
      "What does Mr. Dunn say at the end?",
      "ماذا يقول السيد دان في النهاية؟",
      2,
      ["You are fired", "أنت مطرود"],
      ["Clean the shoes", "نظّف الأحذية"],
      ["Close the shop", "أغلق المحل"],
    ),
  ],
  "good-morning-tuesday": [
    q(
      "What does Leo give the dog?",
      "ماذا يعطي ليو الكلب؟",
      2,
      ["Cake", "كعكاً"],
      ["Water", "ماءً"],
      ["Meat", "لحماً"],
    ),
    tf(
      "Mr. Dunn goes to the hospital with his mother.",
      "يذهب السيد دان إلى المستشفى مع أمه.",
      true,
    ),
    q(
      "What date does the radio say at the end?",
      "ما التاريخ الذي تقوله الإذاعة في النهاية؟",
      1,
      ["The third of May", "الثالث من مايو"],
      ["The fourth of May", "الرابع من مايو"],
      ["The first of June", "الأول من يونيو"],
    ),
    tf("Ella doesn't remember Leo on Tuesday.", "لا تتذكّر إيلا ليو يوم الثلاثاء.", false),
    q(
      "What does Mrs. Lake ask for in the hospital?",
      "ماذا تطلب السيدة ليك في المستشفى؟",
      0,
      ["Tea", "شاياً"],
      ["Her shoes", "حذاءها"],
      ["A radio", "راديو"],
    ),
  ],
};
