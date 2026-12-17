import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fourth A1 series: "Same Class", seven episodes about a boy who starts college English and finds his mother at the next desk (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s4 (gen.mjs).
 */

export const SAME_CLASS_EPISODES: PassageSeed[] = [
  {
    slug: "here-mom",
    order: 37,
    level: "A1",
    tone: "funny",
    icon: "book",
    title: "Here!",
    titleAr: "حاضر!",
    summary:
      "Ben's first day at college. No parents, no rules. Then the teacher reads one more name.",
    summaryAr: "اليوم الأول لبن في الكلية. لا أهل ولا قواعد. ثم تقرأ المعلّمة اسماً آخر.",
    cast: { Ben: "russ", Dad: "david", Kayla: "ash", "Ms. Hill": "zara", Mom: "autumn" },
    sections: [
      {
        title: "A New Life",
        titleAr: "حياة جديدة",
        lines: [
          {
            en: "Ben Carter is eighteen. Today is his first day at college.",
            ar: "بن كارتر عمره ثمانية عشر عاماً. اليوم هو يومه الأول في الكلية.",
          },
          {
            en: "He has a new bag, new shoes and a new plan.",
            ar: "عنده حقيبة جديدة وحذاء جديد وخطة جديدة.",
          },
          {
            who: "Ben",
            en: "No parents, no rules. This is my life now.",
            ar: "لا أهل، لا قواعد. هذه حياتي الآن.",
          },
          {
            en: "The college is twenty minutes from home, but Ben lives in a small room on campus.",
            ar: "الكلية على بعد عشرين دقيقة من البيت، لكن بن يسكن في غرفة صغيرة في الحرم الجامعي.",
          },
          { who: "Dad", en: "Call us every Sunday, okay?", ar: "اتصل بنا كل يوم أحد، اتفقنا؟" },
          {
            who: "Ben",
            en: "Sure, Dad. Every Sunday. Maybe.",
            ar: "طبعاً يا أبي. كل يوم أحد. ربما.",
          },
        ],
        question: {
          en: "Where does Ben live now?",
          ar: "أين يسكن بن الآن؟",
          options: [
            { en: "In a small room on campus", ar: "في غرفة صغيرة في الحرم الجامعي" },
            { en: "With his mom and dad", ar: "مع أمه وأبيه" },
            { en: "In a big house in the city", ar: "في بيت كبير في المدينة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "English 101",
        titleAr: "الإنجليزية 101",
        lines: [
          {
            en: "His first class is English. The room is big and bright.",
            ar: "حصته الأولى هي الإنجليزية. الغرفة كبيرة ومضيئة.",
          },
          {
            en: "A girl with green glasses sits next to him.",
            ar: "تجلس بجانبه فتاة تلبس نظارة خضراء.",
          },
          {
            who: "Kayla",
            en: "Hi, I'm Kayla. Is this English 101?",
            ar: "مرحباً، أنا كايلا. هل هذه الإنجليزية 101؟",
          },
          { who: "Ben", en: "I hope so. I'm Ben.", ar: "أتمنى ذلك. أنا بن." },
          {
            en: "Ben smiles. College is already very good.",
            ar: "يبتسم بن. الكلية جيدة جداً منذ الآن.",
          },
          {
            en: "Then the teacher comes in. She is tall, with short grey hair.",
            ar: "ثم تدخل المعلّمة. إنها طويلة وشعرها رمادي قصير.",
          },
        ],
        question: {
          en: "Who sits next to Ben?",
          ar: "من يجلس بجانب بن؟",
          options: [
            { en: "His teacher", ar: "معلّمته" },
            { en: "A girl called Kayla", ar: "فتاة اسمها كايلا" },
            { en: "His dad", ar: "أبوه" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Names",
        titleAr: "الأسماء",
        lines: [
          {
            who: "Ms. Hill",
            en: "Good morning. I'm Ms. Hill. Now, names, please.",
            ar: "صباح الخير. أنا السيدة هيل. والآن، الأسماء من فضلكم.",
          },
          {
            en: "She reads the names on her list, one by one.",
            ar: "تقرأ الأسماء من قائمتها، واحداً بعد واحد.",
          },
          { who: "Ms. Hill", en: "Kayla Brooks? Ben Carter?", ar: "كايلا بروكس؟ بن كارتر؟" },
          { who: "Ben", en: "Here.", ar: "حاضر." },
          { who: "Ms. Hill", en: "Thank you. And Linda Carter?", ar: "شكراً. وليندا كارتر؟" },
          {
            en: "Ben looks up. Linda Carter is his mother's name.",
            ar: "يرفع بن رأسه. ليندا كارتر هو اسم أمه.",
          },
        ],
        question: {
          en: "Why does Ben look up?",
          ar: "لماذا يرفع بن رأسه؟",
          options: [
            { en: "Linda Carter is his mother's name", ar: "ليندا كارتر هو اسم أمه" },
            { en: "He hears a loud noise", ar: "يسمع صوتاً عالياً" },
            { en: "Ms. Hill says his name twice", ar: "السيدة هيل تقول اسمه مرتين" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Here!",
        titleAr: "حاضر!",
        lines: [
          {
            en: "The door at the back opens. A woman runs in with a big coffee.",
            ar: "ينفتح الباب الخلفي. تدخل امرأة مسرعة ومعها قهوة كبيرة.",
          },
          {
            who: "Mom",
            en: "Here! Sorry, sorry. The parking is terrible.",
            ar: "حاضرة! آسفة، آسفة. موقف السيارات فظيع.",
          },
          { en: "It is not just a woman. It is his mom.", ar: "إنها ليست مجرد امرأة. إنها أمه." },
          {
            en: "She has a new bag too, and a pencil case with flowers on it.",
            ar: "عندها حقيبة جديدة أيضاً، ومقلمة عليها زهور.",
          },
          { who: "Kayla", en: "Is that your sister?", ar: "هل هذه أختك؟" },
          { who: "Ben", en: "No. That's my mom.", ar: "لا. هذه أمي." },
        ],
        question: {
          en: "What does the woman have in her hand?",
          ar: "ماذا تحمل المرأة في يدها؟",
          options: [
            { en: "A phone", ar: "هاتف" },
            { en: "A list of names", ar: "قائمة أسماء" },
            { en: "A big coffee", ar: "قهوة كبيرة" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What is Ben's big surprise?",
      ar: "ما المفاجأة الكبيرة لبن؟",
      options: [
        { en: "Kayla is his sister", ar: "كايلا أخته" },
        { en: "His mom is in his class", ar: "أمه في صفّه" },
        { en: "Ms. Hill is his aunt", ar: "السيدة هيل عمّته" },
      ],
      answer: 1,
    },
    words: [
      { word: "college", sentence: "Today is his first day at ___.", hintAr: "الكلية." },
      { word: "campus", sentence: "Ben lives in a small room on ___.", hintAr: "الحرم الجامعي." },
      { word: "names", sentence: "She reads the ___ on her list, one by one.", hintAr: "الأسماء." },
      { word: "parking", sentence: "The ___ is terrible.", hintAr: "موقف السيارات." },
      { word: "flowers", sentence: "a pencil case with ___ on it.", hintAr: "زهور." },
    ],
  },
  {
    slug: "hands-up",
    order: 38,
    level: "A1",
    tone: "funny",
    icon: "heart",
    title: "Hands Up",
    titleAr: "الأيدي المرفوعة",
    summary: "Ben drives home with a lot of questions. In class, Mom has a lot of answers.",
    summaryAr: "يقود بن السيارة إلى البيت ومعه أسئلة كثيرة. وفي الصف، عند أمه أجوبة كثيرة.",
    cast: { Ben: "russ", Mom: "autumn", Dad: "david", "Ms. Hill": "zara", Kayla: "ash" },
    sections: [
      {
        title: "At Home",
        titleAr: "في البيت",
        lines: [
          {
            en: "That evening, Ben drives home. He is very angry.",
            ar: "في ذلك المساء، يقود بن السيارة إلى البيت. إنه غاضب جداً.",
          },
          { who: "Ben", en: "Mom! Why are you in my class?", ar: "أمي! لماذا أنتِ في صفّي؟" },
          {
            who: "Mom",
            en: "I'm in your college, Ben. I'm not in your life.",
            ar: "أنا في كليتك يا بن. لستُ في حياتك.",
          },
          { who: "Ben", en: "It's the same thing!", ar: "إنه الشيء نفسه!" },
          {
            en: "Mom puts a plate of pasta on the table.",
            ar: "تضع الأم صحن معكرونة على الطاولة.",
          },
          {
            who: "Mom",
            en: "I want to be a nurse. I need English 101 first.",
            ar: "أريد أن أصبح ممرّضة. أحتاج الإنجليزية 101 أولاً.",
          },
        ],
        question: {
          en: "What does Mom want to be?",
          ar: "ماذا تريد الأم أن تصبح؟",
          options: [
            { en: "A teacher", ar: "معلّمة" },
            { en: "A cook", ar: "طبّاخة" },
            { en: "A nurse", ar: "ممرّضة" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "A Big Secret",
        titleAr: "سرّ كبير",
        lines: [
          { en: "Dad knows. He knows for three months.", ar: "الأب يعرف. يعرف منذ ثلاثة أشهر." },
          {
            who: "Dad",
            en: "Your mom works hard. She really wants this.",
            ar: "أمك تعمل بجدّ. إنها تريد هذا حقاً.",
          },
          {
            who: "Ben",
            en: "Why don't you tell me? Why is it a secret?",
            ar: "لماذا لا تخبرانني؟ لماذا هو سرّ؟",
          },
          {
            who: "Mom",
            en: "Because I'm afraid. Maybe I fail. Maybe I'm too old.",
            ar: "لأنني خائفة. ربما أرسب. ربما أنا كبيرة جداً في السنّ.",
          },
          {
            en: "Mom is forty-six. She left school at seventeen. Ben doesn't know why.",
            ar: "عمر الأم ستة وأربعون عاماً. تركت المدرسة في السابعة عشرة. بن لا يعرف لماذا.",
          },
          {
            en: "Ben eats his pasta. He doesn't say a word.",
            ar: "يأكل بن معكرونته. لا يقول كلمة.",
          },
        ],
        question: {
          en: "Why is Mom's plan a secret?",
          ar: "لماذا خطة الأم سرّ؟",
          options: [
            { en: "She is afraid", ar: "إنها خائفة" },
            { en: "Dad doesn't know", ar: "الأب لا يعرف" },
            { en: "Ben is angry", ar: "بن غاضب" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Hands Up",
        titleAr: "الأيدي المرفوعة",
        lines: [
          {
            en: "On Wednesday, Ms. Hill asks a question about a short story.",
            ar: "يوم الأربعاء، تسأل السيدة هيل سؤالاً عن قصة قصيرة.",
          },
          {
            en: "Mom's hand goes up. Then it goes up again. And again.",
            ar: "ترتفع يد الأم. ثم ترتفع مرة أخرى. ومرة أخرى.",
          },
          { who: "Ms. Hill", en: "Yes, Linda?", ar: "نعم يا ليندا؟" },
          {
            who: "Mom",
            en: "I think the old man is lonely, not angry.",
            ar: "أظن أن الرجل العجوز وحيد، لا غاضب.",
          },
          {
            who: "Ms. Hill",
            en: "Very good! That's a great answer.",
            ar: "جيد جداً! هذا جواب رائع.",
          },
          {
            en: "Ben looks at the floor. He wants to be invisible.",
            ar: "ينظر بن إلى الأرض. يريد أن يكون غير مرئي.",
          },
        ],
        question: {
          en: "How does Ben feel in class?",
          ar: "بماذا يشعر بن في الصف؟",
          options: [
            { en: "Happy and proud", ar: "سعيد وفخور" },
            { en: "He wants to be invisible", ar: "يريد أن يكون غير مرئي" },
            { en: "Hungry", ar: "جائع" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "Partners",
        titleAr: "شريكان",
        lines: [
          {
            who: "Kayla",
            en: "Your mom is so cool. I love her flowers.",
            ar: "أمك رائعة جداً. أحب زهورها.",
          },
          { who: "Ben", en: "Her flowers?", ar: "زهورها؟" },
          { who: "Kayla", en: "Her pencil case! It's so funny.", ar: "مقلمتها! إنها مضحكة جداً." },
          {
            who: "Ms. Hill",
            en: "Now, the big project. You work in pairs. Here are your partners.",
            ar: "والآن، المشروع الكبير. تعملون في أزواج. هؤلاء هم شركاؤكم.",
          },
          {
            en: "Ben looks at Kayla. Kayla looks at Ben. Please, please.",
            ar: "ينظر بن إلى كايلا. وتنظر كايلا إلى بن. أرجوك، أرجوك.",
          },
          {
            who: "Ms. Hill",
            en: "Kayla and Josh. Ben Carter and Linda Carter.",
            ar: "كايلا وجوش. بن كارتر وليندا كارتر.",
          },
        ],
        question: {
          en: "Who is Ben's partner?",
          ar: "من شريك بن؟",
          options: [
            { en: "His mom", ar: "أمه" },
            { en: "Kayla", ar: "كايلا" },
            { en: "Josh", ar: "جوش" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What does Kayla think about Ben's mom?",
      ar: "ما رأي كايلا في أم بن؟",
      options: [
        { en: "She is too old", ar: "إنها كبيرة جداً في السنّ" },
        { en: "She talks too much", ar: "تتكلم كثيراً جداً" },
        { en: "She is very cool", ar: "إنها رائعة جداً" },
      ],
      answer: 2,
    },
    words: [
      { word: "nurse", sentence: "I want to be a ___.", hintAr: "ممرّضة." },
      { word: "afraid", sentence: "Because I'm ___.", hintAr: "خائف." },
      {
        word: "question",
        sentence: "On Wednesday, Ms. Hill asks a ___ about a short story.",
        hintAr: "سؤال.",
      },
      { word: "answer", sentence: "That's a great ___.", hintAr: "جواب." },
      { word: "partners", sentence: "Here are your ___.", hintAr: "شركاء." },
    ],
  },
  {
    slug: "a-person-i-admire",
    order: 39,
    level: "A1",
    tone: "serious",
    icon: "house",
    title: "A Person I Admire",
    titleAr: "شخص أُعجَب به",
    summary:
      "Ben and Mom have three weeks and one kitchen table. At eleven o'clock, Mom puts on a uniform.",
    summaryAr:
      "عند بن وأمه ثلاثة أسابيع وطاولة مطبخ واحدة. في الساعة الحادية عشرة، تلبس الأم زيّاً.",
    cast: { "Ms. Hill": "zara", Mom: "autumn", Ben: "russ", Dad: "david" },
    sections: [
      {
        title: "The Project",
        titleAr: "المشروع",
        lines: [
          {
            who: "Ms. Hill",
            en: "Your project: write about a person you admire. Then read it to the class.",
            ar: "مشروعكم: اكتبوا عن شخص تُعجَبون به. ثم اقرؤوه أمام الصف.",
          },
          {
            who: "Ms. Hill",
            en: "You have three weeks. Work together.",
            ar: "عندكم ثلاثة أسابيع. اعملوا معاً.",
          },
          { en: "Ben and Mom sit together for the first time.", ar: "يجلس بن وأمه معاً لأول مرة." },
          { who: "Mom", en: "So, who do you admire, Ben?", ar: "إذن، بمن تُعجَب يا بن؟" },
          { who: "Ben", en: "I don't know. Not you.", ar: "لا أعرف. ليس أنتِ." },
          { en: "Mom laughs, but her eyes are sad.", ar: "تضحك الأم، لكن عينيها حزينتان." },
        ],
        question: {
          en: "How long do they have for the project?",
          ar: "كم من الوقت عندهم للمشروع؟",
          options: [
            { en: "Three days", ar: "ثلاثة أيام" },
            { en: "Three weeks", ar: "ثلاثة أسابيع" },
            { en: "Three months", ar: "ثلاثة أشهر" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Kitchen Table",
        titleAr: "طاولة المطبخ",
        lines: [
          {
            en: "In the evening, they work at the kitchen table.",
            ar: "في المساء، يعملان على طاولة المطبخ.",
          },
          {
            en: "Mom writes slowly. She stops after every word.",
            ar: "تكتب الأم ببطء. تتوقف بعد كل كلمة.",
          },
          {
            who: "Ben",
            en: 'Mom, "because" has two Es, not one.',
            ar: 'أمي، في هذه الكلمة حرفا "إي"، لا حرف واحد.',
          },
          { who: "Mom", en: "I know! I know. I'm just tired.", ar: "أعرف! أعرف. أنا متعبة فقط." },
          {
            en: "Dad makes dinner. Dad is a very bad cook.",
            ar: "يُعدّ الأب العشاء. الأب طبّاخ سيّئ جداً.",
          },
          { who: "Dad", en: "It's soup! Or maybe it's sauce.", ar: "إنه حساء! أو ربما صلصة." },
        ],
        question: {
          en: "Who makes dinner?",
          ar: "من يُعدّ العشاء؟",
          options: [
            { en: "Mom", ar: "الأم" },
            { en: "Ben", ar: "بن" },
            { en: "Dad", ar: "الأب" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Eleven O'Clock",
        titleAr: "الساعة الحادية عشرة",
        lines: [
          {
            en: "At eleven o'clock, Mom comes down in a blue uniform.",
            ar: "في الساعة الحادية عشرة، تنزل الأم بزيّ أزرق.",
          },
          { who: "Ben", en: "Where are you going?", ar: "إلى أين أنتِ ذاهبة؟" },
          {
            who: "Mom",
            en: "To work. I clean at the hospital at night.",
            ar: "إلى العمل. أنظّف في المستشفى ليلاً.",
          },
          { who: "Ben", en: "At night? Since when?", ar: "ليلاً؟ منذ متى؟" },
          {
            who: "Mom",
            en: "It's a new job. College is expensive, honey.",
            ar: "إنه عمل جديد. الكلية غالية يا حبيبي.",
          },
          {
            en: "Ben looks at her hands. They are red and dry.",
            ar: "ينظر بن إلى يديها. إنهما حمراوان وجافّتان.",
          },
        ],
        question: {
          en: "Why does Mom have a night job?",
          ar: "لماذا عند الأم عمل ليلي؟",
          options: [
            { en: "College is expensive", ar: "الكلية غالية" },
            { en: "She can't sleep", ar: "لا تستطيع النوم" },
            { en: "Dad wants a new car", ar: "الأب يريد سيارة جديدة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "A White Letter",
        titleAr: "رسالة بيضاء",
        lines: [
          {
            en: "Mom goes to work. Ben is alone at the table.",
            ar: "تذهب الأم إلى العمل. بن وحده على الطاولة.",
          },
          {
            en: "Under her books, there is a letter from the college.",
            ar: "تحت كتبها، توجد رسالة من الكلية.",
          },
          { en: "The letter is open. Ben reads it.", ar: "الرسالة مفتوحة. يقرؤها بن." },
          {
            en: '"Linda Carter. First test: forty-one out of one hundred."',
            ar: '"ليندا كارتر. الاختبار الأول: واحد وأربعون من مئة."',
          },
          {
            en: '"Under fifty on the next test, and you must leave the nursing program."',
            ar: '"أقل من خمسين في الاختبار القادم، وعليكِ أن تتركي برنامج التمريض."',
          },
          { who: "Ben", en: "Oh no, Mom.", ar: "أوه لا، يا أمي." },
        ],
        question: {
          en: "What happens if Mom gets under fifty?",
          ar: "ماذا يحدث إذا حصلت الأم على أقل من خمسين؟",
          options: [
            { en: "She must take English again", ar: "عليها أن تدرس الإنجليزية من جديد" },
            { en: "She must leave the program", ar: "عليها أن تترك البرنامج" },
            { en: "She must pay more money", ar: "عليها أن تدفع مالاً أكثر" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does Ben learn about his mom tonight?",
      ar: "ماذا يعرف بن عن أمه هذه الليلة؟",
      options: [
        { en: "She works at night and has a bad test", ar: "تعمل ليلاً وعندها اختبار سيّئ" },
        { en: "She wants a new house", ar: "تريد بيتاً جديداً" },
        { en: "She doesn't like college", ar: "لا تحب الكلية" },
      ],
      answer: 0,
    },
    words: [
      { word: "admire", sentence: "write about a person you ___.", hintAr: "يُعجَب بـ." },
      { word: "expensive", sentence: "College is ___, honey.", hintAr: "غالٍ." },
      { word: "cook", sentence: "Dad is a very bad ___.", hintAr: "طبّاخ." },
      { word: "uniform", sentence: "Mom comes down in a blue ___.", hintAr: "زيّ موحّد." },
      { word: "hospital", sentence: "I clean at the ___ at night.", hintAr: "المستشفى." },
    ],
  },
  {
    slug: "dont-tell-dad",
    order: 40,
    level: "A1",
    tone: "serious",
    icon: "coffee",
    title: "Don't Tell Dad",
    titleAr: "لا تخبر أباك",
    summary:
      "Seven in the morning. Mom comes home, and Ben is waiting with the letter. Then Kayla has a question.",
    summaryAr:
      "السابعة صباحاً. تعود الأم إلى البيت، وبن ينتظر ومعه الرسالة. ثم يكون عند كايلا سؤال.",
    cast: { Mom: "autumn", Ben: "russ", Kayla: "ash" },
    sections: [
      {
        title: "In the Morning",
        titleAr: "في الصباح",
        lines: [
          {
            en: "At seven, Mom comes home. Ben is at the table with the letter.",
            ar: "في السابعة، تعود الأم إلى البيت. بن على الطاولة ومعه الرسالة.",
          },
          { who: "Mom", en: "You read it.", ar: "قرأتَها." },
          {
            who: "Ben",
            en: "Forty-one, Mom? Why don't you say something?",
            ar: "واحد وأربعون يا أمي؟ لماذا لا تقولين شيئاً؟",
          },
          {
            who: "Mom",
            en: "Because you are my son. I help you. You don't help me.",
            ar: "لأنك ابني. أنا أساعدك. أنت لا تساعدني.",
          },
          { who: "Ben", en: "That's a stupid rule.", ar: "هذه قاعدة سخيفة." },
          {
            who: "Mom",
            en: "Please don't tell Dad. He worries.",
            ar: "أرجوك لا تخبر أباك. إنه يقلق.",
          },
        ],
        question: {
          en: "What does Mom ask Ben?",
          ar: "ماذا تطلب الأم من بن؟",
          options: [
            { en: "To leave her alone", ar: "أن يتركها وحدها" },
            { en: "To call Ms. Hill", ar: "أن يتصل بالسيدة هيل" },
            { en: "Not to tell Dad", ar: "ألّا يخبر أباه" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "Seventeen",
        titleAr: "سبعة عشر",
        lines: [
          { who: "Ben", en: "Mom, why did you leave school?", ar: "أمي، لماذا تركتِ المدرسة؟" },
          {
            en: "Mom sits down. She is quiet for a long time.",
            ar: "تجلس الأم. تبقى صامتة وقتاً طويلاً.",
          },
          {
            who: "Mom",
            en: "My father was very ill. I worked in a shop to help my family.",
            ar: "كان أبي مريضاً جداً. عملتُ في متجر لأساعد عائلتي.",
          },
          {
            who: "Mom",
            en: "Then I met your dad. Then you came. There was never time.",
            ar: "ثم قابلتُ أباك. ثم جئتَ أنت. لم يكن هناك وقت أبداً.",
          },
          {
            en: "Ben thinks of a girl of seventeen in a shop, every day, all day.",
            ar: "يفكّر بن في فتاة في السابعة عشرة في متجر، كل يوم، طوال اليوم.",
          },
          { who: "Ben", en: "Okay. Then there is time now.", ar: "حسناً. إذن هناك وقت الآن." },
        ],
        question: {
          en: "Why did Mom leave school?",
          ar: "لماذا تركت الأم المدرسة؟",
          options: [
            { en: "She didn't like her teachers", ar: "لم تكن تحب معلّميها" },
            { en: "Her father was ill and she worked", ar: "كان أبوها مريضاً فعملت" },
            { en: "She wanted to be a nurse", ar: "أرادت أن تصبح ممرّضة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Ben's Plan",
        titleAr: "خطة بن",
        lines: [
          {
            who: "Ben",
            en: "The next test is in two weeks. I can teach you.",
            ar: "الاختبار القادم بعد أسبوعين. أستطيع أن أعلّمك.",
          },
          { who: "Mom", en: "You? You hate grammar.", ar: "أنت؟ أنت تكره القواعد." },
          { who: "Ben", en: "Yes. But I'm very good at it.", ar: "نعم. لكنني جيد جداً فيها." },
          {
            en: "Mom laughs. This time it is a real laugh.",
            ar: "تضحك الأم. هذه المرة إنها ضحكة حقيقية.",
          },
          {
            en: "They make a plan: one hour every morning, before class.",
            ar: "يضعان خطة: ساعة واحدة كل صباح، قبل الحصة.",
          },
          {
            en: "Ben writes the plan on a big paper and puts it on the wall.",
            ar: "يكتب بن الخطة على ورقة كبيرة ويعلّقها على الحائط.",
          },
        ],
        question: {
          en: "When do they study?",
          ar: "متى يدرسان؟",
          options: [
            { en: "One hour every morning", ar: "ساعة كل صباح" },
            { en: "All night", ar: "طوال الليل" },
            { en: "On Sundays only", ar: "أيام الأحد فقط" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Party",
        titleAr: "الحفلة",
        lines: [
          {
            en: "After class, Kayla runs to Ben. She has a big smile.",
            ar: "بعد الحصة، تركض كايلا نحو بن. على وجهها ابتسامة كبيرة.",
          },
          {
            who: "Kayla",
            en: "My birthday party is on Friday night. Can you come?",
            ar: "حفلة عيد ميلادي ليلة الجمعة. هل تستطيع أن تأتي؟",
          },
          { who: "Ben", en: "Friday? Yes! Of course!", ar: "الجمعة؟ نعم! طبعاً!" },
          {
            en: "Then he remembers. The test is on Saturday morning.",
            ar: "ثم يتذكّر. الاختبار صباح السبت.",
          },
          {
            en: "Friday night is Mom's last night to study.",
            ar: "ليلة الجمعة هي آخر ليلة للأم لتدرس.",
          },
          {
            who: "Kayla",
            en: "Great! Bring your mom too. Just kidding.",
            ar: "رائع! أحضر أمك أيضاً. أمزح فقط.",
          },
        ],
        question: {
          en: "When is Mom's test?",
          ar: "متى اختبار الأم؟",
          options: [
            { en: "On Friday night", ar: "ليلة الجمعة" },
            { en: "On Monday morning", ar: "صباح الاثنين" },
            { en: "On Saturday morning", ar: "صباح السبت" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What is Ben's new problem?",
      ar: "ما مشكلة بن الجديدة؟",
      options: [
        { en: "Kayla is angry with him", ar: "كايلا غاضبة منه" },
        {
          en: "The party is the night before Mom's test",
          ar: "الحفلة في الليلة التي قبل اختبار أمه",
        },
        { en: "He has no money for a gift", ar: "ليس عنده مال لهدية" },
      ],
      answer: 1,
    },
    words: [
      { word: "worries", sentence: "He ___.", hintAr: "يقلق." },
      { word: "shop", sentence: "I worked in a ___ to help my family.", hintAr: "متجر." },
      { word: "grammar", sentence: "You hate ___.", hintAr: "القواعد." },
      { word: "stupid", sentence: "That's a ___ rule.", hintAr: "سخيف." },
      { word: "kidding", sentence: "Bring your mom too. Just ___.", hintAr: "يمزح." },
    ],
  },
  {
    slug: "flashcards-on-the-fridge",
    order: 41,
    level: "A1",
    tone: "funny",
    icon: "smartphone",
    title: "Cards on the Fridge",
    titleAr: "بطاقات على الثلاجة",
    summary:
      'The house is full of small cards, Dad learns the word "noun", and Kayla\'s party starts without Ben.',
    summaryAr: 'البيت مليء بالبطاقات الصغيرة، والأب يتعلّم كلمة "اسم"، وحفلة كايلا تبدأ من دون بن.',
    cast: { Dad: "david", Ben: "russ", Kayla: "ash", "Ms. Hill": "zara" },
    sections: [
      {
        title: "Small Cards",
        titleAr: "بطاقات صغيرة",
        lines: [
          {
            en: "That week, the house is full of small cards.",
            ar: "في ذلك الأسبوع، يمتلئ البيت بالبطاقات الصغيرة.",
          },
          {
            en: "They are on the fridge, on the doors, even in the bathroom.",
            ar: "إنها على الثلاجة، وعلى الأبواب، وحتى في الحمّام.",
          },
          { who: "Dad", en: 'Why does the milk say "noun"?', ar: 'لماذا مكتوب على الحليب "اسم"؟' },
          { who: "Ben", en: "Because milk is a noun, Dad.", ar: "لأن الحليب اسم يا أبي." },
          {
            en: "Dad learns ten words in two days. He is very proud.",
            ar: "يتعلّم الأب عشر كلمات في يومين. إنه فخور جداً.",
          },
          { who: "Dad", en: "I'm ready for college too!", ar: "أنا جاهز للكلية أيضاً!" },
        ],
        question: {
          en: "Where are the small cards?",
          ar: "أين البطاقات الصغيرة؟",
          options: [
            { en: "Only in Ben's room", ar: "في غرفة بن فقط" },
            { en: "All over the house", ar: "في كل مكان في البيت" },
            { en: "In Mom's car", ar: "في سيارة الأم" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Friday Night",
        titleAr: "ليلة الجمعة",
        lines: [
          {
            en: "On Friday night, Ben's phone buzzes. It's a photo from Kayla's party.",
            ar: "ليلة الجمعة، يهتزّ هاتف بن. إنها صورة من حفلة كايلا.",
          },
          {
            who: "Kayla",
            en: "Where are you? The music is great!",
            ar: "أين أنت؟ الموسيقى رائعة!",
          },
          {
            en: "Ben looks at the photo. Then he looks at his mom.",
            ar: "ينظر بن إلى الصورة. ثم ينظر إلى أمه.",
          },
          {
            en: "She is at the table with a cold cup of tea. She reads the same card again.",
            ar: "إنها على الطاولة ومعها كوب شاي بارد. تقرأ البطاقة نفسها مرة أخرى.",
          },
          { who: "Ben", en: "Sorry, Kayla. Family night.", ar: "آسف يا كايلا. ليلة عائلية." },
          {
            en: "He puts his phone in a drawer and sits down next to his mom.",
            ar: "يضع هاتفه في درج ويجلس بجانب أمه.",
          },
        ],
        question: {
          en: "What does Ben do with his phone?",
          ar: "ماذا يفعل بن بهاتفه؟",
          options: [
            { en: "He puts it in a drawer", ar: "يضعه في درج" },
            { en: "He calls Kayla", ar: "يتصل بكايلا" },
            { en: "He gives it to Dad", ar: "يعطيه لأبيه" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Saturday",
        titleAr: "السبت",
        lines: [
          {
            en: "On Saturday morning, the classroom is very quiet.",
            ar: "صباح السبت، الصف هادئ جداً.",
          },
          {
            en: "Ms. Hill gives out the tests. Mom's hands are cold.",
            ar: "توزّع السيدة هيل الاختبارات. يدا الأم باردتان.",
          },
          {
            en: "Mom looks at the paper. Her head is empty.",
            ar: "تنظر الأم إلى الورقة. رأسها فارغ.",
          },
          {
            en: "Ben sits two rows behind her. He can't help now.",
            ar: "يجلس بن خلفها بصفّين. لا يستطيع أن يساعد الآن.",
          },
          {
            en: 'He writes one word on a small card and holds it up: "Breathe."',
            ar: 'يكتب كلمة واحدة على بطاقة صغيرة ويرفعها: "تنفّسي."',
          },
          { en: "Mom breathes. Then she starts to write.", ar: "تتنفّس الأم. ثم تبدأ بالكتابة." },
        ],
        question: {
          en: "What does Ben write on the card?",
          ar: "ماذا يكتب بن على البطاقة؟",
          options: [
            { en: '"Good luck"', ar: '"حظاً سعيداً"' },
            { en: '"Noun"', ar: '"اسم"' },
            { en: '"Breathe"', ar: '"تنفّسي"' },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Monday",
        titleAr: "الاثنين",
        lines: [
          {
            en: "On Monday, Ms. Hill brings back the tests.",
            ar: "يوم الاثنين، تُعيد السيدة هيل الاختبارات.",
          },
          { en: "She puts a paper face down on every desk.", ar: "تضع ورقة مقلوبة على كل طاولة." },
          {
            en: "Ben gets his paper. Mom doesn't get a paper.",
            ar: "يحصل بن على ورقته. الأم لا تحصل على ورقة.",
          },
          {
            who: "Ms. Hill",
            en: "Linda, please stay after class.",
            ar: "ليندا، ابقي بعد الحصة من فضلك.",
          },
          { en: "Mom's face is suddenly white.", ar: "يصبح وجه الأم أبيض فجأة." },
          { who: "Ben", en: "Oh no.", ar: "أوه لا." },
        ],
        question: {
          en: "What does Ms. Hill say to Mom?",
          ar: "ماذا تقول السيدة هيل للأم؟",
          options: [
            { en: "Go home now", ar: "اذهبي إلى البيت الآن" },
            { en: "Stay after class", ar: "ابقي بعد الحصة" },
            { en: "Sit next to Ben", ar: "اجلسي بجانب بن" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why doesn't Ben go to the party?",
      ar: "لماذا لا يذهب بن إلى الحفلة؟",
      options: [
        { en: "He wants to help his mom", ar: "يريد أن يساعد أمه" },
        { en: "Kayla is angry with him", ar: "كايلا غاضبة منه" },
        { en: "He is sick", ar: "إنه مريض" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "fridge",
        sentence: "They are on the ___, on the doors, even in the bathroom.",
        hintAr: "الثلاجة.",
      },
      { word: "proud", sentence: "He is very ___.", hintAr: "فخور." },
      { word: "noun", sentence: "Because milk is a ___, Dad.", hintAr: "اسم (في القواعد)." },
      { word: "bathroom", sentence: "on the doors, even in the ___.", hintAr: "الحمّام." },
      {
        word: "classroom",
        sentence: "On Saturday morning, the ___ is very quiet.",
        hintAr: "الصف، قاعة الدرس.",
      },
    ],
  },
  {
    slug: "after-class",
    order: 42,
    level: "A1",
    tone: "serious",
    icon: "mail",
    title: "After Class",
    titleAr: "بعد الحصة",
    summary:
      "Ms. Hill has two papers. One makes Mom cry. The other one makes Ben say something terrible.",
    summaryAr: "عند السيدة هيل ورقتان. واحدة تُبكي الأم. والأخرى تجعل بن يقول شيئاً فظيعاً.",
    cast: { "Ms. Hill": "zara", Mom: "autumn", Ben: "russ", Dad: "david" },
    sections: [
      {
        title: "Stay",
        titleAr: "ابقي",
        lines: [
          {
            en: "Everybody leaves. Ben waits outside the door.",
            ar: "يغادر الجميع. ينتظر بن خارج الباب.",
          },
          {
            en: "He can hear a little, but not much.",
            ar: "يستطيع أن يسمع قليلاً، لكن ليس كثيراً.",
          },
          { who: "Ms. Hill", en: "Linda, I have your test here.", ar: "ليندا، اختبارك هنا معي." },
          {
            who: "Mom",
            en: "I know. It's bad. It's okay. I tried.",
            ar: "أعرف. إنه سيّئ. لا بأس. حاولتُ.",
          },
          {
            who: "Ms. Hill",
            en: "Linda, your score is eighty. It's the best in the class.",
            ar: "ليندا، درجتك ثمانون. إنها الأفضل في الصف.",
          },
          {
            en: "Mom puts her hand over her mouth. Then she cries.",
            ar: "تضع الأم يدها على فمها. ثم تبكي.",
          },
        ],
        question: {
          en: "What is Mom's score?",
          ar: "ما درجة الأم؟",
          options: [
            { en: "Forty-one", ar: "واحد وأربعون" },
            { en: "Fifty", ar: "خمسون" },
            { en: "Eighty", ar: "ثمانون" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Ben's Paper",
        titleAr: "ورقة بن",
        lines: [
          {
            en: "Ben opens the door. He is so happy for her.",
            ar: "يفتح بن الباب. إنه سعيد جداً من أجلها.",
          },
          { who: "Ben", en: "Mom! Eighty! I told you!", ar: "أمي! ثمانون! قلتُ لكِ!" },
          {
            en: "Then he sees Ms. Hill's face. She is not smiling.",
            ar: "ثم يرى وجه السيدة هيل. إنها لا تبتسم.",
          },
          {
            who: "Ms. Hill",
            en: "Ben, your paper is a different story.",
            ar: "بن، ورقتك قصة مختلفة.",
          },
          {
            en: "Ben turns over his paper. In big red letters: fifty-eight.",
            ar: "يقلب بن ورقته. بحروف حمراء كبيرة: ثمانية وخمسون.",
          },
          {
            en: "He didn't study for his own test. He only studied for hers.",
            ar: "لم يدرس لاختباره هو. درس لاختبارها فقط.",
          },
        ],
        question: {
          en: "Why is Ben's score bad?",
          ar: "لماذا درجة بن سيّئة؟",
          options: [
            { en: "He only studied for Mom's test", ar: "درس لاختبار أمه فقط" },
            { en: "He was at Kayla's party", ar: "كان في حفلة كايلا" },
            { en: "He was sick that day", ar: "كان مريضاً ذلك اليوم" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "The Car",
        titleAr: "السيارة",
        lines: [
          {
            en: "In the car, Mom is very happy. She sings with the radio.",
            ar: "في السيارة، الأم سعيدة جداً. تغنّي مع الراديو.",
          },
          {
            who: "Mom",
            en: "Let's tell Dad! Let's have pizza tonight!",
            ar: "لنخبر أباك! لنأكل بيتزا الليلة!",
          },
          {
            who: "Ben",
            en: "Fifty-eight, Mom. Fifty-eight!",
            ar: "ثمانية وخمسون يا أمي. ثمانية وخمسون!",
          },
          {
            who: "Mom",
            en: "Oh, honey. I can help you now. We can study together.",
            ar: "أوه يا حبيبي. أستطيع أن أساعدك الآن. يمكننا أن ندرس معاً.",
          },
          {
            who: "Ben",
            en: "I don't want you there! It's my college, not yours!",
            ar: "لا أريدكِ هناك! إنها كليتي، لا كليتك!",
          },
          {
            en: "The car is suddenly very quiet. Mom turns off the radio.",
            ar: "تصبح السيارة هادئة جداً فجأة. تطفئ الأم الراديو.",
          },
        ],
        question: {
          en: "What does Ben say to his mom?",
          ar: "ماذا يقول بن لأمه؟",
          options: [
            { en: "Let's have pizza", ar: "لنأكل بيتزا" },
            { en: "He doesn't want her at his college", ar: "لا يريدها في كليته" },
            { en: "He wants a new teacher", ar: "يريد معلّمة جديدة" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "A Note",
        titleAr: "ورقة صغيرة",
        lines: [
          {
            en: "At home, Mom goes to her room. She doesn't come down for dinner.",
            ar: "في البيت، تذهب الأم إلى غرفتها. لا تنزل للعشاء.",
          },
          { en: "Ben eats Dad's terrible soup alone.", ar: "يأكل بن حساء أبيه الفظيع وحده." },
          {
            who: "Dad",
            en: "She's proud of you, you know. Every day.",
            ar: "إنها فخورة بك، أتعرف. كل يوم.",
          },
          {
            en: "At eleven, Mom goes to work. She doesn't say goodbye.",
            ar: "في الحادية عشرة، تذهب الأم إلى العمل. لا تقول وداعاً.",
          },
          {
            en: "In the morning, Mom isn't home. There is a note on the fridge.",
            ar: "في الصباح، الأم ليست في البيت. هناك ورقة على الثلاجة.",
          },
          {
            en: 'It says: "Don\'t wait for me. Love, Mom."',
            ar: 'مكتوب فيها: "لا تنتظرني. مع حبي، أمك."',
          },
        ],
        question: {
          en: "Where is Mom's note?",
          ar: "أين ورقة الأم؟",
          options: [
            { en: "On Ben's bed", ar: "على سرير بن" },
            { en: "In the car", ar: "في السيارة" },
            { en: "On the fridge", ar: "على الثلاجة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why is Mom sad tonight?",
      ar: "لماذا الأم حزينة هذه الليلة؟",
      options: [
        { en: "Her score is bad", ar: "درجتها سيّئة" },
        { en: "Ben says a terrible thing to her", ar: "يقول لها بن شيئاً فظيعاً" },
        { en: "Dad makes bad soup", ar: "الأب يُعدّ حساءً سيّئاً" },
      ],
      answer: 1,
    },
    words: [
      { word: "score", sentence: "Your ___ is eighty.", hintAr: "درجة." },
      { word: "mouth", sentence: "Mom puts her hand over her ___.", hintAr: "فم." },
      { word: "different", sentence: "your paper is a ___ story.", hintAr: "مختلف." },
      { word: "sings", sentence: "She ___ with the radio.", hintAr: "تغنّي." },
      { word: "goodbye", sentence: "She doesn't say ___.", hintAr: "وداعاً." },
    ],
  },
  {
    slug: "my-hero",
    order: 43,
    level: "A1",
    tone: "inspiring",
    icon: "heart",
    title: "My Hero",
    titleAr: "بطلتي",
    summary:
      "The last day of English 101. Everybody reads about a person they admire, and one chair is empty.",
    summaryAr: "اليوم الأخير من الإنجليزية 101. يقرأ الجميع عن شخص يُعجَبون به، وهناك كرسي فارغ.",
    cast: { Kayla: "ash", Ben: "russ", "Ms. Hill": "zara", Mom: "autumn" },
    sections: [
      {
        title: "The Last Day",
        titleAr: "اليوم الأخير",
        lines: [
          {
            en: "It's the last day of English 101. Everybody reads their project today.",
            ar: "إنه اليوم الأخير من الإنجليزية 101. يقرأ الجميع مشروعهم اليوم.",
          },
          {
            en: "Ben sits near the door. Mom's chair is empty.",
            ar: "يجلس بن قرب الباب. كرسي الأم فارغ.",
          },
          { who: "Kayla", en: "Where's your mom?", ar: "أين أمك؟" },
          {
            who: "Ben",
            en: "I don't know. She doesn't answer her phone.",
            ar: "لا أعرف. لا تردّ على هاتفها.",
          },
          {
            en: "Kayla reads about her grandfather. Josh reads about a football player.",
            ar: "تقرأ كايلا عن جدّها. ويقرأ جوش عن لاعب كرة قدم.",
          },
          { who: "Ms. Hill", en: "Ben Carter? It's your turn.", ar: "بن كارتر؟ إنه دورك." },
        ],
        question: {
          en: "Who does Kayla read about?",
          ar: "عمّن تقرأ كايلا؟",
          options: [
            { en: "Her grandfather", ar: "جدّها" },
            { en: "A football player", ar: "لاعب كرة قدم" },
            { en: "Her mom", ar: "أمها" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "My Hero",
        titleAr: "بطلتي",
        lines: [
          {
            en: "Ben stands up. His paper is in his hand, but he doesn't read it.",
            ar: "يقف بن. ورقته في يده، لكنه لا يقرؤها.",
          },
          {
            who: "Ben",
            en: "My hero is my mom. She isn't here today, and that's because of me.",
            ar: "بطلتي هي أمي. إنها ليست هنا اليوم، وهذا بسببي.",
          },
          {
            who: "Ben",
            en: "She left school at seventeen to help her family.",
            ar: "تركت المدرسة في السابعة عشرة لتساعد عائلتها.",
          },
          {
            who: "Ben",
            en: "Now she cleans a hospital at night, and she has the best score in this class.",
            ar: "الآن تنظّف مستشفى ليلاً، وعندها أفضل درجة في هذا الصف.",
          },
          {
            who: "Ben",
            en: "I said a terrible thing to her. I want to say sorry.",
            ar: "قلتُ لها شيئاً فظيعاً. أريد أن أعتذر.",
          },
          {
            en: "Then the door opens. Mom is there, in her blue uniform.",
            ar: "ثم ينفتح الباب. الأم هناك، بزيّها الأزرق.",
          },
        ],
        question: {
          en: "What does Ben want to say to his mom?",
          ar: "ماذا يريد بن أن يقول لأمه؟",
          options: [
            { en: "Goodbye", ar: "وداعاً" },
            { en: "Happy birthday", ar: "عيد ميلاد سعيد" },
            { en: "Sorry", ar: "آسف" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Linda Carter",
        titleAr: "ليندا كارتر",
        lines: [
          {
            who: "Mom",
            en: "Sorry, sorry. A long night at the hospital.",
            ar: "آسفة، آسفة. ليلة طويلة في المستشفى.",
          },
          {
            en: "The class claps. Mom doesn't understand why.",
            ar: "يصفّق الصف. الأم لا تفهم لماذا.",
          },
          {
            who: "Ms. Hill",
            en: "Linda, it's your turn too. Are you ready?",
            ar: "ليندا، إنه دورك أيضاً. هل أنتِ جاهزة؟",
          },
          {
            en: "Mom takes out her paper. Her hands shake a little.",
            ar: "تُخرج الأم ورقتها. ترتجف يداها قليلاً.",
          },
          {
            who: "Mom",
            en: "My hero is a young man. He hates grammar, but he teaches it to me.",
            ar: "بطلي شاب. يكره القواعد، لكنه يعلّمني إياها.",
          },
          {
            who: "Mom",
            en: "He missed a party for me. His name is Ben Carter.",
            ar: "فاتته حفلة من أجلي. اسمه بن كارتر.",
          },
        ],
        question: {
          en: "Who is Mom's hero?",
          ar: "من بطل الأم؟",
          options: [
            { en: "Her father", ar: "أبوها" },
            { en: "Ben", ar: "بن" },
            { en: "Ms. Hill", ar: "السيدة هيل" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "Next Semester",
        titleAr: "الفصل القادم",
        lines: [
          {
            en: "After class, Kayla runs to Mom and gives her a flower from her bag.",
            ar: "بعد الحصة، تركض كايلا نحو الأم وتعطيها زهرة من حقيبتها.",
          },
          { who: "Kayla", en: "Your family is the best.", ar: "عائلتك هي الأفضل." },
          {
            en: "Ben gets a C in English 101. Mom gets an A.",
            ar: "يحصل بن على C في الإنجليزية 101. وتحصل الأم على A.",
          },
          {
            en: 'In the car, Mom shows him a new paper: "Next semester: Biology 101."',
            ar: 'في السيارة، تريه الأم ورقة جديدة: "الفصل القادم: الأحياء 101."',
          },
          { who: "Ben", en: "Please, Mom. Not my class.", ar: "أرجوكِ يا أمي. ليس صفّي." },
          {
            who: "Mom",
            en: "Too late, honey. My name is already on the list.",
            ar: "فات الأوان يا حبيبي. اسمي في القائمة منذ الآن.",
          },
        ],
        question: {
          en: "What grade does Mom get?",
          ar: "ما الدرجة التي تحصل عليها الأم؟",
          options: [
            { en: "An A", ar: "درجة A" },
            { en: "A C", ar: "درجة C" },
            { en: "A B", ar: "درجة B" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "How does the story end?",
      ar: "كيف تنتهي القصة؟",
      options: [
        { en: "Mom leaves college", ar: "الأم تترك الكلية" },
        { en: "Ben moves to a new college", ar: "بن ينتقل إلى كلية جديدة" },
        {
          en: "They are proud of each other, and Mom goes on",
          ar: "كل منهما فخور بالآخر، والأم تكمل",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "hero", sentence: "My ___ is my mom.", hintAr: "بطل." },
      { word: "sorry", sentence: "I want to say ___.", hintAr: "آسف." },
      { word: "turn", sentence: "It's your ___.", hintAr: "دور." },
      { word: "grandfather", sentence: "Kayla reads about her ___.", hintAr: "جدّ." },
      { word: "semester", sentence: '"Next ___: Biology 101."', hintAr: "الفصل الدراسي." },
    ],
  },
];

export const SAME_CLASS_EXAMS: Record<string, PassageExamSeed> = {
  "here-mom": [
    q(
      "How old is Ben?",
      "كم عمر بن؟",
      2,
      ["Sixteen", "ستة عشر"],
      ["Twenty", "عشرون"],
      ["Eighteen", "ثمانية عشر"],
    ),
    tf("Ben's college is very far from home.", "كلية بن بعيدة جداً عن البيت.", false),
    q(
      "What color are Kayla's glasses?",
      "ما لون نظارة كايلا؟",
      0,
      ["Green", "خضراء"],
      ["Black", "سوداء"],
      ["Red", "حمراء"],
    ),
    tf("Ms. Hill has short grey hair.", "السيدة هيل شعرها رمادي قصير.", true),
    q(
      "Why is Mom late?",
      "لماذا تأخرت الأم؟",
      1,
      ["She is at work", "إنها في العمل"],
      ["The parking is terrible", "موقف السيارات فظيع"],
      ["Her car is broken", "سيارتها معطّلة"],
    ),
  ],
  "hands-up": [
    q(
      "What food does Mom make?",
      "ما الطعام الذي تعدّه الأم؟",
      1,
      ["Soup", "حساء"],
      ["Pasta", "معكرونة"],
      ["Pizza", "بيتزا"],
    ),
    tf("Dad knows about Mom's plan.", "الأب يعرف عن خطة الأم.", true),
    q(
      "How old is Mom?",
      "كم عمر الأم؟",
      0,
      ["Forty-six", "ستة وأربعون"],
      ["Thirty-six", "ستة وثلاثون"],
      ["Fifty-six", "ستة وخمسون"],
    ),
    tf("Ben knows why Mom left school.", "بن يعرف لماذا تركت أمه المدرسة.", false),
    q(
      "When does Ms. Hill ask about the short story?",
      "متى تسأل السيدة هيل عن القصة القصيرة؟",
      2,
      ["On Monday", "يوم الاثنين"],
      ["On Friday", "يوم الجمعة"],
      ["On Wednesday", "يوم الأربعاء"],
    ),
  ],
  "a-person-i-admire": [
    q(
      "What does Mom say when Ben shows her a mistake?",
      "ماذا تقول الأم عندما يريها بن خطأً؟",
      2,
      ["She says Ben is wrong", "تقول إن بن مخطئ"],
      ["She starts to cry", "تبدأ بالبكاء"],
      ["She says she is just tired", "تقول إنها متعبة فقط"],
    ),
    tf("Dad is a very good cook.", "الأب طبّاخ جيد جداً.", false),
    q(
      "What color is Mom's uniform?",
      "ما لون زيّ الأم؟",
      1,
      ["White", "أبيض"],
      ["Blue", "أزرق"],
      ["Green", "أخضر"],
    ),
    tf("Mom's hands are red and dry.", "يدا الأم حمراوان وجافّتان.", true),
    q(
      "What was Mom's score on the first test?",
      "ما درجة الأم في الاختبار الأول؟",
      0,
      ["Forty-one", "واحد وأربعون"],
      ["Fifty-one", "واحد وخمسون"],
      ["Ninety-one", "واحد وتسعون"],
    ),
  ],
  "dont-tell-dad": [
    q(
      "What time does Mom come home?",
      "في أي ساعة تعود الأم إلى البيت؟",
      0,
      ["At seven in the morning", "في السابعة صباحاً"],
      ["At eleven at night", "في الحادية عشرة ليلاً"],
      ["At noon", "عند الظهر"],
    ),
    tf("Mom met Ben's dad after she left school.", "قابلت الأم أبا بن بعد أن تركت المدرسة.", true),
    q(
      "Where does Ben put the plan?",
      "أين يضع بن الخطة؟",
      1,
      ["In his bag", "في حقيبته"],
      ["On the wall", "على الحائط"],
      ["Under the door", "تحت الباب"],
    ),
    tf("Ben loves grammar.", "بن يحب القواعد.", false),
    q(
      "When is Kayla's party?",
      "متى حفلة كايلا؟",
      2,
      ["On Saturday morning", "صباح السبت"],
      ["On Sunday afternoon", "عصر الأحد"],
      ["On Friday night", "ليلة الجمعة"],
    ),
  ],
  "flashcards-on-the-fridge": [
    q(
      "How many words does Dad learn in two days?",
      "كم كلمة يتعلّم الأب في يومين؟",
      2,
      ["Two", "كلمتين"],
      ["Five", "خمس"],
      ["Ten", "عشر"],
    ),
    tf(
      "Mom has a cup of hot coffee on Friday night.",
      "عند الأم كوب قهوة ساخنة ليلة الجمعة.",
      false,
    ),
    q(
      "Where does Ben sit in the test?",
      "أين يجلس بن في الاختبار؟",
      1,
      ["Next to Mom", "بجانب أمه"],
      ["Two rows behind Mom", "خلف أمه بصفّين"],
      ["Near the door", "قرب الباب"],
    ),
    tf("On Monday, Mom doesn't get her test back.", "يوم الاثنين، لا تستعيد الأم اختبارها.", true),
    q(
      "What happens to Mom's face?",
      "ماذا يحدث لوجه الأم؟",
      0,
      ["It goes white", "يصبح أبيض"],
      ["It goes red", "يصبح أحمر"],
      ["She smiles", "تبتسم"],
    ),
  ],
  "after-class": [
    q(
      "Where does Ben wait?",
      "أين ينتظر بن؟",
      1,
      ["In the car", "في السيارة"],
      ["Outside the door", "خارج الباب"],
      ["At home", "في البيت"],
    ),
    tf("Ms. Hill smiles at Ben.", "السيدة هيل تبتسم لبن.", false),
    q(
      "What is Ben's score?",
      "ما درجة بن؟",
      0,
      ["Fifty-eight", "ثمانية وخمسون"],
      ["Eighty", "ثمانون"],
      ["Forty-one", "واحد وأربعون"],
    ),
    tf("Mom wants pizza tonight.", "الأم تريد بيتزا الليلة.", true),
    q(
      "What does Dad say about Mom?",
      "ماذا يقول الأب عن الأم؟",
      2,
      ["She is very tired", "إنها متعبة جداً"],
      ["She is angry with Ben", "إنها غاضبة من بن"],
      ["She is proud of Ben every day", "إنها فخورة ببن كل يوم"],
    ),
  ],
  "my-hero": [
    q(
      "Where does Ben sit today?",
      "أين يجلس بن اليوم؟",
      1,
      ["Next to Kayla", "بجانب كايلا"],
      ["Near the door", "قرب الباب"],
      ["At the front", "في الأمام"],
    ),
    tf("Ben reads his paper to the class.", "يقرأ بن ورقته أمام الصف.", false),
    q(
      "Why is Mom late?",
      "لماذا تأخرت الأم؟",
      0,
      ["A long night at the hospital", "ليلة طويلة في المستشفى"],
      ["Bad parking", "موقف سيارات سيّئ"],
      ["She forgot the day", "نسيت اليوم"],
    ),
    tf("Kayla gives Mom a flower.", "تعطي كايلا الأم زهرة.", true),
    q(
      "What class does Mom take next?",
      "ما الصف الذي ستأخذه الأم بعد ذلك؟",
      2,
      ["English 102", "الإنجليزية 102"],
      ["Math 101", "الرياضيات 101"],
      ["Biology 101", "الأحياء 101"],
    ),
  ],
};
