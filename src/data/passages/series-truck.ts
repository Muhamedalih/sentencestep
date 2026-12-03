import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The second B1 series, season two of the level (permission passageSeries): "Dad's Truck", seven
 * episodes about a sister and a brother who have thirty days to pay their late father's loan with his
 * food truck. Each episode ends on a question the next one answers (see src/lib/passages/series.ts).
 * B1 by its words, not by long sentences. Generated from reports/series-b1-s2 (gen.mjs).
 */

export const TRUCK_EPISODES: PassageSeed[] = [
  {
    slug: "thirty-days",
    order: 20,
    level: "B1",
    tone: "funny",
    icon: "wallet",
    title: "Thirty Days",
    titleAr: "ثلاثون يوماً",
    summary:
      "Kate comes home to sell her late father's food truck. Her brother has other plans, and the bank has a deadline.",
    summaryAr:
      "تعود كيت إلى البيت لتبيع شاحنة الطعام التي تركها والدها الراحل. لكن لأخيها خططاً أخرى، وللبنك موعد نهائي.",
    cast: {
      Kate: "ash",
      Danny: "russ",
      Mom: "autumn",
      Rosa: "zara",
      Tony: "david",
      "Mr. Hart": "calm-male",
    },
    sections: [
      {
        title: "A Letter from the Bank",
        titleAr: "رسالة من البنك",
        lines: [
          {
            en: "Three weeks after the funeral, Kate drove home from Chicago to sign some papers and sell her father's food truck.",
            ar: "بعد ثلاثة أسابيع من الجنازة، قادت كيت سيارتها من شيكاغو إلى البيت لتوقّع بعض الأوراق وتبيع شاحنة الطعام التي كانت لأبيها.",
          },
          {
            en: "It was still parked in the driveway, a little rusty, with BIG FRANK'S painted on the side in red letters.",
            ar: "كانت لا تزال متوقفة في الممر أمام البيت، صدئة قليلاً، وعلى جانبها كُتب «بيغ فرانك» بحروف حمراء.",
          },
          {
            who: "Danny",
            en: "Don't look at it like that. It can hear you.",
            ar: "لا تنظري إليها هكذا. إنها تسمعكِ.",
          },
          {
            who: "Kate",
            en: "It's a truck, Danny. It can't hear anything. It can barely drive.",
            ar: "إنها شاحنة يا داني. لا تسمع شيئاً. بالكاد تستطيع أن تسير.",
          },
          {
            en: "On the kitchen table, under a pile of sympathy cards, there was a letter from the bank.",
            ar: "على طاولة المطبخ، تحت كومة من بطاقات التعزية، كانت هناك رسالة من البنك.",
          },
          {
            who: "Kate",
            en: "Dad borrowed eighteen thousand dollars in March. If we don't pay it back by the thirty-first, the bank takes the truck.",
            ar: "اقترض أبي ثمانية عشر ألف دولار في مارس. إذا لم نُعِدها قبل الحادي والثلاثين من الشهر، سيأخذ البنك الشاحنة.",
          },
          {
            who: "Kate",
            en: "So we sell it, we pay the bank, and everybody goes back to normal life.",
            ar: "إذن نبيعها، وندفع للبنك، ويعود كل واحد إلى حياته الطبيعية.",
          },
          {
            who: "Danny",
            en: "Dad's truck is my normal life.",
            ar: "شاحنة أبي هي حياتي الطبيعية.",
          },
        ],
        question: {
          en: "What will happen if the money isn't paid back by the thirty-first?",
          ar: "ماذا سيحدث إذا لم يُردّ المال قبل الحادي والثلاثين من الشهر؟",
          options: [
            { en: "Kate will lose her job in Chicago", ar: "ستخسر كيت عملها في شيكاغو" },
            { en: "The bank will take the truck", ar: "سيأخذ البنك الشاحنة" },
            { en: "Danny will have to sell the house", ar: "سيضطر داني إلى بيع البيت" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Deal",
        titleAr: "الاتفاق",
        lines: [
          {
            en: "Their mother listened from the doorway, holding a cup of tea that had gone cold an hour ago.",
            ar: "كانت أمهما تستمع من عند الباب، وفي يدها كوب شاي برد منذ ساعة.",
          },
          {
            who: "Mom",
            en: "Your father would love this. He loved a good argument more than he loved pancakes.",
            ar: "كان أبوكما سيحبّ هذا. كان يحب الجدال الجيد أكثر مما يحب الفطائر.",
          },
          {
            who: "Danny",
            en: "Give me thirty days. If the truck makes the money, we keep it.",
            ar: "أعطيني ثلاثين يوماً. إذا جمعت الشاحنة المال، نحتفظ بها.",
          },
          { who: "Kate", en: "And if it doesn't?", ar: "وإذا لم تجمعه؟" },
          {
            who: "Danny",
            en: "Then you sell it, and I go back to college. I promise.",
            ar: "عندها تبيعينها، وأعود أنا إلى الجامعة. أعدكِ.",
          },
          {
            en: "Kate had a job, an apartment and a cat waiting in Chicago. She also had thirty days of holiday that she had never used.",
            ar: "كان لدى كيت عمل وشقة وقطة تنتظرها في شيكاغو. وكان لديها أيضاً ثلاثون يوماً من الإجازة لم تستعملها قط.",
          },
          {
            who: "Kate",
            en: "Fine. Thirty days. But I'm in charge of the money.",
            ar: "حسناً. ثلاثون يوماً. لكنني أنا المسؤولة عن المال.",
          },
        ],
        question: {
          en: "What did Danny promise to do if the truck doesn't make the money?",
          ar: "بماذا وعد داني إذا لم تجمع الشاحنة المال؟",
          options: [
            { en: "Pay the bank himself", ar: "أن يدفع للبنك بنفسه" },
            { en: "Move to Chicago with Kate", ar: "أن ينتقل إلى شيكاغو مع كيت" },
            { en: "Go back to college", ar: "أن يعود إلى الجامعة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Opening Day",
        titleAr: "يوم الافتتاح",
        lines: [
          {
            en: "On the first morning, the generator coughed twice, made a sad noise and died.",
            ar: "في الصباح الأول، سعل المولّد مرتين، وأصدر صوتاً حزيناً، ثم توقف.",
          },
          {
            who: "Danny",
            en: "It does this. You have to talk to it nicely.",
            ar: "إنه يفعل هذا دائماً. عليكِ أن تكلّميه بلطف.",
          },
          {
            en: "Kate did not talk to it nicely. She kicked it, and somehow that worked too.",
            ar: "لم تكلّمه كيت بلطف. بل ركلته، وبطريقة ما نجح ذلك أيضاً.",
          },
          {
            en: "They parked on Fourth Street, behind Rosa's laundromat, where Dad had parked for twenty years.",
            ar: "ركنا الشاحنة في الشارع الرابع، خلف مغسلة روزا، حيث كان أبوهما يركن طوال عشرين عاماً.",
          },
          {
            who: "Rosa",
            en: "Frank's kids! The rent is the same as always: one cheeseburger a day, no onions.",
            ar: "أولاد فرانك! الإيجار كما هو دائماً: برغر بالجبن واحد كل يوم، بلا بصل.",
          },
          {
            en: "By noon, Kate had mixed up nine orders, and one man had received a burger with no burger in it.",
            ar: "وبحلول الظهر، كانت كيت قد خلطت بين تسعة طلبات، واستلم رجل برغراً بلا لحم في داخله.",
          },
        ],
        question: {
          en: "What does Rosa take as rent?",
          ar: "ماذا تأخذ روزا إيجاراً؟",
          options: [
            { en: "One cheeseburger a day, no onions", ar: "برغر بالجبن واحد كل يوم، بلا بصل" },
            { en: "Twenty dollars a week", ar: "عشرين دولاراً في الأسبوع" },
            { en: "Free washing for the truck", ar: "غسلاً مجانياً للشاحنة" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Man in the Grey Suit",
        titleAr: "الرجل ذو البدلة الرمادية",
        lines: [
          {
            en: "Across the street, a huge, shiny taco truck turned on its music so loud that the windows shook.",
            ar: "على الجانب الآخر من الشارع، شغّلت شاحنة تاكو ضخمة لامعة موسيقاها بصوت عالٍ حتى اهتزّت النوافذ.",
          },
          {
            who: "Tony",
            en: "Welcome to Fourth Street, kids! Your father and I had a war for twenty years. Now I'll win it.",
            ar: "أهلاً بكما في الشارع الرابع يا صغار! خضتُ أنا وأبوكما حرباً عشرين عاماً. والآن سأربحها.",
          },
          {
            who: "Danny",
            en: "That's Big Tony, Dad's rival. Never eat his tacos. They're delicious, and that's the problem.",
            ar: "هذا بيغ توني، منافس أبي. لا تأكلي التاكو الذي يبيعه أبداً. إنه لذيذ، وهنا المشكلة.",
          },
          {
            en: "At closing time they had made two hundred and twelve dollars. Kate did the math: they needed six hundred a day.",
            ar: "عند الإغلاق كانا قد جمعا مئتين واثني عشر دولاراً. حسبتها كيت: كانا يحتاجان إلى ستمئة دولار في اليوم.",
          },
          {
            en: "Then a quiet old man in a grey suit came to the window and asked for the usual.",
            ar: "ثم جاء إلى النافذة رجل عجوز هادئ يرتدي بدلة رمادية، وطلب «المعتاد».",
          },
          {
            who: "Danny",
            en: "Sorry, sir. What's the usual?",
            ar: "عذراً يا سيدي. وما هو المعتاد؟",
          },
          {
            who: "Mr. Hart",
            en: "Your father knew. I'll come back every Tuesday until somebody remembers.",
            ar: "كان أبوكما يعرف. سأعود كل يوم ثلاثاء حتى يتذكّر أحدكم.",
          },
          {
            en: "He left a hundred-dollar bill on the counter and walked away before they could give it back.",
            ar: "ترك ورقة من فئة مئة دولار على المنضدة ومشى قبل أن يتمكّنا من إعادتها إليه.",
          },
        ],
        question: {
          en: "Why did Kate do the math at closing time?",
          ar: "لماذا أجرت كيت الحساب عند الإغلاق؟",
          options: [
            { en: "To pay Rosa her rent", ar: "لتدفع لروزا إيجارها" },
            { en: "To compare their money with Tony's", ar: "لتقارن مالهما بمال توني" },
            { en: "To see how much they needed every day", ar: "لتعرف كم يحتاجان كل يوم" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What deal did Kate and Danny make?",
      ar: "ما الاتفاق الذي عقدته كيت مع داني؟",
      options: [
        {
          en: "Thirty days to earn the money, or Kate sells the truck",
          ar: "ثلاثون يوماً لجمع المال، وإلا تبيع كيت الشاحنة",
        },
        { en: "Danny sells the truck to Tony", ar: "يبيع داني الشاحنة لتوني" },
        { en: "Kate moves home for good", ar: "تعود كيت لتعيش في البيت إلى الأبد" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "driveway",
        sentence: "It was still parked in the ___",
        hintAr: "الممر الخاص أمام البيت.",
      },
      {
        word: "rusty",
        sentence: "a little ___, with BIG FRANK'S painted on the side",
        hintAr: "صدئ.",
      },
      { word: "generator", sentence: "the ___ coughed twice", hintAr: "مولّد كهرباء." },
      { word: "laundromat", sentence: "behind Rosa's ___", hintAr: "مغسلة ملابس عامة." },
      { word: "rival", sentence: "That's Big Tony, Dad's ___.", hintAr: "منافس." },
    ],
  },
  {
    slug: "dads-notebook",
    order: 21,
    level: "B1",
    tone: "serious",
    icon: "book",
    title: "Dad's Notebook",
    titleAr: "دفتر أبي",
    summary:
      "An old notebook explains the man in the grey suit. A paper hidden in it raises a much bigger question.",
    summaryAr:
      "دفتر قديم يكشف سرّ الرجل ذي البدلة الرمادية. لكن ورقة مخبّأة فيه تطرح سؤالاً أكبر بكثير.",
    cast: { Kate: "ash", Danny: "russ", "Ms. Ford": "autumn", "Mr. Hart": "calm-male" },
    sections: [
      {
        title: "Behind the Fridge",
        titleAr: "خلف الثلاجة",
        lines: [
          {
            en: "That night Kate couldn't sleep. She went out to the truck and cleaned it, because cleaning was what she did when she was worried.",
            ar: "في تلك الليلة لم تستطع كيت أن تنام. خرجت إلى الشاحنة ونظّفتها، لأن التنظيف هو ما كانت تفعله حين تقلق.",
          },
          {
            en: "Behind the fridge, covered in grease, she found an old notebook with Dad's handwriting on every page.",
            ar: "خلف الثلاجة، وجدت دفتراً قديماً مغطّى بالزيت والدهون، وفي كل صفحة منه خطّ يد أبيها.",
          },
          {
            en: "There were recipes, prices and bad jokes. On the last pages, every Tuesday had the same short note.",
            ar: "كانت فيه وصفات وأسعار ونكات سيئة. وفي الصفحات الأخيرة، كان لكل يوم ثلاثاء الملاحظة القصيرة نفسها.",
          },
          {
            who: "Kate",
            en: "H. Soup, no bread, two coffees. Don't take his money.",
            ar: "«هـ. حساء، بلا خبز، فنجانا قهوة. لا تأخذ ماله».",
          },
          {
            who: "Danny",
            en: "Are you reading Dad's notebook at two in the morning?",
            ar: "هل تقرئين دفتر أبي في الثانية فجراً؟",
          },
          {
            who: "Kate",
            en: "He gave a stranger free soup every Tuesday. For two years. And he never told us.",
            ar: "كان يعطي رجلاً غريباً حساءً مجانياً كل يوم ثلاثاء. لمدة سنتين. ولم يخبرنا أبداً.",
          },
          {
            who: "Danny",
            en: "Dad never told us anything. He told the truck.",
            ar: "أبي لم يخبرنا بشيء قط. كان يخبر الشاحنة.",
          },
        ],
        question: {
          en: "What did Kate learn from the notebook?",
          ar: "ماذا عرفت كيت من الدفتر؟",
          options: [
            { en: "Her father sold the recipes to Tony", ar: "أن أباها باع الوصفات لتوني" },
            {
              en: "Her father gave a man free soup every Tuesday",
              ar: "أن أباها كان يعطي رجلاً حساءً مجانياً كل ثلاثاء",
            },
            { en: "Her father had a second truck", ar: "أن أباها كان يملك شاحنة ثانية" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Inspection",
        titleAr: "التفتيش",
        lines: [
          {
            en: "At ten the next morning, a woman with a clipboard knocked on the window. She was from the city health department.",
            ar: "في العاشرة من صباح اليوم التالي، طرقت امرأة تحمل لوح ملاحظات على النافذة. كانت من دائرة الصحة في المدينة.",
          },
          {
            who: "Ms. Ford",
            en: "Your fridge is at eleven degrees. It should be four. You have forty-eight hours to repair it, or I close you.",
            ar: "ثلاجتكم على إحدى عشرة درجة. ويجب أن تكون على أربع. أمامكم ثمانٍ وأربعون ساعة لإصلاحها، وإلا أغلقتُ الشاحنة.",
          },
          {
            who: "Danny",
            en: "Eleven is almost four. If you turn your head a little.",
            ar: "إحدى عشرة تكاد تكون أربعاً. إذا أملتِ رأسكِ قليلاً.",
          },
          {
            who: "Ms. Ford",
            en: "I don't turn my head, young man. Forty-eight hours.",
            ar: "أنا لا أُميل رأسي أيها الشاب. ثمانٍ وأربعون ساعة.",
          },
          {
            en: "The repairman said it would cost nine hundred dollars. Danny said he could fix it himself with a video.",
            ar: "قال المصلّح إن ذلك سيكلّف تسعمئة دولار. وقال داني إنه يستطيع إصلاحها بنفسه بمساعدة فيديو.",
          },
          {
            en: "Three hours later, the fridge was in pieces on the pavement, and Danny was watching the video for the fourth time.",
            ar: "بعد ثلاث ساعات، كانت الثلاجة قطعاً على الرصيف، وكان داني يشاهد الفيديو للمرة الرابعة.",
          },
          {
            who: "Kate",
            en: "I'm paying the nine hundred from my own savings. And I'm not paying for your internet education.",
            ar: "سأدفع التسعمئة من مدّخراتي الخاصة. ولن أدفع ثمن تعليمك عبر الإنترنت.",
          },
        ],
        question: {
          en: "Why did Kate decide to pay for the repair?",
          ar: "لماذا قرّرت كيت أن تدفع ثمن الإصلاح؟",
          options: [
            { en: "The inspector asked her to", ar: "لأن المفتشة طلبت منها ذلك" },
            { en: "The truck had made a lot of money", ar: "لأن الشاحنة جمعت مالاً كثيراً" },
            { en: "Danny's own repair had gone badly", ar: "لأن محاولة داني للإصلاح فشلت" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "Tuesday",
        titleAr: "الثلاثاء",
        lines: [
          {
            en: "On Tuesday, at exactly two o'clock, the man in the grey suit came back.",
            ar: "يوم الثلاثاء، في الساعة الثانية تماماً، عاد الرجل ذو البدلة الرمادية.",
          },
          {
            en: "This time Kate was ready. She put a bowl of soup and two cups of coffee on a tray. No bread.",
            ar: "هذه المرة كانت كيت مستعدة. وضعت على صينية صحن حساء وفنجانَي قهوة. بلا خبز.",
          },
          {
            en: "The man looked at the tray for a long moment. Then, for the first time, he smiled.",
            ar: "نظر الرجل إلى الصينية لحظة طويلة. ثم ابتسم للمرة الأولى.",
          },
          {
            who: "Mr. Hart",
            en: "My name is Walter Hart. Your father always sat with me. The second coffee was his.",
            ar: "اسمي والتر هارت. كان أبوكِ يجلس معي دائماً. الفنجان الثاني كان له.",
          },
          {
            who: "Kate",
            en: "And this is yours. Dad's rules: we don't take your money.",
            ar: "وهذه لك. قواعد أبي: لا نأخذ مالك.",
          },
          {
            en: "She put the hundred-dollar bill back on the tray. Mr. Hart looked at it and shook his head slowly.",
            ar: "أعادت ورقة المئة دولار إلى الصينية. نظر إليها السيد هارت وهزّ رأسه ببطء.",
          },
          {
            who: "Mr. Hart",
            en: "He was a stubborn man. I see it runs in the family.",
            ar: "كان رجلاً عنيداً. أرى أن هذا يجري في العائلة.",
          },
        ],
        question: {
          en: "Who was the second coffee for?",
          ar: "لمن كان الفنجان الثاني؟",
          options: [
            { en: "Kate and Danny's father", ar: "لأبي كيت وداني" },
            { en: "Mr. Hart's wife", ar: "لزوجة السيد هارت" },
            { en: "Big Tony", ar: "لبيغ توني" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Paper in the Back",
        titleAr: "الورقة في آخر الدفتر",
        lines: [
          {
            who: "Mr. Hart",
            en: "Your father worked very hard this year, Danny. I hope it was worth it.",
            ar: "عمل أبوك بجدّ كبير هذا العام يا داني. أرجو أن يكون الأمر قد استحقّ ذلك.",
          },
          {
            en: "Danny suddenly became very busy with the grill.",
            ar: "فجأة انشغل داني كثيراً بالشوّاية.",
          },
          {
            en: "That evening, Kate found a folded paper inside the back cover of the notebook. It was a copy of the bank loan.",
            ar: "في ذلك المساء، وجدت كيت ورقة مطويّة داخل الغلاف الخلفي للدفتر. كانت نسخة من عقد القرض.",
          },
          {
            en: "At the bottom there was a line called Reason for the loan, and Dad had filled it in by hand.",
            ar: "في أسفلها كان هناك سطر عنوانه «سبب القرض»، وقد ملأه أبوها بخطّ يده.",
          },
          {
            en: "Kate read it twice. Her hands went cold. Then she looked through the window at her brother.",
            ar: "قرأتها كيت مرتين. بردت يداها. ثم نظرت عبر النافذة إلى أخيها.",
          },
          { who: "Kate", en: "Danny. Come here. Now.", ar: "داني. تعال إلى هنا. الآن." },
        ],
        question: {
          en: "What did Kate find inside the back cover?",
          ar: "ماذا وجدت كيت داخل الغلاف الخلفي؟",
          options: [
            { en: "A photo of Mr. Hart", ar: "صورة للسيد هارت" },
            { en: "A secret recipe", ar: "وصفة سرية" },
            { en: "A copy of the bank loan", ar: "نسخة من عقد القرض" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What did Kate learn about her father in this episode?",
      ar: "ماذا عرفت كيت عن أبيها في هذه الحلقة؟",
      options: [
        { en: "He wanted to sell the truck to Tony", ar: "أنه كان يريد بيع الشاحنة لتوني" },
        { en: "He quietly helped a man every week", ar: "أنه كان يساعد رجلاً كل أسبوع في صمت" },
        { en: "He hated working on Tuesdays", ar: "أنه كان يكره العمل أيام الثلاثاء" },
      ],
      answer: 1,
    },
    words: [
      { word: "grease", sentence: "covered in ___", hintAr: "دهون، زيت متراكم." },
      {
        word: "handwriting",
        sentence: "an old notebook with Dad's ___ on every page",
        hintAr: "خط اليد.",
      },
      {
        word: "repairman",
        sentence: "The ___ said it would cost nine hundred dollars.",
        hintAr: "المصلّح، الفنّي.",
      },
      { word: "pavement", sentence: "the fridge was in pieces on the ___", hintAr: "الرصيف." },
      { word: "degrees", sentence: "Your fridge is at eleven ___.", hintAr: "درجات (حرارة)." },
    ],
  },
  {
    slug: "not-now",
    order: 22,
    level: "B1",
    tone: "serious",
    icon: "wallet",
    title: "Not Now",
    titleAr: "ليس الآن",
    summary:
      "The loan was not for the truck. Danny won't explain, Mom won't help, and somebody is filming.",
    summaryAr: "القرض لم يكن من أجل الشاحنة. داني يرفض الشرح، والأم ترفض المساعدة، وهناك من يصوّر.",
    cast: { Kate: "ash", Danny: "russ", Rosa: "zara", Mom: "autumn" },
    sections: [
      {
        title: "The Reason",
        titleAr: "السبب",
        lines: [
          {
            en: "Danny came to the kitchen door slowly, like a boy who already knew what was waiting for him.",
            ar: "جاء داني إلى باب المطبخ ببطء، كولد يعرف مسبقاً ما الذي ينتظره.",
          },
          {
            who: "Kate",
            en: "Reason for the loan: to pay the debts of Danny Miller. Fifteen thousand dollars.",
            ar: "«سبب القرض: سداد ديون داني ميلر. خمسة عشر ألف دولار».",
          },
          {
            who: "Kate",
            en: "Fifteen thousand dollars, Danny. What did you buy? A house? A horse?",
            ar: "خمسة عشر ألف دولار يا داني. ماذا اشتريت؟ بيتاً؟ حصاناً؟",
          },
          { who: "Danny", en: "I didn't buy anything.", ar: "لم أشترِ شيئاً." },
          { who: "Kate", en: "Then where did it go?", ar: "إذن أين ذهب المال؟" },
          {
            who: "Danny",
            en: "Not now, Kate. Please. Not now.",
            ar: "ليس الآن يا كيت. أرجوكِ. ليس الآن.",
          },
          {
            en: "He walked out into the dark. A minute later she heard the generator start. He was cleaning the truck too.",
            ar: "خرج إلى الظلام. وبعد دقيقة سمعت المولّد يعمل. كان هو أيضاً ينظّف الشاحنة.",
          },
        ],
        question: {
          en: "What was the loan really for?",
          ar: "لأي غرض كان القرض في الحقيقة؟",
          options: [
            { en: "To buy a new fridge", ar: "لشراء ثلاجة جديدة" },
            { en: "To pay Danny's debts", ar: "لسداد ديون داني" },
            { en: "To buy a house", ar: "لشراء بيت" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Lunch Rush",
        titleAr: "ساعة الزحام",
        lines: [
          {
            en: "The next day they didn't speak. They worked side by side like two angry robots.",
            ar: "في اليوم التالي لم يتكلّما. عملا جنباً إلى جنب كأنهما روبوتان غاضبان.",
          },
          {
            en: "At lunch there was a long line, and Kate asked her question again, between a cheeseburger and two fries.",
            ar: "عند الغداء كان هناك طابور طويل، فأعادت كيت سؤالها بين برغر بالجبن وطبقَي بطاطا مقلية.",
          },
          {
            who: "Danny",
            en: "I said not now! We have customers!",
            ar: "قلتُ ليس الآن! لدينا زبائن!",
          },
          {
            who: "Kate",
            en: "You can't even flip a burger without lying to me!",
            ar: "أنت لا تستطيع حتى أن تقلب قطعة برغر من دون أن تكذب عليّ!",
          },
          {
            en: "The whole line went silent. A teenage girl at the front had her phone up. She was filming.",
            ar: "ساد الصمت الطابور كله. كانت فتاة مراهقة في المقدّمة ترفع هاتفها. كانت تصوّر.",
          },
          {
            who: "Rosa",
            en: "Children! Fight after lunch! Some of us are hungry!",
            ar: "يا أولاد! تشاجرا بعد الغداء! بعضنا جائع!",
          },
        ],
        question: {
          en: "What was the girl at the front of the line doing?",
          ar: "ماذا كانت تفعل الفتاة التي في مقدّمة الطابور؟",
          options: [
            { en: "Filming the fight", ar: "تصوّر الشجار" },
            { en: "Calling the police", ar: "تتصل بالشرطة" },
            { en: "Laughing at Rosa", ar: "تضحك على روزا" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Mom Knows",
        titleAr: "أمي تعرف",
        lines: [
          {
            en: "That evening Kate found her mother in the garden, pulling weeds that weren't really there.",
            ar: "في ذلك المساء وجدت كيت أمها في الحديقة، تقتلع أعشاباً ضارّة لم تكن موجودة أصلاً.",
          },
          {
            who: "Kate",
            en: "You knew about the loan, didn't you?",
            ar: "كنتِ تعرفين بأمر القرض، أليس كذلك؟",
          },
          {
            who: "Mom",
            en: "I knew your father was worried. And I knew he made a promise to Danny.",
            ar: "كنتُ أعرف أن أباكِ قلق. وكنت أعرف أنه قطع وعداً لداني.",
          },
          { who: "Kate", en: "What promise?", ar: "أيّ وعد؟" },
          {
            who: "Mom",
            en: "Ask your brother. It's his story, sweetheart. Not mine, and not yours.",
            ar: "اسألي أخاكِ. إنها قصته يا حبيبتي. لا قصتي، ولا قصتكِ.",
          },
          {
            en: "Kate wanted to scream. Instead, she pulled out a weed. It was a tomato plant.",
            ar: "أرادت كيت أن تصرخ. لكنها بدلاً من ذلك اقتلعت عشبة. وكانت شتلة طماطم.",
          },
        ],
        question: {
          en: "Why won't Mom tell Kate what happened?",
          ar: "لماذا لا تخبر الأم كيت بما حدث؟",
          options: [
            { en: "She doesn't know anything", ar: "لأنها لا تعرف شيئاً" },
            { en: "She is angry with Kate", ar: "لأنها غاضبة من كيت" },
            {
              en: "She thinks Danny must tell it himself",
              ar: "لأنها ترى أن داني يجب أن يرويها بنفسه",
            },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "A Line in the Cold",
        titleAr: "طابور في البرد",
        lines: [
          {
            en: "That night Kate opened her laptop and wrote an advert: Food truck for sale. Good condition. Strange history.",
            ar: "في تلك الليلة فتحت كيت حاسوبها وكتبت إعلاناً: «شاحنة طعام للبيع. حالة جيدة. تاريخ غريب».",
          },
          {
            en: "She didn't post it. She told herself she would post it in the morning.",
            ar: "لم تنشره. قالت لنفسها إنها ستنشره في الصباح.",
          },
          {
            en: "But at seven in the morning, Danny was banging on her door.",
            ar: "لكن في السابعة صباحاً، كان داني يطرق بابها بقوة.",
          },
          {
            who: "Danny",
            en: "Kate! Get up! Get dressed! You have to see this!",
            ar: "كيت! انهضي! البسي ثيابكِ! يجب أن تري هذا!",
          },
          {
            en: "On Fourth Street, in the cold, more than a hundred and fifty people were standing in line in front of Big Frank's.",
            ar: "في الشارع الرابع، وفي البرد، كان أكثر من مئة وخمسين شخصاً يقفون في طابور أمام «بيغ فرانك».",
          },
          {
            who: "Kate",
            en: "What is this? Is it free food day?",
            ar: "ما هذا؟ هل هو يوم الطعام المجاني؟",
          },
          { who: "Danny", en: "No. It's you.", ar: "لا. إنه بسببكِ." },
        ],
        question: {
          en: "What did Kate write that night?",
          ar: "ماذا كتبت كيت في تلك الليلة؟",
          options: [
            { en: "A letter to the bank", ar: "رسالة إلى البنك" },
            { en: "An advert to sell the truck", ar: "إعلاناً لبيع الشاحنة" },
            { en: "A new menu", ar: "قائمة طعام جديدة" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "How does Kate feel about Danny in this episode?",
      ar: "بماذا تشعر كيت تجاه داني في هذه الحلقة؟",
      options: [
        { en: "Proud of his cooking", ar: "فخورة بطبخه" },
        { en: "Angry, because he is hiding something", ar: "غاضبة، لأنه يخفي شيئاً" },
        { en: "Happy that he will go back to college", ar: "سعيدة لأنه سيعود إلى الجامعة" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "flip",
        sentence: "You can't even ___ a burger without lying to me!",
        hintAr: "يقلب (الطعام على الجهة الأخرى).",
      },
      { word: "filming", sentence: "She was ___.", hintAr: "تصوّر بالفيديو." },
      { word: "weeds", sentence: "pulling ___ that weren't really there", hintAr: "أعشاب ضارّة." },
      { word: "advert", sentence: "wrote an ___", hintAr: "إعلان." },
      { word: "banging", sentence: "Danny was ___ on her door", hintAr: "يطرق بقوة." },
    ],
  },
  {
    slug: "the-angry-sister",
    order: 23,
    level: "B1",
    tone: "funny",
    icon: "smartphone",
    title: "The Angry Sister",
    titleAr: "الأخت الغاضبة",
    summary:
      "Kate is suddenly famous on the internet, the truck can't cook fast enough, and Tony needs to know his enemy.",
    summaryAr:
      "صارت كيت فجأة مشهورة على الإنترنت، والشاحنة لا تطبخ بالسرعة الكافية، وتوني يريد أن يعرف عدوّه.",
    cast: { Danny: "russ", Kate: "ash", Tony: "david", Rosa: "zara" },
    sections: [
      {
        title: "Three Million Views",
        titleAr: "ثلاثة ملايين مشاهدة",
        lines: [
          {
            who: "Danny",
            en: "Somebody posted a video of our fight. Look. Three million views since last night.",
            ar: "أحدهم نشر فيديو لشجارنا. انظري. ثلاثة ملايين مشاهدة منذ ليلة أمس.",
          },
          {
            en: "In the video, Kate was holding a spatula like a sword and shouting about burgers and lies.",
            ar: "في الفيديو، كانت كيت تمسك المِقلَب كأنه سيف وتصرخ عن البرغر والأكاذيب.",
          },
          {
            en: "Somebody had added dramatic music. The video was called The Angry Sister.",
            ar: "وأضاف أحدهم موسيقى درامية. وكان عنوان الفيديو «الأخت الغاضبة».",
          },
          {
            who: "Kate",
            en: "This is a disaster. My boss will see this. My cat will see this.",
            ar: "هذه كارثة. سيرى مديري هذا. سترى قطّتي هذا.",
          },
          {
            who: "Danny",
            en: "Kate, these people want burgers. And they want you to shout at me.",
            ar: "كيت، هؤلاء الناس يريدون برغر. ويريدونكِ أن تصرخي في وجهي.",
          },
          {
            en: "For the first time in four days, Kate laughed.",
            ar: "ولأول مرة منذ أربعة أيام، ضحكت كيت.",
          },
        ],
        question: {
          en: "Why do so many people come to the truck?",
          ar: "لماذا يأتي كل هؤلاء الناس إلى الشاحنة؟",
          options: [
            { en: "The food is free today", ar: "لأن الطعام مجاني اليوم" },
            { en: "Tony's truck is closed", ar: "لأن شاحنة توني مغلقة" },
            {
              en: "They saw a video of Kate and Danny's fight",
              ar: "لأنهم شاهدوا فيديو لشجار كيت وداني",
            },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "The Special",
        titleAr: "الوجبة الخاصة",
        lines: [
          {
            en: "In ten minutes, Danny invented a new burger: double meat, extra-hot peppers and a little flag that said SORRY.",
            ar: "في عشر دقائق، ابتكر داني برغراً جديداً: لحم مضاعف، وفلفل حارّ جداً، وعَلَم صغير مكتوب عليه «آسف».",
          },
          {
            en: "They called it the Angry Sister Special, and it sold out by half past eleven.",
            ar: "سمّياه «وجبة الأخت الغاضبة»، ونفدت قبل الحادية عشرة والنصف.",
          },
          {
            en: "Every customer wanted the same thing: a photo with Kate, looking furious.",
            ar: "كان كل زبون يريد الشيء نفسه: صورة مع كيت وهي تبدو غاضبة جداً.",
          },
          {
            en: "An old lady asked Kate to shout at her too, because her own children never called her.",
            ar: "وطلبت سيدة عجوز من كيت أن تصرخ عليها هي أيضاً، لأن أولادها لا يتصلون بها أبداً.",
          },
          {
            who: "Kate",
            en: "Call your mother more often! She's worried about you!",
            ar: "اتصلوا بأمّكم أكثر! إنها قلقة عليكم!",
          },
          {
            en: "The old lady clapped happily and paid for three burgers.",
            ar: "صفّقت السيدة العجوز بسعادة ودفعت ثمن ثلاث قطع برغر.",
          },
        ],
        question: {
          en: "Why did the old lady want Kate to shout at her?",
          ar: "لماذا أرادت السيدة العجوز أن تصرخ كيت عليها؟",
          options: [
            { en: "Her children never called her", ar: "لأن أولادها لا يتصلون بها أبداً" },
            { en: "Her burger was cold", ar: "لأن البرغر الذي أخذته كان بارداً" },
            { en: "She wanted to be in a video", ar: "لأنها أرادت أن تظهر في فيديو" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Know Your Enemy",
        titleAr: "اعرف عدوّك",
        lines: [
          {
            en: "Across the street, Big Tony stood beside his empty taco truck with his arms folded.",
            ar: "على الجانب الآخر من الشارع، وقف بيغ توني بجانب شاحنة التاكو الفارغة، عاقداً ذراعيه.",
          },
          {
            who: "Tony",
            en: "Twenty years I fought your father, and he never stole my customers like this!",
            ar: "عشرين عاماً حاربتُ أباكِ، ولم يسرق زبائني هكذا قط!",
          },
          {
            who: "Kate",
            en: "We're not stealing anybody. They came by themselves.",
            ar: "نحن لا نسرق أحداً. لقد جاؤوا من تلقاء أنفسهم.",
          },
          {
            en: "Tony said nothing. Then he crossed the street, waited in line for forty minutes and ordered an Angry Sister Special.",
            ar: "لم يقل توني شيئاً. ثم عبر الشارع، وانتظر في الطابور أربعين دقيقة، وطلب «وجبة الأخت الغاضبة».",
          },
          {
            who: "Tony",
            en: "It's for research. Know your enemy.",
            ar: "هذا لأغراض البحث. اعرف عدوّك.",
          },
          {
            who: "Tony",
            en: "Hmm. It's good. Too good. Your father would be proud, and I am furious.",
            ar: "همم. إنه جيد. جيد أكثر من اللازم. كان أبوكما سيفخر، وأنا غاضب جداً.",
          },
          {
            who: "Rosa",
            en: "He says that every time he likes something.",
            ar: "إنه يقول هذا كلما أعجبه شيء.",
          },
        ],
        question: {
          en: "What did Tony really think of the burger?",
          ar: "ما رأي توني الحقيقي في البرغر؟",
          options: [
            { en: "It was too hot to eat", ar: "أنه حارّ جداً لا يمكن أكله" },
            { en: "It was very good", ar: "أنه جيد جداً" },
            { en: "It was a copy of his tacos", ar: "أنه نسخة من التاكو الذي يصنعه" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Black Car",
        titleAr: "السيارة السوداء",
        lines: [
          {
            en: "In five days, the truck made more money than in the five months before. Kate counted it every night.",
            ar: "في خمسة أيام، جمعت الشاحنة مالاً أكثر مما جمعته في الأشهر الخمسة التي سبقتها. وكانت كيت تعدّه كل ليلة.",
          },
          {
            who: "Kate",
            en: "Eleven thousand dollars, Danny. Seven thousand more and the truck is ours. We can actually do this.",
            ar: "أحد عشر ألف دولار يا داني. سبعة آلاف أخرى وتصبح الشاحنة لنا. يمكننا فعلاً أن ننجح.",
          },
          {
            en: "That night she couldn't find the envelope with the day's money. It had been in the drawer under the counter.",
            ar: "في تلك الليلة لم تجد الظرف الذي فيه مال اليوم. كان في الدرج تحت المنضدة.",
          },
          {
            en: "She looked out of the window. Danny was standing next to a black car with its engine running.",
            ar: "نظرت من النافذة. كان داني واقفاً بجانب سيارة سوداء محرّكها يعمل.",
          },
          {
            en: "A hand came out of the car window. Danny put the envelope in it, and the car drove away.",
            ar: "امتدّت يد من نافذة السيارة. وضع داني الظرف فيها، وانطلقت السيارة.",
          },
          { who: "Kate", en: "Danny... what did you just do?", ar: "داني... ماذا فعلتَ للتو؟" },
        ],
        question: {
          en: "What did Danny give to the person in the black car?",
          ar: "ماذا أعطى داني للشخص الذي في السيارة السوداء؟",
          options: [
            { en: "A burger and a coffee", ar: "برغراً وقهوة" },
            { en: "The keys of the truck", ar: "مفاتيح الشاحنة" },
            { en: "The envelope with the day's money", ar: "الظرف الذي فيه مال اليوم" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "How did the video change things for the truck?",
      ar: "كيف غيّر الفيديو حال الشاحنة؟",
      options: [
        { en: "The inspector closed the truck", ar: "أغلقت المفتشة الشاحنة" },
        { en: "The truck suddenly had many customers", ar: "صار للشاحنة فجأة زبائن كثيرون" },
        { en: "Tony bought the truck", ar: "اشترى توني الشاحنة" },
      ],
      answer: 1,
    },
    words: [
      { word: "peppers", sentence: "extra-hot ___ and a little flag", hintAr: "فلفل." },
      { word: "sword", sentence: "like a ___", hintAr: "سيف." },
      { word: "dramatic", sentence: "Somebody had added ___ music.", hintAr: "درامي، مثير." },
      { word: "folded", sentence: "with his arms ___", hintAr: "معقودتان (الذراعان)." },
      { word: "clapped", sentence: "The old lady ___ happily", hintAr: "صفّق." },
    ],
  },
  {
    slug: "eight-months",
    order: 24,
    level: "B1",
    tone: "serious",
    icon: "smartphone",
    title: "Eight Months",
    titleAr: "ثمانية أشهر",
    summary:
      "Danny finally tells the truth about the money, the black car and the promise he made to his father.",
    summaryAr: "يقول داني أخيراً الحقيقة عن المال، والسيارة السوداء، والوعد الذي قطعه لأبيه.",
    cast: { Kate: "ash", Danny: "russ", "Mr. Hart": "calm-male" },
    sections: [
      {
        title: "Six in the Morning",
        titleAr: "السادسة صباحاً",
        lines: [
          {
            en: "Kate waited for her brother in the truck at six in the morning, with the empty drawer open in front of her.",
            ar: "انتظرت كيت أخاها في الشاحنة في السادسة صباحاً، والدرج الفارغ مفتوح أمامها.",
          },
          {
            who: "Kate",
            en: "Two thousand three hundred dollars, Danny. Who was in that car?",
            ar: "ألفان وثلاثمئة دولار يا داني. من كان في تلك السيارة؟",
          },
          {
            who: "Danny",
            en: "His name is Marcus. He's my friend from college. I owed him money.",
            ar: "اسمه ماركوس. إنه صديقي من الجامعة. كنتُ مديناً له بمال.",
          },
          {
            who: "Kate",
            en: "More debts? How many people do you owe money to?",
            ar: "ديون أخرى؟ لكم شخصاً أنت مدين بالمال؟",
          },
          {
            who: "Danny",
            en: "Nobody. Not anymore. That was the last payment.",
            ar: "لا أحد. ليس بعد الآن. كانت تلك آخر دفعة.",
          },
          {
            en: "He sat down on an upside-down bucket and looked at his hands for a long time.",
            ar: "جلس على دلو مقلوب وظلّ ينظر إلى يديه وقتاً طويلاً.",
          },
        ],
        question: {
          en: "Who was the man in the black car?",
          ar: "من كان الرجل الذي في السيارة السوداء؟",
          options: [
            { en: "A man from the bank", ar: "رجل من البنك" },
            { en: "Danny's friend from college", ar: "صديق داني من الجامعة" },
            { en: "Tony's cousin", ar: "ابن عمّ توني" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The App",
        titleAr: "التطبيق",
        lines: [
          {
            who: "Danny",
            en: "It started with a betting app on my phone. Ten dollars on a football game. I won, and it felt amazing.",
            ar: "بدأ الأمر بتطبيق مراهنات على هاتفي. عشرة دولارات على مباراة كرة قدم. ربحتُ، وكان الشعور رائعاً.",
          },
          {
            who: "Danny",
            en: "Then I lost, and I bet again to win it back. And again. And again.",
            ar: "ثم خسرت، فراهنتُ مرة أخرى لأستعيد ما خسرته. ومرة أخرى. ومرة أخرى.",
          },
          {
            who: "Danny",
            en: "In one year I lost fifteen thousand dollars. I lied to everybody. I even borrowed from Marcus.",
            ar: "في سنة واحدة خسرتُ خمسة عشر ألف دولار. كذبتُ على الجميع. حتى إنني اقترضتُ من ماركوس.",
          },
          {
            en: "Kate wanted to shout, but the words didn't come. Her little brother looked about twelve years old.",
            ar: "أرادت كيت أن تصرخ، لكن الكلمات لم تخرج. بدا أخوها الصغير كأنه في الثانية عشرة من عمره.",
          },
          {
            who: "Danny",
            en: "Dad found out in March. He didn't shout either. He just took the loan and made me promise.",
            ar: "عرف أبي في مارس. هو أيضاً لم يصرخ. أخذ القرض فقط وجعلني أعده.",
          },
          { who: "Kate", en: "Promise what?", ar: "أن تعده بماذا؟" },
          {
            who: "Danny",
            en: "No more bets, and a meeting every Thursday. I haven't gambled for eight months.",
            ar: "لا مراهنات بعد اليوم، واجتماع كل يوم خميس. لم أقامر منذ ثمانية أشهر.",
          },
        ],
        question: {
          en: "How did Danny's problem begin?",
          ar: "كيف بدأت مشكلة داني؟",
          options: [
            { en: "With a small bet that he won", ar: "برهان صغير ربحه" },
            { en: "With an expensive new car", ar: "بسيارة جديدة غالية" },
            { en: "With a loan from Marcus", ar: "بقرض من ماركوس" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "No More Secrets",
        titleAr: "لا مزيد من الأسرار",
        lines: [
          {
            who: "Kate",
            en: "Why didn't you tell me? I'm your sister.",
            ar: "لماذا لم تخبرني؟ أنا أختك.",
          },
          {
            who: "Danny",
            en: "Because you're perfect, Kate. Good job, good grades, never a mistake. I was ashamed.",
            ar: "لأنكِ مثالية يا كيت. عمل جيد، ودرجات جيدة، ولا خطأ أبداً. كنتُ أشعر بالخجل.",
          },
          {
            who: "Kate",
            en: "Perfect? I kicked a generator on Monday. Three million people know me as the Angry Sister.",
            ar: "مثالية؟ ركلتُ مولّداً يوم الإثنين. ثلاثة ملايين شخص يعرفونني باسم «الأخت الغاضبة».",
          },
          {
            en: "Danny laughed, and then he was crying, and then they were both doing a little of each.",
            ar: "ضحك داني، ثم صار يبكي، ثم صار الاثنان يضحكان ويبكيان معاً.",
          },
          {
            who: "Kate",
            en: "No more secrets. From now on we tell each other everything. Even the stupid things.",
            ar: "لا مزيد من الأسرار. من الآن فصاعداً نخبر بعضنا بكل شيء. حتى الأشياء السخيفة.",
          },
          {
            who: "Danny",
            en: "Okay. Yesterday I put pickles in your burger. You hate pickles.",
            ar: "حسناً. أمس وضعتُ مخللاً في البرغر الخاص بكِ. وأنتِ تكرهين المخلل.",
          },
        ],
        question: {
          en: "Why didn't Danny tell Kate about his problem?",
          ar: "لماذا لم يخبر داني كيت بمشكلته؟",
          options: [
            { en: "Dad told him not to", ar: "لأن أباه طلب منه ألّا يفعل" },
            { en: "She was too busy in Chicago", ar: "لأنها كانت مشغولة جداً في شيكاغو" },
            { en: "He felt ashamed next to her", ar: "لأنه كان يشعر بالخجل أمامها" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Tuesday Again",
        titleAr: "الثلاثاء مرة أخرى",
        lines: [
          {
            en: "Kate counted the money again. They had eight thousand seven hundred dollars, and only eight days left.",
            ar: "عدّت كيت المال مرة أخرى. كان لديهما ثمانية آلاف وسبعمئة دولار، ولم يبقَ إلا ثمانية أيام.",
          },
          {
            en: "The video was getting old, and the line was getting shorter every day.",
            ar: "كان الفيديو يفقد جدّته، وكان الطابور يقصر يوماً بعد يوم.",
          },
          {
            en: "At two o'clock, Mr. Hart arrived in his grey suit. Kate brought soup and two coffees, and this time she sat down in Dad's chair.",
            ar: "في الثانية، وصل السيد هارت ببدلته الرمادية. أحضرت كيت الحساء وفنجانَي القهوة، وهذه المرة جلست على كرسي أبيها.",
          },
          {
            who: "Kate",
            en: "Mr. Hart, who are you? And how did you know about Danny?",
            ar: "سيد هارت، من أنت؟ وكيف عرفتَ بأمر داني؟",
          },
          {
            who: "Mr. Hart",
            en: "Your father told me everything. Every Tuesday, for two years.",
            ar: "أبوكِ أخبرني بكل شيء. كل يوم ثلاثاء، طوال سنتين.",
          },
          {
            who: "Mr. Hart",
            en: "And I told him everything too. Drink your coffee. It's a long story.",
            ar: "وأنا أيضاً أخبرته بكل شيء. اشربي قهوتكِ. إنها قصة طويلة.",
          },
        ],
        question: {
          en: "What was different about this Tuesday?",
          ar: "ما الذي كان مختلفاً في هذا الثلاثاء؟",
          options: [
            { en: "Mr. Hart didn't come", ar: "لم يأتِ السيد هارت" },
            { en: "Kate sat in her father's chair", ar: "جلست كيت على كرسي أبيها" },
            { en: "Mr. Hart ordered tacos", ar: "طلب السيد هارت تاكو" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What did Dad make Danny promise?",
      ar: "بماذا جعل الأب داني يعده؟",
      options: [
        { en: "To sell the truck after one year", ar: "أن يبيع الشاحنة بعد سنة" },
        { en: "To pay Marcus before Christmas", ar: "أن يدفع لماركوس قبل عيد الميلاد" },
        {
          en: "No more bets, and a meeting every Thursday",
          ar: "ألّا يراهن بعد اليوم، وأن يحضر اجتماعاً كل خميس",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "owed", sentence: "I ___ him money.", hintAr: "كان مديناً له." },
      { word: "betting", sentence: "It started with a ___ app on my phone.", hintAr: "المراهنة." },
      {
        word: "gambled",
        sentence: "I haven't ___ for eight months.",
        hintAr: "قامَرَ، راهن بالمال.",
      },
      { word: "payment", sentence: "That was the last ___.", hintAr: "دفعة (من المال)." },
      { word: "secrets", sentence: "No more ___.", hintAr: "أسرار." },
    ],
  },
  {
    slug: "two-coffees",
    order: 25,
    level: "B1",
    tone: "inspiring",
    icon: "coffee",
    title: "Two Coffees",
    titleAr: "فنجانا قهوة",
    summary:
      "Mr. Hart tells the story of a hard winter and a big man with soup. Then, with three days left, someone wants to buy the truck.",
    summaryAr:
      "يروي السيد هارت قصة شتاء قاسٍ ورجل ضخم يحمل الحساء. ثم، قبل ثلاثة أيام من الموعد، يظهر من يريد شراء الشاحنة.",
    cast: { "Mr. Hart": "calm-male", Danny: "russ", Kate: "ash", Tony: "david" },
    sections: [
      {
        title: "Two Winters Ago",
        titleAr: "قبل شتاءين",
        lines: [
          {
            who: "Mr. Hart",
            en: "Two winters ago, I was homeless. I slept in my car behind Rosa's laundromat.",
            ar: "قبل شتاءين، كنتُ بلا مأوى. كنتُ أنام في سيارتي خلف مغسلة روزا.",
          },
          {
            who: "Mr. Hart",
            en: "I was an accountant for thirty years. Then the company closed, and at fifty-eight nobody wanted me.",
            ar: "عملتُ محاسباً ثلاثين عاماً. ثم أُغلقت الشركة، وفي الثامنة والخمسين لم يعد أحد يريدني.",
          },
          {
            who: "Mr. Hart",
            en: "I lost my apartment in October. I was too proud to tell my daughter.",
            ar: "خسرتُ شقتي في أكتوبر. وكان كبريائي أكبر من أن أخبر ابنتي.",
          },
          {
            en: "Kate looked at the grey suit. It was clean and carefully ironed, but very old.",
            ar: "نظرت كيت إلى البدلة الرمادية. كانت نظيفة ومكويّة بعناية، لكنها قديمة جداً.",
          },
          {
            who: "Mr. Hart",
            en: "One Tuesday, a big man knocked on my car window. He had soup and two coffees.",
            ar: "في أحد أيام الثلاثاء، طرق رجل ضخم نافذة سيارتي. كان يحمل حساءً وفنجانَي قهوة.",
          },
          {
            who: "Mr. Hart",
            en: "He said, I hate drinking coffee alone, so help me out. That was your father.",
            ar: "قال: «أكره أن أشرب القهوة وحدي، فساعدني». كان ذلك أباكِ.",
          },
        ],
        question: {
          en: "Why didn't Mr. Hart ask his daughter for help?",
          ar: "لماذا لم يطلب السيد هارت المساعدة من ابنته؟",
          options: [
            { en: "She lived in another country", ar: "لأنها كانت تعيش في بلد آخر" },
            { en: "He was too proud", ar: "لأن كبرياءه منعه" },
            { en: "They had a big argument", ar: "لأنهما تشاجرا شجاراً كبيراً" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Suit",
        titleAr: "البدلة",
        lines: [
          {
            who: "Mr. Hart",
            en: "He came every Tuesday. He never asked questions, and he never let me pay.",
            ar: "كان يأتي كل يوم ثلاثاء. لم يسأل أسئلة قط، ولم يسمح لي بالدفع أبداً.",
          },
          {
            who: "Mr. Hart",
            en: "In spring, he heard about a job at the hardware store. They needed a bookkeeper. He drove me to the interview.",
            ar: "في الربيع، سمع عن وظيفة في متجر العُدد. كانوا يحتاجون إلى ماسك دفاتر. فأخذني بسيارته إلى المقابلة.",
          },
          {
            who: "Mr. Hart",
            en: "And he bought me this suit. He said nobody gets a job in a sweater with holes.",
            ar: "واشترى لي هذه البدلة. قال إن أحداً لا يحصل على وظيفة بكنزة مثقوبة.",
          },
          {
            en: "Danny had stopped working. He stood at the grill, and behind him a burger was slowly burning.",
            ar: "كان داني قد توقف عن العمل. وقف عند الشوّاية، وخلفه قطعة برغر تحترق ببطء.",
          },
          {
            who: "Danny",
            en: "He told you about me. About the betting.",
            ar: "أخبرك عنّي. عن المراهنات.",
          },
          {
            who: "Mr. Hart",
            en: "He told me he was proud of you. Every Tuesday. Even in March.",
            ar: "أخبرني أنه فخور بك. كل يوم ثلاثاء. حتى في مارس.",
          },
        ],
        question: {
          en: "What did Frank tell Mr. Hart about Danny?",
          ar: "ماذا قال فرانك للسيد هارت عن داني؟",
          options: [
            { en: "That he was proud of him", ar: "أنه فخور به" },
            { en: "That he should sell the truck", ar: "أن عليه أن يبيع الشاحنة" },
            { en: "That he was a bad cook", ar: "أنه طبّاخ سيئ" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Three Days",
        titleAr: "ثلاثة أيام",
        lines: [
          {
            en: "Before he left, Mr. Hart put an envelope on the counter. Inside were two thousand dollars.",
            ar: "قبل أن يغادر، وضع السيد هارت ظرفاً على المنضدة. كان فيه ألفا دولار.",
          },
          {
            who: "Kate",
            en: "Mr. Hart, we can't take this. Dad's rules.",
            ar: "سيد هارت، لا يمكننا أن نأخذ هذا. قواعد أبي.",
          },
          {
            who: "Mr. Hart",
            en: "Your father's rules were for a man with nothing. I'm not that man anymore.",
            ar: "قواعد أبيكِ كانت لرجل لا يملك شيئاً. ولم أعد ذلك الرجل.",
          },
          {
            en: "Kate pushed the envelope back across the counter. It was the hardest thing she had done all month.",
            ar: "دفعت كيت الظرف عائداً عبر المنضدة. كان ذلك أصعب ما فعلته طوال الشهر.",
          },
          {
            en: "That evening she did the math one last time. Three days were left, and they were still five thousand dollars short.",
            ar: "في ذلك المساء حسبت الحساب للمرة الأخيرة. بقيت ثلاثة أيام، وكان لا يزال ينقصهما خمسة آلاف دولار.",
          },
          {
            who: "Kate",
            en: "Danny, I'm sorry. I'm posting the advert tonight.",
            ar: "داني، أنا آسفة. سأنشر الإعلان الليلة.",
          },
          {
            who: "Danny",
            en: "I know. It's okay. Dad would understand.",
            ar: "أعرف. لا بأس. كان أبي سيتفهّم.",
          },
        ],
        question: {
          en: "Why did Kate decide to post the advert?",
          ar: "لماذا قرّرت كيت نشر الإعلان؟",
          options: [
            { en: "Danny asked her to", ar: "لأن داني طلب منها ذلك" },
            { en: "Mr. Hart wanted to buy the truck", ar: "لأن السيد هارت أراد شراء الشاحنة" },
            {
              en: "They were still five thousand dollars short",
              ar: "لأنه كان لا يزال ينقصهما خمسة آلاف دولار",
            },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Buyer",
        titleAr: "المشتري",
        lines: [
          {
            en: "The advert was online for forty minutes before the phone rang.",
            ar: "بقي الإعلان على الإنترنت أربعين دقيقة فقط قبل أن يرنّ الهاتف.",
          },
          {
            en: "The buyer offered twenty-five thousand dollars in cash, but only if they sold the truck that same night.",
            ar: "عرض المشتري خمسة وعشرين ألف دولار نقداً، بشرط أن يبيعا الشاحنة في الليلة نفسها.",
          },
          {
            en: "Kate and Danny waited in the dark truck. At ten o'clock, they heard heavy footsteps crossing the street.",
            ar: "انتظرت كيت وداني في الشاحنة المظلمة. في العاشرة، سمعا خطوات ثقيلة تعبر الشارع.",
          },
          {
            en: "A big man knocked on the window. In one hand he had a bag of money, and in the other a plate of tacos.",
            ar: "طرق رجل ضخم على النافذة. كان في إحدى يديه كيس مال، وفي الأخرى طبق تاكو.",
          },
          {
            who: "Tony",
            en: "Good evening, kids. I'm here to buy your father's truck.",
            ar: "مساء الخير يا صغار. جئتُ لأشتري شاحنة أبيكما.",
          },
          {
            who: "Danny",
            en: "Tony? You? You want Dad's truck? So you can paint tacos all over it?",
            ar: "توني؟ أنت؟ تريد شاحنة أبي؟ لكي ترسم عليها التاكو في كل مكان؟",
          },
        ],
        question: {
          en: "Who wanted to buy the truck?",
          ar: "من الذي أراد شراء الشاحنة؟",
          options: [
            { en: "Mr. Hart", ar: "السيد هارت" },
            { en: "Big Tony", ar: "بيغ توني" },
            { en: "Marcus", ar: "ماركوس" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What did Frank do for Mr. Hart?",
      ar: "ماذا فعل فرانك للسيد هارت؟",
      options: [
        { en: "He gave him his old truck", ar: "أعطاه شاحنته القديمة" },
        {
          en: "He fed him every week and helped him find a job",
          ar: "كان يطعمه كل أسبوع وساعده على إيجاد عمل",
        },
        { en: "He lent him eighteen thousand dollars", ar: "أقرضه ثمانية عشر ألف دولار" },
      ],
      answer: 1,
    },
    words: [
      { word: "homeless", sentence: "Two winters ago, I was ___.", hintAr: "بلا مأوى، مشرّد." },
      { word: "accountant", sentence: "I was an ___ for thirty years.", hintAr: "محاسب." },
      { word: "ironed", sentence: "It was clean and carefully ___", hintAr: "مكويّ." },
      { word: "bookkeeper", sentence: "They needed a ___.", hintAr: "ماسك الدفاتر، محاسب صغير." },
      {
        word: "footsteps",
        sentence: "they heard heavy ___ crossing the street",
        hintAr: "وقع خطوات.",
      },
    ],
  },
  {
    slug: "the-war-jar",
    order: 26,
    level: "B1",
    tone: "funny",
    icon: "heart",
    title: "The War Jar",
    titleAr: "جرّة الحرب",
    summary:
      "Tony tells the truth about twenty years of war. The last day comes, and the money is almost there.",
    summaryAr: "يكشف توني حقيقة عشرين عاماً من الحرب. ويأتي اليوم الأخير، والمال يكاد يكتمل.",
    cast: { Tony: "david", Kate: "ash", Danny: "russ", Rosa: "zara", "Mr. Hart": "calm-male" },
    sections: [
      {
        title: "A Fake War",
        titleAr: "حرب مزيّفة",
        lines: [
          {
            who: "Tony",
            en: "Sit down. I'm not going to paint anything. I made a promise to your father.",
            ar: "اجلسا. لن أرسم شيئاً. لقد قطعتُ وعداً لأبيكما.",
          },
          {
            who: "Tony",
            en: "There was no war. We invented it twenty years ago, on a slow Sunday.",
            ar: "لم تكن هناك حرب. اخترعناها قبل عشرين عاماً، في يوم أحد هادئ.",
          },
          {
            who: "Tony",
            en: "Customers love a fight. They choose a side, and they come back every day to support it.",
            ar: "الزبائن يحبّون الشجار. يختارون طرفاً، ويعودون كل يوم ليدعموه.",
          },
          {
            who: "Tony",
            en: "Every Sunday night we played cards in my kitchen and laughed about it.",
            ar: "وكل ليلة أحد كنا نلعب الورق في مطبخي ونضحك على الأمر.",
          },
          {
            who: "Kate",
            en: "So the shouting, the loud music, the insults? All fake?",
            ar: "إذن الصراخ، والموسيقى العالية، والشتائم؟ كلها مزيّفة؟",
          },
          {
            who: "Tony",
            en: "All fake. Except about his onions. His onions really were terrible.",
            ar: "كلها مزيّفة. إلا ما قلته عن بصله. بصله كان فظيعاً فعلاً.",
          },
        ],
        question: {
          en: "Why did Frank and Tony invent the war?",
          ar: "لماذا اخترع فرانك وتوني الحرب؟",
          options: [
            { en: "Because customers love a fight", ar: "لأن الزبائن يحبون الشجار" },
            { en: "Because they really hated each other", ar: "لأنهما كانا يكرهان بعضهما فعلاً" },
            { en: "Because Rosa asked them to", ar: "لأن روزا طلبت منهما ذلك" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Jar",
        titleAr: "الجرّة",
        lines: [
          {
            who: "Tony",
            en: "Last year your father said: if I go first, don't let my kids sell the truck to a stranger.",
            ar: "قال لي أبوكما في السنة الماضية: إن رحلتُ قبلك، فلا تدع أولادي يبيعون الشاحنة لغريب.",
          },
          {
            who: "Tony",
            en: "So I came to buy it and keep it safe, until you were ready to take it back.",
            ar: "لذلك جئتُ لأشتريها وأحفظها، إلى أن تكونا مستعدّين لاستعادتها.",
          },
          {
            en: "Then he put a big glass jar on the counter. It was full of dollar bills.",
            ar: "ثم وضع على المنضدة جرّة زجاجية كبيرة. كانت مليئة بأوراق الدولار.",
          },
          {
            who: "Tony",
            en: "Every time one of us lost at cards, he paid into the war jar. Your father lost a lot.",
            ar: "كلما خسر أحدنا في الورق، دفع في جرّة الحرب. وأبوكما خسر كثيراً.",
          },
          {
            who: "Tony",
            en: "It's yours now. Three thousand two hundred dollars. I counted it twice.",
            ar: "إنها لكما الآن. ثلاثة آلاف ومئتا دولار. عددتها مرتين.",
          },
          {
            who: "Danny",
            en: "Then we need eighteen hundred dollars tomorrow. On a Tuesday. Without the video.",
            ar: "إذن نحتاج إلى ألف وثمانمئة دولار غداً. في يوم ثلاثاء. ومن دون الفيديو.",
          },
        ],
        question: {
          en: "What did Frank ask Tony to do?",
          ar: "ماذا طلب فرانك من توني أن يفعل؟",
          options: [
            { en: "To teach Danny to make tacos", ar: "أن يعلّم داني صنع التاكو" },
            { en: "To stop the loud music", ar: "أن يوقف الموسيقى العالية" },
            {
              en: "Not to let his kids sell the truck to a stranger",
              ar: "ألّا يدع أولاده يبيعون الشاحنة لغريب",
            },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "The Last Day",
        titleAr: "اليوم الأخير",
        lines: [
          {
            en: "The last day was a Tuesday. Everybody came: Mom, Rosa, half of Fourth Street, and even the old lady from the video.",
            ar: "كان اليوم الأخير يوم ثلاثاء. جاء الجميع: الأم، وروزا، ونصف الشارع الرابع، وحتى السيدة العجوز من الفيديو.",
          },
          {
            en: "Across the street, Tony put a sign on his own truck: TODAY, EAT AT BIG FRANK'S.",
            ar: "على الجانب الآخر من الشارع، علّق توني لافتة على شاحنته هو: «اليوم، كُلوا عند بيغ فرانك».",
          },
          {
            who: "Rosa",
            en: "One cheeseburger, no onions. And today I'm paying, so don't argue with me.",
            ar: "برغر بالجبن واحد، بلا بصل. واليوم أنا التي ستدفع، فلا تجادلاني.",
          },
          {
            en: "At six o'clock, Kate counted the money on the counter. Then she counted it again.",
            ar: "في السادسة، عدّت كيت المال على المنضدة. ثم عدّته مرة أخرى.",
          },
          {
            who: "Kate",
            en: "Seventeen thousand nine hundred and ninety. We're ten dollars short. Ten!",
            ar: "سبعة عشر ألفاً وتسعمئة وتسعون. ينقصنا عشرة دولارات. عشرة!",
          },
          {
            who: "Danny",
            en: "Check the floor! Check the fridge! Check my pockets!",
            ar: "فتّشي الأرض! فتّشي الثلاجة! فتّشي جيوبي!",
          },
        ],
        question: {
          en: "How did Tony help on the last day?",
          ar: "كيف ساعد توني في اليوم الأخير؟",
          options: [
            { en: "He cooked burgers in the truck", ar: "طبخ البرغر في الشاحنة" },
            {
              en: "He told people to eat at Big Frank's",
              ar: "طلب من الناس أن يأكلوا عند بيغ فرانك",
            },
            { en: "He gave Kate ten dollars", ar: "أعطى كيت عشرة دولارات" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Usual",
        titleAr: "المعتاد",
        lines: [
          {
            en: "Then a quiet voice came from the window. Mr. Hart was standing there in his grey suit.",
            ar: "ثم جاء صوت هادئ من النافذة. كان السيد هارت واقفاً هناك ببدلته الرمادية.",
          },
          {
            who: "Mr. Hart",
            en: "Good evening. I'd like the usual, please.",
            ar: "مساء الخير. أريد المعتاد من فضلكِ.",
          },
          {
            en: "Kate brought soup and two coffees. Mr. Hart put a ten-dollar bill on the tray.",
            ar: "أحضرت كيت الحساء وفنجانَي القهوة. فوضع السيد هارت ورقة من فئة عشرة دولارات على الصينية.",
          },
          {
            who: "Mr. Hart",
            en: "This isn't for the soup. It's for the coffee your father never let me buy.",
            ar: "هذه ليست ثمن الحساء. إنها ثمن القهوة التي لم يسمح لي أبوكِ أن أشتريها قط.",
          },
          {
            en: "Kate looked at the bill for a long moment. Then she took it, and all of Fourth Street cheered.",
            ar: "نظرت كيت إلى الورقة لحظة طويلة. ثم أخذتها، فهتف الشارع الرابع كله.",
          },
          {
            en: "A week later, the truck had a new sign: BIG FRANK'S, KATE AND DANNY. Kate was not going back to Chicago.",
            ar: "بعد أسبوع، صار على الشاحنة اسم جديد: «بيغ فرانك، كيت وداني». ولم تكن كيت عائدة إلى شيكاغو.",
          },
          {
            who: "Tony",
            en: "Welcome back to the war, kids! I'm turning the music up!",
            ar: "أهلاً بكما من جديد في الحرب يا صغار! سأرفع صوت الموسيقى!",
          },
        ],
        question: {
          en: "Why did Kate take Mr. Hart's money this time?",
          ar: "لماذا أخذت كيت مال السيد هارت هذه المرة؟",
          options: [
            { en: "It was for the coffee, not for help", ar: "لأنه كان ثمناً للقهوة، لا مساعدة" },
            { en: "The bank told her to", ar: "لأن البنك طلب منها ذلك" },
            { en: "Danny asked her to", ar: "لأن داني طلب منها ذلك" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "How does the story end for Kate?",
      ar: "كيف تنتهي القصة بالنسبة إلى كيت؟",
      options: [
        { en: "She sells the truck to Tony", ar: "تبيع الشاحنة لتوني" },
        { en: "She goes back to her job in Chicago", ar: "تعود إلى عملها في شيكاغو" },
        { en: "She stays and runs the truck with Danny", ar: "تبقى وتدير الشاحنة مع داني" },
      ],
      answer: 2,
    },
    words: [
      { word: "invented", sentence: "We ___ it twenty years ago", hintAr: "اخترع، ابتكر." },
      { word: "insults", sentence: "the loud music, the ___?", hintAr: "شتائم، إهانات." },
      { word: "fake", sentence: "All ___. Except about his onions.", hintAr: "مزيّف." },
      { word: "pockets", sentence: "Check my ___!", hintAr: "جيوب." },
      { word: "cheered", sentence: "all of Fourth Street ___", hintAr: "هتف فرحاً." },
    ],
  },
];

export const TRUCK_EXAMS: Record<string, PassageExamSeed> = {
  "thirty-days": [
    q(
      "How much money did Dad borrow from the bank?",
      "كم اقترض الأب من البنك؟",
      1,
      ["Six hundred dollars", "ستمئة دولار"],
      ["Eighteen thousand dollars", "ثمانية عشر ألف دولار"],
      ["Twenty thousand dollars", "عشرين ألف دولار"],
    ),
    tf("Rosa likes onions on her cheeseburger.", "تحب روزا البصل في برغر الجبن.", false),
    q(
      "What made the generator work again?",
      "ما الذي جعل المولّد يعمل من جديد؟",
      2,
      ["Danny talked to it nicely", "كلّمه داني بلطف"],
      ["Tony repaired it", "أصلحه توني"],
      ["Kate kicked it", "ركلته كيت"],
    ),
    tf("Danny thinks Big Tony's tacos are delicious.", "يرى داني أن تاكو بيغ توني لذيذ.", true),
    q(
      "What did the man in the grey suit leave on the counter?",
      "ماذا ترك الرجل ذو البدلة الرمادية على المنضدة؟",
      0,
      ["A hundred-dollar bill", "ورقة من فئة مئة دولار"],
      ["A letter for Kate", "رسالة لكيت"],
      ["His phone number", "رقم هاتفه"],
    ),
  ],
  "dads-notebook": [
    q(
      "Where did Kate find the notebook?",
      "أين وجدت كيت الدفتر؟",
      2,
      ["Under the driver's seat", "تحت مقعد السائق"],
      ["In her mother's kitchen", "في مطبخ أمها"],
      ["Behind the fridge", "خلف الثلاجة"],
    ),
    tf("The fridge was at the right temperature.", "كانت الثلاجة على درجة الحرارة الصحيحة.", false),
    q(
      "How much did the repairman want?",
      "كم طلب المصلّح؟",
      0,
      ["Nine hundred dollars", "تسعمئة دولار"],
      ["Two hundred dollars", "مئتي دولار"],
      ["Forty-eight dollars", "ثمانية وأربعين دولاراً"],
    ),
    tf(
      "The man in the grey suit is called Walter Hart.",
      "اسم الرجل ذي البدلة الرمادية والتر هارت.",
      true,
    ),
    q(
      "What did Kate do with the hundred-dollar bill?",
      "ماذا فعلت كيت بورقة المئة دولار؟",
      1,
      ["She paid for the repair with it", "دفعت به ثمن الإصلاح"],
      ["She gave it back to Mr. Hart", "أعادته إلى السيد هارت"],
      ["She gave it to Rosa", "أعطته لروزا"],
    ),
  ],
  "not-now": [
    q(
      "How much were Danny's debts?",
      "كم كانت ديون داني؟",
      2,
      ["Nine hundred dollars", "تسعمئة دولار"],
      ["Eighteen thousand dollars", "ثمانية عشر ألف دولار"],
      ["Fifteen thousand dollars", "خمسة عشر ألف دولار"],
    ),
    tf(
      "Danny told Kate the whole story in the kitchen.",
      "أخبر داني كيت بالقصة كلها في المطبخ.",
      false,
    ),
    q(
      "What did Rosa shout at them?",
      "بماذا صاحت روزا عليهما؟",
      0,
      ["To fight after lunch", "أن يتشاجرا بعد الغداء"],
      ["To give her free food", "أن يعطياها طعاماً مجانياً"],
      ["To move the truck", "أن يحرّكا الشاحنة"],
    ),
    tf("Kate pulled up a tomato plant by mistake.", "اقتلعت كيت شتلة طماطم بالخطأ.", true),
    q(
      "When did Kate plan to post the advert?",
      "متى كانت كيت تنوي نشر الإعلان؟",
      1,
      ["After lunch", "بعد الغداء"],
      ["In the morning", "في الصباح"],
      ["After thirty days", "بعد ثلاثين يوماً"],
    ),
  ],
  "the-angry-sister": [
    q(
      "How many views did the video have?",
      "كم مشاهدة كانت للفيديو؟",
      0,
      ["Three million", "ثلاثة ملايين"],
      ["Three thousand", "ثلاثة آلاف"],
      ["One hundred and fifty", "مئة وخمسين"],
    ),
    tf(
      "The Angry Sister Special sold out before noon.",
      "نفدت «وجبة الأخت الغاضبة» قبل الظهر.",
      true,
    ),
    q(
      "What did Tony say when he ordered?",
      "ماذا قال توني حين طلب؟",
      1,
      ["That he was very hungry", "إنه جائع جداً"],
      ["That it was for research", "إن ذلك لأغراض البحث"],
      ["That it was for Rosa", "إنه لروزا"],
    ),
    tf("Tony thought the burger was bad.", "رأى توني أن البرغر سيئ.", false),
    q(
      "How much money did they have after five days?",
      "كم كان لديهما من المال بعد خمسة أيام؟",
      2,
      ["Seven thousand dollars", "سبعة آلاف دولار"],
      ["Eighteen thousand dollars", "ثمانية عشر ألف دولار"],
      ["Eleven thousand dollars", "أحد عشر ألف دولار"],
    ),
  ],
  "eight-months": [
    q(
      "How much money did Danny give Marcus?",
      "كم أعطى داني ماركوس من المال؟",
      1,
      ["Fifteen thousand dollars", "خمسة عشر ألف دولار"],
      ["Two thousand three hundred dollars", "ألفين وثلاثمئة دولار"],
      ["Ten dollars", "عشرة دولارات"],
    ),
    tf("Danny's first bet was on a football game.", "كان أول رهان لداني على مباراة كرة قدم.", true),
    q(
      "When did Dad find out about the betting?",
      "متى عرف الأب بأمر المراهنات؟",
      0,
      ["In March", "في مارس"],
      ["At Christmas", "في عيد الميلاد"],
      ["Last week", "الأسبوع الماضي"],
    ),
    tf("Danny placed a bet last month.", "راهن داني الشهر الماضي.", false),
    q(
      "What did Danny confess as a joke?",
      "بماذا اعترف داني على سبيل المزاح؟",
      2,
      ["He broke the generator", "أنه كسر المولّد"],
      ["He posted the video", "أنه نشر الفيديو"],
      ["He put pickles in Kate's burger", "أنه وضع مخللاً في برغر كيت"],
    ),
  ],
  "two-coffees": [
    q(
      "What was Mr. Hart's job for thirty years?",
      "ماذا كان عمل السيد هارت طوال ثلاثين عاماً؟",
      2,
      ["Cook", "طبّاخ"],
      ["Bus driver", "سائق حافلة"],
      ["Accountant", "محاسب"],
    ),
    tf(
      "Mr. Hart told his daughter that he had lost his apartment.",
      "أخبر السيد هارت ابنته أنه خسر شقته.",
      false,
    ),
    q(
      "Where did Mr. Hart get his new job?",
      "أين حصل السيد هارت على عمله الجديد؟",
      0,
      ["At a hardware store", "في متجر للعُدد"],
      ["At Rosa's laundromat", "في مغسلة روزا"],
      ["At the bank", "في البنك"],
    ),
    tf(
      "Kate kept Mr. Hart's two thousand dollars.",
      "احتفظت كيت بالألفي دولار التي جاء بها السيد هارت.",
      false,
    ),
    q(
      "How much did the buyer offer for the truck?",
      "كم عرض المشتري ثمناً للشاحنة؟",
      1,
      ["Eighteen thousand dollars", "ثمانية عشر ألف دولار"],
      ["Twenty-five thousand dollars", "خمسة وعشرين ألف دولار"],
      ["Five thousand dollars", "خمسة آلاف دولار"],
    ),
  ],
  "the-war-jar": [
    q(
      "When did Frank and Tony play cards?",
      "متى كان فرانك وتوني يلعبان الورق؟",
      1,
      ["Every Tuesday afternoon", "كل ثلاثاء بعد الظهر"],
      ["Every Sunday night", "كل ليلة أحد"],
      ["Only at Christmas", "في عيد الميلاد فقط"],
    ),
    tf("Tony thought Frank's onions were great.", "رأى توني أن بصل فرانك رائع.", false),
    q(
      "How much money was in the war jar?",
      "كم كان في جرّة الحرب من المال؟",
      2,
      ["Ten dollars", "عشرة دولارات"],
      ["Eighteen hundred dollars", "ألف وثمانمئة دولار"],
      ["Three thousand two hundred dollars", "ثلاثة آلاف ومئتا دولار"],
    ),
    tf(
      "Rosa paid for her cheeseburger on the last day.",
      "دفعت روزا ثمن برغر الجبن في اليوم الأخير.",
      true,
    ),
    q(
      "What was the truck's new sign?",
      "ما الاسم الجديد الذي كُتب على الشاحنة؟",
      0,
      ["Big Frank's, Kate and Danny", "بيغ فرانك، كيت وداني"],
      ["The Angry Sister", "الأخت الغاضبة"],
      ["Tony and Frank", "توني وفرانك"],
    ),
  ],
};
