import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The sixth B2 series: "The Man from Velmora", seven episodes about a traveller with a perfect passport from a country that doesn't exist (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const VELMORA_EPISODES: PassageSeed[] = [
  {
    slug: "country-of-origin",
    order: 47,
    level: "B2",
    tone: "serious",
    icon: "plane",
    title: "Country of Origin",
    titleAr: "بلد المنشأ",
    summary:
      "A polite old man lands on the last flight of the night. His passport is perfect, and his country doesn't exist.",
    summaryAr: "رجل عجوز مهذّب يصل على آخر رحلة في الليل. جواز سفره مثالي، وبلده غير موجود.",
    cast: { Emil: "david", Quinn: "ash", Toby: "calm-male" },
    sections: [
      {
        title: "Desk Nine",
        titleAr: "المكتب التاسع",
        lines: [
          {
            en: "Officer Maeve Quinn had checked passports at desk nine for nineteen years, and nothing surprised her any more.",
            ar: "كانت الموظفة ميف كوين تفحص الجوازات في المكتب التاسع منذ تسعة عشر عاماً، ولم يعد شيء يفاجئها.",
          },
          {
            en: "The last passenger of the night was an old man with a small suitcase and beautifully polished shoes.",
            ar: "كان آخر مسافر في تلك الليلة رجلاً عجوزاً معه حقيبة صغيرة وحذاء ملمّع بعناية.",
          },
          {
            who: "Emil",
            en: "Good evening, officer. I hope I'm not keeping you from your dinner.",
            ar: "مساء الخير أيتها الموظفة. أرجو ألا أكون سبباً في تأخير عشائك.",
          },
          {
            en: "His passport was dark green, with a golden bell on the cover. Quinn held it under the lamp.",
            ar: "كان جواز سفره أخضر داكناً، وعلى غلافه جرس ذهبي. رفعته كوين تحت المصباح.",
          },
          {
            en: "The paper, the threads and the watermark were flawless. It was the finest passport she had ever touched.",
            ar: "كان الورق والخيوط والعلامة المائية بلا عيب. كان أجمل جواز سفر لمسته في حياتها.",
          },
        ],
        question: {
          en: "What impressed Quinn about the passport?",
          ar: "ما الذي أعجب كوين في جواز السفر؟",
          options: [
            { en: "How many countries it listed", ar: "عدد البلدان المذكورة فيه" },
            { en: "How old and damaged it was", ar: "كم كان قديماً وتالفاً" },
            { en: "How perfectly it had been made", ar: "كم كان متقن الصنع" },
            { en: "How strange the photograph looked", ar: "كم بدت الصورة غريبة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Country Not Found",
        titleAr: "البلد غير موجود",
        lines: [
          {
            en: "Then she typed the name of the country, and the computer thought about it for a long time.",
            ar: "ثم كتبت اسم البلد، وفكّر الحاسوب فيه طويلاً.",
          },
          {
            who: "Quinn",
            en: '"Velmora. Country not found." Toby, is the system down?',
            ar: '"فيلمورا. البلد غير موجود." توبي، هل النظام معطّل؟',
          },
          {
            en: "Toby had been in the job for six weeks, and he still loved every minute of it.",
            ar: "كان توبي في هذا العمل منذ ستة أسابيع، وما زال يحب كل دقيقة منه.",
          },
          {
            who: "Toby",
            en: "The system's fine. I've tried two atlases and a globe. There's no such place.",
            ar: "النظام سليم. جرّبتُ أطلسين ومجسّماً للكرة الأرضية. لا يوجد مكان كهذا.",
          },
          {
            en: "Quinn looked at the old man, who was waiting with his hat in his hands, like someone outside a headmaster's office.",
            ar: "نظرت كوين إلى العجوز الذي كان ينتظر وقبعته في يديه، كمن يقف خارج مكتب مدير المدرسة.",
          },
        ],
        question: {
          en: "What did the computer say about Velmora?",
          ar: "ماذا قال الحاسوب عن فيلمورا؟",
          options: [
            { en: "It could not find such a country", ar: "لم يجد بلداً كهذا" },
            { en: "It was closed to visitors", ar: "كان مغلقاً أمام الزوار" },
            { en: "It had changed its name", ar: "غيّر اسمه" },
            { en: "It issued only green passports", ar: "لا يصدر إلا جوازات خضراء" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Blue Part",
        titleAr: "الجزء الأزرق",
        lines: [
          {
            en: "In the interview room, the old man accepted a glass of water and thanked them twice.",
            ar: "في غرفة المقابلات، قبل العجوز كوب ماء وشكرهما مرتين.",
          },
          {
            who: "Quinn",
            en: "Mr. Sorin, a forged passport is a serious matter. Where are you really from?",
            ar: "سيد سورين، جواز السفر المزوّر أمر خطير. من أين أنت حقاً؟",
          },
          {
            who: "Emil",
            en: "It isn't forged. To forge something, you need an original.",
            ar: "إنه ليس مزوّراً. لتزوّر شيئاً، تحتاج إلى أصل.",
          },
          {
            en: "He leaned over Toby's map and put one finger gently on a small blue shape between two mountains.",
            ar: "انحنى فوق خريطة توبي ووضع إصبعاً واحداً برفق على شكل أزرق صغير بين جبلين.",
          },
          { who: "Emil", en: "There. I was born there.", ar: "هناك. وُلدتُ هناك." },
          { who: "Toby", en: "Sir, that's a lake.", ar: "سيدي، هذه بحيرة." },
        ],
        question: {
          en: "What did the old man point to on the map?",
          ar: "إلى ماذا أشار العجوز على الخريطة؟",
          options: [
            { en: "An airport", ar: "مطار" },
            { en: "An island", ar: "جزيرة" },
            { en: "A border", ar: "حدود" },
            { en: "A lake", ar: "بحيرة" },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "Today's News",
        titleAr: "أخبار اليوم",
        lines: [
          {
            en: "They emptied his suitcase on the table: two shirts, a jar of plum jam and a folded newspaper.",
            ar: "أفرغوا حقيبته على الطاولة: قميصان ومرطبان مربّى البرقوق وجريدة مطوية.",
          },
          {
            en: "Quinn could recognize forty languages by sight. She had never seen this one.",
            ar: "كانت كوين تستطيع أن تميّز أربعين لغة بالنظر. لم ترَ هذه من قبل.",
          },
          {
            en: "She understood only two things on the front page. The first was the date, which was today's.",
            ar: "لم تفهم إلا شيئين في الصفحة الأولى. الأول كان التاريخ، وكان تاريخ اليوم.",
          },
          {
            en: "The second was the photograph beneath the headline. It showed desk nine, and it showed her.",
            ar: "والثاني كان الصورة تحت العنوان. كانت تُظهر المكتب التاسع، وتُظهرها هي.",
          },
        ],
        question: {
          en: "What was so disturbing about the newspaper?",
          ar: "ما المقلق جداً في الجريدة؟",
          options: [
            { en: "It had been printed long ago", ar: "طُبعت منذ زمن بعيد" },
            { en: "It contained a picture of Quinn", ar: "كانت فيها صورة لكوين" },
            { en: "It described a terrible crime", ar: "وصفت جريمة فظيعة" },
            { en: "It was written in Quinn's language", ar: "كانت مكتوبة بلغة كوين" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why can't Quinn dismiss the old man as a simple criminal?",
      ar: "لماذا لا تستطيع كوين أن تعدّ العجوز مجرماً عادياً؟",
      options: [
        {
          en: "Too many details about him seem carefully real",
          ar: "تبدو تفاصيل كثيرة عنه حقيقية بعناية",
        },
        { en: "He has offered her a large bribe", ar: "عرض عليها رشوة كبيرة" },
        { en: "Toby has already met him before", ar: "التقى به توبي من قبل" },
        { en: "The computer has confirmed his story", ar: "أكّد الحاسوب قصته" },
      ],
      answer: 0,
    },
    words: [
      { word: "flawless", sentence: "the threads and the watermark were ___.", hintAr: "بلا عيب." },
      { word: "forged", sentence: "a ___ passport is a serious matter.", hintAr: "مزوّر." },
      { word: "jam", sentence: "a jar of plum ___", hintAr: "مربّى." },
      { word: "headline", sentence: "the photograph beneath the ___.", hintAr: "عنوان رئيسي." },
      { word: "atlases", sentence: "I've tried two ___ and a globe.", hintAr: "أطالس." },
    ],
  },
  {
    slug: "forty-words-for-rain",
    order: 48,
    level: "B2",
    tone: "serious",
    icon: "book",
    title: "Forty Words for Rain",
    titleAr: "أربعون كلمة للمطر",
    summary:
      "You can invent a country in an afternoon. Inventing a language that swears, jokes and rains is much harder.",
    summaryAr: "يمكنك أن تختلق بلداً في عصر واحد. أما اختلاق لغة تشتم وتمزح وتمطر فأصعب بكثير.",
    cast: { Pratt: "russ", Quinn: "ash", Finch: "autumn", Emil: "david", Toby: "calm-male" },
    sections: [
      {
        title: "The Director",
        titleAr: "المدير",
        lines: [
          {
            en: "Director Pratt arrived at midnight with his coat over his pyjamas and no patience whatsoever.",
            ar: "وصل المدير برات عند منتصف الليل ومعطفه فوق بيجامته، ومن دون أي صبر على الإطلاق.",
          },
          {
            who: "Pratt",
            en: "He's a madman with an excellent printer. Put him on the first plane out.",
            ar: "إنه مجنون عنده طابعة ممتازة. ضعوه على أول طائرة مغادرة.",
          },
          {
            who: "Quinn",
            en: "My photograph is in his newspaper, sir. I'd like to know what it says about me.",
            ar: "صورتي في جريدته يا سيدي. أودّ أن أعرف ماذا تقول عني.",
          },
          {
            who: "Pratt",
            en: "You have until eight in the morning. After that, he's somebody else's problem.",
            ar: "لديكِ حتى الثامنة صباحاً. بعدها يصبح مشكلة غيرنا.",
          },
        ],
        question: {
          en: "How did Pratt judge the old man?",
          ar: "كيف حكم برات على العجوز؟",
          options: [
            { en: "As a lunatic with good equipment", ar: "مجنون يملك معدّات جيدة" },
            { en: "As a dangerous foreign agent", ar: "عميل أجنبي خطير" },
            { en: "As a lost and hungry tourist", ar: "سائح تائه وجائع" },
            { en: "As a former employee of the airport", ar: "موظف سابق في المطار" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Untidy",
        titleAr: "فوضوية",
        lines: [
          {
            en: "At one o'clock, Professor Adele Finch hurried in. She spoke nineteen languages and was delighted to be awake.",
            ar: "في الواحدة، دخلت البروفيسورة أديل فينش مسرعة. كانت تتحدّث تسع عشرة لغة، وسعيدة بأنها مستيقظة.",
          },
          {
            who: "Finch",
            en: "Invented languages are easy to catch. They're as neat as a hotel bedroom.",
            ar: "اللغات المختلقة يسهل كشفها. إنها مرتّبة مثل غرفة فندق.",
          },
          {
            who: "Finch",
            en: "Real languages are untidy. They have exceptions, insults and words your grandmother won't explain.",
            ar: "اللغات الحقيقية فوضوية. فيها استثناءات وشتائم وكلمات لن تشرحها لك جدتك.",
          },
          {
            en: "So she asked Emil Sorin to insult her. He blushed, apologized in advance and did it magnificently.",
            ar: "لذلك طلبت من إميل سورين أن يشتمها. احمرّ وجهه، واعتذر مسبقاً، ثم فعل ذلك ببراعة.",
          },
        ],
        question: {
          en: "How can Finch recognize an invented language?",
          ar: "كيف تستطيع فينش أن تميّز لغة مختلقة؟",
          options: [
            { en: "It contains too many insults", ar: "تحتوي على شتائم كثيرة" },
            { en: "It is spoken only at night", ar: "لا يُتكلّم بها إلا ليلاً" },
            { en: "It borrows words from hotels", ar: "تستعير كلمات من الفنادق" },
            { en: "It is suspiciously regular and tidy", ar: "منتظمة ومرتّبة بشكل مريب" },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "Rain",
        titleAr: "المطر",
        lines: [
          {
            who: "Finch",
            en: "Tell me about the weather at home.",
            ar: "حدّثني عن الطقس في بلدك.",
          },
          {
            who: "Emil",
            en: 'We have forty words for rain. "Oshka" falls while the sun is shining. "Dremmel" has already decided to stop.',
            ar: 'عندنا أربعون كلمة للمطر. "أوشكا" يهطل والشمس مشرقة. و"دريمل" قرّر أن يتوقّف.',
          },
          {
            who: "Emil",
            en: '"Velisse" is the rain you hear from your bed when you don\'t have to get up.',
            ar: '"فيليس" هو المطر الذي تسمعه من سريرك حين لا تضطرّ إلى النهوض.',
          },
          {
            en: "Toby had stopped typing. He was thinking of a tin roof, and a house that had been sold.",
            ar: "كان توبي قد توقّف عن الكتابة. كان يفكّر في سقف من الصفيح، وفي بيت بيع منذ زمن.",
          },
          {
            who: "Toby",
            en: "We need that one. We really need that word.",
            ar: "نحن نحتاج هذه الكلمة. نحتاجها حقاً.",
          },
        ],
        question: {
          en: 'What does the word "velisse" describe?',
          ar: 'ماذا تصف كلمة "فيليس"؟',
          options: [
            { en: "Rain that floods the valley", ar: "مطراً يُغرق الوادي" },
            { en: "Rain enjoyed from a warm bed", ar: "مطراً نستمتع به من سرير دافئ" },
            { en: "Rain that falls in sunshine", ar: "مطراً يهطل تحت الشمس" },
            { en: "Rain that is about to stop", ar: "مطراً يوشك أن يتوقّف" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "One Mouth",
        titleAr: "فم واحد",
        lines: [
          {
            en: "By three o'clock, Finch had filled an entire notebook. Her hands were trembling, and not from coffee.",
            ar: "بحلول الثالثة، ملأت فينش دفتراً كاملاً. كانت يداها ترتجفان، وليس من القهوة.",
          },
          {
            who: "Finch",
            en: "It's genuine, Officer Quinn, and I have never heard it in my life. That ought to be impossible.",
            ar: "إنها حقيقية أيتها الموظفة كوين، ولم أسمعها في حياتي قط. كان يجب أن يكون هذا مستحيلاً.",
          },
          {
            who: "Finch",
            en: "A language doesn't survive in a single mouth. Somewhere, somebody must be answering him.",
            ar: "اللغة لا تعيش في فم واحد. لا بد أن أحداً في مكان ما يجيبه.",
          },
          {
            en: "Left alone, the old man began to hum a slow, sad tune.",
            ar: "حين تُرك وحده، بدأ العجوز يدندن لحناً بطيئاً حزيناً.",
          },
          {
            en: "And from the dark corridor, over the sound of a bucket, a woman's voice sang the second line.",
            ar: "ومن الممر المظلم، فوق صوت دلو، غنّى صوت امرأة السطر الثاني.",
          },
        ],
        question: {
          en: "Why did Finch believe there were other speakers?",
          ar: "لماذا اعتقدت فينش أن هناك متحدّثين آخرين؟",
          options: [
            { en: "Emil had given her their names", ar: "أعطاها إميل أسماءهم" },
            { en: "She had once visited their village", ar: "زارت قريتهم ذات مرة" },
            {
              en: "No language can live in just one person",
              ar: "لا يمكن للغة أن تعيش في شخص واحد",
            },
            { en: "The newspaper had many readers", ar: "كان للجريدة قرّاء كثيرون" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What has the night proved so far?",
      ar: "ماذا أثبتت الليلة حتى الآن؟",
      options: [
        { en: "That Emil is a brilliant liar", ar: "أن إميل كذّاب بارع" },
        { en: "That Pratt has known the truth all along", ar: "أن برات يعرف الحقيقة منذ البداية" },
        { en: "That Finch has forgotten a language", ar: "أن فينش نسيت لغة" },
        {
          en: "That the language is real and Emil isn't alone",
          ar: "أن اللغة حقيقية وأن إميل ليس وحده",
        },
      ],
      answer: 3,
    },
    words: [
      { word: "untidy", sentence: "Real languages are ___.", hintAr: "فوضوي، غير مرتّب." },
      { word: "insult", sentence: "she asked Emil Sorin to ___ her.", hintAr: "يشتم." },
      { word: "roof", sentence: "He was thinking of a tin ___", hintAr: "سقف." },
      { word: "exceptions", sentence: "They have ___, insults and words", hintAr: "استثناءات." },
      { word: "tune", sentence: "began to hum a slow, sad ___.", hintAr: "لحن." },
    ],
  },
  {
    slug: "the-night-cleaner",
    order: 49,
    level: "B2",
    tone: "serious",
    icon: "music",
    title: "The Night Cleaner",
    titleAr: "عاملة النظافة الليلية",
    summary:
      "Quinn has said good morning to Petra for fourteen years. She has never asked her where she comes from.",
    summaryAr: 'تقول كوين لبيترا "صباح الخير" منذ أربعة عشر عاماً. ولم تسألها قط من أين هي.',
    cast: { Emil: "david", Petra: "zara", Quinn: "ash", Toby: "calm-male" },
    sections: [
      {
        title: "Fourteen Years",
        titleAr: "أربعة عشر عاماً",
        lines: [
          {
            en: "Petra had been the night cleaner at the airport for fourteen years. Passengers looked through her as if she were glass.",
            ar: "كانت بيترا عاملة النظافة الليلية في المطار منذ أربعة عشر عاماً. كان المسافرون ينظرون من خلالها كأنها زجاج.",
          },
          {
            en: "Now she stood in the doorway of the interview room, and the water from her bucket was spreading across the floor.",
            ar: "والآن كانت واقفة عند باب غرفة المقابلات، والماء من دلوها ينتشر على الأرض.",
          },
          {
            en: "Emil rose slowly from his chair and said a single word. It sounded like a door opening.",
            ar: "نهض إميل ببطء عن كرسيه وقال كلمة واحدة. كان صوتها كصوت باب ينفتح.",
          },
          {
            who: "Petra",
            en: "You promised. You promised never to tell them.",
            ar: "لقد وعدت. وعدتَ ألا تخبرهم أبداً.",
          },
          {
            who: "Emil",
            en: "I was twenty-five, Petra. I promised a great many foolish things.",
            ar: "كنتُ في الخامسة والعشرين يا بيترا. وعدتُ بأشياء حمقاء كثيرة.",
          },
        ],
        question: {
          en: "How did passengers usually treat Petra?",
          ar: "كيف كان المسافرون يعاملون بيترا عادةً؟",
          options: [
            { en: "They asked her for directions", ar: "كانوا يسألونها عن الطريق" },
            { en: "They failed to notice her at all", ar: "لم يلاحظوها على الإطلاق" },
            { en: "They complained about her work", ar: "كانوا يشتكون من عملها" },
            { en: "They gave her small presents", ar: "كانوا يعطونها هدايا صغيرة" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: '"Unknown"',
        titleAr: '"غير معروف"',
        lines: [
          {
            en: "Quinn did something that wasn't in any regulation. She fetched a towel, dried the floor and made a pot of tea.",
            ar: "فعلت كوين شيئاً غير موجود في أي لائحة. أحضرت منشفة، وجفّفت الأرض، وأعدّت إبريق شاي.",
          },
          {
            who: "Quinn",
            en: "Fourteen years, and I've never asked where you're from. I'm ashamed of that.",
            ar: "أربعة عشر عاماً، ولم أسألكِ قط من أين أنتِ. أنا أخجل من ذلك.",
          },
          {
            who: "Petra",
            en: "Don't be. It's written on all my papers. Place of birth: unknown.",
            ar: "لا تخجلي. إنه مكتوب في كل أوراقي. مكان الولادة: غير معروف.",
          },
          {
            who: "Petra",
            en: "The first official asked me, and he couldn't find it on his list. So he chose a word that he could spell.",
            ar: "سألني الموظف الأول، ولم يجده في قائمته. فاختار كلمة يستطيع تهجئتها.",
          },
        ],
        question: {
          en: 'Why do Petra\'s papers say "unknown"?',
          ar: 'لماذا تقول أوراق بيترا "غير معروف"؟',
          options: [
            { en: "She had lost her memory as a child", ar: "فقدت ذاكرتها وهي طفلة" },
            { en: "She refused to answer the question", ar: "رفضت أن تجيب عن السؤال" },
            { en: "She was born on board an aeroplane", ar: "وُلدت على متن طائرة" },
            { en: "An official couldn't find her birthplace", ar: "لم يجد موظف مكان ولادتها" },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "A Kitchen Language",
        titleAr: "لغة مطبخ",
        lines: [
          {
            en: "She held the cup in both hands, and for a while she only listened to the rain on the runway.",
            ar: "أمسكت الكوب بيديها الاثنتين، ولفترة لم تفعل سوى الاستماع إلى المطر على المدرج.",
          },
          {
            who: "Petra",
            en: "After we were moved, the other children threw stones at anything that sounded foreign.",
            ar: "بعد أن نُقلنا، كان الأطفال الآخرون يرمون الحجارة على كل ما يبدو صوته غريباً.",
          },
          {
            who: "Petra",
            en: 'My mother said, "Keep it in the kitchen, where it\'s warm." So we spoke it only while we were cooking.',
            ar: 'قالت أمي: "احتفظوا بها في المطبخ، حيث الدفء." فلم نكن نتكلّمها إلا ونحن نطبخ.',
          },
          {
            who: "Toby",
            en: "And your own kids? Do they speak it?",
            ar: "وأولادك أنتِ؟ هل يتكلّمونها؟",
          },
          {
            who: "Petra",
            en: "They know the names of nine vegetables. That's all that is left of my country, young man. Nine vegetables.",
            ar: "يعرفون أسماء تسعة أنواع من الخضار. هذا كل ما بقي من بلدي أيها الشاب. تسعة أنواع من الخضار.",
          },
        ],
        question: {
          en: "Why did Petra's mother limit the language to the kitchen?",
          ar: "لماذا حصرت أم بيترا اللغة في المطبخ؟",
          options: [
            { en: "To protect her children from cruelty", ar: "لتحمي أولادها من القسوة" },
            { en: "To teach them how to cook properly", ar: "لتعلّمهم الطبخ جيداً" },
            { en: "To hide the language from their father", ar: "لتخفي اللغة عن والدهم" },
            { en: "To practise it with the neighbours", ar: "لتتدرّب عليها مع الجيران" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Post",
        titleAr: "البريد",
        lines: [
          {
            who: "Quinn",
            en: "Mr. Sorin says he printed one passport. Is that true?",
            ar: "يقول السيد سورين إنه طبع جواز سفر واحداً. هل هذا صحيح؟",
          },
          {
            en: "The two of them exchanged a look, the way children do when a vase has been broken.",
            ar: "تبادل الاثنان نظرة، كما يفعل الأطفال عندما تنكسر مزهرية.",
          },
          {
            who: "Emil",
            en: 'I never said "one". You didn\'t ask me how many.',
            ar: 'لم أقل "واحداً" قط. أنتِ لم تسأليني كم عددها.',
          },
          {
            en: "Petra dried her fingers, reached inside her blue uniform and laid something beside the teapot.",
            ar: "جفّفت بيترا أصابعها، ومدّت يدها داخل زيها الأزرق، ووضعت شيئاً بجانب إبريق الشاي.",
          },
          {
            en: "It was dark green, with a golden bell on the cover.",
            ar: "كان أخضر داكناً، وعلى غلافه جرس ذهبي.",
          },
          {
            who: "Petra",
            en: "Mine came by post, last Tuesday.",
            ar: "وصلني جوازي بالبريد، الثلاثاء الماضي.",
          },
        ],
        question: {
          en: "What did Petra put on the table?",
          ar: "ماذا وضعت بيترا على الطاولة؟",
          options: [
            { en: "A golden bell", ar: "جرساً ذهبياً" },
            { en: "An old family photograph", ar: "صورة عائلية قديمة" },
            { en: "A Velmoran passport of her own", ar: "جواز سفر فيلموري خاصاً بها" },
            { en: "A letter from her mother", ar: "رسالة من أمها" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does Petra's passport tell Quinn?",
      ar: "ماذا يخبر جواز بيترا كوين؟",
      options: [
        { en: "Petra is planning to leave her job", ar: "تخطّط بيترا لترك عملها" },
        { en: "There may be many more people like Emil", ar: "قد يكون هناك كثيرون مثل إميل" },
        { en: "The post office has made an error", ar: "ارتكب مكتب البريد خطأ" },
        { en: "Emil and Petra have never met before", ar: "لم يلتقِ إميل وبيترا من قبل" },
      ],
      answer: 1,
    },
    words: [
      { word: "bucket", sentence: "the water from her ___ was spreading", hintAr: "دلو." },
      { word: "ashamed", sentence: "I'm ___ of that.", hintAr: "خجول من فعله." },
      { word: "runway", sentence: "the rain on the ___.", hintAr: "مدرج الطائرات." },
      { word: "foreign", sentence: "anything that sounded ___.", hintAr: "أجنبي، غريب." },
      { word: "vase", sentence: "when a ___ has been broken.", hintAr: "مزهرية." },
    ],
  },
  {
    slug: "uninhabited",
    order: 50,
    level: "B2",
    tone: "serious",
    icon: "waves",
    title: "Uninhabited",
    titleAr: "غير مأهول",
    summary:
      "One word in one report made three hundred and twelve people disappear. Toby finds the page, and the signature under it.",
    summaryAr:
      "كلمة واحدة في تقرير واحد جعلت ثلاثمئة واثني عشر شخصاً يختفون. ويجد توبي الصفحة والتوقيع أسفلها.",
    cast: { Emil: "david", Petra: "zara", Toby: "calm-male", Quinn: "ash", Pratt: "russ" },
    sections: [
      {
        title: "The Bell",
        titleAr: "الجرس",
        lines: [
          {
            who: "Emil",
            en: "Under that water, there is a valley. It had one road, two bakeries and a bell that was always late.",
            ar: "تحت ذلك الماء وادٍ. كان فيه طريق واحد ومخبزان وجرس يتأخر دائماً.",
          },
          {
            who: "Emil",
            en: "We called ourselves a republic, mostly as a joke. We had a president, and he also repaired bicycles.",
            ar: "كنا نسمّي أنفسنا جمهورية، على سبيل المزاح غالباً. كان عندنا رئيس، وكان يصلح الدراجات أيضاً.",
          },
          {
            en: "Forty-one years ago, engineers arrived with maps, and the maps had already been coloured blue.",
            ar: "قبل واحد وأربعين عاماً، وصل مهندسون ومعهم خرائط، وكانت الخرائط ملوّنة بالأزرق مسبقاً.",
          },
          {
            who: "Petra",
            en: "They wanted a dam. The city was thirsty, and we were in the way.",
            ar: "أرادوا سداً. كانت المدينة عطشى، وكنا نحن في الطريق.",
          },
        ],
        question: {
          en: "Why was the valley flooded?",
          ar: "لماذا أُغرق الوادي؟",
          options: [
            { en: "A terrible storm broke the bridge", ar: "حطّمت عاصفة فظيعة الجسر" },
            { en: "The people had asked for a lake", ar: "طلب الناس بحيرة" },
            { en: "A city needed the water", ar: "احتاجت مدينة إلى الماء" },
            { en: "The bakeries had been abandoned", ar: "هُجر المخبزان" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Trucks at Night",
        titleAr: "شاحنات في الليل",
        lines: [
          {
            en: "The trucks came in November, after dark. Each family was allowed two suitcases and one hour.",
            ar: "جاءت الشاحنات في نوفمبر بعد حلول الظلام. سُمح لكل عائلة بحقيبتين وساعة واحدة.",
          },
          {
            who: "Petra",
            en: "I was nine. I took my cat and left my shoes. It seemed like the right choice at the time.",
            ar: "كنتُ في التاسعة. أخذتُ قطتي وتركتُ حذائي. بدا لي ذلك الخيار الصحيح حينها.",
          },
          {
            who: "Emil",
            en: "Three hundred and twelve people, scattered over four countries. They separated us, so nobody could complain together.",
            ar: "ثلاثمئة واثنا عشر شخصاً تفرّقوا في أربعة بلدان. فصلونا كي لا يستطيع أحد أن يشتكي مع غيره.",
          },
          {
            en: "By spring, the bell tower had gone under. People who lived near the shore swore that they could still hear it.",
            ar: "بحلول الربيع، غرق برج الجرس. وأقسم من يسكنون قرب الشاطئ أنهم ما زالوا يسمعونه.",
          },
        ],
        question: {
          en: "Why were the villagers sent to different countries?",
          ar: "لماذا أُرسل القرويون إلى بلدان مختلفة؟",
          options: [
            { en: "To prevent them from protesting together", ar: "لمنعهم من الاحتجاج معاً" },
            { en: "To find better schools for the children", ar: "لإيجاد مدارس أفضل للأطفال" },
            { en: "To reunite them with their relatives", ar: "لجمعهم بأقاربهم" },
            { en: "To teach them several languages", ar: "لتعليمهم عدة لغات" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "One Line",
        titleAr: "سطر واحد",
        lines: [
          {
            en: "Toby had disappeared for an hour. He returned with dust on his tie and a grey folder from the national archive.",
            ar: "كان توبي قد اختفى ساعة. عاد وعلى ربطة عنقه غبار، ومعه ملف رمادي من الأرشيف الوطني.",
          },
          {
            who: "Toby",
            en: "The dam report. Two hundred pages about concrete, and one line about people.",
            ar: "تقرير السد. مئتا صفحة عن الخرسانة، وسطر واحد عن الناس.",
          },
          { who: "Quinn", en: '"The valley is uninhabited."', ar: '"الوادي غير مأهول."' },
          {
            en: "Petra read the sentence herself, moving her lips. Then she laughed, very quietly.",
            ar: "قرأت بيترا الجملة بنفسها، وشفتاها تتحرّكان. ثم ضحكت بصوت خافت جداً.",
          },
          {
            who: "Petra",
            en: "All my life, I wondered what we had done wrong. We weren't even there.",
            ar: "طوال حياتي وأنا أتساءل ماذا فعلنا من خطأ. لم نكن هناك أصلاً في نظرهم.",
          },
        ],
        question: {
          en: "What was false in the report?",
          ar: "ما الكاذب في التقرير؟",
          options: [
            { en: "The height of the concrete dam", ar: "ارتفاع السد الخرساني" },
            { en: "The number of pages it contained", ar: "عدد صفحاته" },
            { en: "The date on which the work began", ar: "تاريخ بدء العمل" },
            { en: "The claim that nobody lived there", ar: "الادّعاء بأن لا أحد يسكن هناك" },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "The Signature",
        titleAr: "التوقيع",
        lines: [
          { who: "Quinn", en: "Who signed it?", ar: "من وقّعه؟" },
          {
            en: "Toby didn't answer. He turned the page towards her and put his finger under the name.",
            ar: "لم يجب توبي. أدار الصفحة نحوها ووضع إصبعه تحت الاسم.",
          },
          {
            en: '"A. Pratt, Deputy Minister." The director had a photograph of his father on his desk, in a silver frame.',
            ar: '"أ. برات، نائب الوزير." كان المدير يحتفظ بصورة لوالده على مكتبه، في إطار فضي.',
          },
          {
            en: "Behind them, somebody coughed. Nobody had heard the door.",
            ar: "خلفهم، سعل أحد. لم يسمع أحد الباب.",
          },
          {
            who: "Pratt",
            en: "It's six o'clock. Deport him at eight, Officer Quinn, and put that folder back where it belongs.",
            ar: "إنها السادسة. رحّليه في الثامنة أيتها الموظفة كوين، وأعيدي ذلك الملف إلى مكانه.",
          },
          { who: "Quinn", en: "Deport him where, sir?", ar: "إلى أين أرحّله يا سيدي؟" },
        ],
        question: {
          en: "Whose name was at the bottom of the report?",
          ar: "اسم من كان في أسفل التقرير؟",
          options: [
            { en: "The name of Emil's own father", ar: "اسم والد إميل" },
            { en: "The name of the director's father", ar: "اسم والد المدير" },
            { en: "The name of the president of Velmora", ar: "اسم رئيس فيلمورا" },
            { en: "The name of a famous engineer", ar: "اسم مهندس مشهور" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why does Pratt want the folder to disappear?",
      ar: "لماذا يريد برات أن يختفي الملف؟",
      options: [
        { en: "It exposes something shameful in his family", ar: "يكشف أمراً مخجلاً في عائلته" },
        { en: "It belongs to Professor Finch", ar: "إنه ملك للبروفيسورة فينش" },
        { en: "It proves that Emil is dangerous", ar: "يثبت أن إميل خطير" },
        { en: "It contains the plans for a new airport", ar: "يحتوي على خطط لمطار جديد" },
      ],
      answer: 0,
    },
    words: [
      { word: "valley", sentence: "Under that water, there is a ___.", hintAr: "وادٍ." },
      { word: "engineers", sentence: "___ arrived with maps", hintAr: "مهندسون." },
      { word: "dam", sentence: "They wanted a ___.", hintAr: "سد." },
      { word: "concrete", sentence: "Two hundred pages about ___", hintAr: "خرسانة." },
      { word: "uninhabited", sentence: "The valley is ___.", hintAr: "غير مأهول بالسكان." },
    ],
  },
  {
    slug: "deport-him-where",
    order: 51,
    level: "B2",
    tone: "funny",
    icon: "briefcase",
    title: "Deport Him Where?",
    titleAr: "إلى أين نرحّله؟",
    summary:
      "To remove a man from a country, you need another country to put him in. Form 17 is very strict about that.",
    summaryAr: "لتُخرج رجلاً من بلد، تحتاج إلى بلد آخر تضعه فيه. والاستمارة 17 صارمة جداً في ذلك.",
    cast: { Toby: "calm-male", Quinn: "ash", Pratt: "russ", Emil: "david" },
    sections: [
      {
        title: "Form 17",
        titleAr: "الاستمارة 17",
        lines: [
          {
            en: "Nobody could be deported without Form 17, and Form 17 had one question that mattered: destination.",
            ar: "لا يمكن ترحيل أحد من دون الاستمارة 17، وفيها سؤال واحد مهم: الوجهة.",
          },
          {
            who: "Toby",
            en: 'The destination can\'t be blank. If I write "Velmora", it says, "Country not found."',
            ar: 'لا يمكن أن تكون الوجهة فارغة. إذا كتبتُ "فيلمورا" يقول: "البلد غير موجود."',
          },
          { who: "Quinn", en: 'Try "unknown".', ar: 'جرّب "غير معروف".' },
          {
            who: "Toby",
            en: "It says that unknown persons may be deported, but not to unknown places.",
            ar: "يقول إن المجهولين يمكن ترحيلهم، لكن ليس إلى أماكن مجهولة.",
          },
          {
            en: "Director Pratt pushed him aside and typed it himself, with two fingers and considerable violence. The computer was not impressed.",
            ar: "دفعه المدير برات جانباً وكتبها بنفسه، بإصبعين وبعنف واضح. لم يتأثر الحاسوب.",
          },
        ],
        question: {
          en: "What was the problem with Form 17?",
          ar: "ما المشكلة في الاستمارة 17؟",
          options: [
            { en: "Toby had printed it upside down", ar: "طبعها توبي بالمقلوب" },
            { en: "It demanded a destination that existed", ar: "كانت تطلب وجهة موجودة" },
            { en: "Only Emil was allowed to sign it", ar: "لا يُسمح إلا لإميل بتوقيعها" },
            { en: "It had been written in Velmoran", ar: "كانت مكتوبة بالفيلمورية" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Nobody Wants Him",
        titleAr: "لا أحد يريده",
        lines: [
          {
            en: "Pratt telephoned the airline. The airline regretted that it carried passengers only to places with airports.",
            ar: "اتّصل برات بشركة الطيران. أسفت الشركة لأنها لا تنقل المسافرين إلا إلى أماكن فيها مطارات.",
          },
          {
            en: "He telephoned the country where Emil had changed planes. A sleepy voice said that changing planes did not make a man a citizen.",
            ar: "اتّصل بالبلد الذي بدّل فيه إميل طائرته. قال صوت ناعس إن تبديل الطائرات لا يجعل الرجل مواطناً.",
          },
          {
            en: "He telephoned the ministry, where a machine invited him to call again during office hours.",
            ar: "اتّصل بالوزارة، حيث دعته آلة إلى أن يعاود الاتصال في أوقات الدوام.",
          },
          { who: "Pratt", en: "Then send him to the lake!", ar: "إذن أرسلوه إلى البحيرة!" },
          {
            who: "Emil",
            en: "I'd be delighted, sir. But I'm afraid I'd need a very long breath.",
            ar: "سيسعدني ذلك يا سيدي. لكنني أخشى أنني سأحتاج إلى نَفَس طويل جداً.",
          },
        ],
        question: {
          en: "Why did the second country refuse to take Emil?",
          ar: "لماذا رفض البلد الثاني أن يستقبل إميل؟",
          options: [
            { en: "He had left debts behind him there", ar: "ترك وراءه ديوناً هناك" },
            { en: "Its airport was closed for repairs", ar: "كان مطاره مغلقاً للإصلاح" },
            { en: "Its officials believed he was ill", ar: "ظن مسؤولوه أنه مريض" },
            { en: "He had merely changed planes there", ar: "لم يفعل سوى تبديل طائرته هناك" },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "Two Tired People",
        titleAr: "شخصان متعبان",
        lines: [
          {
            en: "For a moment, only Quinn and the director were left in the room. The rain had turned to drizzle.",
            ar: "للحظة، لم يبقَ في الغرفة إلا كوين والمدير. تحوّل المطر إلى رذاذ.",
          },
          {
            who: "Quinn",
            en: "You recognized the signature before Toby showed it to me.",
            ar: "عرفتَ التوقيع قبل أن يريني توبي إياه.",
          },
          {
            who: "Pratt",
            en: "My father was a decent man. He taught me to swim in that lake. He never mentioned that it had a floor.",
            ar: "كان والدي رجلاً محترماً. علّمني السباحة في تلك البحيرة. لم يذكر قط ما كان في قاعها.",
          },
          {
            en: "He looked at the telephone as though it might ring and explain everything.",
            ar: "نظر إلى الهاتف كأنه قد يرنّ ويشرح له كل شيء.",
          },
          {
            who: "Pratt",
            en: "It changes nothing. Rules are rules, Officer Quinn.",
            ar: "هذا لا يغيّر شيئاً. القواعد قواعد أيتها الموظفة كوين.",
          },
        ],
        question: {
          en: "How does Pratt feel about his father now?",
          ar: "ما شعور برات نحو والده الآن؟",
          options: [
            { en: "Loving, but painfully confused", ar: "محبة ممزوجة بحيرة مؤلمة" },
            { en: "Proud of everything he built", ar: "فخور بكل ما بناه" },
            { en: "Completely indifferent to him", ar: "غير مبالٍ به تماماً" },
            { en: "Amused by his old stories", ar: "مستمتع بقصصه القديمة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Forty of Them",
        titleAr: "أربعون منهم",
        lines: [
          {
            en: "At seven thirty, Toby burst in without knocking. He had lost his cap, and possibly his mind.",
            ar: "في السابعة والنصف، اندفع توبي إلى الداخل من دون أن يطرق الباب. كان قد فقد قبعته، وربما عقله.",
          },
          {
            who: "Toby",
            en: "Four flights have just landed. There's a queue in Arrivals, and it isn't moving.",
            ar: "هبطت أربع رحلات للتو. هناك طابور في صالة الوصول، وهو لا يتحرّك.",
          },
          {
            who: "Pratt",
            en: "Then move it! What's the matter with them?",
            ar: "إذن حرّكوه! ما مشكلتهم؟",
          },
          {
            who: "Toby",
            en: "Nothing, sir. They're very polite. There are about forty of them.",
            ar: "لا شيء يا سيدي. إنهم مهذّبون جداً. عددهم نحو أربعين.",
          },
          {
            en: "He swallowed, and looked at the old man, who was calmly polishing his shoes with a napkin.",
            ar: "ابتلع ريقه ونظر إلى العجوز الذي كان يلمّع حذاءه بمنديل بكل هدوء.",
          },
          {
            who: "Toby",
            en: "And every single one of them has a green passport.",
            ar: "وكل واحد منهم يحمل جواز سفر أخضر.",
          },
        ],
        question: {
          en: "What was unusual about the queue?",
          ar: "ما الغريب في الطابور؟",
          options: [
            { en: "The passengers were shouting angrily", ar: "كان المسافرون يصرخون بغضب" },
            { en: "The passengers had no luggage at all", ar: "لم تكن مع المسافرين أمتعة" },
            {
              en: "The passengers all carried Velmoran passports",
              ar: "كان المسافرون كلهم يحملون جوازات فيلمورية",
            },
            { en: "The passengers were waiting for Pratt", ar: "كان المسافرون ينتظرون برات" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What does the arrival of the forty people suggest about Emil?",
      ar: "إلامَ يشير وصول الأربعين بشأن إميل؟",
      options: [
        { en: "He is trying to escape in the crowd", ar: "يحاول الهرب وسط الزحام" },
        {
          en: "He has been selling false papers for money",
          ar: "كان يبيع أوراقاً مزيفة مقابل المال",
        },
        { en: "He has completely lost control of events", ar: "فقد السيطرة على الأحداث تماماً" },
        { en: "He planned this morning a long time ago", ar: "خطّط لهذا الصباح منذ زمن طويل" },
      ],
      answer: 3,
    },
    words: [
      {
        word: "destination",
        sentence: "Form 17 had one question that mattered: ___.",
        hintAr: "وجهة.",
      },
      {
        word: "airline",
        sentence: "The ___ regretted that it carried passengers",
        hintAr: "شركة طيران.",
      },
      { word: "citizen", sentence: "did not make a man a ___.", hintAr: "مواطن." },
      { word: "drizzle", sentence: "The rain had turned to ___.", hintAr: "رذاذ." },
      { word: "queue", sentence: "There's a ___ in Arrivals", hintAr: "طابور." },
    ],
  },
  {
    slug: "arrivals",
    order: 52,
    level: "B2",
    tone: "inspiring",
    icon: "plane",
    title: "Arrivals",
    titleAr: "الوصول",
    summary:
      "Forty people are waiting at a line painted on the floor. One stamp could end a career, or begin a country.",
    summaryAr:
      "أربعون شخصاً ينتظرون عند خط مرسوم على الأرض. ختم واحد قد ينهي مسيرة مهنية، أو يبدأ بلداً.",
    cast: { Finch: "autumn", Emil: "david", Quinn: "ash", Pratt: "russ", Petra: "zara" },
    sections: [
      {
        title: "The Queue",
        titleAr: "الطابور",
        lines: [
          {
            en: "They stood in perfect order behind the yellow line: farmers, a dentist, two nuns and a boy with a skateboard.",
            ar: "وقفوا في نظام تام خلف الخط الأصفر: مزارعون وطبيب أسنان وراهبتان وصبي معه لوح تزلّج.",
          },
          {
            en: "Some of them had not seen one another for forty-one years. They touched each other's faces the way blind people do.",
            ar: "بعضهم لم يرَ الآخر منذ واحد وأربعين عاماً. كانوا يلمسون وجوه بعضهم كما يفعل المكفوفون.",
          },
          {
            en: "An ancient man was holding an accordion and arguing with his sister about the second verse of the lullaby.",
            ar: "كان رجل طاعن في السن يحمل أكورديون ويجادل أخته حول المقطع الثاني من التهويدة.",
          },
          {
            who: "Finch",
            en: "Forty mouths. Oh, listen to them! They even disagree about the grammar!",
            ar: "أربعون فماً. آه، استمعوا إليهم! إنهم يختلفون حتى على القواعد!",
          },
        ],
        question: {
          en: "Why was Professor Finch so happy?",
          ar: "لماذا كانت البروفيسورة فينش سعيدة هكذا؟",
          options: [
            { en: "She was hearing a living language", ar: "كانت تسمع لغة حيّة" },
            { en: "She had recognized her own sister", ar: "تعرّفت على أختها" },
            { en: "She had been given an accordion", ar: "أُهديت أكورديون" },
            { en: "She could finally go home to bed", ar: "تستطيع أخيراً أن تعود إلى سريرها" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Eleven Years of Evenings",
        titleAr: "أمسيات أحد عشر عاماً",
        lines: [
          {
            who: "Emil",
            en: "I was a printer. When I retired, I had good hands and too much silence.",
            ar: "كنتُ عامل طباعة. وعندما تقاعدتُ، كانت عندي يدان ماهرتان وصمت أكثر من اللازم.",
          },
          {
            who: "Emil",
            en: "Three hundred and twelve passports, one for each of us. It took me eleven years of evenings.",
            ar: "ثلاثمئة واثنا عشر جواز سفر، واحد لكل منا. استغرق ذلك مني أمسيات أحد عشر عاماً.",
          },
          {
            who: "Emil",
            en: "Some came back unopened, because the person had died. I keep those in a drawer. They're citizens too.",
            ar: "عاد بعضها من دون أن يُفتح، لأن صاحبه توفّي. أحتفظ بها في درج. إنهم مواطنون أيضاً.",
          },
          {
            who: "Quinn",
            en: "And the newspaper? What does the headline say?",
            ar: "والجريدة؟ ماذا يقول العنوان؟",
          },
          {
            who: "Emil",
            en: '"Today, we arrive." I needed a photograph of a kind face, so I visited your airport last spring.',
            ar: '"اليوم، نحن نصل." احتجتُ إلى صورة لوجه طيّب، فزرتُ مطاركم في الربيع الماضي.',
          },
        ],
        question: {
          en: "Why was Quinn's photograph in the newspaper?",
          ar: "لماذا كانت صورة كوين في الجريدة؟",
          options: [
            { en: "She had once arrested Emil there", ar: "اعتقلت إميل هناك ذات مرة" },
            { en: "She was secretly a citizen of Velmora", ar: "كانت سراً مواطنة من فيلمورا" },
            { en: "Emil had chosen her for her kind face", ar: "اختارها إميل لوجهها الطيّب" },
            { en: "Toby had sold the picture to Emil", ar: "باع توبي الصورة لإميل" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "A Drop of Ink",
        titleAr: "قطرة حبر",
        lines: [
          {
            who: "Pratt",
            en: "Close the desks. All of them. If one officer stamps one of those passports, the state has officially recognized it.",
            ar: "أغلقوا المكاتب. كلها. إذا ختم موظف واحد أحد تلك الجوازات، فقد اعترفت به الدولة رسمياً.",
          },
          { who: "Quinn", en: "One stamp would do that?", ar: "ختم واحد يفعل ذلك؟" },
          {
            who: "Pratt",
            en: "One stamp. Why do you think I haven't slept?",
            ar: "ختم واحد. لماذا تظنين أنني لم أنم؟",
          },
          {
            en: "He realized, a little too late, what he had just explained to her.",
            ar: "أدرك، بعد فوات الأوان قليلاً، ما شرحه لها للتو.",
          },
          {
            en: "One by one, the lights above the desks went from green to red. Above desk nine, the light stayed green.",
            ar: "واحداً بعد آخر، تحوّلت الأضواء فوق المكاتب من الأخضر إلى الأحمر. وفوق المكتب التاسع بقي الضوء أخضر.",
          },
        ],
        question: {
          en: "What did Pratt accidentally reveal to Quinn?",
          ar: "ماذا كشف برات لكوين من دون قصد؟",
          options: [
            { en: "The place where his father was buried", ar: "المكان الذي دُفن فيه والده" },
            { en: "The legal power of a single stamp", ar: "القوة القانونية لختم واحد" },
            { en: "The secret entrance to the archive", ar: "المدخل السري للأرشيف" },
            { en: "The real age of the green passports", ar: "العمر الحقيقي للجوازات الخضراء" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Next, Please",
        titleAr: "التالي من فضلك",
        lines: [
          {
            en: "Quinn sat down, straightened her jacket and opened the small tin where she kept her stamp.",
            ar: "جلست كوين، وعدّلت سترتها، وفتحت العلبة الصغيرة التي تحفظ فيها ختمها.",
          },
          {
            who: "Pratt",
            en: "Think carefully. You have nineteen years of service, and a pension. Is it worth losing them for a lake?",
            ar: "فكّري جيداً. عندكِ تسعة عشر عاماً من الخدمة وراتب تقاعدي. هل يستحق الأمر أن تخسريها من أجل بحيرة؟",
          },
          {
            who: "Quinn",
            en: "I've spent nineteen years asking people where they come from, sir. This morning, I'd like to believe the answer.",
            ar: "أمضيتُ تسعة عشر عاماً أسأل الناس من أين يأتون يا سيدي. هذا الصباح، أودّ أن أصدّق الجواب.",
          },
          {
            en: "The first person at the yellow line had taken off her cleaner's uniform. She was wearing a red dress and no shoes.",
            ar: "كانت أول شخص عند الخط الأصفر قد خلعت زي عاملة النظافة. كانت ترتدي فستاناً أحمر ومن دون حذاء.",
          },
          {
            who: "Quinn",
            en: "Next, please. Country of origin?",
            ar: "التالي من فضلك. بلد المنشأ؟",
          },
          { who: "Petra", en: "Velmora.", ar: "فيلمورا." },
        ],
        question: {
          en: "What was Quinn risking by staying at her desk?",
          ar: "بماذا كانت كوين تخاطر ببقائها في مكتبها؟",
          options: [
            { en: "Her friendship with Toby", ar: "صداقتها مع توبي" },
            { en: "Her own Velmoran passport", ar: "جوازها الفيلموري" },
            { en: "Her chance to visit the lake", ar: "فرصتها لزيارة البحيرة" },
            { en: "Her career and her retirement money", ar: "مسيرتها المهنية ومال تقاعدها" },
          ],
          answer: 3,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why is Petra barefoot when she reaches the desk?",
      ar: "لماذا بيترا حافية عندما تصل إلى المكتب؟",
      options: [
        { en: "She is returning exactly as she once left", ar: "تعود تماماً كما غادرت ذات يوم" },
        { en: "She lost her shoes in the long queue", ar: "فقدت حذاءها في الطابور الطويل" },
        { en: "She wants Pratt to feel sorry for her", ar: "تريد أن يشفق عليها برات" },
        { en: "She spilled water on them that night", ar: "سكبت عليه الماء تلك الليلة" },
      ],
      answer: 0,
    },
    words: [
      { word: "accordion", sentence: "An ancient man was holding an ___", hintAr: "أكورديون." },
      { word: "lullaby", sentence: "the second verse of the ___.", hintAr: "تهويدة." },
      { word: "citizens", sentence: "They're ___ too.", hintAr: "مواطنون." },
      { word: "recognized", sentence: "the state has officially ___ it.", hintAr: "اعترف بـ." },
      { word: "origin", sentence: "Country of ___?", hintAr: "منشأ." },
    ],
  },
  {
    slug: "page-one",
    order: 53,
    level: "B2",
    tone: "inspiring",
    icon: "map",
    title: "Page One",
    titleAr: "الصفحة الأولى",
    summary:
      "A stamp falls, a light turns green, and a country finds its way back onto the map. The last episode.",
    summaryAr:
      "يهبط ختم، ويتحوّل ضوء إلى الأخضر، ويجد بلد طريقه عائداً إلى الخريطة. الحلقة الأخيرة.",
    cast: { Petra: "zara", Quinn: "ash", Pratt: "russ", Emil: "david", Toby: "calm-male" },
    sections: [
      {
        title: "The Stamp",
        titleAr: "الختم",
        lines: [
          {
            en: "It made the sound it always made, a small, dull thump. Quinn had heard it two million times.",
            ar: "أصدر الصوت الذي يصدره دائماً، خبطة صغيرة مكتومة. سمعتها كوين مليوني مرة.",
          },
          {
            en: "Petra picked up the passport and studied the wet ink as if it were a photograph of somebody she loved.",
            ar: "رفعت بيترا الجواز وتأمّلت الحبر الرطب كأنه صورة شخص تحبه.",
          },
          { who: "Petra", en: "What do I do now?", ar: "ماذا أفعل الآن؟" },
          {
            who: "Quinn",
            en: "Now you walk past me, and you're here. Welcome.",
            ar: "الآن تمرّين من أمامي، وتصبحين هنا. أهلاً بكِ.",
          },
        ],
        question: {
          en: "What was special about this ordinary sound?",
          ar: "ما المميّز في هذا الصوت العادي؟",
          options: [
            { en: "It was much louder than usual", ar: "كان أعلى بكثير من المعتاد" },
            { en: "It told the police to come", ar: "أبلغ الشرطة أن تأتي" },
            { en: "It broke Quinn's old stamp", ar: "كسر ختم كوين القديم" },
            { en: "It made Petra's country real again", ar: "جعل بلد بيترا حقيقياً من جديد" },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "Desk Ten",
        titleAr: "المكتب العاشر",
        lines: [
          {
            en: "Director Pratt stood behind the glass with his father's report under his arm. Quinn waited for him to shout.",
            ar: "وقف المدير برات خلف الزجاج وتقرير والده تحت ذراعه. انتظرت كوين أن يصرخ.",
          },
          {
            en: "He read the one line again. He looked at the nuns, the dentist and the boy with the skateboard.",
            ar: "قرأ السطر الوحيد مرة أخرى. نظر إلى الراهبتين وطبيب الأسنان والصبي صاحب لوح التزلّج.",
          },
          { en: "Then a second light turned green.", ar: "ثم تحوّل ضوء ثانٍ إلى الأخضر." },
          {
            en: "At desk ten sat Pratt, with his pyjama collar showing, searching his pockets for a pen.",
            ar: "عند المكتب العاشر جلس برات، وياقة بيجامته ظاهرة، يبحث في جيوبه عن قلم.",
          },
          {
            who: "Pratt",
            en: "Don't stare, Officer Quinn. The queue is far too long for one person. Next!",
            ar: "لا تحدّقي أيتها الموظفة كوين. الطابور أطول بكثير من طاقة شخص واحد. التالي!",
          },
        ],
        question: {
          en: "How did Pratt answer his father's report?",
          ar: "كيف ردّ برات على تقرير والده؟",
          options: [
            { en: "By helping the people it had erased", ar: "بمساعدة الناس الذين محاهم" },
            { en: "By tearing it up in front of everybody", ar: "بتمزيقه أمام الجميع" },
            { en: "By denying that he had ever seen it", ar: "بإنكار أنه رآه يوماً" },
            { en: "By resigning from his job at once", ar: "بالاستقالة من عمله فوراً" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Consequences",
        titleAr: "العواقب",
        lines: [
          {
            en: "The lawyers argued for fourteen months. In the end, the court decided that ink, once dry, cannot be asked to leave.",
            ar: "تجادل المحامون أربعة عشر شهراً. وفي النهاية، قرّرت المحكمة أن الحبر، متى جفّ، لا يمكن أن يُطلب منه الرحيل.",
          },
          {
            en: "One word was removed from an old report, and three hundred and twelve names were added.",
            ar: "حُذفت كلمة واحدة من تقرير قديم، وأُضيف ثلاثمئة واثنا عشر اسماً.",
          },
          {
            en: "Quinn received an official reprimand. It hangs in her kitchen, between her children's drawings.",
            ar: "تلقّت كوين توبيخاً رسمياً. إنه معلّق في مطبخها، بين رسومات أطفالها.",
          },
          {
            en: "That summer, a drought came. The lake sank, week by week, until a fisherman saw a cross standing in the water.",
            ar: "في ذلك الصيف، حلّ الجفاف. انخفضت البحيرة أسبوعاً بعد أسبوع، حتى رأى صياد صليباً واقفاً في الماء.",
          },
          {
            who: "Petra",
            en: "That's our tower. It's late, as usual.",
            ar: "هذا برجنا. متأخر كالعادة.",
          },
        ],
        question: {
          en: "What appeared when the lake sank?",
          ar: "ماذا ظهر عندما انخفضت البحيرة؟",
          options: [
            { en: "The road that led to the city", ar: "الطريق المؤدي إلى المدينة" },
            { en: "The tower with the famous bell", ar: "البرج ذو الجرس الشهير" },
            { en: "The trucks that had carried them", ar: "الشاحنات التي نقلتهم" },
            { en: "The office of the engineers", ar: "مكتب المهندسين" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Word Forty-One",
        titleAr: "الكلمة الحادية والأربعون",
        lines: [
          {
            en: "They rowed out on a Sunday, in eleven boats. Emil climbed the wet stairs and pulled the rope with both hands.",
            ar: "خرجوا بالقوارب يوم أحد، في أحد عشر قارباً. صعد إميل الدرج المبلّل وشدّ الحبل بيديه الاثنتين.",
          },
          {
            en: "While the bell was still ringing, it began to rain, softly, on every face. Nobody looked for an umbrella.",
            ar: "وبينما كان الجرس لا يزال يقرع، بدأ المطر يهطل بنعومة على كل وجه. لم يبحث أحد عن مظلة.",
          },
          {
            who: "Toby",
            en: 'Which one is this? "Oshka"? "Velisse"?',
            ar: 'أيّ واحد هذا؟ "أوشكا"؟ "فيليس"؟',
          },
          {
            who: "Emil",
            en: "Neither. We never had a word for this. I'll have to print one.",
            ar: "لا هذا ولا ذاك. لم تكن عندنا كلمة لهذا قط. عليّ أن أطبع واحدة.",
          },
          {
            en: 'It was on page one the next morning: "Marenne: the rain that falls on people who have come home."',
            ar: 'كانت في الصفحة الأولى صباح اليوم التالي: "مارين: المطر الذي يهطل على من عادوا إلى ديارهم."',
          },
          {
            en: 'At desk nine, Toby typed seven letters into the computer. It thought for a long time, and then it said, "Welcome."',
            ar: 'في المكتب التاسع، كتب توبي سبعة أحرف في الحاسوب. فكّر طويلاً، ثم قال: "أهلاً وسهلاً."',
          },
        ],
        question: {
          en: 'What does the new word "marenne" describe?',
          ar: 'ماذا تصف الكلمة الجديدة "مارين"؟',
          options: [
            { en: "Rain that fills an empty lake", ar: "مطراً يملأ بحيرة فارغة" },
            { en: "Rain that nobody had expected", ar: "مطراً لم يتوقّعه أحد" },
            { en: "Rain on those who have returned home", ar: "مطراً على من عادوا إلى ديارهم" },
            { en: "Rain that falls on a church tower", ar: "مطراً يهطل على برج كنيسة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does the story say about a country?",
      ar: "ماذا تقول القصة عن البلد؟",
      options: [
        { en: "It disappears as soon as maps change", ar: "يختفي حالما تتغيّر الخرائط" },
        { en: "It lives as long as people remember it", ar: "يعيش ما دام الناس يتذكّرونه" },
        { en: "It needs a powerful president to survive", ar: "يحتاج إلى رئيس قوي ليبقى" },
        { en: "It belongs to the people who build dams", ar: "ملك لمن يبنون السدود" },
      ],
      answer: 1,
    },
    words: [
      { word: "thump", sentence: "a small, dull ___.", hintAr: "خبطة مكتومة." },
      { word: "pyjama", sentence: "with his ___ collar showing", hintAr: "بيجامة." },
      { word: "reprimand", sentence: "Quinn received an official ___.", hintAr: "توبيخ رسمي." },
      { word: "drought", sentence: "That summer, a ___ came.", hintAr: "جفاف." },
      { word: "rowed", sentence: "They ___ out on a Sunday", hintAr: "جدّف." },
    ],
  },
];

export const VELMORA_EXAMS: Record<string, PassageExamSeed> = {
  "country-of-origin": [
    q(
      "How long had Quinn worked at desk nine?",
      "منذ متى تعمل كوين في المكتب التاسع؟",
      2,
      ["Six weeks", "منذ ستة أسابيع"],
      ["Nine years", "منذ تسعة أعوام"],
      ["Nineteen years", "منذ تسعة عشر عاماً"],
      ["Forty years", "منذ أربعين عاماً"],
    ),
    tf("The old man behaved rudely at the desk.", "تصرّف العجوز بوقاحة عند المكتب.", false),
    q(
      "What symbol was on the passport's cover?",
      "أي رمز كان على غلاف الجواز؟",
      1,
      ["A mountain", "جبل"],
      ["A bell", "جرس"],
      ["A lake", "بحيرة"],
      ["A crown", "تاج"],
    ),
    tf("Toby was new to the job.", "كان توبي جديداً في العمل.", true),
    q(
      "What food was in the suitcase?",
      "أي طعام كان في الحقيبة؟",
      3,
      ["Dried fish", "سمك مجفّف"],
      ["Dark bread", "خبز أسمر"],
      ["Goat's cheese", "جبن الماعز"],
      ["Plum jam", "مربّى البرقوق"],
    ),
  ],
  "forty-words-for-rain": [
    q(
      "What was Pratt wearing under his coat?",
      "ماذا كان برات يرتدي تحت معطفه؟",
      0,
      ["Pyjamas", "بيجامة"],
      ["A uniform", "زياً رسمياً"],
      ["A formal suit", "بدلة رسمية"],
      ["Sports clothes", "ملابس رياضية"],
    ),
    tf(
      "Finch was annoyed about being called at night.",
      "انزعجت فينش من الاتصال بها ليلاً.",
      false,
    ),
    q(
      "How many languages does Finch speak?",
      "كم لغة تتحدّث فينش؟",
      3,
      ["Nine", "تسع"],
      ["Twelve", "اثنتي عشرة"],
      ["Forty", "أربعين"],
      ["Nineteen", "تسع عشرة"],
    ),
    tf("Someone in the corridor knew Emil's tune.", "كان أحد في الممر يعرف لحن إميل.", true),
    q(
      "When did Pratt want the case to be finished?",
      "متى أراد برات أن تنتهي القضية؟",
      1,
      ["By midnight", "بحلول منتصف الليل"],
      ["By eight in the morning", "بحلول الثامنة صباحاً"],
      ["By the following week", "بحلول الأسبوع التالي"],
      ["By lunchtime", "بحلول وقت الغداء"],
    ),
  ],
  "the-night-cleaner": [
    q(
      "How old was Emil when he made his promise?",
      "كم كان عمر إميل عندما وعد؟",
      3,
      ["Fourteen", "أربعة عشر عاماً"],
      ["Forty", "أربعين عاماً"],
      ["Nineteen", "تسعة عشر عاماً"],
      ["Twenty-five", "خمسة وعشرين عاماً"],
    ),
    tf("Petra's children speak the language fluently.", "يتكلّم أولاد بيترا اللغة بطلاقة.", false),
    q(
      "How did Quinn react to the spilled water?",
      "كيف تصرّفت كوين مع الماء المسكوب؟",
      0,
      ["She cleaned it up herself", "نظّفته بنفسها"],
      ["She reported it to Pratt", "أبلغت برات عنه"],
      ["She asked Toby to leave", "طلبت من توبي أن يخرج"],
      ["She slipped and hurt herself", "انزلقت وتأذّت"],
    ),
    tf(
      "Emil and Petra had known each other for a long time.",
      "كان إميل وبيترا يعرف أحدهما الآخر منذ زمن طويل.",
      true,
    ),
    q(
      "When did Petra receive her passport?",
      "متى تسلّمت بيترا جواز سفرها؟",
      2,
      ["Fourteen years earlier", "قبل أربعة عشر عاماً"],
      ["That same evening", "في المساء نفسه"],
      ["The previous Tuesday", "الثلاثاء السابق"],
      ["When she was a child", "عندما كانت طفلة"],
    ),
  ],
  uninhabited: [
    q(
      "What else did the president of Velmora do?",
      "ماذا كان رئيس فيلمورا يعمل أيضاً؟",
      1,
      ["He baked bread", "كان يخبز الخبز"],
      ["He repaired bicycles", "كان يصلح الدراجات"],
      ["He rang the bell", "كان يقرع الجرس"],
      ["He drove a truck", "كان يقود شاحنة"],
    ),
    tf("Families had several weeks to pack.", "كان أمام العائلات عدة أسابيع لحزم أمتعتها.", false),
    q(
      "What did Petra take with her as a child?",
      "ماذا أخذت بيترا معها وهي طفلة؟",
      2,
      ["Her best shoes", "أفضل أحذيتها"],
      ["A small bell", "جرساً صغيراً"],
      ["Her cat", "قطتها"],
      ["A family photograph", "صورة عائلية"],
    ),
    tf(
      "The report said very little about people.",
      "لم يقل التقرير عن الناس إلا القليل جداً.",
      true,
    ),
    q(
      "Where had Toby gone for an hour?",
      "إلى أين ذهب توبي لمدة ساعة؟",
      3,
      ["To the lake", "إلى البحيرة"],
      ["To Pratt's house", "إلى بيت برات"],
      ["To the runway", "إلى المدرج"],
      ["To the national archive", "إلى الأرشيف الوطني"],
    ),
  ],
  "deport-him-where": [
    q(
      "How did Pratt type on the computer?",
      "كيف كتب برات على الحاسوب؟",
      0,
      ["Hard, and with two fingers", "بقوة وبإصبعين"],
      ["Slowly, and with great care", "ببطء وبعناية كبيرة"],
      ["Without looking at the screen", "من دون أن ينظر إلى الشاشة"],
      ["While he was on the telephone", "بينما كان على الهاتف"],
    ),
    tf(
      "The ministry answered Pratt's questions at once.",
      "أجابت الوزارة عن أسئلة برات فوراً.",
      false,
    ),
    q(
      "What had Pratt learned to do in the lake?",
      "ماذا تعلّم برات في البحيرة؟",
      3,
      ["To fish", "صيد السمك"],
      ["To row", "التجديف"],
      ["To dive", "الغوص"],
      ["To swim", "السباحة"],
    ),
    tf("Emil remained calm all morning.", "بقي إميل هادئاً طوال الصباح.", true),
    q(
      "How many flights had landed before Toby came in?",
      "كم رحلة هبطت قبل أن يدخل توبي؟",
      1,
      ["Two", "اثنتان"],
      ["Four", "أربع"],
      ["Seven", "سبع"],
      ["Forty", "أربعون"],
    ),
  ],
  arrivals: [
    q(
      "What was Emil's profession?",
      "ما مهنة إميل؟",
      2,
      ["Dentist", "طبيب أسنان"],
      ["Farmer", "مزارع"],
      ["Printer", "عامل طباعة"],
      ["Musician", "موسيقي"],
    ),
    tf(
      "Emil threw away the passports that came back.",
      "تخلّص إميل من الجوازات التي عادت إليه.",
      false,
    ),
    q(
      "What did Pratt order the officers to do?",
      "بماذا أمر برات الموظفين؟",
      1,
      ["To arrest the whole queue", "اعتقال كل من في الطابور"],
      ["To shut every desk", "إغلاق كل المكاتب"],
      ["To telephone the newspapers", "الاتصال بالجرائد"],
      ["To burn the green passports", "حرق الجوازات الخضراء"],
    ),
    tf("Petra was the first person in the queue.", "كانت بيترا أول شخص في الطابور.", true),
    q(
      "How long did the passports take to make?",
      "كم استغرق صنع الجوازات؟",
      3,
      ["One spring", "ربيعاً واحداً"],
      ["Nineteen months", "تسعة عشر شهراً"],
      ["Forty-one years", "واحداً وأربعين عاماً"],
      ["Eleven years", "أحد عشر عاماً"],
    ),
  ],
  "page-one": [
    q(
      "How long did the legal battle last?",
      "كم استمرت المعركة القانونية؟",
      3,
      ["Eleven days", "أحد عشر يوماً"],
      ["Nineteen years", "تسعة عشر عاماً"],
      ["Two weeks", "أسبوعين"],
      ["Fourteen months", "أربعة عشر شهراً"],
    ),
    tf("Quinn hid her reprimand in a drawer.", "أخفت كوين توبيخها في درج.", false),
    q(
      "Who first noticed the tower?",
      "من لاحظ البرج أولاً؟",
      0,
      ["A fisherman", "صياد سمك"],
      ["An engineer", "مهندس"],
      ["Director Pratt", "المدير برات"],
      ["The two nuns", "الراهبتان"],
    ),
    tf("The computer finally accepted the name Velmora.", "قبل الحاسوب أخيراً اسم فيلمورا.", true),
    q(
      "What did Emil do in the tower?",
      "ماذا فعل إميل في البرج؟",
      1,
      ["He hid the passports", "أخفى الجوازات"],
      ["He rang the bell", "قرع الجرس"],
      ["He repaired the stairs", "أصلح الدرج"],
      ["He took a photograph", "التقط صورة"],
    ),
  ],
};
