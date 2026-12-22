import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fifth B1 series: "Nobody Is Filming", seven episodes about an island show whose crew disappears (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s5 (gen.mjs).
 */

export const NOBODY_IS_FILMING_EPISODES: PassageSeed[] = [
  {
    slug: "day-nine",
    order: 41,
    level: "B1",
    tone: "serious",
    icon: "camera",
    title: "Day Nine",
    titleAr: "اليوم التاسع",
    summary:
      "Six people are on an island for a television show. One morning, the horn doesn't sound and the whole crew has vanished.",
    summaryAr:
      "ستة أشخاص على جزيرة من أجل برنامج تلفزيوني. ذات صباح لا يُسمع البوق، ويكون الطاقم كله قد اختفى.",
    cast: {
      Iris: "ash",
      Cal: "russ",
      Boyd: "david",
      Wendy: "autumn",
      Finn: "calm-male",
      Priya: "zara",
    },
    sections: [
      {
        title: "No Horn",
        titleAr: "بلا بوق",
        lines: [
          {
            en: "For eight mornings, a loud horn had woken the six contestants at exactly six o'clock.",
            ar: "طوال ثمانية أيام، كان بوق عالٍ يوقظ المتسابقين الستة في السادسة تماماً.",
          },
          {
            en: "On the ninth morning, Iris opened her eyes by herself. The sun was already high, and the beach was silent.",
            ar: "في الصباح التاسع، فتحت آيريس عينيها وحدها. كانت الشمس عالية والشاطئ صامتاً.",
          },
          { who: "Iris", en: "Did anybody hear the horn?", ar: "هل سمع أحد البوق؟" },
          {
            who: "Cal",
            en: "Maybe it's a gift. I need my sleep. My face is my job.",
            ar: "ربما هي هدية. أنا أحتاج نومي. وجهي هو عملي.",
          },
          {
            en: "Cal had two million followers, and he mentioned them every day.",
            ar: "كان عند كال مليونا متابع، وكان يذكرهم كل يوم.",
          },
          {
            who: "Boyd",
            en: "In thirty years on ships, I never saw a crew sleep late. Something's wrong.",
            ar: "في ثلاثين عاماً على السفن، لم أرَ طاقماً ينام متأخراً. هناك شيء غير طبيعي.",
          },
        ],
        question: {
          en: "Why was Iris surprised that morning?",
          ar: "لماذا تفاجأت آيريس ذلك الصباح؟",
          options: [
            { en: "The horn woke her too early", ar: "أيقظها البوق مبكّراً جداً" },
            { en: "Cal had already gone home", ar: "كان كال قد عاد إلى بيته" },
            { en: "She woke up without the horn", ar: "استيقظت من دون البوق" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Eleven Cups",
        titleAr: "أحد عشر كوباً",
        lines: [
          {
            en: "The crew's camp was behind the trees, and contestants were never allowed to go there.",
            ar: "كان مخيّم الطاقم خلف الأشجار، ولم يكن مسموحاً للمتسابقين بالذهاب إليه أبداً.",
          },
          {
            en: "They went anyway, all six of them, close together like children in a dark museum.",
            ar: "ذهبوا مع ذلك، الستة جميعاً، متقاربين مثل أطفال في متحف مظلم.",
          },
          {
            en: "The tents were open, and the beds were empty. On a long table stood eleven cups of coffee.",
            ar: "كانت الخيام مفتوحة والأسرّة فارغة. وعلى طاولة طويلة كان هناك أحد عشر كوب قهوة.",
          },
          {
            en: "Wendy, who had driven a city bus for thirty years, put her hand around one of them.",
            ar: "وضعت ويندي، التي قادت حافلة في المدينة ثلاثين عاماً، يدها حول أحدها.",
          },
          {
            who: "Wendy",
            en: "It's still warm. They left less than an hour ago.",
            ar: "ما زال دافئاً. لقد غادروا قبل أقل من ساعة.",
          },
          {
            who: "Finn",
            en: "But the boat's gone. So are their bags.",
            ar: "لكن القارب اختفى. وحقائبهم أيضاً.",
          },
        ],
        question: {
          en: "How did Wendy know that the crew had left recently?",
          ar: "كيف عرفت ويندي أن الطاقم غادر منذ قليل؟",
          options: [
            { en: "The coffee was still warm", ar: "كانت القهوة لا تزال دافئة" },
            { en: "She heard the boat", ar: "سمعت صوت القارب" },
            { en: "Finn told her", ar: "أخبرها فين" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Red Lights",
        titleAr: "أضواء حمراء",
        lines: [
          {
            who: "Priya",
            en: 'Think about it. The show is called "Last One Standing". Of course they left. It\'s a challenge.',
            ar: 'فكّروا في الأمر. البرنامج اسمه "آخر من يبقى". بالطبع غادروا. إنه تحدٍّ.',
          },
          {
            en: "Priya was a lawyer, and she liked to win an argument before breakfast.",
            ar: "كانت بريا محامية، وتحب أن تفوز بجدال قبل الفطور.",
          },
          {
            en: "She pointed to the cameras in the trees. On every one of them, a tiny red light was burning.",
            ar: "أشارت إلى الكاميرات في الأشجار. على كل واحدة منها كان ضوء أحمر صغير مشتعلاً.",
          },
          {
            who: "Priya",
            en: "They're filming us right now. For a million dollars, they want to see who panics first.",
            ar: "إنهم يصوّروننا الآن. مقابل مليون دولار، يريدون أن يروا من يفزع أولاً.",
          },
          {
            en: "Cal immediately fixed his hair and smiled at the nearest tree.",
            ar: "رتّب كال شعره فوراً وابتسم لأقرب شجرة.",
          },
        ],
        question: {
          en: "What made Priya think it was part of the show?",
          ar: "ما الذي جعل بريا تظن أنه جزء من البرنامج؟",
          options: [
            { en: "She had read the plan", ar: "كانت قد قرأت الخطة" },
            { en: "The camera lights were on", ar: "كانت أضواء الكاميرات مضاءة" },
            { en: "Cal was smiling", ar: "كان كال يبتسم" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Board",
        titleAr: "اللوح",
        lines: [
          {
            en: "At the back of the biggest tent stood a white board with a plan for every day.",
            ar: "في آخر أكبر خيمة كان هناك لوح أبيض عليه خطة لكل يوم.",
          },
          {
            en: 'Iris taught maths, so she noticed the numbers first. Day nine was blank, and day ten had a single word: "SURPRISE".',
            ar: 'كانت آيريس تدرّس الرياضيات، لذلك لاحظت الأرقام أولاً. كان اليوم التاسع فارغاً، وفي اليوم العاشر كلمة واحدة: "مفاجأة".',
          },
          {
            en: "Below it, somebody had written a sentence in red and underlined it twice.",
            ar: "تحتها كتب أحد جملة بالأحمر ووضع تحتها خطين.",
          },
          { who: "Iris", en: '"One of you is not a contestant."', ar: '"واحد منكم ليس متسابقاً."' },
          {
            en: "Nobody spoke. Six people looked at one another, and each of them took a small step back.",
            ar: "لم يتكلّم أحد. نظر الستة بعضهم إلى بعض، وتراجع كل منهم خطوة صغيرة.",
          },
        ],
        question: {
          en: "What was written on the board for day ten?",
          ar: "ماذا كُتب على اللوح لليوم العاشر؟",
          options: [
            { en: "Nothing at all", ar: "لا شيء على الإطلاق" },
            { en: "The names of the crew", ar: "أسماء أفراد الطاقم" },
            { en: 'Only the word "surprise"', ar: 'كلمة "مفاجأة" فقط' },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why do the six people step back from one another?",
      ar: "لماذا يبتعد الستة بعضهم عن بعض؟",
      options: [
        {
          en: "Because one of them is secretly working for the show",
          ar: "لأن أحدهم يعمل سراً لصالح البرنامج",
        },
        { en: "Because a camera falls from a tree", ar: "لأن كاميرا تسقط من شجرة" },
        { en: "Because the crew comes back", ar: "لأن الطاقم يعود" },
      ],
      answer: 0,
    },
    words: [
      { word: "horn", sentence: "a loud ___ had woken the six contestants", hintAr: "بوق." },
      { word: "crew", sentence: "I never saw a ___ sleep late.", hintAr: "طاقم." },
      { word: "camp", sentence: "The crew's ___ was behind the trees", hintAr: "مخيّم." },
      { word: "lawyer", sentence: "Priya was a ___", hintAr: "محامية." },
      { word: "panics", sentence: "they want to see who ___ first.", hintAr: "يفزع." },
    ],
  },
  {
    slug: "the-sixth-photo",
    order: 42,
    level: "B1",
    tone: "serious",
    icon: "camera",
    title: "The Sixth Photo",
    titleAr: "الصورة السادسة",
    summary:
      "One of them is lying. The others think they know who, and Iris has one afternoon to change their minds.",
    summaryAr: "أحدهم يكذب. ويظن الآخرون أنهم يعرفون من هو، وأمام آيريس عصر واحد لتغيّر رأيهم.",
    cast: {
      Cal: "russ",
      Iris: "ash",
      Finn: "calm-male",
      Boyd: "david",
      Priya: "zara",
      Wendy: "autumn",
    },
    sections: [
      {
        title: "An Empty Place",
        titleAr: "مكان فارغ",
        lines: [
          {
            en: "Beside the board, the crew had put up the contestants' photos in two neat rows.",
            ar: "بجانب اللوح، كان الطاقم قد علّق صور المتسابقين في صفّين مرتّبين.",
          },
          {
            en: "There should have been six. There were five, and a pale square where the last one had been.",
            ar: "كان يجب أن تكون ستاً. كانت خمساً، مع مربّع باهت في مكان الأخيرة.",
          },
          { en: "The empty place belonged to Iris.", ar: "كان المكان الفارغ لآيريس." },
          {
            who: "Cal",
            en: "Well, well. The quiet teacher who asks so many questions.",
            ar: "حسناً، حسناً. المعلّمة الهادئة التي تسأل أسئلة كثيرة.",
          },
          {
            who: "Iris",
            en: "Somebody took it down to make you think exactly that.",
            ar: "أحدهم أنزلها ليجعلكم تفكّرون هكذا بالضبط.",
          },
        ],
        question: {
          en: "Why did the others begin to suspect Iris?",
          ar: "لماذا بدأ الآخرون يشكّون في آيريس؟",
          options: [
            { en: "She had a key to the tent", ar: "كان معها مفتاح الخيمة" },
            { en: "Her photo was missing", ar: "كانت صورتها مفقودة" },
            { en: "She wanted to go home", ar: "أرادت أن تعود إلى بيتها" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Shells",
        titleAr: "أصداف",
        lines: [
          {
            en: "On the show, every problem ended with a vote, so they sat in a circle and voted.",
            ar: "في البرنامج، كانت كل مشكلة تنتهي بتصويت، لذلك جلسوا في دائرة وصوّتوا.",
          },
          {
            en: "Each person had one shell to put in front of the insider.",
            ar: "كان عند كل شخص صدفة واحدة ليضعها أمام الشخص المدسوس.",
          },
          {
            en: "Cal, Priya and Boyd put theirs in front of Iris. Wendy kept hers in her pocket.",
            ar: "وضع كال وبريا وبويد أصدافهم أمام آيريس. واحتفظت ويندي بصدفتها في جيبها.",
          },
          {
            who: "Wendy",
            en: "I don't throw people off a bus until I've checked their ticket.",
            ar: "أنا لا أُنزل الناس من الحافلة قبل أن أفحص تذاكرهم.",
          },
          {
            en: "Finn was only nineteen, and he had the kindest smile on the island. He gave his shell to Cal.",
            ar: "كان فين في التاسعة عشرة فقط، وعنده ألطف ابتسامة في الجزيرة. أعطى صدفته لكال.",
          },
          {
            who: "Finn",
            en: "I trust you, Iris. You're too honest for this.",
            ar: "أنا أثق بكِ يا آيريس. أنتِ صادقة أكثر من أن تفعلي هذا.",
          },
        ],
        question: {
          en: "What did Wendy do with her shell?",
          ar: "ماذا فعلت ويندي بصدفتها؟",
          options: [
            { en: "She gave it to Iris", ar: "أعطتها لآيريس" },
            { en: "She threw it into the sea", ar: "رمتها في البحر" },
            { en: "She kept it and didn't vote", ar: "احتفظت بها ولم تصوّت" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Follow the Wires",
        titleAr: "اتبعوا الأسلاك",
        lines: [
          {
            who: "Iris",
            en: "Let me prove it. Every camera has a wire, and every wire goes somewhere.",
            ar: "دعوني أثبت ذلك. لكل كاميرا سلك، وكل سلك يذهب إلى مكان ما.",
          },
          {
            who: "Iris",
            en: "If we follow them, we'll find the person who is watching us.",
            ar: "إذا تبعناها، فسنجد الشخص الذي يراقبنا.",
          },
          {
            en: "They followed the black wires through the forest for two hours, past a stream and a dead tree.",
            ar: "تبعوا الأسلاك السوداء عبر الغابة ساعتين، مروراً بجدول ماء وشجرة ميتة.",
          },
          {
            en: "Finn walked last. He kept saying that they should turn back before dark.",
            ar: "كان فين يمشي في الآخر. ظل يقول إن عليهم أن يعودوا قبل الظلام.",
          },
          {
            who: "Boyd",
            en: "The boy's right. Look at that sky. There's weather coming.",
            ar: "الفتى على حق. انظروا إلى تلك السماء. هناك عاصفة قادمة.",
          },
        ],
        question: {
          en: "What did Iris hope to find?",
          ar: "ماذا كانت آيريس تأمل أن تجد؟",
          options: [
            { en: "The person watching them", ar: "الشخص الذي يراقبهم" },
            { en: "Fresh water", ar: "ماءً عذباً" },
            { en: "Her own photo", ar: "صورتها" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Cliff",
        titleAr: "الجرف",
        lines: [
          {
            en: "At last, the trees ended, and so did the land. The wires ran over the edge of a cliff.",
            ar: "أخيراً انتهت الأشجار، وانتهت الأرض أيضاً. كانت الأسلاك تنزل من حافة جرف.",
          },
          {
            en: "Far below, dark waves were breaking on the rocks.",
            ar: "في الأسفل البعيد، كانت أمواج داكنة تتكسّر على الصخور.",
          },
          {
            who: "Priya",
            en: "We can't climb down there tonight. So we still know nothing.",
            ar: "لا يمكننا أن ننزل إلى هناك الليلة. إذن ما زلنا لا نعرف شيئاً.",
          },
          {
            who: "Iris",
            en: "We know one thing. Nobody walks two hours to hide a lie of mine.",
            ar: "نعرف شيئاً واحداً. لا أحد يمشي ساعتين ليخفي كذبة لي.",
          },
          {
            en: "She turned to the last camera and looked straight into it, as if someone could answer.",
            ar: "التفتت إلى آخر كاميرا ونظرت فيها مباشرة، كأن أحداً يستطيع أن يجيب.",
          },
          {
            en: "While she was looking, the little red light went out.",
            ar: "وبينما كانت تنظر، انطفأ الضوء الأحمر الصغير.",
          },
        ],
        question: {
          en: "Why couldn't they follow the wires any further?",
          ar: "لماذا لم يستطيعوا أن يتبعوا الأسلاك أكثر؟",
          options: [
            { en: "The wires had been cut", ar: "كانت الأسلاك مقطوعة" },
            { en: "The wires went over a cliff", ar: "كانت الأسلاك تنزل من جرف" },
            { en: "Cal refused to walk", ar: "رفض كال أن يمشي" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What is the biggest problem for the group now?",
      ar: "ما أكبر مشكلة للمجموعة الآن؟",
      options: [
        { en: "They have lost all their shells", ar: "فقدوا كل أصدافهم" },
        { en: "Boyd wants to leave alone", ar: "يريد بويد أن يغادر وحده" },
        { en: "They don't trust one another any more", ar: "لم يعد بعضهم يثق ببعض" },
      ],
      answer: 2,
    },
    words: [
      { word: "shell", sentence: "Each person had one ___", hintAr: "صدفة." },
      { word: "trust", sentence: "I ___ you, Iris.", hintAr: "يثق بـ." },
      { word: "wire", sentence: "Every camera has a ___", hintAr: "سلك." },
      { word: "cliff", sentence: "The wires ran over the edge of a ___.", hintAr: "جرف." },
      { word: "waves", sentence: "dark ___ were breaking on the rocks.", hintAr: "أمواج." },
    ],
  },
  {
    slug: "the-storm",
    order: 43,
    level: "B1",
    tone: "inspiring",
    icon: "waves",
    title: "The Storm",
    titleAr: "العاصفة",
    summary:
      "The lights go out one by one. Then the sea comes for the camp, and the strongest man on the island can't move.",
    summaryAr:
      "تنطفئ الأضواء واحداً بعد آخر. ثم يهجم البحر على المخيّم، ولا يستطيع أقوى رجل في الجزيرة أن يتحرّك.",
    cast: {
      Priya: "zara",
      Iris: "ash",
      Cal: "russ",
      Wendy: "autumn",
      Finn: "calm-male",
      Boyd: "david",
    },
    sections: [
      {
        title: "One by One",
        titleAr: "واحداً بعد آخر",
        lines: [
          {
            en: "All the way back through the forest, the red lights were dying, one tree after another.",
            ar: "طوال طريق العودة عبر الغابة، كانت الأضواء الحمراء تنطفئ، شجرة بعد شجرة.",
          },
          {
            who: "Priya",
            en: "It's still the game. It has to be. They want to frighten us.",
            ar: "ما زالت اللعبة. لا بد أنها كذلك. يريدون أن يخيفونا.",
          },
          {
            who: "Iris",
            en: "Would a television show turn off its own cameras?",
            ar: "هل يطفئ برنامج تلفزيوني كاميراته بنفسه؟",
          },
          {
            who: "Iris",
            en: "Somewhere, a machine has no more fuel. Somebody should have filled it today, and nobody did.",
            ar: "في مكان ما، آلة نفد منها الوقود. كان يجب أن يملأها أحد اليوم، ولم يفعل أحد.",
          },
          {
            en: "For once, Priya had no argument. The crew was not hiding. The crew was missing.",
            ar: "ولأول مرة، لم يكن عند بريا حجّة. لم يكن الطاقم مختبئاً. كان الطاقم مفقوداً.",
          },
        ],
        question: {
          en: "Why did Iris believe that it wasn't a game any more?",
          ar: "لماذا صدّقت آيريس أن الأمر لم يعد لعبة؟",
          options: [
            { en: "She had found the boat", ar: "كانت قد وجدت القارب" },
            { en: "A show wouldn't turn off its own cameras", ar: "لن يطفئ برنامج كاميراته بنفسه" },
            { en: "Priya told her the truth", ar: "أخبرتها بريا الحقيقة" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Two Million People",
        titleAr: "مليونا شخص",
        lines: [
          {
            en: "The storm reached them at sunset. In minutes, the waves were pulling at the tents.",
            ar: "وصلت العاصفة إليهم عند الغروب. خلال دقائق، كانت الأمواج تسحب الخيام.",
          },
          {
            en: "The only shelter was a cave in the hill, and the sea already covered the path to it.",
            ar: "كان الملجأ الوحيد كهفاً في التل، وكان البحر قد غطّى الطريق إليه.",
          },
          {
            en: "Five of them stepped into the dark water. Cal stood on the sand and didn't move.",
            ar: "دخل خمسة منهم إلى الماء المظلم. وقف كال على الرمل ولم يتحرّك.",
          },
          {
            who: "Cal",
            en: "I can't swim. All those beach videos... I never went deeper than my knees.",
            ar: "لا أستطيع السباحة. كل مقاطع الشاطئ تلك... لم أدخل الماء أعمق من ركبتيّ قط.",
          },
          {
            who: "Cal",
            en: "Two million people think I'm brave.",
            ar: "مليونا شخص يظنون أنني شجاع.",
          },
        ],
        question: {
          en: "What was Cal's secret?",
          ar: "ما سر كال؟",
          options: [
            { en: "He couldn't swim", ar: "لم يكن يستطيع السباحة" },
            { en: "He had no followers", ar: "لم يكن عنده متابعون" },
            { en: "He worked for the show", ar: "كان يعمل لصالح البرنامج" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Hold On",
        titleAr: "تمسّكوا",
        lines: [
          {
            en: "Wendy walked back out of the water. She was fifty-eight, small and round, and she wasn't afraid of anybody.",
            ar: "رجعت ويندي من الماء. كانت في الثامنة والخمسين، قصيرة ممتلئة، ولا تخاف من أحد.",
          },
          {
            who: "Wendy",
            en: "Listen to me. I've driven drunk people, angry people and one live goat. Everybody on my bus gets home.",
            ar: "اسمعني. لقد أوصلتُ أناساً سكارى وغاضبين ومعزاة حية. كل من يركب حافلتي يصل إلى بيته.",
          },
          {
            who: "Wendy",
            en: "Make a line! Hold the shirt in front of you, and don't let go!",
            ar: "اصطفّوا! أمسكوا قميص من أمامكم ولا تتركوه!",
          },
          {
            en: "With the water up to their chests, six people crossed the bay like one long animal.",
            ar: "والماء يصل إلى صدورهم، عبر الستة الخليج كأنهم حيوان واحد طويل.",
          },
          {
            en: "Cal kept his eyes closed and held Wendy's shirt with both hands.",
            ar: "أبقى كال عينيه مغمضتين وتمسّك بقميص ويندي بيديه الاثنتين.",
          },
        ],
        question: {
          en: "How did they reach the cave safely?",
          ar: "كيف وصلوا إلى الكهف بأمان؟",
          options: [
            { en: "They waited until morning", ar: "انتظروا حتى الصباح" },
            { en: "They used a small boat", ar: "استعملوا قارباً صغيراً" },
            { en: "They held on to one another in a line", ar: "تمسّك بعضهم ببعض في صف" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "A Yellow Window",
        titleAr: "نافذة صفراء",
        lines: [
          {
            en: "In the cave, they counted their food: four coconuts and one can of beans.",
            ar: "في الكهف، عدّوا طعامهم: أربع جوزات هند وعلبة فاصولياء واحدة.",
          },
          {
            en: "Finn had gone out alone to look for dry wood. He came back an hour later with none.",
            ar: "كان فين قد خرج وحده ليبحث عن خشب جاف. عاد بعد ساعة من دون شيء.",
          },
          { who: "Finn", en: "Everything's wet. Sorry.", ar: "كل شيء مبلّل. آسف." },
          {
            en: "Boyd was watching the storm from the entrance. Suddenly, he raised his hand.",
            ar: "كان بويد يراقب العاصفة من المدخل. فجأة رفع يده.",
          },
          {
            who: "Boyd",
            en: "There! Below the cliff, on the other side. That's a window.",
            ar: "هناك! تحت الجرف، على الجانب الآخر. تلك نافذة.",
          },
          {
            en: "It was small and yellow, and somebody had just turned it on.",
            ar: "كانت صغيرة وصفراء، وقد أضاءها أحد للتو.",
          },
        ],
        question: {
          en: "What did Boyd see from the cave?",
          ar: "ماذا رأى بويد من الكهف؟",
          options: [
            { en: "A ship", ar: "سفينة" },
            { en: "A light in a window", ar: "ضوءاً في نافذة" },
            { en: "The crew on the beach", ar: "الطاقم على الشاطئ" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What does the yellow window mean?",
      ar: "ماذا تعني النافذة الصفراء؟",
      options: [
        {
          en: "Somebody has been in a hidden building on the island",
          ar: "كان أحد في مبنى مخفي على الجزيرة",
        },
        { en: "The storm is over", ar: "انتهت العاصفة" },
        { en: "The cameras are working again", ar: "عادت الكاميرات للعمل" },
      ],
      answer: 0,
    },
    words: [
      { word: "fuel", sentence: "a machine has no more ___.", hintAr: "وقود." },
      { word: "storm", sentence: "The ___ reached them at sunset.", hintAr: "عاصفة." },
      { word: "shelter", sentence: "The only ___ was a cave", hintAr: "ملجأ." },
      { word: "goat", sentence: "angry people and one live ___.", hintAr: "معزاة." },
      { word: "coconuts", sentence: "four ___ and one can of beans.", hintAr: "جوز هند." },
    ],
  },
  {
    slug: "the-yellow-window",
    order: 44,
    level: "B1",
    tone: "serious",
    icon: "camera",
    title: "The Yellow Window",
    titleAr: "النافذة الصفراء",
    summary:
      "Behind a hidden door, twelve screens are waiting. One of them shows a face that everybody trusts.",
    summaryAr: "خلف باب مخفي تنتظر اثنتا عشرة شاشة. إحداها تُظهر وجهاً يثق به الجميع.",
    cast: {
      Finn: "calm-male",
      Wendy: "autumn",
      Boyd: "david",
      Priya: "zara",
      Iris: "ash",
      Cal: "russ",
    },
    sections: [
      {
        title: "The Long Way Down",
        titleAr: "الطريق الطويل نزولاً",
        lines: [
          {
            en: "By morning, the storm had passed. The sea was flat and innocent, as if nothing had happened.",
            ar: "بحلول الصباح، كانت العاصفة قد مرّت. كان البحر ساكناً بريئاً، كأن شيئاً لم يحدث.",
          },
          {
            who: "Finn",
            en: "I don't think we should go. What if it's dangerous? Let's wait for the crew here.",
            ar: "لا أظن أن علينا الذهاب. ماذا لو كان خطيراً؟ لننتظر الطاقم هنا.",
          },
          {
            who: "Wendy",
            en: "You're very nervous this morning, love. You haven't touched your coconut.",
            ar: "أنتَ متوتّر جداً هذا الصباح يا عزيزي. لم تلمس جوز الهند.",
          },
          {
            en: "Boyd found an old path beside the cliff. It was steep and slippery, and nobody talked.",
            ar: "وجد بويد طريقاً قديماً بجانب الجرف. كان شديد الانحدار وزلقاً، ولم يتكلّم أحد.",
          },
          {
            en: "At the bottom, under a net full of leaves, there was a grey metal door.",
            ar: "في الأسفل، تحت شبكة مليئة بالأوراق، كان هناك باب معدني رمادي.",
          },
        ],
        question: {
          en: "What did Finn want to do that morning?",
          ar: "ماذا أراد فين أن يفعل ذلك الصباح؟",
          options: [
            { en: "Climb down first", ar: "أن ينزل أولاً" },
            { en: "Swim to the other side", ar: "أن يسبح إلى الجانب الآخر" },
            { en: "Stay and wait for the crew", ar: "أن يبقى وينتظر الطاقم" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Twelve Screens",
        titleAr: "اثنتا عشرة شاشة",
        lines: [
          {
            en: "The door wasn't locked. A small lamp was still burning on its own battery.",
            ar: "لم يكن الباب مقفلاً. كان مصباح صغير لا يزال مشتعلاً ببطاريته الخاصة.",
          },
          {
            en: "There were wet footprints on the floor, and they led to a chair.",
            ar: "كانت على الأرض آثار أقدام مبلّلة، وكانت تقود إلى كرسي.",
          },
          {
            en: "The wall was covered with screens, twelve of them, and all of them were black.",
            ar: "كان الجدار مغطّى بالشاشات، اثنتا عشرة شاشة، وكلها سوداء.",
          },
          {
            who: "Priya",
            en: "So this is where they watched us eat, sleep and cry.",
            ar: "إذن من هنا كانوا يشاهدوننا نأكل وننام ونبكي.",
          },
          {
            who: "Boyd",
            en: "Somebody sat here last night, in the middle of that storm. Those feet are still wet.",
            ar: "جلس أحد هنا الليلة الماضية، وسط تلك العاصفة. تلك الآثار ما زالت مبلّلة.",
          },
        ],
        question: {
          en: "What told Boyd that somebody had been there?",
          ar: "ما الذي دلّ بويد على أن أحداً كان هناك؟",
          options: [
            { en: "The wet footprints", ar: "آثار الأقدام المبلّلة" },
            { en: "The warm coffee", ar: "القهوة الدافئة" },
            { en: "The broken door", ar: "الباب المكسور" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Day Three",
        titleAr: "اليوم الثالث",
        lines: [
          {
            en: "Next to the chair, Iris found a small player with a tape inside. She pressed the button.",
            ar: "بجانب الكرسي، وجدت آيريس جهازاً صغيراً بداخله شريط. ضغطت الزر.",
          },
          {
            en: 'One screen came to life. "Day three, private interview," said the white letters at the bottom.',
            ar: 'أضاءت شاشة واحدة. "اليوم الثالث، مقابلة خاصة"، قالت الحروف البيضاء في الأسفل.',
          },
          {
            en: "A young man was sitting in this very room, eating a large sandwich.",
            ar: "كان شاب يجلس في هذه الغرفة نفسها ويأكل شطيرة كبيرة.",
          },
          {
            who: "Finn",
            en: "They like me. Iris trusts me the most. Honestly, it's almost too easy.",
            ar: "إنهم يحبونني. آيريس تثق بي أكثر من الجميع. بصراحة، الأمر سهل أكثر من اللازم.",
          },
          {
            en: "On the screen, Finn laughed and wiped his mouth. They had all been hungry on day three.",
            ar: "على الشاشة، ضحك فين ومسح فمه. كانوا جميعاً جائعين في اليوم الثالث.",
          },
        ],
        question: {
          en: "What did the tape show?",
          ar: "ماذا أظهر الشريط؟",
          options: [
            { en: "Iris stealing a photo", ar: "آيريس تسرق صورة" },
            { en: "Finn talking about the others", ar: "فين يتحدّث عن الآخرين" },
            { en: "The crew leaving the island", ar: "الطاقم يغادر الجزيرة" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Kindest Smile",
        titleAr: "ألطف ابتسامة",
        lines: [
          {
            en: "Slowly, they all turned around. Finn was standing in the doorway, and he wasn't smiling.",
            ar: "ببطء، التفتوا جميعاً. كان فين واقفاً عند الباب، ولم يكن يبتسم.",
          },
          {
            who: "Cal",
            en: "It was you! And you gave me your shell!",
            ar: "كنتَ أنت! وأعطيتني صدفتك!",
          },
          {
            en: "Iris picked up something from under the chair. It was a photo of herself, bent and a little wet.",
            ar: "التقطت آيريس شيئاً من تحت الكرسي. كانت صورة لها، مثنيّة ومبلّلة قليلاً.",
          },
          { who: "Iris", en: "You said you trusted me.", ar: "قلتَ إنك تثق بي." },
          {
            who: "Finn",
            en: "I do. That part was true. Please, there's something much worse that I haven't told you.",
            ar: "أنا أثق بكِ. ذلك الجزء كان صحيحاً. أرجوكم، هناك شيء أسوأ بكثير لم أخبركم به.",
          },
        ],
        question: {
          en: "What did Iris find under the chair?",
          ar: "ماذا وجدت آيريس تحت الكرسي؟",
          options: [
            { en: "A shell", ar: "صدفة" },
            { en: "Another tape", ar: "شريطاً آخر" },
            { en: "Her missing photo", ar: "صورتها المفقودة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What has the group discovered about Finn?",
      ar: "ماذا اكتشفت المجموعة عن فين؟",
      options: [
        { en: "He is afraid of the sea", ar: "يخاف من البحر" },
        {
          en: "He is the insider, and he removed the photo",
          ar: "هو المدسوس، وهو الذي أخذ الصورة",
        },
        { en: "He has already won the prize", ar: "فاز بالجائزة مسبقاً" },
      ],
      answer: 1,
    },
    words: [
      { word: "steep", sentence: "It was ___ and slippery", hintAr: "شديد الانحدار." },
      { word: "leaves", sentence: "under a net full of ___", hintAr: "أوراق الشجر." },
      { word: "bent", sentence: "a photo of herself, ___ and a little wet.", hintAr: "مثني." },
      { word: "screens", sentence: "The wall was covered with ___", hintAr: "شاشات." },
      { word: "interview", sentence: "Day three, private ___", hintAr: "مقابلة." },
    ],
  },
  {
    slug: "the-insider",
    order: 45,
    level: "B1",
    tone: "serious",
    icon: "coffee",
    title: "The Insider",
    titleAr: "الشخص المدسوس",
    summary:
      "Finn tells them everything. The worst part isn't what he did. It is what the crew was supposed to do.",
    summaryAr: "يخبرهم فين بكل شيء. أسوأ جزء ليس ما فعله هو، بل ما كان يجب أن يفعله الطاقم.",
    cast: {
      Finn: "calm-male",
      Priya: "zara",
      Cal: "russ",
      Boyd: "david",
      Iris: "ash",
      Wendy: "autumn",
    },
    sections: [
      {
        title: "The Boy Who Makes Coffee",
        titleAr: "الفتى الذي يصنع القهوة",
        lines: [
          {
            en: "Finn sat down on the floor. Without the smile, he looked about fifteen.",
            ar: "جلس فين على الأرض. من دون الابتسامة، بدا في الخامسة عشرة.",
          },
          {
            who: "Priya",
            en: "Start talking. And remember that I question liars for a living.",
            ar: "ابدأ الكلام. وتذكّر أن عملي هو استجواب الكذّابين.",
          },
          {
            who: "Finn",
            en: "I'm nobody. Usually, I just make the coffee. Then the producer said I had an honest face.",
            ar: "أنا لا أحد. عادةً أصنع القهوة فقط. ثم قال المنتج إن وجهي صادق.",
          },
          {
            who: "Finn",
            en: "He wanted fights. I had to make you suspicious of one another, a little every day.",
            ar: "أراد شجارات. كان عليّ أن أجعل بعضكم يشك في بعض، قليلاً كل يوم.",
          },
          {
            who: "Cal",
            en: "I thought you were my friend! I taught you my morning exercises!",
            ar: "ظننتُ أنك صديقي! علّمتك تماريني الصباحية!",
          },
        ],
        question: {
          en: "Why did the producer choose Finn?",
          ar: "لماذا اختار المنتج فين؟",
          options: [
            { en: "He looked honest", ar: "كان يبدو صادقاً" },
            { en: "He was a famous actor", ar: "كان ممثّلاً مشهوراً" },
            { en: "He was the strongest", ar: "كان الأقوى" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Twenty-Four Hours",
        titleAr: "أربع وعشرون ساعة",
        lines: [
          {
            who: "Boyd",
            en: "Never mind the friendship. Where is the crew, son?",
            ar: "دعك من الصداقة. أين الطاقم يا بني؟",
          },
          {
            who: "Finn",
            en: "They planned to leave you alone for twenty-four hours. That was the surprise.",
            ar: "خطّطوا أن يتركوكم وحدكم أربعاً وعشرين ساعة. تلك كانت المفاجأة.",
          },
          {
            who: "Finn",
            en: "They were only going behind the reef, to watch you from the boat. They promised to be back on day ten.",
            ar: "كانوا سيذهبون فقط خلف الشعاب ليشاهدوكم من القارب. وعدوا أن يعودوا في اليوم العاشر.",
          },
          {
            en: "Iris didn't need to count on her fingers. It was the afternoon of day eleven.",
            ar: "لم تحتج آيريس أن تعدّ على أصابعها. كان عصر اليوم الحادي عشر.",
          },
          {
            who: "Finn",
            en: "That's why I came here last night. I called them on the radio for an hour. Nobody answered.",
            ar: "لهذا جئتُ إلى هنا الليلة الماضية. ناديتهم على الراديو ساعة كاملة. لم يجب أحد.",
          },
        ],
        question: {
          en: "Why had Finn gone to the hidden room at night?",
          ar: "لماذا ذهب فين إلى الغرفة المخفية ليلاً؟",
          options: [
            { en: "To eat in secret", ar: "ليأكل سراً" },
            { en: "To burn the tapes", ar: "ليحرق الأشرطة" },
            { en: "To call the crew by radio", ar: "لينادي الطاقم بالراديو" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Nobody Leaves the Ship",
        titleAr: "لا أحد يغادر السفينة",
        lines: [
          {
            who: "Cal",
            en: "I say we vote him out. Right now.",
            ar: "أقول أن نصوّت لإخراجه. الآن فوراً.",
          },
          {
            who: "Priya",
            en: "Out of what, Cal? We're on an island.",
            ar: "إخراجه من ماذا يا كال؟ نحن على جزيرة.",
          },
          {
            who: "Boyd",
            en: "I have something to confess too. I wasn't a captain. I was the ship's cook.",
            ar: "عندي ما أعترف به أنا أيضاً. لم أكن قبطاناً. كنتُ طبّاخ السفينة.",
          },
          {
            who: "Boyd",
            en: "But I learned this in the kitchen: you don't throw people into the sea, not even bad ones.",
            ar: "لكنني تعلّمتُ هذا في المطبخ: لا ترمِ الناس في البحر، ولا حتى السيئين منهم.",
          },
          {
            en: "Everybody looked at Iris. She broke her last piece of coconut in two and gave half to Finn.",
            ar: "نظر الجميع إلى آيريس. كسرت آخر قطعة جوز هند إلى نصفين وأعطت فين نصفها.",
          },
          {
            who: "Iris",
            en: "Six people is better than five. That's just maths.",
            ar: "ستة أشخاص أفضل من خمسة. هذه مجرد رياضيات.",
          },
        ],
        question: {
          en: "What did Boyd confess?",
          ar: "بماذا اعترف بويد؟",
          options: [
            { en: "He couldn't swim", ar: "لا يستطيع السباحة" },
            { en: "He had been a cook, not a captain", ar: "كان طبّاخاً لا قبطاناً" },
            { en: "He had helped Finn", ar: "ساعد فين" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Something Orange",
        titleAr: "شيء برتقالي",
        lines: [
          {
            en: "They walked back along the shore while the sun was going down.",
            ar: "عادوا سيراً على طول الساحل بينما كانت الشمس تغرب.",
          },
          {
            en: "Wendy saw it first. Something orange was moving up and down in the shallow water.",
            ar: "رأته ويندي أولاً. كان شيء برتقالي يتحرّك صعوداً ونزولاً في الماء الضحل.",
          },
          {
            en: "Boyd ran in and pulled it out. It was a life jacket, and one side was torn.",
            ar: "ركض بويد وسحبه من الماء. كان سترة نجاة، وأحد جوانبها ممزّق.",
          },
          { who: "Wendy", en: "There's a name on it.", ar: "يوجد اسم عليه." },
          {
            en: "The letters were big and gold, because the man who wore it loved big gold letters: CHIP LAWSON.",
            ar: "كانت الحروف كبيرة وذهبية، لأن الرجل الذي يلبسها يحب الحروف الذهبية الكبيرة: تشيب لوسون.",
          },
          {
            who: "Finn",
            en: "That's our host. He never takes it off. He's afraid of water.",
            ar: "هذا مقدّم برنامجنا. لا يخلعها أبداً. إنه يخاف من الماء.",
          },
        ],
        question: {
          en: "Whose life jacket was it?",
          ar: "لمن كانت سترة النجاة؟",
          options: [
            { en: "The show's host", ar: "مقدّم البرنامج" },
            { en: "The producer", ar: "المنتج" },
            { en: "Boyd", ar: "بويد" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What do they fear when they see the jacket?",
      ar: "ما الذي يخشونه عندما يرون السترة؟",
      options: [
        { en: "That Finn is lying again", ar: "أن فين يكذب مرة أخرى" },
        { en: "That the show has ended", ar: "أن البرنامج انتهى" },
        { en: "That something bad has happened to the crew", ar: "أن شيئاً سيئاً حدث للطاقم" },
      ],
      answer: 2,
    },
    words: [
      { word: "producer", sentence: "the ___ said I had an honest face.", hintAr: "منتج." },
      { word: "reef", sentence: "They were only going behind the ___", hintAr: "شعاب بحرية." },
      { word: "captain", sentence: "I wasn't a ___.", hintAr: "قبطان." },
      { word: "shore", sentence: "They walked back along the ___", hintAr: "ساحل." },
      { word: "torn", sentence: "one side was ___.", hintAr: "ممزّق." },
    ],
  },
  {
    slug: "the-raft",
    order: 46,
    level: "B1",
    tone: "inspiring",
    icon: "waves",
    title: "The Raft",
    titleAr: "الطوف",
    summary:
      "The people who were watching them now need them. Six contestants, forty meters of rope and the biggest letters on television.",
    summaryAr:
      "الذين كانوا يراقبونهم يحتاجون إليهم الآن. ستة متسابقين وأربعون متراً من الحبال وأكبر حروف في التلفاز.",
    cast: {
      Boyd: "david",
      Iris: "ash",
      Cal: "russ",
      Priya: "zara",
      Wendy: "autumn",
      Finn: "calm-male",
    },
    sections: [
      {
        title: "Eleven",
        titleAr: "أحد عشر",
        lines: [
          {
            en: "At first light, Boyd climbed the hill with the binoculars from the hidden room.",
            ar: "مع أول ضوء، صعد بويد التل ومعه المنظار من الغرفة المخفية.",
          },
          {
            who: "Boyd",
            en: "The boat hit the reef. I can see half of it.",
            ar: "اصطدم القارب بالشعاب. أستطيع أن أرى نصفه.",
          },
          {
            who: "Boyd",
            en: "And there are people! They are standing on a rock, about the size of a tennis court.",
            ar: "وهناك أناس! إنهم واقفون على صخرة بحجم ملعب تنس تقريباً.",
          },
          {
            en: "Iris took the binoculars and counted slowly. Then she counted again to be certain.",
            ar: "أخذت آيريس المنظار وعدّت ببطء. ثم عدّت مرة أخرى لتتأكّد.",
          },
          {
            who: "Iris",
            en: "Eleven. Eleven cups of coffee, and eleven people. They're all alive.",
            ar: "أحد عشر. أحد عشر كوب قهوة، وأحد عشر شخصاً. كلهم أحياء.",
          },
        ],
        question: {
          en: "How did Iris know that nobody from the crew was missing?",
          ar: "كيف عرفت آيريس أنه لا ينقص أحد من الطاقم؟",
          options: [
            { en: "Finn read their names", ar: "قرأ فين أسماءهم" },
            { en: "She compared them with the cups", ar: "قارنت عددهم بعدد الأكواب" },
            { en: "They answered on the radio", ar: "أجابوا على الراديو" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "The Wrong Way Round",
        titleAr: "بالمقلوب",
        lines: [
          {
            who: "Cal",
            en: "Let me understand this. The contestants have to rescue the television crew?",
            ar: "دعوني أفهم هذا. على المتسابقين أن ينقذوا طاقم التلفزيون؟",
          },
          {
            en: "Priya began to laugh. Nobody had ever heard her laugh before, and it was surprisingly loud.",
            ar: "بدأت بريا تضحك. لم يسمعها أحد تضحك من قبل، وكانت ضحكتها عالية على نحو مفاجئ.",
          },
          {
            who: "Boyd",
            en: "They have no water out there. By tomorrow, it won't be funny.",
            ar: "ليس عندهم ماء هناك. غداً لن يكون الأمر مضحكاً.",
          },
          {
            who: "Wendy",
            en: "Then we need something that floats. What did they use for all those silly games?",
            ar: "إذن نحتاج شيئاً يطفو. ماذا كانوا يستعملون في كل تلك الألعاب السخيفة؟",
          },
          {
            who: "Finn",
            en: "There are twenty empty barrels behind the stage. I know, because I had to paint them.",
            ar: "هناك عشرون برميلاً فارغاً خلف المسرح. أعرف ذلك لأنني اضطررتُ أن أطليها.",
          },
        ],
        question: {
          en: "Why did they have to hurry?",
          ar: "لماذا كان عليهم أن يسرعوا؟",
          options: [
            { en: "The crew had no water", ar: "لم يكن عند الطاقم ماء" },
            { en: "Another storm was coming", ar: "كانت عاصفة أخرى قادمة" },
            { en: "The barrels were sinking", ar: "كانت البراميل تغرق" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "LAST",
        titleAr: "آخر",
        lines: [
          {
            en: "They worked without a break. Boyd taught them knots, and Iris calculated how many barrels could carry four people.",
            ar: "عملوا بلا استراحة. علّمهم بويد العُقد، وحسبت آيريس كم برميلاً يحمل أربعة أشخاص.",
          },
          {
            en: "But a raft needs a floor, and there wasn't a single board on the island.",
            ar: "لكن الطوف يحتاج إلى أرضية، ولم يكن في الجزيرة لوح خشب واحد.",
          },
          {
            en: "Priya looked up at the show's name. The letters stood on the hill, each one taller than a man.",
            ar: "رفعت بريا نظرها إلى اسم البرنامج. كانت الحروف واقفة على التل، وكل واحد منها أطول من رجل.",
          },
          {
            who: "Priya",
            en: "Those are made of wood, aren't they?",
            ar: "تلك مصنوعة من الخشب، أليس كذلك؟",
          },
          {
            en: "By evening, the raft was ready. Its floor was four enormous letters, and they spelled the word LAST.",
            ar: 'بحلول المساء، كان الطوف جاهزاً. كانت أرضيته أربعة حروف ضخمة تشكّل كلمة "آخر" بالإنجليزية.',
          },
        ],
        question: {
          en: "What did they use for the floor of the raft?",
          ar: "ماذا استعملوا لأرضية الطوف؟",
          options: [
            { en: "Old tents", ar: "خياماً قديمة" },
            { en: "The door of the hidden room", ar: "باب الغرفة المخفية" },
            { en: "Letters from the show's name", ar: "حروفاً من اسم البرنامج" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Who Goes?",
        titleAr: "من يذهب؟",
        lines: [
          {
            who: "Boyd",
            en: "I'll stand at the back and steer. I need three people with strong arms.",
            ar: "سأقف في الخلف وأوجّه الطوف. أحتاج ثلاثة أشخاص بأذرع قوية.",
          },
          {
            en: "Iris and Finn stepped forward. Then everyone carefully avoided looking at Cal.",
            ar: "تقدّمت آيريس وفين. ثم تجنّب الجميع بحذر النظر إلى كال.",
          },
          {
            en: "He had the strongest arms on the island. He also had the whitest face.",
            ar: "كانت ذراعاه الأقوى في الجزيرة. وكان وجهه أيضاً الأكثر شحوباً.",
          },
          {
            who: "Cal",
            en: "Nobody's filming, right? Then I can say it. I'm terrified.",
            ar: "لا أحد يصوّر، صحيح؟ إذن أستطيع أن أقولها. أنا مرعوب.",
          },
          {
            en: "He put on the torn orange jacket and sat down on the letter S.",
            ar: "لبس السترة البرتقالية الممزّقة وجلس على حرف S.",
          },
          {
            en: "They were halfway to the reef when Boyd stopped singing. Ahead of them, a wave was rising like a wall.",
            ar: "كانوا في منتصف الطريق إلى الشعاب عندما توقّف بويد عن الغناء. أمامهم كانت موجة ترتفع كالجدار.",
          },
        ],
        question: {
          en: "Why was it brave of Cal to go?",
          ar: "لماذا كان ذهاب كال شجاعة؟",
          options: [
            { en: "He had hurt his arm", ar: "كانت ذراعه مصابة" },
            { en: "He was terrified and couldn't swim", ar: "كان مرعوباً ولا يستطيع السباحة" },
            { en: "He didn't like the crew", ar: "لم يكن يحب الطاقم" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "How has Cal changed since the first day?",
      ar: "كيف تغيّر كال منذ اليوم الأول؟",
      options: [
        {
          en: "He is honest about his fear and helps anyway",
          ar: "صار صادقاً بشأن خوفه ويساعد مع ذلك",
        },
        { en: "He cares even more about his hair", ar: "صار يهتم بشعره أكثر" },
        { en: "He has learned to swim", ar: "تعلّم السباحة" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "barrels",
        sentence: "There are twenty empty ___ behind the stage.",
        hintAr: "براميل.",
      },
      { word: "knots", sentence: "Boyd taught them ___", hintAr: "عُقد." },
      { word: "raft", sentence: "a ___ needs a floor", hintAr: "طوف." },
      { word: "steer", sentence: "I'll stand at the back and ___.", hintAr: "يوجّه، يقود." },
      { word: "wood", sentence: "Those are made of ___", hintAr: "خشب." },
    ],
  },
  {
    slug: "no-cameras",
    order: 47,
    level: "B1",
    tone: "inspiring",
    icon: "heart",
    title: "Nobody Is Filming",
    titleAr: "لا أحد يصوّر",
    summary:
      "One wave, eleven people on a rock and a million dollars for the last one on the island. The last episode.",
    summaryAr:
      "موجة واحدة وأحد عشر شخصاً على صخرة ومليون دولار لآخر من يبقى على الجزيرة. الحلقة الأخيرة.",
    cast: {
      Boyd: "david",
      Cal: "russ",
      Iris: "ash",
      Finn: "calm-male",
      Priya: "zara",
      Wendy: "autumn",
    },
    sections: [
      {
        title: "The Wave",
        titleAr: "الموجة",
        lines: [
          {
            who: "Boyd",
            en: "Straight into it! Don't look at the wave, just paddle!",
            ar: "مباشرة نحوها! لا تنظروا إلى الموجة، جدّفوا فقط!",
          },
          {
            en: "The raft climbed until it was almost standing, and then it fell down the other side with a crash.",
            ar: "صعد الطوف حتى كاد يقف عمودياً، ثم هوى على الجانب الآخر بصوت مدوٍّ.",
          },
          {
            en: "When the water cleared, there were three people on it. The wave took Finn.",
            ar: "عندما انقشع الماء، كان عليه ثلاثة أشخاص. أخذت الموجة فين.",
          },
          {
            en: "His hand came up once, two meters away. Cal didn't think about followers, or videos, or his knees. He jumped.",
            ar: "ظهرت يده مرة واحدة على بُعد مترين. لم يفكّر كال في المتابعين ولا المقاطع ولا ركبتيه. قفز.",
          },
          {
            who: "Cal",
            en: "I've got you! I've got you! Somebody please get me!",
            ar: "أمسكتُ بك! أمسكتُ بك! ليمسك بي أحد أرجوكم!",
          },
        ],
        question: {
          en: "What did Cal do when Finn fell in?",
          ar: "ماذا فعل كال عندما سقط فين؟",
          options: [
            { en: "He closed his eyes", ar: "أغمض عينيه" },
            { en: "He called for Boyd", ar: "نادى بويد" },
            { en: "He jumped in after him", ar: "قفز وراءه" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Rock",
        titleAr: "الصخرة",
        lines: [
          {
            en: "They reached the rock at sunset, wet, exhausted and still four.",
            ar: "وصلوا إلى الصخرة عند الغروب، مبلّلين ومنهكين وما زالوا أربعة.",
          },
          {
            en: "Eleven people with burned noses stared at the word LAST.",
            ar: 'حدّق أحد عشر شخصاً بأنوف محروقة من الشمس في كلمة "آخر".',
          },
          {
            en: 'Chip Lawson, the famous host, had lost one shoe and most of his voice. He whispered, "Is anybody filming this?"',
            ar: 'كان تشيب لوسون، المقدّم المشهور، قد فقد فردة حذاء ومعظم صوته. همس: "هل يصوّر أحد هذا؟"',
          },
          {
            who: "Iris",
            en: "Nobody is filming, Chip. Get on.",
            ar: "لا أحد يصوّر يا تشيب. اصعد.",
          },
          {
            en: "It took three trips and most of the night. In the morning, Finn put the lamp's battery into the radio, and a ship answered.",
            ar: "احتاج الأمر ثلاث رحلات ومعظم الليل. في الصباح، وضع فين بطارية المصباح في الراديو، فأجابت سفينة.",
          },
        ],
        question: {
          en: "How did they finally call for help?",
          ar: "كيف طلبوا المساعدة أخيراً؟",
          options: [
            { en: "They gave the radio a new battery", ar: "وضعوا في الراديو بطارية جديدة" },
            { en: "They made a big fire", ar: "أشعلوا ناراً كبيرة" },
            { en: "Chip found his phone", ar: "وجد تشيب هاتفه" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Clause Fourteen",
        titleAr: "البند الرابع عشر",
        lines: [
          {
            en: "On the beach, Chip suddenly remembered the prize. The last contestant on the island would get a million dollars.",
            ar: "على الشاطئ، تذكّر تشيب الجائزة فجأة. آخر متسابق على الجزيرة سيحصل على مليون دولار.",
          },
          {
            en: "The ship was waiting. Nobody moved, and everybody looked at everybody.",
            ar: "كانت السفينة تنتظر. لم يتحرّك أحد، ونظر الجميع إلى الجميع.",
          },
          {
            who: "Priya",
            en: "Has anybody read clause fourteen? If several contestants leave at the same moment, they share the prize.",
            ar: "هل قرأ أحدكم البند الرابع عشر؟ إذا غادر عدة متسابقين في اللحظة نفسها، يتقاسمون الجائزة.",
          },
          {
            who: "Finn",
            en: "Go on, then. I'm not a contestant.",
            ar: "هيا إذن. أنا لستُ متسابقاً.",
          },
          {
            who: "Wendy",
            en: "I still have my shell, love. I'm voting now, and I'm voting you in.",
            ar: "ما زالت صدفتي معي يا عزيزي. سأصوّت الآن، وأصوّت لتكون معنا.",
          },
          {
            en: "Then six people held hands, counted to three and stepped off the island together.",
            ar: "ثم أمسك الستة بعضهم بأيدي بعض، وعدّوا إلى ثلاثة، وغادروا الجزيرة معاً بخطوة واحدة.",
          },
        ],
        question: {
          en: "How did they all manage to win?",
          ar: "كيف استطاعوا جميعاً أن يفوزوا؟",
          options: [
            { en: "Chip gave each of them a million", ar: "أعطى تشيب كل واحد منهم مليوناً" },
            { en: "They left the island at the same moment", ar: "غادروا الجزيرة في اللحظة نفسها" },
            { en: "They stayed for another month", ar: "بقوا شهراً آخر" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "Six O'Clock",
        titleAr: "الساعة السادسة",
        lines: [
          {
            en: "The network lost its best episode, because there wasn't one second of film.",
            ar: "خسرت القناة أفضل حلقاتها، لأنه لم تكن هناك ثانية واحدة مصوّرة.",
          },
          {
            en: "Wendy bought her old bus and painted it orange. Boyd opened a restaurant, and he tells every guest that he was the cook.",
            ar: "اشترت ويندي حافلتها القديمة وطلتها بالبرتقالي. افتتح بويد مطعماً، ويقول لكل ضيف إنه كان الطبّاخ.",
          },
          {
            en: "Cal takes swimming lessons on Tuesdays with a group of six-year-olds. He has never posted a video of it.",
            ar: "يأخذ كال دروس سباحة كل ثلاثاء مع مجموعة أطفال في السادسة. لم ينشر أي مقطع عن ذلك.",
          },
          {
            en: "Once a year, the six of them meet on a quiet beach. Finn makes the coffee.",
            ar: "مرة في السنة، يلتقي الستة على شاطئ هادئ. ويصنع فين القهوة.",
          },
          {
            en: "And at exactly six o'clock, just to hear them all shout, Iris blows a very loud horn.",
            ar: "وفي السادسة تماماً، فقط لتسمعهم يصرخون جميعاً، تنفخ آيريس في بوق عالٍ جداً.",
          },
        ],
        question: {
          en: "Why couldn't the network show the rescue?",
          ar: "لماذا لم تستطع القناة أن تعرض عملية الإنقاذ؟",
          options: [
            { en: "Priya didn't allow it", ar: "لم تسمح بريا بذلك" },
            { en: "It was too frightening", ar: "كان مخيفاً جداً" },
            { en: "Nobody had filmed it", ar: "لم يصوّره أحد" },
          ],
          answer: 2,
          evidence: 0,
        },
      },
    ],
    closing: {
      en: "What did the six people learn about being brave?",
      ar: "ماذا تعلّم الستة عن الشجاعة؟",
      options: [
        { en: "It only counts if people see it", ar: "لا قيمة لها إلا إذا رآها الناس" },
        { en: "It matters most when nobody is watching", ar: "تكون أهم ما تكون حين لا يراك أحد" },
        { en: "It is only for strong people", ar: "هي للأقوياء فقط" },
      ],
      answer: 1,
    },
    words: [
      { word: "paddle", sentence: "Don't look at the wave, just ___!", hintAr: "يجدّف." },
      { word: "exhausted", sentence: "wet, ___ and still four.", hintAr: "منهك." },
      { word: "burned", sentence: "Eleven people with ___ noses", hintAr: "محروق." },
      { word: "clause", sentence: "Has anybody read ___ fourteen?", hintAr: "بند في عقد." },
      {
        word: "network",
        sentence: "The ___ lost its best episode",
        hintAr: "قناة، شبكة تلفزيونية.",
      },
    ],
  },
];

export const NOBODY_IS_FILMING_EXAMS: Record<string, PassageExamSeed> = {
  "day-nine": [
    q(
      "What time did the horn usually sound?",
      "في أي وقت كان البوق يُسمع عادةً؟",
      1,
      ["At nine o'clock", "في التاسعة"],
      ["At six o'clock", "في السادسة"],
      ["At eight o'clock", "في الثامنة"],
    ),
    tf("Wendy used to drive a bus.", "كانت ويندي تقود حافلة.", true),
    q(
      "How much money can the winner get?",
      "كم من المال يمكن أن يربح الفائز؟",
      0,
      ["A million dollars", "مليون دولار"],
      ["Two million dollars", "مليوني دولار"],
      ["Eleven thousand dollars", "أحد عشر ألف دولار"],
    ),
    tf("The crew's boat was still at the beach.", "كان قارب الطاقم لا يزال عند الشاطئ.", false),
    q(
      "What did Iris do before the show?",
      "ماذا كانت آيريس تعمل قبل البرنامج؟",
      2,
      ["She was a cook", "كانت طبّاخة"],
      ["She was a lawyer", "كانت محامية"],
      ["She was a teacher", "كانت معلّمة"],
    ),
  ],
  "the-sixth-photo": [
    q(
      "How many people voted for Iris?",
      "كم شخصاً صوّت ضد آيريس؟",
      0,
      ["Three", "ثلاثة"],
      ["Two", "اثنان"],
      ["Five", "خمسة"],
    ),
    tf("Finn gave his shell to Cal.", "أعطى فين صدفته لكال.", true),
    q(
      "How long did they walk through the forest?",
      "كم مشوا في الغابة؟",
      2,
      ["Twenty minutes", "عشرين دقيقة"],
      ["All night", "طوال الليل"],
      ["Two hours", "ساعتين"],
    ),
    tf("Finn wanted to keep walking after dark.", "أراد فين أن يواصلوا المشي بعد الظلام.", false),
    q(
      "What happened to the last camera?",
      "ماذا حدث لآخر كاميرا؟",
      1,
      ["It fell into the sea", "سقطت في البحر"],
      ["Its light went out", "انطفأ ضوؤها"],
      ["It began to speak", "بدأت تتكلّم"],
    ),
  ],
  "the-storm": [
    q(
      "When did the storm arrive?",
      "متى وصلت العاصفة؟",
      2,
      ["At noon", "عند الظهر"],
      ["At six in the morning", "في السادسة صباحاً"],
      ["At sunset", "عند الغروب"],
    ),
    tf("Cal is a very good swimmer.", "كال سبّاح ممتاز.", false),
    q(
      "What animal did Wendy once have on her bus?",
      "أي حيوان كان في حافلة ويندي ذات مرة؟",
      1,
      ["A dog", "كلب"],
      ["A goat", "معزاة"],
      ["A raccoon", "راكون"],
    ),
    tf("Finn was alone outside for about an hour.", "كان فين وحده في الخارج نحو ساعة.", true),
    q(
      "What did they have to eat in the cave?",
      "ماذا كان لديهم ليأكلوا في الكهف؟",
      0,
      ["Coconuts and beans", "جوز هند وفاصولياء"],
      ["Fish and rice", "سمكاً ورزّاً"],
      ["Bread and coffee", "خبزاً وقهوة"],
    ),
  ],
  "the-yellow-window": [
    q(
      "How was the sea after the storm?",
      "كيف كان البحر بعد العاصفة؟",
      0,
      ["Completely flat", "ساكناً تماماً"],
      ["Black and angry", "أسود هائجاً"],
      ["Full of boats", "مليئاً بالقوارب"],
    ),
    tf("The metal door was locked.", "كان الباب المعدني مقفلاً.", false),
    q(
      "How many screens were on the wall?",
      "كم شاشة كانت على الجدار؟",
      2,
      ["Six", "ست"],
      ["Eleven", "إحدى عشرة"],
      ["Twelve", "اثنتا عشرة"],
    ),
    tf("Finn was eating a sandwich on the tape.", "كان فين يأكل شطيرة في الشريط.", true),
    q(
      "Who noticed that Finn was nervous?",
      "من لاحظ أن فين متوتّر؟",
      1,
      ["Boyd", "بويد"],
      ["Wendy", "ويندي"],
      ["Cal", "كال"],
    ),
  ],
  "the-insider": [
    q(
      "How long did the crew plan to stay away?",
      "كم خطّط الطاقم أن يغيب؟",
      1,
      ["Eleven days", "أحد عشر يوماً"],
      ["Twenty-four hours", "أربعاً وعشرين ساعة"],
      ["One hour", "ساعة واحدة"],
    ),
    tf("The crew answered Finn's radio call.", "أجاب الطاقم نداء فين على الراديو.", false),
    q(
      "What did Iris give Finn?",
      "ماذا أعطت آيريس فين؟",
      0,
      ["Half of her food", "نصف طعامها"],
      ["Her photo", "صورتها"],
      ["The radio", "الراديو"],
    ),
    tf("Chip Lawson is afraid of water.", "يخاف تشيب لوسون من الماء.", true),
    q(
      "What color were the letters on the jacket?",
      "ما لون الحروف على السترة؟",
      2,
      ["Red", "حمراء"],
      ["White", "بيضاء"],
      ["Gold", "ذهبية"],
    ),
  ],
  "the-raft": [
    q(
      "How big was the rock?",
      "ما حجم الصخرة؟",
      2,
      ["Like a small car", "بحجم سيارة صغيرة"],
      ["Like a football stadium", "بحجم ملعب كرة قدم"],
      ["Like a tennis court", "بحجم ملعب تنس"],
    ),
    tf("Finn had painted the barrels.", "كان فين قد طلى البراميل.", true),
    q(
      "How many people went out on the raft?",
      "كم شخصاً ذهب على الطوف؟",
      0,
      ["Four", "أربعة"],
      ["Six", "ستة"],
      ["Two", "اثنان"],
    ),
    tf("Priya had often laughed on the island.", "كانت بريا تضحك كثيراً في الجزيرة.", false),
    q(
      "What did Cal wear on the raft?",
      "ماذا لبس كال على الطوف؟",
      1,
      ["His best shirt", "أفضل قمصانه"],
      ["The orange life jacket", "سترة النجاة البرتقالية"],
      ["A captain's hat", "قبعة قبطان"],
    ),
  ],
  "no-cameras": [
    q(
      "What had Chip lost?",
      "ماذا فقد تشيب؟",
      0,
      ["One shoe", "فردة حذاء"],
      ["His phone", "هاتفه"],
      ["His glasses", "نظارته"],
    ),
    tf("The raft brought everyone back in one trip.", "أعاد الطوف الجميع في رحلة واحدة.", false),
    q(
      "What did Wendy do with her shell in the end?",
      "ماذا فعلت ويندي بصدفتها في النهاية؟",
      2,
      ["She threw it at Chip", "رمتها على تشيب"],
      ["She lost it in the storm", "فقدتها في العاصفة"],
      ["She used it to vote for Finn to join them", "صوّتت بها لينضم فين إليهم"],
    ),
    tf("Cal is learning to swim now.", "يتعلّم كال السباحة الآن.", true),
    q(
      "Who blows the horn at six o'clock?",
      "من ينفخ في البوق في السادسة؟",
      1,
      ["Boyd", "بويد"],
      ["Iris", "آيريس"],
      ["Chip", "تشيب"],
    ),
  ],
};
