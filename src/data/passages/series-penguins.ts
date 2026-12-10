import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The third A1 series: "Six Penguins", seven episodes about a new zoo keeper whose penguin number is never the one in the book (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s3 (gen.mjs).
 */

export const PENGUIN_EPISODES: PassageSeed[] = [
  {
    slug: "five-not-six",
    order: 30,
    level: "A1",
    tone: "funny",
    icon: "sun",
    title: "Five, Not Six",
    titleAr: "خمسة، لا ستة",
    summary:
      "Holly has a new job at a small zoo by the sea. Her first rule is easy: count the penguins.",
    summaryAr:
      "عند هولي عمل جديد في حديقة حيوان صغيرة قرب البحر. قاعدتها الأولى سهلة: عُدّي البطاريق.",
    cast: { Holly: "ash", "Mr. Olsen": "david" },
    sections: [
      {
        title: "The First Day",
        titleAr: "اليوم الأول",
        lines: [
          {
            en: "Holly lives in a small town in New Zealand.",
            ar: "تعيش هولي في بلدة صغيرة في نيوزيلندا.",
          },
          {
            en: "Today is her first day at the zoo. She is very happy.",
            ar: "اليوم هو يومها الأول في حديقة الحيوان. إنها سعيدة جداً.",
          },
          {
            who: "Mr. Olsen",
            en: "Welcome! We have one old lion, two goats and six penguins.",
            ar: "أهلاً بك! عندنا أسد عجوز واحد وعنزتان وستة بطاريق.",
          },
          { who: "Holly", en: "Only one lion?", ar: "أسد واحد فقط؟" },
          {
            who: "Mr. Olsen",
            en: "He sleeps all day. People come for the penguins.",
            ar: "ينام طوال النهار. الناس يأتون من أجل البطاريق.",
          },
          {
            en: "Mr. Olsen is the boss. He is a nervous man with a big red face.",
            ar: "السيد أولسن هو المدير. إنه رجل متوتر بوجه أحمر كبير.",
          },
        ],
        question: {
          en: "Why do people come to this zoo?",
          ar: "لماذا يأتي الناس إلى هذه الحديقة؟",
          options: [
            { en: "For the lion", ar: "من أجل الأسد" },
            { en: "For the penguins", ar: "من أجل البطاريق" },
            { en: "For the goats", ar: "من أجل العنزتين" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Rule Number One",
        titleAr: "القاعدة رقم واحد",
        lines: [
          {
            en: "The penguins are small and blue. They stand on the rocks and shout.",
            ar: "البطاريق صغيرة وزرقاء. تقف على الصخور وتصيح.",
          },
          {
            who: "Mr. Olsen",
            en: "Rule number one: count them every morning and every evening.",
            ar: "القاعدة رقم واحد: عُدّيها كل صباح وكل مساء.",
          },
          {
            who: "Holly",
            en: "That's easy. One, two, three, four, five, six.",
            ar: "هذا سهل. واحد، اثنان، ثلاثة، أربعة، خمسة، ستة.",
          },
          {
            who: "Mr. Olsen",
            en: "Good. The number in the book is always six.",
            ar: "جيد. الرقم في الدفتر دائماً ستة.",
          },
          { who: "Holly", en: "And what is rule number two?", ar: "وما القاعدة رقم اثنين؟" },
          {
            who: "Mr. Olsen",
            en: "Never wear yellow boots. They bite yellow boots.",
            ar: "لا تلبسي حذاءً أصفر أبداً. إنها تعضّ الأحذية الصفراء.",
          },
        ],
        question: {
          en: "How often does Holly count the penguins?",
          ar: "كم مرة تعدّ هولي البطاريق؟",
          options: [
            { en: "Twice a day", ar: "مرتين في اليوم" },
            { en: "Once a week", ar: "مرة في الأسبوع" },
            { en: "Every hour", ar: "كل ساعة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Holly's Yellow Boots",
        titleAr: "حذاء هولي الأصفر",
        lines: [
          {
            en: "Holly looks down at her feet. Her new boots are yellow.",
            ar: "تنظر هولي إلى قدميها. حذاؤها الجديد أصفر.",
          },
          {
            en: "One small penguin looks at her boots too. Then he runs.",
            ar: "بطريق صغير ينظر إلى حذائها أيضاً. ثم يركض.",
          },
          { who: "Holly", en: "No, no, no! Stop! Help!", ar: "لا، لا، لا! توقّف! النجدة!" },
          {
            who: "Mr. Olsen",
            en: "That one is Button. He is the worst penguin in the world.",
            ar: "هذا هو بوتون. إنه أسوأ بطريق في العالم.",
          },
          {
            en: "Button has a red band on his wing. Every penguin has a band.",
            ar: "على جناح بوتون شريط أحمر. لكل بطريق شريط.",
          },
          {
            en: "In the evening, Holly counts again. Six. She writes it in the book.",
            ar: "في المساء تعدّ هولي مرة أخرى. ستة. تكتب ذلك في الدفتر.",
            pause: { after: "In the evening, Holly counts again." },
          },
        ],
        question: {
          en: "What color is Button's band?",
          ar: "ما لون شريط بوتون؟",
          options: [
            { en: "Blue", ar: "أزرق" },
            { en: "Yellow", ar: "أصفر" },
            { en: "Red", ar: "أحمر" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Next Morning",
        titleAr: "الصباح التالي",
        lines: [
          {
            en: "The next morning, Holly comes with black boots and a box of fish.",
            ar: "في الصباح التالي تأتي هولي بحذاء أسود وصندوق سمك.",
          },
          {
            who: "Holly",
            en: "Breakfast! One, two, three, four, five.",
            ar: "الفطور! واحد، اثنان، ثلاثة، أربعة، خمسة.",
          },
          {
            en: "She counts again. Five. Button is missing.",
            ar: "تعدّ مرة أخرى. خمسة. بوتون مفقود.",
            pause: { after: "She counts again." },
          },
          {
            en: "The gate is locked. The wall is high. Penguins can't fly.",
            ar: "البوابة مقفلة. الجدار عالٍ. والبطاريق لا تطير.",
          },
          {
            en: "On the ground there is one small blue feather, next to the wall.",
            ar: "على الأرض ريشة زرقاء صغيرة قرب الجدار.",
          },
          {
            who: "Holly",
            en: "It's my second day, and I have no Button.",
            ar: "هذا يومي الثاني، وبوتون ليس عندي.",
          },
        ],
        question: {
          en: "How many penguins are there the next morning?",
          ar: "كم بطريقاً هناك في الصباح التالي؟",
          options: [
            { en: "Five", ar: "خمسة" },
            { en: "Six", ar: "ستة" },
            { en: "Four", ar: "أربعة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What is Holly's big problem?",
      ar: "ما مشكلة هولي الكبيرة؟",
      options: [
        { en: "She doesn't like fish", ar: "لا تحب السمك" },
        { en: "Her boots are too small", ar: "حذاؤها صغير جداً" },
        { en: "One penguin is not there", ar: "أحد البطاريق ليس موجوداً" },
      ],
      answer: 2,
    },
    words: [
      { word: "penguin", sentence: "One small ___ looks at her boots too.", hintAr: "بطريق." },
      { word: "rocks", sentence: "They stand on the ___ and shout.", hintAr: "صخور." },
      {
        word: "count",
        sentence: "Rule number one: ___ them every morning and every evening.",
        hintAr: "يعدّ.",
      },
      { word: "bite", sentence: "They ___ yellow boots.", hintAr: "يعضّ." },
      { word: "missing", sentence: "Button is ___.", hintAr: "مفقود، غير موجود." },
    ],
  },
  {
    slug: "number-seven",
    order: 31,
    level: "A1",
    tone: "funny",
    icon: "waves",
    title: "Number Seven",
    titleAr: "رقم سبعة",
    summary: "Button is back, and he is not alone. Now the number in the book is wrong again.",
    summaryAr: "عاد بوتون، وليس وحده. والآن الرقم في الدفتر خطأ مرة أخرى.",
    cast: { Holly: "ash", "Mr. Olsen": "david" },
    sections: [
      {
        title: "A Good Morning",
        titleAr: "صباح جيد",
        lines: [
          {
            en: "Holly doesn't sleep all night. At six o'clock, she runs to the zoo.",
            ar: "لا تنام هولي طوال الليل. وفي السادسة تركض إلى الحديقة.",
          },
          {
            en: "Button is on his rock. He looks clean and happy.",
            ar: "بوتون على صخرته. يبدو نظيفاً وسعيداً.",
          },
          {
            who: "Holly",
            en: "Button! You're here! One, two, three, four, five, six.",
            ar: "بوتون! أنت هنا! واحد، اثنان، ثلاثة، أربعة، خمسة، ستة.",
          },
          { who: "Holly", en: "Wait. There are seven. Why?", ar: "لحظة. هناك سبعة. لماذا؟" },
          {
            en: "A new penguin stands behind Button. It is tiny and very thin.",
            ar: "بطريق جديد يقف خلف بوتون. إنه صغير جداً ونحيف جداً.",
            pause: { after: "A new penguin stands behind Button." },
          },
          { en: "It has no band on its wing.", ar: "ليس على جناحه شريط." },
        ],
        question: {
          en: "How does Button look in the morning?",
          ar: "كيف يبدو بوتون في الصباح؟",
          options: [
            { en: "Wet and angry", ar: "مبتلاً وغاضباً" },
            { en: "Tired and sad", ar: "متعباً وحزيناً" },
            { en: "Clean and happy", ar: "نظيفاً وسعيداً" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Bandage",
        titleAr: "الضمادة",
        lines: [
          {
            en: "Holly sits on the ground and gives the new penguin a fish.",
            ar: "تجلس هولي على الأرض وتعطي البطريق الجديد سمكة.",
          },
          { en: "There is a white bandage on its left foot.", ar: "على قدمه اليسرى ضمادة بيضاء." },
          {
            who: "Holly",
            en: "Who did this? Penguins can't use a bandage!",
            ar: "من فعل هذا؟ البطاريق لا تستطيع استعمال الضمادات!",
          },
          {
            en: "The bandage is very tidy. It has a little blue flower on it.",
            ar: "الضمادة مرتبة جداً. عليها زهرة زرقاء صغيرة.",
          },
          {
            en: "Button walks around the tiny penguin, like a proud father.",
            ar: "يمشي بوتون حول البطريق الصغير كأب فخور.",
          },
          {
            who: "Holly",
            en: "You know everything, Button. And you can't talk.",
            ar: "أنت تعرف كل شيء يا بوتون. ولا تستطيع الكلام.",
          },
        ],
        question: {
          en: "What is on the new penguin's foot?",
          ar: "ماذا يوجد على قدم البطريق الجديد؟",
          options: [
            { en: "A red band", ar: "شريط أحمر" },
            { en: "A white bandage", ar: "ضمادة بيضاء" },
            { en: "A yellow boot", ar: "حذاء أصفر" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Mr. Olsen Is Coming",
        titleAr: "السيد أولسن قادم",
        lines: [
          {
            en: "Holly hears a loud voice. Mr. Olsen is coming with his coffee.",
            ar: "تسمع هولي صوتاً عالياً. السيد أولسن قادم مع قهوته.",
          },
          {
            who: "Mr. Olsen",
            en: "Good morning! How many penguins today?",
            ar: "صباح الخير! كم بطريقاً اليوم؟",
          },
          {
            en: "Holly puts the tiny penguin under her jacket.",
            ar: "تضع هولي البطريق الصغير تحت سترتها.",
          },
          { who: "Holly", en: "Six, Mr. Olsen! Always six!", ar: "ستة يا سيد أولسن! دائماً ستة!" },
          {
            who: "Mr. Olsen",
            en: "Good. Why is your jacket moving?",
            ar: "جيد. لماذا تتحرك سترتك؟",
          },
          { who: "Holly", en: "I'm cold. I shiver a lot.", ar: "أشعر بالبرد. أرتجف كثيراً." },
        ],
        question: {
          en: "Where does Holly put the tiny penguin?",
          ar: "أين تضع هولي البطريق الصغير؟",
          options: [
            { en: "Under her jacket", ar: "تحت سترتها" },
            { en: "In the fish box", ar: "في صندوق السمك" },
            { en: "Behind the lion", ar: "خلف الأسد" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "A Letter for the Zoo",
        titleAr: "رسالة إلى الحديقة",
        lines: [
          {
            en: "Mr. Olsen has a letter in his hand. The letter is shaking.",
            ar: "في يد السيد أولسن رسالة. الرسالة ترتجف.",
          },
          {
            who: "Mr. Olsen",
            en: "A woman from the city is coming on Friday. She checks every zoo.",
            ar: "امرأة من المدينة ستأتي يوم الجمعة. إنها تفحص كل حديقة حيوان.",
          },
          {
            who: "Mr. Olsen",
            en: "She counts the animals. One wrong number, and she closes the zoo.",
            ar: "إنها تعدّ الحيوانات. رقم واحد خطأ، فتغلق الحديقة.",
          },
          {
            en: "Mr. Olsen goes away. Holly opens her jacket and looks at number seven.",
            ar: "يذهب السيد أولسن. تفتح هولي سترتها وتنظر إلى رقم سبعة.",
          },
          {
            who: "Holly",
            en: "Friday! Who are you, little one? And who brings you here at night?",
            ar: "الجمعة! من أنت أيها الصغير؟ ومن يُحضرك إلى هنا في الليل؟",
          },
          {
            en: "Button looks at the wall. He says one loud squawk.",
            ar: "ينظر بوتون إلى الجدار. ويصيح صيحة عالية واحدة.",
          },
        ],
        question: {
          en: "What does the woman from the city do?",
          ar: "ماذا تفعل المرأة القادمة من المدينة؟",
          options: [
            { en: "She sells penguins", ar: "تبيع البطاريق" },
            { en: "She counts the animals", ar: "تعدّ الحيوانات" },
            { en: "She works with the lion", ar: "تعمل مع الأسد" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why is Friday a problem for Holly?",
      ar: "لماذا يوم الجمعة مشكلة لهولي؟",
      options: [
        { en: "The number of penguins is wrong", ar: "عدد البطاريق خطأ" },
        { en: "It is her birthday", ar: "إنه عيد ميلادها" },
        { en: "Button is sick", ar: "بوتون مريض" },
      ],
      answer: 0,
    },
    words: [
      { word: "tiny", sentence: "It is ___ and very thin.", hintAr: "صغير جداً." },
      { word: "bandage", sentence: "There is a white ___ on its left foot.", hintAr: "ضمادة." },
      { word: "tidy", sentence: "The bandage is very ___.", hintAr: "مرتّب." },
      { word: "shiver", sentence: "I ___ a lot.", hintAr: "يرتجف من البرد." },
      { word: "wing", sentence: "It has no band on its ___.", hintAr: "جناح." },
    ],
  },
  {
    slug: "behind-the-big-rock",
    order: 32,
    level: "A1",
    tone: "funny",
    icon: "map",
    title: "Behind the Big Rock",
    titleAr: "خلف الصخرة الكبيرة",
    summary:
      "Holly stays at the zoo after dark with a sandwich and a lantern. Button has a plan for the night.",
    summaryAr: "تبقى هولي في الحديقة بعد الغروب مع شطيرة وفانوس. ولبوتون خطة لهذه الليلة.",
    cast: { Holly: "ash", "Mr. Olsen": "david" },
    sections: [
      {
        title: "The Sandwich",
        titleAr: "الشطيرة",
        lines: [
          {
            en: "It is nine o'clock. The zoo is closed, and the sky is black.",
            ar: "الساعة التاسعة. الحديقة مغلقة والسماء سوداء.",
          },
          {
            who: "Mr. Olsen",
            en: "Go home, Holly. The penguins don't need a story.",
            ar: "اذهبي إلى البيت يا هولي. البطاريق لا تحتاج إلى قصة.",
          },
          {
            who: "Holly",
            en: "Five more minutes, Mr. Olsen. Good night!",
            ar: "خمس دقائق أخرى يا سيد أولسن. تصبح على خير!",
          },
          {
            en: "Holly sits next to the rocks with a lantern and a cheese sandwich.",
            ar: "تجلس هولي قرب الصخور مع فانوس وشطيرة جبن.",
          },
          {
            en: "Button sits next to her. He looks at the sandwich for an hour.",
            ar: "يجلس بوتون بجانبها. ينظر إلى الشطيرة ساعة كاملة.",
          },
          {
            who: "Holly",
            en: "No, Button. Penguins don't eat cheese.",
            ar: "لا يا بوتون. البطاريق لا تأكل الجبن.",
          },
        ],
        question: {
          en: "What does Button want?",
          ar: "ماذا يريد بوتون؟",
          options: [
            { en: "Holly's sandwich", ar: "شطيرة هولي" },
            { en: "A story", ar: "قصة" },
            { en: "The lantern", ar: "الفانوس" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Pipe",
        titleAr: "الأنبوب",
        lines: [
          {
            en: "At eleven o'clock, Button stands up. Number seven stands up too.",
            ar: "في الحادية عشرة يقف بوتون. ويقف رقم سبعة أيضاً.",
          },
          {
            en: "Button takes Holly's sandwich and runs behind the big rock.",
            ar: "يأخذ بوتون شطيرة هولي ويركض خلف الصخرة الكبيرة.",
          },
          { who: "Holly", en: "Hey! That's my dinner!", ar: "هيه! هذا عشائي!" },
          {
            en: "Holly goes behind the rock. There is an old pipe in the wall.",
            ar: "تذهب هولي خلف الصخرة. هناك أنبوب قديم في الجدار.",
          },
          {
            en: "It is big and round, and it goes under the street.",
            ar: "إنه كبير ومستدير، ويمتد تحت الشارع.",
          },
          {
            who: "Holly",
            en: "A penguin door. Of course. And I'm not a penguin.",
            ar: "باب للبطاريق. طبعاً. وأنا لست بطريقاً.",
          },
        ],
        question: {
          en: "Where is the old pipe?",
          ar: "أين الأنبوب القديم؟",
          options: [
            { en: "Under the lion's bed", ar: "تحت سرير الأسد" },
            { en: "Behind the big rock", ar: "خلف الصخرة الكبيرة" },
            { en: "In Mr. Olsen's office", ar: "في مكتب السيد أولسن" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "On the Street",
        titleAr: "في الشارع",
        lines: [
          {
            en: "Holly runs out of the gate and around the wall.",
            ar: "تركض هولي من البوابة وحول الجدار.",
          },
          {
            en: "Two penguins walk down the street under the moon.",
            ar: "بطريقان يمشيان في الشارع تحت القمر.",
          },
          {
            en: "Button carries the sandwich. Number seven walks slowly behind him.",
            ar: "يحمل بوتون الشطيرة. ويمشي رقم سبعة خلفه ببطء.",
          },
          {
            en: "A car stops. The penguins cross the street. The car waits.",
            ar: "تتوقف سيارة. يعبر البطريقان الشارع. السيارة تنتظر.",
          },
          { who: "Holly", en: "Excuse me. Sorry. They're with me.", ar: "عذراً. آسفة. إنهما معي." },
          {
            en: "The driver closes his eyes and opens them again.",
            ar: "يغمض السائق عينيه ويفتحهما من جديد.",
          },
        ],
        question: {
          en: "What does the car do?",
          ar: "ماذا تفعل السيارة؟",
          options: [
            { en: "It drives away fast", ar: "تنطلق بسرعة" },
            { en: "It hits the wall", ar: "تصطدم بالجدار" },
            { en: "It stops and waits", ar: "تتوقف وتنتظر" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Blue House",
        titleAr: "البيت الأزرق",
        lines: [
          {
            en: "The penguins stop at a small blue house near the beach.",
            ar: "يتوقف البطريقان عند بيت أزرق صغير قرب الشاطئ.",
          },
          {
            en: "There are blue flowers everywhere, and the door is a little open.",
            ar: "هناك زهور زرقاء في كل مكان، والباب مفتوح قليلاً.",
          },
          {
            en: "Button doesn't knock. He goes in like it is his house.",
            ar: "بوتون لا يطرق الباب. يدخل كأنه بيته.",
            pause: { after: "Button doesn't knock." },
          },
          {
            en: "Holly smells hot soup. She hears a chair, a radio, a spoon.",
            ar: "تشمّ هولي حساءً ساخناً. تسمع كرسياً ومذياعاً وملعقة.",
          },
          {
            en: "Then she hears a man. He talks to the penguins: You're late again, Button.",
            ar: "ثم تسمع رجلاً. يكلّم البطريقين: تأخرت مرة أخرى يا بوتون.",
            pause: { after: "Then she hears a man." },
          },
          { who: "Holly", en: "He knows his name!", ar: "إنه يعرف اسمه!" },
        ],
        question: {
          en: "What grows at the blue house?",
          ar: "ماذا ينمو عند البيت الأزرق؟",
          options: [
            { en: "Blue flowers", ar: "زهور زرقاء" },
            { en: "Red apples", ar: "تفاح أحمر" },
            { en: "Tall trees", ar: "أشجار عالية" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What does Holly learn tonight?",
      ar: "ماذا تعرف هولي هذه الليلة؟",
      options: [
        { en: "Penguins love cheese soup", ar: "البطاريق تحب حساء الجبن" },
        { en: "Button visits a house at night", ar: "بوتون يزور بيتاً في الليل" },
        { en: "Mr. Olsen lives near the beach", ar: "السيد أولسن يعيش قرب الشاطئ" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "lantern",
        sentence: "Holly sits next to the rocks with a ___ and a cheese sandwich.",
        hintAr: "فانوس.",
      },
      { word: "pipe", sentence: "There is an old ___ in the wall.", hintAr: "أنبوب كبير." },
      {
        word: "moon",
        sentence: "Two penguins walk down the street under the ___.",
        hintAr: "القمر.",
      },
      { word: "cross", sentence: "The penguins ___ the street.", hintAr: "يعبر." },
      {
        word: "beach",
        sentence: "The penguins stop at a small blue house near the ___.",
        hintAr: "شاطئ.",
      },
    ],
  },
  {
    slug: "late-for-work",
    order: 33,
    level: "A1",
    tone: "serious",
    icon: "house",
    title: "Late for Work",
    titleAr: "متأخر عن العمل",
    summary:
      "A kind old man gives soup to Holly and sardines to the penguins. Then he puts on his uniform.",
    summaryAr: "رجل عجوز لطيف يعطي هولي حساءً والبطاريق سرديناً. ثم يلبس زيّ عمله.",
    cast: { Holly: "ash", "Mr. Bird": "calm-male", Ruby: "zara" },
    sections: [
      {
        title: "Soup for Two",
        titleAr: "حساء لشخصين",
        lines: [
          {
            en: "An old man opens the door. He has white hair and one sock.",
            ar: "رجل عجوز يفتح الباب. شعره أبيض ويلبس جورباً واحداً.",
          },
          {
            who: "Mr. Bird",
            en: "You're the new girl! Come in, the soup is hot. I'm Mr. Bird.",
            ar: "أنت الفتاة الجديدة! ادخلي، الحساء ساخن. أنا السيد بيرد.",
          },
          { who: "Holly", en: "You know me?", ar: "أنت تعرفني؟" },
          {
            who: "Mr. Bird",
            en: "You smell like fish. Only zoo people smell like fish.",
            ar: "رائحتك كالسمك. أهل الحديقة فقط رائحتهم كالسمك.",
          },
          {
            en: "In the kitchen, Button stands in front of the fridge and waits.",
            ar: "في المطبخ يقف بوتون أمام الثلاجة وينتظر.",
          },
          {
            who: "Mr. Bird",
            en: "One sardine for Button. One sardine for the little one.",
            ar: "سردينة لبوتون. وسردينة للصغير.",
          },
        ],
        question: {
          en: "What does Mr. Bird give the penguins?",
          ar: "ماذا يعطي السيد بيرد البطريقين؟",
          options: [
            { en: "Hot soup", ar: "حساءً ساخناً" },
            { en: "Holly's sandwich", ar: "شطيرة هولي" },
            { en: "Sardines", ar: "سرديناً" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "The Photo on the Wall",
        titleAr: "الصورة على الجدار",
        lines: [
          {
            en: "There is a photo on the wall. A young man stands with six penguins.",
            ar: "على الجدار صورة. شاب يقف مع ستة بطاريق.",
          },
          { who: "Holly", en: "Is that you? In our zoo?", ar: "هل هذا أنت؟ في حديقتنا؟" },
          {
            who: "Mr. Bird",
            en: "Yes. Forty years with penguins. They are better than people.",
            ar: "نعم. أربعون سنة مع البطاريق. إنها أفضل من الناس.",
          },
          {
            who: "Mr. Bird",
            en: "I find the sick ones on the beach. I clean them, and I bring them home.",
            ar: "أجد المريضة منها على الشاطئ. أنظّفها وأعيدها إلى البيت.",
          },
          {
            en: "So Mr. Bird is a keeper. Number seven comes from the beach.",
            ar: "إذن السيد بيرد حارس حيوانات. ورقم سبعة من الشاطئ.",
          },
          {
            who: "Holly",
            en: "And you make the bandage with the blue flower!",
            ar: "وأنت من يصنع الضمادة ذات الزهرة الزرقاء!",
          },
        ],
        question: {
          en: "Where does Mr. Bird find sick penguins?",
          ar: "أين يجد السيد بيرد البطاريق المريضة؟",
          options: [
            { en: "On the beach", ar: "على الشاطئ" },
            { en: "In the zoo", ar: "في الحديقة" },
            { en: "On the street", ar: "في الشارع" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Uniform",
        titleAr: "زيّ العمل",
        lines: [
          {
            en: "At midnight, Mr. Bird looks at the clock. He jumps up.",
            ar: "في منتصف الليل ينظر السيد بيرد إلى الساعة. يقفز من مكانه.",
          },
          {
            who: "Mr. Bird",
            en: "Oh no, I'm late for work! Where is my hat?",
            ar: "يا إلهي، تأخرت عن العمل! أين قبعتي؟",
          },
          {
            en: "He puts on an old green uniform. It says ZOO on the back.",
            ar: "يلبس زيّ عمل أخضر قديماً. مكتوب على ظهره: حديقة الحيوان.",
          },
          {
            who: "Holly",
            en: "But Mr. Bird, it's midnight. The zoo is closed.",
            ar: "لكن يا سيد بيرد، إنه منتصف الليل. الحديقة مغلقة.",
          },
          {
            who: "Mr. Bird",
            en: "Closed? Who feeds the penguins? Sorry, what is your name?",
            ar: "مغلقة؟ من يطعم البطاريق؟ عفواً، ما اسمك؟",
          },
          {
            en: "Holly looks at his kind eyes. They are lost.",
            ar: "تنظر هولي إلى عينيه الطيبتين. إنهما تائهتان.",
            pause: { after: "Holly looks at his kind eyes." },
          },
        ],
        question: {
          en: "Why does Mr. Bird put on his uniform?",
          ar: "لماذا يلبس السيد بيرد زيّ عمله؟",
          options: [
            { en: "He is cold", ar: "يشعر بالبرد" },
            { en: "He thinks he is late for work", ar: "يظن أنه متأخر عن العمل" },
            { en: "Holly asks him to", ar: "هولي تطلب منه ذلك" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Ruby",
        titleAr: "روبي",
        lines: [
          {
            en: "A woman comes down the stairs in her pajamas. She is his daughter.",
            ar: "امرأة تنزل الدرج بملابس النوم. إنها ابنته.",
          },
          {
            who: "Ruby",
            en: "Dad, sit down. You don't work today. Drink your soup.",
            ar: "أبي، اجلس. أنت لا تعمل اليوم. اشرب حساءك.",
          },
          {
            who: "Ruby",
            en: "He is eighty. He forgets the year. He forgets my name, too.",
            ar: "عمره ثمانون. ينسى السنة. وينسى اسمي أيضاً.",
          },
          { who: "Holly", en: "But he remembers Button.", ar: "لكنه يتذكر بوتون." },
          {
            who: "Ruby",
            en: "Always. Please don't tell the zoo. He needs them. They are his family.",
            ar: "دائماً. أرجوك لا تخبري الحديقة. إنه يحتاج إليها. إنها عائلته.",
          },
          {
            who: "Holly",
            en: "Friday. She comes on Friday. Oh, Ruby, I have a big problem.",
            ar: "الجمعة. ستأتي يوم الجمعة. آه يا روبي، عندي مشكلة كبيرة.",
          },
        ],
        question: {
          en: "Who is Ruby?",
          ar: "من هي روبي؟",
          options: [
            { en: "Mr. Bird's wife", ar: "زوجة السيد بيرد" },
            { en: "A nurse", ar: "ممرضة" },
            { en: "Mr. Bird's daughter", ar: "ابنة السيد بيرد" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "Why are the penguins important to Mr. Bird?",
      ar: "لماذا البطاريق مهمة للسيد بيرد؟",
      options: [
        { en: "He sells them", ar: "يبيعها" },
        { en: "He is afraid of them", ar: "يخاف منها" },
        { en: "He forgets many things, but not them", ar: "ينسى أشياء كثيرة، لكن ليس هي" },
      ],
      answer: 2,
    },
    words: [
      { word: "sardine", sentence: "One ___ for Button.", hintAr: "سردينة." },
      { word: "keeper", sentence: "So Mr. Bird is a ___.", hintAr: "حارس، من يعتني بالحيوانات." },
      { word: "feeds", sentence: "Who ___ the penguins?", hintAr: "يُطعم." },
      { word: "jumps", sentence: "He ___ up.", hintAr: "يقفز." },
      { word: "forgets", sentence: "He ___ the year.", hintAr: "ينسى." },
    ],
  },
  {
    slug: "the-woman-with-the-pencil",
    order: 34,
    level: "A1",
    tone: "funny",
    icon: "briefcase",
    title: "The Woman with the Pencil",
    titleAr: "المرأة ذات القلم",
    summary:
      "Friday is here. Ms. Stone has a grey coat, a sharp pencil and no smile. She wants to count.",
    summaryAr: "جاء يوم الجمعة. للآنسة ستون معطف رمادي وقلم حادّ وبلا ابتسامة. إنها تريد أن تعدّ.",
    cast: { Holly: "ash", "Mr. Olsen": "david", "Ms. Stone": "autumn", Ruby: "zara" },
    sections: [
      {
        title: "Friday Morning",
        titleAr: "صباح الجمعة",
        lines: [
          {
            en: "A small grey car stops in front of the zoo.",
            ar: "سيارة رمادية صغيرة تتوقف أمام الحديقة.",
          },
          {
            who: "Ms. Stone",
            en: "My name is Ms. Stone. I have ten minutes. Show me everything.",
            ar: "اسمي الآنسة ستون. عندي عشر دقائق. أروني كل شيء.",
          },
          {
            who: "Mr. Olsen",
            en: "Of course! Coffee? Cake? A photo with the lion?",
            ar: "بالطبع! قهوة؟ كعكة؟ صورة مع الأسد؟",
          },
          { who: "Ms. Stone", en: "No, no, and no.", ar: "لا، ولا، ولا." },
          {
            en: "She counts the lion. One. She counts the goats. Two.",
            ar: "تعدّ الأسد. واحد. تعدّ العنزتين. اثنتان.",
          },
          {
            en: "Holly can't breathe. Number seven is in a box in the kitchen.",
            ar: "لا تستطيع هولي أن تتنفس. رقم سبعة في صندوق في المطبخ.",
          },
        ],
        question: {
          en: "Where is number seven on Friday morning?",
          ar: "أين رقم سبعة صباح الجمعة؟",
          options: [
            { en: "On his rock", ar: "على صخرته" },
            { en: "In a box in the kitchen", ar: "في صندوق في المطبخ" },
            { en: "In the grey car", ar: "في السيارة الرمادية" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "Counting Penguins",
        titleAr: "عدّ البطاريق",
        lines: [
          {
            who: "Ms. Stone",
            en: "And now, the penguins. The book says six.",
            ar: "والآن، البطاريق. الدفتر يقول ستة.",
          },
          {
            en: "The penguins don't stand still. They swim, jump and run in circles.",
            ar: "البطاريق لا تقف ساكنة. تسبح وتقفز وتركض في دوائر.",
          },
          {
            who: "Ms. Stone",
            en: "Five. No, six. No. That one again? Stand still, please!",
            ar: "خمسة. لا، ستة. لا. هذا مرة أخرى؟ قفوا ساكنين من فضلكم!",
          },
          {
            en: "She counts for the third time. I count eight, she says.",
            ar: "تعدّ للمرة الثالثة. تقول: أعدّ ثمانية.",
          },
          {
            who: "Mr. Olsen",
            en: "Eight? We don't have eight! Holly, do we have eight?",
            ar: "ثمانية؟ ليس عندنا ثمانية! هولي، هل عندنا ثمانية؟",
          },
          { en: "Button sees the pencil. It is yellow.", ar: "يرى بوتون القلم. إنه أصفر." },
        ],
        question: {
          en: "Why is it hard to count the penguins?",
          ar: "لماذا من الصعب عدّ البطاريق؟",
          options: [
            { en: "It is dark", ar: "المكان مظلم" },
            { en: "They are sleeping", ar: "إنها نائمة" },
            { en: "They move all the time", ar: "تتحرك طوال الوقت" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Pencil",
        titleAr: "القلم",
        lines: [
          {
            en: "Button jumps. The pencil is gone. Ms. Stone opens her mouth.",
            ar: "يقفز بوتون. اختفى القلم. تفتح الآنسة ستون فمها.",
            pause: { after: "Button jumps." },
          },
          {
            who: "Holly",
            en: "He doesn't eat it! He only bites it. I'm so sorry!",
            ar: "إنه لا يأكله! يعضّه فقط. أنا آسفة جداً!",
          },
          {
            en: "Splash! Ms. Stone sits in the cold water with a fish on her hat.",
            ar: "طشش! الآنسة ستون تجلس في الماء البارد وسمكة على قبعتها.",
            pause: { after: "Splash!" },
          },
          {
            en: "Nobody speaks. Mr. Olsen's face is white now.",
            ar: "لا أحد يتكلم. وجه السيد أولسن أبيض الآن.",
          },
          {
            en: "Then Ms. Stone makes a strange noise. She is laughing.",
            ar: "ثم تُصدر الآنسة ستون صوتاً غريباً. إنها تضحك.",
            pause: { after: "Then Ms. Stone makes a strange noise." },
          },
          {
            who: "Ms. Stone",
            en: "I need a towel. And I'll come back tomorrow. With a pen.",
            ar: "أحتاج إلى منشفة. وسأعود غداً. ومعي قلم حبر.",
          },
        ],
        question: {
          en: "What does Ms. Stone do in the water?",
          ar: "ماذا تفعل الآنسة ستون في الماء؟",
          options: [
            { en: "She laughs", ar: "تضحك" },
            { en: "She cries", ar: "تبكي" },
            { en: "She shouts at Button", ar: "تصرخ على بوتون" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "A Call from Ruby",
        titleAr: "مكالمة من روبي",
        lines: [
          {
            en: "It is raining now. The wind is strong. Holly's phone rings.",
            ar: "إنها تمطر الآن. الريح قوية. يرنّ هاتف هولي.",
          },
          {
            who: "Ruby",
            en: "Holly, is my dad with you? His bed is empty!",
            ar: "هولي، هل أبي معك؟ سريره فارغ!",
          },
          {
            who: "Holly",
            en: "No, he isn't here. Is his uniform at home?",
            ar: "لا، ليس هنا. هل زيّ عمله في البيت؟",
          },
          {
            who: "Ruby",
            en: "No. His hat and his lantern are gone, too.",
            ar: "لا. قبعته وفانوسه اختفيا أيضاً.",
          },
          {
            en: "Holly looks at the rocks. They are empty. All the penguins are gone.",
            ar: "تنظر هولي إلى الصخور. إنها خالية. كل البطاريق اختفت.",
          },
          {
            who: "Holly",
            en: "Ruby, wear your boots. I know who can find him.",
            ar: "روبي، البسي حذاءك. أعرف من يستطيع أن يجده.",
          },
        ],
        question: {
          en: "What is wrong at Ruby's house?",
          ar: "ما المشكلة في بيت روبي؟",
          options: [
            { en: "The soup is cold", ar: "الحساء بارد" },
            { en: "Her father is not there", ar: "أبوها ليس هناك" },
            { en: "There is a fire", ar: "هناك حريق" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What happens at the end of the day?",
      ar: "ماذا يحدث في نهاية اليوم؟",
      options: [
        { en: "Mr. Bird and the penguins are gone", ar: "السيد بيرد والبطاريق اختفوا" },
        { en: "The zoo closes forever", ar: "تُغلق الحديقة إلى الأبد" },
        { en: "Holly leaves her job", ar: "تترك هولي عملها" },
      ],
      answer: 0,
    },
    words: [
      { word: "still", sentence: "The penguins don't stand ___.", hintAr: "ساكناً، بلا حركة." },
      { word: "third", sentence: "She counts for the ___ time.", hintAr: "الثالث." },
      {
        word: "splash",
        sentence: "___! Ms. Stone sits in the cold water with a fish on her hat.",
        hintAr: "صوت الماء (طشش).",
      },
      { word: "circles", sentence: "They swim, jump and run in ___.", hintAr: "دوائر." },
      { word: "raining", sentence: "It is ___ now.", hintAr: "تُمطر." },
    ],
  },
  {
    slug: "follow-the-penguins",
    order: 35,
    level: "A1",
    tone: "serious",
    icon: "waves",
    title: "Follow the Penguins",
    titleAr: "اتبعي البطاريق",
    summary:
      "It is a dark, wet night. Holly and Ruby look for an old man on a long beach, and they are not the only ones.",
    summaryAr: "ليلة مظلمة ماطرة. تبحث هولي وروبي عن رجل عجوز على شاطئ طويل، وليستا وحدهما.",
    cast: { Holly: "ash", Ruby: "zara", "Mr. Bird": "calm-male", "Mr. Olsen": "david" },
    sections: [
      {
        title: "Small Wet Feet",
        titleAr: "أقدام صغيرة مبتلّة",
        lines: [
          {
            en: "Holly and Ruby run to the beach. The rain is cold and heavy.",
            ar: "تركض هولي وروبي إلى الشاطئ. المطر بارد وغزير.",
          },
          { who: "Ruby", en: "Dad! Dad, where are you?", ar: "أبي! أبي، أين أنت؟" },
          { en: "Only the sea answers.", ar: "البحر وحده يجيب." },
          {
            who: "Holly",
            en: "Look at the sand. Small feet! Many small feet.",
            ar: "انظري إلى الرمل. أقدام صغيرة! أقدام صغيرة كثيرة.",
          },
          {
            who: "Ruby",
            en: "And here, a big shoe. And here, a foot with no shoe.",
            ar: "وهنا حذاء كبير. وهنا قدم بلا حذاء.",
          },
          {
            who: "Holly",
            en: "He's with them. Follow the penguins!",
            ar: "إنه معها. اتبعي البطاريق!",
          },
        ],
        question: {
          en: "What do they see on the sand?",
          ar: "ماذا تريان على الرمل؟",
          options: [
            { en: "The marks of small feet", ar: "آثار أقدام صغيرة" },
            { en: "A green hat", ar: "قبعة خضراء" },
            { en: "A dead fish", ar: "سمكة ميتة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "A Loud Friend",
        titleAr: "صديق صاخب",
        lines: [
          {
            en: "They walk for an hour. The lantern is very weak now.",
            ar: "تمشيان ساعة كاملة. الفانوس ضعيف جداً الآن.",
          },
          {
            who: "Ruby",
            en: "I can't see anything, Holly. It's too dark.",
            ar: "لا أرى شيئاً يا هولي. الظلام شديد.",
          },
          {
            en: "Then they hear a terrible noise. Squawk! Squawk!",
            ar: "ثم تسمعان صوتاً فظيعاً. صياح! صياح!",
          },
          {
            who: "Holly",
            en: "I know that voice. That is the worst penguin in the world!",
            ar: "أعرف هذا الصوت. هذا أسوأ بطريق في العالم!",
          },
          {
            en: "Button stands on a rock in the rain. He looks at Holly. Then he runs.",
            ar: "يقف بوتون على صخرة تحت المطر. ينظر إلى هولي. ثم يركض.",
            pause: { after: "He looks at Holly." },
          },
          { who: "Holly", en: "Wait for us, Button! Good boy!", ar: "انتظرنا يا بوتون! ولد جيد!" },
        ],
        question: {
          en: "Who helps them in the dark?",
          ar: "من يساعدهما في الظلام؟",
          options: [
            { en: "Mr. Olsen", ar: "السيد أولسن" },
            { en: "Ms. Stone", ar: "الآنسة ستون" },
            { en: "Button", ar: "بوتون" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Cave",
        titleAr: "الكهف",
        lines: [
          { en: "Behind the rocks there is a small cave.", ar: "خلف الصخور كهف صغير." },
          {
            en: "Mr. Bird sits on the ground. He has one shoe and a bad leg.",
            ar: "يجلس السيد بيرد على الأرض. عنده حذاء واحد وساق مصابة.",
          },
          {
            en: "Six penguins stand around him, very close. They keep him warm.",
            ar: "ستة بطاريق تقف حوله، قريبة جداً. إنها تبقيه دافئاً.",
          },
          {
            who: "Ruby",
            en: "Dad! Oh, Dad. You're so cold.",
            ar: "أبي! آه يا أبي. أنت بارد جداً.",
          },
          {
            who: "Mr. Bird",
            en: "I'm not cold. I have six coats, and they all smell like fish.",
            ar: "لست بارداً. عندي ستة معاطف، وكلها رائحتها كالسمك.",
          },
          { en: "Ruby laughs and cries at the same time.", ar: "تضحك روبي وتبكي في الوقت نفسه." },
        ],
        question: {
          en: "What do the penguins do for Mr. Bird?",
          ar: "ماذا تفعل البطاريق للسيد بيرد؟",
          options: [
            { en: "They bring him fish", ar: "تُحضر له السمك" },
            { en: "They keep him warm", ar: "تبقيه دافئاً" },
            { en: "They look for his shoe", ar: "تبحث عن حذائه" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Under His Hat",
        titleAr: "تحت قبعته",
        lines: [
          {
            en: "A strong light comes into the cave. It is Mr. Olsen, with a big flashlight.",
            ar: "ضوء قوي يدخل الكهف. إنه السيد أولسن، ومعه مصباح كبير.",
          },
          {
            who: "Mr. Olsen",
            en: "I count seven penguins. Holly, why do I count seven?",
            ar: "أعدّ سبعة بطاريق. هولي، لماذا أعدّ سبعة؟",
          },
          { who: "Holly", en: "It's a long story, Mr. Olsen.", ar: "إنها قصة طويلة يا سيد أولسن." },
          {
            en: "Then he sees the old man. His voice is suddenly soft. Mr. Bird?",
            ar: "ثم يرى الرجل العجوز. يصير صوته ناعماً فجأة. السيد بيرد؟",
            pause: { after: "His voice is suddenly soft." },
          },
          {
            who: "Mr. Bird",
            en: "Little Peter Olsen! You still have a red face. Quiet now. She is sleeping.",
            ar: "بيتر أولسن الصغير! ما زال وجهك أحمر. اهدأ الآن. إنها نائمة.",
          },
          {
            en: "He lifts his hat a little. Number seven is on a nest of green grass.",
            ar: "يرفع قبعته قليلاً. رقم سبعة على عشّ من العشب الأخضر.",
          },
        ],
        question: {
          en: "How does Mr. Bird know Mr. Olsen?",
          ar: "كيف يعرف السيد بيرد السيد أولسن؟",
          options: [
            { en: "From when he was little", ar: "منذ كان صغيراً" },
            { en: "From the newspaper", ar: "من الجريدة" },
            { en: "From Ms. Stone", ar: "من الآنسة ستون" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why does Mr. Bird go to the cave at night?",
      ar: "لماذا يذهب السيد بيرد إلى الكهف في الليل؟",
      options: [
        { en: "He is angry with Ruby", ar: "هو غاضب من روبي" },
        { en: "He takes care of the penguins", ar: "يعتني بالبطاريق" },
        { en: "He wants to swim", ar: "يريد أن يسبح" },
      ],
      answer: 1,
    },
    words: [
      { word: "heavy", sentence: "The rain is cold and ___.", hintAr: "غزير، ثقيل." },
      { word: "follow", sentence: "___ the penguins!", hintAr: "يتبع." },
      { word: "warm", sentence: "They keep him ___.", hintAr: "دافئ." },
      { word: "cave", sentence: "Behind the rocks there is a small ___.", hintAr: "كهف." },
      { word: "nest", sentence: "Number seven is on a ___ of green grass.", hintAr: "عشّ." },
    ],
  },
  {
    slug: "number-eight",
    order: 36,
    level: "A1",
    tone: "inspiring",
    icon: "heart",
    title: "Number Eight",
    titleAr: "رقم ثمانية",
    summary: "Ms. Stone comes back with a pen. Holly has to say one true number. The last episode.",
    summaryAr:
      "تعود الآنسة ستون ومعها قلم حبر. وعلى هولي أن تقول رقماً واحداً صحيحاً. الحلقة الأخيرة.",
    cast: {
      Holly: "ash",
      "Ms. Stone": "autumn",
      "Mr. Olsen": "david",
      "Mr. Bird": "calm-male",
      Ruby: "zara",
    },
    sections: [
      {
        title: "The Pen",
        titleAr: "قلم الحبر",
        lines: [
          {
            en: "It is Saturday. The sun is out, and Ms. Stone has a pen and a raincoat.",
            ar: "إنه السبت. الشمس مشرقة، ومع الآنسة ستون قلم حبر ومعطف مطر.",
          },
          {
            who: "Ms. Stone",
            en: "The book says six. Tell me the number, please.",
            ar: "الدفتر يقول ستة. قولي لي الرقم من فضلك.",
          },
          {
            en: "Mr. Olsen looks at Holly. His eyes say: six, six, say six.",
            ar: "ينظر السيد أولسن إلى هولي. عيناه تقولان: ستة، ستة، قولي ستة.",
          },
          {
            who: "Holly",
            en: "The book is wrong, Ms. Stone. And it's my fault.",
            ar: "الدفتر خطأ يا آنسة ستون. وهذا ذنبي.",
          },
          { who: "Ms. Stone", en: "So what is the true number?", ar: "إذن ما الرقم الصحيح؟" },
          {
            who: "Holly",
            en: "Come with me. I want to show you.",
            ar: "تعالي معي. أريد أن أريكِ.",
          },
        ],
        question: {
          en: "What does Holly tell Ms. Stone?",
          ar: "ماذا تقول هولي للآنسة ستون؟",
          options: [
            { en: "The number is six", ar: "الرقم ستة" },
            { en: "The zoo is closed", ar: "الحديقة مغلقة" },
            { en: "The book is wrong", ar: "الدفتر خطأ" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "A Small Grey Ball",
        titleAr: "كرة رمادية صغيرة",
        lines: [
          {
            en: "Behind the big rock, there is a wooden box with a blue flower on it.",
            ar: "خلف الصخرة الكبيرة صندوق خشبي عليه زهرة زرقاء.",
          },
          {
            en: "Mr. Bird sits next to it in his green uniform. His leg has a bandage.",
            ar: "يجلس السيد بيرد بجانبه بزيّه الأخضر. على ساقه ضمادة.",
          },
          {
            who: "Mr. Bird",
            en: "Shh. Listen. She did it last night.",
            ar: "هششش. اسمعوا. فعلتها الليلة الماضية.",
          },
          { who: "Ruby", en: "Look! She's standing up!", ar: "انظروا! إنها تقف!" },
          {
            en: "Something grey moves between number seven's feet. It opens its mouth.",
            ar: "شيء رمادي يتحرك بين قدمي رقم سبعة. يفتح فمه.",
          },
          {
            en: "It is a chick, small, round and very hungry.",
            ar: "إنه فرخ، صغير ومستدير وجائع جداً.",
          },
        ],
        question: {
          en: "Who sits next to the box?",
          ar: "من يجلس بجانب الصندوق؟",
          options: [
            { en: "Ruby", ar: "روبي" },
            { en: "Mr. Bird", ar: "السيد بيرد" },
            { en: "The lion", ar: "الأسد" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "One True Number",
        titleAr: "رقم واحد صحيح",
        lines: [
          {
            who: "Ms. Stone",
            en: "So you hide a penguin, and you change the book.",
            ar: "إذن أنتِ تخفين بطريقاً وتغيّرين الدفتر.",
          },
          {
            who: "Holly",
            en: "Yes. Mr. Bird finds sick penguins, and I want to help him.",
            ar: "نعم. السيد بيرد يجد بطاريق مريضة، وأريد أن أساعده.",
          },
          {
            who: "Mr. Olsen",
            en: "He was my teacher, Ms. Stone. Please don't close my zoo.",
            ar: "كان معلّمي يا آنسة ستون. أرجوك لا تغلقي حديقتي.",
          },
          {
            en: "Ms. Stone looks at the chick for a long time. The chick looks at her pen.",
            ar: "تنظر الآنسة ستون إلى الفرخ طويلاً. وينظر الفرخ إلى قلمها.",
          },
          {
            en: "She writes one number in the book: eight.",
            ar: "تكتب رقماً واحداً في الدفتر: ثمانية.",
            pause: { after: "She writes one number in the book:" },
          },
          {
            who: "Ms. Stone",
            en: "I said eight yesterday. I'm never wrong.",
            ar: "قلت ثمانية أمس. أنا لا أخطئ أبداً.",
          },
        ],
        question: {
          en: "What number does Ms. Stone write?",
          ar: "أي رقم تكتب الآنسة ستون؟",
          options: [
            { en: "Eight", ar: "ثمانية" },
            { en: "Six", ar: "ستة" },
            { en: "Seven", ar: "سبعة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The New Sign",
        titleAr: "اللافتة الجديدة",
        lines: [
          {
            en: "One month later, there is a new sign at the gate: Penguin Hospital.",
            ar: "بعد شهر، هناك لافتة جديدة عند البوابة: مستشفى البطاريق.",
          },
          {
            en: "Mr. Bird comes every morning with Ruby. He is never late now.",
            ar: "يأتي السيد بيرد كل صباح مع روبي. لم يعد يتأخر أبداً.",
          },
          {
            who: "Mr. Bird",
            en: "Good morning! Are you the new girl?",
            ar: "صباح الخير! هل أنت الفتاة الجديدة؟",
          },
          {
            who: "Holly",
            en: "Yes, Mr. Bird. I'm Holly. What's the first rule?",
            ar: "نعم يا سيد بيرد. أنا هولي. ما القاعدة الأولى؟",
          },
          {
            who: "Mr. Bird",
            en: "Count them. And count the people you love, too.",
            ar: "عُدّيها. وعُدّي الناس الذين تحبينهم أيضاً.",
          },
          {
            en: "Holly smiles and counts. Then she looks down. Somebody has her sandwich again.",
            ar: "تبتسم هولي وتعدّ. ثم تنظر إلى الأسفل. أحدهم أخذ شطيرتها مرة أخرى.",
            pause: { after: "Then she looks down." },
          },
        ],
        question: {
          en: "What does the new sign say?",
          ar: "ماذا تقول اللافتة الجديدة؟",
          options: [
            { en: "Zoo for Sale", ar: "حديقة للبيع" },
            { en: "Penguin Hospital", ar: "مستشفى البطاريق" },
            { en: "No Yellow Boots", ar: "ممنوع الأحذية الصفراء" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "Why does Ms. Stone not close the zoo?",
      ar: "لماذا لا تغلق الآنسة ستون الحديقة؟",
      options: [
        { en: "Mr. Olsen gives her money", ar: "السيد أولسن يعطيها مالاً" },
        { en: "She can't find the door", ar: "لا تجد الباب" },
        { en: "She sees that they help sick animals", ar: "ترى أنهم يساعدون حيوانات مريضة" },
      ],
      answer: 2,
    },
    words: [
      { word: "raincoat", sentence: "Ms. Stone has a pen and a ___.", hintAr: "معطف مطر." },
      { word: "fault", sentence: "And it's my ___.", hintAr: "ذنب، خطأ." },
      { word: "chick", sentence: "It is a ___, small, round and very hungry.", hintAr: "فرخ." },
      { word: "round", sentence: "It is a chick, small, ___ and very hungry.", hintAr: "مستدير." },
      {
        word: "hide",
        sentence: "So you ___ a penguin, and you change the book.",
        hintAr: "يُخفي.",
      },
    ],
  },
];

export const PENGUIN_EXAMS: Record<string, PassageExamSeed> = {
  "five-not-six": [
    q(
      "What animals does the zoo have?",
      "ما الحيوانات الموجودة في الحديقة؟",
      1,
      ["Dogs, cats and birds", "كلاب وقطط وطيور"],
      ["A lion, goats and penguins", "أسد وعنزتان وبطاريق"],
      ["Horses and cows", "أحصنة وأبقار"],
    ),
    tf("The old lion sleeps all day.", "الأسد العجوز ينام طوال النهار.", true),
    q(
      "What does Button do to Holly?",
      "ماذا يفعل بوتون بهولي؟",
      0,
      ["He runs at her yellow boots", "يركض نحو حذائها الأصفر"],
      ["He eats her lunch", "يأكل غداءها"],
      ["He sleeps on her feet", "ينام على قدميها"],
    ),
    tf("The gate is open in the morning.", "البوابة مفتوحة في الصباح.", false),
    q(
      "What is on the ground next to the wall?",
      "ماذا يوجد على الأرض قرب الجدار؟",
      2,
      ["A fish", "سمكة"],
      ["A red band", "شريط أحمر"],
      ["A blue feather", "ريشة زرقاء"],
    ),
  ],
  "number-seven": [
    q(
      "What does the new penguin eat?",
      "ماذا يأكل البطريق الجديد؟",
      2,
      ["Bread", "خبزاً"],
      ["A cookie", "قطعة بسكويت"],
      ["A fish", "سمكة"],
    ),
    tf("The new penguin is big and fat.", "البطريق الجديد كبير وسمين.", false),
    q(
      "What does the bandage have on it?",
      "ماذا يوجد على الضمادة؟",
      0,
      ["A blue flower", "زهرة زرقاء"],
      ["A red heart", "قلب أحمر"],
      ["A number", "رقم"],
    ),
    tf("Holly tells Mr. Olsen about number seven.", "تخبر هولي السيد أولسن عن رقم سبعة.", false),
    q(
      "What day is the woman coming?",
      "في أي يوم ستأتي المرأة؟",
      1,
      ["On Monday", "يوم الاثنين"],
      ["On Friday", "يوم الجمعة"],
      ["On Sunday", "يوم الأحد"],
    ),
  ],
  "behind-the-big-rock": [
    q(
      "What kind of sandwich does Holly have?",
      "ما نوع شطيرة هولي؟",
      1,
      ["Chicken", "دجاج"],
      ["Cheese", "جبن"],
      ["Fish", "سمك"],
    ),
    tf("Holly goes through the pipe.", "تمرّ هولي عبر الأنبوب.", false),
    q(
      "Who carries the sandwich down the street?",
      "من يحمل الشطيرة في الشارع؟",
      2,
      ["Number seven", "رقم سبعة"],
      ["The driver", "السائق"],
      ["Button", "بوتون"],
    ),
    tf("The door of the blue house is a little open.", "باب البيت الأزرق مفتوح قليلاً.", true),
    q(
      "What does Holly smell at the house?",
      "ماذا تشمّ هولي عند البيت؟",
      0,
      ["Hot soup", "حساءً ساخناً"],
      ["Old fish", "سمكاً قديماً"],
      ["Coffee", "قهوة"],
    ),
  ],
  "late-for-work": [
    q(
      "What is strange about Mr. Bird's feet?",
      "ما الغريب في قدمي السيد بيرد؟",
      0,
      ["He has only one sock", "يلبس جورباً واحداً فقط"],
      ["He has yellow boots", "يلبس حذاءً أصفر"],
      ["He has a bandage", "عليه ضمادة"],
    ),
    tf(
      "Mr. Bird worked with penguins for forty years.",
      "عمل السيد بيرد مع البطاريق أربعين سنة.",
      true,
    ),
    q(
      "What color is the old uniform?",
      "ما لون زيّ العمل القديم؟",
      1,
      ["Blue", "أزرق"],
      ["Green", "أخضر"],
      ["Black", "أسود"],
    ),
    tf("Mr. Bird forgets Button's name.", "ينسى السيد بيرد اسم بوتون.", false),
    q(
      "What does Ruby ask Holly?",
      "ماذا تطلب روبي من هولي؟",
      2,
      ["To go home", "أن تذهب إلى البيت"],
      ["To buy more fish", "أن تشتري سمكاً أكثر"],
      ["Not to tell the zoo", "ألا تخبر الحديقة"],
    ),
  ],
  "the-woman-with-the-pencil": [
    q(
      "How much time does Ms. Stone have?",
      "كم من الوقت عند الآنسة ستون؟",
      2,
      ["Ten hours", "عشر ساعات"],
      ["Ten days", "عشرة أيام"],
      ["Ten minutes", "عشر دقائق"],
    ),
    tf("Ms. Stone wants a photo with the lion.", "تريد الآنسة ستون صورة مع الأسد.", false),
    q(
      "What does Button take from Ms. Stone?",
      "ماذا يأخذ بوتون من الآنسة ستون؟",
      1,
      ["Her hat", "قبعتها"],
      ["Her pencil", "قلمها"],
      ["Her coat", "معطفها"],
    ),
    tf("There is a fish on Ms. Stone's hat.", "هناك سمكة على قبعة الآنسة ستون.", true),
    q(
      "What is the weather like at the end?",
      "كيف الطقس في النهاية؟",
      0,
      ["Rain and wind", "مطر وريح"],
      ["Sun", "شمس"],
      ["Snow", "ثلج"],
    ),
  ],
  "follow-the-penguins": [
    q(
      "Who goes to the beach with Holly?",
      "من يذهب إلى الشاطئ مع هولي؟",
      1,
      ["Ms. Stone", "الآنسة ستون"],
      ["Ruby", "روبي"],
      ["The driver", "السائق"],
    ),
    tf("The night is warm and dry.", "الليلة دافئة وجافة.", false),
    q(
      "What does Mr. Bird call the six penguins?",
      "بماذا يسمّي السيد بيرد البطاريق الستة؟",
      2,
      ["His best sons", "أفضل أبنائه"],
      ["His old shoes", "أحذيته القديمة"],
      ["His six coats", "معاطفه الستة"],
    ),
    tf(
      "Mr. Bird remembers Mr. Olsen's first name.",
      "يتذكر السيد بيرد الاسم الأول للسيد أولسن.",
      true,
    ),
    q(
      "Where is number seven?",
      "أين رقم سبعة؟",
      0,
      ["Under Mr. Bird's hat", "تحت قبعة السيد بيرد"],
      ["In Ruby's bag", "في حقيبة روبي"],
      ["In the sea", "في البحر"],
    ),
  ],
  "number-eight": [
    q(
      "What day does Ms. Stone come back?",
      "في أي يوم تعود الآنسة ستون؟",
      0,
      ["Saturday", "السبت"],
      ["Monday", "الاثنين"],
      ["Friday", "الجمعة"],
    ),
    tf("Mr. Bird was Mr. Olsen's teacher.", "كان السيد بيرد معلّم السيد أولسن.", true),
    q(
      "What is the chick like?",
      "كيف هو الفرخ؟",
      1,
      ["Big and blue", "كبير وأزرق"],
      ["Small and grey", "صغير ورمادي"],
      ["Long and white", "طويل وأبيض"],
    ),
    tf(
      "Mr. Bird comes to the zoo alone every day.",
      "يأتي السيد بيرد إلى الحديقة وحده كل يوم.",
      false,
    ),
    q(
      "What is gone at the end?",
      "ما الذي اختفى في النهاية؟",
      2,
      ["Holly's hat", "قبعة هولي"],
      ["The new sign", "اللافتة الجديدة"],
      ["Holly's sandwich", "شطيرة هولي"],
    ),
  ],
};
