import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The seventh A2 series: "The Good Thief", seven episodes about somebody who breaks into houses and repairs things (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s6 (gen.mjs).
 */

export const GOOD_THIEF_EPISODES: PassageSeed[] = [
  {
    slug: "nothing-is-missing",
    order: 58,
    level: "A2",
    tone: "funny",
    icon: "house",
    title: "Nothing Is Missing",
    titleAr: "لا شيء مفقود",
    summary:
      "Somebody breaks into an old lady's house at night. He takes nothing, and he fixes the kitchen tap.",
    summaryAr: "يقتحم أحدهم بيت سيدة مسنّة في الليل. لا يأخذ شيئاً، ويُصلح صنبور المطبخ.",
    cast: {
      "Mrs. Potts": "autumn",
      Abby: "ash",
      "Chief Barnes": "david",
      "Mr. Flint": "calm-male",
    },
    sections: [
      {
        title: "The First Night",
        titleAr: "الليلة الأولى",
        lines: [
          {
            en: "It was Abby's first night as a police officer in Little Falls. The town was small, and nothing ever happened there.",
            ar: "كانت ليلة آبي الأولى شرطيةً في ليتل فولز. كانت البلدة صغيرة، ولا يحدث فيها شيء أبداً.",
          },
          { en: "At three in the morning, the phone rang.", ar: "في الثالثة صباحاً، رنّ الهاتف." },
          {
            who: "Mrs. Potts",
            en: "Hello? Is that the police? There was a thief in my house!",
            ar: "مرحباً؟ هل هذه الشرطة؟ كان في بيتي لص!",
          },
          {
            who: "Abby",
            en: "Don't touch anything! I'm coming!",
            ar: "لا تلمسي شيئاً! أنا قادمة!",
          },
          {
            en: "Abby drove so fast that she forgot her hat.",
            ar: "قادت آبي بسرعة كبيرة حتى إنها نسيت قبعتها.",
          },
        ],
        question: {
          en: "Why did Mrs. Potts call the police?",
          ar: "لماذا اتصلت السيدة بوتس بالشرطة؟",
          options: [
            { en: "She lost her hat", ar: "أضاعت قبعتها" },
            { en: "A thief came into her house", ar: "دخل لص إلى بيتها" },
            { en: "She heard a car", ar: "سمعت سيارة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Kitchen Tap",
        titleAr: "صنبور المطبخ",
        lines: [
          {
            who: "Abby",
            en: "What did the thief take, Mrs. Potts?",
            ar: "ماذا أخذ اللص يا سيدة بوتس؟",
          },
          {
            who: "Mrs. Potts",
            en: "That's the strange part. Nothing is missing.",
            ar: "هذا هو الجزء الغريب. لا شيء مفقود.",
          },
          {
            en: "Abby listened. The old kitchen was very quiet.",
            ar: "أصغت آبي. كان المطبخ القديم هادئاً جداً.",
          },
          {
            who: "Mrs. Potts",
            en: "You see? For five years, that tap went drip, drip, drip. Now it's fixed!",
            ar: "أترين؟ لخمس سنوات كان ذلك الصنبور يقطر، يقطر، يقطر. والآن أُصلح!",
          },
          {
            en: "On the table, there was an empty plate with some cookie crumbs.",
            ar: "على الطاولة كان هناك صحن فارغ عليه بعض فتات البسكويت.",
          },
        ],
        question: {
          en: "What did the thief do in the kitchen?",
          ar: "ماذا فعل اللص في المطبخ؟",
          options: [
            { en: "He broke a window", ar: "كسر نافذة" },
            { en: "He took the plates", ar: "أخذ الصحون" },
            { en: "He repaired the tap", ar: "أصلح الصنبور" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Report",
        titleAr: "التقرير",
        lines: [
          {
            en: "In the morning, Chief Barnes read Abby's report twice.",
            ar: "في الصباح، قرأ الرئيس بارنز تقرير آبي مرتين.",
          },
          {
            who: "Chief Barnes",
            en: '"The thief fixed the tap, ate a cookie and left." Is this a joke, Reed?',
            ar: '"أصلح اللص الصنبور وأكل بسكويتة وغادر." هل هذه نكتة يا ريد؟',
          },
          {
            who: "Abby",
            en: "No, sir. He washed his cup, too.",
            ar: "لا يا سيدي. وغسل كوبه أيضاً.",
          },
          {
            who: "Chief Barnes",
            en: "Nobody breaks into a house to help people.",
            ar: "لا أحد يقتحم بيتاً ليساعد الناس.",
          },
          {
            en: "He wasn't laughing. In fact, he looked a little afraid.",
            ar: "لم يكن يضحك. في الحقيقة، بدا خائفاً قليلاً.",
          },
        ],
        question: {
          en: "How did the chief feel after he read the report?",
          ar: "كيف شعر الرئيس بعد أن قرأ التقرير؟",
          options: [
            { en: "A little afraid", ar: "خائفاً قليلاً" },
            { en: "Very happy", ar: "سعيداً جداً" },
            { en: "Very tired", ar: "متعباً جداً" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Red Chair",
        titleAr: "الكرسي الأحمر",
        lines: [
          {
            en: "The next night, the phone rang again. It was Mr. Flint, the barber.",
            ar: "في الليلة التالية، رنّ الهاتف من جديد. كان السيد فلينت، الحلّاق.",
          },
          {
            who: "Mr. Flint",
            en: "Somebody was in my shop! My old red chair goes up and down again!",
            ar: "كان أحدهم في محلي! كرسيّي الأحمر القديم صار يرتفع وينزل من جديد!",
          },
          { who: "Abby", en: "And before tonight?", ar: "وقبل هذه الليلة؟" },
          {
            who: "Mr. Flint",
            en: "It was stuck for five years. My customers had to bend their knees!",
            ar: "كان عالقاً خمس سنوات. كان على زبائني أن يثنوا ركبهم!",
          },
          {
            en: "On the chair, there was a small piece of paper. Abby read it aloud.",
            ar: "كانت على الكرسي ورقة صغيرة. قرأتها آبي بصوت عالٍ.",
          },
          { en: "\"I'm sorry I'm late.\"", ar: '"آسف على التأخير."' },
        ],
        question: {
          en: "What did the thief leave on the chair?",
          ar: "ماذا ترك اللص على الكرسي؟",
          options: [
            { en: "A cookie", ar: "بسكويتة" },
            { en: "A short message", ar: "رسالة قصيرة" },
            { en: "Some money", ar: "بعض المال" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What is unusual about this thief?",
      ar: "ما غير المألوف في هذا اللص؟",
      options: [
        { en: "He only steals cookies", ar: "لا يسرق إلا البسكويت" },
        { en: "He calls the police himself", ar: "يتصل بالشرطة بنفسه" },
        { en: "He repairs things in people's homes", ar: "يُصلح الأشياء في بيوت الناس" },
      ],
      answer: 2,
    },
    words: [
      { word: "touch", sentence: "Don't ___ anything!", hintAr: "يلمس." },
      { word: "tap", sentence: "that ___ went drip, drip, drip.", hintAr: "صنبور." },
      { word: "crumbs", sentence: "an empty plate with some cookie ___.", hintAr: "فتات." },
      { word: "report", sentence: "Chief Barnes read Abby's ___ twice.", hintAr: "تقرير." },
      { word: "barber", sentence: "It was Mr. Flint, the ___.", hintAr: "حلّاق." },
    ],
  },
  {
    slug: "dear-thief",
    order: 59,
    level: "A2",
    tone: "funny",
    icon: "mail",
    title: "Dear Thief",
    titleAr: "عزيزي اللص",
    summary:
      "The whole town writes to the thief and bakes for him. Only one person really wants to catch him.",
    summaryAr: "تكتب البلدة كلها إلى اللص وتخبز له. شخص واحد فقط يريد حقاً أن يمسك به.",
    cast: {
      "Mrs. Potts": "autumn",
      Abby: "ash",
      "Chief Barnes": "david",
      "Mr. Flint": "calm-male",
    },
    sections: [
      {
        title: "Three Kinds of Cookies",
        titleAr: "ثلاثة أنواع من البسكويت",
        lines: [
          {
            en: "By Friday, the whole town knew about the good thief.",
            ar: "بحلول يوم الجمعة، كانت البلدة كلها تعرف عن اللص الطيّب.",
          },
          {
            en: "Nobody locked a door that night. Everybody left a window open.",
            ar: "لم يقفل أحد باباً في تلك الليلة. ترك الجميع نافذة مفتوحة.",
          },
          {
            en: '"Dear thief," wrote one family, "please fix our toaster. It burns everything."',
            ar: 'كتبت إحدى العائلات: "عزيزي اللص، من فضلك أصلح محمّصة الخبز. إنها تحرق كل شيء."',
          },
          {
            who: "Mrs. Potts",
            en: "I made him three kinds of cookies. He's too thin, I'm sure of it.",
            ar: "أعددتُ له ثلاثة أنواع من البسكويت. إنه نحيف جداً، أنا متأكدة.",
          },
          {
            who: "Abby",
            en: "Mrs. Potts, you have never seen him!",
            ar: "سيدة بوتس، أنتِ لم تريه قط!",
          },
        ],
        question: {
          en: "What did one family ask the thief to do?",
          ar: "ماذا طلبت إحدى العائلات من اللص؟",
          options: [
            { en: "Fix their toaster", ar: "أن يُصلح محمّصة الخبز" },
            { en: "Bake some cookies", ar: "أن يخبز البسكويت" },
            { en: "Close their window", ar: "أن يغلق نافذتهم" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "His Own List",
        titleAr: "قائمته الخاصة",
        lines: [
          {
            en: "But the thief didn't touch the toaster. He fixed a swing in a garden, and nobody had asked for that.",
            ar: "لكن اللص لم يلمس المحمّصة. أصلح أرجوحة في حديقة، ولم يطلب أحد ذلك.",
          },
          {
            who: "Abby",
            en: "He has his own list, Chief. All these things broke five years ago.",
            ar: "عنده قائمته الخاصة أيها الرئيس. كل هذه الأشياء تعطّلت قبل خمس سنوات.",
          },
          { en: "Chief Barnes dropped his coffee.", ar: "أسقط الرئيس بارنز قهوته." },
          {
            who: "Chief Barnes",
            en: "I don't care about lists. Catch him, Reed!",
            ar: "لا تهمني القوائم. أمسكي به يا ريد!",
          },
        ],
        question: {
          en: "What did Abby notice about the broken things?",
          ar: "ماذا لاحظت آبي في الأشياء المعطّلة؟",
          options: [
            { en: "They were all in kitchens", ar: "كانت كلها في مطابخ" },
            { en: "They all broke in the same year", ar: "تعطّلت كلها في السنة نفسها" },
            { en: "They were all very expensive", ar: "كانت كلها غالية جداً" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Behind the Coats",
        titleAr: "خلف المعاطف",
        lines: [
          {
            en: 'So Abby asked everybody one question: "What else broke five years ago?"',
            ar: 'لذلك طرحت آبي على الجميع سؤالاً واحداً: "ماذا تعطّل أيضاً قبل خمس سنوات؟"',
          },
          {
            en: '"My sewing machine," said the old tailor.',
            ar: 'قال الخيّاط العجوز: "ماكينة الخياطة عندي."',
          },
          {
            en: "That night, Abby hid behind the coats in the tailor's shop. She waited for hours.",
            ar: "في تلك الليلة، اختبأت آبي خلف المعاطف في محل الخيّاط. انتظرت ساعات.",
          },
          {
            en: "At two o'clock, a tall, thin person climbed in through the window with a toolbox.",
            ar: "في الثانية، دخل من النافذة شخص طويل نحيف يحمل صندوق أدوات.",
          },
          {
            en: "Mrs. Potts was right. He was too thin.",
            ar: "كانت السيدة بوتس على حق. كان نحيفاً جداً.",
          },
        ],
        question: {
          en: "Where did Abby wait for the thief?",
          ar: "أين انتظرت آبي اللص؟",
          options: [
            { en: "In Mrs. Potts's kitchen", ar: "في مطبخ السيدة بوتس" },
            { en: "At the police station", ar: "في مركز الشرطة" },
            { en: "In the tailor's shop", ar: "في محل الخيّاط" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Two Letters",
        titleAr: "حرفان",
        lines: [
          { who: "Abby", en: "Police! Don't move!", ar: "الشرطة! لا تتحرّك!" },
          {
            en: "The thief jumped out and ran. Abby ran after him through three gardens and one very cold pool.",
            ar: "قفز اللص خارجاً وركض. ركضت آبي خلفه عبر ثلاث حدائق ومسبح بارد جداً.",
          },
          {
            en: 'He was faster. But an old red hammer fell out of his toolbox. It had two letters on it: "G. B."',
            ar: 'كان أسرع منها. لكن مطرقة حمراء قديمة سقطت من صندوق أدواته. كان عليها حرفان: "ج. ب."',
          },
          {
            en: "In the morning, Abby showed it to Mr. Flint. His face went white.",
            ar: "في الصباح، عرضتها آبي على السيد فلينت. شحب وجهه.",
          },
          {
            who: "Mr. Flint",
            en: "That's George Bishop's hammer. But George died five years ago.",
            ar: "هذه مطرقة جورج بيشوب. لكن جورج مات قبل خمس سنوات.",
          },
        ],
        question: {
          en: "What did the thief lose?",
          ar: "ماذا فقد اللص؟",
          options: [
            { en: "A red hammer", ar: "مطرقة حمراء" },
            { en: "A white coat", ar: "معطفاً أبيض" },
            { en: "A letter", ar: "رسالة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What makes the end of this episode strange?",
      ar: "ما الذي يجعل نهاية هذه الحلقة غريبة؟",
      options: [
        { en: "The thief is the tailor", ar: "اللص هو الخيّاط" },
        { en: "The hammer belonged to a dead man", ar: "كانت المطرقة لرجل ميت" },
        { en: "Mr. Flint sold the hammer", ar: "باع السيد فلينت المطرقة" },
      ],
      answer: 1,
    },
    words: [
      { word: "toaster", sentence: "please fix our ___.", hintAr: "محمّصة خبز." },
      { word: "list", sentence: "He has his own ___, Chief.", hintAr: "قائمة." },
      { word: "catch", sentence: "___ him, Reed!", hintAr: "أمسك بـ." },
      { word: "tailor", sentence: 'My sewing machine," said the old ___.', hintAr: "خيّاط." },
      {
        word: "toolbox",
        sentence: "climbed in through the window with a ___.",
        hintAr: "صندوق أدوات.",
      },
    ],
  },
  {
    slug: "the-red-hammer",
    order: 60,
    level: "A2",
    tone: "serious",
    icon: "briefcase",
    title: "The Red Hammer",
    titleAr: "المطرقة الحمراء",
    summary: "Abby finds a closed shop with one ugly word on the door. Inside, there is a light.",
    summaryAr: "تجد آبي محلاً مغلقاً على بابه كلمة قبيحة. وفي الداخل ضوء.",
    cast: { "Mr. Flint": "calm-male", Abby: "ash", Rita: "zara" },
    sections: [
      {
        title: "Four Thousand Dollars",
        titleAr: "أربعة آلاف دولار",
        lines: [
          {
            who: "Mr. Flint",
            en: "George had the hardware shop on Main Street. He could fix anything.",
            ar: "كان لجورج محل الأدوات في الشارع الرئيسي. كان يستطيع أن يُصلح أي شيء.",
          },
          {
            who: "Mr. Flint",
            en: "The whole town gave him four thousand dollars.",
            ar: "أعطته البلدة كلها أربعة آلاف دولار.",
          },
          {
            who: "Mr. Flint",
            en: "It was the money for the carousel in the park. Then he died, and the money was gone.",
            ar: "كان المال لدوّامة الخيل في الحديقة. ثم مات، واختفى المال.",
          },
          { who: "Abby", en: "So he stole it? Are you sure?", ar: "إذن سرقه؟ هل أنت متأكد؟" },
          { en: "Mr. Flint looked at his shoes.", ar: "نظر السيد فلينت إلى حذائه." },
          { who: "Mr. Flint", en: "Well... everybody says so.", ar: "حسناً... الجميع يقول ذلك." },
        ],
        question: {
          en: "What happened to the town's money?",
          ar: "ماذا حدث لمال البلدة؟",
          options: [
            { en: "George gave it back", ar: "أعاده جورج" },
            { en: "It bought a new shop", ar: "اشترى محلاً جديداً" },
            { en: "It disappeared when George died", ar: "اختفى عندما مات جورج" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "One Ugly Word",
        titleAr: "كلمة قبيحة واحدة",
        lines: [
          {
            en: 'The hardware shop was closed and dark. On the door, there was one word in black paint: "THIEF".',
            ar: 'كان محل الأدوات مغلقاً ومظلماً. وعلى الباب كلمة واحدة بطلاء أسود: "لص".',
          },
          {
            en: "Abby looked through the dirty window. At the back, a small light was on.",
            ar: "نظرت آبي من النافذة المتّسخة. في الخلف كان ضوء صغير مضاءً.",
          },
          { en: "She pushed the door, and it opened.", ar: "دفعت الباب فانفتح." },
          {
            who: "Abby",
            en: "Hello? Police! Is anybody here?",
            ar: "مرحباً؟ الشرطة! هل من أحد هنا؟",
          },
          {
            en: "Then something hit her on the head. It was a broom.",
            ar: "ثم ضربها شيء على رأسها. كان مكنسة.",
          },
        ],
        question: {
          en: "What was on the door of the shop?",
          ar: "ماذا كان على باب المحل؟",
          options: [
            { en: "A bad word", ar: "كلمة سيّئة" },
            { en: "George's photo", ar: "صورة جورج" },
            { en: "A list of prices", ar: "قائمة أسعار" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "Not a Thief",
        titleAr: "ليس لصاً",
        lines: [
          { who: "Rita", en: "Get out of my father's shop!", ar: "اخرجي من محل أبي!" },
          {
            who: "Abby",
            en: "Ow! I'm a police officer! You're George's daughter?",
            ar: "آخ! أنا شرطية! أنتِ ابنة جورج؟",
          },
          {
            en: "The woman put down the broom, but she didn't say sorry.",
            ar: "أنزلت المرأة المكنسة، لكنها لم تعتذر.",
          },
          {
            who: "Rita",
            en: "My father was not a thief. But nobody here has said hello to us for five years.",
            ar: "لم يكن أبي لصاً. لكن لا أحد هنا يسلّم علينا منذ خمس سنوات.",
          },
          {
            who: "Rita",
            en: "My son is sixteen. He eats his lunch alone every single day.",
            ar: "ابني عمره ستة عشر عاماً. يأكل غداءه وحده كل يوم.",
          },
        ],
        question: {
          en: "How do people in the town treat Rita?",
          ar: "كيف يعامل أهل البلدة ريتا؟",
          options: [
            { en: "They visit her often", ar: "يزورونها كثيراً" },
            { en: "They don't speak to her", ar: "لا يكلّمونها" },
            { en: "They bring her cookies", ar: "يحضرون لها البسكويت" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Empty Place",
        titleAr: "المكان الفارغ",
        lines: [
          {
            en: "Abby looked at the wall. Every tool was clean and in its place.",
            ar: "نظرت آبي إلى الجدار. كانت كل أداة نظيفة وفي مكانها.",
          },
          {
            en: "Only one place was empty. It had the shape of a hammer.",
            ar: "مكان واحد فقط كان فارغاً. كان له شكل مطرقة.",
          },
          {
            who: "Abby",
            en: "Where is your son at night, Rita?",
            ar: "أين يكون ابنكِ في الليل يا ريتا؟",
          },
          { who: "Rita", en: "Eli? In bed, of course.", ar: "إيلاي؟ في سريره طبعاً." },
          {
            en: "Then Abby saw a boy's jacket on a chair. It was wet, and it smelled of cookies.",
            ar: "ثم رأت آبي سترة فتى على كرسي. كانت مبلّلة، وتفوح منها رائحة البسكويت.",
          },
        ],
        question: {
          en: "What was missing from the wall?",
          ar: "ما الذي كان ناقصاً من الجدار؟",
          options: [
            { en: "A photo", ar: "صورة" },
            { en: "A clock", ar: "ساعة" },
            { en: "A hammer", ar: "مطرقة" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why does Abby think that Eli is the thief?",
      ar: "لماذا تظن آبي أن إيلاي هو اللص؟",
      options: [
        {
          en: "Because of his wet jacket and the missing hammer",
          ar: "بسبب سترته المبلّلة والمطرقة الناقصة",
        },
        { en: "Because Rita told her", ar: "لأن ريتا أخبرتها" },
        { en: "Because he ran out of the shop", ar: "لأنه ركض خارج المحل" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "hardware",
        sentence: "George had the ___ shop on Main Street.",
        hintAr: "أدوات ومعدّات.",
      },
      {
        word: "carousel",
        sentence: "It was the money for the ___ in the park.",
        hintAr: "دوّامة الخيل.",
      },
      { word: "broom", sentence: "The woman put down the ___", hintAr: "مكنسة." },
      { word: "lunch", sentence: "He eats his ___ alone every single day.", hintAr: "غداء." },
      { word: "shape", sentence: "It had the ___ of a hammer.", hintAr: "شكل." },
    ],
  },
  {
    slug: "twelve-promises",
    order: 61,
    level: "A2",
    tone: "inspiring",
    icon: "book",
    title: "Twelve Promises",
    titleAr: "اثنا عشر وعداً",
    summary: "Abby waits for the thief in the dark. He is sixteen, and he has an old notebook.",
    summaryAr: "تنتظر آبي اللص في الظلام. عمره ستة عشر عاماً، ومعه دفتر قديم.",
    cast: { Abby: "ash", Eli: "russ" },
    sections: [
      {
        title: "Midnight",
        titleAr: "منتصف الليل",
        lines: [
          {
            en: "At midnight, a tall, thin boy came down the stairs of the shop with a toolbox.",
            ar: "عند منتصف الليل، نزل فتى طويل نحيف درج المحل ومعه صندوق أدوات.",
          },
          {
            en: "Abby was sitting in the dark. She turned on the light.",
            ar: "كانت آبي جالسة في الظلام. أضاءت المصباح.",
          },
          {
            who: "Abby",
            en: "Good evening, Eli. I think this is your hammer.",
            ar: "مساء الخير يا إيلاي. أظن أن هذه مطرقتك.",
          },
          {
            en: "This time, he didn't run. He sat down on the last stair.",
            ar: "هذه المرة لم يركض. جلس على آخر درجة.",
          },
          { who: "Eli", en: "Are you going to put me in jail?", ar: "هل ستضعينني في السجن؟" },
          {
            who: "Abby",
            en: "I don't know yet. First, I want to understand.",
            ar: "لا أعرف بعد. أولاً أريد أن أفهم.",
          },
        ],
        question: {
          en: "What did Eli do when he saw Abby?",
          ar: "ماذا فعل إيلاي عندما رأى آبي؟",
          options: [
            { en: "He jumped out of the window", ar: "قفز من النافذة" },
            { en: "He sat down", ar: "جلس" },
            { en: "He called his mother", ar: "نادى أمه" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Last Page",
        titleAr: "الصفحة الأخيرة",
        lines: [
          {
            who: "Eli",
            en: "This is Grandpa's notebook. It's full of promises.",
            ar: "هذا دفتر جدّي. إنه مليء بالوعود.",
          },
          {
            en: 'On the last page, there were twelve lines. "One: Mrs. Potts, kitchen tap. Two: Mr. Flint, red chair."',
            ar: 'في الصفحة الأخيرة اثنا عشر سطراً. "واحد: السيدة بوتس، صنبور المطبخ. اثنان: السيد فلينت، الكرسي الأحمر."',
          },
          {
            who: "Eli",
            en: "People asked him for help, and he always said yes. Then he died, and nobody finished the list.",
            ar: "كان الناس يطلبون منه المساعدة، وكان يقول نعم دائماً. ثم مات، ولم يُكمل أحد القائمة.",
          },
          {
            who: "Abby",
            en: "So you wrote, \"I'm sorry I'm late.\"",
            ar: 'لذلك كتبتَ: "آسف على التأخير."',
          },
          { who: "Eli", en: "Five years is very late.", ar: "خمس سنوات تأخير كبير." },
        ],
        question: {
          en: "Whose promises were in the notebook?",
          ar: "وعود من كانت في الدفتر؟",
          options: [
            { en: "His grandfather's", ar: "وعود جدّه" },
            { en: "Mrs. Potts's", ar: "وعود السيدة بوتس" },
            { en: "His mother's", ar: "وعود أمه" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "Doors and Windows",
        titleAr: "أبواب ونوافذ",
        lines: [
          {
            who: "Abby",
            en: "But why at night? Why don't you just knock?",
            ar: "لكن لماذا في الليل؟ لماذا لا تطرق الباب ببساطة؟",
          },
          {
            who: "Eli",
            en: "I knocked in March. Mrs. Potts saw my face, and she closed the door.",
            ar: "طرقتُ الباب في مارس. رأت السيدة بوتس وجهي، فأغلقت الباب.",
          },
          {
            en: "Abby thought of the three kinds of cookies on that same old lady's table.",
            ar: "فكّرت آبي في أنواع البسكويت الثلاثة على طاولة السيدة المسنّة نفسها.",
          },
          {
            who: "Eli",
            en: "Nobody here opens a door for a Bishop. But everybody opens a window for a thief.",
            ar: "لا أحد هنا يفتح باباً لشخص من عائلة بيشوب. لكن الجميع يفتح نافذة للص.",
          },
        ],
        question: {
          en: "Why did Eli work at night?",
          ar: "لماذا كان إيلاي يعمل في الليل؟",
          options: [
            { en: "He had school in the day", ar: "كانت عنده مدرسة في النهار" },
            { en: "He liked the dark", ar: "كان يحب الظلام" },
            {
              en: "People didn't want a Bishop in their homes",
              ar: "لم يُرد الناس أحداً من عائلة بيشوب في بيوتهم",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Number Twelve",
        titleAr: "رقم اثني عشر",
        lines: [
          {
            en: "There was a line through eleven of the promises. Only the last one was left.",
            ar: "كان هناك خط على أحد عشر وعداً. لم يبقَ إلا الأخير.",
          },
          {
            who: "Eli",
            en: "I don't understand number twelve. He wrote it the night before he died.",
            ar: "لا أفهم الرقم اثني عشر. كتبه في الليلة التي سبقت موته.",
          },
          {
            en: 'Abby read the short line twice. "Twelve: Monday. White horse."',
            ar: 'قرأت آبي السطر القصير مرتين. "اثنا عشر: الاثنين. الحصان الأبيض."',
          },
          {
            who: "Eli",
            en: "Nobody in Little Falls has a horse.",
            ar: "لا أحد في ليتل فولز عنده حصان.",
          },
          {
            who: "Abby",
            en: "That's not true, Eli. There are twenty of them in the park.",
            ar: "هذا غير صحيح يا إيلاي. هناك عشرون حصاناً في الحديقة.",
          },
        ],
        question: {
          en: "What did number twelve say?",
          ar: "ماذا كُتب في الرقم اثني عشر؟",
          options: [
            { en: '"Sunday. Red hammer."', ar: '"الأحد. المطرقة الحمراء."' },
            { en: '"Monday. White horse."', ar: '"الاثنين. الحصان الأبيض."' },
            { en: '"Friday. Kitchen tap."', ar: '"الجمعة. صنبور المطبخ."' },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Which horses is Abby talking about?",
      ar: "عن أي أحصنة تتكلّم آبي؟",
      options: [
        { en: "The wooden horses on the carousel", ar: "الأحصنة الخشبية في دوّامة الخيل" },
        { en: "The horses on Rita's farm", ar: "أحصنة مزرعة ريتا" },
        { en: "The horses of the police", ar: "أحصنة الشرطة" },
      ],
      answer: 0,
    },
    words: [
      { word: "jail", sentence: "Are you going to put me in ___?", hintAr: "سجن." },
      { word: "understand", sentence: "I don't ___ number twelve.", hintAr: "أفهم." },
      { word: "finished", sentence: "nobody ___ the list.", hintAr: "أكمل، أنهى." },
      { word: "lines", sentence: "there were twelve ___.", hintAr: "أسطر." },
      { word: "horse", sentence: "Nobody in Little Falls has a ___.", hintAr: "حصان." },
    ],
  },
  {
    slug: "the-white-horse",
    order: 62,
    level: "A2",
    tone: "serious",
    icon: "map",
    title: "The White Horse",
    titleAr: "الحصان الأبيض",
    summary:
      "A police officer and a thief climb over a fence at night. They are looking for a horse.",
    summaryAr: "شرطية ولص يتسلّقان سياجاً في الليل. إنهما يبحثان عن حصان.",
    cast: { Eli: "russ", Abby: "ash", "Chief Barnes": "david" },
    sections: [
      {
        title: "Over the Fence",
        titleAr: "فوق السياج",
        lines: [
          {
            en: "The park was closed at night, so they climbed over the fence. Abby tore her new uniform.",
            ar: "كانت الحديقة مغلقة في الليل، لذلك تسلّقا السياج. مزّقت آبي زيّها الجديد.",
          },
          { who: "Eli", en: "Can police officers do this?", ar: "هل يستطيع رجال الشرطة فعل هذا؟" },
          {
            who: "Abby",
            en: "No. Tonight I'm not a police officer. I'm just a person who likes horses.",
            ar: "لا. هذه الليلة لستُ شرطية. أنا مجرّد شخص يحب الأحصنة.",
          },
          {
            en: "The old carousel stood under the trees like a big sleeping animal.",
            ar: "كانت دوّامة الخيل القديمة تقف تحت الأشجار مثل حيوان كبير نائم.",
          },
        ],
        question: {
          en: "How did they get into the park?",
          ar: "كيف دخلا الحديقة؟",
          options: [
            { en: "Abby had a key", ar: "كان مع آبي مفتاح" },
            { en: "They climbed over the fence", ar: "تسلّقا السياج" },
            { en: "The chief opened the gate", ar: "فتح الرئيس البوابة" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Twenty Horses",
        titleAr: "عشرون حصاناً",
        lines: [
          {
            en: "There were twenty wooden horses under the dust. There was rust on the engine, and no bird sang there.",
            ar: "كان هناك عشرون حصاناً خشبياً تحت الغبار. كان الصدأ على المحرّك، ولم يكن طائر يغنّي هناك.",
          },
          {
            en: "Eli cleaned them with his sleeve, one after another. Grey. Black. Brown. Brown again.",
            ar: "نظّفها إيلاي بكمّه واحداً بعد آخر. رمادي. أسود. بنّي. بنّي من جديد.",
          },
          {
            who: "Eli",
            en: "Here! This one is white! And it has one blue eye.",
            ar: "هنا! هذا أبيض! وله عين زرقاء واحدة.",
          },
          {
            en: "He knocked on the horse's side. It sounded empty.",
            ar: "طرق على جانب الحصان. كان صوته فارغاً.",
          },
          {
            who: "Abby",
            en: "Of course. They have to be light. Look for a door!",
            ar: "بالطبع. يجب أن تكون خفيفة. ابحث عن باب!",
          },
        ],
        question: {
          en: "How did Eli clean the horses?",
          ar: "بماذا نظّف إيلاي الأحصنة؟",
          options: [
            { en: "With his sleeve", ar: "بكمّه" },
            { en: "With water", ar: "بالماء" },
            { en: "With a broom", ar: "بمكنسة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Under the Saddle",
        titleAr: "تحت السرج",
        lines: [
          {
            en: "Under the red saddle, there was a small door with four screws.",
            ar: "تحت السرج الأحمر كان هناك باب صغير بأربعة براغٍ.",
          },
          {
            who: "Eli",
            en: "Grandpa always hid things in strange places. He kept his cheese in his toolbox!",
            ar: "كان جدّي يخبّئ الأشياء دائماً في أماكن غريبة. كان يحتفظ بجبنه في صندوق أدواته!",
          },
          {
            en: "He laughed, and Abby laughed too. It was the first time she saw him happy.",
            ar: "ضحك، وضحكت آبي أيضاً. كانت أول مرة تراه سعيداً.",
          },
          {
            en: "Then he took out his screwdriver and opened the little door.",
            ar: "ثم أخرج مفكّه وفتح الباب الصغير.",
          },
          {
            en: "Inside, there was a fat brown envelope.",
            ar: "في الداخل، كان هناك ظرف بنّي سميك.",
          },
        ],
        question: {
          en: "Where was the small door?",
          ar: "أين كان الباب الصغير؟",
          options: [
            { en: "In the horse's head", ar: "في رأس الحصان" },
            { en: "Behind the engine", ar: "خلف المحرّك" },
            { en: "Under the saddle", ar: "تحت السرج" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
      {
        title: "The Lights",
        titleAr: "الأضواء",
        lines: [
          {
            en: "Eli opened it, and his smile disappeared. It was full of money.",
            ar: "فتحه إيلاي، فاختفت ابتسامته. كان مليئاً بالمال.",
          },
          {
            who: "Eli",
            en: "Four thousand dollars. So it's true. He really took it.",
            ar: "أربعة آلاف دولار. إذن الأمر صحيح. لقد أخذها حقاً.",
          },
          {
            who: "Abby",
            en: "Eli, wait. We don't know that.",
            ar: "إيلاي، انتظر. نحن لا نعرف ذلك.",
          },
          { en: "He dropped the envelope as if it was on fire.", ar: "أسقط الظرف كأنه يحترق." },
          {
            en: "At that moment, strong white lights came on all around them.",
            ar: "في تلك اللحظة، أُضيئت من حولهما أضواء بيضاء قوية.",
          },
          { who: "Chief Barnes", en: "Hands up! Both of you!", ar: "ارفعا أيديكما! كلاكما!" },
        ],
        question: {
          en: "How did Eli feel when he saw the money?",
          ar: "كيف شعر إيلاي عندما رأى المال؟",
          options: [
            { en: "Rich and happy", ar: "غنياً وسعيداً" },
            { en: "Very sad", ar: "حزيناً جداً" },
            { en: "Hungry", ar: "جائعاً" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What does Eli believe now about his grandfather?",
      ar: "ماذا يعتقد إيلاي الآن عن جدّه؟",
      options: [
        { en: "He is still alive", ar: "ما زال حياً" },
        { en: "He hated horses", ar: "كان يكره الأحصنة" },
        { en: "He was a thief after all", ar: "كان لصاً في النهاية" },
      ],
      answer: 2,
    },
    words: [
      { word: "rust", sentence: "There was ___ on the engine", hintAr: "صدأ." },
      { word: "sleeve", sentence: "Eli cleaned them with his ___", hintAr: "كُمّ." },
      { word: "saddle", sentence: "Under the red ___, there was a small door", hintAr: "سرج." },
      { word: "screwdriver", sentence: "he took out his ___", hintAr: "مفكّ." },
      { word: "brown", sentence: "there was a fat ___ envelope.", hintAr: "بنّي." },
    ],
  },
  {
    slug: "a-box-with-his-name",
    order: 63,
    level: "A2",
    tone: "serious",
    icon: "mail",
    title: "A Box with His Name",
    titleAr: "صندوق عليه اسمه",
    summary:
      "Everybody in town was sure about George Bishop. Nobody ever asked the right question.",
    summaryAr: "كان الجميع في البلدة متأكدين بشأن جورج بيشوب. لم يطرح أحد السؤال الصحيح قط.",
    cast: { "Chief Barnes": "david", Abby: "ash", Eli: "russ" },
    sections: [
      {
        title: "A Good Question",
        titleAr: "سؤال جيد",
        lines: [
          {
            who: "Chief Barnes",
            en: "I knew it. A Bishop, with the town's money in his hands.",
            ar: "كنتُ أعرف. واحد من عائلة بيشوب، ومال البلدة بين يديه.",
          },
          {
            who: "Eli",
            en: "I didn't know it was here! I swear!",
            ar: "لم أكن أعرف أنه هنا! أقسم!",
          },
          {
            who: "Abby",
            en: "Chief, think. A thief spends money. He doesn't leave it in a horse for his whole life.",
            ar: "فكّر أيها الرئيس. اللص ينفق المال. لا يتركه في حصان طوال حياته.",
          },
          {
            en: "The chief opened his mouth, and then he closed it again.",
            ar: "فتح الرئيس فمه، ثم أغلقه من جديد.",
          },
        ],
        question: {
          en: "What did Abby want the chief to understand?",
          ar: "ماذا أرادت آبي أن يفهم الرئيس؟",
          options: [
            {
              en: "A real thief doesn't hide money for years",
              ar: "اللص الحقيقي لا يخبّئ المال سنوات",
            },
            { en: "Eli needs more money", ar: "يحتاج إيلاي إلى مال أكثر" },
            { en: "The horse is very expensive", ar: "الحصان غالٍ جداً" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Small Note",
        titleAr: "الرسالة القصيرة",
        lines: [
          {
            en: "Abby shook the envelope, and a small note fell out.",
            ar: "هزّت آبي الظرف، فسقطت منه رسالة قصيرة.",
          },
          {
            en: '"For the new engine. It comes on Monday. The lock on my shop is broken, so this is a safer place. G. B."',
            ar: '"للمحرّك الجديد. يصل يوم الاثنين. قفل محلي مكسور، لذلك هذا مكان أكثر أماناً. ج. ب."',
          },
          {
            who: "Abby",
            en: "What day did your grandfather die, Eli?",
            ar: "في أي يوم مات جدّك يا إيلاي؟",
          },
          {
            who: "Eli",
            en: "On a Sunday. His heart stopped on Sunday morning.",
            ar: "يوم أحد. توقّف قلبه صباح الأحد.",
          },
          {
            en: "For a moment, nobody spoke. Only the wind moved the old horses.",
            ar: "للحظة لم يتكلّم أحد. كانت الريح وحدها تحرّك الأحصنة القديمة.",
          },
        ],
        question: {
          en: "Why was the money still in the horse?",
          ar: "لماذا كان المال لا يزال في الحصان؟",
          options: [
            { en: "George forgot about it", ar: "نسيه جورج" },
            { en: "Nobody wanted an engine", ar: "لم يُرد أحد محرّكاً" },
            { en: "George died before Monday", ar: "مات جورج قبل يوم الاثنين" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The First Voice",
        titleAr: "أول صوت",
        lines: [
          {
            en: "Chief Barnes took off his hat and sat down on a brown horse.",
            ar: "خلع الرئيس بارنز قبعته وجلس على حصان بنّي.",
          },
          {
            who: "Chief Barnes",
            en: "I was the first one who said it. I looked in his shop, I found no money, and I told everybody.",
            ar: "كنتُ أول من قال ذلك. بحثتُ في محله، ولم أجد مالاً، فأخبرتُ الجميع.",
          },
          {
            who: "Chief Barnes",
            en: "He was innocent, and I never looked again.",
            ar: "كان بريئاً، ولم أبحث مرة أخرى قط.",
          },
          {
            who: "Abby",
            en: "Is that why you were so nervous this week?",
            ar: "هل لهذا السبب كنتَ متوتراً جداً هذا الأسبوع؟",
          },
          {
            who: "Chief Barnes",
            en: "Only George could fix that tap. I thought he was back, and I was afraid.",
            ar: "جورج وحده كان يستطيع إصلاح ذلك الصنبور. ظننتُ أنه عاد، وخفت.",
          },
        ],
        question: {
          en: "What was the chief's mistake?",
          ar: "ما كان خطأ الرئيس؟",
          options: [
            { en: "He lost the money", ar: "أضاع المال" },
            { en: "He called George a thief too quickly", ar: "سمّى جورج لصاً بسرعة كبيرة" },
            { en: "He broke the lock", ar: "كسر القفل" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Monday",
        titleAr: "الاثنين",
        lines: [
          { who: "Eli", en: "Did the engine ever come?", ar: "هل وصل المحرّك في النهاية؟" },
          {
            en: "The chief looked at the ground for a long time.",
            ar: "نظر الرئيس إلى الأرض وقتاً طويلاً.",
          },
          {
            who: "Chief Barnes",
            en: "A big box came that Monday. It had George's name on it, so I didn't open it.",
            ar: "وصل صندوق كبير في ذلك الاثنين. كان عليه اسم جورج، فلم أفتحه.",
          },
          {
            who: "Chief Barnes",
            en: "It's still under the stairs at the police station.",
            ar: "ما زال تحت الدرج في مركز الشرطة.",
          },
          {
            en: "Eli picked up his grandfather's red hammer. He wasn't shaking any more.",
            ar: "التقط إيلاي مطرقة جدّه الحمراء. لم يعد يرتجف.",
          },
          {
            who: "Eli",
            en: "Then number twelve isn't finished.",
            ar: "إذن الرقم اثنا عشر لم ينتهِ.",
          },
        ],
        question: {
          en: "Where is the big box now?",
          ar: "أين الصندوق الكبير الآن؟",
          options: [
            { en: "At the police station", ar: "في مركز الشرطة" },
            { en: "In George's shop", ar: "في محل جورج" },
            { en: "Inside the carousel", ar: "داخل دوّامة الخيل" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What did they learn about George?",
      ar: "ماذا عرفوا عن جورج؟",
      options: [
        { en: "He wanted to leave the town", ar: "أراد أن يغادر البلدة" },
        {
          en: "He was keeping the money safe for the town",
          ar: "كان يحفظ المال للبلدة في مكان آمن",
        },
        { en: "He never bought an engine", ar: "لم يشترِ محرّكاً قط" },
      ],
      answer: 1,
    },
    words: [
      { word: "spends", sentence: "A thief ___ money.", hintAr: "ينفق." },
      { word: "engine", sentence: "For the new ___.", hintAr: "محرّك." },
      { word: "spoke", sentence: "For a moment, nobody ___.", hintAr: "تكلّم." },
      { word: "innocent", sentence: "He was ___, and I never looked again.", hintAr: "بريء." },
      {
        word: "ground",
        sentence: "The chief looked at the ___ for a long time.",
        hintAr: "الأرض.",
      },
    ],
  },
  {
    slug: "one-more-ride",
    order: 64,
    level: "A2",
    tone: "inspiring",
    icon: "sun",
    title: "One More Ride",
    titleAr: "جولة أخرى",
    summary: "An old engine, twenty horses and a town that has something to say. The last episode.",
    summaryAr: "محرّك قديم وعشرون حصاناً وبلدة عندها ما تقوله. الحلقة الأخيرة.",
    cast: {
      "Mrs. Potts": "autumn",
      Eli: "russ",
      "Chief Barnes": "david",
      Rita: "zara",
      Abby: "ash",
    },
    sections: [
      {
        title: "In the Daylight",
        titleAr: "في ضوء النهار",
        lines: [
          {
            en: "Eli worked on the engine in the middle of the park, in the middle of the day.",
            ar: "عمل إيلاي على المحرّك في وسط الحديقة، في وسط النهار.",
          },
          {
            en: "On the first morning, he was alone. People watched him from far away.",
            ar: "في الصباح الأول كان وحده. كان الناس يراقبونه من بعيد.",
          },
          {
            en: "On the second morning, somebody said his name. It was Mrs. Potts, with a plate of cookies.",
            ar: "في الصباح الثاني، نادى أحدهم اسمه. كانت السيدة بوتس، ومعها صحن بسكويت.",
          },
          { en: "Behind her stood half the town.", ar: "خلفها كان يقف نصف البلدة." },
          {
            who: "Mrs. Potts",
            en: "I closed my door in March, Eli. I'm so ashamed.",
            ar: "أغلقتُ بابي في مارس يا إيلاي. أنا خجلة جداً.",
          },
          { who: "Eli", en: "It's OK. I like your window.", ar: "لا بأس. تعجبني نافذتك." },
        ],
        question: {
          en: "Why did Mrs. Potts feel ashamed?",
          ar: "لماذا شعرت السيدة بوتس بالخجل؟",
          options: [
            { en: "Her cookies were bad", ar: "كان بسكويتها سيّئاً" },
            { en: "She lost George's hammer", ar: "أضاعت مطرقة جورج" },
            { en: "She didn't let Eli in", ar: "لم تسمح لإيلاي بالدخول" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Everybody Works",
        titleAr: "الجميع يعمل",
        lines: [
          {
            en: "Mr. Flint cut the grass around the carousel. The tailor made new flags for the roof.",
            ar: "قصّ السيد فلينت العشب حول دوّامة الخيل. وصنع الخيّاط أعلاماً جديدة للسقف.",
          },
          {
            en: "One family brought toast for everybody. It was completely black.",
            ar: "أحضرت إحدى العائلات خبزاً محمّصاً للجميع. كان أسود تماماً.",
          },
          {
            en: "On Main Street, a big man was painting the door of the hardware shop. The ugly word was gone.",
            ar: "في الشارع الرئيسي، كان رجل ضخم يطلي باب محل الأدوات. اختفت الكلمة القبيحة.",
          },
          {
            who: "Chief Barnes",
            en: "What color did your father like, Rita?",
            ar: "أي لون كان يحب أبوكِ يا ريتا؟",
          },
          { who: "Rita", en: "Green. And you missed a corner.", ar: "الأخضر. ونسيتَ زاوية." },
          {
            en: "She didn't smile, but she gave him a cup of coffee.",
            ar: "لم تبتسم، لكنها أعطته كوب قهوة.",
          },
        ],
        question: {
          en: "What did Chief Barnes do for Rita?",
          ar: "ماذا فعل الرئيس بارنز من أجل ريتا؟",
          options: [
            { en: "He painted her father's door", ar: "طلى باب محل أبيها" },
            { en: "He made her coffee", ar: "أعدّ لها القهوة" },
            { en: "He cut the grass", ar: "قصّ العشب" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Button",
        titleAr: "الزر",
        lines: [
          {
            en: "On Saturday, hundreds of people came to the park. Eli pushed the button.",
            ar: "يوم السبت، جاء مئات الناس إلى الحديقة. ضغط إيلاي الزر.",
          },
          { en: "Nothing happened.", ar: "لم يحدث شيء." },
          {
            en: "He took out his grandfather's red hammer and hit the engine once, very softly.",
            ar: "أخرج مطرقة جدّه الحمراء وضرب المحرّك ضربة واحدة خفيفة جداً.",
          },
          {
            en: "The lights came on, the music started, and twenty horses began to dance.",
            ar: "أُضيئت الأضواء، وبدأت الموسيقى، وأخذ عشرون حصاناً يرقص.",
          },
          {
            who: "Mrs. Potts",
            en: "The white one is mine! I waited seventy years for one more ride!",
            ar: "الأبيض لي! انتظرتُ سبعين سنة جولةً أخرى!",
          },
        ],
        question: {
          en: "What finally started the carousel?",
          ar: "ما الذي شغّل دوّامة الخيل أخيراً؟",
          options: [
            { en: "A new button", ar: "زر جديد" },
            { en: "One soft hit with the hammer", ar: "ضربة خفيفة بالمطرقة" },
            { en: "Four thousand dollars", ar: "أربعة آلاف دولار" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Last Report",
        titleAr: "التقرير الأخير",
        lines: [
          {
            en: "That evening, Abby wrote her report about the good thief.",
            ar: "في ذلك المساء، كتبت آبي تقريرها عن اللص الطيّب.",
          },
          {
            who: "Abby",
            en: '"The thief fixed twelve things in five weeks. Nothing is missing."',
            ar: '"أصلح اللص اثني عشر شيئاً في خمسة أسابيع. لا شيء مفقود."',
          },
          { who: "Chief Barnes", en: "And his name?", ar: "واسمه؟" },
          { who: "Abby", en: "Nobody saw his face, sir.", ar: "لم يرَ أحد وجهه يا سيدي." },
          {
            en: "At home, Eli drew a line through number twelve. Then he wrote a new line under it.",
            ar: "في البيت، رسم إيلاي خطاً على الرقم اثني عشر. ثم كتب تحته سطراً جديداً.",
          },
          { en: '"Thirteen: the toaster."', ar: '"ثلاثة عشر: محمّصة الخبز."' },
        ],
        question: {
          en: "What did Abby write about the thief's name?",
          ar: "ماذا قالت آبي عن اسم اللص؟",
          options: [
            { en: "It was George", ar: "إنه جورج" },
            { en: "It was a secret", ar: "إنه سر" },
            { en: "Nobody saw him", ar: "لم يره أحد" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the last line of the list tell us?",
      ar: "ماذا يخبرنا آخر سطر في القائمة؟",
      options: [
        {
          en: "Eli is going to help people like his grandfather",
          ar: "سيساعد إيلاي الناس مثل جدّه",
        },
        { en: "Eli is hungry", ar: "إيلاي جائع" },
        { en: "Eli wants to be a police officer", ar: "يريد إيلاي أن يصبح شرطياً" },
      ],
      answer: 0,
    },
    words: [
      { word: "grass", sentence: "Mr. Flint cut the ___ around the carousel.", hintAr: "عشب." },
      { word: "color", sentence: "What ___ did your father like, Rita?", hintAr: "لون." },
      { word: "hit", sentence: "___ the engine once, very softly.", hintAr: "ضرب." },
      { word: "music", sentence: "the ___ started", hintAr: "موسيقى." },
      { word: "ride", sentence: "I waited seventy years for one more ___!", hintAr: "جولة، ركوب." },
    ],
  },
];

export const GOOD_THIEF_EXAMS: Record<string, PassageExamSeed> = {
  "nothing-is-missing": [
    q(
      "What did Abby forget?",
      "ماذا نسيت آبي؟",
      0,
      ["Her hat", "قبعتها"],
      ["Her phone", "هاتفها"],
      ["Her keys", "مفاتيحها"],
    ),
    tf("Mrs. Potts's tap dripped for five years.", "ظل صنبور السيدة بوتس يقطر خمس سنوات.", true),
    q(
      "What was wrong with Mr. Flint's chair?",
      "ما مشكلة كرسي السيد فلينت؟",
      2,
      ["It was the wrong color", "كان لونه خاطئاً"],
      ["It was too small", "كان صغيراً جداً"],
      ["It didn't move", "لم يكن يتحرّك"],
    ),
    tf("The thief took Mrs. Potts's plates.", "أخذ اللص صحون السيدة بوتس.", false),
    q(
      "What did the paper on the chair say?",
      "ماذا كُتب على الورقة فوق الكرسي؟",
      1,
      ['"Thank you for the cookie"', '"شكراً على البسكويتة"'],
      ["\"I'm sorry I'm late\"", '"آسف على التأخير"'],
      ['"Don\'t call the police"', '"لا تتصل بالشرطة"'],
    ),
  ],
  "dear-thief": [
    q(
      "How many kinds of cookies did Mrs. Potts make?",
      "كم نوعاً من البسكويت أعدّت السيدة بوتس؟",
      1,
      ["One", "نوعاً واحداً"],
      ["Three", "ثلاثة"],
      ["Five", "خمسة"],
    ),
    tf(
      "The thief fixed the family's toaster that week.",
      "أصلح اللص محمّصة العائلة في ذلك الأسبوع.",
      false,
    ),
    q(
      "What was broken in the tailor's shop?",
      "ما الذي كان معطّلاً في محل الخيّاط؟",
      2,
      ["The window", "النافذة"],
      ["A swing", "أرجوحة"],
      ["The sewing machine", "ماكينة الخياطة"],
    ),
    tf("Abby ran through a swimming pool.", "ركضت آبي عبر مسبح.", true),
    q(
      "Who recognized the hammer?",
      "من تعرّف على المطرقة؟",
      0,
      ["Mr. Flint", "السيد فلينت"],
      ["Mrs. Potts", "السيدة بوتس"],
      ["Chief Barnes", "الرئيس بارنز"],
    ),
  ],
  "the-red-hammer": [
    q(
      "How much money did the town give George?",
      "كم من المال أعطت البلدة جورج؟",
      2,
      ["Four hundred dollars", "أربعمئة دولار"],
      ["One thousand dollars", "ألف دولار"],
      ["Four thousand dollars", "أربعة آلاف دولار"],
    ),
    tf("Rita hit Abby with a broom.", "ضربت ريتا آبي بمكنسة.", true),
    q(
      "Who is Rita?",
      "من هي ريتا؟",
      1,
      ["George's sister", "أخت جورج"],
      ["George's daughter", "ابنة جورج"],
      ["Mr. Flint's wife", "زوجة السيد فلينت"],
    ),
    tf("Eli has a lot of friends at school.", "عند إيلاي أصدقاء كثيرون في المدرسة.", false),
    q(
      "What did Eli's jacket smell of?",
      "رائحة ماذا كانت في سترة إيلاي؟",
      0,
      ["Cookies", "البسكويت"],
      ["Coffee", "القهوة"],
      ["Paint", "الطلاء"],
    ),
  ],
  "twelve-promises": [
    q(
      "Where was Abby waiting?",
      "أين كانت آبي تنتظر؟",
      0,
      ["In the dark shop", "في المحل المظلم"],
      ["In the park", "في الحديقة"],
      ["In her car", "في سيارتها"],
    ),
    tf("Eli knocked on Mrs. Potts's door in March.", "طرق إيلاي باب السيدة بوتس في مارس.", true),
    q(
      "How many promises were still not finished?",
      "كم وعداً لم يُنجز بعد؟",
      1,
      ["None", "لا شيء"],
      ["One", "وعد واحد"],
      ["Eleven", "أحد عشر"],
    ),
    tf("Eli's grandfather always said no.", "كان جدّ إيلاي يقول لا دائماً.", false),
    q(
      "When did George write number twelve?",
      "متى كتب جورج الرقم اثني عشر؟",
      2,
      ["On his birthday", "في عيد ميلاده"],
      ["In March", "في مارس"],
      ["The night before he died", "في الليلة التي سبقت موته"],
    ),
  ],
  "the-white-horse": [
    q(
      "What happened to Abby's uniform?",
      "ماذا حدث لزيّ آبي؟",
      2,
      ["She lost it", "أضاعته"],
      ["She gave it to Eli", "أعطته لإيلاي"],
      ["She tore it", "مزّقته"],
    ),
    tf("The white horse had one blue eye.", "كانت للحصان الأبيض عين زرقاء واحدة.", true),
    q(
      "Where did George keep his cheese?",
      "أين كان جورج يحتفظ بجبنه؟",
      0,
      ["In his toolbox", "في صندوق أدواته"],
      ["In the fridge", "في الثلاجة"],
      ["In a wooden horse", "في حصان خشبي"],
    ),
    tf("Eli put the money in his pocket.", "وضع إيلاي المال في جيبه.", false),
    q(
      "Who turned on the white lights?",
      "من أضاء الأضواء البيضاء؟",
      1,
      ["Mr. Flint", "السيد فلينت"],
      ["Chief Barnes", "الرئيس بارنز"],
      ["Rita", "ريتا"],
    ),
  ],
  "a-box-with-his-name": [
    q(
      "What was wrong with George's shop?",
      "ما المشكلة في محل جورج؟",
      1,
      ["The window was dirty", "كانت النافذة متّسخة"],
      ["The lock was broken", "كان القفل مكسوراً"],
      ["The light didn't work", "لم يكن الضوء يعمل"],
    ),
    tf("George died on a Monday.", "مات جورج يوم اثنين.", false),
    q(
      "What did the chief think when the tap was fixed?",
      "ماذا ظن الرئيس عندما أُصلح الصنبور؟",
      0,
      ["That George was back", "أن جورج عاد"],
      ["That Mrs. Potts was lying", "أن السيدة بوتس تكذب"],
      ["That Abby was the thief", "أن آبي هي اللص"],
    ),
    tf("The chief never opened the big box.", "لم يفتح الرئيس الصندوق الكبير قط.", true),
    q(
      "What was the four thousand dollars for?",
      "لأي شيء كانت الأربعة آلاف دولار؟",
      2,
      ["A new lock", "قفل جديد"],
      ["A white horse", "حصان أبيض"],
      ["A new engine", "محرّك جديد"],
    ),
  ],
  "one-more-ride": [
    q(
      "What color did George like?",
      "أي لون كان يحب جورج؟",
      0,
      ["Green", "الأخضر"],
      ["Red", "الأحمر"],
      ["Black", "الأسود"],
    ),
    tf(
      "The carousel started when Eli pushed the button.",
      "اشتغلت دوّامة الخيل عندما ضغط إيلاي الزر.",
      false,
    ),
    q(
      "What did the tailor make?",
      "ماذا صنع الخيّاط؟",
      2,
      ["A new uniform", "زيّاً جديداً"],
      ["A red saddle", "سرجاً أحمر"],
      ["New flags", "أعلاماً جديدة"],
    ),
    tf(
      "Mrs. Potts rode the carousel when she was a little girl.",
      "ركبت السيدة بوتس دوّامة الخيل عندما كانت طفلة صغيرة.",
      true,
    ),
    q(
      "How many things did the thief fix?",
      "كم شيئاً أصلح اللص؟",
      1,
      ["Five", "خمسة"],
      ["Twelve", "اثني عشر"],
      ["Twenty", "عشرين"],
    ),
  ],
};
