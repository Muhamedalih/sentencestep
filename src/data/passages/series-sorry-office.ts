import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The seventh B1 series: "The Sorry Office", seven episodes about a woman who delivers other people's apologies and gets one addressed to her (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s6 (gen.mjs).
 */

export const SORRY_OFFICE_EPISODES: PassageSeed[] = [
  {
    slug: "order-314",
    order: 55,
    level: "B1",
    tone: "funny",
    icon: "mail",
    title: "Order 314",
    titleAr: "الطلب رقم 314",
    summary:
      "Audrey apologizes to strangers for a living. Then the last letter of the day turns out to be for her.",
    summaryAr: "تعتذر أودري لأناس غرباء مقابل أجر. ثم يتبيّن أن آخر رسالة في اليوم موجّهة إليها.",
    cast: { Audrey: "ash", Bride: "zara", "Mr. Fry": "david", Nathan: "russ" },
    sections: [
      {
        title: "He Sat on It",
        titleAr: "لقد جلس عليها",
        lines: [
          {
            en: "Audrey Lane stood at a stranger's door in her grey suit and opened an envelope.",
            ar: "وقفت أودري لين أمام باب شخص غريب ببدلتها الرمادية وفتحت ظرفاً.",
          },
          {
            who: "Audrey",
            en: "On behalf of your cousin Philip, I am deeply sorry about your wedding cake.",
            ar: "بالنيابة عن ابن عمك فيليب، أنا آسفة جداً بشأن كعكة زفافك.",
          },
          { who: "Bride", en: "He sat on it!", ar: "لقد جلس عليها!" },
          {
            who: "Audrey",
            en: "Twice, according to my notes. He is also sorry about the veil.",
            ar: "مرتين حسب ملاحظاتي. وهو آسف أيضاً بشأن طرحة الزفاف.",
          },
          {
            en: "The bride tried to stay angry, but her mouth betrayed her, and she burst out laughing.",
            ar: "حاولت العروس أن تبقى غاضبة، لكن فمها خانها، وانفجرت ضاحكة.",
          },
        ],
        question: {
          en: "Why was Audrey at the bride's door?",
          ar: "لماذا كانت أودري عند باب العروس؟",
          options: [
            { en: "To deliver a new cake", ar: "لتوصل كعكة جديدة" },
            { en: "To apologize for somebody else", ar: "لتعتذر بالنيابة عن شخص آخر" },
            { en: "To invite her to a party", ar: "لتدعوها إلى حفلة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Three Rules",
        titleAr: "ثلاث قواعد",
        lines: [
          {
            en: "The company was called Sorry, Incorporated. It sold only one product, and business was excellent.",
            ar: 'كان اسم الشركة "آسفون المحدودة". كانت تبيع منتجاً واحداً فقط، وكان العمل ممتازاً.',
          },
          {
            who: "Mr. Fry",
            en: "Rule one: never ask who is paying. Rule two: never add your own words.",
            ar: "القاعدة الأولى: لا تسألوا أبداً من الذي يدفع. القاعدة الثانية: لا تضيفوا كلاماً من عندكم أبداً.",
          },
          {
            who: "Mr. Fry",
            en: "And rule three: don't cry. It makes the paper wet.",
            ar: "والقاعدة الثالثة: لا تبكوا. فالبكاء يبلّل الورق.",
          },
          {
            en: "In two years, Audrey had never broken any of them.",
            ar: "خلال سنتين، لم تخالف أودري أياً منها قط.",
          },
        ],
        question: {
          en: "What does the company sell?",
          ar: "ماذا تبيع الشركة؟",
          options: [
            { en: "Wedding cakes", ar: "كعك الأعراس" },
            { en: "Paper and pens", ar: "ورقاً وأقلاماً" },
            { en: "Apologies", ar: "اعتذارات" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "The Best Writer",
        titleAr: "أفضل كاتب",
        lines: [
          {
            en: "Every letter was written by Nathan, a quiet man with a small scar on his left hand.",
            ar: "كان ناثان يكتب كل الرسائل، وهو رجل هادئ على يده اليسرى ندبة صغيرة.",
          },
          {
            en: "He could make a bank robber sound sincere, but he couldn't say sorry himself. When he stepped on your foot, he just looked awkward and left.",
            ar: "كان يستطيع أن يجعل لص بنوك يبدو صادقاً، لكنه لا يستطيع الاعتذار بنفسه. إذا داس على قدمك، بدا مرتبكاً ومضى.",
          },
          {
            en: "That day, Audrey turned twenty-nine, and there was a cake on her desk.",
            ar: "في ذلك اليوم أكملت أودري التاسعة والعشرين، وكانت على مكتبها كعكة.",
          },
          {
            who: "Audrey",
            en: "Nathan, will you light the candles?",
            ar: "ناثان، هل تشعل الشموع؟",
          },
          {
            who: "Nathan",
            en: "Somebody else should do it. I'm not good with matches.",
            ar: "ليفعل ذلك شخص آخر. لستُ جيداً مع أعواد الكبريت.",
          },
        ],
        question: {
          en: "What is unusual about Nathan?",
          ar: "ما الغريب في ناثان؟",
          options: [
            {
              en: "He writes apologies but never makes one",
              ar: "يكتب الاعتذارات لكنه لا يعتذر أبداً",
            },
            { en: "He used to rob banks", ar: "كان يسرق البنوك" },
            { en: "He forgot Audrey's birthday", ar: "نسي عيد ميلاد أودري" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Last Envelope",
        titleAr: "الظرف الأخير",
        lines: [
          {
            en: "At five o'clock, Mr. Fry put one more envelope on her desk. He avoided her eyes.",
            ar: "في الخامسة، وضع السيد فراي ظرفاً آخر على مكتبها. تجنّب النظر في عينيها.",
          },
          {
            who: "Mr. Fry",
            en: "Order 314. Paid in cash. The client is anonymous.",
            ar: "الطلب رقم 314. مدفوع نقداً. العميل مجهول الاسم.",
          },
          { who: "Audrey", en: "And who is it for?", ar: "ولمن هو؟" },
          {
            en: "He didn't answer. On the envelope was her own name.",
            ar: "لم يجب. كان على الظرف اسمها هي.",
          },
          {
            en: '"I am sorry about the fire," it said. "Your father was never careless. He did nothing wrong."',
            ar: '"أنا آسف بشأن الحريق"، هكذا كُتب. "لم يكن أبوكِ مهملاً قط. لم يرتكب أي خطأ."',
          },
        ],
        question: {
          en: "What was surprising about order 314?",
          ar: "ما المفاجئ في الطلب رقم 314؟",
          options: [
            { en: "It cost too much money", ar: "كلّف مالاً كثيراً" },
            { en: "It was addressed to Audrey", ar: "كان موجّهاً إلى أودري" },
            { en: "It was empty", ar: "كان فارغاً" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the letter suggest?",
      ar: "بماذا توحي الرسالة؟",
      options: [
        { en: "Audrey started a fire", ar: "أشعلت أودري حريقاً" },
        { en: "Mr. Fry knows nothing about it", ar: "السيد فراي لا يعرف شيئاً عن الأمر" },
        {
          en: "Audrey's father was blamed for something he didn't do",
          ar: "لِيمَ والد أودري على شيء لم يفعله",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "behalf", sentence: "On ___ of your cousin Philip", hintAr: "بالنيابة (عن)." },
      { word: "veil", sentence: "He is also sorry about the ___.", hintAr: "طرحة الزفاف." },
      { word: "awkward", sentence: "he just looked ___ and left.", hintAr: "مرتبك، محرج." },
      { word: "anonymous", sentence: "The client is ___.", hintAr: "مجهول الاسم." },
      { word: "careless", sentence: "Your father was never ___.", hintAr: "مهمل." },
    ],
  },
  {
    slug: "rule-one",
    order: 56,
    level: "B1",
    tone: "serious",
    icon: "briefcase",
    title: "Rule One",
    titleAr: "القاعدة الأولى",
    summary: "Audrey wants to know who paid for the letter. For the first time, she breaks a rule.",
    summaryAr: "تريد أودري أن تعرف من دفع ثمن الرسالة. ولأول مرة تخالف قاعدة.",
    cast: { Audrey: "ash", "Mr. Fry": "david", Nathan: "russ" },
    sections: [
      {
        title: "Ashes",
        titleAr: "رماد",
        lines: [
          {
            en: "Audrey didn't sleep that night. She was twelve again, standing barefoot in the street.",
            ar: "لم تنم أودري تلك الليلة. عادت في الثانية عشرة، واقفة حافية في الشارع.",
          },
          {
            en: "Seventeen years ago, her father's music shop burned down in a single night.",
            ar: "قبل سبعة عشر عاماً، احترق محل الموسيقى الذي يملكه أبوها في ليلة واحدة.",
          },
          {
            en: "By morning, sixty violins, two pianos and their home upstairs were ashes.",
            ar: "وعند الصباح، كانت ستون كماناً وبيانوان وبيتهم في الطابق العلوي قد صارت رماداً.",
          },
          {
            en: 'The official report was one sentence long: "The owner left a heater on."',
            ar: 'كان التقرير الرسمي جملة واحدة: "ترك المالك مدفأة مشغّلة."',
          },
          {
            en: "The insurance company paid nothing, and her father never played music again.",
            ar: "لم تدفع شركة التأمين شيئاً، ولم يعزف أبوها بعد ذلك أبداً.",
          },
        ],
        question: {
          en: "What did the report say about the fire?",
          ar: "ماذا قال التقرير عن الحريق؟",
          options: [
            { en: "It was the owner's fault", ar: "كان خطأ المالك" },
            { en: "It started in the street", ar: "بدأ في الشارع" },
            { en: "Nobody knew how it started", ar: "لم يعرف أحد كيف بدأ" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "A Closed Door",
        titleAr: "باب مغلق",
        lines: [
          { who: "Audrey", en: "Who paid for order 314?", ar: "من دفع ثمن الطلب رقم 314؟" },
          { who: "Mr. Fry", en: "Rule one, Audrey.", ar: "القاعدة الأولى يا أودري." },
          {
            who: "Audrey",
            en: "This isn't about a cake! Somebody knows what happened to my family.",
            ar: "هذا ليس عن كعكة! هناك من يعرف ما حدث لعائلتي.",
          },
          {
            en: "Mr. Fry closed his office door. For once, he didn't make a joke.",
            ar: "أغلق السيد فراي باب مكتبه. ولأول مرة لم يُلقِ نكتة.",
          },
          {
            who: "Mr. Fry",
            en: "People bring us the thing they regret most. If I give you one name, nobody will ever trust us again.",
            ar: "يأتينا الناس بأكثر شيء يندمون عليه. إذا أعطيتكِ اسماً واحداً، فلن يثق بنا أحد أبداً.",
          },
        ],
        question: {
          en: "Why does Mr. Fry refuse to give a name?",
          ar: "لماذا يرفض السيد فراي أن يعطي اسماً؟",
          options: [
            { en: "He has forgotten it", ar: "لقد نسيه" },
            { en: "He wants more money", ar: "يريد مالاً أكثر" },
            { en: "Clients trust him to keep their secrets", ar: "يثق العملاء بأنه يحفظ أسرارهم" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "After Hours",
        titleAr: "بعد الدوام",
        lines: [
          {
            en: "That evening, she waited until the office was empty and opened the order book.",
            ar: "في ذلك المساء، انتظرت حتى فرغ المكتب وفتحت دفتر الطلبات.",
          },
          {
            en: 'Next to number 314, somebody had written only "Cash". But there was something else.',
            ar: 'بجانب الرقم 314 كتب أحدهم "نقداً" فقط. لكن كان هناك شيء آخر.',
          },
          {
            en: "The same client had ordered the same letter forty-two times, and forty-two times he had cancelled it.",
            ar: "كان العميل نفسه قد طلب الرسالة نفسها اثنتين وأربعين مرة، وألغاها اثنتين وأربعين مرة.",
          },
          {
            who: "Nathan",
            en: "You shouldn't be here, Audrey.",
            ar: "لا ينبغي أن تكوني هنا يا أودري.",
          },
          {
            en: "He was standing in the doorway with his coat on. His face was grey.",
            ar: "كان واقفاً عند المدخل مرتدياً معطفه. كان وجهه شاحباً.",
          },
        ],
        question: {
          en: "What did Audrey discover in the order book?",
          ar: "ماذا اكتشفت أودري في دفتر الطلبات؟",
          options: [
            { en: "The client's full name", ar: "اسم العميل الكامل" },
            { en: "The client had changed his mind many times", ar: "غيّر العميل رأيه مرات كثيرة" },
            { en: "The letter was a joke", ar: "كانت الرسالة نكتة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Second Letter",
        titleAr: "الرسالة الثانية",
        lines: [
          {
            who: "Audrey",
            en: "You write every letter. You must know who he is.",
            ar: "أنتَ تكتب كل رسالة. لا بد أنك تعرف من هو.",
          },
          {
            who: "Nathan",
            en: "Would you hate him, if you knew?",
            ar: "هل كنتِ ستكرهينه لو عرفتِ؟",
          },
          {
            who: "Audrey",
            en: "I don't know. But he owes my father seventeen years.",
            ar: "لا أدري. لكنه مدين لأبي بسبعة عشر عاماً.",
          },
          {
            en: "Nathan said good night very quietly, and the elevator doors closed behind him.",
            ar: "قال ناثان تصبحين على خير بصوت خافت جداً، وأُغلق باب المصعد خلفه.",
          },
          {
            en: "In the morning, a second envelope was waiting on her desk. This one had only nine words.",
            ar: "في الصباح، كان ظرف ثانٍ ينتظر على مكتبها. لم يكن فيه إلا تسع كلمات.",
          },
          {
            en: '"Go home. Ask about page three of the report."',
            ar: '"عودي إلى بلدتك. اسألي عن الصفحة الثالثة من التقرير."',
          },
        ],
        question: {
          en: "What did the second letter tell Audrey to do?",
          ar: "ماذا طلبت الرسالة الثانية من أودري؟",
          options: [
            { en: "Look for a missing part of the report", ar: "أن تبحث عن جزء ناقص من التقرير" },
            { en: "Leave the company", ar: "أن تترك الشركة" },
            { en: "Forget about the fire", ar: "أن تنسى الحريق" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What do we understand about the client?",
      ar: "ماذا نفهم عن العميل؟",
      options: [
        { en: "He is trying to frighten Audrey", ar: "يحاول أن يخيف أودري" },
        {
          en: "He wants her to know the truth, but he can't say it",
          ar: "يريدها أن تعرف الحقيقة لكنه لا يستطيع قولها",
        },
        { en: "He has never met Audrey", ar: "لم يلتقِ بأودري قط" },
      ],
      answer: 1,
    },
    words: [
      { word: "ashes", sentence: "their home upstairs were ___.", hintAr: "رماد." },
      { word: "heater", sentence: "The owner left a ___ on.", hintAr: "مدفأة." },
      { word: "insurance", sentence: "The ___ company paid nothing", hintAr: "تأمين." },
      { word: "regret", sentence: "People bring us the thing they ___ most.", hintAr: "يندم على." },
      { word: "barefoot", sentence: "standing ___ in the street.", hintAr: "حافية القدمين." },
    ],
  },
  {
    slug: "the-music-shop",
    order: 57,
    level: "B1",
    tone: "serious",
    icon: "music",
    title: "The Music Shop",
    titleAr: "محل الموسيقى",
    summary:
      "Audrey goes back to Port Ellis after seventeen years. An old friend remembers one sound from that night.",
    summaryAr:
      "تعود أودري إلى بورت إيليس بعد سبعة عشر عاماً. صديقة قديمة تتذكّر صوتاً واحداً من تلك الليلة.",
    cast: { Dad: "calm-male", Audrey: "ash", Gwen: "zara" },
    sections: [
      {
        title: "Three Times",
        titleAr: "ثلاث مرات",
        lines: [
          {
            en: "First, Audrey visited her father. He was leaving for work, and that always took time.",
            ar: "أولاً، زارت أودري أباها. كان خارجاً إلى العمل، وكان ذلك يستغرق وقتاً دائماً.",
          },
          {
            en: "He pulled out every plug in the apartment and touched each wall. Then he did it again, and again.",
            ar: "سحب كل قابس في الشقة ولمس كل جدار. ثم أعاد ذلك مرة، ومرة أخرى.",
          },
          {
            who: "Dad",
            en: "Three times. You can never be too careful.",
            ar: "ثلاث مرات. لا يمكن للمرء أن يكون حذراً أكثر من اللازم.",
          },
          {
            en: "She wanted to show him the letter. Instead, she kissed his cheek and said she was going away for the weekend.",
            ar: "أرادت أن تريه الرسالة. لكنها قبّلت خدّه بدلاً من ذلك وقالت إنها ستسافر في عطلة نهاية الأسبوع.",
          },
        ],
        question: {
          en: "Why does her father check everything three times?",
          ar: "لماذا يتفقّد أبوها كل شيء ثلاث مرات؟",
          options: [
            { en: "He often forgets his keys", ar: "كثيراً ما ينسى مفاتيحه" },
            { en: "He is afraid of causing another fire", ar: "يخاف أن يتسبّب في حريق آخر" },
            { en: "He doesn't like his apartment", ar: "لا يحب شقته" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "An Empty Space",
        titleAr: "مكان فارغ",
        lines: [
          {
            en: "Port Ellis was smaller than she remembered. The harbor smelled of fish and wet rope.",
            ar: "كانت بورت إيليس أصغر مما تتذكّر. كانت رائحة السمك والحبال المبلّلة تفوح من الميناء.",
          },
          {
            en: "Between the bakery and the flower shop, where the violins used to hang, there was only wild grass.",
            ar: "بين المخبز ومحل الزهور، حيث كانت الكمانات معلّقة ذات يوم، لم يكن هناك إلا عشب بري.",
          },
          { who: "Gwen", en: "Audrey Lane? Is it really you?", ar: "أودري لين؟ هل هذه أنتِ حقاً؟" },
          {
            en: "Gwen had been her best friend at school. Now she owned the flower shop, and she cried into a bunch of roses.",
            ar: "كانت غوين أعز صديقاتها في المدرسة. وهي الآن تملك محل الزهور، وقد بكت فوق باقة من الورد.",
          },
        ],
        question: {
          en: "What was in the place of the old shop?",
          ar: "ماذا كان في مكان المحل القديم؟",
          options: [
            { en: "A flower shop", ar: "محل زهور" },
            { en: "A new music school", ar: "مدرسة موسيقى جديدة" },
            { en: "Nothing but grass", ar: "لا شيء سوى العشب" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "One Sound",
        titleAr: "صوت واحد",
        lines: [
          {
            who: "Audrey",
            en: "What do you remember about that night?",
            ar: "ماذا تتذكّرين عن تلك الليلة؟",
          },
          {
            who: "Gwen",
            en: "It was the summer festival. They had cancelled the fireworks because the wind was too strong.",
            ar: "كان مهرجان الصيف. كانوا قد ألغوا الألعاب النارية لأن الريح كانت قوية جداً.",
          },
          {
            who: "Gwen",
            en: "But I was awake, and I heard one. Just one. It whistled, and then it went bang.",
            ar: "لكنني كنت مستيقظة، وسمعتُ واحدة. واحدة فقط. صفرت ثم انفجرت.",
          },
          {
            who: "Gwen",
            en: "I told my parents, and they said I had dreamed it.",
            ar: "أخبرتُ والديّ، فقالا إنني حلمتُ بذلك.",
          },
          {
            en: "Audrey looked at the wild grass. Heaters don't whistle.",
            ar: "نظرت أودري إلى العشب البري. المدافئ لا تصفّر.",
          },
        ],
        question: {
          en: "Why is Gwen's memory important?",
          ar: "لماذا ذكرى غوين مهمة؟",
          options: [
            {
              en: "It suggests that something else started the fire",
              ar: "توحي بأن شيئاً آخر أشعل الحريق",
            },
            { en: "It proves that the festival was boring", ar: "تثبت أن المهرجان كان مملاً" },
            { en: "It shows that she was in the shop", ar: "تُظهر أنها كانت في المحل" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Boy at the Window",
        titleAr: "الصبي عند النافذة",
        lines: [
          {
            en: "Gwen came back with an old photo from that same summer.",
            ar: "عادت غوين بصورة قديمة من ذلك الصيف نفسه.",
          },
          {
            en: "Audrey's father was playing the violin in the shop. Outside, a thin boy had pressed his nose to the glass.",
            ar: "كان والد أودري يعزف على الكمان في المحل. وفي الخارج، ألصق صبي نحيف أنفه بالزجاج.",
          },
          {
            who: "Gwen",
            en: "He came every day. He never bought anything. He only listened.",
            ar: "كان يأتي كل يوم. لم يشترِ شيئاً قط. كان يستمع فقط.",
          },
          {
            who: "Audrey",
            en: "Gwen, who wrote the report about the fire?",
            ar: "غوين، من كتب التقرير عن الحريق؟",
          },
          {
            who: "Gwen",
            en: "Mrs. Dalton. She was the fire chief. And whenever I say your name, she changes the subject.",
            ar: "السيدة دالتون. كانت رئيسة الإطفاء. وكلما ذكرتُ اسمك، غيّرت الموضوع.",
          },
        ],
        question: {
          en: "What did the boy in the photo do every day?",
          ar: "ماذا كان الصبي في الصورة يفعل كل يوم؟",
          options: [
            { en: "He stole sheet music", ar: "كان يسرق النوتات الموسيقية" },
            { en: "He listened to the music", ar: "كان يستمع إلى الموسيقى" },
            { en: "He helped in the shop", ar: "كان يساعد في المحل" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What does Mrs. Dalton's behavior suggest?",
      ar: "بماذا يوحي سلوك السيدة دالتون؟",
      options: [
        { en: "She has forgotten the fire", ar: "لقد نسيت الحريق" },
        { en: "She doesn't like flowers", ar: "لا تحب الزهور" },
        { en: "She is hiding something about the fire", ar: "تخفي شيئاً عن الحريق" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "plug",
        sentence: "He pulled out every ___ in the apartment",
        hintAr: "قابس كهربائي.",
      },
      { word: "harbor", sentence: "The ___ smelled of fish and wet rope.", hintAr: "ميناء." },
      { word: "wild", sentence: "there was only ___ grass.", hintAr: "بري." },
      { word: "fireworks", sentence: "They had cancelled the ___", hintAr: "ألعاب نارية." },
      {
        word: "violin",
        sentence: "Audrey's father was playing the ___ in the shop.",
        hintAr: "كمان.",
      },
    ],
  },
  {
    slug: "page-three",
    order: 58,
    level: "B1",
    tone: "serious",
    icon: "book",
    title: "Page Three",
    titleAr: "الصفحة الثالثة",
    summary:
      "A retired fire chief has kept one sheet of paper in a cookie tin for seventeen years.",
    summaryAr: "رئيسة إطفاء متقاعدة احتفظت بورقة واحدة في علبة بسكويت سبعة عشر عاماً.",
    cast: { "Mrs. Dalton": "autumn", Audrey: "ash" },
    sections: [
      {
        title: "Which of You",
        titleAr: "أيّ منكما",
        lines: [
          {
            en: "Mrs. Dalton lived above the harbor in a house full of clocks and silence.",
            ar: "كانت السيدة دالتون تعيش فوق الميناء في بيت مليء بالساعات والصمت.",
          },
          {
            en: "She opened the door before Audrey could knock.",
            ar: "فتحت الباب قبل أن تتمكّن أودري من طرقه.",
          },
          {
            who: "Mrs. Dalton",
            en: "I always wondered which of you would come first. You, or him.",
            ar: "كنت أتساءل دائماً أيّ منكما سيأتي أولاً. أنتِ أم هو.",
          },
          { who: "Audrey", en: "Him? Who do you mean?", ar: "هو؟ من تقصدين؟" },
          {
            en: "The old woman only walked to the kitchen and took a cookie tin down from the highest shelf.",
            ar: "لم تفعل المرأة العجوز إلا أن مشت إلى المطبخ وأنزلت علبة بسكويت من أعلى رف.",
          },
        ],
        question: {
          en: "What shows that Mrs. Dalton was expecting a visit?",
          ar: "ما الذي يُظهر أن السيدة دالتون كانت تتوقّع زيارة؟",
          options: [
            { en: "She opened the door before the knock", ar: "فتحت الباب قبل الطرق" },
            { en: "She had baked cookies", ar: "كانت قد خبزت البسكويت" },
            { en: "She had called Audrey", ar: "كانت قد اتصلت بأودري" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Tin",
        titleAr: "العلبة",
        lines: [
          {
            en: "There were no cookies inside. There was one sheet of paper, with holes where the staple had been.",
            ar: "لم يكن فيها بسكويت. كانت فيها ورقة واحدة عليها ثقوب مكان الدبّوس.",
          },
          {
            en: "Audrey read it standing up, and then she had to sit down.",
            ar: "قرأتها أودري واقفة، ثم اضطرّت أن تجلس.",
          },
          {
            en: "The fire had started on the roof. A burned firework was found between the tiles.",
            ar: "كان الحريق قد بدأ على السطح. ووُجدت لعبة نارية محترقة بين القرميد.",
          },
          {
            en: "The heater in the shop had been cold. Nobody had left anything on.",
            ar: "كانت المدفأة في المحل باردة. لم يترك أحد شيئاً مشغّلاً.",
          },
          {
            who: "Audrey",
            en: "You knew. You wrote the truth, and then you took it out.",
            ar: "كنتِ تعرفين. كتبتِ الحقيقة ثم أزلتِها.",
          },
        ],
        question: {
          en: "What did page three prove?",
          ar: "ماذا أثبتت الصفحة الثالثة؟",
          options: [
            { en: "The heater was too old", ar: "كانت المدفأة قديمة جداً" },
            { en: "Somebody had robbed the shop", ar: "سرق أحدهم المحل" },
            { en: "A firework had caused the fire", ar: "تسبّبت لعبة نارية في الحريق" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Hospital Corridor",
        titleAr: "ممرّ المستشفى",
        lines: [
          {
            who: "Mrs. Dalton",
            en: "That night, I went to the hospital with one of my men. In the corridor, I saw a boy of thirteen.",
            ar: "في تلك الليلة ذهبتُ إلى المستشفى مع أحد رجالي. وفي الممرّ رأيتُ صبياً في الثالثة عشرة.",
          },
          {
            who: "Mrs. Dalton",
            en: "His hand was burned. His mother begged me not to ask how.",
            ar: "كانت يده محترقة. توسّلت إليّ أمه ألّا أسأل كيف.",
          },
          {
            who: "Mrs. Dalton",
            en: "He was a child. I thought the truth would ruin his life.",
            ar: "كان طفلاً. ظننتُ أن الحقيقة ستدمّر حياته.",
          },
          {
            who: "Audrey",
            en: "So you ruined my father's life instead.",
            ar: "لذلك دمّرتِ حياة أبي بدلاً منه.",
          },
          {
            en: "Every clock in the house seemed to stop and listen.",
            ar: "بدا كأن كل ساعة في البيت توقّفت لتصغي.",
          },
        ],
        question: {
          en: "Why did Mrs. Dalton hide page three?",
          ar: "لماذا أخفت السيدة دالتون الصفحة الثالثة؟",
          options: [
            { en: "Somebody paid her", ar: "دفع لها أحدهم مالاً" },
            { en: "She wanted to protect a child", ar: "أرادت أن تحمي طفلاً" },
            { en: "She hated Audrey's father", ar: "كانت تكره والد أودري" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Mark",
        titleAr: "العلامة",
        lines: [
          {
            who: "Mrs. Dalton",
            en: "I never thought about what it would cost him. I should have. I'm sorry, Audrey.",
            ar: "لم أفكّر قط كم سيكلّفه ذلك. كان ينبغي أن أفكّر. أنا آسفة يا أودري.",
          },
          {
            en: "Audrey had delivered a thousand apologies. This was the first one she didn't know how to receive.",
            ar: "أوصلت أودري ألف اعتذار. وكان هذا أول اعتذار لا تعرف كيف تتلقّاه.",
          },
          { who: "Audrey", en: "What was the boy's name?", ar: "ما كان اسم الصبي؟" },
          {
            who: "Mrs. Dalton",
            en: "I promised his mother. But I can tell you this: the burn on his palm turned into a half moon.",
            ar: "لقد وعدتُ أمه. لكنني أستطيع أن أقول لكِ هذا: الحرق في كفّه صار على شكل نصف قمر.",
          },
          { who: "Mrs. Dalton", en: "It was his left hand.", ar: "كانت يده اليسرى." },
          {
            en: "Audrey stopped breathing. She saw that hand every day. It was always holding a pen.",
            ar: "انحبس نفَس أودري. كانت ترى تلك اليد كل يوم. كانت تمسك قلماً دائماً.",
          },
        ],
        question: {
          en: "What did Mrs. Dalton refuse to say?",
          ar: "ماذا رفضت السيدة دالتون أن تقول؟",
          options: [
            { en: "The boy's name", ar: "اسم الصبي" },
            { en: "How the fire started", ar: "كيف بدأ الحريق" },
            { en: "Which hand was burned", ar: "أي يد احترقت" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Whose hand is Audrey thinking of?",
      ar: "في يد من تفكّر أودري؟",
      options: [
        { en: "Mr. Fry's", ar: "يد السيد فراي" },
        { en: "Nathan's", ar: "يد ناثان" },
        { en: "Her father's", ar: "يد أبيها" },
      ],
      answer: 1,
    },
    words: [
      { word: "staple", sentence: "with holes where the ___ had been.", hintAr: "دبّوس ورق." },
      { word: "begged", sentence: "His mother ___ me not to ask how.", hintAr: "توسّلت." },
      { word: "ruin", sentence: "I thought the truth would ___ his life.", hintAr: "يدمّر." },
      { word: "cost", sentence: "I never thought about what it would ___ him.", hintAr: "يكلّف." },
      {
        word: "palm",
        sentence: "the burn on his ___ turned into a half moon.",
        hintAr: "كفّ اليد.",
      },
    ],
  },
  {
    slug: "dear-audrey",
    order: 59,
    level: "B1",
    tone: "serious",
    icon: "mail",
    title: "Dear Audrey",
    titleAr: "عزيزتي أودري",
    summary:
      "Nathan's desk is empty, except for one drawer. In it, a boy of thirteen finally tells the truth.",
    summaryAr: "مكتب ناثان فارغ إلا من درج واحد. وفيه يقول صبي في الثالثة عشرة الحقيقة أخيراً.",
    cast: { Audrey: "ash", "Mr. Fry": "david", Nathan: "russ", Dad: "calm-male" },
    sections: [
      {
        title: "The Drive Back",
        titleAr: "طريق العودة",
        lines: [
          {
            en: "Audrey drove through the night, and every mile brought back something small.",
            ar: "قادت أودري طوال الليل، وأعاد إليها كل ميل شيئاً صغيراً.",
          },
          {
            en: "The candles he wouldn't light. The way he always sat far from the kitchen.",
            ar: "الشموع التي رفض أن يشعلها. وجلوسه دائماً بعيداً عن المطبخ.",
          },
          {
            en: 'His question in the empty office: "Would you hate him, if you knew?"',
            ar: 'وسؤاله في المكتب الفارغ: "هل كنتِ ستكرهينه لو عرفتِ؟"',
          },
          {
            who: "Audrey",
            en: "Two years. He sat next to me for two years.",
            ar: "سنتان. جلس بجانبي سنتين.",
          },
        ],
        question: {
          en: "What was Audrey doing as she drove?",
          ar: "ماذا كانت أودري تفعل وهي تقود؟",
          options: [
            { en: "Planning a holiday", ar: "تخطّط لعطلة" },
            { en: "Remembering signs she had missed", ar: "تتذكّر إشارات لم تنتبه إليها" },
            { en: "Talking to Nathan on the phone", ar: "تكلّم ناثان على الهاتف" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Forty-Three",
        titleAr: "ثلاث وأربعون",
        lines: [
          {
            en: "She reached the office at six in the morning. Nathan's desk had been cleared.",
            ar: "وصلت إلى المكتب في السادسة صباحاً. كان مكتب ناثان قد أُخلي.",
          },
          {
            en: "His lamp, his cup and his blue pens were gone. But he had left one key in the lock.",
            ar: "اختفى مصباحه وكوبه وأقلامه الزرقاء. لكنه ترك مفتاحاً في القفل.",
          },
          {
            en: "The bottom drawer was full of drafts.",
            ar: "كان الدرج السفلي مليئاً بالمسوّدات.",
          },
          {
            en: "Some were neat, and some had been crumpled and then smoothed out again.",
            ar: "بعضها مرتّب، وبعضها جُعّد ثم سُوّي من جديد.",
          },
          {
            en: 'There were forty-three of them. They all began in the same way: "Dear Audrey."',
            ar: 'كانت ثلاثاً وأربعين مسوّدة. وكلها تبدأ بالطريقة نفسها: "عزيزتي أودري."',
          },
        ],
        question: {
          en: "What does the drawer tell us about Nathan?",
          ar: "ماذا يخبرنا الدرج عن ناثان؟",
          options: [
            { en: "He was a careless worker", ar: "كان موظفاً مهملاً" },
            { en: "He wrote love letters", ar: "كان يكتب رسائل حب" },
            { en: "He had tried many times to confess", ar: "حاول مرات كثيرة أن يعترف" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "A Boy of Thirteen",
        titleAr: "صبي في الثالثة عشرة",
        lines: [
          {
            who: "Nathan",
            en: '"I was thirteen, and we had no money for lessons. Your father saw me at the window, and he always played a little louder."',
            ar: '"كنتُ في الثالثة عشرة، ولم يكن عندنا مال للدروس. رآني أبوكِ عند النافذة، فكان يعزف دائماً بصوت أعلى قليلاً."',
          },
          {
            who: "Nathan",
            en: '"On the last night of the festival, they cancelled the fireworks. I had bought one rocket with my own money."',
            ar: '"في آخر ليلة من المهرجان، ألغوا الألعاب النارية. كنتُ قد اشتريت صاروخاً واحداً بمالي."',
          },
          {
            who: "Nathan",
            en: '"I only wanted to say thank you. I wanted him to see one light in the sky."',
            ar: '"أردتُ فقط أن أقول شكراً. أردته أن يرى ضوءاً واحداً في السماء."',
          },
          {
            en: "Audrey had been ready for a monster. She wasn't ready for this.",
            ar: "كانت أودري مستعدّة لوحش. ولم تكن مستعدّة لهذا.",
          },
        ],
        question: {
          en: "Why did Nathan light the firework?",
          ar: "لماذا أشعل ناثان اللعبة النارية؟",
          options: [
            { en: "To thank Audrey's father", ar: "ليشكر والد أودري" },
            { en: "To frighten the town", ar: "ليخيف البلدة" },
            { en: "To win a game", ar: "ليفوز بلعبة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "A Phone Call",
        titleAr: "مكالمة هاتفية",
        lines: [
          {
            who: "Mr. Fry",
            en: "He resigned last night. I told him that you would need time, and he said that he had used too much of it already.",
            ar: "استقال ليلة أمس. قلتُ له إنكِ ستحتاجين إلى وقت، فقال إنه استهلك منه الكثير.",
          },
          { who: "Audrey", en: "You knew he was the client.", ar: "كنتَ تعرف أنه هو العميل." },
          {
            who: "Mr. Fry",
            en: "Forty-two times I hoped that he wouldn't cancel.",
            ar: "اثنتين وأربعين مرة تمنّيت ألّا يلغي الطلب.",
          },
          {
            en: "Then her phone rang. It was her father, and he sounded confused.",
            ar: "ثم رنّ هاتفها. كان أبوها، وبدا محتاراً.",
          },
          {
            who: "Dad",
            en: "Audrey, there's a young man outside my door. He's been standing there for ten minutes, and he won't say a word.",
            ar: "أودري، هناك شاب خارج بابي. إنه واقف هناك منذ عشر دقائق، ولا يقول كلمة.",
          },
        ],
        question: {
          en: "What had Mr. Fry known all along?",
          ar: "ما الذي كان السيد فراي يعرفه منذ البداية؟",
          options: [
            { en: "Where page three was", ar: "أين كانت الصفحة الثالثة" },
            { en: "Audrey's father's address", ar: "عنوان والد أودري" },
            { en: "Who had ordered the letter", ar: "من طلب الرسالة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why does Nathan stand in silence at the door?",
      ar: "لماذا يقف ناثان صامتاً عند الباب؟",
      options: [
        { en: "He has lost his voice", ar: "فقد صوته" },
        { en: "He can't find the courage to confess", ar: "لا يجد الشجاعة ليعترف" },
        { en: "He is waiting for a taxi", ar: "ينتظر سيارة أجرة" },
      ],
      answer: 1,
    },
    words: [
      { word: "drafts", sentence: "The bottom drawer was full of ___.", hintAr: "مسوّدات." },
      {
        word: "crumpled",
        sentence: "some had been ___ and then smoothed out again.",
        hintAr: "مُجعّد.",
      },
      { word: "rocket", sentence: "I had bought one ___ with my own money.", hintAr: "صاروخ." },
      { word: "sky", sentence: "I wanted him to see one light in the ___.", hintAr: "السماء." },
      { word: "resigned", sentence: "He ___ last night.", hintAr: "استقال." },
    ],
  },
  {
    slug: "no-envelope",
    order: 60,
    level: "B1",
    tone: "serious",
    icon: "coffee",
    title: "No Envelope",
    titleAr: "بلا ظرف",
    summary:
      "Nathan has written a thousand apologies. Now he has to say one, and Audrey won't help him.",
    summaryAr: "كتب ناثان ألف اعتذار. والآن عليه أن يقول واحداً بنفسه، وأودري لن تساعده.",
    cast: { Dad: "calm-male", Nathan: "russ", Audrey: "ash" },
    sections: [
      {
        title: "Tea for a Stranger",
        titleAr: "شاي لرجل غريب",
        lines: [
          {
            en: "Audrey ran up four floors because the elevator was too slow.",
            ar: "صعدت أودري أربعة طوابق راكضة لأن المصعد كان بطيئاً جداً.",
          },
          {
            en: "The front door was open, and so was every window.",
            ar: "كان الباب الأمامي مفتوحاً، وكذلك كل النوافذ.",
          },
          {
            en: "Inside, the two men were sitting in the kitchen, and neither of them was speaking.",
            ar: "في الداخل، كان الرجلان جالسين في المطبخ، ولم يكن أي منهما يتكلّم.",
          },
          {
            en: "Dad had put the kettle on for a stranger, because that was the kind of man he was.",
            ar: "كان أبوها قد وضع الإبريق على النار لرجل غريب، لأنه كان من ذلك النوع من الرجال.",
          },
          {
            who: "Dad",
            en: "He says he works with you. He hasn't said anything else.",
            ar: "يقول إنه يعمل معكِ. ولم يقل شيئاً آخر.",
          },
        ],
        question: {
          en: "What does the tea tell us about Audrey's father?",
          ar: "ماذا يخبرنا الشاي عن والد أودري؟",
          options: [
            { en: "He was thirsty", ar: "كان عطشان" },
            { en: "He is kind to people he doesn't know", ar: "إنه لطيف مع أناس لا يعرفهم" },
            { en: "He already knew the truth", ar: "كان يعرف الحقيقة من قبل" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Say It for Me",
        titleAr: "قوليها بدلاً مني",
        lines: [
          {
            who: "Nathan",
            en: "You do this every day, Audrey. Say it for me. Please.",
            ar: "أنتِ تفعلين هذا كل يوم يا أودري. قوليها بدلاً مني. أرجوكِ.",
          },
          {
            en: "She knew the words. She had said them on a thousand doorsteps for a thousand people.",
            ar: "كانت تعرف الكلمات. قالتها على ألف عتبة باب بالنيابة عن ألف شخص.",
          },
          {
            who: "Audrey",
            en: "No. This one is too heavy for an envelope. You have to carry it yourself.",
            ar: "لا. هذا الاعتذار أثقل من أن يحمله ظرف. عليك أن تحمله بنفسك.",
          },
          {
            who: "Nathan",
            en: "I can't. I've been a coward since I was thirteen.",
            ar: "لا أستطيع. أنا جبان منذ كنتُ في الثالثة عشرة.",
          },
          {
            who: "Audrey",
            en: "Cowards don't climb four floors and knock.",
            ar: "الجبناء لا يصعدون أربعة طوابق ويطرقون الباب.",
          },
        ],
        question: {
          en: "Why does Audrey refuse to speak for Nathan?",
          ar: "لماذا ترفض أودري أن تتكلّم بالنيابة عن ناثان؟",
          options: [
            { en: "She has forgotten the words", ar: "نسيت الكلمات" },
            { en: "Mr. Fry told her not to", ar: "طلب منها السيد فراي ألّا تفعل" },
            { en: "She believes he has to do it himself", ar: "تعتقد أن عليه أن يفعل ذلك بنفسه" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Three Words",
        titleAr: "ثلاث كلمات",
        lines: [
          {
            en: "Nathan put his left hand on the table and opened it. The little half moon trembled.",
            ar: "وضع ناثان يده اليسرى على الطاولة وفتحها. ارتجف نصف القمر الصغير.",
          },
          { who: "Nathan", en: "It was me.", ar: "كنتُ أنا." },
          {
            en: "Dad looked at the scar, and then at the young man's face.",
            ar: "نظر أبوها إلى الندبة، ثم إلى وجه الشاب.",
          },
          {
            who: "Nathan",
            en: "The fire, Mr. Lane. It wasn't your heater. It was my firework. I let you take the blame for seventeen years.",
            ar: "الحريق يا سيد لين. لم تكن مدفأتك. كانت لعبتي النارية. تركتك تتحمّل اللوم سبعة عشر عاماً.",
          },
          {
            en: "Nobody had written it for him. It was the ugliest sentence of his career, and the only honest one.",
            ar: "لم يكتبها له أحد. كانت أقبح جملة في مسيرته، والوحيدة الصادقة.",
          },
        ],
        question: {
          en: "How was this apology different from Nathan's letters?",
          ar: "كيف اختلف هذا الاعتذار عن رسائل ناثان؟",
          options: [
            { en: "It was not beautiful, but it was true", ar: "لم يكن جميلاً، لكنه كان صادقاً" },
            { en: "It was much longer", ar: "كان أطول بكثير" },
            { en: "Somebody had paid for it", ar: "دفع أحدهم ثمنه" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Behind the Glass",
        titleAr: "خلف الزجاج",
        lines: [
          {
            en: "Dad didn't shout. He walked out onto the balcony and closed the glass door behind him.",
            ar: "لم يصرخ أبوها. خرج إلى الشرفة وأغلق الباب الزجاجي خلفه.",
          },
          {
            en: "For a long time they could only see his back.",
            ar: "لوقت طويل لم يستطيعا أن يريا إلا ظهره.",
          },
          { who: "Nathan", en: "I should go.", ar: "ينبغي أن أذهب." },
          {
            who: "Audrey",
            en: "Sit down. You ran away from this once already.",
            ar: "اجلس. لقد هربت من هذا مرة من قبل.",
          },
          {
            en: "Then her father's shoulders began to shake, and Audrey couldn't tell if he was crying or laughing.",
            ar: "ثم بدأ كتفا أبيها يهتزّان، ولم تستطع أودري أن تعرف إن كان يبكي أم يضحك.",
          },
        ],
        question: {
          en: "What did Nathan want to do when Dad went outside?",
          ar: "ماذا أراد ناثان أن يفعل عندما خرج الأب؟",
          options: [
            { en: "Follow him", ar: "أن يتبعه" },
            { en: "Leave", ar: "أن يغادر" },
            { en: "Read him a letter", ar: "أن يقرأ له رسالة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What does Audrey want from Nathan?",
      ar: "ماذا تريد أودري من ناثان؟",
      options: [
        { en: "To stay and face what he did", ar: "أن يبقى ويواجه ما فعله" },
        { en: "To pay for the old shop", ar: "أن يدفع ثمن المحل القديم" },
        { en: "To write one more letter", ar: "أن يكتب رسالة أخرى" },
      ],
      answer: 0,
    },
    words: [
      { word: "kettle", sentence: "Dad had put the ___ on for a stranger", hintAr: "إبريق الشاي." },
      { word: "coward", sentence: "I've been a ___ since I was thirteen.", hintAr: "جبان." },
      { word: "trembled", sentence: "The little half moon ___.", hintAr: "ارتجف." },
      { word: "blame", sentence: "I let you take the ___ for seventeen years.", hintAr: "اللوم." },
      { word: "balcony", sentence: "He walked out onto the ___", hintAr: "شرفة." },
    ],
  },
  {
    slug: "delivered-in-person",
    order: 61,
    level: "B1",
    tone: "inspiring",
    icon: "music",
    title: "Delivered in Person",
    titleAr: "سُلّم باليد",
    summary:
      "Some things can't be repaired. But there is a chair free on Tuesday, and a violin that needs a beginner.",
    summaryAr:
      "بعض الأشياء لا يمكن إصلاحها. لكن هناك كرسياً فارغاً يوم الثلاثاء، وكماناً يحتاج إلى مبتدئ.",
    cast: { Dad: "calm-male", Nathan: "russ", Audrey: "ash" },
    sections: [
      {
        title: "The Boy",
        titleAr: "الصبي",
        lines: [
          {
            en: "The glass door opened. Dad's eyes were red.",
            ar: "انفتح الباب الزجاجي. كانت عينا الأب محمرّتين.",
          },
          { who: "Dad", en: "You were the boy at the window.", ar: "كنتَ أنتَ الصبي عند النافذة." },
          { who: "Nathan", en: "Yes, sir.", ar: "نعم يا سيدي." },
          {
            who: "Dad",
            en: "I used to play louder for you. I always wondered why you never came back.",
            ar: "كنتُ أعزف بصوت أعلى من أجلك. وتساءلت دائماً لماذا لم تعد.",
          },
          {
            en: "Nathan had been ready for anger. He hadn't been ready to be remembered.",
            ar: "كان ناثان مستعدّاً للغضب. ولم يكن مستعدّاً لأن يتذكّره أحد.",
          },
        ],
        question: {
          en: "What surprised Nathan?",
          ar: "ما الذي فاجأ ناثان؟",
          options: [
            { en: "Dad had not forgotten him", ar: "لم ينسه الأب" },
            { en: "Dad called the police", ar: "اتصل الأب بالشرطة" },
            { en: "Dad had known about the firework", ar: "كان الأب يعرف بأمر اللعبة النارية" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Monday and Tuesday",
        titleAr: "الاثنين والثلاثاء",
        lines: [
          {
            who: "Dad",
            en: "For seventeen years I have checked every socket three times. I thought I had burned down my daughter's home.",
            ar: "منذ سبعة عشر عاماً وأنا أتفقّد كل مقبس ثلاث مرات. ظننتُ أنني أحرقتُ بيت ابنتي.",
          },
          {
            who: "Nathan",
            en: "I can't give you those years back.",
            ar: "لا أستطيع أن أعيد لك تلك السنين.",
          },
          {
            who: "Dad",
            en: "No, you can't. And I can't forgive you today. I'll still be angry on Monday.",
            ar: "لا، لا تستطيع. وأنا لا أستطيع أن أسامحك اليوم. سأبقى غاضباً يوم الاثنين.",
          },
          { en: "Nathan nodded and picked up his coat.", ar: "أومأ ناثان برأسه وأخذ معطفه." },
          {
            who: "Dad",
            en: "So come on Tuesday, at five. You never had your lesson, did you?",
            ar: "لذلك تعال يوم الثلاثاء في الخامسة. لم تأخذ درسك قط، أليس كذلك؟",
          },
        ],
        question: {
          en: "What does Dad's answer mean?",
          ar: "ماذا يعني جواب الأب؟",
          options: [
            { en: "Nathan must never return", ar: "يجب ألّا يعود ناثان أبداً" },
            { en: "Everything is already forgotten", ar: "كل شيء صار منسياً" },
            { en: "He is hurt, but he is opening a door", ar: "إنه مجروح، لكنه يفتح باباً" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Like a Small Bird",
        titleAr: "مثل طائر صغير",
        lines: [
          {
            en: "Mrs. Dalton came to the city herself, carrying page three. The report was corrected, and Dad's name was finally clean.",
            ar: "جاءت السيدة دالتون إلى المدينة بنفسها، تحمل الصفحة الثالثة. صُحّح التقرير، وصار اسم الأب نظيفاً أخيراً.",
          },
          {
            en: "The insurance company paid at last, and Dad bought two violins: a good one, and a cheap one for a beginner.",
            ar: "دفعت شركة التأمين أخيراً، واشترى الأب كمانين: واحداً جيداً، وآخر رخيصاً لمبتدئ.",
          },
          {
            en: "On Tuesdays, terrible sounds came through the wall, and the neighbors suffered.",
            ar: "في أيام الثلاثاء، كانت أصوات فظيعة تعبر الجدار، والجيران يعانون.",
          },
          {
            who: "Dad",
            en: "Hold the bow like a small bird, Nathan. It isn't a hammer!",
            ar: "أمسك القوس كأنه طائر صغير يا ناثان. إنه ليس مطرقة!",
          },
          {
            en: "For the first time in seventeen years, her father was playing again.",
            ar: "ولأول مرة منذ سبعة عشر عاماً، عاد أبوها يعزف من جديد.",
          },
        ],
        question: {
          en: "What did Dad do with the insurance money?",
          ar: "ماذا فعل الأب بمال التأمين؟",
          options: [
            { en: "He opened a new shop", ar: "افتتح محلاً جديداً" },
            { en: "He bought two violins", ar: "اشترى كمانين" },
            { en: "He gave it to Mrs. Dalton", ar: "أعطاه للسيدة دالتون" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Rule Four",
        titleAr: "القاعدة الرابعة",
        lines: [
          {
            en: "One evening, they were all leaving for dinner. Dad stopped at the door and looked back at the kitchen.",
            ar: "في إحدى الأمسيات، كانوا جميعاً خارجين إلى العشاء. توقّف الأب عند الباب والتفت إلى المطبخ.",
          },
          { who: "Audrey", en: "Did you forget something?", ar: "هل نسيتَ شيئاً؟" },
          { who: "Dad", en: "No. Everything is fine. Let's go.", ar: "لا. كل شيء بخير. هيا بنا." },
          {
            en: "He hadn't checked anything, not even once. Audrey pretended that she hadn't noticed.",
            ar: "لم يتفقّد شيئاً، ولا مرة واحدة. تظاهرت أودري بأنها لم تلاحظ.",
          },
          {
            en: "On her next birthday, Nathan lit the candles himself, and his hand was steady.",
            ar: "في عيد ميلادها التالي، أشعل ناثان الشموع بنفسه، وكانت يده ثابتة.",
          },
          {
            en: 'In the order book, next to number 314, Audrey had written: "Delivered in person."',
            ar: 'وفي دفتر الطلبات، بجانب الرقم 314، كانت أودري قد كتبت: "سُلّم باليد".',
          },
          {
            en: 'Under it, Mr. Fry had added rule four: "Some apologies are not for sale."',
            ar: 'وتحتها، أضاف السيد فراي القاعدة الرابعة: "بعض الاعتذارات ليست للبيع."',
          },
        ],
        question: {
          en: "Why was it important that Dad just left the house?",
          ar: "لماذا كان مهماً أن الأب خرج من البيت هكذا ببساطة؟",
          options: [
            { en: "He was late for dinner", ar: "كان متأخّراً عن العشاء" },
            { en: "His old fear had lost its power", ar: "فقد خوفه القديم قوته" },
            { en: "He didn't like his kitchen", ar: "لم يكن يحب مطبخه" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the story say about a real apology?",
      ar: "ماذا تقول القصة عن الاعتذار الحقيقي؟",
      options: [
        { en: "It must be written perfectly", ar: "يجب أن يُكتب بإتقان" },
        { en: "It makes people forget everything", ar: "يجعل الناس ينسون كل شيء" },
        { en: "You have to say it yourself", ar: "عليك أن تقوله بنفسك" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "socket",
        sentence: "For seventeen years I have checked every ___ three times.",
        hintAr: "مقبس كهربائي.",
      },
      { word: "forgive", sentence: "And I can't ___ you today.", hintAr: "أسامح." },
      { word: "corrected", sentence: "The report was ___", hintAr: "صُحّح." },
      { word: "bow", sentence: "Hold the ___ like a small bird", hintAr: "قوس الكمان." },
      { word: "pretended", sentence: "Audrey ___ that she hadn't noticed.", hintAr: "تظاهرت." },
    ],
  },
];

export const SORRY_OFFICE_EXAMS: Record<string, PassageExamSeed> = {
  "order-314": [
    q(
      "What had Philip done?",
      "ماذا فعل فيليب؟",
      0,
      ["He had sat on a cake", "جلس على كعكة"],
      ["He had missed a wedding", "فاته حفل زفاف"],
      ["He had lost a ring", "أضاع خاتماً"],
    ),
    tf("Audrey often asked who was paying.", "كانت أودري كثيراً ما تسأل من الذي يدفع.", false),
    q(
      "How old was Audrey that day?",
      "كم صار عمر أودري في ذلك اليوم؟",
      1,
      ["Nineteen", "تسعة عشر"],
      ["Twenty-nine", "تسعة وعشرون"],
      ["Thirty-nine", "تسعة وثلاثون"],
    ),
    tf("Nathan refused to light the candles.", "رفض ناثان أن يشعل الشموع.", true),
    q(
      "How was order 314 paid?",
      "كيف دُفع ثمن الطلب رقم 314؟",
      2,
      ["By card", "بالبطاقة"],
      ["It wasn't paid", "لم يُدفع"],
      ["In cash", "نقداً"],
    ),
  ],
  "rule-one": [
    q(
      "What kind of shop did Audrey's father have?",
      "أي نوع من المحلات كان لوالد أودري؟",
      1,
      ["A bookshop", "محل كتب"],
      ["A music shop", "محل موسيقى"],
      ["A toy shop", "محل ألعاب"],
    ),
    tf("The insurance company helped the family.", "ساعدت شركة التأمين العائلة.", false),
    q(
      "How old was Audrey when the shop burned?",
      "كم كان عمر أودري عندما احترق المحل؟",
      2,
      ["Seven", "سبعة"],
      ["Seventeen", "سبعة عشر"],
      ["Twelve", "اثنا عشر"],
    ),
    tf(
      "Nathan found Audrey in the office after work.",
      "وجد ناثان أودري في المكتب بعد الدوام.",
      true,
    ),
    q(
      "How many times had the client cancelled the letter?",
      "كم مرة ألغى العميل الرسالة؟",
      0,
      ["Forty-two", "اثنتين وأربعين"],
      ["Fourteen", "أربع عشرة"],
      ["Twice", "مرتين"],
    ),
  ],
  "the-music-shop": [
    q(
      "What did Audrey tell her father about the letter?",
      "ماذا أخبرت أودري أباها عن الرسالة؟",
      0,
      ["Nothing", "لا شيء"],
      ["Everything", "كل شيء"],
      ["Only the client's name", "اسم العميل فقط"],
    ),
    tf(
      "The fireworks were cancelled because of the rain.",
      "أُلغيت الألعاب النارية بسبب المطر.",
      false,
    ),
    q(
      "What does Gwen do now?",
      "ماذا تعمل غوين الآن؟",
      2,
      ["She is a fire chief", "هي رئيسة إطفاء"],
      ["She teaches music", "تعلّم الموسيقى"],
      ["She has a flower shop", "عندها محل زهور"],
    ),
    tf("Gwen's parents believed her story.", "صدّق والدا غوين قصتها.", false),
    q(
      "Who wrote the report?",
      "من كتب التقرير؟",
      1,
      ["Mr. Fry", "السيد فراي"],
      ["Mrs. Dalton", "السيدة دالتون"],
      ["Gwen's father", "والد غوين"],
    ),
  ],
  "page-three": [
    q(
      "Where was page three hidden?",
      "أين كانت الصفحة الثالثة مخبّأة؟",
      2,
      ["Behind a clock", "خلف ساعة"],
      ["Under the floor", "تحت الأرضية"],
      ["In a cookie tin", "في علبة بسكويت"],
    ),
    tf("The heater was on when the fire started.", "كانت المدفأة مشغّلة عندما بدأ الحريق.", false),
    q(
      "How old was the boy with the burned hand?",
      "كم كان عمر الصبي ذي اليد المحترقة؟",
      0,
      ["Thirteen", "ثلاثة عشر"],
      ["Seventeen", "سبعة عشر"],
      ["Nine", "تسعة"],
    ),
    tf("Mrs. Dalton said sorry to Audrey.", "اعتذرت السيدة دالتون لأودري.", true),
    q(
      "What shape was the scar?",
      "ما كان شكل الندبة؟",
      1,
      ["A star", "نجمة"],
      ["A half moon", "نصف قمر"],
      ["A cross", "صليب"],
    ),
  ],
  "dear-audrey": [
    q(
      "What had Nathan left on purpose?",
      "ماذا ترك ناثان عن قصد؟",
      0,
      ["A key in the drawer", "مفتاحاً في الدرج"],
      ["His blue pens", "أقلامه الزرقاء"],
      ["His phone number", "رقم هاتفه"],
    ),
    tf(
      "Audrey's father had noticed the boy at the window.",
      "لاحظ والد أودري الصبي عند النافذة.",
      true,
    ),
    q(
      "How many drafts were in the drawer?",
      "كم مسوّدة كانت في الدرج؟",
      2,
      ["Thirteen", "ثلاث عشرة"],
      ["Thirty", "ثلاثون"],
      ["Forty-three", "ثلاث وأربعون"],
    ),
    tf("Nathan had wanted to burn down the shop.", "أراد ناثان أن يحرق المحل.", false),
    q(
      "Who called Audrey at the end?",
      "من اتصل بأودري في النهاية؟",
      1,
      ["Gwen", "غوين"],
      ["Her father", "أبوها"],
      ["Nathan", "ناثان"],
    ),
  ],
  "no-envelope": [
    q(
      "How did Audrey get to her father's door?",
      "كيف وصلت أودري إلى باب أبيها؟",
      2,
      ["In the elevator", "بالمصعد"],
      ["With Mr. Fry", "مع السيد فراي"],
      ["She ran up the stairs", "صعدت الدرج راكضة"],
    ),
    tf("Nathan read his apology from a piece of paper.", "قرأ ناثان اعتذاره من ورقة.", false),
    q(
      "What did Nathan show Audrey's father?",
      "ماذا أرى ناثان والد أودري؟",
      1,
      ["An old photo", "صورة قديمة"],
      ["The scar on his hand", "الندبة على يده"],
      ["Page three", "الصفحة الثالثة"],
    ),
    tf("Dad shouted at Nathan in the kitchen.", "صرخ الأب في وجه ناثان في المطبخ.", false),
    q(
      "Where did Dad go?",
      "إلى أين ذهب الأب؟",
      0,
      ["To the balcony", "إلى الشرفة"],
      ["To the police", "إلى الشرطة"],
      ["To Port Ellis", "إلى بورت إيليس"],
    ),
  ],
  "delivered-in-person": [
    q(
      "What did Dad ask Nathan to do?",
      "ماذا طلب الأب من ناثان؟",
      1,
      ["To leave the city", "أن يغادر المدينة"],
      ["To come for a lesson", "أن يأتي لأخذ درس"],
      ["To write to the newspaper", "أن يكتب إلى الصحيفة"],
    ),
    tf("Dad forgave Nathan immediately.", "سامح الأب ناثان فوراً.", false),
    q(
      "Who brought page three to the city?",
      "من أحضر الصفحة الثالثة إلى المدينة؟",
      0,
      ["Mrs. Dalton", "السيدة دالتون"],
      ["Gwen", "غوين"],
      ["Audrey", "أودري"],
    ),
    tf(
      "Nathan played beautifully from the first lesson.",
      "عزف ناثان بشكل جميل منذ الدرس الأول.",
      false,
    ),
    q(
      "What did Mr. Fry add to the order book?",
      "ماذا أضاف السيد فراي إلى دفتر الطلبات؟",
      2,
      ["A client's name", "اسم عميل"],
      ["A new price", "سعراً جديداً"],
      ["A fourth rule", "قاعدة رابعة"],
    ),
  ],
};
