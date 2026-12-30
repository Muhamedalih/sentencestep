import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The seventh A1 series: "The Parrot Knows", seven episodes about a cheap parrot who repeats the words of a thief (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s6 (gen.mjs).
 */

export const PARROT_KNOWS_EPISODES: PassageSeed[] = [
  {
    slug: "ten-dollars",
    order: 58,
    level: "A1",
    tone: "funny",
    icon: "wallet",
    title: "Ten Dollars",
    titleAr: "عشرة دولارات",
    summary:
      "Molly buys a very quiet parrot at the street market. At two o'clock at night, he is not quiet.",
    summaryAr: "تشتري مولي ببغاء هادئاً جداً من سوق الشارع. وفي الثانية ليلاً لا يعود هادئاً.",
    cast: { Seller: "russ", Molly: "ash", Daisy: "zara", Captain: "david" },
    sections: [
      {
        title: "The Quiet Bird",
        titleAr: "الطائر الهادئ",
        lines: [
          {
            en: "It is Saturday. Molly is at the street market with her friend Daisy.",
            ar: "إنه يوم السبت. مولي في سوق الشارع مع صديقتها ديزي.",
          },
          {
            en: "Between old plates and old lamps, there is a big cage.",
            ar: "بين صحون قديمة ومصابيح قديمة يوجد قفص كبير.",
          },
          {
            en: "A green parrot is sitting in it. He has red feathers on his head.",
            ar: "يجلس فيه ببغاء أخضر. على رأسه ريش أحمر.",
          },
          {
            who: "Seller",
            en: "Ten dollars. He is very quiet. He never talks.",
            ar: "عشرة دولارات. إنه هادئ جداً. لا يتكلّم أبداً.",
          },
          { who: "Molly", en: "Only ten dollars? I want him!", ar: "عشرة دولارات فقط؟ أريده!" },
        ],
        question: {
          en: "What does Molly buy?",
          ar: "ماذا تشتري مولي؟",
          options: [
            { en: "An old lamp", ar: "مصباحاً قديماً" },
            { en: "A green parrot", ar: "ببغاء أخضر" },
            { en: "A red plate", ar: "صحناً أحمر" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "A Blue Cup",
        titleAr: "كوب أزرق",
        lines: [
          {
            who: "Seller",
            en: "Take this blue cup too. It is for his water.",
            ar: "خذي هذا الكوب الأزرق أيضاً. إنه لمائه.",
          },
          {
            en: "Molly takes the parrot home on the bus. Everybody looks at them.",
            ar: "تأخذ مولي الببغاء إلى البيت بالحافلة. ينظر الجميع إليهما.",
          },
          {
            who: "Molly",
            en: "What is your name, little bird?",
            ar: "ما اسمك أيها الطائر الصغير؟",
          },
          {
            en: "The parrot says nothing. But there is a name on his cage: Captain.",
            ar: "لا يقول الببغاء شيئاً. لكن على قفصه اسماً: كابتن.",
          },
          {
            who: "Molly",
            en: "Hello, Captain. I'm Molly. Welcome to my small apartment.",
            ar: "مرحباً يا كابتن. أنا مولي. أهلاً بك في شقتي الصغيرة.",
          },
        ],
        question: {
          en: "What is the blue cup for?",
          ar: "لأي شيء الكوب الأزرق؟",
          options: [
            { en: "For Molly's coffee", ar: "لقهوة مولي" },
            { en: "For money", ar: "للنقود" },
            { en: "For the parrot's water", ar: "لماء الببغاء" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "Say Hello",
        titleAr: "قل مرحباً",
        lines: [
          {
            en: "Molly gives Captain an apple, some nuts and some water.",
            ar: "تعطي مولي كابتن تفاحة وبعض المكسّرات وبعض الماء.",
          },
          {
            who: "Molly",
            en: 'Say "hello", Captain. Hello! Hello!',
            ar: 'قل "مرحباً" يا كابتن. مرحباً! مرحباً!',
          },
          {
            who: "Daisy",
            en: "Maybe he only speaks French. Bonjour, Captain!",
            ar: "ربما لا يتكلّم إلا الفرنسية. بونجور يا كابتن!",
          },
          {
            en: "Captain eats the apple. Then he closes his eyes.",
            ar: "يأكل كابتن التفاحة. ثم يغمض عينيه.",
          },
          {
            who: "Daisy",
            en: "You have a very boring bird, Molly.",
            ar: "عندكِ طائر مملّ جداً يا مولي.",
          },
        ],
        question: {
          en: "What does Captain do?",
          ar: "ماذا يفعل كابتن؟",
          options: [
            { en: "He eats and sleeps", ar: "يأكل وينام" },
            { en: "He speaks French", ar: "يتكلّم الفرنسية" },
            { en: "He says hello", ar: "يقول مرحباً" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Two O'Clock at Night",
        titleAr: "الثانية ليلاً",
        lines: [
          {
            en: "At two o'clock at night, Molly hears a man in her kitchen.",
            ar: "في الثانية ليلاً، تسمع مولي رجلاً في مطبخها.",
          },
          {
            en: '"The money is under the tree," says the man.',
            ar: '"المال تحت الشجرة"، يقول الرجل.',
          },
          {
            en: "Molly takes a big shoe and walks slowly to the kitchen.",
            ar: "تأخذ مولي حذاءً كبيراً وتمشي ببطء إلى المطبخ.",
          },
          {
            en: "There is no man there. There is only a green parrot.",
            ar: "لا يوجد رجل هناك. لا يوجد إلا ببغاء أخضر.",
          },
          { who: "Molly", en: "Captain? Was that you?", ar: "كابتن؟ هل كان هذا أنت؟" },
          { who: "Captain", en: "Shhh! The money is under the tree!", ar: "شش! المال تحت الشجرة!" },
        ],
        question: {
          en: "Where is the money?",
          ar: "أين المال؟",
          options: [
            { en: "In the kitchen", ar: "في المطبخ" },
            { en: "Under a tree", ar: "تحت شجرة" },
            { en: "In a shoe", ar: "في حذاء" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What is strange about Captain?",
      ar: "ما الغريب في كابتن؟",
      options: [
        { en: "He is blue at night", ar: "لونه أزرق في الليل" },
        { en: "He can't eat apples", ar: "لا يستطيع أكل التفاح" },
        { en: "He talks like a man", ar: "يتكلّم مثل رجل" },
      ],
      answer: 2,
    },
    words: [
      { word: "feathers", sentence: "He has red ___ on his head.", hintAr: "ريش." },
      { word: "cage", sentence: "there is a name on his ___: Captain.", hintAr: "قفص." },
      { word: "cup", sentence: "Take this blue ___ too.", hintAr: "كوب." },
      { word: "apple", sentence: "Captain eats the ___.", hintAr: "تفاحة." },
      { word: "kitchen", sentence: "Molly hears a man in her ___.", hintAr: "مطبخ." },
    ],
  },
  {
    slug: "a-man-at-the-door",
    order: 59,
    level: "A1",
    tone: "funny",
    icon: "coffee",
    title: "A Man at the Door",
    titleAr: "رجل عند الباب",
    summary:
      "Two friends ask a parrot a lot of questions. In the evening, somebody wants him back.",
    summaryAr: "تطرح صديقتان أسئلة كثيرة على ببغاء. وفي المساء، هناك من يريد استعادته.",
    cast: { Molly: "ash", Daisy: "zara", Captain: "david", Seller: "russ" },
    sections: [
      {
        title: "A Million Trees",
        titleAr: "مليون شجرة",
        lines: [
          {
            en: "In the morning, Molly drinks three cups of coffee and calls Daisy.",
            ar: "في الصباح، تشرب مولي ثلاثة أكواب من القهوة وتتصل بديزي.",
          },
          {
            who: "Molly",
            en: "Captain talks! There is money under a tree!",
            ar: "كابتن يتكلّم! هناك مال تحت شجرة!",
          },
          {
            who: "Daisy",
            en: "What tree? There are a million trees in this city!",
            ar: "أي شجرة؟ في هذه المدينة مليون شجرة!",
          },
          {
            en: "Ten minutes later, Daisy is at the door. She is still wearing her pajamas.",
            ar: "بعد عشر دقائق، ديزي عند الباب. ما زالت تلبس البيجاما.",
          },
          {
            who: "Daisy",
            en: "Where is that beautiful, clever bird?",
            ar: "أين ذلك الطائر الجميل الذكي؟",
          },
        ],
        question: {
          en: "What is Daisy wearing?",
          ar: "ماذا تلبس ديزي؟",
          options: [
            { en: "Pajamas", ar: "بيجاما" },
            { en: "A big hat", ar: "قبعة كبيرة" },
            { en: "A red coat", ar: "معطفاً أحمر" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Questions for a Parrot",
        titleAr: "أسئلة لببغاء",
        lines: [
          {
            en: "Daisy sits down in front of the cage with a pen and some bread.",
            ar: "تجلس ديزي أمام القفص ومعها قلم وبعض الخبز.",
          },
          {
            who: "Daisy",
            en: "Good morning, Captain. Where is the tree?",
            ar: "صباح الخير يا كابتن. أين الشجرة؟",
          },
          {
            en: "Captain looks at the bread. He looks at Daisy. Then he looks at the bread again.",
            ar: "ينظر كابتن إلى الخبز. ينظر إلى ديزي. ثم ينظر إلى الخبز من جديد.",
          },
          {
            en: "Daisy gives him the bread. He eats it and comes very near.",
            ar: "تعطيه ديزي الخبز. يأكله ويقترب كثيراً.",
          },
          { who: "Captain", en: "Don't trust Carl.", ar: "لا تثقي بكارل." },
        ],
        question: {
          en: "What does Captain want from Daisy?",
          ar: "ماذا يريد كابتن من ديزي؟",
          options: [
            { en: "Her pen", ar: "قلمها" },
            { en: "Her bread", ar: "خبزها" },
            { en: "Some coffee", ar: "بعض القهوة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Who Is Carl?",
        titleAr: "من هو كارل؟",
        lines: [
          {
            who: "Molly",
            en: "Who is Carl? I don't know a Carl.",
            ar: "من هو كارل؟ لا أعرف أحداً اسمه كارل.",
          },
          {
            who: "Daisy",
            en: "My uncle is Carl. But he is a very nice man. He sells cheese.",
            ar: "عمي اسمه كارل. لكنه رجل لطيف جداً. يبيع الجبن.",
          },
          {
            en: 'Daisy writes "Uncle Carl?" on her hand. She looks sad.',
            ar: 'تكتب ديزي "العم كارل؟" على يدها. تبدو حزينة.',
          },
          {
            who: "Molly",
            en: "Daisy, it's not your uncle. Your uncle is seventy-five.",
            ar: "ديزي، إنه ليس عمك. عمك عمره خمسة وسبعون عاماً.",
          },
          {
            who: "Captain",
            en: "Don't trust him! He is a bad, bad man!",
            ar: "لا تثقي به! إنه رجل سيّئ، سيّئ!",
          },
        ],
        question: {
          en: "What does Daisy's uncle sell?",
          ar: "ماذا يبيع عم ديزي؟",
          options: [
            { en: "Parrots", ar: "ببغاوات" },
            { en: "Coffee", ar: "قهوة" },
            { en: "Cheese", ar: "جبناً" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Five Hundred Dollars",
        titleAr: "خمسمئة دولار",
        lines: [
          {
            en: "In the evening, somebody is at the door. It is the seller from the market.",
            ar: "في المساء، هناك من يقف عند الباب. إنه البائع من السوق.",
          },
          {
            who: "Seller",
            en: "Hello again. I want my bird back. Here are five hundred dollars.",
            ar: "مرحباً من جديد. أريد أن أستعيد طائري. هذه خمسمئة دولار.",
          },
          {
            who: "Molly",
            en: "Five hundred? Yesterday it was ten!",
            ar: "خمسمئة؟ أمس كان السعر عشرة!",
          },
          {
            who: "Seller",
            en: "I love him so much. Does he talk now?",
            ar: "أحبه كثيراً. هل يتكلّم الآن؟",
          },
          { who: "Molly", en: "Wait. What is your name?", ar: "انتظر. ما اسمك؟" },
          { who: "Seller", en: "Carl. My name is Carl.", ar: "كارل. اسمي كارل." },
        ],
        question: {
          en: "How much money does the seller give for the bird?",
          ar: "كم من المال يعرض البائع مقابل الطائر؟",
          options: [
            { en: "Five hundred dollars", ar: "خمسمئة دولار" },
            { en: "Ten dollars", ar: "عشرة دولارات" },
            { en: "One million dollars", ar: "مليون دولار" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why is Molly afraid of the man at the door?",
      ar: "لماذا تخاف مولي من الرجل عند الباب؟",
      options: [
        { en: "He is very angry", ar: "إنه غاضب جداً" },
        { en: "He has a big dog", ar: "معه كلب كبير" },
        { en: "The parrot knows his name", ar: "الببغاء يعرف اسمه" },
      ],
      answer: 2,
    },
    words: [
      { word: "bread", sentence: "with a pen and some ___.", hintAr: "خبز." },
      { word: "uncle", sentence: "My ___ is Carl.", hintAr: "عم." },
      { word: "wearing", sentence: "She is still ___ her pajamas.", hintAr: "ترتدي." },
      { word: "sad", sentence: "She looks ___.", hintAr: "حزينة." },
      { word: "evening", sentence: "In the ___, somebody is at the door.", hintAr: "المساء." },
    ],
  },
  {
    slug: "under-the-big-tree",
    order: 60,
    level: "A1",
    tone: "funny",
    icon: "map",
    title: "Under the Big Tree",
    titleAr: "تحت الشجرة الكبيرة",
    summary: "A dark garden, two friends and a very loud parrot. This is not a good plan.",
    summaryAr: "حديقة مظلمة وصديقتان وببغاء صوته عالٍ جداً. هذه ليست خطة جيدة.",
    cast: {
      Molly: "ash",
      Carl: "russ",
      Daisy: "zara",
      Captain: "david",
      "Officer Banks": "autumn",
    },
    sections: [
      {
        title: "No",
        titleAr: "لا",
        lines: [
          {
            who: "Molly",
            en: "No, thank you. He is my parrot now.",
            ar: "لا، شكراً. إنه ببغائي الآن.",
          },
          {
            en: "Carl stops smiling. His face is very cold.",
            ar: "يتوقف كارل عن الابتسام. وجهه بارد جداً.",
          },
          {
            who: "Carl",
            en: "Think about it, Molly. I know your address now.",
            ar: "فكّري في الأمر يا مولي. أعرف عنوانك الآن.",
          },
          {
            en: "He walks away. Molly closes the door and puts a chair in front of it.",
            ar: "يذهب بعيداً. تغلق مولي الباب وتضع كرسياً أمامه.",
          },
        ],
        question: {
          en: "What does Molly tell Carl?",
          ar: "ماذا تقول مولي لكارل؟",
          options: [
            { en: '"Come back tomorrow"', ar: '"عُد غداً"' },
            { en: '"Give me more money"', ar: '"أعطني مالاً أكثر"' },
            { en: '"The parrot is mine"', ar: '"الببغاء لي"' },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "Nine River Road",
        titleAr: "تسعة طريق النهر",
        lines: [
          {
            en: "Daisy cleans the cage. Under the old paper, she finds a letter.",
            ar: "تنظّف ديزي القفص. تحت الورق القديم تجد رسالة.",
          },
          {
            who: "Daisy",
            en: '"Mr. H. Bloom, nine River Road." Is that Captain\'s old house?',
            ar: '"السيد هـ. بلوم، تسعة طريق النهر." هل هذا بيت كابتن القديم؟',
          },
          {
            en: "That night, they take a bus to River Road. Captain comes too.",
            ar: "في تلك الليلة، يركبون حافلة إلى طريق النهر. يأتي كابتن أيضاً.",
          },
          {
            en: "The house is empty and dark. But there is a very big tree in the garden.",
            ar: "البيت فارغ ومظلم. لكن في الحديقة شجرة كبيرة جداً.",
          },
          { who: "Molly", en: "Daisy, look! The tree!", ar: "ديزي، انظري! الشجرة!" },
        ],
        question: {
          en: "Where does Daisy find the address?",
          ar: "أين تجد ديزي العنوان؟",
          options: [
            { en: "On a letter in the cage", ar: "على رسالة في القفص" },
            { en: "On the blue cup", ar: "على الكوب الأزرق" },
            { en: "On her phone", ar: "على هاتفها" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "A Spade and a Banana",
        titleAr: "مجرفة وموزة",
        lines: [
          {
            en: "Molly works with a heavy spade. Daisy holds the light and eats a banana.",
            ar: "تعمل مولي بمجرفة ثقيلة. تمسك ديزي المصباح وتأكل موزة.",
          },
          {
            who: "Captain",
            en: "The money is under the tree! Under the tree!",
            ar: "المال تحت الشجرة! تحت الشجرة!",
          },
          { who: "Molly", en: "Shhh! We know, Captain!", ar: "شش! نعرف يا كابتن!" },
          {
            en: "After an hour, the spade hits something hard.",
            ar: "بعد ساعة، تصطدم المجرفة بشيء صلب.",
          },
          { who: "Daisy", en: "Please be gold. Please be gold!", ar: "ليتك ذهب. ليتك ذهب!" },
          {
            en: "It is only an old bone. In the next garden, a dog is very angry.",
            ar: "إنها عظمة قديمة فقط. في الحديقة المجاورة، كلب غاضب جداً.",
          },
        ],
        question: {
          en: "What does Daisy want to see?",
          ar: "ماذا تريد ديزي أن ترى؟",
          options: [
            { en: "A dog", ar: "كلباً" },
            { en: "Gold", ar: "ذهباً" },
            { en: "A letter", ar: "رسالة" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Hands Up",
        titleAr: "ارفعوا أيديكم",
        lines: [
          {
            en: "Suddenly, a big white light shines in their eyes.",
            ar: "فجأة، يلمع ضوء أبيض كبير في عيونهما.",
          },
          {
            who: "Officer Banks",
            en: "Police! What are you doing in this garden?",
            ar: "الشرطة! ماذا تفعلان في هذه الحديقة؟",
          },
          { who: "Molly", en: "We... we are walking our parrot.", ar: "نحن... نحن نمشّي ببغاءنا." },
          {
            who: "Captain",
            en: "You are under arrest! Take him away, boys!",
            ar: "أنت رهن الاعتقال! خذوه يا رجال!",
          },
          {
            en: "The officer looks at Captain. Then she starts to laugh.",
            ar: "تنظر الشرطية إلى كابتن. ثم تبدأ بالضحك.",
          },
          {
            who: "Officer Banks",
            en: "Wait. I know that voice!",
            ar: "انتظرا. أنا أعرف ذلك الصوت!",
          },
        ],
        question: {
          en: "What does Molly say to the officer?",
          ar: "ماذا تقول مولي للشرطية؟",
          options: [
            { en: "They are looking for money", ar: "إنهما تبحثان عن مال" },
            { en: "They are walking the parrot", ar: "إنهما تمشّيان الببغاء" },
            { en: "They live in the house", ar: "إنهما تسكنان في البيت" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why do they go to River Road?",
      ar: "لماذا يذهبون إلى طريق النهر؟",
      options: [
        { en: "It is Captain's old address", ar: "إنه عنوان كابتن القديم" },
        { en: "Daisy lives there", ar: "تسكن ديزي هناك" },
        { en: "Carl waits for them there", ar: "ينتظرهم كارل هناك" },
      ],
      answer: 0,
    },
    words: [
      { word: "garden", sentence: "there is a very big tree in the ___.", hintAr: "حديقة." },
      { word: "spade", sentence: "Molly works with a heavy ___.", hintAr: "مجرفة." },
      { word: "cleans", sentence: "Daisy ___ the cage.", hintAr: "تنظّف." },
      { word: "bone", sentence: "It is only an old ___.", hintAr: "عظمة." },
      { word: "arrest", sentence: "You are under ___!", hintAr: "اعتقال." },
    ],
  },
  {
    slug: "detective-storm",
    order: 61,
    level: "A1",
    tone: "funny",
    icon: "camera",
    title: "Detective Storm",
    titleAr: "المحقّق ستورم",
    summary: "The officer knows every word the parrot says. Then the parrot says something new.",
    summaryAr: "تعرف الشرطية كل كلمة يقولها الببغاء. ثم يقول الببغاء شيئاً جديداً.",
    cast: { "Officer Banks": "autumn", Molly: "ash", Daisy: "zara", Captain: "david" },
    sections: [
      {
        title: "Every Friday",
        titleAr: "كل يوم جمعة",
        lines: [
          {
            en: "The officer sits down on the grass next to the big hole.",
            ar: "تجلس الشرطية على العشب بجانب الحفرة الكبيرة.",
          },
          {
            who: "Officer Banks",
            en: "It is the voice of a famous actor! He was Detective Storm!",
            ar: "إنه صوت ممثّل مشهور! كان المحقّق ستورم!",
          },
          {
            who: "Officer Banks",
            en: "I watched him on television with my dad. Every Friday!",
            ar: "كنت أشاهده على التلفاز مع أبي. كل يوم جمعة!",
          },
          { who: "Molly", en: "And the money under the tree?", ar: "والمال تحت الشجرة؟" },
          { who: "Officer Banks", en: "That is from episode three.", ar: "هذا من الحلقة الثالثة." },
          { who: "Daisy", en: "And Carl, the bad man?", ar: "وكارل، الرجل السيّئ؟" },
          { who: "Officer Banks", en: "Episode five!", ar: "الحلقة الخامسة!" },
        ],
        question: {
          en: "Where do Captain's words come from?",
          ar: "من أين تأتي كلمات كابتن؟",
          options: [
            { en: "From a book", ar: "من كتاب" },
            { en: "From a television show", ar: "من برنامج تلفزيوني" },
            { en: "From the radio", ar: "من الإذاعة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "No Money",
        titleAr: "لا يوجد مال",
        lines: [
          {
            en: "Molly looks at the big hole. She is wet, cold and very tired.",
            ar: "تنظر مولي إلى الحفرة الكبيرة. إنها مبلّلة وبردانة ومتعبة جداً.",
          },
          {
            who: "Molly",
            en: "So there is no money. It is only an old show.",
            ar: "إذن لا يوجد مال. إنه برنامج قديم فقط.",
          },
          {
            who: "Officer Banks",
            en: "No money. And please close that hole.",
            ar: "لا يوجد مال. ورجاءً أغلقا تلك الحفرة.",
          },
          {
            en: "Later, she drives them home. Captain sits next to her.",
            ar: "لاحقاً، توصلهم بالسيارة إلى البيت. يجلس كابتن بجانبها.",
          },
          { who: "Captain", en: "Faster! Follow that car!", ar: "أسرع! اتبعي تلك السيارة!" },
        ],
        question: {
          en: "How do they go home?",
          ar: "كيف يعودون إلى البيت؟",
          options: [
            { en: "On foot", ar: "مشياً" },
            { en: "On the bus", ar: "بالحافلة" },
            { en: "In the police car", ar: "بسيارة الشرطة" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Man on the Screen",
        titleAr: "الرجل على الشاشة",
        lines: [
          {
            en: "At home, Daisy finds the old show on her computer.",
            ar: "في البيت، تجد ديزي البرنامج القديم على حاسوبها.",
          },
          {
            en: "Detective Storm has a long grey coat. On his arm, there is a young green parrot.",
            ar: "عند المحقّق ستورم معطف رمادي طويل. على ذراعه ببغاء أخضر صغير.",
          },
          {
            who: "Daisy",
            en: "Look! Captain was on television too!",
            ar: "انظري! كابتن كان على التلفاز أيضاً!",
          },
          {
            en: "Captain says every word one second before the detective.",
            ar: "يقول كابتن كل كلمة قبل المحقّق بثانية واحدة.",
          },
          {
            en: "At the end, there is a name on the screen: Henry Bloom.",
            ar: "في النهاية، يظهر اسم على الشاشة: هنري بلوم.",
          },
          {
            who: "Molly",
            en: "Mr. H. Bloom! Nine River Road!",
            ar: "السيد هـ. بلوم! تسعة طريق النهر!",
          },
        ],
        question: {
          en: "Who is Henry Bloom?",
          ar: "من هو هنري بلوم؟",
          options: [
            { en: "The actor in the show", ar: "الممثّل في البرنامج" },
            { en: "Daisy's uncle", ar: "عم ديزي" },
            { en: "A police officer", ar: "شرطي" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Good Night, Alice",
        titleAr: "تصبحين على خير يا أليس",
        lines: [
          {
            en: "At two o'clock at night, Captain speaks again. His voice is soft and slow.",
            ar: "في الثانية ليلاً، يتكلّم كابتن من جديد. صوته ناعم وبطيء.",
          },
          {
            who: "Captain",
            en: "Good night, Alice. The key is safe.",
            ar: "تصبحين على خير يا أليس. المفتاح في أمان.",
          },
          {
            en: "Molly sits up in bed and calls Officer Banks.",
            ar: "تجلس مولي في السرير وتتصل بالشرطية بانكس.",
          },
          { who: "Molly", en: "Is there an Alice in the show?", ar: "هل توجد أليس في البرنامج؟" },
          {
            who: "Officer Banks",
            en: "It's two in the morning! No. There is no Alice, and there is no key.",
            ar: "إنها الثانية صباحاً! لا. لا توجد أليس، ولا يوجد مفتاح.",
          },
        ],
        question: {
          en: "When does Molly call the officer?",
          ar: "متى تتصل مولي بالشرطية؟",
          options: [
            { en: "In the morning", ar: "في الصباح" },
            { en: "In the middle of the night", ar: "في منتصف الليل" },
            { en: "On Friday evening", ar: "مساء الجمعة" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why are the words about Alice important?",
      ar: "لماذا الكلمات عن أليس مهمة؟",
      options: [
        { en: "Alice is Molly's sister", ar: "أليس أخت مولي" },
        { en: "Carl loves Alice", ar: "كارل يحب أليس" },
        { en: "They are not from the show", ar: "ليست من البرنامج" },
      ],
      answer: 2,
    },
    words: [
      { word: "famous", sentence: "It is the voice of a ___ actor!", hintAr: "مشهور." },
      { word: "episode", sentence: "That is from ___ three.", hintAr: "حلقة." },
      { word: "computer", sentence: "Daisy finds the old show on her ___.", hintAr: "حاسوب." },
      { word: "grey", sentence: "Detective Storm has a long ___ coat.", hintAr: "رمادي." },
      { word: "key", sentence: "The ___ is safe.", hintAr: "مفتاح." },
    ],
  },
  {
    slug: "no-birds-please",
    order: 62,
    level: "A1",
    tone: "inspiring",
    icon: "heart",
    title: "No Birds, Please",
    titleAr: "ممنوع الطيور من فضلكم",
    summary: "Mr. Bloom doesn't speak to anybody. Daisy has a plan, and the plan is a cake.",
    summaryAr: "السيد بلوم لا يتكلّم مع أحد. عند ديزي خطة، والخطة كعكة.",
    cast: {
      "Mrs. Frost": "autumn",
      Molly: "ash",
      Daisy: "zara",
      Captain: "david",
      "Mr. Bloom": "calm-male",
    },
    sections: [
      {
        title: "Sunny Hill",
        titleAr: "صني هيل",
        lines: [
          {
            en: "Officer Banks makes some calls. She finds Henry Bloom. He is eighty-eight years old.",
            ar: "تجري الشرطية بانكس بعض الاتصالات. تجد هنري بلوم. عمره ثمانية وثمانون عاماً.",
          },
          {
            en: "Now he lives in a home for old people. It is called Sunny Hill.",
            ar: "هو يعيش الآن في دار للمسنّين. اسمها صني هيل.",
          },
          {
            who: "Mrs. Frost",
            en: "Mr. Bloom doesn't talk. He sits at the window all day.",
            ar: "السيد بلوم لا يتكلّم. يجلس عند النافذة طوال اليوم.",
          },
          {
            who: "Molly",
            en: "I have his old parrot. Can I bring him here?",
            ar: "عندي ببغاؤه القديم. هل يمكنني أن أحضره إلى هنا؟",
          },
          {
            who: "Mrs. Frost",
            en: "No birds, no cats, no animals. That is the rule.",
            ar: "لا طيور، لا قطط، لا حيوانات. هذه هي القاعدة.",
          },
        ],
        question: {
          en: "What does Mr. Bloom do all day?",
          ar: "ماذا يفعل السيد بلوم طوال اليوم؟",
          options: [
            { en: "He sits at the window", ar: "يجلس عند النافذة" },
            { en: "He watches television", ar: "يشاهد التلفاز" },
            { en: "He talks to Mrs. Frost", ar: "يتكلّم مع السيدة فروست" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "A Very Loud Cake",
        titleAr: "كعكة صوتها عالٍ جداً",
        lines: [
          {
            en: "The next day, Molly and Daisy come back with a big cake box.",
            ar: "في اليوم التالي، تعود مولي وديزي ومعهما علبة كعك كبيرة.",
          },
          { who: "Mrs. Frost", en: "What kind of cake is it?", ar: "أي نوع من الكعك هذا؟" },
          { who: "Daisy", en: "It's a... chicken cake.", ar: "إنها... كعكة دجاج." },
          { en: "The cake moves. Then the cake speaks.", ar: "تتحرّك الكعكة. ثم تتكلّم الكعكة." },
          { who: "Captain", en: "Take him away, boys!", ar: "خذوه يا رجال!" },
          { who: "Daisy", en: "A chicken cake with music!", ar: "كعكة دجاج مع موسيقى!" },
        ],
        question: {
          en: "What is really in the box?",
          ar: "ماذا يوجد حقاً في العلبة؟",
          options: [
            { en: "A chicken", ar: "دجاجة" },
            { en: "A cake", ar: "كعكة" },
            { en: "The parrot", ar: "الببغاء" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Room Fourteen",
        titleAr: "الغرفة رقم أربعة عشر",
        lines: [
          {
            en: "In room fourteen, a thin old man is looking at the rain.",
            ar: "في الغرفة رقم أربعة عشر، رجل عجوز نحيف ينظر إلى المطر.",
          },
          {
            en: "Molly opens the box. Captain flies out and sits on the old man's arm.",
            ar: "تفتح مولي العلبة. يطير كابتن خارجاً ويجلس على ذراع الرجل العجوز.",
          },
          { who: "Captain", en: "Good evening, Detective.", ar: "مساء الخير أيها المحقّق." },
          {
            en: "The old man opens his mouth. For a long time, no words come.",
            ar: "يفتح الرجل العجوز فمه. لوقت طويل، لا تأتي أي كلمات.",
          },
          {
            who: "Mr. Bloom",
            en: "Good evening, Captain. You are late.",
            ar: "مساء الخير يا كابتن. أنت متأخر.",
          },
        ],
        question: {
          en: "What does Captain do in room fourteen?",
          ar: "ماذا يفعل كابتن في الغرفة رقم أربعة عشر؟",
          options: [
            { en: "He eats some cake", ar: "يأكل بعض الكعك" },
            { en: "He sits on Mr. Bloom's arm", ar: "يجلس على ذراع السيد بلوم" },
            { en: "He flies out of the window", ar: "يطير من النافذة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Seller",
        titleAr: "البائع",
        lines: [
          {
            en: "Mrs. Frost is standing at the door. Her eyes are wet.",
            ar: "تقف السيدة فروست عند الباب. عيناها دامعتان.",
          },
          {
            who: "Mrs. Frost",
            en: "Three months, and not one word! OK. I see no bird. I see a cake.",
            ar: "ثلاثة أشهر ولا كلمة واحدة! حسناً. لا أرى طائراً. أرى كعكة.",
          },
          { who: "Molly", en: "Mr. Bloom, who is Alice?", ar: "سيد بلوم، من هي أليس؟" },
          {
            who: "Mr. Bloom",
            en: "My wife. She died two years ago. I still say good night to her.",
            ar: "زوجتي. ماتت قبل سنتين. ما زلت أقول لها تصبحين على خير.",
          },
          {
            who: "Mr. Bloom",
            en: "Then my nephew sold my things, and he sold my best friend too.",
            ar: "ثم باع ابن أختي أغراضي، وباع أعز أصدقائي أيضاً.",
          },
          { who: "Mr. Bloom", en: "His name is Carl.", ar: "اسمه كارل." },
        ],
        question: {
          en: "Who is Alice?",
          ar: "من هي أليس؟",
          options: [
            { en: "Mr. Bloom's wife", ar: "زوجة السيد بلوم" },
            { en: "Mr. Bloom's sister", ar: "أخت السيد بلوم" },
            { en: "Mrs. Frost", ar: "السيدة فروست" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why does Mrs. Frost forget the rule?",
      ar: "لماذا تنسى السيدة فروست القاعدة؟",
      options: [
        { en: "She wants some cake", ar: "تريد بعض الكعك" },
        { en: "She is afraid of the parrot", ar: "تخاف من الببغاء" },
        { en: "Mr. Bloom speaks again", ar: "السيد بلوم يتكلّم من جديد" },
      ],
      answer: 2,
    },
    words: [
      { word: "rule", sentence: "That is the ___.", hintAr: "قاعدة." },
      { word: "chicken", sentence: "A ___ cake with music!", hintAr: "دجاج." },
      {
        word: "fourteen",
        sentence: "In room ___, a thin old man is looking at the rain.",
        hintAr: "أربعة عشر.",
      },
      { word: "ago", sentence: "She died two years ___.", hintAr: "قبل، منذ." },
      { word: "sold", sentence: "he ___ my best friend too.", hintAr: "باع." },
    ],
  },
  {
    slug: "an-open-window",
    order: 63,
    level: "A1",
    tone: "serious",
    icon: "house",
    title: "An Open Window",
    titleAr: "نافذة مفتوحة",
    summary: "There is a metal box under Mr. Bloom's bed. Only the parrot knows how to open it.",
    summaryAr: "يوجد صندوق معدني تحت سرير السيد بلوم. الببغاء وحده يعرف كيف يُفتح.",
    cast: { Molly: "ash", "Mr. Bloom": "calm-male", Daisy: "zara", Carl: "russ", Captain: "david" },
    sections: [
      {
        title: "The Bad Man's Name",
        titleAr: "اسم الرجل السيّئ",
        lines: [
          {
            who: "Molly",
            en: "Your nephew is Carl? Like the bad man in the show?",
            ar: "ابن أختك اسمه كارل؟ مثل الرجل السيّئ في البرنامج؟",
          },
          {
            who: "Mr. Bloom",
            en: "My sister loved my show. Her baby has a name from the show.",
            ar: "أحبّت أختي برنامجي. طفلها اسمه من البرنامج.",
          },
          { who: "Daisy", en: "But Carl is the bad man!", ar: "لكن كارل هو الرجل السيّئ!" },
          {
            who: "Mr. Bloom",
            en: "She never watched episode five.",
            ar: "لم تشاهد الحلقة الخامسة أبداً.",
          },
        ],
        question: {
          en: "Where does Carl's name come from?",
          ar: "من أين يأتي اسم كارل؟",
          options: [
            { en: "From his father", ar: "من أبيه" },
            { en: "From a friend", ar: "من صديق" },
            { en: "From the television show", ar: "من البرنامج التلفزيوني" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Metal Box",
        titleAr: "الصندوق المعدني",
        lines: [
          {
            en: "Mr. Bloom looks under his bed. There is a heavy metal box.",
            ar: "ينظر السيد بلوم تحت سريره. هناك صندوق معدني ثقيل.",
          },
          {
            who: "Mr. Bloom",
            en: "This was Alice's box. Carl thinks there is gold in it.",
            ar: "كان هذا صندوق أليس. يظن كارل أن فيه ذهباً.",
          },
          {
            who: "Mr. Bloom",
            en: "He asked me about the key every day.",
            ar: "كان يسألني عن المفتاح كل يوم.",
          },
          {
            who: "Mr. Bloom",
            en: 'On Saturday evening, I was angry. I wrote on a paper: "Only the parrot knows!"',
            ar: 'مساء السبت كنت غاضباً. كتبت على ورقة: "الببغاء وحده يعرف!"',
          },
          {
            who: "Molly",
            en: "But on Saturday morning, he sold me the parrot!",
            ar: "لكنه باعني الببغاء صباح السبت!",
          },
        ],
        question: {
          en: "What does Carl think is in the box?",
          ar: "ماذا يظن كارل أن في الصندوق؟",
          options: [
            { en: "Letters", ar: "رسائل" },
            { en: "Gold", ar: "ذهب" },
            { en: "A parrot", ar: "ببغاء" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Cage",
        titleAr: "القفص",
        lines: [
          {
            en: "In the evening, Molly takes Captain home. Then she goes out to buy milk.",
            ar: "في المساء، تأخذ مولي كابتن إلى البيت. ثم تخرج لتشتري الحليب.",
          },
          {
            en: "She comes back ten minutes later. The kitchen window is open.",
            ar: "تعود بعد عشر دقائق. نافذة المطبخ مفتوحة.",
          },
          {
            en: "The cage is empty. There is one green feather on the floor.",
            ar: "القفص فارغ. هناك ريشة خضراء واحدة على الأرض.",
          },
          { who: "Molly", en: "Captain? Captain!", ar: "كابتن؟ كابتن!" },
          { en: "Nobody answers. She drops the milk.", ar: "لا أحد يجيب. يسقط الحليب من يدها." },
        ],
        question: {
          en: "What does Molly see on the floor?",
          ar: "ماذا ترى مولي على الأرض؟",
          options: [
            { en: "A key", ar: "مفتاحاً" },
            { en: "A feather", ar: "ريشة" },
            { en: "An apple", ar: "تفاحة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Two Phone Calls",
        titleAr: "مكالمتان",
        lines: [
          {
            who: "Carl",
            en: 'I have your bird. But he only says, "You are under arrest!"',
            ar: 'طائركِ عندي. لكنه لا يقول إلا: "أنت رهن الاعتقال!"',
          },
          { who: "Captain", en: "Hands up! Hands up!", ar: "ارفعوا أيديكم! ارفعوا أيديكم!" },
          {
            who: "Carl",
            en: "Stop it! Molly, bring me the key tomorrow at ten, or no parrot!",
            ar: "توقّف! مولي، أحضري لي المفتاح غداً في العاشرة، وإلا فلا ببغاء!",
          },
          {
            en: "Molly calls Mr. Bloom. Her hands are shaking.",
            ar: "تتصل مولي بالسيد بلوم. يداها ترتجفان.",
          },
          {
            who: "Mr. Bloom",
            en: "The key? It is in Alice's old cup. A blue cup. But Carl sold it.",
            ar: "المفتاح؟ إنه في كوب أليس القديم. كوب أزرق. لكن كارل باعه.",
          },
          {
            en: "Molly looks at the cage. Next to it, there is an old blue cup.",
            ar: "تنظر مولي إلى القفص. بجانبه كوب أزرق قديم.",
          },
        ],
        question: {
          en: "What does Carl want tomorrow?",
          ar: "ماذا يريد كارل غداً؟",
          options: [
            { en: "The key", ar: "المفتاح" },
            { en: "Five hundred dollars", ar: "خمسمئة دولار" },
            { en: "A new parrot", ar: "ببغاء جديداً" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why is the end a big surprise for Molly?",
      ar: "لماذا النهاية مفاجأة كبيرة لمولي؟",
      options: [
        { en: "Carl is in her kitchen", ar: "كارل في مطبخها" },
        { en: "Captain comes back", ar: "يعود كابتن" },
        { en: "She has the blue cup", ar: "الكوب الأزرق عندها" },
      ],
      answer: 2,
    },
    words: [
      { word: "metal", sentence: "There is a heavy ___ box.", hintAr: "معدني." },
      { word: "asked", sentence: "He ___ me about the key every day.", hintAr: "سأل." },
      { word: "milk", sentence: "Then she goes out to buy ___.", hintAr: "حليب." },
      { word: "feather", sentence: "There is one green ___ on the floor.", hintAr: "ريشة." },
      { word: "stop", sentence: "___ it!", hintAr: "توقّف." },
    ],
  },
  {
    slug: "the-blue-cup",
    order: 64,
    level: "A1",
    tone: "inspiring",
    icon: "heart",
    title: "The Blue Cup",
    titleAr: "الكوب الأزرق",
    summary: "A key, a metal box and a very angry nephew. The last episode.",
    summaryAr: "مفتاح وصندوق معدني وابن أخت غاضب جداً. الحلقة الأخيرة.",
    cast: {
      Daisy: "zara",
      Molly: "ash",
      Carl: "russ",
      Captain: "david",
      "Officer Banks": "autumn",
      "Mr. Bloom": "calm-male",
    },
    sections: [
      {
        title: "Water",
        titleAr: "ماء",
        lines: [
          {
            en: "Molly looks into the blue cup. There is only water in it.",
            ar: "تنظر مولي داخل الكوب الأزرق. ليس فيه إلا الماء.",
          },
          {
            en: "Then she turns it over. Under the cup, there is some old tape.",
            ar: "ثم تقلبه. تحت الكوب شريط لاصق قديم.",
          },
          {
            en: "And under the tape, there is a small silver key.",
            ar: "وتحت الشريط مفتاح فضي صغير.",
          },
          {
            who: "Daisy",
            en: "It was in your kitchen all the time!",
            ar: "كان في مطبخك طوال الوقت!",
          },
          {
            who: "Molly",
            en: "And Captain drinks from it every day!",
            ar: "وكابتن يشرب منه كل يوم!",
          },
        ],
        question: {
          en: "Where is the key?",
          ar: "أين المفتاح؟",
          options: [
            { en: "In the water", ar: "في الماء" },
            { en: "Under the cup", ar: "تحت الكوب" },
            { en: "In the cage", ar: "في القفص" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Ten O'Clock",
        titleAr: "الساعة العاشرة",
        lines: [
          {
            en: "At ten o'clock, Carl comes to room fourteen with the parrot.",
            ar: "في الساعة العاشرة، يأتي كارل إلى الغرفة رقم أربعة عشر ومعه الببغاء.",
          },
          {
            who: "Carl",
            en: "Here is your stupid bird. Now give me the key!",
            ar: "هذا طائرك الغبي. والآن أعطيني المفتاح!",
          },
          {
            en: "Carl opens the box with both hands. He looks inside. His face turns white.",
            ar: "يفتح كارل الصندوق بكلتا يديه. ينظر إلى الداخل. يصبح وجهه أبيض.",
          },
          { who: "Carl", en: "Where is the gold?", ar: "أين الذهب؟" },
          { who: "Captain", en: "You are under arrest!", ar: "أنت رهن الاعتقال!" },
          {
            who: "Officer Banks",
            en: "The bird is right, Carl. You can't steal a parrot.",
            ar: "الطائر على حق يا كارل. لا يمكنك أن تسرق ببغاء.",
          },
        ],
        question: {
          en: "Who is waiting for Carl in the room?",
          ar: "من ينتظر كارل في الغرفة؟",
          options: [
            { en: "Officer Banks", ar: "الشرطية بانكس" },
            { en: "His mother", ar: "أمه" },
            { en: "Daisy's uncle", ar: "عم ديزي" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Alice's Box",
        titleAr: "صندوق أليس",
        lines: [
          {
            en: "When Carl is gone, everybody looks into the box.",
            ar: "عندما يذهب كارل، ينظر الجميع داخل الصندوق.",
          },
          {
            who: "Daisy",
            en: "No gold, no money. That's so sad.",
            ar: "لا ذهب ولا مال. هذا محزن جداً.",
          },
          {
            en: 'In the box, there is only an old film. On it is Alice\'s writing: "The last episode".',
            ar: 'لا يوجد في الصندوق إلا فيلم قديم. عليه خط أليس: "الحلقة الأخيرة".',
          },
          {
            who: "Mr. Bloom",
            en: "They closed the show, and nobody ever saw the end. She kept it for me!",
            ar: "أوقفوا البرنامج، ولم يرَ أحد النهاية قط. لقد احتفظت به من أجلي!",
          },
          {
            who: "Officer Banks",
            en: "My dad waited forty years for this!",
            ar: "انتظر أبي هذا أربعين سنة!",
          },
        ],
        question: {
          en: "What is special about the film?",
          ar: "ما المميّز في الفيلم؟",
          options: [
            { en: "It is made of gold", ar: "إنه مصنوع من ذهب" },
            { en: "Carl is in it", ar: "كارل يظهر فيه" },
            { en: "Nobody ever saw it", ar: "لم يره أحد قط" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Last Friday",
        titleAr: "الجمعة الأخيرة",
        lines: [
          {
            en: "On Friday, the last episode is on television. Ten million people watch it.",
            ar: "يوم الجمعة، تُعرض الحلقة الأخيرة على التلفاز. يشاهدها عشرة ملايين شخص.",
          },
          {
            en: 'At Sunny Hill, there is a new rule on the wall: "No animals. Only Captain."',
            ar: 'في صني هيل، قاعدة جديدة على الجدار: "ممنوع الحيوانات. كابتن فقط."',
          },
          {
            en: "Late at night, Mr. Bloom turns off the light.",
            ar: "في آخر الليل، يطفئ السيد بلوم الضوء.",
          },
          { who: "Mr. Bloom", en: "Good night, Alice.", ar: "تصبحين على خير يا أليس." },
          {
            en: "Captain opens one eye. This time, he has the soft voice of a woman.",
            ar: "يفتح كابتن عيناً واحدة. هذه المرة، صوته صوت امرأة ناعم.",
          },
          {
            en: '"Good night, Henry," says the parrot.',
            ar: '"تصبح على خير يا هنري"، يقول الببغاء.',
          },
        ],
        question: {
          en: "What is the new rule at Sunny Hill?",
          ar: "ما القاعدة الجديدة في صني هيل؟",
          options: [
            { en: "Every animal can come in", ar: "يمكن لكل حيوان أن يدخل" },
            { en: "Only Captain can stay", ar: "كابتن وحده يمكنه البقاء" },
            { en: "No television on Friday", ar: "لا تلفاز يوم الجمعة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Whose voice does Captain have at the end?",
      ar: "صوت من يحمل كابتن في النهاية؟",
      options: [
        { en: "Alice's voice", ar: "صوت أليس" },
        { en: "Molly's voice", ar: "صوت مولي" },
        { en: "Detective Storm's voice", ar: "صوت المحقّق ستورم" },
      ],
      answer: 0,
    },
    words: [
      { word: "tape", sentence: "Under the cup, there is some old ___.", hintAr: "شريط لاصق." },
      { word: "silver", sentence: "there is a small ___ key.", hintAr: "فضي." },
      { word: "drinks", sentence: "And Captain ___ from it every day!", hintAr: "يشرب." },
      { word: "steal", sentence: "You can't ___ a parrot.", hintAr: "يسرق." },
      { word: "animals", sentence: "No ___. Only Captain.", hintAr: "حيوانات." },
    ],
  },
];

export const PARROT_KNOWS_EXAMS: Record<string, PassageExamSeed> = {
  "ten-dollars": [
    q(
      "How does Molly take the parrot home?",
      "كيف تأخذ مولي الببغاء إلى البيت؟",
      1,
      ["By taxi", "بسيارة أجرة"],
      ["On the bus", "بالحافلة"],
      ["In Daisy's car", "بسيارة ديزي"],
    ),
    tf("The parrot costs one hundred dollars.", "سعر الببغاء مئة دولار.", false),
    q(
      "What does Molly take to the kitchen at night?",
      "ماذا تأخذ مولي إلى المطبخ ليلاً؟",
      2,
      ["A lamp", "مصباحاً"],
      ["Her phone", "هاتفها"],
      ["A shoe", "حذاءً"],
    ),
    tf("Daisy thinks the parrot is boring.", "تظن ديزي أن الببغاء ممل.", true),
    q(
      "What color are the feathers on Captain's head?",
      "ما لون الريش على رأس كابتن؟",
      0,
      ["Red", "أحمر"],
      ["Blue", "أزرق"],
      ["White", "أبيض"],
    ),
  ],
  "a-man-at-the-door": [
    q(
      "How many cups of coffee does Molly drink?",
      "كم كوباً من القهوة تشرب مولي؟",
      0,
      ["Three", "ثلاثة"],
      ["Five", "خمسة"],
      ["Ten", "عشرة"],
    ),
    tf("Daisy's uncle is a bad man.", "عم ديزي رجل سيّئ.", false),
    q(
      "Where does Daisy write a name?",
      "أين تكتب ديزي اسماً؟",
      2,
      ["On the wall", "على الجدار"],
      ["On the cage", "على القفص"],
      ["On her hand", "على يدها"],
    ),
    tf(
      "The seller wants to know if the bird talks.",
      "يريد البائع أن يعرف إن كان الطائر يتكلّم.",
      true,
    ),
    q(
      "Who is at the door in the evening?",
      "من عند الباب في المساء؟",
      1,
      ["Daisy's uncle", "عم ديزي"],
      ["The seller from the market", "البائع من السوق"],
      ["A police officer", "شرطي"],
    ),
  ],
  "under-the-big-tree": [
    q(
      "What does Molly put in front of her door?",
      "ماذا تضع مولي أمام بابها؟",
      1,
      ["A table", "طاولة"],
      ["A chair", "كرسياً"],
      ["A big cage", "قفصاً كبيراً"],
    ),
    tf("The house on River Road is empty.", "البيت في طريق النهر فارغ.", true),
    q(
      "Who is angry in the next garden?",
      "من الغاضب في الحديقة المجاورة؟",
      2,
      ["An old man", "رجل عجوز"],
      ["Carl", "كارل"],
      ["A dog", "كلب"],
    ),
    tf("Captain is very quiet in the garden.", "كابتن هادئ جداً في الحديقة.", false),
    q(
      "What does the officer do in the end?",
      "ماذا تفعل الشرطية في النهاية؟",
      0,
      ["She laughs", "تضحك"],
      ["She cries", "تبكي"],
      ["She runs away", "تهرب"],
    ),
  ],
  "detective-storm": [
    q(
      "Who did Officer Banks watch the show with?",
      "مع من كانت الشرطية بانكس تشاهد البرنامج؟",
      0,
      ["Her dad", "أبيها"],
      ["Her husband", "زوجها"],
      ["Her friends", "أصدقائها"],
    ),
    tf("Captain was on television many years ago.", "كان كابتن على التلفاز قبل سنوات كثيرة.", true),
    q(
      "What does Captain say in the police car?",
      "ماذا يقول كابتن في سيارة الشرطة؟",
      1,
      ['"Good night, Alice"', '"تصبحين على خير يا أليس"'],
      ['"Follow that car"', '"اتبعي تلك السيارة"'],
      ['"Hello, Molly"', '"مرحباً يا مولي"'],
    ),
    tf("There is a key in the television show.", "يوجد مفتاح في البرنامج التلفزيوني.", false),
    q(
      "What does the officer want them to do in the garden?",
      "ماذا تريد الشرطية منهما أن تفعلا في الحديقة؟",
      2,
      ["Look for the key", "أن تبحثا عن المفتاح"],
      ["Give the dog some food", "أن تطعما الكلب"],
      ["Close the hole", "أن تغلقا الحفرة"],
    ),
  ],
  "no-birds-please": [
    q(
      "How old is Mr. Bloom?",
      "كم عمر السيد بلوم؟",
      2,
      ["Forty-eight", "ثمانية وأربعون"],
      ["Sixty-eight", "ثمانية وستون"],
      ["Eighty-eight", "ثمانية وثمانون"],
    ),
    tf("Mr. Bloom didn't speak for three months.", "لم يتكلّم السيد بلوم ثلاثة أشهر.", true),
    q(
      "What does Daisy say is in the box?",
      "ماذا تقول ديزي إنه في العلبة؟",
      0,
      ["A chicken cake", "كعكة دجاج"],
      ["A new television", "تلفاز جديد"],
      ["Some old books", "بعض الكتب القديمة"],
    ),
    tf("Animals can live at Sunny Hill.", "يمكن للحيوانات أن تعيش في صني هيل.", false),
    q(
      "What does Mr. Bloom say first to Captain?",
      "ما أول شيء يقوله السيد بلوم لكابتن؟",
      1,
      ['"Who are you?"', '"من أنت؟"'],
      ['"Good evening"', '"مساء الخير"'],
      ['"Goodbye"', '"وداعاً"'],
    ),
  ],
  "an-open-window": [
    q(
      "Where is the metal box?",
      "أين الصندوق المعدني؟",
      1,
      ["In Molly's kitchen", "في مطبخ مولي"],
      ["Under Mr. Bloom's bed", "تحت سرير السيد بلوم"],
      ["In Carl's car", "في سيارة كارل"],
    ),
    tf("Mr. Bloom's sister watched every episode.", "شاهدت أخت السيد بلوم كل حلقة.", false),
    q(
      "Why does Molly go out in the evening?",
      "لماذا تخرج مولي في المساء؟",
      0,
      ["To buy milk", "لتشتري الحليب"],
      ["To see Daisy", "لترى ديزي"],
      ["To walk the parrot", "لتمشّي الببغاء"],
    ),
    tf("Captain tells Carl where the key is.", "يخبر كابتن كارل أين المفتاح.", false),
    q(
      "What time does Carl want to meet?",
      "في أي ساعة يريد كارل اللقاء؟",
      2,
      ["At two", "في الثانية"],
      ["At six", "في السادسة"],
      ["At ten", "في العاشرة"],
    ),
  ],
  "the-blue-cup": [
    q(
      "What color is the key?",
      "ما لون المفتاح؟",
      2,
      ["Red", "أحمر"],
      ["Black", "أسود"],
      ["Silver", "فضي"],
    ),
    tf("Carl finds gold in the box.", "يجد كارل ذهباً في الصندوق.", false),
    q(
      "How long did Officer Banks's dad wait for the end of the show?",
      "كم انتظر والد الشرطية بانكس نهاية البرنامج؟",
      0,
      ["Forty years", "أربعين سنة"],
      ["Two years", "سنتين"],
      ["Three months", "ثلاثة أشهر"],
    ),
    tf("Ten million people watch the last episode.", "يشاهد عشرة ملايين شخص الحلقة الأخيرة.", true),
    q(
      "Who kept the film for Mr. Bloom?",
      "من احتفظ بالفيلم من أجل السيد بلوم؟",
      1,
      ["Carl", "كارل"],
      ["Alice", "أليس"],
      ["Mrs. Frost", "السيدة فروست"],
    ),
  ],
};
