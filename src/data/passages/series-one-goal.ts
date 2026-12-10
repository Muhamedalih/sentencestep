import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The third A2 series: "One Goal", seven episodes about the worst football team in the league, which must score once to keep its field (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s3 (gen.mjs).
 */

export const GOAL_EPISODES: PassageSeed[] = [
  {
    slug: "zero-goals",
    order: 30,
    level: "A2",
    tone: "funny",
    icon: "dumbbell",
    title: "Zero",
    titleAr: "صفر",
    summary:
      "Dunby Rovers are the worst football team in England. Then Amy brings them a letter that is almost a hundred years old.",
    summaryAr:
      "فريق دنبي روفرز أسوأ فريق كرة قدم في إنجلترا. ثم تحمل إليه إيمي رسالة عمرها مئة سنة تقريباً.",
    cast: { Amy: "ash", Pete: "david", Tilly: "zara" },
    sections: [
      {
        title: "Eight to Nothing",
        titleAr: "ثمانية لصفر",
        lines: [
          {
            en: "On Saturday afternoon, Dunby Rovers lost eight to nothing. It was a normal Saturday.",
            ar: "بعد ظهر السبت، خسر دنبي روفرز بثمانية أهداف لصفر. كان سبتاً عادياً.",
            pause: { after: "lost eight to nothing." },
          },
          {
            en: "The field was muddy, the ball was old, and two players had the same number.",
            ar: "كان الملعب موحلاً، والكرة قديمة، ولاعبان يحملان الرقم نفسه.",
          },
          {
            en: "Pete was the goalkeeper. He was fifty-two, and he was a plumber from Monday to Friday.",
            ar: "كان بيت حارس المرمى. عمره اثنان وخمسون، ويعمل سبّاكاً من الاثنين إلى الجمعة.",
          },
          {
            who: "Pete",
            en: "Eight isn't so bad. Last week it was eleven.",
            ar: "ثمانية ليست سيئة جداً. الأسبوع الماضي كانت أحد عشر.",
          },
          {
            who: "Tilly",
            en: "Nineteen games, nineteen losses, zero goals. I wrote it all down.",
            ar: "تسع عشرة مباراة، تسع عشرة خسارة، صفر أهداف. كتبتُ كل شيء.",
          },
          {
            en: "Tilly was eleven. She loved numbers, and she was the team's only fan.",
            ar: "كان عمر تيلي أحد عشر عاماً. كانت تحب الأرقام، وكانت المشجّعة الوحيدة للفريق.",
          },
        ],
        question: {
          en: "What was Pete's job during the week?",
          ar: "ماذا كان عمل بيت خلال الأسبوع؟",
          options: [
            { en: "He was a teacher", ar: "كان معلّماً" },
            { en: "He was a plumber", ar: "كان سبّاكاً" },
            { en: "He was a farmer", ar: "كان مزارعاً" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Letter",
        titleAr: "الرسالة",
        lines: [
          {
            en: "Pete's niece Amy was the village postwoman. On Monday she ran into his kitchen with a letter.",
            ar: "كانت إيمي، ابنة أخت بيت، ساعية بريد القرية. ويوم الاثنين ركضت إلى مطبخه ومعها رسالة.",
          },
          {
            who: "Amy",
            en: "It's for the club. It's from a lawyer, and it's heavy.",
            ar: "إنها للنادي. من محامٍ، وهي ثقيلة.",
          },
          {
            en: "Inside there was a copy of an old paper from 1926.",
            ar: "كانت في داخلها نسخة من ورقة قديمة من عام 1926.",
          },
          {
            en: "A farmer called Albert Dunn gave his field to the club, with one strange rule.",
            ar: "مزارع اسمه ألبرت دَن أعطى حقله للنادي، بشرط غريب واحد.",
          },
          {
            who: "Amy",
            en: "The field belongs to the club for as long as the team scores one goal every year.",
            ar: "يبقى الملعب للنادي ما دام الفريق يسجّل هدفاً واحداً كل سنة.",
          },
          {
            who: "Pete",
            en: "One goal? That's easy. We always... oh. Oh no.",
            ar: "هدف واحد؟ هذا سهل. نحن دائماً... أوه. يا إلهي.",
          },
        ],
        question: {
          en: "What did Albert Dunn give to the club?",
          ar: "ماذا أعطى ألبرت دَن للنادي؟",
          options: [
            { en: "His field", ar: "حقله" },
            { en: "His house", ar: "بيته" },
            { en: "A new ball", ar: "كرة جديدة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "The Supermarket",
        titleAr: "السوبرماركت",
        lines: [
          {
            en: "There was a second page. A big company wanted to build a supermarket in Dunby.",
            ar: "كانت هناك صفحة ثانية. شركة كبيرة أرادت أن تبني سوبرماركت في دنبي.",
          },
          {
            who: "Amy",
            en: "No goal this year, no field. They'll build it right on top of us.",
            ar: "لا هدف هذه السنة، إذن لا ملعب. سيبنونه فوقنا تماماً.",
          },
          {
            who: "Pete",
            en: "My father played on that field. I was nearly born on that field.",
            ar: "أبي لعب في ذلك الملعب. وأنا كدتُ أولد فيه.",
          },
          {
            who: "Tilly",
            en: "We have three games left. We only need one goal.",
            ar: "بقيت لنا ثلاث مباريات. نحتاج إلى هدف واحد فقط.",
          },
          {
            en: "Pete looked at his knees. His knees had no good ideas.",
            ar: "نظر بيت إلى ركبتيه. لم يكن عند ركبتيه أفكار جيدة.",
          },
          {
            en: "Their coach left the team that same evening. He sent a message with a crying face.",
            ar: "ترك مدربهم الفريق في المساء نفسه. أرسل رسالة عليها وجه باكٍ.",
          },
        ],
        question: {
          en: "What will happen if the team doesn't score?",
          ar: "ماذا سيحدث إن لم يسجّل الفريق؟",
          options: [
            { en: "Pete will lose his job", ar: "سيفقد بيت عمله" },
            { en: "The game will be longer", ar: "ستكون المباراة أطول" },
            { en: "The club will lose its field", ar: "سيخسر النادي ملعبه" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The Man on the Hill",
        titleAr: "الرجل على التلّ",
        lines: [
          {
            who: "Pete",
            en: "Amy, you shout very well. You can be the coach.",
            ar: "إيمي، أنتِ تصرخين جيداً جداً. يمكنك أن تكوني المدربة.",
          },
          {
            who: "Amy",
            en: "I bring letters, Pete! I know nothing about football.",
            ar: "أنا أوزّع الرسائل يا بيت! لا أعرف شيئاً عن كرة القدم.",
          },
          { who: "Pete", en: "Perfect. Neither do we.", ar: "ممتاز. ولا نحن." },
          {
            en: "Tilly was looking out of the window with her notebook in her hand.",
            ar: "كانت تيلي تنظر من النافذة ودفترها في يدها.",
          },
          {
            who: "Tilly",
            en: "There is one person who watches every game. He stands on the hill, and he never claps.",
            ar: "هناك شخص واحد يشاهد كل مباراة. يقف على التلّ ولا يصفّق أبداً.",
          },
          {
            who: "Amy",
            en: "A man who watches all our games? Then he is very sick, or he knows something.",
            ar: "رجل يشاهد كل مبارياتنا؟ إذن هو مريض جداً، أو يعرف شيئاً.",
          },
        ],
        question: {
          en: "What did Tilly notice about the man?",
          ar: "ماذا لاحظت تيلي عن الرجل؟",
          options: [
            { en: "He played for another team", ar: "يلعب لفريق آخر" },
            { en: "He came to every game", ar: "يأتي إلى كل مباراة" },
            { en: "He shouted at the players", ar: "يصرخ على اللاعبين" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why was one goal suddenly so important?",
      ar: "لماذا صار هدف واحد مهماً جداً فجأة؟",
      options: [
        { en: "An old rule could take their field away", ar: "قاعدة قديمة قد تأخذ ملعبهم منهم" },
        { en: "The winner would get a lot of money", ar: "الفائز سيحصل على مال كثير" },
        { en: "Tilly wanted to write a book", ar: "تيلي أرادت أن تكتب كتاباً" },
      ],
      answer: 0,
    },
    words: [
      { word: "goalkeeper", sentence: "Pete was the ___.", hintAr: "حارس المرمى." },
      {
        word: "muddy",
        sentence: "The field was ___, the ball was old, and two players had the same number.",
        hintAr: "موحل، مليء بالطين.",
      },
      { word: "plumber", sentence: "He was a ___ from Monday to Friday.", hintAr: "سبّاك." },
      {
        word: "postwoman",
        sentence: "Pete's niece Amy was the village ___.",
        hintAr: "ساعية البريد.",
      },
      {
        word: "supermarket",
        sentence: "A big company wanted to build a ___ in Dunby.",
        hintAr: "سوبرماركت، متجر كبير.",
      },
    ],
  },
  {
    slug: "the-man-who-missed",
    order: 31,
    level: "A2",
    tone: "serious",
    icon: "map",
    title: "The Man Who Missed",
    titleAr: "الرجل الذي أضاع الركلة",
    summary:
      "Amy climbs the hill with a cup of tea. The man knows everything about football, and he doesn't want to talk about it.",
    summaryAr:
      "تصعد إيمي التلّ ومعها كوب شاي. الرجل يعرف كل شيء عن كرة القدم، ولا يريد الحديث عنها.",
    cast: { Amy: "ash", Tilly: "zara", Jack: "calm-male", Pete: "david" },
    sections: [
      {
        title: "Tea on the Hill",
        titleAr: "شاي على التلّ",
        lines: [
          {
            en: "The next Saturday, Amy climbed the hill before the game. She carried a cup of tea.",
            ar: "يوم السبت التالي صعدت إيمي التلّ قبل المباراة. كانت تحمل كوب شاي.",
          },
          {
            en: "The man was about fifty. He had a long coat, a grey beard and old binoculars.",
            ar: "كان الرجل في نحو الخمسين. له معطف طويل ولحية رمادية ومنظار قديم.",
          },
          {
            who: "Amy",
            en: "You come every week, so I brought you some tea. Why don't you stand with us?",
            ar: "أنت تأتي كل أسبوع، لذلك أحضرتُ لك شاياً. لماذا لا تقف معنا؟",
          },
          {
            who: "Jack",
            en: "Your number nine runs before he looks. Your number four is afraid of the ball.",
            ar: "رقم تسعة عندكم يركض قبل أن ينظر. ورقم أربعة يخاف من الكرة.",
          },
          {
            who: "Amy",
            en: "We are all afraid of the ball. Who are you?",
            ar: "كلنا نخاف من الكرة. من أنت؟",
          },
          { who: "Jack", en: "Nobody. Thank you for the tea.", ar: "لا أحد. شكراً على الشاي." },
        ],
        question: {
          en: "What did the man say about number four?",
          ar: "ماذا قال الرجل عن رقم أربعة؟",
          options: [
            { en: "He is too slow", ar: "إنه بطيء جداً" },
            { en: "He runs too much", ar: "يركض كثيراً" },
            { en: "He is afraid of the ball", ar: "يخاف من الكرة" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "Tilly's Grandfather",
        titleAr: "جدّ تيلي",
        lines: [
          {
            en: "That night, Tilly looked through her grandfather's old football cards.",
            ar: "تلك الليلة بحثت تيلي في بطاقات كرة القدم القديمة لجدّها.",
          },
          {
            en: "At two in the morning, she found him. He had no beard, but the eyes were the same.",
            ar: "في الثانية بعد منتصف الليل وجدته. كان بلا لحية، لكن العينين نفسهما.",
            pause: { after: "he found him." },
          },
          {
            who: "Tilly",
            en: "Amy, wake up! He was a famous player. Jack Mercer! He scored forty goals in one year.",
            ar: "إيمي، استيقظي! كان لاعباً مشهوراً. جاك ميرسر! سجّل أربعين هدفاً في سنة واحدة.",
          },
          {
            who: "Amy",
            en: "Forty? We have zero. What happened to him?",
            ar: "أربعين؟ نحن عندنا صفر. ماذا حدث له؟",
          },
          {
            who: "Tilly",
            en: "He missed one penalty, in the last minute of the biggest game of his life.",
            ar: "أضاع ركلة جزاء واحدة، في الدقيقة الأخيرة من أكبر مباراة في حياته.",
          },
          {
            en: "The next day he disappeared, and nobody saw him play again.",
            ar: "في اليوم التالي اختفى، ولم يره أحد يلعب مرة أخرى.",
          },
        ],
        question: {
          en: "When did Jack miss the penalty?",
          ar: "متى أضاع جاك ركلة الجزاء؟",
          options: [
            { en: "In the last minute", ar: "في الدقيقة الأخيرة" },
            { en: "In his first game", ar: "في مباراته الأولى" },
            { en: "When he was a boy", ar: "عندما كان صبياً" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Six to Nothing",
        titleAr: "ستة لصفر",
        lines: [
          {
            en: "On Saturday Dunby lost again, six to nothing. Pete saved one ball with his nose.",
            ar: "يوم السبت خسر دنبي مرة أخرى، ستة لصفر. وصدّ بيت كرة واحدة بأنفه.",
          },
          {
            en: "After the game, Amy climbed the hill again. This time she brought the old letter.",
            ar: "بعد المباراة صعدت إيمي التلّ مرة أخرى. وهذه المرة أحضرت الرسالة القديمة.",
          },
          {
            who: "Amy",
            en: "Mr. Mercer, we have two games left. Please help us.",
            ar: "سيد ميرسر، بقيت لنا مباراتان. أرجوك ساعدنا.",
          },
          { en: "When he heard his name, his face went hard.", ar: "عندما سمع اسمه، قسا وجهه." },
          {
            who: "Jack",
            en: "That man is gone. Eleven million people saw him miss. Go home, miss.",
            ar: "ذلك الرجل لم يعد موجوداً. أحد عشر مليون شخص رأوه يضيعها. عودي إلى بيتك يا آنسة.",
          },
          {
            who: "Amy",
            en: "Then explain one thing. Why do you watch the worst team in England every week?",
            ar: "إذن اشرح لي شيئاً واحداً. لماذا تشاهد أسوأ فريق في إنجلترا كل أسبوع؟",
          },
        ],
        question: {
          en: "How did Pete save one ball?",
          ar: "كيف صدّ بيت إحدى الكرات؟",
          options: [
            { en: "With his foot", ar: "بقدمه" },
            { en: "With his nose", ar: "بأنفه" },
            { en: "With both hands", ar: "بيديه الاثنتين" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "No Answer",
        titleAr: "بلا جواب",
        lines: [
          {
            en: "Jack didn't answer. He put the binoculars in his pocket and walked down the other side.",
            ar: "لم يجب جاك. وضع المنظار في جيبه ونزل من الجهة الأخرى.",
          },
          { who: "Pete", en: "Well? Did he say yes?", ar: "وماذا؟ هل قال نعم؟" },
          {
            who: "Amy",
            en: "He said nothing. But he kept the letter.",
            ar: "لم يقل شيئاً. لكنه احتفظ بالرسالة.",
          },
          { who: "Tilly", en: "And he drank all the tea.", ar: "وشرب الشاي كله." },
          {
            en: "On Tuesday evening, twelve tired people came to the field to practice in the rain.",
            ar: "مساء الثلاثاء، جاء اثنا عشر شخصاً متعباً إلى الملعب ليتدربوا تحت المطر.",
          },
          {
            en: "Somebody was already there. He was putting old chairs on the grass, one by one.",
            ar: "كان أحدهم هناك من قبل. كان يضع كراسي قديمة على العشب، واحداً بعد آخر.",
          },
        ],
        question: {
          en: "What did Jack keep?",
          ar: "بماذا احتفظ جاك؟",
          options: [
            { en: "Tilly's card", ar: "بطاقة تيلي" },
            { en: "The football", ar: "كرة القدم" },
            { en: "The old letter", ar: "الرسالة القديمة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why did Jack stop playing football?",
      ar: "لماذا توقف جاك عن لعب كرة القدم؟",
      options: [
        { en: "He broke his leg", ar: "كُسرت ساقه" },
        { en: "He missed an important penalty", ar: "أضاع ركلة جزاء مهمة" },
        { en: "He found a better job", ar: "وجد عملاً أفضل" },
      ],
      answer: 1,
    },
    words: [
      { word: "hill", sentence: "Amy climbed the ___ before the game.", hintAr: "تلّ." },
      {
        word: "binoculars",
        sentence: "He had a long coat, a grey beard and old ___.",
        hintAr: "منظار.",
      },
      {
        word: "missed",
        sentence: "He ___ one penalty, in the last minute of the biggest game of his life.",
        hintAr: "أضاع، لم يُصب.",
      },
      {
        word: "beard",
        sentence: "He had a long coat, a grey ___ and old binoculars.",
        hintAr: "لحية.",
      },
      { word: "million", sentence: "Eleven ___ people saw him miss.", hintAr: "مليون." },
    ],
  },
  {
    slug: "eleven-chairs",
    order: 32,
    level: "A2",
    tone: "funny",
    icon: "coffee",
    title: "Eleven Chairs",
    titleAr: "أحد عشر كرسياً",
    summary: "Jack has two conditions and no ball. The team learns to play against furniture.",
    summaryAr: "عند جاك شرطان وليست عنده كرة. يتعلم الفريق اللعب ضد الأثاث.",
    cast: { Amy: "ash", Jack: "calm-male", Pete: "david", Kyle: "russ", Tilly: "zara" },
    sections: [
      {
        title: "Two Conditions",
        titleAr: "شرطان",
        lines: [
          {
            who: "Pete",
            en: "It's him! Jack Mercer is in our field, and he has furniture.",
            ar: "إنه هو! جاك ميرسر في ملعبنا، ومعه أثاث.",
          },
          {
            who: "Amy",
            en: "You came! Will you tell us why you watch us?",
            ar: "لقد أتيت! هل ستخبرنا لماذا تشاهدنا؟",
          },
          {
            who: "Jack",
            en: "I learned to play here when I was six. My mother washed the team's shirts.",
            ar: "تعلمتُ اللعب هنا عندما كنت في السادسة. كانت أمي تغسل قمصان الفريق.",
          },
          {
            en: "He looked at the ground and spoke very quietly.",
            ar: "نظر إلى الأرض وتكلم بصوت خافت جداً.",
          },
          {
            who: "Jack",
            en: "You lose every week, and you still laugh. I played for big teams, and nobody did that.",
            ar: "أنتم تخسرون كل أسبوع وما زلتم تضحكون. لعبتُ لفرق كبيرة، ولم يفعل أحد ذلك.",
          },
          {
            who: "Jack",
            en: "I have two conditions. Nobody is late, and I never touch the ball.",
            ar: "عندي شرطان. لا أحد يتأخر، وأنا لا ألمس الكرة أبداً.",
          },
        ],
        question: {
          en: "What did Jack's mother do for the team?",
          ar: "ماذا كانت أم جاك تفعل للفريق؟",
          options: [
            { en: "She washed the shirts", ar: "كانت تغسل القمصان" },
            { en: "She drove the bus", ar: "كانت تقود الحافلة" },
            { en: "She cooked dinner", ar: "كانت تطبخ العشاء" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Other Team",
        titleAr: "الفريق الآخر",
        lines: [
          {
            who: "Jack",
            en: "These eleven chairs are the other team. Don't kick anything yet. Just walk between them.",
            ar: "هذه الكراسي الأحد عشر هي الفريق الآخر. لا تركلوا شيئاً بعد. امشوا بينها فقط.",
          },
          {
            en: "Number four walked into a chair and said sorry to it.",
            ar: "اصطدم رقم أربعة بكرسي واعتذر له.",
          },
          {
            en: "Pete tried to run around one, and the chair won.",
            ar: "حاول بيت أن يركض حول أحدها، ففاز الكرسي.",
            pause: { after: "Pete tried to run around one," },
          },
          { who: "Tilly", en: "Chairs one, Dunby zero.", ar: "الكراسي واحد، دنبي صفر." },
          {
            who: "Jack",
            en: "Good. Now you know where the spaces are. A goal is only a space that nobody sees.",
            ar: "جيد. الآن تعرفون أين المساحات. الهدف ليس إلا مساحة لا يراها أحد.",
          },
          {
            en: "For an hour they walked, turned and laughed until it was dark.",
            ar: "ساعة كاملة مشوا وداروا وضحكوا حتى حلّ الظلام.",
          },
        ],
        question: {
          en: "What did the team do with the chairs?",
          ar: "ماذا فعل الفريق بالكراسي؟",
          options: [
            { en: "They sat down and rested", ar: "جلسوا وارتاحوا" },
            { en: "They walked between them", ar: "مشوا بينها" },
            { en: "They painted them blue", ar: "دهنوها بالأزرق" },
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "The Fast One",
        titleAr: "السريع",
        lines: [
          {
            en: "Only one player didn't touch a single chair. His name was Kyle, and he was number nine.",
            ar: "لاعب واحد فقط لم يلمس أي كرسي. كان اسمه كايل، وهو رقم تسعة.",
          },
          {
            en: "He was nineteen, thin and shy, and he moved like water.",
            ar: "كان في التاسعة عشرة، نحيفاً وخجولاً، ويتحرك كالماء.",
          },
          { who: "Jack", en: "You. Where did you learn that?", ar: "أنت. أين تعلمت ذلك؟" },
          {
            who: "Kyle",
            en: "At home. I have four little brothers, and our kitchen is very small.",
            ar: "في البيت. عندي أربعة إخوة صغار، ومطبخنا صغير جداً.",
          },
          {
            en: "For the first time, Jack smiled. Tilly wrote it in her notebook, with the time.",
            ar: "لأول مرة ابتسم جاك. كتبت تيلي ذلك في دفترها مع الوقت.",
          },
          {
            who: "Jack",
            en: "Look first, then run. You're going to score that goal, son.",
            ar: "انظر أولاً ثم اركض. أنت من سيسجّل ذلك الهدف يا بنيّ.",
          },
        ],
        question: {
          en: "Where did Kyle learn to move like that?",
          ar: "أين تعلم كايل أن يتحرك هكذا؟",
          options: [
            { en: "At a big club", ar: "في نادٍ كبير" },
            { en: "At a dance school", ar: "في مدرسة رقص" },
            { en: "In his small kitchen", ar: "في مطبخه الصغير" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
      {
        title: "The Next Morning",
        titleAr: "صباح اليوم التالي",
        lines: [
          {
            en: "They practiced every evening that week. On Thursday, even Pete passed the ball to the right team.",
            ar: "تدربوا كل مساء ذلك الأسبوع. ويوم الخميس مرّر حتى بيت الكرة إلى الفريق الصحيح.",
          },
          {
            who: "Pete",
            en: "Did you see that? I was almost not hopeless!",
            ar: "هل رأيتم ذلك؟ لم أكن ميؤوساً مني تقريباً!",
          },
          {
            en: "On Friday morning, Amy rode past the field on her red post bike. She stopped so fast that she nearly fell.",
            ar: "صباح الجمعة مرّت إيمي قرب الملعب على دراجة البريد الحمراء. توقفت بسرعة حتى كادت تقع.",
          },
          {
            en: "The grass was full of big black holes. There were more than thirty.",
            ar: "كان العشب مليئاً بحفر سوداء كبيرة. كانت أكثر من ثلاثين.",
          },
          {
            who: "Amy",
            en: "Jack, come quickly. Somebody destroyed our field. And the game is tomorrow!",
            ar: "جاك، تعال بسرعة. أحدهم خرّب ملعبنا. والمباراة غداً!",
          },
        ],
        question: {
          en: "What did Amy see on Friday morning?",
          ar: "ماذا رأت إيمي صباح الجمعة؟",
          options: [
            { en: "Big holes in the grass", ar: "حفراً كبيرة في العشب" },
            { en: "A truck full of chairs", ar: "شاحنة مليئة بالكراسي" },
            { en: "A sign from the supermarket", ar: "لافتة من السوبرماركت" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why did Jack use chairs?",
      ar: "لماذا استعمل جاك الكراسي؟",
      options: [
        { en: "The team had no players", ar: "لم يكن عند الفريق لاعبون" },
        { en: "He was tired of standing", ar: "تعب من الوقوف" },
        { en: "To teach them to see the spaces", ar: "ليعلّمهم رؤية المساحات" },
      ],
      answer: 2,
    },
    words: [
      { word: "kick", sentence: "Don't ___ anything yet.", hintAr: "يركل." },
      {
        word: "spaces",
        sentence: "Now you know where the ___ are.",
        hintAr: "المساحات، الفراغات.",
      },
      {
        word: "shy",
        sentence: "He was nineteen, thin and ___, and he moved like water.",
        hintAr: "خجول.",
      },
      { word: "hopeless", sentence: "I was almost not ___!", hintAr: "ميؤوس منه." },
      { word: "holes", sentence: "The grass was full of big black ___.", hintAr: "حفر." },
    ],
  },
  {
    slug: "thirty-holes",
    order: 33,
    level: "A2",
    tone: "funny",
    icon: "sun",
    title: "Thirty Holes",
    titleAr: "ثلاثون حفرة",
    summary:
      "Who dug up the field in the night? Amy has a list of enemies, and the answer weighs two hundred kilos.",
    summaryAr: "من حفر الملعب في الليل؟ عند إيمي قائمة أعداء، والجواب يزن مئتي كيلو.",
    cast: {
      Amy: "ash",
      "Ms. Blake": "autumn",
      Pete: "david",
      Jack: "calm-male",
      Kyle: "russ",
      Tilly: "zara",
    },
    sections: [
      {
        title: "The First Name on the List",
        titleAr: "الاسم الأول في القائمة",
        lines: [
          {
            en: "Amy rode straight to the office of the supermarket company. She was very angry and very muddy.",
            ar: "ذهبت إيمي مباشرة إلى مكتب شركة السوبرماركت. كانت غاضبة جداً وموحلة جداً.",
          },
          {
            who: "Amy",
            en: "You dug holes in our field! You don't want us to play tomorrow!",
            ar: "أنتم حفرتم ملعبنا! لا تريدوننا أن نلعب غداً!",
          },
          {
            en: "Ms. Blake was a tall woman with a calm face and very clean shoes.",
            ar: "كانت الآنسة بليك امرأة طويلة بوجه هادئ وحذاء نظيف جداً.",
          },
          {
            who: "Ms. Blake",
            en: "We didn't touch your grass. Why should we? You never score.",
            ar: "لم نلمس عشبكم. ولماذا نفعل؟ أنتم لا تسجّلون أبداً.",
          },
          {
            en: "Amy opened her mouth and closed it again. It was a very good answer.",
            ar: "فتحت إيمي فمها ثم أغلقته. كان جواباً جيداً جداً.",
          },
          {
            who: "Ms. Blake",
            en: "Look at the holes, dear. People use a spade. Those look like teeth.",
            ar: "انظري إلى الحفر يا عزيزتي. الناس يستعملون المجرفة. وتلك تبدو كآثار أسنان.",
          },
        ],
        question: {
          en: "Why did Ms. Blake say the company didn't do it?",
          ar: "لماذا قالت الآنسة بليك إن الشركة لم تفعل ذلك؟",
          options: [
            { en: "The company had no money", ar: "ليس عند الشركة مال" },
            { en: "The team never scored anyway", ar: "الفريق لا يسجّل أصلاً" },
            { en: "She loved football", ar: "تحب كرة القدم" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Duchess",
        titleAr: "الدوقة",
        lines: [
          {
            en: "That night, Amy, Jack and Pete sat in Pete's van with the lights off.",
            ar: "تلك الليلة جلست إيمي وجاك وبيت في شاحنة بيت الصغيرة والأضواء مطفأة.",
          },
          {
            en: "At midnight, something big and pink came through the fence.",
            ar: "في منتصف الليل، جاء شيء كبير ووردي عبر السياج.",
          },
          {
            en: "It put its nose in the grass and began to dig, very happily.",
            ar: "وضع أنفه في العشب وبدأ يحفر بسعادة كبيرة.",
          },
          {
            who: "Jack",
            en: "It's a pig. Who keeps an animal like that here?",
            ar: "إنها خنزيرة. من يربّي حيواناً كهذا هنا؟",
          },
          {
            en: "Nobody spoke for a long time. Pete looked at his hands.",
            ar: "لم يتكلم أحد وقتاً طويلاً. نظر بيت إلى يديه.",
          },
          {
            who: "Pete",
            en: "That's Duchess. She's mine. I told her about the field, and I think she was curious.",
            ar: "هذه الدوقة. إنها لي. حدثتها عن الملعب، وأظن أنها كانت فضولية.",
          },
        ],
        question: {
          en: "Who was Duchess?",
          ar: "من كانت الدوقة؟",
          options: [
            { en: "Pete's neighbor", ar: "جارة بيت" },
            { en: "The wife of a farmer", ar: "زوجة مزارع" },
            { en: "An animal that Pete owned", ar: "حيوان يملكه بيت" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "The Whole Village",
        titleAr: "القرية كلها",
        lines: [
          {
            en: "At five in the morning, Amy knocked on every door on her post route.",
            ar: "في الخامسة صباحاً طرقت إيمي كل باب في طريق بريدها.",
          },
          {
            who: "Amy",
            en: "I bring your letters every day. Today I need you to bring me some earth.",
            ar: "أنا أحضر لكم رسائلكم كل يوم. واليوم أحتاج أن تحضروا لي بعض التراب.",
          },
          {
            en: "They came in pajamas and rain boots, with buckets and spoons.",
            ar: "جاؤوا بملابس النوم وأحذية المطر، ومعهم دلاء وملاعق.",
          },
          {
            en: "The dentist filled eleven holes. He said it was a normal day for him.",
            ar: "ملأ طبيب الأسنان إحدى عشرة حفرة. قال إنه يوم عادي بالنسبة له.",
          },
          {
            who: "Tilly",
            en: "Last week we had one fan. Today there are a hundred and six.",
            ar: "الأسبوع الماضي كان عندنا مشجّع واحد. واليوم هناك مئة وستة.",
          },
          {
            en: "At two o'clock, the field was ready. It looked like a bad haircut, but it was flat.",
            ar: "في الثانية كان الملعب جاهزاً. بدا كقصّة شعر سيئة، لكنه كان مستوياً.",
            pause: { after: "It looked like a bad haircut," },
          },
        ],
        question: {
          en: "Who filled eleven holes?",
          ar: "من ملأ إحدى عشرة حفرة؟",
          options: [
            { en: "The dentist", ar: "طبيب الأسنان" },
            { en: "The lawyer", ar: "المحامي" },
            { en: "Ms. Blake", ar: "الآنسة بليك" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "So Close",
        titleAr: "قريب جداً",
        lines: [
          {
            en: "That afternoon they lost again, but only three to nothing.",
            ar: "بعد ظهر ذلك اليوم خسروا مرة أخرى، لكن بثلاثة لصفر فقط.",
          },
          {
            en: "In the last minute, Kyle looked first, then ran. He shot, and the ball hit the post.",
            ar: "في الدقيقة الأخيرة نظر كايل أولاً ثم ركض. سدّد، فأصابت الكرة القائم.",
          },
          {
            en: "A hundred people shouted at the same time, and then they all held their heads.",
            ar: "صرخ مئة شخص في وقت واحد، ثم أمسكوا رؤوسهم جميعاً.",
          },
          {
            who: "Kyle",
            en: "Ten centimeters. I'm so sorry, everybody.",
            ar: "عشرة سنتيمترات. أنا آسف جداً يا جماعة.",
          },
          {
            who: "Jack",
            en: "Don't be sorry. Next Saturday it goes in.",
            ar: "لا تتأسف. يوم السبت القادم ستدخل.",
          },
          {
            en: "But on Monday morning, Amy found a bag on her doorstep. Kyle's shirt was inside.",
            ar: "لكن صباح الاثنين وجدت إيمي كيساً أمام بابها. كان قميص كايل في داخله.",
          },
        ],
        question: {
          en: "What happened to Kyle's shot?",
          ar: "ماذا حدث لتسديدة كايل؟",
          options: [
            { en: "The goalkeeper caught it", ar: "أمسكها الحارس" },
            { en: "It hit the post", ar: "أصابت القائم" },
            { en: "It broke a window", ar: "كسرت نافذة" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What changed in the village that day?",
      ar: "ما الذي تغيّر في القرية ذلك اليوم؟",
      options: [
        { en: "People started to care about the team", ar: "بدأ الناس يهتمون بالفريق" },
        { en: "The supermarket opened its doors", ar: "فتح السوبرماركت أبوابه" },
        { en: "The team won for the first time", ar: "فاز الفريق لأول مرة" },
      ],
      answer: 0,
    },
    words: [
      { word: "pig", sentence: "It's a ___.", hintAr: "خنزير." },
      {
        word: "dig",
        sentence: "It put its nose in the grass and began to ___, very happily.",
        hintAr: "يحفر.",
      },
      { word: "dentist", sentence: "The ___ filled eleven holes.", hintAr: "طبيب أسنان." },
      { word: "earth", sentence: "Today I need you to bring me some ___.", hintAr: "تراب." },
      { word: "flat", sentence: "It looked like a bad haircut, but it was ___.", hintAr: "مستوٍ." },
    ],
  },
  {
    slug: "kyles-shirt",
    order: 34,
    level: "A2",
    tone: "serious",
    icon: "briefcase",
    title: "Kyle's Shirt",
    titleAr: "قميص كايل",
    summary: "The best player in Dunby has a secret, a blue uniform and a very good reason.",
    summaryAr: "عند أفضل لاعب في دنبي سرّ وزيّ عمل أزرق وسبب وجيه جداً.",
    cast: {
      Amy: "ash",
      Kyle: "russ",
      Jack: "calm-male",
      Pete: "david",
      Tilly: "zara",
      "Ms. Blake": "autumn",
    },
    sections: [
      {
        title: "The Small Kitchen",
        titleAr: "المطبخ الصغير",
        lines: [
          {
            en: "Amy and Jack went to Kyle's house. Four small boys were running around the table.",
            ar: "ذهبت إيمي وجاك إلى بيت كايل. كان أربعة أولاد صغار يركضون حول الطاولة.",
          },
          {
            en: "Kyle was cooking pasta in a blue uniform. The uniform had the name of the supermarket on it.",
            ar: "كان كايل يطبخ المعكرونة بزيّ عمل أزرق. كان اسم السوبرماركت مكتوباً عليه.",
          },
          { who: "Amy", en: "Oh, Kyle. You work for them?", ar: "أوه يا كايل. أنت تعمل عندهم؟" },
          {
            who: "Kyle",
            en: "They have a shop in Harford. They called me on Sunday.",
            ar: "عندهم متجر في هارفورد. اتصلوا بي يوم الأحد.",
          },
          {
            who: "Kyle",
            en: "It's a real job, with real money. But my shift is every Saturday.",
            ar: "إنه عمل حقيقي بمال حقيقي. لكن ورديتي كل يوم سبت.",
          },
          {
            en: "He couldn't look at Jack. The pasta boiled over, and nobody moved.",
            ar: "لم يستطع النظر إلى جاك. فاضت المعكرونة ولم يتحرك أحد.",
          },
        ],
        question: {
          en: "What was Kyle wearing in the kitchen?",
          ar: "ماذا كان كايل يلبس في المطبخ؟",
          options: [
            { en: "His football shirt", ar: "قميص كرة القدم" },
            { en: "A black suit", ar: "بدلة سوداء" },
            { en: "A supermarket uniform", ar: "زيّ عمل السوبرماركت" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "A Good Reason",
        titleAr: "سبب وجيه",
        lines: [
          {
            who: "Kyle",
            en: "My mom hurt her back last winter. She can't work, and the boys need shoes.",
            ar: "آذت أمي ظهرها الشتاء الماضي. لا تستطيع العمل، والأولاد يحتاجون إلى أحذية.",
          },
          {
            who: "Kyle",
            en: "I know what people will say. But you can't cook a goal for dinner.",
            ar: "أعرف ما سيقوله الناس. لكن لا يمكنك أن تطبخ هدفاً للعشاء.",
          },
          {
            en: "The smallest boy was asleep on a chair, with his head on Kyle's old ball.",
            ar: "كان أصغر الأولاد نائماً على كرسي، ورأسه على كرة كايل القديمة.",
          },
          {
            en: "Amy felt angry for a moment, and then she didn't. It was a good reason.",
            ar: "غضبت إيمي لحظة، ثم لم تعد غاضبة. كان سبباً وجيهاً.",
          },
          {
            who: "Jack",
            en: "You looked first, and then you ran. That's exactly what I told you to do.",
            ar: "نظرتَ أولاً ثم ركضت. هذا بالضبط ما طلبته منك.",
          },
          {
            en: "Jack put out his hand, and Kyle shook it for a long time.",
            ar: "مدّ جاك يده، فصافحها كايل طويلاً.",
          },
        ],
        question: {
          en: "Why did Kyle need the job?",
          ar: "لماذا كان كايل يحتاج إلى العمل؟",
          options: [
            { en: "His mother couldn't work", ar: "أمه لا تستطيع العمل" },
            { en: "He wanted a new car", ar: "أراد سيارة جديدة" },
            { en: "He was tired of football", ar: "تعب من كرة القدم" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "An Honest Question",
        titleAr: "سؤال صادق",
        lines: [
          {
            en: "On the way home, Amy met Ms. Blake at the bus stop.",
            ar: "في طريق العودة التقت إيمي بالآنسة بليك عند موقف الحافلات.",
          },
          {
            who: "Amy",
            en: "Did you give Kyle that job because he is our best player?",
            ar: "هل أعطيتِ كايل ذلك العمل لأنه أفضل لاعب عندنا؟",
          },
          {
            who: "Ms. Blake",
            en: "I gave it to him because he wrote me a very good letter. He plays football?",
            ar: "أعطيته إياه لأنه كتب لي رسالة جيدة جداً. هل يلعب كرة القدم؟",
          },
          {
            en: "Amy believed her, and that was the worst part. There was nobody to be angry with.",
            ar: "صدّقتها إيمي، وكان ذلك أسوأ ما في الأمر. لم يكن هناك أحد تغضب منه.",
          },
          {
            who: "Ms. Blake",
            en: "When I was little, our village lost its field too. Now there's a car park.",
            ar: "عندما كنتُ صغيرة خسرت قريتنا ملعبها أيضاً. والآن مكانه موقف سيارات.",
          },
          {
            en: "She looked sad for one second. Then her bus came.",
            ar: "بدت حزينة ثانية واحدة. ثم جاءت حافلتها.",
          },
        ],
        question: {
          en: "Why did Ms. Blake give Kyle the job?",
          ar: "لماذا أعطت الآنسة بليك العمل لكايل؟",
          options: [
            { en: "To hurt the team", ar: "لتؤذي الفريق" },
            { en: "Because of his good letter", ar: "بسبب رسالته الجيدة" },
            { en: "Because Pete asked her", ar: "لأن بيت طلب منها" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Ten",
        titleAr: "عشرة",
        lines: [
          {
            en: "At practice on Tuesday, there were ten players and one empty place.",
            ar: "في تدريب الثلاثاء كان هناك عشرة لاعبين ومكان فارغ واحد.",
          },
          { who: "Pete", en: "Can we play with ten?", ar: "هل يمكننا اللعب بعشرة؟" },
          {
            who: "Jack",
            en: "With eleven, we had a small chance. With ten, we have a nice walk in the rain.",
            ar: "بأحد عشر كانت لنا فرصة صغيرة. بعشرة، لنا نزهة جميلة تحت المطر.",
          },
          {
            en: "Tilly didn't say anything. She was reading a thick green rulebook from the library.",
            ar: "لم تقل تيلي شيئاً. كانت تقرأ كتاب قوانين أخضر سميكاً من المكتبة.",
          },
          {
            en: "Suddenly she stopped on page forty. She read it twice, and then she looked at Jack.",
            ar: "فجأة توقفت عند الصفحة الأربعين. قرأتها مرتين ثم نظرت إلى جاك.",
          },
          {
            who: "Tilly",
            en: "Number eleven can be anybody. Anybody who has a Dunby shirt.",
            ar: "يمكن أن يكون رقم أحد عشر أي شخص. أي شخص عنده قميص دنبي.",
          },
        ],
        question: {
          en: "What was Tilly reading?",
          ar: "ماذا كانت تيلي تقرأ؟",
          options: [
            { en: "A letter from Kyle", ar: "رسالة من كايل" },
            { en: "A newspaper from 1926", ar: "جريدة من عام 1926" },
            { en: "A book of football rules", ar: "كتاب قوانين كرة القدم" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "How did Jack feel about Kyle's choice?",
      ar: "ماذا كان شعور جاك تجاه اختيار كايل؟",
      options: [
        { en: "He was angry with him", ar: "كان غاضباً منه" },
        { en: "He understood him", ar: "تفهّمه" },
        { en: "He thought it was a joke", ar: "ظنّ أنها مزحة" },
      ],
      answer: 1,
    },
    words: [
      { word: "pasta", sentence: "Kyle was cooking ___ in a blue uniform.", hintAr: "معكرونة." },
      { word: "shift", sentence: "But my ___ is every Saturday.", hintAr: "وردية، نوبة عمل." },
      { word: "reason", sentence: "It was a good ___.", hintAr: "سبب." },
      {
        word: "rulebook",
        sentence: "She was reading a thick green ___ from the library.",
        hintAr: "كتاب القوانين.",
      },
      {
        word: "thick",
        sentence: "She was reading a ___ green rulebook from the library.",
        hintAr: "سميك.",
      },
    ],
  },
  {
    slug: "page-forty",
    order: 35,
    level: "A2",
    tone: "serious",
    icon: "book",
    title: "Page Forty",
    titleAr: "الصفحة الأربعون",
    summary:
      "Everybody in Dunby wants to be number eleven, except the one man who can play. Now he has to say why.",
    summaryAr:
      "الجميع في دنبي يريد أن يكون رقم أحد عشر، إلا الرجل الوحيد الذي يجيد اللعب. وعليه الآن أن يقول لماذا.",
    cast: { Amy: "ash", Pete: "david", Jack: "calm-male", Tilly: "zara" },
    sections: [
      {
        title: "Bad Ideas",
        titleAr: "أفكار سيئة",
        lines: [
          {
            en: "On Wednesday, the whole village tried to become number eleven.",
            ar: "يوم الأربعاء حاولت القرية كلها أن تصير رقم أحد عشر.",
          },
          {
            en: "The dentist ran for two minutes and then lay down on the grass.",
            ar: "ركض طبيب الأسنان دقيقتين ثم استلقى على العشب.",
          },
          {
            en: "Mrs. Potts was seventy-nine. She was quite fast, but she used her umbrella.",
            ar: "كانت السيدة بوتس في التاسعة والسبعين. كانت سريعة نوعاً ما، لكنها استعملت مظلتها.",
          },
          {
            who: "Pete",
            en: "What about Duchess? She's strong, and she knows the field.",
            ar: "ماذا عن الدوقة؟ إنها قوية وتعرف الملعب.",
          },
          {
            who: "Amy",
            en: "Pete, for the last time, the pig can't play.",
            ar: "بيت، للمرة الأخيرة، الخنزيرة لا تستطيع اللعب.",
          },
          {
            who: "Tilly",
            en: "The rulebook doesn't say no pigs. I checked.",
            ar: "كتاب القوانين لا يمنع الخنازير. لقد تأكدت.",
          },
        ],
        question: {
          en: "What did Mrs. Potts use in the game?",
          ar: "ماذا استعملت السيدة بوتس في اللعب؟",
          options: [
            { en: "Her handbag", ar: "حقيبة يدها" },
            { en: "Her umbrella", ar: "مظلتها" },
            { en: "A wooden chair", ar: "كرسياً خشبياً" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Old Shirt",
        titleAr: "القميص القديم",
        lines: [
          {
            en: "That evening, Tilly knocked on Jack's door. She had the green book under her arm.",
            ar: "ذلك المساء طرقت تيلي باب جاك. كان الكتاب الأخضر تحت ذراعها.",
          },
          {
            who: "Tilly",
            en: "Page forty. A coach can play if he once wore the shirt of the club.",
            ar: "الصفحة الأربعون. يمكن للمدرب أن يلعب إذا لبس قميص النادي يوماً ما.",
          },
          {
            en: "On the wall behind him there was a small shirt in a frame. It was a child's shirt, and it was from Dunby.",
            ar: "على الجدار خلفه كان قميص صغير في إطار. كان قميص طفل، وكان من دنبي.",
          },
          { en: "Jack closed the door halfway.", ar: "أغلق جاك الباب إلى نصفه." },
          {
            who: "Jack",
            en: "You are a clever girl, and the answer is no.",
            ar: "أنت فتاة ذكية، والجواب لا.",
          },
          {
            who: "Tilly",
            en: "You tell us not to be afraid of the ball. But you are the only one who never touches it.",
            ar: "أنت تقول لنا ألا نخاف من الكرة. لكنك الوحيد الذي لا يلمسها أبداً.",
          },
        ],
        question: {
          en: "What was in the frame on Jack's wall?",
          ar: "ماذا كان في الإطار على جدار جاك؟",
          options: [
            { en: "A child's Dunby shirt", ar: "قميص دنبي لطفل" },
            { en: "A photo of his mother", ar: "صورة لأمه" },
            { en: "A letter from the lawyer", ar: "رسالة من المحامي" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Penalty",
        titleAr: "ركلة الجزاء",
        lines: [
          {
            en: "He opened the door again. His voice was trembling.",
            ar: "فتح الباب مرة أخرى. كان صوته يرتجف.",
          },
          {
            who: "Jack",
            en: "Everybody thinks I'm ashamed because I missed. That's not the story.",
            ar: "الجميع يظن أنني أخجل لأنني أضعتها. ليست هذه هي القصة.",
          },
          {
            who: "Jack",
            en: "My mother was in the hospital that day. She told me, 'Go and play. I'll watch you on television.'",
            ar: "كانت أمي في المستشفى ذلك اليوم. قالت لي: «اذهب والعب. سأشاهدك في التلفاز».",
          },
          {
            who: "Jack",
            en: "I missed, and I stayed in the changing room and cried for an hour. I was too late to say goodbye.",
            ar: "أضعتها، وبقيتُ في غرفة الملابس أبكي ساعة كاملة. وتأخرتُ فلم أودّعها.",
          },
          {
            en: "Tilly sat down next to him on the step. For once, she had no numbers.",
            ar: "جلست تيلي بجانبه على الدرجة. ولأول مرة لم تكن عندها أرقام.",
          },
          {
            who: "Tilly",
            en: "She washed the shirts here for years. I think she would like us to keep the field.",
            ar: "غسلت القمصان هنا سنوات طويلة. أظن أنها كانت ستحب أن يبقى لنا الملعب.",
          },
        ],
        question: {
          en: "Where was Jack's mother on the day of the big game?",
          ar: "أين كانت أم جاك يوم المباراة الكبيرة؟",
          options: [
            { en: "In the stadium", ar: "في الملعب" },
            { en: "At the field in Dunby", ar: "في ملعب دنبي" },
            { en: "In hospital", ar: "في المستشفى" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Last Saturday",
        titleAr: "السبت الأخير",
        lines: [
          {
            en: "He didn't come to practice on Thursday, and he didn't come on Friday.",
            ar: "لم يأتِ إلى التدريب يوم الخميس، ولم يأتِ يوم الجمعة.",
          },
          {
            en: "On Saturday it rained like the end of the world. Three hundred people stood around the field.",
            ar: "يوم السبت أمطرت كأنها نهاية العالم. وقف ثلاثمئة شخص حول الملعب.",
          },
          {
            en: "The other team was Harford, the best in the league. They looked warm, tall and very dry.",
            ar: "كان الفريق الآخر هارفورد، الأفضل في الدوري. بدوا دافئين وطوالاً وجافّين جداً.",
          },
          {
            en: "Amy counted her players. Ten. She looked up at the hill. It was empty.",
            ar: "عدّت إيمي لاعبيها. عشرة. نظرت إلى التلّ. كان خالياً.",
            pause: { after: "Amy counted her players. Ten." },
          },
          {
            who: "Amy",
            en: "For the first time in three years, he isn't there.",
            ar: "لأول مرة منذ ثلاث سنوات، ليس هناك.",
          },
        ],
        question: {
          en: "How many people came to watch the last game?",
          ar: "كم شخصاً جاء ليشاهد المباراة الأخيرة؟",
          options: [
            { en: "Three hundred", ar: "ثلاثمئة" },
            { en: "A hundred and six", ar: "مئة وستة" },
            { en: "Only one", ar: "واحد فقط" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What was Jack really sorry about?",
      ar: "على ماذا كان جاك نادماً حقاً؟",
      options: [
        { en: "He lost a lot of money", ar: "خسر مالاً كثيراً" },
        { en: "He didn't say goodbye to his mother", ar: "لم يودّع أمه" },
        { en: "He never won a big game", ar: "لم يفز بمباراة كبيرة قط" },
      ],
      answer: 1,
    },
    words: [
      { word: "clever", sentence: "You are a ___ girl, and the answer is no.", hintAr: "ذكي." },
      { word: "halfway", sentence: "Jack closed the door ___.", hintAr: "إلى النصف." },
      { word: "trembling", sentence: "His voice was ___.", hintAr: "يرتجف." },
      { word: "television", sentence: "I'll watch you on ___.", hintAr: "تلفاز." },
      {
        word: "league",
        sentence: "The other team was Harford, the best in the ___.",
        hintAr: "الدوري.",
      },
    ],
  },
  {
    slug: "one-goal",
    order: 36,
    level: "A2",
    tone: "inspiring",
    icon: "heart",
    title: "One Goal",
    titleAr: "هدف واحد",
    summary:
      "Ninety minutes, ten players and a lot of rain. Dunby needs one goal. The last episode.",
    summaryAr: "تسعون دقيقة وعشرة لاعبين ومطر كثير. دنبي يحتاج إلى هدف واحد. الحلقة الأخيرة.",
    cast: {
      Amy: "ash",
      Tilly: "zara",
      Jack: "calm-male",
      Pete: "david",
      Kyle: "russ",
      "Ms. Blake": "autumn",
    },
    sections: [
      {
        title: "Nine to Nothing",
        titleAr: "تسعة لصفر",
        lines: [
          {
            en: "After eighty minutes, Harford had nine goals. Dunby had zero, and Pete had mud in both ears.",
            ar: "بعد ثمانين دقيقة كان عند هارفورد تسعة أهداف. وعند دنبي صفر، وفي أذني بيت طين.",
          },
          {
            who: "Tilly",
            en: "Ten minutes left. That's six hundred seconds.",
            ar: "بقيت عشر دقائق. هذه ستمئة ثانية.",
          },
          {
            en: "Then the crowd went quiet. A man in a long coat was walking across the car park.",
            ar: "ثم صمت الجمهور. كان رجل بمعطف طويل يعبر موقف السيارات.",
            pause: { after: "Then the crowd went quiet." },
          },
          {
            en: "Jack took off the coat. Under it was a Dunby shirt, and it was much too small.",
            ar: "خلع جاك المعطف. كان تحته قميص دنبي، وكان أصغر منه بكثير.",
          },
          {
            who: "Jack",
            en: "I'm sorry I'm late. I went to see my mother first. I took her some flowers.",
            ar: "آسف على التأخير. ذهبتُ لزيارة أمي أولاً. أخذتُ لها زهوراً.",
          },
          {
            who: "Amy",
            en: "You broke your own rule, Mr. Mercer. Now get on that field!",
            ar: "لقد كسرتَ قاعدتك يا سيد ميرسر. والآن انزل إلى الملعب!",
          },
        ],
        question: {
          en: "Why was Jack late for the game?",
          ar: "لماذا تأخر جاك عن المباراة؟",
          options: [
            { en: "He lost his shirt", ar: "أضاع قميصه" },
            { en: "His car broke down", ar: "تعطلت سيارته" },
            { en: "He took flowers to his mother", ar: "أخذ زهوراً لأمه" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Last Ten Minutes",
        titleAr: "الدقائق العشر الأخيرة",
        lines: [
          {
            en: "For eight minutes, Jack didn't run. He walked, he looked, and he pointed at the spaces.",
            ar: "ثماني دقائق لم يركض جاك. مشى ونظر وأشار إلى المساحات.",
          },
          {
            en: "Then number four, who was afraid of the ball, kicked it as hard as he could.",
            ar: "ثم رقم أربعة، الذي كان يخاف من الكرة، ركلها بكل قوته.",
          },
          {
            en: "Jack ran through three players like they were chairs. The fourth one pushed him into the mud.",
            ar: "مرّ جاك بين ثلاثة لاعبين كأنهم كراسي. والرابع دفعه في الطين.",
          },
          {
            en: "The whistle blew. Penalty! And there was only one minute left.",
            ar: "انطلقت الصافرة. ركلة جزاء! ولم تبقَ إلا دقيقة واحدة.",
            pause: { after: "The whistle blew." },
          },
          {
            who: "Pete",
            en: "Jack, you don't have to do it. I'll kick it. I'll break my foot, but I'll kick it.",
            ar: "جاك، لستَ مضطراً. أنا سأركلها. سأكسر قدمي، لكنني سأركلها.",
          },
          { who: "Jack", en: "No. This one is mine.", ar: "لا. هذه لي." },
        ],
        question: {
          en: "Who kicked the ball to Jack?",
          ar: "من ركل الكرة إلى جاك؟",
          options: [
            { en: "Pete the goalkeeper", ar: "الحارس بيت" },
            { en: "The player who was afraid of the ball", ar: "اللاعب الذي كان يخاف من الكرة" },
            { en: "A player from Harford", ar: "لاعب من هارفورد" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Off the Post",
        titleAr: "من القائم",
        lines: [
          {
            en: "Jack put the ball down. Three hundred people stopped breathing. Pete ran up the field to watch.",
            ar: "وضع جاك الكرة. توقف ثلاثمئة شخص عن التنفس. ركض بيت إلى الأمام ليشاهد.",
          },
          {
            en: "He ran, he kicked, and the ball hit the post with a terrible sound.",
            ar: "ركض وركل، فأصابت الكرة القائم بصوت رهيب.",
          },
          {
            en: "Nobody moved. It was the same story, for the second time.",
            ar: "لم يتحرك أحد. كانت القصة نفسها للمرة الثانية.",
            pause: { after: "Nobody moved." },
          },
          {
            en: "But the ball came back fast, and Pete was there, slipping in the mud with his eyes closed.",
            ar: "لكن الكرة عادت بسرعة، وكان بيت هناك ينزلق في الطين وعيناه مغمضتان.",
          },
          {
            en: "It bounced off his big wet back and rolled, very slowly, over the line.",
            ar: "ارتدّت عن ظهره الكبير المبلل وتدحرجت ببطء شديد فوق الخط.",
          },
          {
            who: "Amy",
            en: "Goal! Pete! Pete, open your eyes! You scored!",
            ar: "هدف! بيت! افتح عينيك! لقد سجّلت!",
          },
        ],
        question: {
          en: "What part of Pete's body did the ball hit?",
          ar: "أي جزء من جسم بيت أصابته الكرة؟",
          options: [
            { en: "His back", ar: "ظهره" },
            { en: "His nose", ar: "أنفه" },
            { en: "His foot", ar: "قدمه" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "The Winners",
        titleAr: "الفائزون",
        lines: [
          {
            en: "Dunby lost nine to one, and the village roared like it was the World Cup.",
            ar: "خسر دنبي تسعة لواحد، وهتفت القرية كأنها كأس العالم.",
          },
          {
            en: "The Harford players didn't understand. They won, and nobody was looking at them.",
            ar: "لم يفهم لاعبو هارفورد. لقد فازوا، ولم يكن أحد ينظر إليهم.",
          },
          {
            who: "Kyle",
            en: "I saw it on my break! I shouted so loud that I dropped forty eggs!",
            ar: "رأيته في استراحتي! صرختُ بصوت عالٍ حتى أسقطتُ أربعين بيضة!",
          },
          {
            who: "Ms. Blake",
            en: "I'll write to the company. We can build in Harford. A village needs a field.",
            ar: "سأكتب إلى الشركة. يمكننا أن نبني في هارفورد. القرية تحتاج إلى ملعب.",
          },
          {
            en: "Jack was sitting in the mud, laughing and crying. Tilly sat next to him and opened her notebook.",
            ar: "كان جاك جالساً في الطين يضحك ويبكي. جلست تيلي بجانبه وفتحت دفترها.",
          },
          {
            who: "Tilly",
            en: "Twenty-two games, twenty-two losses, one goal. Best year ever.",
            ar: "اثنتان وعشرون مباراة، اثنتان وعشرون خسارة، هدف واحد. أفضل سنة على الإطلاق.",
          },
        ],
        question: {
          en: "Why did the Harford players feel strange?",
          ar: "لماذا شعر لاعبو هارفورد بالغرابة؟",
          options: [
            { en: "They lost the game", ar: "خسروا المباراة" },
            { en: "The game had no end", ar: "لم تنتهِ المباراة" },
            { en: "They won, but nobody cared", ar: "فازوا لكن لم يهتم أحد" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What saved the field in the end?",
      ar: "ما الذي أنقذ الملعب في النهاية؟",
      options: [
        { en: "A lucky goal from the goalkeeper", ar: "هدف محظوظ من حارس المرمى" },
        { en: "A big win against Harford", ar: "فوز كبير على هارفورد" },
        { en: "A new paper from the lawyer", ar: "ورقة جديدة من المحامي" },
      ],
      answer: 0,
    },
    words: [
      { word: "mud", sentence: "The fourth one pushed him into the ___.", hintAr: "طين." },
      { word: "pushed", sentence: "The fourth one ___ him into the mud.", hintAr: "دفع." },
      {
        word: "bounced",
        sentence: "It ___ off his big wet back and rolled, very slowly, over the line.",
        hintAr: "ارتدّ.",
      },
      {
        word: "slipping",
        sentence: "Pete was there, ___ in the mud with his eyes closed.",
        hintAr: "ينزلق.",
      },
      {
        word: "roared",
        sentence: "The village ___ like it was the World Cup.",
        hintAr: "هتف بصوت عالٍ، زأر.",
      },
    ],
  },
];

export const GOAL_EXAMS: Record<string, PassageExamSeed> = {
  "zero-goals": [
    q(
      "How old was Tilly?",
      "كم كان عمر تيلي؟",
      2,
      ["Nineteen", "تسعة عشر عاماً"],
      ["Fifty-two", "اثنان وخمسون عاماً"],
      ["Eleven", "أحد عشر عاماً"],
    ),
    tf("The team won one game this year.", "فاز الفريق بمباراة واحدة هذه السنة.", false),
    q(
      "What did the big company want to build?",
      "ماذا أرادت الشركة الكبيرة أن تبني؟",
      0,
      ["A supermarket", "سوبرماركت"],
      ["A hospital", "مستشفى"],
      ["A new stadium", "ملعباً جديداً"],
    ),
    tf(
      "Amy brought letters to people in the village.",
      "كانت إيمي توصل الرسائل إلى أهل القرية.",
      true,
    ),
    q(
      "How did the old coach leave the team?",
      "كيف ترك المدرب القديم الفريق؟",
      1,
      ["He shouted at Pete", "صرخ على بيت"],
      ["He sent a message", "أرسل رسالة"],
      ["He wrote to the lawyer", "كتب إلى المحامي"],
    ),
  ],
  "the-man-who-missed": [
    q(
      "What did Amy bring the man on her first visit?",
      "ماذا أحضرت إيمي للرجل في زيارتها الأولى؟",
      0,
      ["A cup of tea", "كوب شاي"],
      ["A team shirt", "قميص الفريق"],
      ["A sandwich", "شطيرة"],
    ),
    tf(
      "Jack Mercer once scored forty goals in a year.",
      "سجّل جاك ميرسر ذات مرة أربعين هدفاً في سنة.",
      true,
    ),
    q(
      "Where did Tilly find Jack's picture?",
      "أين وجدت تيلي صورة جاك؟",
      2,
      ["In a newspaper", "في جريدة"],
      ["On the internet", "على الإنترنت"],
      ["On an old football card", "على بطاقة كرة قدم قديمة"],
    ),
    tf("Jack was happy when Amy said his name.", "فرح جاك عندما قالت إيمي اسمه.", false),
    q(
      "What was somebody putting on the grass?",
      "ماذا كان أحدهم يضع على العشب؟",
      1,
      ["Flowers", "زهوراً"],
      ["Chairs", "كراسي"],
      ["Shoes", "أحذية"],
    ),
  ],
  "eleven-chairs": [
    q(
      "What did Jack never want to do?",
      "ما الذي لم يرد جاك فعله أبداً؟",
      1,
      ["Come on time", "أن يأتي في الموعد"],
      ["Touch the ball", "أن يلمس الكرة"],
      ["Speak to Tilly", "أن يتكلم مع تيلي"],
    ),
    tf("Number four said sorry to a chair.", "اعتذر رقم أربعة لكرسي.", true),
    q(
      "How many brothers did Kyle have?",
      "كم أخاً كان عند كايل؟",
      2,
      ["Nine", "تسعة"],
      ["Eleven", "أحد عشر"],
      ["Four", "أربعة"],
    ),
    tf("The team practiced only once that week.", "تدرّب الفريق مرة واحدة فقط ذلك الأسبوع.", false),
    q(
      "How did Amy travel on Friday morning?",
      "كيف تنقّلت إيمي صباح الجمعة؟",
      0,
      ["By bike", "بالدراجة"],
      ["By car", "بالسيارة"],
      ["On foot", "سيراً على الأقدام"],
    ),
  ],
  "thirty-holes": [
    q(
      "What did Ms. Blake's shoes look like?",
      "كيف بدا حذاء الآنسة بليك؟",
      2,
      ["Old and brown", "قديماً وبنياً"],
      ["Very muddy", "موحلاً جداً"],
      ["Very clean", "نظيفاً جداً"],
    ),
    tf("They waited for the animal in Pete's van.", "انتظروا الحيوان في شاحنة بيت.", true),
    q(
      "What time did Amy knock on the doors?",
      "في أي ساعة طرقت إيمي الأبواب؟",
      0,
      ["At five in the morning", "في الخامسة صباحاً"],
      ["At midnight", "في منتصف الليل"],
      ["At two in the afternoon", "في الثانية بعد الظهر"],
    ),
    tf("Only a few people came to help.", "جاء قليل من الناس فقط للمساعدة.", false),
    q(
      "What was inside the bag on Monday?",
      "ماذا كان داخل الكيس يوم الاثنين؟",
      1,
      ["Some earth", "بعض التراب"],
      ["Kyle's shirt", "قميص كايل"],
      ["An old letter", "رسالة قديمة"],
    ),
  ],
  "kyles-shirt": [
    q(
      "What was Kyle cooking?",
      "ماذا كان كايل يطبخ؟",
      1,
      ["Soup", "حساءً"],
      ["Pasta", "معكرونة"],
      ["Eggs", "بيضاً"],
    ),
    tf("Kyle's mother hurt her back.", "آذت أم كايل ظهرها.", true),
    q(
      "What is in the place of Ms. Blake's old village field now?",
      "ماذا يوجد الآن مكان ملعب قرية الآنسة بليك القديم؟",
      2,
      ["A school", "مدرسة"],
      ["A farm", "مزرعة"],
      ["A car park", "موقف سيارات"],
    ),
    tf(
      "Jack was sure they could win with ten players.",
      "كان جاك واثقاً أنهم يستطيعون الفوز بعشرة لاعبين.",
      false,
    ),
    q(
      "What can number eleven be, says Tilly?",
      "من يمكن أن يكون رقم أحد عشر، كما تقول تيلي؟",
      0,
      ["Anybody with a Dunby shirt", "أي شخص عنده قميص دنبي"],
      ["Only a man from Dunby", "رجل من دنبي فقط"],
      ["Only a professional player", "لاعب محترف فقط"],
    ),
  ],
  "page-forty": [
    q(
      "What did the dentist do after two minutes?",
      "ماذا فعل طبيب الأسنان بعد دقيقتين؟",
      2,
      ["He scored a goal", "سجّل هدفاً"],
      ["He went to work", "ذهب إلى العمل"],
      ["He lay down on the grass", "استلقى على العشب"],
    ),
    tf(
      "The rulebook says that pigs can't play.",
      "يقول كتاب القوانين إن الخنازير لا تستطيع اللعب.",
      false,
    ),
    q(
      "What does page forty say?",
      "ماذا تقول الصفحة الأربعون؟",
      0,
      ["Some coaches can play", "بعض المدربين يمكنهم اللعب"],
      ["Ten players are enough", "عشرة لاعبين يكفون"],
      ["A game can stop for rain", "يمكن إيقاف المباراة بسبب المطر"],
    ),
    tf("Jack missed the practice on Thursday.", "غاب جاك عن تدريب الخميس.", true),
    q(
      "What was the weather like on the last Saturday?",
      "كيف كان الطقس يوم السبت الأخير؟",
      1,
      ["It was sunny", "كان مشمساً"],
      ["It rained a lot", "أمطرت كثيراً"],
      ["It was snowing", "كانت تثلج"],
    ),
  ],
  "one-goal": [
    q(
      "How many goals did Harford score?",
      "كم هدفاً سجّل هارفورد؟",
      0,
      ["Nine", "تسعة"],
      ["Eleven", "أحد عشر"],
      ["Six", "ستة"],
    ),
    tf("Jack's old shirt was too big for him.", "كان قميص جاك القديم كبيراً عليه.", false),
    q(
      "What did Kyle drop?",
      "ماذا أسقط كايل؟",
      1,
      ["His phone", "هاتفه"],
      ["Forty eggs", "أربعين بيضة"],
      ["A box of shoes", "صندوق أحذية"],
    ),
    tf("Ms. Blake decided to help the village.", "قررت الآنسة بليك أن تساعد القرية.", true),
    q(
      "Where was Jack sitting at the end?",
      "أين كان جاك جالساً في النهاية؟",
      2,
      ["On the hill", "على التلّ"],
      ["On a chair", "على كرسي"],
      ["In the mud", "في الطين"],
    ),
  ],
};
