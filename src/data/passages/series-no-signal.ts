import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fourth B1 series: "No Signal", seven episodes about a grandmother, a basket and fourteen days without phones (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s4 (gen.mjs).
 */

export const NO_SIGNAL_EPISODES: PassageSeed[] = [
  {
    slug: "the-basket",
    order: 34,
    level: "B1",
    tone: "funny",
    icon: "smartphone",
    title: "The Basket",
    titleAr: "السلّة",
    summary:
      "Grandma Joan comes to stay for two weeks. At her first dinner, nobody looks up from their phone, so she puts a basket on the table.",
    summaryAr:
      "تأتي الجدة جوان لتبقى أسبوعين. في أول عشاء لها، لا يرفع أحد رأسه عن هاتفه، فتضع سلّة على الطاولة.",
    cast: { Grandma: "autumn", Tyler: "russ", Ava: "zara", Dad: "david" },
    sections: [
      {
        title: "The First Dinner",
        titleAr: "العشاء الأول",
        lines: [
          {
            en: "Grandma Joan arrived in Kansas City on a Sunday, with one suitcase and a basket full of apples.",
            ar: "وصلت الجدة جوان إلى مدينة كانساس يوم أحد، ومعها حقيبة سفر واحدة وسلّة مليئة بالتفاح.",
          },
          {
            en: "She was seventy-four, and she was going to stay with her son's family for two weeks.",
            ar: "كانت في الرابعة والسبعين، وكانت ستبقى عند عائلة ابنها أسبوعين.",
          },
          {
            en: "That evening, the whole family sat down to dinner. Nobody said a word.",
            ar: "في ذلك المساء، جلست العائلة كلها للعشاء. لم يقل أحد كلمة.",
          },
          {
            en: "Dad was answering emails. Mom was checking orders for her online shop. Ava was taking a photo of her pasta.",
            ar: "كان الأب يردّ على رسائل البريد الإلكتروني. وكانت الأم تتفقّد طلبات متجرها الإلكتروني. وكانت آفا تلتقط صورة لمعكرونتها.",
          },
          {
            en: "Tyler, who was fourteen, was playing a game under the table and losing loudly.",
            ar: "وكان تايلر، وهو في الرابعة عشرة، يلعب لعبة تحت الطاولة ويخسر بصوت عالٍ.",
          },
          {
            who: "Grandma",
            en: "This is lovely. I'll just talk to the potatoes, then.",
            ar: "هذا جميل. سأتحدث إلى البطاطا إذن.",
          },
        ],
        question: {
          en: "What was Ava doing at dinner?",
          ar: "ماذا كانت آفا تفعل على العشاء؟",
          options: [
            { en: "Answering emails", ar: "تردّ على رسائل البريد" },
            { en: "Taking a photo of her food", ar: "تلتقط صورة لطعامها" },
            { en: "Playing a game", ar: "تلعب لعبة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Rule",
        titleAr: "القاعدة",
        lines: [
          {
            en: "Grandma took the apples out of her basket and put the empty basket in the middle of the table.",
            ar: "أخرجت الجدة التفاح من سلّتها ووضعت السلّة الفارغة في وسط الطاولة.",
          },
          {
            who: "Grandma",
            en: "Phones in the basket, please. All of them. For fourteen days.",
            ar: "الهواتف في السلّة من فضلكم. كلها. لمدة أربعة عشر يوماً.",
          },
          {
            who: "Ava",
            en: "Fourteen days? Grandma, that's illegal. I have two thousand followers.",
            ar: "أربعة عشر يوماً؟ جدتي، هذا غير قانوني. عندي ألفا متابع.",
          },
          {
            who: "Dad",
            en: "Mom, I'm sorry, but I need my phone for work. People call me all day.",
            ar: "أمي، أنا آسف، لكنني أحتاج هاتفي للعمل. الناس يتصلون بي طوال اليوم.",
          },
          {
            who: "Grandma",
            en: "Then they can call the house phone. You still have one, don't you?",
            ar: "إذن يمكنهم أن يتصلوا بهاتف البيت. ما زال عندكم واحد، أليس كذلك؟",
          },
          {
            en: "There was an old house phone in the kitchen, covered in dust. Nobody remembered the number.",
            ar: "كان في المطبخ هاتف بيت قديم، مغطّى بالغبار. لم يكن أحد يتذكّر الرقم.",
          },
        ],
        question: {
          en: "Where could people call Dad?",
          ar: "على أي هاتف يمكن للناس أن يتصلوا بالأب؟",
          options: [
            { en: "On the old house phone", ar: "على هاتف البيت القديم" },
            { en: "On Grandma's phone", ar: "على هاتف الجدة" },
            { en: "At the library", ar: "في المكتبة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Deal",
        titleAr: "الاتفاق",
        lines: [
          { who: "Tyler", en: "What do we get?", ar: "وماذا نحصل في المقابل؟" },
          {
            who: "Grandma",
            en: "If all four of you make it to day fourteen, I'll take the whole family to Hawaii.",
            ar: "إذا وصلتم أنتم الأربعة إلى اليوم الرابع عشر، سآخذ العائلة كلها إلى هاواي.",
          },
          {
            en: "For a moment, the only sound in the kitchen was the fridge.",
            ar: "للحظة، كان الصوت الوحيد في المطبخ صوت الثلاجة.",
          },
          {
            who: "Grandma",
            en: "But if one of you cheats, even once, nobody goes. Not even me.",
            ar: "لكن إذا غشّ واحد منكم، ولو مرة واحدة، لا يذهب أحد. ولا حتى أنا.",
          },
          {
            en: "Ava looked at Tyler. Tyler looked at Mom. Mom looked at the sea on the calendar on the wall.",
            ar: "نظرت آفا إلى تايلر. ونظر تايلر إلى الأم. ونظرت الأم إلى البحر في التقويم على الحائط.",
          },
          {
            en: "One by one, four phones went into the basket. Ava kissed hers goodbye.",
            ar: "واحداً بعد الآخر، دخلت أربعة هواتف إلى السلّة. ودّعت آفا هاتفها بقبلة.",
          },
        ],
        question: {
          en: "What happens if one person cheats?",
          ar: "ماذا يحدث إذا غشّ شخص واحد؟",
          options: [
            { en: "Only that person stays at home", ar: "يبقى ذلك الشخص وحده في البيت" },
            { en: "They wait two more weeks", ar: "ينتظرون أسبوعين آخرين" },
            { en: "Nobody goes to Hawaii", ar: "لا يذهب أحد إلى هاواي" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Two in the Morning",
        titleAr: "الثانية صباحاً",
        lines: [
          {
            en: "The first two days were terrible. Tyler walked from room to room like a ghost.",
            ar: "كان اليومان الأولان فظيعين. كان تايلر يتنقّل من غرفة إلى غرفة كالشبح.",
          },
          {
            en: "Dad kept touching his empty pocket. Mom wrote her orders in a paper notebook and complained about her handwriting.",
            ar: "ظلّ الأب يلمس جيبه الفارغ. وكانت الأم تكتب طلباتها في دفتر ورقي وتشتكي من خطّها.",
          },
          {
            en: "But on the second evening, they played cards for the first time in years, and Dad lost to everybody.",
            ar: "لكن في المساء الثاني، لعبوا الورق لأول مرة منذ سنوات، وخسر الأب أمام الجميع.",
          },
          {
            en: "That night, Grandma could not sleep. At two in the morning she went down for a glass of water.",
            ar: "في تلك الليلة، لم تستطع الجدة أن تنام. في الثانية صباحاً نزلت لتشرب كوب ماء.",
          },
          {
            en: "On her way back, she stopped outside Ava's room.",
            ar: "في طريق عودتها، توقّفت خارج غرفة آفا.",
          },
          {
            en: "Under the door, there was a thin blue light, and the soft sound of somebody typing.",
            ar: "تحت الباب، كان هناك ضوء أزرق رفيع، وصوت خافت لشخص يكتب على الشاشة.",
          },
        ],
        question: {
          en: "What did Grandma see under Ava's door?",
          ar: "ماذا رأت الجدة تحت باب آفا؟",
          options: [
            { en: "A note", ar: "ورقة" },
            { en: "A blue light", ar: "ضوءاً أزرق" },
            { en: "Ava's shoes", ar: "حذاء آفا" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why does the family agree to Grandma's rule?",
      ar: "لماذا توافق العائلة على قاعدة الجدة؟",
      options: [
        { en: "They all want the trip to Hawaii", ar: "كلهم يريدون الرحلة إلى هاواي" },
        { en: "Their phones are broken", ar: "هواتفهم معطّلة" },
        { en: "Dad's boss asks them to", ar: "مدير الأب يطلب منهم ذلك" },
      ],
      answer: 0,
    },
    words: [
      { word: "followers", sentence: "I have two thousand ___.", hintAr: "متابعون." },
      { word: "illegal", sentence: "Grandma, that's ___.", hintAr: "غير قانوني." },
      {
        word: "cheats",
        sentence: "But if one of you ___, even once, nobody goes.",
        hintAr: "يغشّ.",
      },
      {
        word: "loudly",
        sentence: "playing a game under the table and losing ___.",
        hintAr: "بصوت عالٍ.",
      },
      {
        word: "calendar",
        sentence: "Mom looked at the sea on the ___ on the wall.",
        hintAr: "تقويم.",
      },
    ],
  },
  {
    slug: "the-blue-light",
    order: 35,
    level: "B1",
    tone: "serious",
    icon: "heart",
    title: "The Blue Light",
    titleAr: "الضوء الأزرق",
    summary:
      "Ava has a second phone, and a reason Grandma didn't expect. Then the house phone rings for Dad.",
    summaryAr: "عند آفا هاتف ثانٍ، وسبب لم تتوقّعه الجدة. ثم يرنّ هاتف البيت من أجل الأب.",
    cast: { Grandma: "autumn", Ava: "zara", Dad: "david" },
    sections: [
      {
        title: "Caught",
        titleAr: "مكشوفة",
        lines: [
          {
            en: "Grandma knocked softly and opened the door. The blue light went out at once.",
            ar: "طرقت الجدة الباب بلطف وفتحته. انطفأ الضوء الأزرق فوراً.",
          },
          {
            who: "Grandma",
            en: "Ava, a phone doesn't stop being a phone because you hide it under a pillow.",
            ar: "آفا، الهاتف لا يتوقّف عن كونه هاتفاً لأنك خبّأتِه تحت الوسادة.",
          },
          {
            en: "Ava sat up, holding an old phone with a cracked screen. It was the one she had three years ago.",
            ar: "جلست آفا وهي تمسك هاتفاً قديماً بشاشة مشروخة. كان هاتفها من قبل ثلاث سنوات.",
          },
          {
            who: "Ava",
            en: "Please don't tell the others. I'm not on social media, I promise. Look.",
            ar: "أرجوكِ لا تخبري الآخرين. لستُ على مواقع التواصل، أعدك. انظري.",
          },
          {
            en: "On the screen there was only one conversation, with a girl called Maddie.",
            ar: "على الشاشة كانت هناك محادثة واحدة فقط، مع فتاة اسمها مادي.",
          },
          {
            en: 'The last message said: "Are you still awake? I can\'t stop thinking."',
            ar: 'كانت آخر رسالة تقول: "هل ما زلتِ مستيقظة؟ لا أستطيع التوقّف عن التفكير."',
          },
        ],
        question: {
          en: "What was Ava holding?",
          ar: "ماذا كانت آفا تمسك؟",
          options: [
            { en: "Her new phone from the basket", ar: "هاتفها الجديد من السلّة" },
            { en: "Tyler's game", ar: "لعبة تايلر" },
            { en: "An old phone with a cracked screen", ar: "هاتفاً قديماً بشاشة مشروخة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Maddie",
        titleAr: "مادي",
        lines: [
          {
            who: "Ava",
            en: "Maddie's parents are getting divorced. She's having a really hard time.",
            ar: "والدا مادي يتطلّقان. إنها تمرّ بوقت صعب جداً.",
          },
          {
            who: "Ava",
            en: "Every night she writes to me, and I answer. I can't just disappear for fourteen days.",
            ar: "كل ليلة تكتب لي، وأنا أردّ. لا أستطيع أن أختفي ببساطة أربعة عشر يوماً.",
          },
          {
            en: "Grandma sat down on the end of the bed. She was quiet for a long moment.",
            ar: "جلست الجدة على طرف السرير. بقيت صامتة لحظة طويلة.",
          },
          {
            who: "Grandma",
            en: "That isn't cheating, sweetheart. That's being a good friend.",
            ar: "هذا ليس غشّاً يا حبيبتي. هذا هو أن تكوني صديقة جيدة.",
          },
          {
            who: "Grandma",
            en: "But you're doing it at two in the morning, under a blanket, alone. That's a heavy thing to carry.",
            ar: "لكنك تفعلينه في الثانية صباحاً، تحت بطانية، وحدك. هذا حِمل ثقيل.",
          },
          {
            en: "Ava's eyes filled with tears. Nobody had said that to her before.",
            ar: "امتلأت عينا آفا بالدموع. لم يقل لها أحد ذلك من قبل.",
          },
        ],
        question: {
          en: "Why does Ava write to Maddie every night?",
          ar: "لماذا تكتب آفا إلى مادي كل ليلة؟",
          options: [
            { en: "Maddie's parents are getting divorced", ar: "والدا مادي يتطلّقان" },
            { en: "Maddie wants her followers", ar: "مادي تريد متابعيها" },
            { en: "They have homework together", ar: "عندهما واجبات معاً" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The Long Cord",
        titleAr: "السلك الطويل",
        lines: [
          {
            en: "The next morning, Grandma took the old house phone off the kitchen wall.",
            ar: "في الصباح التالي، نزعت الجدة هاتف البيت القديم عن حائط المطبخ.",
          },
          {
            en: "It had a long curly cord, and it reached all the way to the bottom of the stairs.",
            ar: "كان له سلك ملتفّ طويل، ويصل حتى أسفل الدرج.",
          },
          {
            who: "Grandma",
            en: "Give Maddie this number. She can call you here, any time before ten. Talk as long as you like.",
            ar: "أعطي مادي هذا الرقم. يمكنها أن تتصل بكِ هنا في أي وقت قبل العاشرة. تكلّما ما شئتما.",
          },
          {
            en: "So every evening, Ava sat on the bottom stair with the cord stretched across the hall.",
            ar: "فصارت آفا كل مساء تجلس على الدرجة السفلى والسلك ممدود عبر الممرّ.",
          },
          {
            en: "Everybody had to step over it. Tyler fell twice and called it a security system.",
            ar: "كان على الجميع أن يخطوا فوقه. وقع تايلر مرتين وسمّاه نظام حماية.",
          },
          {
            en: "Ava's old phone went into the basket. She didn't miss it as much as she expected.",
            ar: "دخل هاتف آفا القديم إلى السلّة. لم تشتق إليه بقدر ما توقّعت.",
          },
        ],
        question: {
          en: "Where did Ava talk to Maddie after that?",
          ar: "أين صارت آفا تتحدث إلى مادي بعد ذلك؟",
          options: [
            { en: "In her bedroom, under a blanket", ar: "في غرفة نومها، تحت بطانية" },
            {
              en: "On the bottom stair, on the house phone",
              ar: "على الدرجة السفلى، على هاتف البيت",
            },
            { en: "At Maddie's house", ar: "في بيت مادي" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "A Call for Dad",
        titleAr: "اتصال من أجل الأب",
        lines: [
          {
            en: "On day five, the house phone rang during dinner. Ava answered, because Ava always answered now.",
            ar: "في اليوم الخامس، رنّ هاتف البيت أثناء العشاء. أجابت آفا، لأن آفا صارت تجيب دائماً.",
          },
          {
            who: "Ava",
            en: "Dad, it's your boss. He sounds like a man who has called four times.",
            ar: "أبي، إنه مديرك. يبدو كرجل اتصل أربع مرات.",
          },
          {
            en: 'Dad listened for a long time, saying "Yes" and "Of course" and "No problem."',
            ar: 'استمع الأب وقتاً طويلاً، يقول "نعم" و"طبعاً" و"لا مشكلة".',
          },
          {
            who: "Dad",
            en: "I have to drive to St. Louis tomorrow. A big client, a big meeting.",
            ar: "عليّ أن أقود إلى سانت لويس غداً. عميل كبير، واجتماع كبير.",
          },
          {
            who: "Dad",
            en: "I've never been to their office. I'll need my phone for the map, Mom. Just for the drive.",
            ar: "لم أذهب إلى مكتبهم أبداً. سأحتاج هاتفي للخريطة يا أمي. فقط للطريق.",
          },
          {
            en: "Grandma got up, went to her suitcase and came back with something large, old and folded.",
            ar: "نهضت الجدة، وذهبت إلى حقيبتها، وعادت بشيء كبير وقديم ومطويّ.",
          },
        ],
        question: {
          en: "Why does Dad want his phone?",
          ar: "لماذا يريد الأب هاتفه؟",
          options: [
            { en: "To call his boss", ar: "ليتصل بمديره" },
            { en: "To take photos", ar: "ليلتقط صوراً" },
            { en: "To use the map on the drive", ar: "ليستعمل الخريطة في الطريق" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does Grandma think about Ava's secret?",
      ar: "ما رأي الجدة في سرّ آفا؟",
      options: [
        { en: "It is cheating, so there will be no trip", ar: "إنه غشّ، فلن تكون هناك رحلة" },
        {
          en: "It is kind, but Ava shouldn't carry it alone at night",
          ar: "إنه لطف، لكن على آفا ألّا تحمله وحدها في الليل",
        },
        { en: "It is not important", ar: "إنه ليس مهماً" },
      ],
      answer: 1,
    },
    words: [
      { word: "cracked", sentence: "holding an old phone with a ___ screen.", hintAr: "مشروخ." },
      { word: "divorced", sentence: "Maddie's parents are getting ___.", hintAr: "مطلَّقان." },
      { word: "cord", sentence: "It had a long curly ___", hintAr: "سلك." },
      { word: "stretched", sentence: "with the cord ___ across the hall.", hintAr: "ممدود." },
      { word: "client", sentence: "A big ___, a big meeting.", hintAr: "عميل." },
    ],
  },
  {
    slug: "the-paper-map",
    order: 36,
    level: "B1",
    tone: "funny",
    icon: "map",
    title: "The Paper Map",
    titleAr: "الخريطة الورقية",
    summary:
      "Dad drives to St. Louis with a map from 1998 and no phone. At home, Mom notices that Grandma can't find the sugar.",
    summaryAr:
      "يقود الأب إلى سانت لويس بخريطة من عام 1998 ومن دون هاتف. وفي البيت، تلاحظ الأم أن الجدة لا تجد السكر.",
    cast: { Grandma: "autumn", Dad: "david", Mom: "ash" },
    sections: [
      {
        title: "Since 1998",
        titleAr: "منذ 1998",
        lines: [
          {
            en: "It was a paper map of Missouri from 1998, as soft as cloth after years of folding.",
            ar: "كانت خريطة ورقية لولاية ميزوري من عام 1998، ناعمة كالقماش بعد سنوات من الطيّ.",
          },
          {
            who: "Grandma",
            en: "Your father and I crossed this country four times with this map. We only got lost when he refused to ask for help.",
            ar: "أبوك وأنا عبرنا هذا البلد أربع مرات بهذه الخريطة. لم نضِع إلا عندما رفض أن يطلب المساعدة.",
          },
          {
            who: "Dad",
            en: "Mom, they've built a lot of new roads since 1998.",
            ar: "أمي، بنوا طرقاً جديدة كثيرة منذ 1998.",
          },
          {
            who: "Grandma",
            en: "Then you'll discover them. That's what roads are for.",
            ar: "إذن ستكتشفها. لهذا وُجدت الطرق.",
          },
          {
            en: "At six the next morning, Dad left with the map on the passenger seat and a list of directions he had written by hand.",
            ar: "في السادسة من صباح اليوم التالي، غادر الأب والخريطة على المقعد المجاور وقائمة إرشادات كتبها بيده.",
          },
          { who: "Mom", en: "He'll be in Nebraska by lunch.", ar: "سيكون في نبراسكا قبل الغداء." },
        ],
        question: {
          en: "How old is Grandma's map?",
          ar: "كم عمر خريطة الجدة؟",
          options: [
            { en: "It is from 1998", ar: "إنها من عام 1998" },
            { en: "It is brand new", ar: "إنها جديدة تماماً" },
            { en: "It is from last year", ar: "إنها من السنة الماضية" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "Corn",
        titleAr: "الذرة",
        lines: [
          {
            en: "For two hours everything went well. Then a road was closed, and a detour sent him onto a narrow road between endless fields of corn.",
            ar: "لمدة ساعتين سار كل شيء على ما يرام. ثم أُغلق طريق، وأخذته تحويلة إلى طريق ضيق بين حقول ذرة لا نهاية لها.",
          },
          {
            en: "The map had never heard of the detour. After forty minutes, Dad stopped at a tiny gas station.",
            ar: "لم تكن الخريطة قد سمعت بالتحويلة قط. بعد أربعين دقيقة، توقّف الأب عند محطة وقود صغيرة جداً.",
          },
          {
            en: "An old farmer was buying coffee there. He studied the map, laughed, and drew a new road on it with a pen.",
            ar: "كان مزارع عجوز يشتري القهوة هناك. تفحّص الخريطة، وضحك، ورسم عليها طريقاً جديداً بقلم.",
          },
          {
            en: '"Follow the water tower, then turn left at the church with the green roof," he said.',
            ar: 'قال: "اتبع برج الماء، ثم انعطف يساراً عند الكنيسة ذات السقف الأخضر."',
          },
          {
            en: "Dad arrived at the client's office twenty minutes late, sweating, with dust from the corn fields on his shoes.",
            ar: "وصل الأب إلى مكتب العميل متأخراً عشرين دقيقة، يتصبّب عرقاً، وعلى حذائه غبار حقول الذرة.",
          },
          {
            en: "Everyone else at the meeting had a laptop. Dad had a folder of printed pages and his notes in pen.",
            ar: "كان مع كل الآخرين في الاجتماع حاسوب محمول. أما الأب فكان معه ملف أوراق مطبوعة وملاحظاته بالقلم.",
          },
        ],
        question: {
          en: "Who helped Dad find the way?",
          ar: "من ساعد الأب على إيجاد الطريق؟",
          options: [
            { en: "A police officer", ar: "ضابط شرطة" },
            { en: "His boss on the phone", ar: "مديره على الهاتف" },
            { en: "An old farmer", ar: "مزارع عجوز" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Page Six",
        titleAr: "الصفحة السادسة",
        lines: [
          {
            en: "The client, Mrs. Hayes, was not impressed. She looked at his dusty shoes and then at her watch.",
            ar: "لم تكن العميلة، السيدة هايز، معجبة. نظرت إلى حذائه المغبرّ ثم إلى ساعتها.",
          },
          {
            en: "Halfway through the meeting, the office wifi died, and every laptop in the room became a very expensive mirror.",
            ar: "في منتصف الاجتماع، انقطع الإنترنت اللاسلكي في المكتب، وصار كل حاسوب في الغرفة مرآة غالية جداً.",
          },
          {
            en: "Everybody waited and sighed. Dad simply opened his folder and kept going.",
            ar: "انتظر الجميع وتنهّدوا. أما الأب فقد فتح ملفه ببساطة وتابع.",
          },
          {
            who: "Dad",
            en: "Mrs. Hayes, I can show you page six, if you like. It doesn't need wifi.",
            ar: "سيدة هايز، أستطيع أن أريكِ الصفحة السادسة إن أردتِ. إنها لا تحتاج إلى الإنترنت.",
          },
          {
            en: "He had prepared every number on paper the night before, mostly because there had been nothing else to do.",
            ar: "كان قد جهّز كل رقم على الورق في الليلة السابقة، غالباً لأنه لم يكن هناك شيء آخر يفعله.",
          },
          {
            en: "Mrs. Hayes laughed for the first time and signed the contract before lunch.",
            ar: "ضحكت السيدة هايز لأول مرة ووقّعت العقد قبل الغداء.",
          },
        ],
        question: {
          en: "Why could Dad keep going when the wifi died?",
          ar: "لماذا استطاع الأب أن يتابع عندما انقطع الإنترنت؟",
          options: [
            { en: "He used Mrs. Hayes's phone", ar: "استعمل هاتف السيدة هايز" },
            { en: "Everything was ready on paper", ar: "كان كل شيء جاهزاً على الورق" },
            { en: "He remembered all the numbers", ar: "تذكّر كل الأرقام" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Brighter Bulbs",
        titleAr: "مصابيح أقوى",
        lines: [
          {
            en: "At home, Mom had started writing a short note by hand in every package, and her customers loved it.",
            ar: "في البيت، كانت الأم قد بدأت تكتب ملاحظة قصيرة بخط يدها في كل طرد، وأحبّ زبائنها ذلك.",
          },
          {
            en: "But that week she noticed other things. Grandma read the newspaper with her nose almost touching the page.",
            ar: "لكنها لاحظت أشياء أخرى ذلك الأسبوع. كانت الجدة تقرأ الجريدة وأنفها يكاد يلمس الصفحة.",
          },
          {
            en: "She put salt in her coffee instead of sugar, and she walked straight into a cupboard door that was open.",
            ar: "وضعت الملح في قهوتها بدلاً من السكر، ومشت مباشرة نحو باب خزانة كان مفتوحاً.",
          },
          {
            who: "Mom",
            en: "Joan, are your glasses okay? Maybe it's time for new ones.",
            ar: "جوان، هل نظارتك بخير؟ ربما حان وقت نظارة جديدة.",
          },
          {
            who: "Grandma",
            en: "My glasses are fine, dear. Your kitchen is too dark. Buy some brighter bulbs.",
            ar: "نظارتي بخير يا عزيزتي. مطبخك مظلم جداً. اشتري مصابيح أقوى.",
          },
          {
            en: "That night, Tyler looked out of his window and saw Grandma in the garden, next to a long black tube on three legs.",
            ar: "في تلك الليلة، نظر تايلر من نافذته فرأى الجدة في الحديقة، بجانب أنبوب أسود طويل على ثلاث أرجل.",
          },
        ],
        question: {
          en: "What did Mom notice about Grandma?",
          ar: "ماذا لاحظت الأم عن الجدة؟",
          options: [
            { en: "She had problems seeing things", ar: "كانت عندها مشاكل في رؤية الأشياء" },
            { en: "She was always hungry", ar: "كانت جائعة دائماً" },
            { en: "She was using a phone", ar: "كانت تستعمل هاتفاً" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What did Dad learn on his trip?",
      ar: "ماذا تعلّم الأب في رحلته؟",
      options: [
        {
          en: "Paper maps are always better than phones",
          ar: "الخرائط الورقية أفضل دائماً من الهواتف",
        },
        { en: "Clients don't like printed pages", ar: "العملاء لا يحبون الأوراق المطبوعة" },
        { en: "He could do well without his phone", ar: "كان يستطيع أن ينجح من دون هاتفه" },
      ],
      answer: 2,
    },
    words: [
      {
        word: "refused",
        sentence: "We only got lost when he ___ to ask for help.",
        hintAr: "رفض.",
      },
      { word: "detour", sentence: "a ___ sent him onto a narrow road", hintAr: "تحويلة." },
      { word: "farmer", sentence: "An old ___ was buying coffee there.", hintAr: "مزارع." },
      {
        word: "mirror",
        sentence: "every laptop in the room became a very expensive ___.",
        hintAr: "مرآة.",
      },
      { word: "bulbs", sentence: "Buy some brighter ___.", hintAr: "مصابيح." },
    ],
  },
  {
    slug: "the-telescope",
    order: 37,
    level: "B1",
    tone: "inspiring",
    icon: "sun",
    title: "The Telescope",
    titleAr: "التلسكوب",
    summary:
      "Every night at ten, Grandma teaches Tyler the names of the stars. Then comes the night of the meteor shower, and an empty bed.",
    summaryAr:
      "كل ليلة في العاشرة، تعلّم الجدة تايلر أسماء النجوم. ثم تأتي ليلة زخّة الشهب، ومعها سرير فارغ.",
    cast: { Tyler: "russ", Grandma: "autumn", Mom: "ash", Dad: "david" },
    sections: [
      {
        title: "The Moon",
        titleAr: "القمر",
        lines: [
          {
            who: "Tyler",
            en: "Grandma? It's eleven o'clock. What is that thing?",
            ar: "جدتي؟ الساعة الحادية عشرة. ما هذا الشيء؟",
          },
          {
            who: "Grandma",
            en: "Your grandfather's telescope. He bought it the year you were born. Come and look.",
            ar: "تلسكوب جدّك. اشتراه في السنة التي وُلدتَ فيها. تعال وانظر.",
          },
          {
            en: "Tyler looked through the small glass at the end and saw only black. Then Grandma moved the tube an inch.",
            ar: "نظر تايلر عبر الزجاجة الصغيرة في الطرف فلم يرَ إلا السواد. ثم حرّكت الجدة الأنبوب قليلاً.",
          },
          {
            en: "Suddenly the moon filled the glass. It was enormous, grey and covered in holes, and it looked close enough to touch.",
            ar: "فجأة ملأ القمر الزجاجة. كان ضخماً ورمادياً ومليئاً بالحفر، وبدا قريباً حتى يكاد يُلمس.",
          },
          {
            who: "Tyler",
            en: "Whoa. Okay. That's better than my game.",
            ar: "واو. حسناً. هذا أفضل من لعبتي.",
          },
          {
            who: "Grandma",
            en: "Don't tell your game. It'll be jealous.",
            ar: "لا تخبر لعبتك. ستغار.",
          },
        ],
        question: {
          en: "What did Tyler see through the telescope?",
          ar: "ماذا رأى تايلر عبر التلسكوب؟",
          options: [
            { en: "A plane", ar: "طائرة" },
            { en: "The moon", ar: "القمر" },
            { en: "His house", ar: "بيته" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Every Night at Ten",
        titleAr: "كل ليلة في العاشرة",
        lines: [
          {
            en: "After that, Tyler went into the garden every night at ten, and Grandma taught him the names of the stars.",
            ar: "بعد ذلك، صار تايلر يخرج إلى الحديقة كل ليلة في العاشرة، وكانت الجدة تعلّمه أسماء النجوم.",
          },
          {
            en: "She knew them all: which ones were really planets, and how sailors once used them to find their way home.",
            ar: "كانت تعرفها كلها: أيّها في الحقيقة كواكب، وكيف كان البحّارة يستعملونها قديماً ليجدوا طريقهم إلى البيت.",
          },
          {
            en: "Tyler drew them in a notebook, because he had no phone to take pictures.",
            ar: "رسمها تايلر في دفتر، لأنه لم يكن معه هاتف ليلتقط الصور.",
          },
          {
            en: "On the seventh night he noticed something strange. Grandma pointed the telescope and named every star, but she almost never looked through it.",
            ar: "في الليلة السابعة لاحظ شيئاً غريباً. كانت الجدة توجّه التلسكوب وتسمّي كل نجمة، لكنها تقريباً لم تكن تنظر عبره أبداً.",
          },
          {
            who: "Tyler",
            en: "Don't you want to look, Grandma?",
            ar: "ألا تريدين أن تنظري يا جدتي؟",
          },
          {
            who: "Grandma",
            en: "I've seen them all, honey. Fifty years with your grandpa. I know where they live.",
            ar: "رأيتها كلها يا حبيبي. خمسون سنة مع جدّك. أعرف أين تسكن.",
          },
        ],
        question: {
          en: "What was strange about Grandma?",
          ar: "ما الغريب في الجدة؟",
          options: [
            { en: "She didn't know the names of the stars", ar: "لم تكن تعرف أسماء النجوم" },
            { en: "She only came out on Fridays", ar: "كانت تخرج أيام الجمعة فقط" },
            {
              en: "She almost never looked through the telescope",
              ar: "تقريباً لم تكن تنظر عبر التلسكوب أبداً",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Clear Lake",
        titleAr: "البحيرة الصافية",
        lines: [
          {
            who: "Grandma",
            en: "On Friday night there's a meteor shower. Fifty shooting stars an hour, if the sky is dark enough.",
            ar: "ليلة الجمعة هناك زخّة شهب. خمسون شهاباً في الساعة، إذا كانت السماء مظلمة بما يكفي.",
          },
          { who: "Tyler", en: "Can we watch it together?", ar: "هل يمكن أن نشاهدها معاً؟" },
          {
            who: "Grandma",
            en: "The best place is Clear Lake, far from the city lights. But that's too far, and it's too late for an old woman.",
            ar: "أفضل مكان هو البحيرة الصافية، بعيداً عن أضواء المدينة. لكنها بعيدة جداً، والوقت متأخر جداً على امرأة عجوز.",
          },
          {
            en: "On Friday, Grandma went to bed early. She said she had a headache.",
            ar: "يوم الجمعة، ذهبت الجدة إلى السرير مبكراً. قالت إن عندها صداعاً.",
          },
          {
            en: "Tyler sat in the garden for an hour. The city was too bright, and he saw only two meteors.",
            ar: "جلس تايلر في الحديقة ساعة. كانت المدينة مضيئة جداً، ولم يرَ إلا شهابين.",
          },
          {
            en: "Then he went upstairs. At least, that's what everybody thought.",
            ar: "ثم صعد إلى الطابق العلوي. أو هذا على الأقل ما ظنّه الجميع.",
          },
        ],
        question: {
          en: "Where is the best place to watch the meteors?",
          ar: "ما أفضل مكان لمشاهدة الشهب؟",
          options: [
            { en: "Clear Lake", ar: "البحيرة الصافية" },
            { en: "The garden", ar: "الحديقة" },
            { en: "The roof of the house", ar: "سطح البيت" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "An Empty Bed",
        titleAr: "سرير فارغ",
        lines: [
          {
            en: "At one in the morning, Mom got up for a glass of water and passed Tyler's room. The door was open.",
            ar: "في الواحدة صباحاً، نهضت الأم لتشرب كوب ماء ومرّت بغرفة تايلر. كان الباب مفتوحاً.",
          },
          {
            en: "His bed was empty. His bike was gone from the garage, and so was Grandpa's telescope.",
            ar: "كان سريره فارغاً. ودرّاجته لم تكن في المرآب، ولا تلسكوب الجد.",
          },
          {
            who: "Mom",
            en: "Greg! Greg, wake up! Tyler's gone!",
            ar: "غريغ! غريغ، استيقظ! تايلر ليس هنا!",
          },
          {
            who: "Dad",
            en: "Okay, okay. Call him. Call his phone, now!",
            ar: "حسناً، حسناً. اتصلي به. اتصلي بهاتفه، الآن!",
          },
          {
            en: "Then they both looked at the kitchen table. Tyler's phone was in the basket, next to everybody else's.",
            ar: "ثم نظرا كلاهما إلى طاولة المطبخ. كان هاتف تايلر في السلّة، بجانب هواتف الجميع.",
          },
          {
            en: "For the first time in fourteen years, they had absolutely no way to reach their son.",
            ar: "لأول مرة منذ أربعة عشر عاماً، لم تكن لديهما أي وسيلة على الإطلاق للوصول إلى ابنهما.",
          },
        ],
        question: {
          en: "Why couldn't Mom and Dad call Tyler?",
          ar: "لماذا لم يستطع الأب والأم أن يتصلا بتايلر؟",
          options: [
            { en: "The house phone was broken", ar: "كان هاتف البيت معطّلاً" },
            { en: "His phone was in the basket", ar: "كان هاتفه في السلّة" },
            { en: "They didn't know his number", ar: "لم يعرفا رقمه" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Where do you think Tyler went?",
      ar: "إلى أين تظن أن تايلر ذهب؟",
      options: [
        { en: "To Clear Lake to see the meteors", ar: "إلى البحيرة الصافية ليرى الشهب" },
        { en: "To a friend's house to play games", ar: "إلى بيت صديق ليلعب" },
        { en: "To the city to buy a new phone", ar: "إلى المدينة ليشتري هاتفاً جديداً" },
      ],
      answer: 0,
    },
    words: [
      { word: "planets", sentence: "which ones were really ___", hintAr: "كواكب." },
      { word: "jealous", sentence: "It'll be ___.", hintAr: "غيور." },
      {
        word: "sailors",
        sentence: "how ___ once used them to find their way home",
        hintAr: "البحّارة.",
      },
      { word: "headache", sentence: "She said she had a ___.", hintAr: "صداع." },
      {
        word: "absolutely",
        sentence: "they had ___ no way to reach their son.",
        hintAr: "على الإطلاق.",
      },
    ],
  },
  {
    slug: "nobody-can-call",
    order: 38,
    level: "B1",
    tone: "serious",
    icon: "map",
    title: "Nobody Can Call",
    titleAr: "لا أحد يستطيع الاتصال",
    summary:
      "One in the morning. Tyler is gone, and there's no phone to call. Grandma knows where he went, and Ava knows a number by heart.",
    summaryAr:
      "الواحدة صباحاً. تايلر ليس هنا، ولا هاتف للاتصال به. الجدة تعرف إلى أين ذهب، وآفا تحفظ رقماً عن ظهر قلب.",
    cast: { Grandma: "autumn", Ava: "zara", Tyler: "russ", Mom: "ash", Dad: "david" },
    sections: [
      {
        title: "The Search",
        titleAr: "البحث",
        lines: [
          {
            en: "Dad drove to Tyler's school, then to the park, then to the supermarket that was open all night.",
            ar: "قاد الأب إلى مدرسة تايلر، ثم إلى الحديقة العامة، ثم إلى السوبرماركت المفتوح طوال الليل.",
          },
          {
            en: "Mom ran down the street in her bathrobe and rang the doorbells of all of Tyler's friends.",
            ar: "ركضت الأم في الشارع بروب الحمّام ودقّت أجراس أبواب كل أصدقاء تايلر.",
          },
          {
            en: "Ava stayed by the house phone, holding the curly cord with both hands, in case Tyler called.",
            ar: "بقيت آفا قرب هاتف البيت، تمسك السلك الملتفّ بكلتا يديها، تحسّباً لاتصال تايلر.",
          },
          {
            en: "Grandma came down the stairs very slowly, one hand on the wall.",
            ar: "نزلت الجدة الدرج ببطء شديد، ويدها على الحائط.",
          },
          {
            who: "Grandma",
            en: "This is my fault. I told him about the meteor shower. He's gone to Clear Lake.",
            ar: "هذا ذنبي. أخبرته عن زخّة الشهب. لقد ذهب إلى البحيرة الصافية.",
          },
          {
            who: "Ava",
            en: "Clear Lake? That's twelve miles, Grandma. On a bike. In the dark.",
            ar: "البحيرة الصافية؟ هذه اثنا عشر ميلاً يا جدتي. على درّاجة. في الظلام.",
          },
        ],
        question: {
          en: "What did Ava do during the search?",
          ar: "ماذا فعلت آفا أثناء البحث؟",
          options: [
            { en: "She drove to the school", ar: "قادت إلى المدرسة" },
            { en: "She waited by the house phone", ar: "انتظرت قرب هاتف البيت" },
            { en: "She went to Clear Lake", ar: "ذهبت إلى البحيرة الصافية" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "A Number by Heart",
        titleAr: "رقم عن ظهر قلب",
        lines: [
          {
            en: "But Mom and Dad were out in the streets, and there was no way to tell them. Ava felt the whole world go silent.",
            ar: "لكن الأم والأب كانا في الشوارع، ولم تكن هناك طريقة لإخبارهما. شعرت آفا بأن العالم كله صمت.",
          },
          {
            en: "Then she picked up the house phone and dialed the only number everyone knows by heart.",
            ar: "ثم رفعت سمّاعة هاتف البيت وطلبت الرقم الوحيد الذي يحفظه الجميع عن ظهر قلب.",
          },
          {
            who: "Ava",
            en: "Hello? My brother is missing. He's fourteen, he's on a bike, and I think he's going to Clear Lake.",
            ar: "ألو؟ أخي مفقود. عمره أربعة عشر عاماً، وهو على درّاجة، وأظن أنه ذاهب إلى البحيرة الصافية.",
          },
          {
            en: "The officer asked a lot of questions, and Ava answered every one of them, calm and clear.",
            ar: "طرح الضابط أسئلة كثيرة، وأجابت آفا عن كل واحد منها، بهدوء ووضوح.",
          },
          {
            en: "Grandma watched her granddaughter from the kitchen door and thought, she's going to be all right, that one.",
            ar: "راقبت الجدة حفيدتها من باب المطبخ وفكّرت: هذه الفتاة ستكون بخير.",
          },
          {
            en: "At two o'clock, Mom and Dad came home without Tyler. Ten minutes later, the house phone rang.",
            ar: "في الساعة الثانية، عاد الأب والأم إلى البيت من دون تايلر. وبعد عشر دقائق، رنّ هاتف البيت.",
          },
        ],
        question: {
          en: "Who did Ava call?",
          ar: "بمن اتصلت آفا؟",
          options: [
            { en: "The police", ar: "بالشرطة" },
            { en: "Maddie", ar: "بمادي" },
            { en: "Tyler's school", ar: "بمدرسة تايلر" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Pier",
        titleAr: "رصيف الصيد",
        lines: [
          {
            en: "Ava answered on the first ring. She listened, began to cry, and then laughed.",
            ar: "أجابت آفا من الرنّة الأولى. استمعت، ثم بدأت تبكي، ثم ضحكت.",
          },
          {
            en: "It was a park ranger from Clear Lake. He had found a boy with a flat tire and an old telescope on the fishing pier.",
            ar: "كان حارس غابات من البحيرة الصافية. وجد صبياً معه إطار مثقوب وتلسكوب قديم على رصيف الصيد.",
          },
          {
            en: "The whole family drove to the lake. Grandma came too, wrapped in a quilt in the back seat.",
            ar: "قادت العائلة كلها إلى البحيرة. وجاءت الجدة أيضاً، ملفوفة بلحاف في المقعد الخلفي.",
          },
          {
            en: "Tyler was sitting at the end of the pier with the ranger, drinking hot chocolate. He looked small, cold and extremely happy.",
            ar: "كان تايلر يجلس في آخر الرصيف مع الحارس، يشرب الشوكولاتة الساخنة. بدا صغيراً وبارداً وسعيداً للغاية.",
          },
          {
            who: "Tyler",
            en: "Mom! Dad! I saw thirty-one! I counted every one!",
            ar: "أمي! أبي! رأيتُ واحداً وثلاثين! عددتُها كلها!",
          },
          {
            who: "Mom",
            en: "You scared us to death, Tyler. To death.",
            ar: "أرعبتنا حتى الموت يا تايلر. حتى الموت.",
          },
        ],
        question: {
          en: "Where did the ranger find Tyler?",
          ar: "أين وجد الحارس تايلر؟",
          options: [
            { en: "At a gas station", ar: "في محطة وقود" },
            { en: "In the forest", ar: "في الغابة" },
            { en: "On the fishing pier", ar: "على رصيف الصيد" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "For Grandma",
        titleAr: "من أجل الجدة",
        lines: [
          {
            who: "Dad",
            en: "Why, Tyler? Why didn't you tell anybody?",
            ar: "لماذا يا تايلر؟ لماذا لم تخبر أحداً؟",
          },
          {
            who: "Tyler",
            en: "Because you'd say no. And I didn't go for me. I went for Grandma.",
            ar: "لأنك كنتَ ستقول لا. ولم أذهب من أجلي. ذهبتُ من أجل جدتي.",
          },
          {
            who: "Tyler",
            en: "She can't see the stars anymore. She told me on Tuesday. That's why she never looks through the telescope.",
            ar: "لم تعد تستطيع أن ترى النجوم. أخبرتني يوم الثلاثاء. لهذا لا تنظر أبداً عبر التلسكوب.",
          },
          {
            who: "Tyler",
            en: "So I wanted to see them all, and then tell her exactly what they looked like.",
            ar: "فأردتُ أن أراها كلها، ثم أخبرها بالضبط كيف كانت تبدو.",
          },
          {
            en: "Mom and Dad turned around slowly. Grandma was standing by the car with the quilt around her shoulders.",
            ar: "استدار الأب والأم ببطء. كانت الجدة واقفة قرب السيارة واللحاف على كتفيها.",
          },
          {
            who: "Grandma",
            en: "Well. I was planning to tell you on day fourteen.",
            ar: "حسناً. كنتُ أنوي أن أخبركم في اليوم الرابع عشر.",
          },
        ],
        question: {
          en: "Why did Tyler go to the lake?",
          ar: "لماذا ذهب تايلر إلى البحيرة؟",
          options: [
            { en: "He wanted to run away from home", ar: "أراد أن يهرب من البيت" },
            {
              en: "He wanted to see the stars and describe them to Grandma",
              ar: "أراد أن يرى النجوم ويصفها لجدته",
            },
            { en: "He wanted to find a phone", ar: "أراد أن يجد هاتفاً" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the family learn at the lake?",
      ar: "ماذا تعرف العائلة عند البحيرة؟",
      options: [
        { en: "Tyler wants a new telescope", ar: "تايلر يريد تلسكوباً جديداً" },
        { en: "Ava broke the rule", ar: "آفا كسرت القاعدة" },
        { en: "Grandma is losing her sight", ar: "الجدة تفقد بصرها" },
      ],
      answer: 2,
    },
    words: [
      { word: "bathrobe", sentence: "Mom ran down the street in her ___", hintAr: "روب الحمّام." },
      {
        word: "doorbells",
        sentence: "rang the ___ of all of Tyler's friends.",
        hintAr: "أجراس الأبواب.",
      },
      { word: "calm", sentence: "Ava answered every one of them, ___ and clear.", hintAr: "هادئ." },
      { word: "ranger", sentence: "It was a park ___ from Clear Lake.", hintAr: "حارس غابات." },
      {
        word: "pier",
        sentence: "Tyler was sitting at the end of the ___ with the ranger",
        hintAr: "رصيف بحري.",
      },
    ],
  },
  {
    slug: "the-tops-of-your-heads",
    order: 39,
    level: "B1",
    tone: "serious",
    icon: "heart",
    title: "The Tops of Your Heads",
    titleAr: "قمم رؤوسكم",
    summary:
      "On the drive home, Grandma tells the truth about her eyes. The next morning, everybody else tells the truth too.",
    summaryAr:
      "في طريق العودة، تقول الجدة الحقيقة عن عينيها. وفي الصباح التالي، يقول الجميع الحقيقة أيضاً.",
    cast: { Dad: "david", Grandma: "autumn", Mom: "ash", Ava: "zara", Tyler: "russ" },
    sections: [
      {
        title: "The Drive Home",
        titleAr: "طريق العودة",
        lines: [
          {
            who: "Dad",
            en: "How long, Mom? How long have you known?",
            ar: "منذ متى يا أمي؟ منذ متى تعرفين؟",
          },
          {
            who: "Grandma",
            en: "Two years. The edges are still fine, but the middle of everything is going grey, like a thumb on a camera.",
            ar: "منذ سنتين. الأطراف ما زالت بخير، لكن وسط كل شيء صار رمادياً، كإصبع على عدسة كاميرا.",
          },
          {
            who: "Grandma",
            en: "The doctor says that in a year or two, faces will be just a blur to me.",
            ar: "يقول الطبيب إنه بعد سنة أو سنتين، ستصبح الوجوه مجرد ضباب بالنسبة إليّ.",
          },
          {
            who: "Dad",
            en: "Why didn't you tell me? I'm your son.",
            ar: "لماذا لم تخبريني؟ أنا ابنك.",
          },
          {
            who: "Grandma",
            en: "Because you would look at me exactly the way you're looking at me now.",
            ar: "لأنك كنتَ ستنظر إليّ بالطريقة نفسها التي تنظر بها إليّ الآن.",
          },
          {
            en: "Nobody spoke for the rest of the drive. In the back seat, Tyler held her hand the whole way.",
            ar: "لم يتكلم أحد طوال بقية الطريق. وفي المقعد الخلفي، أمسك تايلر يدها طوال الطريق.",
          },
        ],
        question: {
          en: "What does the doctor say will happen?",
          ar: "ماذا يقول الطبيب إنه سيحدث؟",
          options: [
            { en: "Faces will become a blur for Grandma", ar: "ستصبح الوجوه ضبابية بالنسبة للجدة" },
            { en: "Grandma will need a new telescope", ar: "ستحتاج الجدة تلسكوباً جديداً" },
            { en: "Grandma's eyes will get better", ar: "ستتحسّن عينا الجدة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Basket Again",
        titleAr: "السلّة مرة أخرى",
        lines: [
          {
            en: "The next morning, everybody came to breakfast early. Nobody had really slept.",
            ar: "في الصباح التالي، جاء الجميع إلى الفطور مبكراً. لم ينم أحد حقاً.",
          },
          {
            who: "Grandma",
            en: "When I visited you before, I wanted to look at your faces while I still could.",
            ar: "عندما كنتُ أزوركم من قبل، كنتُ أريد أن أنظر إلى وجوهكم ما دمتُ أستطيع.",
          },
          {
            who: "Grandma",
            en: "But for two years, all I saw were the tops of your heads. Four heads, bent over four little screens.",
            ar: "لكن لمدة سنتين، كل ما رأيته كان قمم رؤوسكم. أربعة رؤوس منحنية فوق أربع شاشات صغيرة.",
          },
          {
            who: "Grandma",
            en: "That's why I brought the basket. Hawaii was only the bait.",
            ar: "لهذا أحضرتُ السلّة. هاواي كانت مجرد طُعم.",
          },
          {
            en: "Ava put down her spoon. Dad stared at the table. Mom wiped her eyes with a napkin and didn't pretend it was the onions.",
            ar: "وضعت آفا ملعقتها. وحدّق الأب في الطاولة. ومسحت الأم عينيها بمنديل ولم تدّعِ أن السبب هو البصل.",
          },
          { who: "Mom", en: "Joan, we're so sorry.", ar: "جوان، نحن آسفون جداً." },
        ],
        question: {
          en: "Why did Grandma really bring the basket?",
          ar: "لماذا أحضرت الجدة السلّة في الحقيقة؟",
          options: [
            { en: "She wanted to go to Hawaii", ar: "أرادت أن تذهب إلى هاواي" },
            { en: "She hates phones", ar: "تكره الهواتف" },
            {
              en: "She wanted to see their faces, not their phones",
              ar: "أرادت أن ترى وجوههم، لا هواتفهم",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Confessions",
        titleAr: "اعترافات",
        lines: [
          {
            who: "Dad",
            en: "Mom, I have to confess something. In St. Louis, I checked my email on the hotel computer. Twice.",
            ar: "أمي، عليّ أن أعترف بشيء. في سانت لويس، تفقّدتُ بريدي على حاسوب الفندق. مرتين.",
          },
          {
            who: "Mom",
            en: "I logged in to my shop on a computer at the library on Wednesday. For forty minutes.",
            ar: "دخلتُ إلى متجري من حاسوب في المكتبة يوم الأربعاء. لمدة أربعين دقيقة.",
          },
          {
            who: "Ava",
            en: "I borrowed Maddie's phone at school to check my followers. Just once. Okay, three times.",
            ar: "استعرتُ هاتف مادي في المدرسة لأتفقّد متابعيّ. مرة واحدة فقط. حسناً، ثلاث مرات.",
          },
          {
            en: "They all turned to look at Tyler. He was the only one who had never touched a screen in thirteen days.",
            ar: "التفتوا جميعاً لينظروا إلى تايلر. كان الوحيد الذي لم يلمس شاشة طوال ثلاثة عشر يوماً.",
          },
          {
            who: "Tyler",
            en: "Don't look at me. I only broke the rule about not disappearing in the middle of the night.",
            ar: "لا تنظروا إليّ. أنا كسرتُ فقط القاعدة التي تقول لا تختفِ في منتصف الليل.",
          },
          {
            en: "So the rule was broken three times over. Nobody was going to Hawaii.",
            ar: "إذن كُسرت القاعدة ثلاث مرات. لن يذهب أحد إلى هاواي.",
          },
        ],
        question: {
          en: "Who never used a screen in thirteen days?",
          ar: "من لم يستعمل شاشة طوال ثلاثة عشر يوماً؟",
          options: [
            { en: "Ava", ar: "آفا" },
            { en: "Tyler", ar: "تايلر" },
            { en: "Dad", ar: "الأب" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Grandma Too",
        titleAr: "والجدة أيضاً",
        lines: [
          {
            who: "Grandma",
            en: "Well, if we're all confessing, I cheated too. Every Monday I took my phone out of the basket to call my eye doctor.",
            ar: "حسناً، ما دمنا جميعاً نعترف، فقد غششتُ أنا أيضاً. كل يوم اثنين كنتُ آخذ هاتفي من السلّة لأتصل بطبيب عيوني.",
          },
          {
            en: "For a second there was silence. Then Tyler laughed, and then everybody laughed, too loudly, the way people laugh after crying.",
            ar: "للحظة ساد الصمت. ثم ضحك تايلر، ثم ضحك الجميع، بصوت عالٍ جداً، كما يضحك الناس بعد البكاء.",
          },
          { who: "Tyler", en: "So we all lost. Even Grandma.", ar: "إذن خسرنا كلنا. حتى جدتي." },
          {
            en: "Ava looked at the calendar with the picture of the sea. Then she looked at Grandma's face for a long time, the way you look at something you want to remember.",
            ar: "نظرت آفا إلى التقويم الذي عليه صورة البحر. ثم نظرت إلى وجه جدتها وقتاً طويلاً، كما تنظر إلى شيء تريد أن تتذكّره.",
          },
          {
            who: "Ava",
            en: "No. We still have one day left. And I have an idea.",
            ar: "لا. ما زال عندنا يوم واحد. وعندي فكرة.",
          },
          {
            en: "She stood up, took Tyler by the arm and pulled him out to the garage.",
            ar: "نهضت، وأمسكت تايلر من ذراعه وسحبته إلى المرآب.",
          },
        ],
        question: {
          en: "Why did Grandma take her phone out of the basket?",
          ar: "لماذا أخذت الجدة هاتفها من السلّة؟",
          options: [
            { en: "To call her eye doctor", ar: "لتتصل بطبيب عيونها" },
            { en: "To check the weather in Hawaii", ar: "لتتفقّد الطقس في هاواي" },
            { en: "To call Maddie", ar: "لتتصل بمادي" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "How did the family feel when they heard the truth?",
      ar: "كيف شعرت العائلة عندما سمعت الحقيقة؟",
      options: [
        { en: "Angry with Grandma for her rule", ar: "غاضبة من الجدة بسبب قاعدتها" },
        {
          en: "Sorry they had looked at screens instead of her",
          ar: "آسفة لأنهم نظروا إلى الشاشات بدلاً منها",
        },
        { en: "Happy because Hawaii was cancelled", ar: "سعيدة لأن رحلة هاواي أُلغيت" },
      ],
      answer: 1,
    },
    words: [
      { word: "edges", sentence: "The ___ are still fine", hintAr: "الأطراف." },
      { word: "blur", sentence: "faces will be just a ___ to me.", hintAr: "شيء ضبابي." },
      { word: "bait", sentence: "Hawaii was only the ___.", hintAr: "طُعم." },
      { word: "napkin", sentence: "Mom wiped her eyes with a ___", hintAr: "منديل." },
      { word: "confess", sentence: "I have to ___ something.", hintAr: "يعترف." },
    ],
  },
  {
    slug: "day-fourteen",
    order: 40,
    level: "B1",
    tone: "inspiring",
    icon: "sun",
    title: "Day Fourteen",
    titleAr: "اليوم الرابع عشر",
    summary:
      "The last day of the basket. Ava's idea needs paint, lanterns, a lot of pineapple and one very ugly shirt. The last episode.",
    summaryAr:
      "اليوم الأخير للسلّة. فكرة آفا تحتاج طلاءً وفوانيس وكثيراً من الأناناس وقميصاً قبيحاً جداً. الحلقة الأخيرة.",
    cast: { Ava: "zara", Grandma: "autumn", Tyler: "russ", Dad: "david", Mom: "ash" },
    sections: [
      {
        title: "Ava's Plan",
        titleAr: "خطة آفا",
        lines: [
          {
            who: "Ava",
            en: "If Grandma can't go to the islands, then we'll bring Hawaii to Grandma.",
            ar: "إذا لم تستطع الجدة أن تذهب إلى الجزر، فسنُحضر هاواي إلى الجدة.",
          },
          {
            en: "All day, the family worked in secret. Dad hung paper lights in every tree in the garden.",
            ar: "طوال اليوم، عملت العائلة سراً. علّق الأب أضواء ورقية في كل شجرة في الحديقة.",
          },
          {
            en: "Mom came back from the store with flowers, coconuts, a mountain of pineapple and a shirt for Dad covered in parrots.",
            ar: "عادت الأم من المتجر ومعها زهور وجوز هند وجبل من الأناناس وقميص للأب مغطّى بالببغاوات.",
          },
          {
            en: "Ava and Tyler worked in the garage with paint and big brushes, and locked the door whenever Grandma came near.",
            ar: "عملت آفا وتايلر في المرآب بالطلاء والفُرَش الكبيرة، وأقفلا الباب كلما اقتربت الجدة.",
          },
          {
            who: "Grandma",
            en: "What's all that noise? Are you building a boat in there?",
            ar: "ما كل هذا الضجيج؟ هل تبنيان قارباً هناك؟",
          },
          {
            who: "Tyler",
            en: "Kind of. Don't come in. Seriously, Grandma.",
            ar: "نوعاً ما. لا تدخلي. بجدّ يا جدتي.",
          },
        ],
        question: {
          en: "What was Ava's idea?",
          ar: "ما فكرة آفا؟",
          options: [
            { en: "To buy plane tickets", ar: "أن تشتري تذاكر طائرة" },
            { en: "To bring Hawaii to Grandma at home", ar: "أن تُحضر هاواي إلى الجدة في البيت" },
            { en: "To build a boat", ar: "أن تبني قارباً" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Faces",
        titleAr: "وجوه",
        lines: [
          {
            en: "That evening, they led Grandma into the garden with her eyes closed.",
            ar: "في ذلك المساء، قادوا الجدة إلى الحديقة وعيناها مغمضتان.",
          },
          {
            en: "When she opened them, there were lights in every tree, the smell of grilled pineapple, and soft music from an old radio.",
            ar: "عندما فتحتهما، كانت هناك أضواء في كل شجرة، ورائحة أناناس مشوي، وموسيقى هادئة من راديو قديم.",
          },
          {
            en: "In front of her stood a huge painting, almost as tall as the garden wall.",
            ar: "أمامها كانت تقف لوحة ضخمة، طولها تقريباً كطول حائط الحديقة.",
          },
          {
            en: "It showed the family: four faces, painted very large, in bright, strong colors with thick dark lines around them.",
            ar: "كان يُظهر العائلة: أربعة وجوه مرسومة بحجم كبير جداً، بألوان زاهية قوية وحولها خطوط داكنة عريضة.",
          },
          {
            who: "Ava",
            en: "We painted them big, so you can always see us. Even later. Even when it gets harder.",
            ar: "رسمناها كبيرة، كي تستطيعي أن تريننا دائماً. حتى في ما بعد. حتى عندما يصبح الأمر أصعب.",
          },
          {
            en: "Grandma walked up to the painting and touched Tyler's painted nose. Then she turned and touched the real one.",
            ar: "مشت الجدة نحو اللوحة ولمست أنف تايلر المرسوم. ثم استدارت ولمست أنفه الحقيقي.",
          },
        ],
        question: {
          en: "Why did they paint the faces so big?",
          ar: "لماذا رسموا الوجوه بهذا الحجم الكبير؟",
          options: [
            { en: "To sell the painting", ar: "ليبيعوا اللوحة" },
            { en: "Because the garden wall was ugly", ar: "لأن حائط الحديقة كان قبيحاً" },
            { en: "So Grandma can always see them", ar: "كي تستطيع الجدة أن تراهم دائماً" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Thirty-One Stars",
        titleAr: "واحد وثلاثون نجماً",
        lines: [
          {
            en: "After dinner, Tyler gave her a small voice recorder from Dad's office.",
            ar: "بعد العشاء، أعطاها تايلر جهاز تسجيل صوت صغيراً من مكتب الأب.",
          },
          {
            en: "On it, he had described every meteor he saw at Clear Lake: its color, its speed, how long its tail was.",
            ar: "كان قد وصف عليه كل شهاب رآه عند البحيرة الصافية: لونه، وسرعته، وطول ذيله.",
          },
          {
            who: "Tyler",
            en: "Number seventeen was green, Grandma. Really green. Like a lime with a jet engine.",
            ar: "رقم سبعة عشر كان أخضر يا جدتي. أخضر حقاً. كليمونة خضراء بمحرّك نفّاث.",
          },
          {
            en: "Grandma listened to all thirty-one with her eyes closed and a smile that kept growing.",
            ar: "استمعت الجدة إلى الواحد والثلاثين كلها وعيناها مغمضتان وابتسامتها تكبر.",
          },
          {
            who: "Grandma",
            en: "That's the best way I've ever seen them. Your grandpa never described them so well.",
            ar: "هذه أجمل طريقة رأيتها بها في حياتي. جدّك لم يصفها بهذا الجمال قط.",
          },
          {
            en: "Tyler went red, and Dad, in his parrot shirt, pretended to look for something in the trees.",
            ar: "احمرّ وجه تايلر، وتظاهر الأب بقميص الببغاوات بأنه يبحث عن شيء بين الأشجار.",
          },
        ],
        question: {
          en: "What did Tyler give Grandma?",
          ar: "ماذا أعطى تايلر الجدة؟",
          options: [
            { en: "A recording that describes the meteors", ar: "تسجيلاً يصف الشهب" },
            { en: "A new telescope", ar: "تلسكوباً جديداً" },
            { en: "A photo of the stars", ar: "صورة للنجوم" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "The New Rule",
        titleAr: "القاعدة الجديدة",
        lines: [
          {
            en: "At midnight, Dad carried the basket out to the garden table. Everybody thought he was going to give the phones back.",
            ar: "عند منتصف الليل، حمل الأب السلّة إلى طاولة الحديقة. ظنّ الجميع أنه سيُعيد الهواتف.",
          },
          {
            who: "Dad",
            en: "New family rule. Every Sunday dinner, phones go in the basket. Forever.",
            ar: "قاعدة عائلية جديدة. في كل عشاء يوم أحد، تدخل الهواتف السلّة. إلى الأبد.",
          },
          {
            who: "Mom",
            en: "And every summer, we visit you, Joan. Not the other way round.",
            ar: "وكل صيف، نزوركِ نحن يا جوان. لا العكس.",
          },
          {
            who: "Grandma",
            en: "And what about Hawaii? Nobody won.",
            ar: "وماذا عن هاواي؟ لم يفز أحد.",
          },
          {
            who: "Ava",
            en: "Hawaii is still happening, Grandma. Next spring. We're saving for it ourselves, starting today.",
            ar: "هاواي ما زالت قائمة يا جدتي. في الربيع القادم. سنوفّر لها بأنفسنا، بدءاً من اليوم.",
          },
          {
            en: "Grandma looked at their faces one by one, slowly, as if she were reading them. This time, nobody looked down.",
            ar: "نظرت الجدة إلى وجوههم واحداً واحداً، ببطء، كأنها تقرؤها. هذه المرة، لم ينظر أحد إلى الأسفل.",
          },
        ],
        question: {
          en: "What is the new family rule?",
          ar: "ما القاعدة العائلية الجديدة؟",
          options: [
            { en: "No phones for a whole year", ar: "لا هواتف لسنة كاملة" },
            { en: "Only Grandma can use a phone", ar: "الجدة وحدها تستطيع استعمال الهاتف" },
            {
              en: "Phones go in the basket every Sunday dinner",
              ar: "تدخل الهواتف السلّة في كل عشاء يوم أحد",
            },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What did the family learn in fourteen days?",
      ar: "ماذا تعلّمت العائلة في أربعة عشر يوماً؟",
      options: [
        {
          en: "To look at each other while they still can",
          ar: "أن ينظروا إلى بعضهم ما داموا يستطيعون",
        },
        { en: "That Hawaii is too expensive", ar: "أن هاواي غالية جداً" },
        { en: "To use paper maps every day", ar: "أن يستعملوا الخرائط الورقية كل يوم" },
      ],
      answer: 0,
    },
    words: [
      { word: "parrots", sentence: "a shirt for Dad covered in ___.", hintAr: "ببغاوات." },
      { word: "pineapple", sentence: "the smell of grilled ___", hintAr: "أناناس." },
      {
        word: "recorder",
        sentence: "Tyler gave her a small voice ___ from Dad's office.",
        hintAr: "جهاز تسجيل.",
      },
      {
        word: "described",
        sentence: "On it, he had ___ every meteor he saw at Clear Lake",
        hintAr: "وصف.",
      },
      {
        word: "saving",
        sentence: "We're ___ for it ourselves, starting today.",
        hintAr: "نوفّر المال.",
      },
    ],
  },
];

export const NO_SIGNAL_EXAMS: Record<string, PassageExamSeed> = {
  "the-basket": [
    q(
      "How long is Grandma staying?",
      "كم ستبقى الجدة؟",
      2,
      ["One week", "أسبوعاً واحداً"],
      ["A month", "شهراً"],
      ["Two weeks", "أسبوعين"],
    ),
    tf("Grandma brought a basket full of apples.", "أحضرت الجدة سلّة مليئة بالتفاح.", true),
    q(
      "What does Mom do?",
      "ماذا تعمل الأم؟",
      0,
      ["She has an online shop", "عندها متجر إلكتروني"],
      ["She is a teacher", "إنها معلّمة"],
      ["She works at a hospital", "تعمل في مستشفى"],
    ),
    tf(
      "Everybody remembered the number of the house phone.",
      "كان الجميع يتذكّرون رقم هاتف البيت.",
      false,
    ),
    q(
      "Who lost at cards?",
      "من خسر في لعب الورق؟",
      1,
      ["Grandma", "الجدة"],
      ["Dad", "الأب"],
      ["Tyler", "تايلر"],
    ),
  ],
  "the-blue-light": [
    q(
      "How old was Ava's second phone?",
      "كم كان عمر هاتف آفا الثاني؟",
      1,
      ["One year", "سنة واحدة"],
      ["Three years", "ثلاث سنوات"],
      ["Ten years", "عشر سنوات"],
    ),
    tf(
      "Ava used social media on her old phone.",
      "استعملت آفا مواقع التواصل على هاتفها القديم.",
      false,
    ),
    q(
      "Until what time can Maddie call the house?",
      "حتى أي ساعة يمكن لمادي أن تتصل بالبيت؟",
      2,
      ["Midnight", "منتصف الليل"],
      ["Two in the morning", "الثانية صباحاً"],
      ["Ten", "العاشرة"],
    ),
    tf("Tyler fell over the phone cord twice.", "وقع تايلر فوق سلك الهاتف مرتين.", true),
    q(
      "Who answered the house phone on day five?",
      "من أجاب على هاتف البيت في اليوم الخامس؟",
      0,
      ["Ava", "آفا"],
      ["Dad", "الأب"],
      ["Grandma", "الجدة"],
    ),
  ],
  "the-paper-map": [
    q(
      "What did Dad have on the passenger seat?",
      "ماذا كان على المقعد المجاور للأب؟",
      1,
      ["His phone", "هاتفه"],
      ["The paper map", "الخريطة الورقية"],
      ["A basket of apples", "سلّة تفاح"],
    ),
    tf("Dad arrived at the meeting on time.", "وصل الأب إلى الاجتماع في الموعد.", false),
    q(
      "Where did the farmer tell Dad to turn left?",
      "أين قال المزارع للأب أن ينعطف يساراً؟",
      0,
      ["At the church with the green roof", "عند الكنيسة ذات السقف الأخضر"],
      ["At the water tower", "عند برج الماء"],
      ["At the gas station", "عند محطة الوقود"],
    ),
    tf(
      "Mom's customers liked her handwritten notes.",
      "أحبّ زبائن الأم ملاحظاتها المكتوبة بخط اليد.",
      true,
    ),
    q(
      "What did Grandma put in her coffee?",
      "ماذا وضعت الجدة في قهوتها؟",
      2,
      ["Milk", "حليباً"],
      ["Sugar", "سكراً"],
      ["Salt", "ملحاً"],
    ),
  ],
  "the-telescope": [
    q(
      "When did Grandpa buy the telescope?",
      "متى اشترى الجد التلسكوب؟",
      2,
      ["Last year", "في السنة الماضية"],
      ["When Grandma was young", "عندما كانت الجدة شابة"],
      ["The year Tyler was born", "في السنة التي وُلد فيها تايلر"],
    ),
    tf(
      "Tyler took pictures of the stars with his phone.",
      "التقط تايلر صوراً للنجوم بهاتفه.",
      false,
    ),
    q(
      "How many shooting stars can you see in an hour at Clear Lake?",
      "كم شهاباً يمكن أن ترى في الساعة عند البحيرة الصافية؟",
      0,
      ["About fifty", "نحو خمسين"],
      ["Two", "اثنين"],
      ["Five hundred", "خمسمئة"],
    ),
    tf("The telescope was gone with Tyler.", "اختفى التلسكوب مع تايلر.", true),
    q(
      "Who found the empty bed?",
      "من وجد السرير الفارغ؟",
      1,
      ["Grandma", "الجدة"],
      ["Mom", "الأم"],
      ["Ava", "آفا"],
    ),
  ],
  "nobody-can-call": [
    q(
      "How far is Clear Lake?",
      "كم تبعد البحيرة الصافية؟",
      2,
      ["Two miles", "ميلين"],
      ["Fifty miles", "خمسين ميلاً"],
      ["Twelve miles", "اثني عشر ميلاً"],
    ),
    tf("Grandma knew where Tyler went.", "كانت الجدة تعرف إلى أين ذهب تايلر.", true),
    q(
      "What was wrong with Tyler's bike?",
      "ما مشكلة درّاجة تايلر؟",
      0,
      ["It had a flat tire", "كان إطارها مثقوباً"],
      ["It was stolen", "كانت مسروقة"],
      ["It had no lights", "لم تكن فيها أضواء"],
    ),
    tf("Tyler saw only two meteors at the lake.", "رأى تايلر شهابين فقط عند البحيرة.", false),
    q(
      "When did Grandma tell Tyler about her eyes?",
      "متى أخبرت الجدة تايلر عن عينيها؟",
      1,
      ["On Friday", "يوم الجمعة"],
      ["On Tuesday", "يوم الثلاثاء"],
      ["On day fourteen", "في اليوم الرابع عشر"],
    ),
  ],
  "the-tops-of-your-heads": [
    q(
      "How long has Grandma known about her eyes?",
      "منذ متى تعرف الجدة عن عينيها؟",
      2,
      ["Two weeks", "منذ أسبوعين"],
      ["Ten years", "منذ عشر سنوات"],
      ["Two years", "منذ سنتين"],
    ),
    tf("Tyler held Grandma's hand in the car.", "أمسك تايلر يد الجدة في السيارة.", true),
    q(
      "Where did Mom check her shop?",
      "أين تفقّدت الأم متجرها؟",
      0,
      ["At the library", "في المكتبة"],
      ["At a hotel", "في فندق"],
      ["At school", "في المدرسة"],
    ),
    tf("Ava used Maddie's phone only once.", "استعملت آفا هاتف مادي مرة واحدة فقط.", false),
    q(
      "Where did Ava take Tyler at the end?",
      "إلى أين أخذت آفا تايلر في النهاية؟",
      1,
      ["To the lake", "إلى البحيرة"],
      ["To the garage", "إلى المرآب"],
      ["To school", "إلى المدرسة"],
    ),
  ],
  "day-fourteen": [
    q(
      "What did Mom buy for Dad?",
      "ماذا اشترت الأم للأب؟",
      2,
      ["A new phone", "هاتفاً جديداً"],
      ["A paper map", "خريطة ورقية"],
      ["A shirt with parrots", "قميصاً عليه ببغاوات"],
    ),
    tf("Grandma saw the painting before the evening.", "رأت الجدة اللوحة قبل المساء.", false),
    q(
      "What color was meteor number seventeen?",
      "ما لون الشهاب رقم سبعة عشر؟",
      1,
      ["Red", "أحمر"],
      ["Green", "أخضر"],
      ["White", "أبيض"],
    ),
    tf("The family will pay for Hawaii themselves.", "ستدفع العائلة ثمن رحلة هاواي بنفسها.", true),
    q(
      "When will they go to Hawaii?",
      "متى سيذهبون إلى هاواي؟",
      0,
      ["Next spring", "في الربيع القادم"],
      ["Tomorrow", "غداً"],
      ["In ten years", "بعد عشر سنوات"],
    ),
  ],
};
