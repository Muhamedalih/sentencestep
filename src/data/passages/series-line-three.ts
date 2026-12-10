import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The third B1 series: "Line Three", seven episodes about a night radio show and a caller who knows what will happen tomorrow (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s3 (gen.mjs).
 */

export const LINE_THREE_EPISODES: PassageSeed[] = [
  {
    slug: "eleven-listeners",
    order: 27,
    level: "B1",
    tone: "funny",
    icon: "music",
    title: "Night Owls",
    titleAr: "بومات الليل",
    summary:
      "Tess has the least popular radio show in the city. Then a caller on line three tells her exactly what will happen tomorrow.",
    summaryAr:
      "تقدّم تيس أقل البرامج الإذاعية شعبية في المدينة. ثم يخبرها متصل على الخط الثالث بما سيحدث غداً بالضبط.",
    cast: { Tess: "ash", Eddie: "russ", Caller: "calm-male" },
    sections: [
      {
        title: "Midnight",
        titleAr: "منتصف الليل",
        lines: [
          {
            en: "Every night at midnight, Tess Morgan sat down at her microphone and talked to a city that was asleep.",
            ar: "كل ليلة عند منتصف الليل كانت تيس مورغان تجلس أمام الميكروفون وتحدّث مدينة نائمة.",
          },
          {
            en: "Her show was called Night Owls, and on a good night it had eleven listeners.",
            ar: "كان برنامجها يُدعى «بومات الليل»، وفي الليلة الجيدة كان له أحد عشر مستمعاً.",
          },
          {
            who: "Eddie",
            en: "Twelve! Somebody new is listening. No, wait. That's my mother.",
            ar: "اثنا عشر! هناك شخص جديد يستمع. لا، لحظة. هذه أمي.",
          },
          {
            en: "Eddie was her producer. He answered the phones, pressed the buttons and ate sandwiches as loudly as possible.",
            ar: "كان إيدي منتج البرنامج. كان يردّ على الهواتف ويضغط الأزرار ويأكل الشطائر بأعلى صوت ممكن.",
          },
          {
            who: "Tess",
            en: "Good evening to Big Mo in his truck, to the nurses on floor six, and to Mr. Lund and his ducks.",
            ar: "مساء الخير لبيغ مو في شاحنته، وللممرضات في الطابق السادس، وللسيد لوند وبطّاته.",
          },
          {
            en: "She knew all eleven of them by name. It was that kind of show.",
            ar: "كانت تعرف الأحد عشر كلهم بأسمائهم. كان برنامجاً من هذا النوع.",
          },
        ],
        question: {
          en: "Why did Tess know her listeners by name?",
          ar: "لماذا كانت تيس تعرف مستمعيها بأسمائهم؟",
          options: [
            { en: "There were so few of them", ar: "لأنهم كانوا قليلين جداً" },
            { en: "They all worked at the station", ar: "لأنهم جميعاً يعملون في المحطة" },
            { en: "They were members of her family", ar: "لأنهم من أفراد عائلتها" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Line Three",
        titleAr: "الخط الثالث",
        lines: [
          {
            en: "At ten to one, a red light came on. It was line three, and nobody ever used line three.",
            ar: "في الواحدة إلا عشر دقائق أضاء ضوء أحمر. كان الخط الثالث، ولم يكن أحد يستعمل الخط الثالث أبداً.",
          },
          {
            en: "The voice was flat and strange, like a machine that reads the news in an empty airport.",
            ar: "كان الصوت جامداً وغريباً، كآلة تقرأ الأخبار في مطار خالٍ.",
          },
          {
            who: "Caller",
            en: "Tomorrow morning, at ten past eight, every traffic light on Harbor Avenue will turn red for four minutes.",
            ar: "صباح غد، في الثامنة وعشر دقائق، ستتحول كل إشارات المرور في شارع هاربر إلى الأحمر أربع دقائق.",
          },
          {
            who: "Tess",
            en: "That's very exact. And how do you know that, my friend?",
            ar: "هذا دقيق جداً. وكيف تعرف ذلك يا صديقي؟",
          },
          {
            who: "Caller",
            en: "Because nobody listens. Perhaps you will.",
            ar: "لأن لا أحد يستمع. ربما أنتِ تستمعين.",
          },
          {
            en: "Then the line went dead. Eddie stopped chewing, which almost never happened.",
            ar: "ثم انقطع الخط. توقف إيدي عن المضغ، وهذا لا يحدث أبداً تقريباً.",
            pause: { after: "Then the line went dead." },
          },
        ],
        question: {
          en: "What did the voice on line three sound like?",
          ar: "كيف كان الصوت على الخط الثالث؟",
          options: [
            { en: "An old man who was angry", ar: "كرجل عجوز غاضب" },
            { en: "A child who couldn't sleep", ar: "كطفل لا يستطيع النوم" },
            { en: "A machine reading the news", ar: "كآلة تقرأ الأخبار" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "A Good Joke",
        titleAr: "نكتة جيدة",
        lines: [
          {
            who: "Eddie",
            en: "It's a hoax. Somebody is bored, and we're the only people awake.",
            ar: "إنها خدعة. أحدهم يشعر بالملل، ونحن الوحيدان المستيقظان.",
          },
          {
            who: "Tess",
            en: "Last month a man called to say he was the moon. I prefer this one.",
            ar: "الشهر الماضي اتصل رجل ليقول إنه القمر. أفضّل هذا.",
          },
          {
            en: "At three o'clock she yawned, said goodnight to the ducks and took off her headphones.",
            ar: "في الثالثة تثاءبت، وقالت تصبحين على خير للبطّات، وخلعت سماعاتها.",
          },
          {
            en: "In the corridor, Gloria, the cleaner, was pushing her cart. She had left two cookies on Tess's coat, as usual.",
            ar: "في الممر كانت غلوريا، عاملة النظافة، تدفع عربتها. وكعادتها تركت قطعتي بسكويت على معطف تيس.",
          },
          {
            who: "Tess",
            en: "You're the best person in this building, Gloria.",
            ar: "أنتِ أفضل شخص في هذا المبنى يا غلوريا.",
          },
          {
            en: "Gloria smiled and said nothing. She was a woman who listened more than she spoke.",
            ar: "ابتسمت غلوريا ولم تقل شيئاً. كانت امرأة تستمع أكثر مما تتكلم.",
          },
        ],
        question: {
          en: "What did Eddie think about the call?",
          ar: "ماذا ظنّ إيدي بشأن المكالمة؟",
          options: [
            { en: "It came from the police", ar: "أنها جاءت من الشرطة" },
            { en: "It was somebody's joke", ar: "أنها مزحة من أحدهم" },
            { en: "It was a serious danger", ar: "أنها خطر حقيقي" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "Ten Past Eight",
        titleAr: "الثامنة وعشر دقائق",
        lines: [
          {
            en: "The next morning, Tess woke up late and drove to the dentist along Harbor Avenue.",
            ar: "في صباح اليوم التالي استيقظت تيس متأخرة وقادت سيارتها إلى طبيب الأسنان عبر شارع هاربر.",
          },
          {
            en: "She had completely forgotten about the call until all the lights in front of her turned red.",
            ar: "كانت قد نسيت المكالمة تماماً حتى تحولت كل الإشارات أمامها إلى الأحمر.",
          },
          {
            en: "One minute passed, then two. People honked, and a bus driver got out to look at the sky.",
            ar: "مرّت دقيقة، ثم دقيقتان. أطلق الناس الأبواق، ونزل سائق حافلة لينظر إلى السماء.",
            pause: { after: "One minute passed," },
          },
          {
            en: "She was stuck between a taxi and a fish van, and her hands were cold on the wheel.",
            ar: "كانت عالقة بين سيارة أجرة وشاحنة سمك، ويداها باردتان على المقود.",
          },
          {
            en: "The clock in the car said eight ten. When it said eight fourteen, every light turned green.",
            ar: "كانت ساعة السيارة تشير إلى الثامنة وعشر دقائق. وعندما صارت الثامنة وأربع عشرة، تحولت كل الإشارات إلى الأخضر.",
          },
          {
            who: "Tess",
            en: "Eddie, wake up. I don't care about your sandwich. Wake up!",
            ar: "إيدي، استيقظ. لا تهمني شطيرتك. استيقظ!",
          },
        ],
        question: {
          en: "How did Tess find out that the caller was right?",
          ar: "كيف اكتشفت تيس أن المتصل كان على حق؟",
          options: [
            { en: "Eddie read it in the newspaper", ar: "قرأ إيدي ذلك في الجريدة" },
            { en: "The dentist told her about it", ar: "أخبرها طبيب الأسنان بذلك" },
            {
              en: "She was sitting at the red lights herself",
              ar: "كانت هي نفسها واقفة عند الإشارات الحمراء",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What made the second half of the story so strange?",
      ar: "ما الذي جعل النصف الثاني من القصة غريباً جداً؟",
      options: [
        { en: "Tess forgot the name of her own show", ar: "نسيت تيس اسم برنامجها" },
        {
          en: "Something happened exactly as the voice had said",
          ar: "حدث شيء تماماً كما قال الصوت",
        },
        {
          en: "All the listeners stopped calling the station",
          ar: "توقف كل المستمعين عن الاتصال بالمحطة",
        },
      ],
      answer: 1,
    },
    words: [
      { word: "listeners", sentence: "On a good night it had eleven ___.", hintAr: "مستمعون." },
      { word: "hoax", sentence: "It's a ___.", hintAr: "خدعة." },
      {
        word: "yawned",
        sentence:
          "At three o'clock she ___, said goodnight to the ducks and took off her headphones.",
        hintAr: "تثاءب.",
      },
      {
        word: "honked",
        sentence: "People ___, and a bus driver got out to look at the sky.",
        hintAr: "أطلق بوق السيارة.",
      },
      {
        word: "stuck",
        sentence:
          "She was ___ between a taxi and a fish van, and her hands were cold on the wheel.",
        hintAr: "عالق.",
      },
    ],
  },
  {
    slug: "brown-water",
    order: 28,
    level: "B1",
    tone: "funny",
    icon: "smartphone",
    title: "Brown Water",
    titleAr: "ماء بنّي",
    summary:
      "The whole city suddenly stays awake until midnight. The voice calls again, and the third warning isn't funny at all.",
    summaryAr:
      "المدينة كلها تسهر فجأة حتى منتصف الليل. يتصل الصوت مرة أخرى، والتحذير الثالث ليس مضحكاً أبداً.",
    cast: { Tess: "ash", Eddie: "russ", Caller: "calm-male", Diane: "zara" },
    sections: [
      {
        title: "The Second Call",
        titleAr: "المكالمة الثانية",
        lines: [
          {
            en: "That night, Tess told her eleven listeners the whole story, and she kept one eye on line three.",
            ar: "تلك الليلة حكت تيس القصة كلها لمستمعيها الأحد عشر، وعين واحدة على الخط الثالث.",
          },
          {
            who: "Eddie",
            en: "It was a coincidence. My uncle once guessed the weather for a whole week.",
            ar: "كانت مصادفة. عمّي خمّن الطقس مرة أسبوعاً كاملاً.",
          },
          {
            en: "At ten to one, the red light came on again. They both stared at it as if it could bite.",
            ar: "في الواحدة إلا عشر دقائق أضاء الضوء الأحمر من جديد. حدّق كلاهما فيه كأنه قد يعضّ.",
          },
          {
            who: "Tess",
            en: "Good evening, line three. You were right this morning, and I was late for the dentist.",
            ar: "مساء الخير أيها الخط الثالث. كنتَ على حق هذا الصباح، وتأخرتُ عن طبيب الأسنان.",
          },
          {
            who: "Caller",
            en: "Tomorrow at noon, the water on Pine Street will be brown for one hour. Please don't drink it.",
            ar: "غداً عند الظهر سيكون ماء شارع باين بنّياً مدة ساعة. أرجوكم لا تشربوه.",
          },
          {
            who: "Tess",
            en: "Who are you? Why are you telling us this?",
            ar: "من أنت؟ لماذا تخبرنا بهذا؟",
          },
        ],
        question: {
          en: "How did Eddie explain the first prediction?",
          ar: "كيف فسّر إيدي التنبؤ الأول؟",
          options: [
            { en: "He thought the dentist had planned it", ar: "ظنّ أن طبيب الأسنان خطط له" },
            { en: "He thought it had happened by chance", ar: "ظنّ أنه حدث بالمصادفة" },
            { en: "He thought Tess had invented the story", ar: "ظنّ أن تيس اخترعت القصة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Pine Street",
        titleAr: "شارع باين",
        lines: [
          {
            en: "At eleven fifty-five the next day, forty people were standing in Mrs. Alvarez's kitchen on Pine Street, looking at her tap.",
            ar: "في الثانية عشرة إلا خمس دقائق من اليوم التالي، كان أربعون شخصاً واقفين في مطبخ السيدة ألفاريز في شارع باين ينظرون إلى صنبورها.",
          },
          {
            en: "Tess hadn't invited anybody, but Big Mo had told his friends, and his friends had told the internet.",
            ar: "لم تدعُ تيس أحداً، لكن بيغ مو أخبر أصدقاءه، وأصدقاؤه أخبروا الإنترنت.",
          },
          {
            en: "At twelve o'clock the tap coughed twice, and the water came out as brown as coffee.",
            ar: "في الثانية عشرة سعل الصنبور مرتين، وخرج الماء بنّياً كالقهوة.",
          },
          {
            en: "Somebody screamed, somebody clapped, and Mrs. Alvarez asked everybody to take off their shoes.",
            ar: "صرخ أحدهم، وصفّق آخر، وطلبت السيدة ألفاريز من الجميع خلع أحذيتهم.",
          },
          {
            who: "Eddie",
            en: "All right, it isn't a coincidence. My uncle never did anything like this.",
            ar: "حسناً، ليست مصادفة. عمّي لم يفعل شيئاً كهذا قط.",
          },
        ],
        question: {
          en: "Why were there forty people in the kitchen?",
          ar: "لماذا كان أربعون شخصاً في المطبخ؟",
          options: [
            { en: "Mrs. Alvarez was having a party", ar: "كانت السيدة ألفاريز تقيم حفلة" },
            { en: "The water company had sent them", ar: "أرسلتهم شركة المياه" },
            { en: "News of the warning had spread", ar: "انتشر خبر التحذير" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Nine Thousand",
        titleAr: "تسعة آلاف",
        lines: [
          {
            en: "By midnight, Night Owls had nine thousand listeners, and the website had stopped working.",
            ar: "عند منتصف الليل كان لبومات الليل تسعة آلاف مستمع، وتوقف الموقع عن العمل.",
          },
          {
            en: "Diane, who owned the station, came in person for the first time in three years. She was wearing sunglasses.",
            ar: "جاءت دايان، مالكة المحطة، بنفسها لأول مرة منذ ثلاث سنوات. كانت ترتدي نظارة شمسية.",
          },
          {
            who: "Diane",
            en: "Is he psychic? Is he an alien? I don't care. Keep him talking, darling. The ads are paying double.",
            ar: "هل هو عرّاف؟ هل هو كائن فضائي؟ لا يهمني. دعيه يتكلم يا عزيزتي. الإعلانات تدفع الضعف.",
          },
          {
            who: "Tess",
            en: "He sounds sad to me. I don't think this is a game.",
            ar: "يبدو لي حزيناً. لا أظن أن هذه لعبة.",
          },
          {
            en: "Diane shrugged and sat down in Eddie's chair, on top of Eddie's dinner.",
            ar: "هزّت دايان كتفيها وجلست على كرسي إيدي، فوق عشاء إيدي.",
          },
        ],
        question: {
          en: "What was Diane most interested in?",
          ar: "بماذا كانت دايان مهتمة أكثر من أي شيء؟",
          options: [
            { en: "The money from the ads", ar: "المال من الإعلانات" },
            { en: "The health of the caller", ar: "صحة المتصل" },
            { en: "The water on Pine Street", ar: "الماء في شارع باين" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Third Warning",
        titleAr: "التحذير الثالث",
        lines: [
          {
            en: "At ten to one, nine thousand people held their breath. The red light came on.",
            ar: "في الواحدة إلا عشر دقائق حبس تسعة آلاف شخص أنفاسهم. وأضاء الضوء الأحمر.",
            pause: { after: "nine thousand people held their breath." },
          },
          {
            who: "Caller",
            en: "I'm sorry about the kitchen. I needed you to believe me before I said the important thing.",
            ar: "آسف بشأن المطبخ. كنت أحتاج أن تصدّقوني قبل أن أقول الشيء المهم.",
          },
          { who: "Tess", en: "We're listening. All of us.", ar: "نحن نستمع. كلنا." },
          {
            who: "Caller",
            en: "This is the only warning I can give. On Sunday, do not cross the Harbor Bridge.",
            ar: "هذا هو التحذير الوحيد الذي أستطيع تقديمه. يوم الأحد لا تعبروا جسر هاربر.",
          },
          {
            en: "The line went dead. For the first time in her life, Tess had nothing to say on the radio.",
            ar: "انقطع الخط. ولأول مرة في حياتها لم يكن عند تيس ما تقوله في الإذاعة.",
            pause: { after: "The line went dead." },
          },
          {
            who: "Eddie",
            en: "Tess. Sunday is the Founders' Day parade. The whole city walks across that bridge.",
            ar: "تيس. يوم الأحد موكب يوم المؤسسين. المدينة كلها تمشي فوق ذلك الجسر.",
          },
        ],
        question: {
          en: "Why did the caller make two small predictions first?",
          ar: "لماذا بدأ المتصل بتنبؤين صغيرين؟",
          options: [
            { en: "To help the radio station earn money", ar: "ليساعد المحطة على كسب المال" },
            { en: "So that people would believe the big one", ar: "كي يصدّق الناس التنبؤ الكبير" },
            { en: "Because the bridge wasn't built yet", ar: "لأن الجسر لم يُبنَ بعد" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why was the third warning more serious than the others?",
      ar: "لماذا كان التحذير الثالث أخطر من غيره؟",
      options: [
        {
          en: "Thousands of people would be on the bridge on Sunday",
          ar: "سيكون آلاف الناس على الجسر يوم الأحد",
        },
        {
          en: "The caller had asked the station for a lot of money",
          ar: "طلب المتصل من المحطة مالاً كثيراً",
        },
        {
          en: "The water in the whole city would become brown",
          ar: "سيصير ماء المدينة كلها بنّياً",
        },
      ],
      answer: 0,
    },
    words: [
      { word: "coincidence", sentence: "It was a ___.", hintAr: "مصادفة." },
      { word: "psychic", sentence: "Is he ___?", hintAr: "عرّاف، يعرف الغيب." },
      {
        word: "shrugged",
        sentence: "Diane ___ and sat down in Eddie's chair, on top of Eddie's dinner.",
        hintAr: "هزّ كتفيه.",
      },
      { word: "warning", sentence: "This is the only ___ I can give.", hintAr: "تحذير." },
      { word: "parade", sentence: "Sunday is the Founders' Day ___.", hintAr: "موكب، استعراض." },
    ],
  },
  {
    slug: "three-hundred-pages",
    order: 29,
    level: "B1",
    tone: "funny",
    icon: "book",
    title: "Three Hundred Pages",
    titleAr: "ثلاثمئة صفحة",
    summary: "Tess and Eddie go looking for magic and find the most boring document in the world.",
    summaryAr: "يبحث تيس وإيدي عن السحر فيجدان أكثر الوثائق مللاً في العالم.",
    cast: { Tess: "ash", Eddie: "russ", Gloria: "autumn" },
    sections: [
      {
        title: "Breakfast at Four",
        titleAr: "فطور في الرابعة",
        lines: [
          {
            en: "At four in the morning, Tess and Eddie sat in an all-night café with a map of the city.",
            ar: "في الرابعة صباحاً جلس تيس وإيدي في مقهى يعمل طوال الليل ومعهما خريطة للمدينة.",
          },
          {
            who: "Eddie",
            en: "Traffic lights, water pipes, a bridge. Maybe he's a very boring angel.",
            ar: "إشارات مرور وأنابيب ماء وجسر. ربما هو ملاك ممل جداً.",
          },
          {
            who: "Tess",
            en: "Think about it. Nobody predicts love or football. It's always something that belongs to the city.",
            ar: "فكّر في الأمر. لا تنبؤ عن الحب أو كرة القدم. إنه دائماً شيء يخصّ المدينة.",
          },
          {
            en: "Eddie stopped with a fork in the air. There was egg on his chin, but his eyes were sensible for once.",
            ar: "توقف إيدي والشوكة في الهواء. كان على ذقنه بيض، لكن عينيه كانتا عاقلتين لأول مرة.",
          },
          {
            who: "Eddie",
            en: "So he isn't reading the future. He's reading something else.",
            ar: "إذن هو لا يقرأ المستقبل. إنه يقرأ شيئاً آخر.",
          },
          {
            en: "They looked at each other, left the eggs and ran.",
            ar: "نظر كل منهما إلى الآخر، وتركا البيض وركضا.",
          },
        ],
        question: {
          en: "What did Tess notice about the predictions?",
          ar: "ماذا لاحظت تيس بشأن التنبؤات؟",
          options: [
            { en: "They were all made in the morning", ar: "كانت كلها في الصباح" },
            { en: "They were all about dangerous people", ar: "كانت كلها عن أشخاص خطرين" },
            {
              en: "They were all about things the city runs",
              ar: "كانت كلها عن أشياء تديرها المدينة",
            },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Boring Document",
        titleAr: "الوثيقة المملة",
        lines: [
          {
            en: "It took them two hours to find it, at the very bottom of the city's website.",
            ar: "استغرقا ساعتين حتى وجداها، في أسفل موقع المدينة تماماً.",
          },
          {
            en: "It was the city's maintenance plan: three hundred pages that anybody could read and nobody ever did.",
            ar: "كانت خطة صيانة المدينة: ثلاثمئة صفحة يستطيع أي شخص قراءتها ولم يقرأها أحد قط.",
          },
          {
            who: "Tess",
            en: "Page eighty-two. Harbor Avenue, test of all traffic lights, Tuesday, eight ten to eight fourteen.",
            ar: "الصفحة الثانية والثمانون. شارع هاربر، فحص كل إشارات المرور، الثلاثاء من الثامنة وعشر إلى الثامنة وأربع عشرة.",
          },
          {
            who: "Eddie",
            en: "Page one hundred and forty. Pine Street, cleaning of the old pipes, Wednesday at noon. Water may be brown!",
            ar: "الصفحة مئة وأربعون. شارع باين، تنظيف الأنابيب القديمة، الأربعاء ظهراً. قد يكون الماء بنّياً!",
          },
          {
            en: "Tess laughed until she had to sit on the floor. The great mystery was a timetable.",
            ar: "ضحكت تيس حتى اضطرت إلى الجلوس على الأرض. كان اللغز العظيم جدول مواعيد.",
          },
        ],
        question: {
          en: "Why was the city's plan such a good hiding place?",
          ar: "لماذا كانت خطة المدينة مخبأً جيداً؟",
          options: [
            {
              en: "It was public, but nobody ever read it",
              ar: "كانت متاحة للجميع ولم يقرأها أحد",
            },
            { en: "It was kept in a locked room", ar: "كانت محفوظة في غرفة مقفلة" },
            { en: "It was written in a secret language", ar: "كانت مكتوبة بلغة سرية" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "What Was Not There",
        titleAr: "ما لم يكن موجوداً",
        lines: [
          {
            who: "Eddie",
            en: "Great, so there's no magic. We find the bridge, we read the page, and I go to bed.",
            ar: "رائع، إذن لا سحر. نجد الجسر، ونقرأ الصفحة، وأذهب إلى النوم.",
          },
          {
            en: "They searched for the Harbor Bridge. There was a page for every bridge in the city except that one.",
            ar: "بحثا عن جسر هاربر. كانت هناك صفحة لكل جسر في المدينة ما عدا ذلك الجسر.",
          },
          {
            who: "Tess",
            en: "It's the oldest bridge we have. It's ninety years old, and there isn't one word about it.",
            ar: "إنه أقدم جسر عندنا. عمره تسعون سنة، ولا توجد كلمة واحدة عنه.",
          },
          {
            en: "The page numbers jumped from two hundred and six to two hundred and eight.",
            ar: "قفزت أرقام الصفحات من مئتين وستة إلى مئتين وثمانية.",
          },
          {
            who: "Eddie",
            en: "Somebody took it out. Tess, I don't feel hungry anymore, and that scares me.",
            ar: "أحدهم أزالها. تيس، لم أعد أشعر بالجوع، وهذا يخيفني.",
          },
        ],
        question: {
          en: "What was strange about the Harbor Bridge?",
          ar: "ما الغريب بشأن جسر هاربر؟",
          options: [
            { en: "It was the newest bridge in the city", ar: "كان أحدث جسر في المدينة" },
            { en: "Its page was missing from the plan", ar: "كانت صفحته مفقودة من الخطة" },
            { en: "It had more pages than the others", ar: "كانت صفحاته أكثر من غيره" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Two Cookies",
        titleAr: "قطعتا بسكويت",
        lines: [
          {
            en: "They printed the plan at the station, and the old printer needed most of the morning.",
            ar: "طبعا الخطة في المحطة، واحتاجت الطابعة القديمة إلى معظم الصباح.",
          },
          {
            en: "Gloria came in with her mop and looked at the paper all over the floor.",
            ar: "دخلت غلوريا ومعها ممسحتها ونظرت إلى الورق المنتشر على الأرض.",
          },
          {
            who: "Gloria",
            en: "You two should sleep. Is it something important?",
            ar: "يجب أن تناما. هل هو شيء مهم؟",
          },
          {
            who: "Tess",
            en: "We don't know yet. There's a page missing, and tomorrow we're going to ask the city for it.",
            ar: "لا نعرف بعد. هناك صفحة مفقودة، وغداً سنطلبها من البلدية.",
          },
          {
            en: "Gloria stood very still for a moment. Then she put two cookies on top of the printer.",
            ar: "وقفت غلوريا ساكنة تماماً لحظة. ثم وضعت قطعتي بسكويت فوق الطابعة.",
            pause: { after: "Gloria stood very still for a moment." },
          },
          {
            who: "Gloria",
            en: "Ask for Mr. Vance. And don't believe him if he smiles.",
            ar: "اطلبا السيد فانس. ولا تصدّقاه إذا ابتسم.",
          },
        ],
        question: {
          en: "What advice did Gloria give them?",
          ar: "ما النصيحة التي قدمتها غلوريا لهما؟",
          options: [
            { en: "To buy a better printer", ar: "أن يشتريا طابعة أفضل" },
            { en: "To forget about the bridge", ar: "أن ينسيا الجسر" },
            { en: "To be careful with Mr. Vance", ar: "أن يحذرا من السيد فانس" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What was the real explanation for the first two predictions?",
      ar: "ما التفسير الحقيقي للتنبؤين الأولين؟",
      options: [
        { en: "The caller had read the city's plans", ar: "قرأ المتصل خطط المدينة" },
        { en: "The caller had broken the lights and pipes", ar: "خرّب المتصل الإشارات والأنابيب" },
        { en: "The caller could really see the future", ar: "كان المتصل يرى المستقبل حقاً" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "chin",
        sentence: "There was egg on his ___, but his eyes were sensible for once.",
        hintAr: "ذقن.",
      },
      { word: "sensible", sentence: "His eyes were ___ for once.", hintAr: "عاقل، منطقي." },
      {
        word: "maintenance",
        sentence:
          "It was the city's ___ plan: three hundred pages that anybody could read and nobody ever did.",
        hintAr: "صيانة.",
      },
      { word: "printer", sentence: "The old ___ needed most of the morning.", hintAr: "طابعة." },
      {
        word: "mop",
        sentence: "Gloria came in with her ___ and looked at the paper all over the floor.",
        hintAr: "ممسحة الأرض.",
      },
    ],
  },
  {
    slug: "the-man-who-smiled",
    order: 30,
    level: "B1",
    tone: "serious",
    icon: "briefcase",
    title: "The Man Who Smiled",
    titleAr: "الرجل الذي ابتسم",
    summary:
      "City Hall has thick carpets and short answers. One name on an old report changes the question completely.",
    summaryAr:
      "في مبنى البلدية سجاد سميك وأجوبة قصيرة. واسم واحد في تقرير قديم يغيّر السؤال تماماً.",
    cast: { Tess: "ash", Eddie: "russ", "Mr. Vance": "david", Diane: "zara" },
    sections: [
      {
        title: "City Hall",
        titleAr: "مبنى البلدية",
        lines: [
          {
            en: "Mr. Vance, the director of public works, had a huge office, a silver pen and a photograph of the Harbor Bridge on his wall.",
            ar: "كان للسيد فانس، مدير الأشغال العامة، مكتب ضخم وقلم فضي وصورة لجسر هاربر على جداره.",
          },
          {
            who: "Mr. Vance",
            en: "The famous radio people! My wife loves your little show. What can I do for you?",
            ar: "أصحاب الإذاعة المشهورون! زوجتي تحب برنامجكم الصغير. كيف أخدمكم؟",
          },
          {
            who: "Tess",
            en: "You can give us page two hundred and seven.",
            ar: "يمكنك أن تعطينا الصفحة مئتين وسبعة.",
          },
          {
            en: "Mr. Vance smiled. It was a beautiful smile, and it didn't reach his eyes.",
            ar: "ابتسم السيد فانس. كانت ابتسامة جميلة، ولم تصل إلى عينيه.",
            pause: { after: "It was a beautiful smile," },
          },
          {
            who: "Mr. Vance",
            en: "A printing mistake, I'm sure. The bridge passed its last inspection, and it's as strong as a mountain.",
            ar: "خطأ في الطباعة بالتأكيد. اجتاز الجسر فحصه الأخير، وهو قوي كالجبل.",
          },
          {
            who: "Eddie",
            en: "Great. Then you won't mind if we see the inspection report.",
            ar: "رائع. إذن لن تمانع أن نرى تقرير الفحص.",
          },
        ],
        question: {
          en: "What did Mr. Vance's smile suggest?",
          ar: "بماذا أوحت ابتسامة السيد فانس؟",
          options: [
            { en: "He was really happy to see them", ar: "أنه سعيد حقاً برؤيتهما" },
            { en: "He wasn't being completely honest", ar: "أنه ليس صادقاً تماماً" },
            { en: "He had never heard of the bridge", ar: "أنه لم يسمع بالجسر قط" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Wrong Closet",
        titleAr: "الخزانة الخطأ",
        lines: [
          {
            en: "They were told to wait in the corridor. They waited for an hour and a half, under a clock that had stopped.",
            ar: "طُلب منهما الانتظار في الممر. انتظرا ساعة ونصفاً تحت ساعة متوقفة.",
          },
          {
            en: "Eddie went to look for a bathroom. He opened the wrong door and walked into a closet full of old reports.",
            ar: "ذهب إيدي يبحث عن حمّام. فتح الباب الخطأ ودخل خزانة مليئة بتقارير قديمة.",
          },
          {
            who: "Eddie",
            en: "Tess, come here. I've found the worst bathroom in the world, and I love it.",
            ar: "تيس، تعالي إلى هنا. وجدتُ أسوأ حمّام في العالم، وأنا أحبه.",
          },
          {
            en: "The box at the bottom said HARBOR BRIDGE in red letters. It was covered with dust and nearly empty.",
            ar: "كان مكتوباً على الصندوق السفلي «جسر هاربر» بحروف حمراء. كان مغطى بالغبار وشبه فارغ.",
          },
          {
            en: "Inside there was only one thin sheet: the list of contents of a report from two years ago.",
            ar: "لم يكن في داخله إلا ورقة رقيقة واحدة: فهرس تقرير من قبل عامين.",
          },
        ],
        question: {
          en: "How did Eddie find the box?",
          ar: "كيف وجد إيدي الصندوق؟",
          options: [
            { en: "He went through a door by mistake", ar: "دخل باباً بالخطأ" },
            { en: "He followed Mr. Vance's secretary", ar: "تبع سكرتيرة السيد فانس" },
            { en: "He paid somebody for the information", ar: "دفع لأحدهم ثمن المعلومة" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "One Line",
        titleAr: "سطر واحد",
        lines: [
          {
            en: "Most of the list was boring: paint, lamps, birds. Then Tess's finger stopped.",
            ar: "كان معظم الفهرس مملاً: دهان ومصابيح وطيور. ثم توقف إصبع تيس.",
          },
          {
            who: "Tess",
            en: "Listen to this. Page nineteen. Very urgent.",
            ar: "اسمع هذا. الصفحة التاسعة عشرة. عاجل جداً.",
          },
          {
            en: "Someone had typed: A crack in the fourth leg of the bridge, growing every winter.",
            ar: "كان أحدهم قد كتب: شقّ في الساق الرابعة للجسر، يكبر كل شتاء.",
          },
          {
            en: "At the bottom there was a signature: G. Ramos, engineer. Next to it, in silver ink, somebody else had written two words.",
            ar: "في الأسفل كان توقيع: غ. راموس، مهندس. وبجانبه كتب شخص آخر كلمتين بحبر فضي.",
          },
          {
            who: "Eddie",
            en: "'Not necessary.' I know a man with a silver pen.",
            ar: "«غير ضروري». أعرف رجلاً عنده قلم فضي.",
          },
          {
            who: "Tess",
            en: "He knew. For two years, he ignored it.",
            ar: "كان يعلم. لعامين كاملين تجاهل الأمر.",
          },
        ],
        question: {
          en: "Who probably wrote 'Not necessary' on the report?",
          ar: "من الذي كتب على الأرجح «غير ضروري» على التقرير؟",
          options: [
            { en: "The engineer, G. Ramos", ar: "المهندس غ. راموس" },
            { en: "Eddie, as a joke", ar: "إيدي على سبيل المزاح" },
            { en: "Mr. Vance, with his pen", ar: "السيد فانس بقلمه" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Nobody by That Name",
        titleAr: "لا أحد بهذا الاسم",
        lines: [
          {
            en: "They called every Ramos in the phone book. One was a baker, one was a baby, and none of them was an engineer.",
            ar: "اتصلا بكل راموس في دليل الهاتف. كان أحدهم خبازاً، وآخر رضيعاً، ولم يكن أي منهم مهندساً.",
          },
          {
            en: "When they got back to the station, Diane was waiting. This time she wasn't wearing sunglasses.",
            ar: "عندما عادا إلى المحطة كانت دايان تنتظر. هذه المرة لم تكن ترتدي نظارة شمسية.",
          },
          {
            who: "Diane",
            en: "The city pays for half of our ads, darling. Mr. Vance called me. No more bridges.",
            ar: "البلدية تدفع نصف إعلاناتنا يا عزيزتي. اتصل بي السيد فانس. لا جسور بعد الآن.",
          },
          { who: "Tess", en: "And if the caller calls tonight?", ar: "وإذا اتصل المتصل الليلة؟" },
          { who: "Diane", en: "Then you play some music.", ar: "إذن شغّلي بعض الموسيقى." },
          {
            en: "Eddie waited until she had gone. Then he opened his computer, and for once he wasn't eating.",
            ar: "انتظر إيدي حتى ذهبت. ثم فتح حاسوبه، ولأول مرة لم يكن يأكل.",
          },
        ],
        question: {
          en: "Why did Diane want them to stop?",
          ar: "لماذا أرادت دايان أن يتوقفا؟",
          options: [
            { en: "She didn't believe in bridges", ar: "لم تكن تؤمن بالجسور" },
            {
              en: "She was afraid of losing the city's money",
              ar: "كانت تخاف أن تخسر مال البلدية",
            },
            {
              en: "She wanted to save the story for Sunday",
              ar: "أرادت أن تحتفظ بالقصة ليوم الأحد",
            },
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What did Tess and Eddie learn in this episode?",
      ar: "ماذا عرف تيس وإيدي في هذه الحلقة؟",
      options: [
        {
          en: "The bridge was dangerous, and the city had been told",
          ar: "الجسر خطر، وقد أُبلغت البلدية بذلك",
        },
        { en: "The bridge was safe, and the caller was lying", ar: "الجسر آمن، والمتصل يكذب" },
        { en: "The bridge would be closed before the parade", ar: "سيُغلق الجسر قبل الموكب" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "inspection",
        sentence: "The bridge passed its last ___, and it's as strong as a mountain.",
        hintAr: "فحص رسمي.",
      },
      { word: "corridor", sentence: "They were told to wait in the ___.", hintAr: "ممر." },
      { word: "urgent", sentence: "Very ___.", hintAr: "عاجل." },
      {
        word: "crack",
        sentence: "A ___ in the fourth leg of the bridge, growing every winter.",
        hintAr: "شقّ.",
      },
      { word: "ignored", sentence: "For two years, he ___ it.", hintAr: "تجاهل." },
    ],
  },
  {
    slug: "the-call-from-inside",
    order: 31,
    level: "B1",
    tone: "serious",
    icon: "house",
    title: "The Call from Inside",
    titleAr: "المكالمة من الداخل",
    summary:
      "Eddie finally traces line three. The caller has been much closer than anybody thought.",
    summaryAr: "يتتبع إيدي الخط الثالث أخيراً. كان المتصل أقرب بكثير مما ظنّ الجميع.",
    cast: { Tess: "ash", Eddie: "russ", Caller: "calm-male", Gloria: "autumn" },
    sections: [
      {
        title: "Extension Three",
        titleAr: "التحويلة الثالثة",
        lines: [
          {
            en: "Eddie had spent the whole evening inside the station's old telephone system, with a flashlight between his teeth.",
            ar: "قضى إيدي المساء كله داخل نظام الهاتف القديم في المحطة، وبين أسنانه مصباح.",
          },
          {
            who: "Eddie",
            en: "Now I understand why nobody uses line three. It isn't a line from outside.",
            ar: "الآن أفهم لماذا لا يستعمل أحد الخط الثالث. إنه ليس خطاً من الخارج.",
          },
          {
            who: "Tess",
            en: "What do you mean, it isn't from outside?",
            ar: "ماذا تعني بأنه ليس من الخارج؟",
          },
          {
            who: "Eddie",
            en: "It's an extension. The phone is in this building, Tess. It's under our feet.",
            ar: "إنها تحويلة داخلية. الهاتف في هذا المبنى يا تيس. إنه تحت أقدامنا.",
          },
          {
            en: "It was eleven minutes to one. They both looked at the red light, and then at the floor.",
            ar: "كانت الساعة الواحدة إلا إحدى عشرة دقيقة. نظر كلاهما إلى الضوء الأحمر ثم إلى الأرض.",
          },
        ],
        question: {
          en: "What did Eddie discover about line three?",
          ar: "ماذا اكتشف إيدي عن الخط الثالث؟",
          options: [
            { en: "It had been broken for years", ar: "أنه معطل منذ سنوات" },
            { en: "It was connected to a phone in the building", ar: "أنه متصل بهاتف داخل المبنى" },
            { en: "It belonged to Mr. Vance's office", ar: "أنه تابع لمكتب السيد فانس" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Down the Stairs",
        titleAr: "نزولاً على الدرج",
        lines: [
          {
            en: "Tess put on a very long song, and they went down to the basement on their toes.",
            ar: "شغّلت تيس أغنية طويلة جداً، ونزلا إلى القبو على أطراف أصابعهما.",
          },
          {
            en: "It was dark and warm down there, and it smelled of soap and old paper.",
            ar: "كان المكان مظلماً ودافئاً، ورائحته صابون وورق قديم.",
          },
          {
            en: "At the end of the corridor there was a line of yellow light under a door.",
            ar: "في نهاية الممر كان خيط من الضوء الأصفر تحت أحد الأبواب.",
          },
          {
            en: "Then they heard it, flat and strange, only a few meters away.",
            ar: "ثم سمعاه، جامداً وغريباً، على بعد أمتار قليلة.",
            pause: { after: "Then they heard it," },
          },
          {
            who: "Caller",
            en: "Good evening, Tess. Tonight I must tell you about the weather on Sunday.",
            ar: "مساء الخير يا تيس. الليلة يجب أن أخبرك عن طقس يوم الأحد.",
          },
          {
            en: "Eddie swallowed so loudly that the voice stopped.",
            ar: "ابتلع إيدي ريقه بصوت عالٍ حتى توقف الصوت.",
          },
        ],
        question: {
          en: "Why did Tess play a very long song?",
          ar: "لماذا شغّلت تيس أغنية طويلة جداً؟",
          options: [
            { en: "To have time to leave the studio", ar: "ليكون عندها وقت لمغادرة الاستوديو" },
            { en: "To make the caller angry", ar: "لتغضب المتصل" },
            { en: "To please Diane's friends", ar: "لترضي أصدقاء دايان" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "Behind the Door",
        titleAr: "خلف الباب",
        lines: [
          {
            en: "Tess pushed the door open. There was a small room with a chair, a shelf of cleaning products and a very old telephone.",
            ar: "دفعت تيس الباب. كانت غرفة صغيرة فيها كرسي ورفّ لمواد التنظيف وهاتف قديم جداً.",
          },
          {
            en: "And there was Gloria, in her blue apron, holding a cheap phone that turned writing into a voice.",
            ar: "وكانت هناك غلوريا بمئزرها الأزرق، تمسك هاتفاً رخيصاً يحوّل الكتابة إلى صوت.",
          },
          { who: "Tess", en: "Gloria? You're line three?", ar: "غلوريا؟ أنتِ الخط الثالث؟" },
          {
            who: "Gloria",
            en: "Gloria Ramos. Engineer. Nineteen years with the city, and two years with a mop.",
            ar: "غلوريا راموس. مهندسة. تسع عشرة سنة مع البلدية، وسنتان مع ممسحة.",
          },
          {
            who: "Eddie",
            en: "The cookies! You've been bringing us cookies and terrifying the whole city!",
            ar: "البسكويت! كنتِ تحضرين لنا البسكويت وترعبين المدينة كلها!",
          },
          {
            who: "Gloria",
            en: "I needed a disguise. Nobody looks at the woman who cleans the floor.",
            ar: "كنت أحتاج إلى تنكّر. لا أحد ينظر إلى المرأة التي تنظّف الأرض.",
          },
        ],
        question: {
          en: "How did Gloria change her voice?",
          ar: "كيف غيّرت غلوريا صوتها؟",
          options: [
            { en: "She spoke through her apron", ar: "تكلمت من خلال مئزرها" },
            { en: "She asked a man to speak for her", ar: "طلبت من رجل أن يتكلم بدلاً منها" },
            { en: "She used a phone that reads aloud", ar: "استعملت هاتفاً يقرأ بصوت عالٍ" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Two Years with a Mop",
        titleAr: "سنتان مع ممسحة",
        lines: [
          {
            who: "Tess",
            en: "Why didn't you just tell us? You were in our corridor every night.",
            ar: "لماذا لم تخبرينا ببساطة؟ كنتِ في ممرنا كل ليلة.",
          },
          {
            who: "Gloria",
            en: "I told the truth once, with my own name, and I lost my job, my friends and my house.",
            ar: "قلتُ الحقيقة مرة باسمي، فخسرتُ عملي وأصدقائي وبيتي.",
          },
          {
            who: "Gloria",
            en: "Mr. Vance told everybody I was crazy. A cleaner who says the bridge will fall is a joke.",
            ar: "قال السيد فانس للجميع إنني مجنونة. عاملة نظافة تقول إن الجسر سيسقط مجرد نكتة.",
          },
          {
            who: "Gloria",
            en: "But a voice that is never wrong? People will listen to that.",
            ar: "لكن صوتاً لا يخطئ أبداً؟ الناس سيستمعون إليه.",
          },
          {
            en: "She wasn't crying, but she was holding the handle of her bucket with both hands.",
            ar: "لم تكن تبكي، لكنها كانت تمسك مقبض دلوها بكلتا يديها.",
          },
          {
            who: "Tess",
            en: "We'll listen. But we need something that Mr. Vance can't throw away.",
            ar: "نحن سنستمع. لكننا نحتاج إلى شيء لا يستطيع السيد فانس أن يرميه.",
          },
          {
            en: "Gloria looked at them for a long time. Then she turned her bucket upside down.",
            ar: "نظرت إليهما غلوريا طويلاً. ثم قلبت دلوها رأساً على عقب.",
            pause: { after: "Gloria looked at them for a long time." },
          },
        ],
        question: {
          en: "Why did Gloria use a mysterious voice and not her own name?",
          ar: "لماذا استعملت غلوريا صوتاً غامضاً بدل اسمها؟",
          options: [
            { en: "She wanted to become a radio star", ar: "أرادت أن تصير نجمة إذاعية" },
            {
              en: "She had been punished for telling the truth before",
              ar: "عوقبت من قبل لأنها قالت الحقيقة",
            },
            { en: "She didn't know the name of the bridge", ar: "لم تكن تعرف اسم الجسر" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "Why was Gloria's job as a cleaner useful to her?",
      ar: "لماذا كان عمل غلوريا في التنظيف مفيداً لها؟",
      options: [
        { en: "It paid better than engineering", ar: "كان راتبه أفضل من الهندسة" },
        { en: "It let her travel around the city", ar: "سمح لها بالتنقل في المدينة" },
        { en: "It made her invisible to everyone", ar: "جعلها غير مرئية للجميع" },
      ],
      answer: 2,
    },
    words: [
      { word: "extension", sentence: "It's an ___.", hintAr: "رقم هاتف داخلي، تحويلة." },
      { word: "basement", sentence: "They went down to the ___ on their toes.", hintAr: "قبو." },
      {
        word: "swallowed",
        sentence: "Eddie ___ so loudly that the voice stopped.",
        hintAr: "ابتلع.",
      },
      { word: "disguise", sentence: "I needed a ___.", hintAr: "تنكّر." },
      {
        word: "terrifying",
        sentence: "You've been bringing us cookies and ___ the whole city!",
        hintAr: "يُرعب.",
      },
    ],
  },
  {
    slug: "minus-six",
    order: 32,
    level: "B1",
    tone: "serious",
    icon: "sun",
    title: "Minus Six",
    titleAr: "ستّ درجات تحت الصفر",
    summary:
      "The proof exists, but the radio has gone silent. Eddie, who is afraid of heights, climbs onto the roof.",
    summaryAr:
      "الدليل موجود، لكن الإذاعة صمتت. وإيدي، الذي يخاف من الأماكن العالية، يصعد إلى السطح.",
    cast: { Gloria: "autumn", Tess: "ash", Eddie: "russ", Diane: "zara" },
    sections: [
      {
        title: "Page Nineteen",
        titleAr: "الصفحة التاسعة عشرة",
        lines: [
          {
            en: "There was a page stuck to the bottom of the bucket, inside a plastic bag.",
            ar: "كانت هناك صفحة ملصقة بأسفل الدلو داخل كيس بلاستيكي.",
          },
          {
            who: "Gloria",
            en: "Page nineteen. I kept the original. They burned all the copies, but nobody searches a bucket.",
            ar: "الصفحة التاسعة عشرة. احتفظتُ بالأصل. أحرقوا كل النسخ، لكن لا أحد يفتّش دلواً.",
          },
          {
            en: "There were photographs, numbers and a drawing. The crack was as long as a bus.",
            ar: "كانت فيها صور وأرقام ورسم. كان الشقّ بطول حافلة.",
          },
          {
            who: "Gloria",
            en: "Metal gets smaller when it's cold. Every freezing night, the crack opens a little more.",
            ar: "المعدن ينكمش في البرد. وفي كل ليلة متجمدة ينفتح الشقّ أكثر قليلاً.",
          },
          {
            who: "Gloria",
            en: "Now add the weight of twenty thousand people who are walking at the same time.",
            ar: "والآن أضيفوا وزن عشرين ألف شخص يمشون في الوقت نفسه.",
          },
          {
            en: "Tess looked at the forecast on her phone. Sunday morning: minus six, the coldest day of the year.",
            ar: "نظرت تيس إلى توقعات الطقس في هاتفها. صباح الأحد: ستّ تحت الصفر، أبرد يوم في السنة.",
          },
        ],
        question: {
          en: "Why was Sunday especially dangerous?",
          ar: "لماذا كان يوم الأحد خطراً بشكل خاص؟",
          options: [
            { en: "The bridge would be painted that day", ar: "سيُدهن الجسر ذلك اليوم" },
            { en: "Nobody would be there to help", ar: "لن يكون هناك أحد للمساعدة" },
            { en: "It would be very cold and very crowded", ar: "سيكون بارداً جداً ومزدحماً جداً" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "Nobody Answers",
        titleAr: "لا أحد يجيب",
        lines: [
          {
            en: "All Saturday they called: the police, the mayor, the newspapers. Everybody promised to look at it on Monday.",
            ar: "اتصلوا طوال السبت: بالشرطة والعمدة والصحف. وعد الجميع أن ينظروا في الأمر يوم الاثنين.",
          },
          {
            who: "Tess",
            en: "On Monday there won't be a bridge to look at.",
            ar: "يوم الاثنين لن يكون هناك جسر ينظرون إليه.",
          },
          {
            en: "So there was only the show. At midnight, Tess sat down, put the page in front of her and opened the microphone.",
            ar: "فلم يبقَ إلا البرنامج. عند منتصف الليل جلست تيس ووضعت الصفحة أمامها وفتحت الميكروفون.",
          },
          {
            en: "Nothing happened. Every light in the studio was off, and the door opened slowly.",
            ar: "لم يحدث شيء. كانت كل الأضواء في الاستوديو مطفأة، وانفتح الباب ببطء.",
            pause: { after: "Nothing happened." },
          },
          {
            who: "Diane",
            en: "The show is cancelled, darling. I've switched off the antenna. I'm sorry, but I have bills to pay.",
            ar: "البرنامج ملغى يا عزيزتي. أطفأتُ الهوائي. أنا آسفة، لكن عليّ فواتير.",
          },
        ],
        question: {
          en: "What happened when Tess tried to start the show?",
          ar: "ماذا حدث عندما حاولت تيس أن تبدأ البرنامج؟",
          options: [
            { en: "The station had been turned off", ar: "كانت المحطة قد أُطفئت" },
            { en: "Mr. Vance took her microphone", ar: "أخذ السيد فانس الميكروفون" },
            { en: "Nine thousand people called at once", ar: "اتصل تسعة آلاف شخص معاً" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Eddie and the Ladder",
        titleAr: "إيدي والسلّم",
        lines: [
          {
            en: "The switch for the antenna was on the roof, nine floors up, at the end of a ladder covered with ice.",
            ar: "كان مفتاح الهوائي على السطح، على ارتفاع تسعة طوابق، في نهاية سلّم مغطى بالجليد.",
          },
          {
            who: "Eddie",
            en: "I should tell you something. I'm afraid of heights. I feel sick on thick carpets.",
            ar: "يجب أن أخبركم بشيء. أنا أخاف من الأماكن العالية. أشعر بالغثيان على السجاد السميك.",
          },
          {
            who: "Gloria",
            en: "I'm sixty-one, and I have a bad knee. Tess has to speak. That leaves you.",
            ar: "أنا في الحادية والستين وركبتي مصابة. وتيس يجب أن تتكلم. لم يبقَ غيرك.",
          },
          {
            en: "He gave Tess half a sandwich, like a soldier leaving his medals, and went out into the wind.",
            ar: "أعطى تيس نصف شطيرة، كجندي يترك أوسمته، وخرج إلى الريح.",
          },
          {
            en: "For ten minutes they heard nothing. Then, far above them, somebody shouted a very bad word, and the lights came on.",
            ar: "عشر دقائق لم يسمعوا شيئاً. ثم صرخ أحدهم بعيداً فوقهم كلمة سيئة جداً، وأضاءت الأضواء.",
          },
        ],
        question: {
          en: "Why did Eddie have to climb to the roof?",
          ar: "لماذا اضطر إيدي إلى الصعود إلى السطح؟",
          options: [
            { en: "He was the strongest person in the building", ar: "كان أقوى شخص في المبنى" },
            { en: "The other two couldn't do it", ar: "لم تستطع الأخريان فعل ذلك" },
            { en: "He wanted to see the bridge", ar: "أراد أن يرى الجسر" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Four Minutes",
        titleAr: "أربع دقائق",
        lines: [
          {
            who: "Tess",
            en: "This is Night Owls. I don't know how long I have, so listen carefully. Line three has a name.",
            ar: "هنا بومات الليل. لا أعرف كم عندي من الوقت، فاستمعوا جيداً. للخط الثالث اسم.",
          },
          {
            en: "Gloria took the microphone. This time she used her own voice, and it shook only at the beginning.",
            ar: "أخذت غلوريا الميكروفون. هذه المرة استعملت صوتها هي، ولم يرتجف إلا في البداية.",
          },
          {
            who: "Gloria",
            en: "I'm Gloria Ramos. I'm an engineer, and I clean this building. I'm not a ghost, and I can't see the future.",
            ar: "أنا غلوريا راموس. أنا مهندسة، وأنظّف هذا المبنى. لست شبحاً، ولا أرى المستقبل.",
          },
          {
            who: "Gloria",
            en: "But I can read a crack. Please, tomorrow, stay off that bridge.",
            ar: "لكنني أستطيع أن أقرأ شقّاً. أرجوكم، ابتعدوا غداً عن ذلك الجسر.",
          },
          {
            en: "After four minutes, the lights went out again. They didn't know if anyone had heard.",
            ar: "بعد أربع دقائق انطفأت الأضواء من جديد. لم يعرفوا إن كان أحد قد سمع.",
          },
          {
            en: "Outside, on the bridge, men were already putting up flags for the parade.",
            ar: "في الخارج، على الجسر، كان رجال يعلّقون الأعلام للموكب.",
          },
        ],
        question: {
          en: "What was different about Gloria's last message?",
          ar: "ما المختلف في رسالة غلوريا الأخيرة؟",
          options: [
            { en: "It was longer than an hour", ar: "كانت أطول من ساعة" },
            { en: "It was about traffic lights", ar: "كانت عن إشارات المرور" },
            { en: "She spoke as herself", ar: "تكلمت باسمها وصوتها" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What did Gloria, Tess and Eddie each risk that night?",
      ar: "بماذا خاطر كل من غلوريا وتيس وإيدي تلك الليلة؟",
      options: [
        { en: "Their place in the parade", ar: "مكانهم في الموكب" },
        {
          en: "Their jobs or their safety, to warn the city",
          ar: "أعمالهم أو سلامتهم لتحذير المدينة",
        },
        { en: "A large amount of the station's money", ar: "مبلغاً كبيراً من مال المحطة" },
      ],
      answer: 1,
    },
    words: [
      { word: "original", sentence: "I kept the ___.", hintAr: "الأصل، النسخة الأولى." },
      {
        word: "weight",
        sentence: "Now add the ___ of twenty thousand people who are walking at the same time.",
        hintAr: "وزن.",
      },
      { word: "cancelled", sentence: "The show is ___, darling.", hintAr: "ملغى." },
      { word: "antenna", sentence: "I've switched off the ___.", hintAr: "هوائي." },
      {
        word: "flags",
        sentence: "Men were already putting up ___ for the parade.",
        hintAr: "أعلام.",
      },
    ],
  },
  {
    slug: "the-ice-cream-van",
    order: 33,
    level: "B1",
    tone: "inspiring",
    icon: "heart",
    title: "The Ice-Cream Van",
    titleAr: "شاحنة المثلجات",
    summary:
      "Sunday, minus six. Twenty thousand people are walking towards the bridge, and something very strange is standing in their way. The last episode.",
    summaryAr:
      "الأحد، ستّ تحت الصفر. عشرون ألف شخص يمشون نحو الجسر، وشيء غريب جداً يقف في طريقهم. الحلقة الأخيرة.",
    cast: { Tess: "ash", Gloria: "autumn", Eddie: "russ", "Mr. Vance": "david", Diane: "zara" },
    sections: [
      {
        title: "Three People",
        titleAr: "ثلاثة أشخاص",
        lines: [
          {
            en: "On Sunday morning, Tess, Eddie and Gloria stood at the entrance to the bridge, holding hands across the road.",
            ar: "صباح الأحد وقف تيس وإيدي وغلوريا عند مدخل الجسر، ممسكين بأيدي بعضهم عبر الطريق.",
          },
          {
            en: "The road was wide enough for six cars. Three people made a very small wall.",
            ar: "كان الطريق يتسع لستّ سيارات. وثلاثة أشخاص يصنعون جداراً صغيراً جداً.",
          },
          {
            en: "They could already hear the drums. The parade was ten minutes away.",
            ar: "كانوا يسمعون الطبول من قبل. كان الموكب على بعد عشر دقائق.",
          },
          {
            en: "Mr. Vance arrived with two policemen and his beautiful smile.",
            ar: "وصل السيد فانس ومعه شرطيان وابتسامته الجميلة.",
          },
          {
            who: "Mr. Vance",
            en: "Ladies, gentlemen, this is embarrassing. Please move, or these men will move you.",
            ar: "سيداتي وسادتي، هذا محرج. أرجو أن تتحركوا، وإلا حرّككم هذان الرجلان.",
          },
          {
            who: "Eddie",
            en: "I was on a roof last night. You don't scare me. Well, you scare me a little.",
            ar: "كنتُ على سطح الليلة الماضية. أنت لا تخيفني. حسناً، تخيفني قليلاً.",
          },
        ],
        question: {
          en: "What problem did the three friends have at the bridge?",
          ar: "ما المشكلة التي واجهت الأصدقاء الثلاثة عند الجسر؟",
          options: [
            { en: "They were too few to close the road", ar: "كانوا قلة لا تكفي لإغلاق الطريق" },
            { en: "They had forgotten page nineteen", ar: "نسوا الصفحة التاسعة عشرة" },
            { en: "They had come on the wrong day", ar: "جاؤوا في اليوم الخطأ" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Convoy",
        titleAr: "القافلة",
        lines: [
          {
            en: "Then they heard music that wasn't a drum. It was the happy little song of an ice-cream van.",
            ar: "ثم سمعوا موسيقى ليست طبلاً. كانت أغنية صغيرة مرحة لشاحنة مثلجات.",
          },
          {
            en: "The van drove straight past the policemen and stopped sideways, in the middle of the road.",
            ar: "مرّت الشاحنة أمام الشرطيين مباشرة وتوقفت بالعرض في وسط الطريق.",
          },
          {
            en: "Behind it came a huge truck, a hospital bus, a taxi and an old car full of ducks.",
            ar: "جاءت خلفها شاحنة ضخمة وحافلة مستشفى وسيارة أجرة وسيارة قديمة مليئة بالبط.",
          },
          {
            who: "Tess",
            en: "Big Mo? The nurses from floor six? Mr. Lund?",
            ar: "بيغ مو؟ ممرضات الطابق السادس؟ السيد لوند؟",
          },
          {
            en: "She had talked to them every night for five years, and she had never seen their faces.",
            ar: "كانت تحدّثهم كل ليلة منذ خمس سنوات، ولم ترَ وجوههم قط.",
          },
          {
            en: "Nine thousand people had listened for a week. But the ones who came were the first eleven listeners.",
            ar: "استمع تسعة آلاف شخص مدة أسبوع. لكن الذين جاؤوا هم المستمعون الأحد عشر الأوائل.",
          },
        ],
        question: {
          en: "Why was Tess surprised to see these people?",
          ar: "لماذا تفاجأت تيس برؤية هؤلاء الناس؟",
          options: [
            { en: "She thought they didn't like her show", ar: "ظنّت أنهم لا يحبون برنامجها" },
            {
              en: "She believed they were friends of Mr. Vance",
              ar: "ظنّت أنهم أصدقاء السيد فانس",
            },
            {
              en: "She knew them well but had never met them",
              ar: "كانت تعرفهم جيداً لكنها لم تلتقِ بهم قط",
            },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Twenty Thousand People",
        titleAr: "عشرون ألف شخص",
        lines: [
          {
            en: "The parade stopped in front of the barrier of cars. Twenty thousand people stood in the cold and complained.",
            ar: "توقف الموكب أمام حاجز السيارات. وقف عشرون ألف شخص في البرد يشتكون.",
          },
          {
            who: "Mr. Vance",
            en: "This is madness! I'll walk across it myself, and you'll all see.",
            ar: "هذا جنون! سأعبره بنفسي وسترون جميعاً.",
          },
          {
            en: "He took six steps onto the bridge. Then something creaked, deep and long, like a ship in a storm.",
            ar: "خطا ستّ خطوات على الجسر. ثم أصدر شيء صريراً عميقاً طويلاً، كسفينة في عاصفة.",
            pause: { after: "He took six steps onto the bridge." },
          },
          {
            en: "He hesitated. For the first time, his smile was gone.",
            ar: "تردّد. ولأول مرة اختفت ابتسامته.",
            pause: { after: "He hesitated." },
          },
          {
            who: "Gloria",
            en: "Mr. Vance, please, come back. Walk slowly, and look at me.",
            ar: "سيد فانس، أرجوك، عُد. امشِ ببطء وانظر إليّ.",
          },
          {
            en: "He came back on shaking legs. Eleven seconds later, the middle of the Harbor Bridge fell into the river.",
            ar: "عاد على ساقين مرتجفتين. وبعد إحدى عشرة ثانية سقط منتصف جسر هاربر في النهر.",
            pause: { after: "Eleven seconds later," },
          },
        ],
        question: {
          en: "What did Gloria do when Mr. Vance was in danger?",
          ar: "ماذا فعلت غلوريا عندما كان السيد فانس في خطر؟",
          options: [
            { en: "She told the police to leave him there", ar: "قالت للشرطة أن يتركوه هناك" },
            { en: "She calmly helped him to come back", ar: "ساعدته بهدوء على العودة" },
            {
              en: "She ran across the bridge to the other side",
              ar: "ركضت عبر الجسر إلى الجهة الأخرى",
            },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "On the Air",
        titleAr: "على الهواء",
        lines: [
          {
            en: "Nobody was hurt. For a whole minute, there was no sound except the river and one duck.",
            ar: "لم يُصب أحد. ودقيقة كاملة لم يكن هناك صوت إلا النهر وبطة واحدة.",
          },
          {
            en: "In the spring, Mr. Vance went to court, and the city asked Gloria Ramos to build the new bridge.",
            ar: "في الربيع مَثَل السيد فانس أمام المحكمة، وطلبت المدينة من غلوريا راموس أن تبني الجسر الجديد.",
          },
          {
            who: "Diane",
            en: "I always believed in you, darling. How would you like a show in the morning, when people are awake?",
            ar: "لطالما آمنتُ بكِ يا عزيزتي. ما رأيكِ ببرنامج في الصباح والناس مستيقظون؟",
          },
          {
            who: "Tess",
            en: "No, thank you. My listeners work at night.",
            ar: "لا، شكراً. مستمعيّ يعملون في الليل.",
          },
          {
            en: "That midnight, Eddie opened a fresh sandwich, and at ten to one the red light came on.",
            ar: "في منتصف تلك الليلة فتح إيدي شطيرة طازجة، وفي الواحدة إلا عشر دقائق أضاء الضوء الأحمر.",
          },
          {
            who: "Gloria",
            en: "Good evening, Tess. I have a prediction. Tomorrow there will be cookies.",
            ar: "مساء الخير يا تيس. عندي تنبؤ. غداً سيكون هناك بسكويت.",
          },
        ],
        question: {
          en: "Why did Tess refuse the morning show?",
          ar: "لماذا رفضت تيس برنامج الصباح؟",
          options: [
            {
              en: "She didn't want to leave her night listeners",
              ar: "لم ترد أن تترك مستمعي الليل",
            },
            { en: "She was planning to become an engineer", ar: "كانت تنوي أن تصير مهندسة" },
            { en: "She had lost her voice in the cold", ar: "فقدت صوتها في البرد" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What does the story say about being heard?",
      ar: "ماذا تقول القصة عن أن يسمعك الناس؟",
      options: [
        { en: "Only famous people can change a city", ar: "المشاهير وحدهم يغيّرون المدينة" },
        { en: "Machines are always better than people", ar: "الآلات دائماً أفضل من البشر" },
        {
          en: "A few people who really listen can be enough",
          ar: "قليل من الناس يستمعون حقاً قد يكفون",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "madness", sentence: "This is ___!", hintAr: "جنون." },
      {
        word: "sideways",
        sentence:
          "The van drove straight past the policemen and stopped ___, in the middle of the road.",
        hintAr: "بالعرض، على الجانب.",
      },
      {
        word: "barrier",
        sentence: "The parade stopped in front of the ___ of cars.",
        hintAr: "حاجز.",
      },
      {
        word: "creaked",
        sentence: "Then something ___, deep and long, like a ship in a storm.",
        hintAr: "أصدر صريراً.",
      },
      { word: "hesitated", sentence: "He ___.", hintAr: "تردّد." },
    ],
  },
];

export const LINE_THREE_EXAMS: Record<string, PassageExamSeed> = {
  "eleven-listeners": [
    q(
      "Where did Big Mo listen to the show?",
      "أين كان بيغ مو يستمع إلى البرنامج؟",
      1,
      ["In the hospital", "في المستشفى"],
      ["In his truck", "في شاحنته"],
      ["In his kitchen", "في مطبخه"],
    ),
    tf(
      "Line three was the busiest phone line at the station.",
      "كان الخط الثالث أكثر خطوط المحطة انشغالاً.",
      false,
    ),
    q(
      "What did Gloria leave on Tess's coat?",
      "ماذا تركت غلوريا على معطف تيس؟",
      2,
      ["A letter", "رسالة"],
      ["A ticket", "تذكرة"],
      ["Some cookies", "بعض البسكويت"],
    ),
    tf(
      "The lights stayed red for exactly four minutes.",
      "بقيت الإشارات حمراء أربع دقائق بالضبط.",
      true,
    ),
    q(
      "Where was Tess going that morning?",
      "إلى أين كانت تيس ذاهبة ذلك الصباح؟",
      0,
      ["To the dentist", "إلى طبيب الأسنان"],
      ["To the radio station", "إلى محطة الإذاعة"],
      ["To the airport", "إلى المطار"],
    ),
  ],
  "brown-water": [
    q(
      "What did Eddie's uncle once guess?",
      "ماذا خمّن عمّ إيدي ذات مرة؟",
      2,
      ["The winner of a race", "الفائز في سباق"],
      ["The price of a house", "سعر بيت"],
      ["The weather for a week", "الطقس لأسبوع"],
    ),
    tf("Diane often visited the radio station.", "كانت دايان تزور المحطة كثيراً.", false),
    q(
      "What did Mrs. Alvarez ask her visitors to do?",
      "ماذا طلبت السيدة ألفاريز من زوارها؟",
      0,
      ["Take off their shoes", "أن يخلعوا أحذيتهم"],
      ["Wash the dishes", "أن يغسلوا الأطباق"],
      ["Pay for the coffee", "أن يدفعوا ثمن القهوة"],
    ),
    tf("Tess thought that the caller sounded sad.", "ظنّت تيس أن صوت المتصل حزين.", true),
    q(
      "Where did Diane sit down?",
      "أين جلست دايان؟",
      1,
      ["At Tess's microphone", "أمام ميكروفون تيس"],
      ["On Eddie's dinner", "على عشاء إيدي"],
      ["On Gloria's cart", "على عربة غلوريا"],
    ),
  ],
  "three-hundred-pages": [
    q(
      "What did Eddie say the caller might be?",
      "ماذا قال إيدي إن المتصل قد يكون؟",
      1,
      ["A famous actor", "ممثلاً مشهوراً"],
      ["A boring angel", "ملاكاً مملاً"],
      ["A city spy", "جاسوساً للمدينة"],
    ),
    tf("They found the plan in a few minutes.", "وجدا الخطة في بضع دقائق.", false),
    q(
      "How old was the Harbor Bridge?",
      "كم كان عمر جسر هاربر؟",
      2,
      ["Nineteen years old", "تسعة عشر عاماً"],
      ["Forty years old", "أربعون عاماً"],
      ["Ninety years old", "تسعون عاماً"],
    ),
    tf(
      "Eddie lost his appetite when he saw the missing page.",
      "فقد إيدي شهيته عندما رأى الصفحة المفقودة.",
      true,
    ),
    q(
      "What did Gloria do when she heard about the missing page?",
      "ماذا فعلت غلوريا عندما سمعت عن الصفحة المفقودة؟",
      0,
      ["She stood completely still", "وقفت ساكنة تماماً"],
      ["She laughed loudly", "ضحكت بصوت عالٍ"],
      ["She called the police", "اتصلت بالشرطة"],
    ),
  ],
  "the-man-who-smiled": [
    q(
      "What was on Mr. Vance's wall?",
      "ماذا كان على جدار السيد فانس؟",
      2,
      ["A map of the city", "خريطة للمدينة"],
      ["A clock that had stopped", "ساعة متوقفة"],
      ["A photograph of the bridge", "صورة للجسر"],
    ),
    tf("The report about the crack was two years old.", "كان عمر التقرير عن الشقّ عامين.", true),
    q(
      "What was the box called HARBOR BRIDGE like?",
      "كيف كان الصندوق المكتوب عليه «جسر هاربر»؟",
      0,
      ["Dusty and almost empty", "مغبرّاً وشبه فارغ"],
      ["New and very heavy", "جديداً وثقيلاً جداً"],
      ["Locked with a chain", "مقفلاً بسلسلة"],
    ),
    tf("They found the engineer in the phone book.", "وجدا المهندس في دليل الهاتف.", false),
    q(
      "What did Diane tell Tess to do if line three called?",
      "ماذا قالت دايان لتيس أن تفعل إذا رنّ الخط الثالث؟",
      1,
      ["Call Mr. Vance", "أن تتصل بالسيد فانس"],
      ["Play some music", "أن تشغّل بعض الموسيقى"],
      ["Ask for money", "أن تطلب مالاً"],
    ),
  ],
  "the-call-from-inside": [
    q(
      "What did Eddie have between his teeth?",
      "ماذا كان بين أسنان إيدي؟",
      0,
      ["A flashlight", "مصباح"],
      ["A sandwich", "شطيرة"],
      ["A silver pen", "قلم فضي"],
    ),
    tf(
      "The basement smelled of soap and old paper.",
      "كانت رائحة القبو صابوناً وورقاً قديماً.",
      true,
    ),
    q(
      "How long had Gloria worked for the city?",
      "كم عملت غلوريا مع البلدية؟",
      1,
      ["Two years", "سنتين"],
      ["Nineteen years", "تسع عشرة سنة"],
      ["Ninety years", "تسعين سنة"],
    ),
    tf(
      "Mr. Vance told people that Gloria was an excellent engineer.",
      "قال السيد فانس للناس إن غلوريا مهندسة ممتازة.",
      false,
    ),
    q(
      "What was the caller going to talk about that night?",
      "عمّ كان المتصل سيتحدث تلك الليلة؟",
      2,
      ["The price of cookies", "سعر البسكويت"],
      ["The history of the city", "تاريخ المدينة"],
      ["The weather on Sunday", "طقس يوم الأحد"],
    ),
  ],
  "minus-six": [
    q(
      "How long was the crack?",
      "كم كان طول الشقّ؟",
      0,
      ["As long as a bus", "بطول حافلة"],
      ["As long as a pen", "بطول قلم"],
      ["As long as the bridge", "بطول الجسر"],
    ),
    tf(
      "The police agreed to close the bridge on Saturday.",
      "وافقت الشرطة على إغلاق الجسر يوم السبت.",
      false,
    ),
    q(
      "What did Eddie give Tess before he went outside?",
      "ماذا أعطى إيدي تيس قبل أن يخرج؟",
      2,
      ["His telephone", "هاتفه"],
      ["His medal", "وسامه"],
      ["Half a sandwich", "نصف شطيرة"],
    ),
    tf("Gloria's message lasted about four minutes.", "استمرت رسالة غلوريا نحو أربع دقائق.", true),
    q(
      "Why did Diane switch off the antenna?",
      "لماذا أطفأت دايان الهوائي؟",
      1,
      ["It was covered with ice", "كان مغطى بالجليد"],
      ["She was worried about money", "كانت قلقة بشأن المال"],
      ["She wanted to surprise Tess", "أرادت أن تفاجئ تيس"],
    ),
  ],
  "the-ice-cream-van": [
    q(
      "Who arrived with Mr. Vance?",
      "من وصل مع السيد فانس؟",
      1,
      ["His wife", "زوجته"],
      ["Two policemen", "شرطيان"],
      ["A photographer", "مصوّر"],
    ),
    tf("Some people were hurt when the bridge fell.", "أُصيب بعض الناس عندما سقط الجسر.", false),
    q(
      "What was in the old car?",
      "ماذا كان في السيارة القديمة؟",
      0,
      ["A lot of ducks", "بط كثير"],
      ["A set of drums", "مجموعة طبول"],
      ["Boxes of ice cream", "صناديق مثلجات"],
    ),
    tf("The city gave Gloria an important job.", "أعطت المدينة غلوريا عملاً مهماً.", true),
    q(
      "What was Gloria's last prediction about?",
      "عمّ كان تنبؤ غلوريا الأخير؟",
      2,
      ["The weather", "الطقس"],
      ["The traffic", "المرور"],
      ["Cookies", "البسكويت"],
    ),
  ],
};
