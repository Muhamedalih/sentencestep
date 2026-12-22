import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The sixth A2 series: "Grandson for Rent", seven episodes about an actor who is paid to be somebody's grandson (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const GRANDSON_FOR_RENT_EPISODES: PassageSeed[] = [
  {
    slug: "must-like-soup",
    order: 51,
    level: "A2",
    tone: "funny",
    icon: "mail",
    title: "Must Like Soup",
    titleAr: "يجب أن يحب الحساء",
    summary:
      "Owen is an actor with no work. Then he finds the strangest job in the city on a supermarket wall.",
    summaryAr: "أوين ممثّل بلا عمل. ثم يجد أغرب وظيفة في المدينة على جدار سوبرماركت.",
    cast: { Owen: "russ", Rose: "autumn", Vera: "zara" },
    sections: [
      {
        title: "The Ad",
        titleAr: "الإعلان",
        lines: [
          {
            en: "Owen Price was twenty-four, and he was a very good actor. Nobody knew it yet.",
            ar: "كان أوين برايس في الرابعة والعشرين، وكان ممثّلاً ممتازاً. لكن لم يعرف أحد ذلك بعد.",
          },
          {
            en: "He delivered pizzas at night and waited for the theater to call. It never called.",
            ar: "كان يوصل البيتزا في الليل وينتظر اتصال المسرح. لم يتّصل المسرح أبداً.",
          },
          {
            en: "One rainy Monday, he saw a piece of paper on the wall of a supermarket.",
            ar: "في يوم اثنين ماطر، رأى ورقة على جدار سوبرماركت.",
          },
          {
            en: '"WANTED: a grandson. One week. Seven hundred dollars. Must like soup."',
            ar: '"مطلوب: حفيد. لمدة أسبوع. سبعمئة دولار. يجب أن يحب الحساء."',
          },
          { who: "Owen", en: "I like soup.", ar: "أنا أحب الحساء." },
        ],
        question: {
          en: "Where did Owen see the ad?",
          ar: "أين رأى أوين الإعلان؟",
          options: [
            { en: "In a theater", ar: "في مسرح" },
            { en: "On a supermarket wall", ar: "على جدار سوبرماركت" },
            { en: "On a pizza box", ar: "على علبة بيتزا" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Soup Test",
        titleAr: "اختبار الحساء",
        lines: [
          {
            en: "The door opened before he knocked. Rose Adler was seventy-nine and very small.",
            ar: "انفتح الباب قبل أن يطرقه. كانت روز أدلر في التاسعة والسبعين وصغيرة الحجم جداً.",
          },
          { who: "Rose", en: "Sit. Eat. Then we'll talk.", ar: "اجلس. كُل. ثم نتحدّث." },
          {
            en: "The chicken soup was the best thing in his whole week. He finished two bowls.",
            ar: "كان حساء الدجاج أفضل شيء في أسبوعه كله. أنهى طبقين.",
          },
          {
            who: "Rose",
            en: "My sister Vera is coming tomorrow. I haven't seen her for twenty years.",
            ar: "أختي فيرا قادمة غداً. لم أرها منذ عشرين عاماً.",
          },
          {
            who: "Rose",
            en: "In my letters, I told her that my grandson visits me every Sunday.",
            ar: "في رسائلي، أخبرتها أن حفيدي يزورني كل يوم أحد.",
          },
          { who: "Owen", en: "And he doesn't.", ar: "وهو لا يزوركِ." },
        ],
        question: {
          en: "What did Rose write to her sister?",
          ar: "ماذا كتبت روز لأختها؟",
          options: [
            { en: "That she makes good soup", ar: "أنها تصنع حساءً جيداً" },
            { en: "That she has no family", ar: "أن ليس عندها عائلة" },
            { en: "That her grandson visits every week", ar: "أن حفيدها يزورها كل أسبوع" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The List",
        titleAr: "القائمة",
        lines: [
          {
            en: "Rose gave him a list. It was longer than some of his plays.",
            ar: "أعطته روز قائمة. كانت أطول من بعض مسرحياته.",
          },
          {
            who: "Owen",
            en: '"Your name is Daniel. You are a doctor. You hate cats. You play the piano."',
            ar: '"اسمك دانيال. أنت طبيب. تكره القطط. تعزف على البيانو."',
          },
          {
            who: "Owen",
            en: "Mrs. Adler, I don't play the piano.",
            ar: "سيدة أدلر، أنا لا أعزف على البيانو.",
          },
          { who: "Rose", en: "You're an actor. Act.", ar: "أنت ممثّل. إذن مثِّل." },
          { who: "Owen", en: "And the real Daniel? Where is he?", ar: "ودانيال الحقيقي؟ أين هو؟" },
          {
            en: "Rose washed a bowl that was already clean.",
            ar: "غسلت روز طبقاً كان نظيفاً أصلاً.",
          },
          {
            who: "Rose",
            en: "He hasn't called me for six years.",
            ar: "لم يتّصل بي منذ ست سنوات.",
          },
        ],
        question: {
          en: "What is true about the real Daniel?",
          ar: "ما الصحيح عن دانيال الحقيقي؟",
          options: [
            { en: "He hasn't called for six years", ar: "لم يتّصل منذ ست سنوات" },
            { en: "He visits every Sunday", ar: "يزورها كل يوم أحد" },
            { en: "He is an actor too", ar: "هو ممثّل أيضاً" },
          ],
          answer: 0,
          evidence: 6,
        },
      },
      {
        title: "Too Early",
        titleAr: "مبكّرة جداً",
        lines: [
          {
            en: "Then the doorbell rang. Rose looked through the window, and her face went white.",
            ar: "ثم رنّ جرس الباب. نظرت روز من النافذة، وابيضّ وجهها.",
          },
          {
            who: "Rose",
            en: "It's Vera! She's a day early!",
            ar: "إنها فيرا! جاءت قبل موعدها بيوم!",
          },
          {
            en: "A tall woman in a long fur coat walked in and looked at Owen from head to toe.",
            ar: "دخلت امرأة طويلة ترتدي معطف فرو طويلاً ونظرت إلى أوين من رأسه إلى قدميه.",
          },
          {
            who: "Vera",
            en: "So this is Daniel. The famous doctor.",
            ar: "إذن هذا هو دانيال. الطبيب المشهور.",
          },
          {
            who: "Owen",
            en: "Hello, Aunt Vera. Grandma talks about you all the time.",
            ar: "مرحباً يا خالة فيرا. جدتي تتحدّث عنكِ طوال الوقت.",
          },
          {
            en: "Vera pointed at the old piano in the corner.",
            ar: "أشارت فيرا إلى البيانو القديم في الزاوية.",
          },
          { who: "Vera", en: "Wonderful. Play something for us.", ar: "رائع. اعزف لنا شيئاً." },
        ],
        question: {
          en: "What does Vera ask Owen to do?",
          ar: "ماذا تطلب فيرا من أوين؟",
          options: [
            { en: "Make some soup", ar: "أن يصنع حساءً" },
            { en: "Play the piano", ar: "أن يعزف على البيانو" },
            { en: "Take her coat", ar: "أن يأخذ معطفها" },
          ],
          answer: 1,
          evidence: 6,
        },
      },
    ],
    closing: {
      en: "What is Owen's new job?",
      ar: "ما وظيفة أوين الجديدة؟",
      options: [
        { en: "To cook for two sisters", ar: "أن يطبخ لأختين" },
        { en: "To find Rose's real grandson", ar: "أن يجد حفيد روز الحقيقي" },
        { en: "To pretend to be Rose's grandson", ar: "أن يتظاهر بأنه حفيد روز" },
      ],
      answer: 2,
    },
    words: [
      { word: "actor", sentence: "he was a very good ___.", hintAr: "ممثّل." },
      { word: "grandson", sentence: "WANTED: a ___.", hintAr: "حفيد." },
      { word: "soup", sentence: "Must like ___.", hintAr: "حساء." },
      { word: "piano", sentence: "You play the ___.", hintAr: "بيانو." },
      { word: "early", sentence: "She's a day ___!", hintAr: "مبكّر." },
    ],
  },
  {
    slug: "doctor-daniel",
    order: 52,
    level: "A2",
    tone: "funny",
    icon: "heart",
    title: "Doctor Daniel",
    titleAr: "الدكتور دانيال",
    summary:
      "Owen has told one small lie. Then the neighbor falls off a ladder, and everybody shouts for a doctor.",
    summaryAr: "قال أوين كذبة صغيرة واحدة. ثم يسقط الجار عن السلم، ويصرخ الجميع طلباً لطبيب.",
    cast: { Owen: "russ", Vera: "zara", Rose: "autumn", "Mr. Pike": "david", Jo: "ash" },
    sections: [
      {
        title: "The Finger",
        titleAr: "الإصبع",
        lines: [
          {
            en: "Owen sat down at the piano and lifted his hands. Then he cried out.",
            ar: "جلس أوين إلى البيانو ورفع يديه. ثم صرخ من الألم.",
          },
          {
            who: "Owen",
            en: "Oh! I hurt my finger yesterday. In surgery.",
            ar: "آه! جرحتُ إصبعي أمس. في غرفة العمليات.",
          },
          {
            who: "Vera",
            en: "Your own finger? You operated on yourself?",
            ar: "إصبعك أنت؟ هل أجريتَ العملية لنفسك؟",
          },
          { en: "Rose dropped a spoon very loudly.", ar: "أوقعت روز ملعقة بصوت عالٍ جداً." },
          { who: "Rose", en: "Who wants soup?", ar: "من يريد حساءً؟" },
        ],
        question: {
          en: "Why did Rose drop the spoon?",
          ar: "لماذا أوقعت روز الملعقة؟",
          options: [
            { en: "To change the subject", ar: "لتغيّر الموضوع" },
            { en: "Because it was hot", ar: "لأنها كانت ساخنة" },
            { en: "Because she hurt her hand", ar: "لأنها جرحت يدها" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "A Life Full of Stories",
        titleAr: "حياة مليئة بالقصص",
        lines: [
          {
            en: "At dinner, Vera talked about her big villa in Italy and her rich husband.",
            ar: "على العشاء، تحدّثت فيرا عن فيلتها الكبيرة في إيطاليا وزوجها الغني.",
          },
          {
            en: "Rose talked about Daniel, her perfect grandson. Owen ate and tried to remember the list.",
            ar: "تحدّثت روز عن دانيال، حفيدها المثالي. كان أوين يأكل ويحاول أن يتذكّر القائمة.",
          },
          {
            who: "Vera",
            en: "And how many people have you saved, Daniel?",
            ar: "وكم شخصاً أنقذتَ يا دانيال؟",
          },
          { who: "Owen", en: "All of them. Except on Mondays.", ar: "كلهم. إلا أيام الاثنين." },
          { en: "Rose kicked him under the table.", ar: "ركلته روز تحت الطاولة." },
        ],
        question: {
          en: "What did Vera say she had in Italy?",
          ar: "ماذا قالت فيرا إنها تملك في إيطاليا؟",
          options: [
            { en: "A small shop", ar: "محلاً صغيراً" },
            { en: "A hospital", ar: "مستشفى" },
            { en: "A big villa", ar: "فيلا كبيرة" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "Is There a Doctor?",
        titleAr: "هل يوجد طبيب؟",
        lines: [
          {
            en: "Suddenly, there was a crash downstairs and a terrible shout.",
            ar: "فجأة، سُمع صوت سقوط في الأسفل وصرخة فظيعة.",
          },
          { who: "Rose", en: "That's Mr. Pike, my neighbor!", ar: "هذا السيد بايك، جاري!" },
          {
            en: "He was lying on the floor next to a ladder, with a light bulb still in his hand.",
            ar: "كان مستلقياً على الأرض بجانب سلّم، وما زال مصباح في يده.",
          },
          { who: "Mr. Pike", en: "My leg! Call a doctor!", ar: "ساقي! اتّصلوا بطبيب!" },
          {
            who: "Vera",
            en: "We don't need to call. We have one.",
            ar: "لا داعي للاتصال. عندنا واحد.",
          },
          {
            en: "Four people looked at Owen. He felt very sick.",
            ar: "نظر أربعة أشخاص إلى أوين. شعر بالغثيان.",
          },
        ],
        question: {
          en: "What happened to Mr. Pike?",
          ar: "ماذا حدث للسيد بايك؟",
          options: [
            { en: "He ate bad soup", ar: "أكل حساءً سيئاً" },
            { en: "He fell off a ladder", ar: "سقط عن سلّم" },
            { en: "He lost his keys", ar: "فقد مفاتيحه" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Doctor in His Pocket",
        titleAr: "الطبيبة في جيبه",
        lines: [
          {
            who: "Owen",
            en: "Everybody out, please! I need air. I mean, he needs air.",
            ar: "ليخرج الجميع من فضلكم! أحتاج هواءً. أقصد، هو يحتاج هواءً.",
          },
          {
            en: "He called his sister Jo, who was a real nurse, and hid the phone in his pocket.",
            ar: "اتّصل بأخته جو، وهي ممرّضة حقيقية، وأخفى الهاتف في جيبه.",
          },
          {
            who: "Jo",
            en: "Can he move his toes? Yes? Good. Put ice on the ankle and don't let him stand.",
            ar: "هل يستطيع أن يحرّك أصابع قدمه؟ نعم؟ جيد. ضع ثلجاً على الكاحل ولا تدعه يقف.",
          },
          {
            en: "Twenty minutes later, Mr. Pike was smiling. Owen was a hero.",
            ar: "بعد عشرين دقيقة، كان السيد بايك يبتسم. وصار أوين بطلاً.",
          },
          {
            en: "But Vera was standing in the doorway, and she had heard everything.",
            ar: "لكن فيرا كانت تقف عند الباب، وقد سمعت كل شيء.",
          },
          {
            who: "Vera",
            en: "What a clever pocket. Tell me, Daniel, can I see the old scar on your arm?",
            ar: "يا له من جيب ذكي. قل لي يا دانيال، هل يمكنني أن أرى الندبة القديمة على ذراعك؟",
          },
        ],
        question: {
          en: "Who really helped Mr. Pike?",
          ar: "من ساعد السيد بايك حقاً؟",
          options: [
            { en: "Owen's sister, on the phone", ar: "أخت أوين، على الهاتف" },
            { en: "Vera", ar: "فيرا" },
            { en: "The real Daniel", ar: "دانيال الحقيقي" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why is Owen in trouble now?",
      ar: "لماذا أوين في ورطة الآن؟",
      options: [
        { en: "Mr. Pike is very angry", ar: "السيد بايك غاضب جداً" },
        { en: "Vera has started to doubt him", ar: "بدأت فيرا تشك فيه" },
        { en: "Rose doesn't want to pay him", ar: "لا تريد روز أن تدفع له" },
      ],
      answer: 1,
    },
    words: [
      { word: "finger", sentence: "I hurt my ___ yesterday.", hintAr: "إصبع." },
      { word: "villa", sentence: "Vera talked about her big ___ in Italy", hintAr: "فيلا." },
      { word: "neighbor", sentence: "That's Mr. Pike, my ___!", hintAr: "جار." },
      { word: "ladder", sentence: "on the floor next to a ___", hintAr: "سلّم." },
      { word: "ankle", sentence: "Put ice on the ___", hintAr: "كاحل." },
    ],
  },
  {
    slug: "the-scar",
    order: 53,
    level: "A2",
    tone: "serious",
    icon: "heart",
    title: "The Scar",
    titleAr: "الندبة",
    summary: "An actor can make a scar in four minutes. But nobody told the rain.",
    summaryAr: "يستطيع الممثّل أن يصنع ندبة في أربع دقائق. لكن لم يخبر أحد المطر بذلك.",
    cast: { Owen: "russ", Vera: "zara", Rose: "autumn" },
    sections: [
      {
        title: "Four Minutes",
        titleAr: "أربع دقائق",
        lines: [
          {
            who: "Owen",
            en: "Of course, Aunt Vera. I just need the bathroom first.",
            ar: "بالطبع يا خالة فيرا. أحتاج إلى الحمّام أولاً فقط.",
          },
          {
            en: "He locked the door and opened his bag. An actor always has makeup.",
            ar: "أقفل الباب وفتح حقيبته. الممثّل معه مكياج دائماً.",
          },
          {
            en: 'He remembered number nineteen on Rose\'s list: "Fell off a bike at five. Left arm."',
            ar: 'تذكّر رقم تسعة عشر في قائمة روز: "سقط عن دراجة وعمره خمس سنوات. الذراع اليسرى."',
          },
          {
            en: "He made it with makeup, a little brown and a little pink, in four minutes.",
            ar: "صنعها بالمكياج، قليل من البني وقليل من الوردي، في أربع دقائق.",
          },
          {
            en: "It was a beautiful scar. He was almost proud of it.",
            ar: "كانت ندبة جميلة. كان فخوراً بها تقريباً.",
          },
        ],
        question: {
          en: "How did Owen know about the scar?",
          ar: "كيف عرف أوين عن الندبة؟",
          options: [
            { en: "Vera described it", ar: "وصفتها فيرا" },
            { en: "It was on Rose's list", ar: "كانت في قائمة روز" },
            { en: "He saw a photo", ar: "رأى صورة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Very New",
        titleAr: "جديدة جداً",
        lines: [
          {
            en: "Vera put on her glasses and looked at the scar for a long time.",
            ar: "لبست فيرا نظارتها ونظرت إلى الندبة طويلاً.",
          },
          {
            who: "Vera",
            en: "You were five. It looks very new.",
            ar: "كان عمرك خمس سنوات. لكنها تبدو جديدة جداً.",
          },
          {
            who: "Owen",
            en: "I have young skin. It's all the soup.",
            ar: "بشرتي شابة. إنه بفضل الحساء.",
          },
          {
            en: "For a second, Vera's mouth moved. It was almost a smile.",
            ar: "للحظة، تحرّك فم فيرا. كانت ابتسامة تقريباً.",
          },
          { who: "Vera", en: "Then I must eat more of it.", ar: "إذن يجب أن آكل منه أكثر." },
        ],
        question: {
          en: "What did Vera say about the scar?",
          ar: "ماذا قالت فيرا عن الندبة؟",
          options: [
            { en: "It was on the wrong arm", ar: "إنها على الذراع الخطأ" },
            { en: "It was very ugly", ar: "إنها قبيحة جداً" },
            { en: "It looked new", ar: "إنها تبدو جديدة" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Lamp",
        titleAr: "المصباح",
        lines: [
          {
            en: "The days went by, and something strange happened. Owen started to like the job.",
            ar: "مرّت الأيام، وحدث شيء غريب. بدأ أوين يحب هذا العمل.",
          },
          {
            en: "Rose taught him to cut carrots and to add salt with his fingers.",
            ar: "علّمته روز كيف يقطع الجزر وكيف يضيف الملح بأصابعه.",
          },
          {
            en: "When he came home late, there was always a lamp on in the window.",
            ar: "عندما كان يعود متأخراً، كان هناك دائماً مصباح مضاء في النافذة.",
          },
          {
            who: "Owen",
            en: "You don't have to wait for me, Mrs. Adler.",
            ar: "لا داعي لأن تنتظريني يا سيدة أدلر.",
          },
          {
            who: "Rose",
            en: "I'm not waiting. I'm just awake.",
            ar: "أنا لا أنتظر. أنا مستيقظة فقط.",
          },
          {
            en: "Owen's own grandparents had died before he was born. Nobody had ever left a light on for him.",
            ar: "كان جدّا أوين قد توفّيا قبل أن يولد. لم يترك له أحد نوراً مضاءً من قبل.",
          },
        ],
        question: {
          en: "What was always in the window at night?",
          ar: "ماذا كان في النافذة دائماً في الليل؟",
          options: [
            { en: "A light", ar: "ضوء" },
            { en: "A cat", ar: "قطة" },
            { en: "A letter", ar: "رسالة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Drawer",
        titleAr: "الدرج",
        lines: [
          {
            en: "On Thursday, they walked home from the market, and the sky opened.",
            ar: "يوم الخميس، كانا يمشيان عائدين من السوق، فانهمر المطر.",
          },
          {
            en: "The beautiful scar ran down Owen's arm like chocolate milk. Rose laughed until she had to sit down.",
            ar: "سالت الندبة الجميلة على ذراع أوين مثل حليب الشوكولاتة. ضحكت روز حتى اضطرّت أن تجلس.",
          },
          {
            who: "Rose",
            en: "Quick, before Vera sees! There are towels in the bedroom.",
            ar: "بسرعة، قبل أن ترى فيرا! توجد مناشف في غرفة النوم.",
          },
          {
            en: "He opened the wrong drawer. It was full of letters to Daniel, seventy-two of them.",
            ar: "فتح الدرج الخطأ. كان مليئاً برسائل إلى دانيال، اثنتان وسبعون رسالة.",
          },
          {
            en: 'On every envelope, somebody had stamped: "Return to sender."',
            ar: 'على كل ظرف، كان أحد قد ختم: "يُعاد إلى المرسل."',
          },
          {
            en: "But under them was a small card with a new address: 9 Harbor Road.",
            ar: "لكن تحتها كانت بطاقة صغيرة عليها عنوان جديد: 9 طريق الميناء.",
          },
        ],
        question: {
          en: "What did Owen find in the drawer?",
          ar: "ماذا وجد أوين في الدرج؟",
          options: [
            { en: "Clean towels", ar: "مناشف نظيفة" },
            { en: "Letters that had come back", ar: "رسائل عادت إلى مرسلها" },
            { en: "Vera's glasses", ar: "نظارة فيرا" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What do the seventy-two letters show?",
      ar: "ماذا تُظهر الرسائل الاثنتان والسبعون؟",
      options: [
        {
          en: "Rose never stopped trying to reach Daniel",
          ar: "لم تتوقّف روز أبداً عن محاولة الوصول إلى دانيال",
        },
        { en: "Daniel writes to Rose every month", ar: "يكتب دانيال لروز كل شهر" },
        { en: "Vera wrote to Daniel in secret", ar: "كتبت فيرا لدانيال سراً" },
      ],
      answer: 0,
    },
    words: [
      { word: "makeup", sentence: "An actor always has ___.", hintAr: "مكياج." },
      { word: "skin", sentence: "I have young ___.", hintAr: "بشرة." },
      { word: "carrots", sentence: "Rose taught him to cut ___", hintAr: "جزر." },
      { word: "lamp", sentence: "there was always a ___ on in the window.", hintAr: "مصباح." },
      { word: "address", sentence: "a small card with a new ___", hintAr: "عنوان." },
    ],
  },
  {
    slug: "return-to-sender",
    order: 54,
    level: "A2",
    tone: "serious",
    icon: "map",
    title: "Return to Sender",
    titleAr: "يُعاد إلى المرسل",
    summary:
      "Owen goes to find the real Daniel. He finds two feet under a car, and a very angry man.",
    summaryAr: "يذهب أوين ليبحث عن دانيال الحقيقي. يجد قدمين تحت سيارة، ورجلاً غاضباً جداً.",
    cast: { Owen: "russ", Daniel: "calm-male", Vera: "zara" },
    sections: [
      {
        title: "Number Nine",
        titleAr: "رقم تسعة",
        lines: [
          {
            en: "On Friday, Owen told Rose that he was going to buy bread.",
            ar: "يوم الجمعة، قال أوين لروز إنه ذاهب ليشتري خبزاً.",
          },
          {
            en: "It was his first real lie to her, and he didn't like it.",
            ar: "كانت أول كذبة حقيقية يقولها لها، ولم تعجبه.",
          },
          {
            en: "He took two buses to Harbor Road. Number nine was a garage with a broken sign.",
            ar: "أخذ حافلتين إلى طريق الميناء. كان رقم تسعة ورشة سيارات بلافتة مكسورة.",
          },
          {
            en: "Two feet were sticking out from under a blue car.",
            ar: "كانت قدمان تبرزان من تحت سيارة زرقاء.",
          },
          {
            who: "Owen",
            en: "Hello? I'm looking for Daniel Adler.",
            ar: "مرحباً؟ أبحث عن دانيال أدلر.",
          },
          {
            who: "Daniel",
            en: "If you're from the bank, he isn't here.",
            ar: "إذا كنتَ من البنك، فهو ليس هنا.",
          },
        ],
        question: {
          en: "What did Owen tell Rose?",
          ar: "ماذا قال أوين لروز؟",
          options: [
            { en: "He was going to buy bread", ar: "إنه ذاهب ليشتري خبزاً" },
            { en: "He was going to the bank", ar: "إنه ذاهب إلى البنك" },
            { en: "He was going to see Daniel", ar: "إنه ذاهب ليرى دانيال" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The Man Under the Car",
        titleAr: "الرجل تحت السيارة",
        lines: [
          {
            en: "A man rolled out and stood up. His hands were black with oil.",
            ar: "خرج رجل من تحتها ووقف. كانت يداه سوداوين من الزيت.",
          },
          {
            en: "On his left arm, there was a long, white, very real scar.",
            ar: "على ذراعه اليسرى كانت ندبة طويلة بيضاء وحقيقية جداً.",
          },
          {
            who: "Owen",
            en: "Your grandmother gave me seven hundred dollars to be you.",
            ar: "أعطتني جدتك سبعمئة دولار لأكون أنت.",
          },
          {
            en: "Daniel stared at him. Then he sat down on a pile of old tires.",
            ar: "حدّق دانيال فيه. ثم جلس على كومة إطارات قديمة.",
          },
          {
            who: "Daniel",
            en: "Am I good? In the job, I mean.",
            ar: "هل أنا جيد؟ في الوظيفة، أقصد.",
          },
          { who: "Owen", en: "You're wonderful. You're a doctor.", ar: "أنتَ رائع. أنتَ طبيب." },
        ],
        question: {
          en: "How did Owen know that this was Daniel?",
          ar: "كيف عرف أوين أن هذا دانيال؟",
          options: [
            { en: "He was a doctor", ar: "كان طبيباً" },
            { en: "He looked like Vera", ar: "كان يشبه فيرا" },
            { en: "He had a real scar on his left arm", ar: "كانت على ذراعه اليسرى ندبة حقيقية" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Ring",
        titleAr: "الخاتم",
        lines: [
          {
            who: "Daniel",
            en: "I was at medical school for one year. I failed every exam.",
            ar: "درستُ في كلية الطب سنة واحدة. رسبتُ في كل الامتحانات.",
          },
          {
            who: "Daniel",
            en: "Do you know how Grandma paid for that year? She sold her wedding ring.",
            ar: "هل تعرف كيف دفعت جدتي ثمن تلك السنة؟ باعت خاتم زواجها.",
          },
          { en: "He looked at his black hands.", ar: "نظر إلى يديه السوداوين." },
          {
            who: "Daniel",
            en: "How could I come to dinner after that?",
            ar: "كيف كان بإمكاني أن آتي إلى العشاء بعد ذلك؟",
          },
          {
            who: "Owen",
            en: "She sent you seventy-two letters.",
            ar: "أرسلت لك اثنتين وسبعين رسالة.",
          },
          {
            who: "Daniel",
            en: "I know. I was afraid to open them. Tell her I moved to Australia.",
            ar: "أعرف. كنتُ خائفاً أن أفتحها. قل لها إنني انتقلتُ إلى أستراليا.",
          },
        ],
        question: {
          en: "Why did Daniel stop visiting Rose?",
          ar: "لماذا توقّف دانيال عن زيارة روز؟",
          options: [
            { en: "He lived in Australia", ar: "كان يعيش في أستراليا" },
            { en: "He was ashamed because he failed", ar: "كان يخجل لأنه رسب" },
            { en: "He was angry with her", ar: "كان غاضباً منها" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Wallet",
        titleAr: "المحفظة",
        lines: [
          {
            en: "Owen wrote something on a card and put it on the tires.",
            ar: "كتب أوين شيئاً على بطاقة ووضعها على الإطارات.",
          },
          {
            who: "Owen",
            en: "Goodbye dinner. Sunday at seven. She'll make soup for eight people.",
            ar: "عشاء وداع. الأحد في السابعة. ستصنع حساءً لثمانية أشخاص.",
          },
          {
            en: "He was already on the second bus when he put his hand in his pocket. His wallet was gone.",
            ar: "كان في الحافلة الثانية عندما وضع يده في جيبه. كانت محفظته قد اختفت.",
          },
          {
            en: "At home, the kitchen was dark. Vera was sitting at the table, and the wallet was in front of her.",
            ar: "في البيت، كان المطبخ مظلماً. كانت فيرا جالسة إلى الطاولة، والمحفظة أمامها.",
          },
          {
            who: "Vera",
            en: "You left this on the sofa. There is a very nice photo on the driver's license.",
            ar: "تركتَ هذه على الأريكة. هناك صورة جميلة جداً على رخصة القيادة.",
          },
          {
            who: "Vera",
            en: "So tell me, young man. Who is Owen Price?",
            ar: "إذن قل لي أيها الشاب. من هو أوين برايس؟",
          },
        ],
        question: {
          en: "What did Owen lose?",
          ar: "ماذا فقد أوين؟",
          options: [
            { en: "His wallet", ar: "محفظته" },
            { en: "His phone", ar: "هاتفه" },
            { en: "The list", ar: "القائمة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What is the biggest problem at the end?",
      ar: "ما أكبر مشكلة في النهاية؟",
      options: [
        { en: "Daniel is moving to Australia", ar: "دانيال ينتقل إلى أستراليا" },
        { en: "Rose has no bread", ar: "ليس عند روز خبز" },
        { en: "Vera knows Owen's real name", ar: "تعرف فيرا اسم أوين الحقيقي" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "garage",
        sentence: "Number nine was a ___ with a broken sign.",
        hintAr: "ورشة سيارات.",
      },
      { word: "oil", sentence: "His hands were black with ___.", hintAr: "زيت." },
      { word: "tires", sentence: "he sat down on a pile of old ___.", hintAr: "إطارات." },
      { word: "failed", sentence: "I ___ every exam.", hintAr: "رسب، فشل." },
      { word: "ring", sentence: "She sold her wedding ___.", hintAr: "خاتم." },
    ],
  },
  {
    slug: "the-rented-coat",
    order: 55,
    level: "A2",
    tone: "funny",
    icon: "house",
    title: "The Rented Coat",
    titleAr: "المعطف المستأجر",
    summary:
      "Vera isn't angry at all. She has a secret too, and now Owen has to carry everybody's lies.",
    summaryAr: "فيرا ليست غاضبة أبداً. عندها سر هي أيضاً، والآن على أوين أن يحمل أكاذيب الجميع.",
    cast: { Owen: "russ", Vera: "zara", Rose: "autumn" },
    sections: [
      {
        title: "The First Bowl",
        titleAr: "الطبق الأول",
        lines: [
          {
            who: "Owen",
            en: "I can explain, Aunt Vera. I mean, Mrs. ... I can explain.",
            ar: "أستطيع أن أشرح يا خالة فيرا. أقصد، سيدة... أستطيع أن أشرح.",
          },
          {
            who: "Vera",
            en: "Sit down. I've known since the first bowl of soup.",
            ar: "اجلس. أنا أعرف منذ أول طبق حساء.",
          },
          {
            who: "Vera",
            en: "Rose wrote that Daniel never eats carrots. You ate mine too.",
            ar: "كتبت روز أن دانيال لا يأكل الجزر أبداً. أنتَ أكلتَ جزري أيضاً.",
          },
          { who: "Owen", en: "That wasn't on the list!", ar: "لم يكن ذلك في القائمة!" },
          {
            en: "Then Vera started to laugh. She laughed so much that her earrings shook.",
            ar: "ثم بدأت فيرا تضحك. ضحكت كثيراً حتى اهتزّ قرطاها.",
          },
        ],
        question: {
          en: "How did Vera know the truth?",
          ar: "كيف عرفت فيرا الحقيقة؟",
          options: [
            { en: "Rose told her", ar: "أخبرتها روز" },
            { en: "Owen ate carrots", ar: "أكل أوين الجزر" },
            { en: "Owen couldn't play the piano", ar: "لم يستطع أوين العزف على البيانو" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "No Villa",
        titleAr: "لا توجد فيلا",
        lines: [
          { who: "Owen", en: "You're not angry?", ar: "ألستِ غاضبة؟" },
          {
            who: "Vera",
            en: "How can I be? This coat is rented. I have to give it back on Monday.",
            ar: "كيف أغضب؟ هذا المعطف مستأجر. يجب أن أعيده يوم الاثنين.",
          },
          {
            en: "There was no villa in Italy. There was no rich husband.",
            ar: "لم تكن هناك فيلا في إيطاليا. ولم يكن هناك زوج غني.",
          },
          {
            who: "Vera",
            en: "I live in one small room in Chicago, and I clean offices at night.",
            ar: "أعيش في غرفة صغيرة واحدة في شيكاغو، وأنظّف المكاتب في الليل.",
          },
          {
            who: "Vera",
            en: "Rose's letters were so happy. So I made mine happy too.",
            ar: "كانت رسائل روز سعيدة جداً. لذلك جعلتُ رسائلي سعيدة أيضاً.",
          },
        ],
        question: {
          en: "What is Vera's real job?",
          ar: "ما عمل فيرا الحقيقي؟",
          options: [
            { en: "She sells coats", ar: "تبيع المعاطف" },
            { en: "She is a doctor", ar: "هي طبيبة" },
            { en: "She cleans offices", ar: "تنظّف المكاتب" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Three Secrets",
        titleAr: "ثلاثة أسرار",
        lines: [
          {
            who: "Vera",
            en: "Please don't tell Rose. She is so proud of me.",
            ar: "أرجوك لا تخبر روز. إنها فخورة بي جداً.",
          },
          {
            en: "The next morning, Rose pulled Owen into the kitchen and closed the door.",
            ar: "في الصباح التالي، سحبت روز أوين إلى المطبخ وأغلقت الباب.",
          },
          {
            who: "Rose",
            en: "Please don't make a mistake now. Vera has everything. I only have Daniel.",
            ar: "أرجوك لا تخطئ الآن. فيرا عندها كل شيء. أنا ليس عندي إلا دانيال.",
          },
          {
            en: "Owen had three secrets in one small apartment, and his head hurt.",
            ar: "كان عند أوين ثلاثة أسرار في شقة صغيرة واحدة، وكان رأسه يؤلمه.",
          },
          {
            who: "Owen",
            en: "This is not acting. This is a circus.",
            ar: "هذا ليس تمثيلاً. هذا سيرك.",
          },
        ],
        question: {
          en: "What do both sisters want from Owen?",
          ar: "ماذا تريد الأختان من أوين؟",
          options: [
            { en: "They want him to keep a secret", ar: "تريدان منه أن يحفظ سراً" },
            { en: "They want him to go home", ar: "تريدان منه أن يعود إلى بيته" },
            { en: "They want him to cook dinner", ar: "تريدان منه أن يطبخ العشاء" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "Soup for Eight",
        titleAr: "حساء لثمانية",
        lines: [
          {
            en: "On Sunday, Rose put her best plates on the table and invited all the neighbors.",
            ar: "يوم الأحد، وضعت روز أفضل صحونها على الطاولة ودعت كل الجيران.",
          },
          {
            en: 'Mr. Pike came with his bad ankle. Jo came as "a friend from the hospital".',
            ar: 'جاء السيد بايك بكاحله المصاب. وجاءت جو على أنها "صديقة من المستشفى".',
          },
          {
            en: "At seven o'clock, there was still one empty place next to Owen.",
            ar: "في الساعة السابعة، كان لا يزال هناك مكان فارغ واحد بجانب أوين.",
          },
          { who: "Vera", en: "Who is that place for?", ar: "لمن ذلك المكان؟" },
          {
            en: "The doorbell rang, and Owen ran to open it.",
            ar: "رنّ جرس الباب، وركض أوين ليفتحه.",
          },
          {
            en: "A man in a clean shirt was standing there with flowers. There was still some oil on his hands.",
            ar: "كان رجل بقميص نظيف يقف هناك ومعه زهور. كان على يديه بعض الزيت.",
          },
        ],
        question: {
          en: "Who was at the door?",
          ar: "من كان عند الباب؟",
          options: [
            { en: "A neighbor", ar: "أحد الجيران" },
            { en: "The real Daniel", ar: "دانيال الحقيقي" },
            { en: "Vera's husband", ar: "زوج فيرا" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What do Rose and Vera have in common?",
      ar: "ما الشيء المشترك بين روز وفيرا؟",
      options: [
        { en: "Both of them wrote happy lies", ar: "كلتاهما كتبت أكاذيب سعيدة" },
        { en: "Both of them love carrots", ar: "كلتاهما تحب الجزر" },
        { en: "Both of them live in Chicago", ar: "كلتاهما تعيش في شيكاغو" },
      ],
      answer: 0,
    },
    words: [
      { word: "rented", sentence: "This coat is ___.", hintAr: "مستأجر." },
      { word: "husband", sentence: "There was no rich ___.", hintAr: "زوج." },
      { word: "offices", sentence: "I clean ___ at night.", hintAr: "مكاتب." },
      { word: "circus", sentence: "This is a ___.", hintAr: "سيرك." },
      { word: "invited", sentence: "___ all the neighbors.", hintAr: "دعا." },
    ],
  },
  {
    slug: "two-grandsons",
    order: 56,
    level: "A2",
    tone: "funny",
    icon: "house",
    title: "Two Grandsons",
    titleAr: "حفيدان",
    summary: "Two men, one name and eight bowls of soup. Rose looks at them both and says nothing.",
    summaryAr: "رجلان واسم واحد وثمانية أطباق حساء. تنظر روز إليهما ولا تقول شيئاً.",
    cast: { Rose: "autumn", Daniel: "calm-male", Owen: "russ", "Mr. Pike": "david", Vera: "zara" },
    sections: [
      {
        title: "At the Door",
        titleAr: "عند الباب",
        lines: [
          {
            en: "Rose came to the door too. For six years, she had waited for this face.",
            ar: "جاءت روز إلى الباب أيضاً. ست سنوات وهي تنتظر هذا الوجه.",
          },
          { who: "Daniel", en: "Good evening. My name is Owen.", ar: "مساء الخير. اسمي أوين." },
          { who: "Owen", en: "And I'm still Daniel!", ar: "وأنا ما زلتُ دانيال!" },
          {
            en: "Rose looked at one man, then at the other. She took the flowers.",
            ar: "نظرت روز إلى أحدهما ثم إلى الآخر. أخذت الزهور.",
          },
          {
            who: "Rose",
            en: "Welcome, Owen. You are too thin. Sit down.",
            ar: "أهلاً بك يا أوين. أنتَ نحيف جداً. اجلس.",
          },
        ],
        question: {
          en: "What did Rose say about the guest?",
          ar: "ماذا قالت روز عن الضيف؟",
          options: [
            { en: "He was late", ar: "إنه متأخر" },
            { en: "He was too tall", ar: "إنه طويل جداً" },
            { en: "He was too thin", ar: "إنه نحيف جداً" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Ankle",
        titleAr: "الكاحل",
        lines: [
          {
            en: "They all sat down. Mr. Pike put his foot on a chair next to Owen's soup.",
            ar: "جلسوا جميعاً. وضع السيد بايك قدمه على كرسي بجانب حساء أوين.",
          },
          {
            who: "Mr. Pike",
            en: "Doctor, it still hurts. Can you look at it?",
            ar: "يا دكتور، ما زال يؤلمني. هل يمكنك أن تنظر إليه؟",
          },
          {
            en: "Owen looked at the ankle and had no idea.",
            ar: "نظر أوين إلى الكاحل ولم تكن عنده أي فكرة.",
          },
          {
            who: "Daniel",
            en: "The bandage is too tight. Look, his toes are blue. Let me do it.",
            ar: "الضمادة مشدودة جداً. انظروا، أصابعه زرقاء. دعوني أفعلها.",
          },
          {
            en: "He tied it again, quickly and gently. Jo watched him with interest.",
            ar: "ربطها من جديد بسرعة ورفق. راقبته جو باهتمام.",
          },
          {
            who: "Vera",
            en: "For a mechanic, you know a lot about feet.",
            ar: "بالنسبة لميكانيكي، أنتَ تعرف الكثير عن الأقدام.",
          },
        ],
        question: {
          en: "What was wrong with the bandage?",
          ar: "ما المشكلة في الضمادة؟",
          options: [
            { en: "It was too tight", ar: "كانت مشدودة جداً" },
            { en: "It was dirty", ar: "كانت متّسخة" },
            { en: "It was on the wrong foot", ar: "كانت على القدم الخطأ" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "No Carrots",
        titleAr: "بلا جزر",
        lines: [
          {
            en: 'Rose brought the soup. She put a bowl in front of everyone, and she put the last one in front of "Owen".',
            ar: 'أحضرت روز الحساء. وضعت طبقاً أمام كل شخص، ووضعت الأخير أمام "أوين".',
          },
          {
            en: "Daniel looked down. There were no carrots in it, not even one.",
            ar: "نظر دانيال إلى الأسفل. لم يكن فيه جزر، ولا حتى قطعة واحدة.",
          },
          { who: "Rose", en: "You never liked them.", ar: "أنتَ لم تحبها أبداً." },
          {
            en: "The whole table went silent. Daniel's spoon was shaking.",
            ar: "صمتت الطاولة كلها. كانت ملعقة دانيال ترتجف.",
          },
          {
            who: "Daniel",
            en: "Grandma, I'm not a doctor. You sold your ring for nothing.",
            ar: "جدتي، أنا لستُ طبيباً. ضاع خاتمك بسببي من أجل لا شيء.",
          },
          {
            who: "Rose",
            en: "Eat, before it gets cold. A ring can't come to dinner.",
            ar: "كُل قبل أن يبرد. الخاتم لا يستطيع أن يأتي إلى العشاء.",
          },
        ],
        question: {
          en: "How did Rose show that she knew him?",
          ar: "كيف أظهرت روز أنها عرفته؟",
          options: [
            { en: "She said his name", ar: "نادت باسمه" },
            { en: "She gave him soup without carrots", ar: "أعطته حساءً بلا جزر" },
            { en: "She touched his scar", ar: "لمست ندبته" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Empty Bed",
        titleAr: "السرير الفارغ",
        lines: [
          {
            en: "Then Rose turned to her sister. Her face was red.",
            ar: "ثم التفتت روز إلى أختها. كان وجهها أحمر.",
          },
          {
            who: "Rose",
            en: "This one is Owen. He's an actor. I lied to you, Vera, because your life is so perfect.",
            ar: "هذا هو أوين. إنه ممثّل. كذبتُ عليكِ يا فيرا، لأن حياتكِ مثالية جداً.",
          },
          {
            en: "Everybody waited. Vera opened her mouth, but no words came out.",
            ar: "انتظر الجميع. فتحت فيرا فمها، لكن لم تخرج أي كلمة.",
          },
          { who: "Vera", en: "I'm tired. Good night.", ar: "أنا متعبة. تصبحون على خير." },
          {
            en: "In the morning, her bed was empty. The fur coat was lying on it with a note.",
            ar: "في الصباح، كان سريرها فارغاً. كان معطف الفرو عليه مع ورقة.",
          },
          {
            en: "\"Please take this back to the shop. I don't have a villa. I'm sorry.\"",
            ar: '"أرجو إعادة هذا إلى المحل. ليس عندي فيلا. أنا آسفة."',
          },
        ],
        question: {
          en: "What did Vera leave on the bed?",
          ar: "ماذا تركت فيرا على السرير؟",
          options: [
            { en: "Her earrings", ar: "قرطيها" },
            { en: "Some money", ar: "بعض المال" },
            { en: "The coat and a note", ar: "المعطف وورقة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why did Vera leave in the night?",
      ar: "لماذا غادرت فيرا في الليل؟",
      options: [
        { en: "She was ashamed of her own lies", ar: "خجلت من أكاذيبها هي" },
        { en: "She was angry about Owen", ar: "كانت غاضبة بسبب أوين" },
        { en: "She didn't like the soup", ar: "لم يعجبها الحساء" },
      ],
      answer: 0,
    },
    words: [
      { word: "chair", sentence: "Mr. Pike put his foot on a ___", hintAr: "كرسي." },
      { word: "tight", sentence: "The bandage is too ___.", hintAr: "مشدود." },
      { word: "toes", sentence: "Look, his ___ are blue.", hintAr: "أصابع القدم." },
      {
        word: "note",
        sentence: "The fur coat was lying on it with a ___.",
        hintAr: "ورقة مكتوبة.",
      },
      { word: "lied", sentence: "I ___ to you, Vera", hintAr: "كذب." },
    ],
  },
  {
    slug: "a-lamp-in-the-window",
    order: 57,
    level: "A2",
    tone: "inspiring",
    icon: "heart",
    title: "Both of Them",
    titleAr: "كلاهما",
    summary:
      "Rose runs through the city in her slippers. Owen gets paid, and then he gets something better. The last episode.",
    summaryAr: "تركض روز في المدينة بخفّيها. يأخذ أوين أجره، ثم يحصل على شيء أفضل. الحلقة الأخيرة.",
    cast: { Rose: "autumn", Vera: "zara", Daniel: "calm-male", Owen: "russ" },
    sections: [
      {
        title: "Slippers",
        titleAr: "الخفّان",
        lines: [
          {
            en: "Rose read the note once. Then she ran out of the building in her slippers.",
            ar: "قرأت روز الورقة مرة واحدة. ثم ركضت خارج المبنى بخفّيها.",
          },
          {
            en: "Daniel drove, Owen looked left, and Rose looked right.",
            ar: "قاد دانيال السيارة، ونظر أوين يساراً، ونظرت روز يميناً.",
          },
          {
            who: "Rose",
            en: "Faster, Daniel! You drive like a doctor!",
            ar: "أسرع يا دانيال! أنتَ تقود كطبيب!",
          },
          { who: "Daniel", en: "I'm not a doctor, Grandma!", ar: "أنا لستُ طبيباً يا جدتي!" },
          {
            en: "They found her at the station, on a bench, with one small bag. Her bus was leaving in nine minutes.",
            ar: "وجدوها في المحطة على مقعد مع حقيبة صغيرة واحدة. كانت حافلتها ستغادر بعد تسع دقائق.",
          },
          {
            en: "Without the coat, she looked small, just like her sister.",
            ar: "من دون المعطف، بدت صغيرة، تماماً مثل أختها.",
          },
        ],
        question: {
          en: "How much time did they have?",
          ar: "كم كان لديهم من الوقت؟",
          options: [
            { en: "One hour", ar: "ساعة واحدة" },
            { en: "Nine minutes", ar: "تسع دقائق" },
            { en: "One day", ar: "يوم واحد" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Italian Stamps",
        titleAr: "طوابع إيطالية",
        lines: [
          {
            who: "Vera",
            en: "There is no villa, Rose. There never was.",
            ar: "لا توجد فيلا يا روز. لم تكن موجودة أبداً.",
          },
          {
            who: "Rose",
            en: "I know, dear. Your letters from Italy had Chicago stamps on them.",
            ar: "أعرف يا عزيزتي. رسائلك من إيطاليا كانت عليها طوابع من شيكاغو.",
          },
          { who: "Vera", en: "You knew? For twenty years?", ar: "كنتِ تعرفين؟ طوال عشرين عاماً؟" },
          { who: "Rose", en: "They were very good letters.", ar: "كانت رسائل جميلة جداً." },
          {
            en: "The two old sisters looked at each other, and then they laughed and cried at the same time.",
            ar: "نظرت الأختان العجوزان إحداهما إلى الأخرى، ثم ضحكتا وبكتا في الوقت نفسه.",
          },
          {
            en: "The bus to Chicago left without Vera.",
            ar: "غادرت الحافلة إلى شيكاغو من دون فيرا.",
          },
        ],
        question: {
          en: "How did Rose know there was no villa?",
          ar: "كيف عرفت روز أنه لا توجد فيلا؟",
          options: [
            { en: "Owen told her", ar: "أخبرها أوين" },
            { en: "She visited Italy", ar: "زارت إيطاليا" },
            { en: "The stamps were from Chicago", ar: "كانت الطوابع من شيكاغو" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Seven Hundred Dollars",
        titleAr: "سبعمئة دولار",
        lines: [
          {
            en: "Vera moved into the spare room, and she plays the old piano every evening. She plays badly and loudly.",
            ar: "انتقلت فيرا إلى الغرفة الإضافية، وتعزف على البيانو القديم كل مساء. تعزف بشكل سيّئ وبصوت عالٍ.",
          },
          {
            en: "Daniel started nursing school in September. Jo helps him with the hard words.",
            ar: "بدأ دانيال مدرسة التمريض في سبتمبر. تساعده جو في الكلمات الصعبة.",
          },
          {
            en: "On the last day, Rose gave Owen an envelope with seven hundred dollars.",
            ar: "في اليوم الأخير، أعطت روز أوين ظرفاً فيه سبعمئة دولار.",
          },
          {
            who: "Owen",
            en: "I can't take it. I wasn't acting anymore.",
            ar: "لا أستطيع أن آخذه. لم أعد أمثّل.",
          },
          {
            who: "Rose",
            en: "Then come every weekend. You know the only rule.",
            ar: "إذن تعالَ كل عطلة نهاية أسبوع. أنتَ تعرف القاعدة الوحيدة.",
          },
          { who: "Owen", en: "Must like soup.", ar: "يجب أن يحب الحساء." },
        ],
        question: {
          en: "Why didn't Owen take the money?",
          ar: "لماذا لم يأخذ أوين المال؟",
          options: [
            { en: "He really cared about Rose", ar: "كان يهتم بروز حقاً" },
            { en: "It wasn't enough", ar: "لم يكن كافياً" },
            { en: "He had a new job", ar: "كان عنده عمل جديد" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Applause",
        titleAr: "التصفيق",
        lines: [
          {
            en: "In December, the theater finally called. They needed a young man for a small role: a grandson.",
            ar: "في ديسمبر، اتّصل المسرح أخيراً. كانوا يحتاجون شاباً لدور صغير: حفيد.",
          },
          {
            en: "On the first night, five people in the front row clapped before he said a word.",
            ar: "في الليلة الأولى، صفّق خمسة أشخاص في الصف الأول قبل أن يقول كلمة.",
          },
          {
            en: "The applause at the end was long, and one voice was louder than all the others.",
            ar: "كان التصفيق في النهاية طويلاً، وكان هناك صوت أعلى من كل الأصوات.",
          },
          { who: "Rose", en: "That's my grandson! Both of them!", ar: "هذا حفيدي! كلاهما!" },
          {
            en: "Outside, an old man stopped Owen and gave him a card.",
            ar: "في الخارج، أوقف رجل عجوز أوين وأعطاه بطاقة.",
          },
          {
            en: '"WANTED: a son. One weekend. Must like fishing."',
            ar: '"مطلوب: ابن. لعطلة نهاية أسبوع واحدة. يجب أن يحب صيد السمك."',
          },
        ],
        question: {
          en: "What role did Owen get?",
          ar: "ما الدور الذي حصل عليه أوين؟",
          options: [
            { en: "A doctor", ar: "طبيب" },
            { en: "A grandson", ar: "حفيد" },
            { en: "A pizza driver", ar: "سائق بيتزا" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What did Owen really find in this job?",
      ar: "ماذا وجد أوين حقاً في هذا العمل؟",
      options: [
        { en: "A lot of money", ar: "مالاً كثيراً" },
        { en: "A big apartment", ar: "شقة كبيرة" },
        { en: "A family", ar: "عائلة" },
      ],
      answer: 2,
    },
    words: [
      { word: "fishing", sentence: "Must like ___.", hintAr: "صيد السمك." },
      {
        word: "role",
        sentence: "a young man for a small ___: a grandson.",
        hintAr: "دور (في تمثيل).",
      },
      { word: "applause", sentence: "The ___ at the end was long", hintAr: "تصفيق." },
      { word: "theater", sentence: "the ___ finally called.", hintAr: "مسرح." },
      { word: "weekend", sentence: "One ___.", hintAr: "عطلة نهاية الأسبوع." },
    ],
  },
];

export const GRANDSON_FOR_RENT_EXAMS: Record<string, PassageExamSeed> = {
  "must-like-soup": [
    q(
      "How much will Owen get for one week?",
      "كم سيأخذ أوين مقابل أسبوع واحد؟",
      0,
      ["Seven hundred dollars", "سبعمئة دولار"],
      ["Seventy dollars", "سبعين دولاراً"],
      ["Free soup", "حساءً مجانياً"],
    ),
    tf("Owen worked in a famous theater.", "كان أوين يعمل في مسرح مشهور.", false),
    q(
      'What does "Daniel" hate on the list?',
      'ماذا يكره "دانيال" في القائمة؟',
      2,
      ["Soup", "الحساء"],
      ["Pianos", "البيانو"],
      ["Cats", "القطط"],
    ),
    tf("Rose hasn't seen Vera for twenty years.", "لم ترَ روز فيرا منذ عشرين عاماً.", true),
    q(
      "What was Vera wearing?",
      "ماذا كانت فيرا ترتدي؟",
      1,
      ["An old apron", "مريلة قديمة"],
      ["A long fur coat", "معطف فرو طويلاً"],
      ["A doctor's jacket", "سترة طبيب"],
    ),
  ],
  "doctor-daniel": [
    q(
      "What did Owen say he was doing when he hurt his finger?",
      "ماذا قال أوين إنه كان يفعل عندما جرح إصبعه؟",
      2,
      ["Cooking soup", "يطبخ الحساء"],
      ["Riding a bike", "يركب دراجة"],
      ["Working in surgery", "يعمل في غرفة العمليات"],
    ),
    tf("Vera said her husband was poor.", "قالت فيرا إن زوجها فقير.", false),
    q(
      "What did Mr. Pike have in his hand?",
      "ماذا كان في يد السيد بايك؟",
      0,
      ["A light bulb", "مصباح"],
      ["A phone", "هاتف"],
      ["A spoon", "ملعقة"],
    ),
    tf("Jo is a real nurse.", "جو ممرّضة حقيقية.", true),
    q(
      "What does Vera want to see?",
      "ماذا تريد فيرا أن ترى؟",
      1,
      ["Owen's phone", "هاتف أوين"],
      ["A scar on Owen's arm", "ندبة على ذراع أوين"],
      ["Rose's letters", "رسائل روز"],
    ),
  ],
  "the-scar": [
    q(
      "How old was Daniel when he fell off a bike?",
      "كم كان عمر دانيال عندما سقط عن الدراجة؟",
      2,
      ["Nine", "تسع سنوات"],
      ["Nineteen", "تسعة عشر"],
      ["Five", "خمس سنوات"],
    ),
    tf("Rose taught Owen how to cook.", "علّمت روز أوين كيف يطبخ.", true),
    q(
      "What happened to the scar on Thursday?",
      "ماذا حدث للندبة يوم الخميس؟",
      0,
      ["The rain washed it off", "غسلها المطر"],
      ["Vera touched it", "لمستها فيرا"],
      ["It got bigger", "صارت أكبر"],
    ),
    tf("Owen's grandparents often called him.", "كان جدّا أوين يتّصلان به كثيراً.", false),
    q(
      "How many letters were in the drawer?",
      "كم رسالة كانت في الدرج؟",
      1,
      ["Nine", "تسع"],
      ["Seventy-two", "اثنتان وسبعون"],
      ["Twenty", "عشرون"],
    ),
  ],
  "return-to-sender": [
    q(
      "How did Owen get to Harbor Road?",
      "كيف وصل أوين إلى طريق الميناء؟",
      1,
      ["By car", "بالسيارة"],
      ["By bus", "بالحافلة"],
      ["On foot", "سيراً على الأقدام"],
    ),
    tf("Daniel was a very good student.", "كان دانيال طالباً ممتازاً.", false),
    q(
      "What did Rose sell?",
      "ماذا باعت روز؟",
      2,
      ["Her piano", "البيانو"],
      ["Her house", "بيتها"],
      ["Her wedding ring", "خاتم زواجها"],
    ),
    tf("Owen invited Daniel to dinner on Sunday.", "دعا أوين دانيال إلى العشاء يوم الأحد.", true),
    q(
      "Where did Owen leave his wallet?",
      "أين ترك أوين محفظته؟",
      0,
      ["On the sofa", "على الأريكة"],
      ["On the bus", "في الحافلة"],
      ["At the garage", "في الورشة"],
    ),
  ],
  "the-rented-coat": [
    q(
      "When does Vera have to give back the coat?",
      "متى يجب على فيرا أن تعيد المعطف؟",
      2,
      ["On Friday", "يوم الجمعة"],
      ["On Sunday", "يوم الأحد"],
      ["On Monday", "يوم الاثنين"],
    ),
    tf("Vera has a rich husband in Italy.", "عند فيرا زوج غني في إيطاليا.", false),
    q(
      "Where does Vera really live?",
      "أين تعيش فيرا حقاً؟",
      0,
      ["In one room in Chicago", "في غرفة واحدة في شيكاغو"],
      ["In a villa in Italy", "في فيلا في إيطاليا"],
      ["Next to Mr. Pike", "بجانب السيد بايك"],
    ),
    tf("Jo came to the dinner.", "جاءت جو إلى العشاء.", true),
    q(
      "What did the man at the door bring?",
      "ماذا أحضر الرجل عند الباب؟",
      1,
      ["A cake", "كعكة"],
      ["Flowers", "زهوراً"],
      ["A letter", "رسالة"],
    ),
  ],
  "two-grandsons": [
    q(
      "How long had Rose waited for Daniel?",
      "كم انتظرت روز دانيال؟",
      0,
      ["Six years", "ست سنوات"],
      ["One week", "أسبوعاً واحداً"],
      ["Twenty years", "عشرين سنة"],
    ),
    tf("Owen knew how to help Mr. Pike.", "عرف أوين كيف يساعد السيد بايك.", false),
    q(
      "What color were Mr. Pike's toes?",
      "ما لون أصابع قدم السيد بايك؟",
      1,
      ["Red", "حمراء"],
      ["Blue", "زرقاء"],
      ["White", "بيضاء"],
    ),
    tf("Rose was angry with Daniel about the ring.", "غضبت روز من دانيال بسبب الخاتم.", false),
    q(
      "What did Rose say about Vera's life?",
      "ماذا قالت روز عن حياة فيرا؟",
      2,
      ["It was sad", "إنها حزينة"],
      ["It was boring", "إنها مملّة"],
      ["It was perfect", "إنها مثالية"],
    ),
  ],
  "a-lamp-in-the-window": [
    q(
      "Who drove the car to the station?",
      "من قاد السيارة إلى المحطة؟",
      0,
      ["Daniel", "دانيال"],
      ["Owen", "أوين"],
      ["Rose", "روز"],
    ),
    tf("Vera went back to Chicago on the bus.", "عادت فيرا إلى شيكاغو بالحافلة.", false),
    q(
      "What does Vera do every evening?",
      "ماذا تفعل فيرا كل مساء؟",
      2,
      ["She cleans offices", "تنظّف المكاتب"],
      ["She writes letters", "تكتب الرسائل"],
      ["She plays the piano", "تعزف على البيانو"],
    ),
    tf("Daniel is learning to be a nurse.", "يتعلّم دانيال ليصبح ممرّضاً.", true),
    q(
      "What did the old man want?",
      "ماذا أراد الرجل العجوز؟",
      1,
      ["A pizza", "بيتزا"],
      ["A son for the weekend", "ابناً لعطلة نهاية الأسبوع"],
      ["Some soup", "بعض الحساء"],
    ),
  ],
};
