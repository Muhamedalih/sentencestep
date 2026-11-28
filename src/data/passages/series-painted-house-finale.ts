import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed, PassageVoiceAlias } from "@/data/passages/types";

/**
 * "The Painted House", episodes 2-7: who has been painting at night, whose house it really is, and
 * the season's ending. Episode 1 and what the series is are in series-painted-house.ts. A line here is
 * [speaker ("" for the narrator), English, Arabic]; a question's options are [English, Arabic].
 */

type Line = [who: string, en: string, ar: string];
type Option = [en: string, ar: string];

interface Part {
  title: string;
  titleAr: string;
  lines: Line[];
  question: { en: string; ar: string; options: Option[]; answer: number; evidence: number };
}

interface Episode {
  number: number;
  slug: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  parts: Part[];
  closing: { en: string; ar: string; options: Option[]; answer: number };
  words: string[];
  next: Option;
}

const EPISODES: Episode[] = [
  {
    number: 2,
    slug: "a-red-bicycle",
    title: "A Red Bicycle",
    titleAr: "دراجة حمراء",
    summary: "The next night, something new is waiting by the door of the painted house.",
    summaryAr: "في الليلة التالية ينتظر شيء جديد عند باب البيت المرسوم.",
    parts: [
      {
        title: "The Next Morning",
        titleAr: "في الصباح التالي",
        lines: [
          [
            "",
            "In the morning, Nina showed Mr. Hayes the yellow window.",
            "في الصباح أرت نينا السيد هيز النافذة الصفراء.",
          ],
          [
            "",
            "He looked at it for a very long time. He did not look surprised.",
            "نظر إليها وقتاً طويلاً جداً. ولم يبدُ عليه أي استغراب.",
          ],
          [
            "Mr. Hayes",
            "You had a long night. Go home and sleep.",
            "كانت ليلتك طويلة. اذهبي إلى البيت ونامي.",
          ],
          [
            "Nina",
            "Sir, somebody painted on your most famous painting!",
            "سيدي، أحدهم رسم على أشهر لوحة عندك!",
          ],
          ["Mr. Hayes", "Did you tell anyone about this?", "هل أخبرتِ أحداً بهذا؟"],
          ["Nina", "Only my friend Owen.", "صديقي أوين فقط."],
          [
            "Mr. Hayes",
            "Then please ask your friend to forget it.",
            "إذن اطلبي من صديقك أن ينساه، من فضلك.",
          ],
        ],
        question: {
          en: "What did Mr. Hayes tell Nina to do first?",
          ar: "ماذا طلب السيد هيز من نينا أولاً؟",
          options: [
            ["To call the police", "أن تتصل بالشرطة"],
            ["To go home and sleep", "أن تذهب إلى البيت وتنام"],
            ["To clean the painting", "أن تنظف اللوحة"],
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Name on the Card",
        titleAr: "الاسم على البطاقة",
        lines: [
          [
            "",
            "That evening, Nina read the little card next to the painting.",
            "في ذلك المساء قرأت نينا البطاقة الصغيرة بجانب اللوحة.",
          ],
          [
            "",
            "It said: The House by the Sea, by Victor Lane, 1968.",
            "كان مكتوباً عليها: «البيت على البحر»، فيكتور لين، 1968.",
          ],
          [
            "Owen",
            "I looked him up. Victor Lane died thirty years ago.",
            "بحثت عنه. فيكتور لين مات قبل ثلاثين سنة.",
          ],
          ["Nina", "So he is not the one with the wet paint.", "إذن ليس هو صاحب الصبغ الرطب."],
          ["Owen", "Unless he is a very hard-working ghost.", "إلا إذا كان شبحاً مجتهداً جداً."],
          [
            "Nina",
            "Ghosts don't need to turn off cameras, Owen.",
            "الأشباح لا تحتاج إلى إطفاء الكاميرات يا أوين.",
          ],
          [
            "",
            "That was true. Somebody needed a secret code to turn them off.",
            "وكان هذا صحيحاً. إطفاؤها يحتاج إلى رمز سري.",
          ],
        ],
        question: {
          en: "Who is Victor Lane?",
          ar: "من هو فيكتور لين؟",
          options: [
            ["The painter on the card", "الرسّام المذكور على البطاقة"],
            ["The new guard", "الحارس الجديد"],
            ["Owen's teacher", "أستاذ أوين"],
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "A Loud Bell",
        titleAr: "جرس عالٍ",
        lines: [
          [
            "",
            "June was on her bench again. Nina sat down next to her.",
            "كانت جون على مقعدها من جديد. جلست نينا بجانبها.",
          ],
          ["Nina", "What do you like most about this house?", "ما أكثر شيء تحبينه في هذا البيت؟"],
          [
            "June",
            "The door. A girl could leave her bicycle there.",
            "الباب. يمكن لفتاة أن تترك دراجتها هناك.",
          ],
          ["Nina", "There is no bicycle in the painting.", "لا توجد دراجة في اللوحة."],
          ["June", "No. Not yet.", "لا. ليس بعد."],
          [
            "June",
            "I think it would be red, with a very loud bell.",
            "أظن أنها ستكون حمراء، ولها جرس عالٍ جداً.",
          ],
          [
            "",
            "June smiled, picked up her bag and left before closing time.",
            "ابتسمت جون وحملت حقيبتها وغادرت قبل وقت الإغلاق.",
          ],
        ],
        question: {
          en: "What did June talk about?",
          ar: "عن ماذا تحدثت جون؟",
          options: [
            ["A boat", "قارب"],
            ["A garden", "حديقة"],
            ["A bicycle", "دراجة"],
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Two O'Clock Again",
        titleAr: "الثانية مرة أخرى",
        lines: [
          [
            "",
            "At two o'clock, the cameras went black again.",
            "في الساعة الثانية اسودّت الكاميرات مرة أخرى.",
          ],
          [
            "",
            "Nina ran, but the room was far away. She was too late.",
            "ركضت نينا، لكن القاعة كانت بعيدة. وصلت متأخرة.",
          ],
          [
            "",
            "By the door of the white house, there was a red bicycle.",
            "عند باب البيت الأبيض كانت هناك دراجة حمراء.",
          ],
          [
            "",
            "In the morning, Mr. Hayes saw it. He closed the door of the room.",
            "في الصباح رآها السيد هيز. فأغلق باب القاعة.",
          ],
          ["Mr. Hayes", "No police. No friends. No questions.", "لا شرطة. ولا أصدقاء. ولا أسئلة."],
          [
            "Mr. Hayes",
            "If you talk about this, you will lose your job.",
            "إن تكلمتِ في هذا فستخسرين عملك.",
          ],
          [
            "",
            "Nina nodded. But tonight, she was not going to be late.",
            "أومأت نينا. لكنها قررت ألّا تتأخر هذه الليلة.",
          ],
        ],
        question: {
          en: "What appeared in the painting this time?",
          ar: "ماذا ظهر في اللوحة هذه المرة؟",
          options: [
            ["A red bicycle", "دراجة حمراء"],
            ["A second window", "نافذة ثانية"],
            ["A black dog", "كلب أسود"],
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why was Mr. Hayes's answer strange?",
      ar: "ما الغريب في تصرّف السيد هيز؟",
      options: [
        ["He did not want any help or police", "لم يرد أي مساعدة ولا شرطة"],
        ["He painted the bicycle in front of Nina", "رسم الدراجة أمام نينا"],
        ["He asked Owen to be the new guard", "طلب من أوين أن يصير الحارس الجديد"],
      ],
      answer: 0,
    },
    words: ["sleep", "unless", "code", "ghost", "nodded"],
    next: ["Who comes into the museum at two o'clock?", "من يدخل المتحف في الساعة الثانية؟"],
  },
  {
    number: 3,
    slug: "blue-fingers",
    title: "Blue Fingers",
    titleAr: "أصابع زرقاء",
    summary: "Nina hides in the dark and waits for two o'clock.",
    summaryAr: "تختبئ نينا في الظلام وتنتظر الساعة الثانية.",
    parts: [
      {
        title: "Behind the Curtain",
        titleAr: "خلف الستارة",
        lines: [
          [
            "",
            "At half past one, Nina hid behind a long curtain.",
            "في الواحدة والنصف اختبأت نينا خلف ستارة طويلة.",
          ],
          [
            "",
            "She could see the bench, the painting and the side door.",
            "كان بإمكانها أن ترى المقعد واللوحة والباب الجانبي.",
          ],
          [
            "Owen",
            "Are you really behind a curtain? Like a cat?",
            "هل أنتِ حقاً خلف ستارة؟ مثل قطة؟",
          ],
          ["Nina", "Be quiet, Owen. I'm going to turn off my phone.", "اسكت يا أوين. سأطفئ هاتفي."],
          [
            "Owen",
            "Wait! If it's a ghost, take a picture for me.",
            "انتظري! إن كان شبحاً فالتقطي لي صورة.",
          ],
          [
            "",
            "She put the phone away. Her heart was beating very fast.",
            "أبعدت الهاتف. وكان قلبها يخفق بسرعة كبيرة.",
          ],
        ],
        question: {
          en: "Where did Nina hide?",
          ar: "أين اختبأت نينا؟",
          options: [
            ["Under the bench", "تحت المقعد"],
            ["Behind a curtain", "خلف ستارة"],
            ["In the office", "في المكتب"],
          ],
          answer: 1,
          evidence: 0,
        },
      },
      {
        title: "The Side Door",
        titleAr: "الباب الجانبي",
        lines: [
          [
            "",
            "At two o'clock, the little red light on the camera went out.",
            "في الثانية انطفأ الضوء الأحمر الصغير في الكاميرا.",
          ],
          [
            "",
            "Then the side door opened. Nobody broke it. It was not locked.",
            "ثم انفتح الباب الجانبي. لم يكسره أحد. لم يكن مقفلاً.",
          ],
          [
            "",
            "Small steps came across the floor, very slowly.",
            "عبرت خطوات صغيرة أرض القاعة، ببطء شديد.",
          ],
          [
            "",
            "Somebody put a little wooden box on the bench.",
            "وضع أحدهم صندوقاً خشبياً صغيراً على المقعد.",
          ],
          [
            "",
            "It was June. In her hand there was a thin brush.",
            "كانت جون. وفي يدها فرشاة رفيعة.",
          ],
          [
            "",
            "Her fingers were blue, exactly like the sea in the painting.",
            "كانت أصابعها زرقاء، تماماً كلون البحر في اللوحة.",
          ],
        ],
        question: {
          en: "Who came through the side door?",
          ar: "من دخل من الباب الجانبي؟",
          options: [
            ["Mr. Hayes", "السيد هيز"],
            ["Owen", "أوين"],
            ["June", "جون"],
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Stop!",
        titleAr: "توقفي!",
        lines: [
          ["Nina", "Stop! Please put the brush down.", "توقفي! ضعي الفرشاة من فضلك."],
          ["", "June did not jump. She did not even turn around.", "لم تفزع جون. ولم تلتفت حتى."],
          [
            "June",
            "One minute, dear. This chimney needs smoke.",
            "دقيقة واحدة يا عزيزتي. هذه المدخنة تحتاج إلى دخان.",
          ],
          [
            "Nina",
            "That painting is worth more than this building!",
            "هذه اللوحة أغلى من المبنى كله!",
          ],
          ["June", "I know. Isn't that funny?", "أعرف. أليس هذا مضحكاً؟"],
          [
            "",
            "She painted a soft grey line above the roof. It was perfect.",
            "رسمت خطاً رمادياً ناعماً فوق السطح. وكان متقناً.",
          ],
          [
            "",
            "Nina was a guard, but she could not stop watching.",
            "كانت نينا حارسة، لكنها لم تستطع التوقف عن المشاهدة.",
          ],
        ],
        question: {
          en: "What did June want to paint?",
          ar: "ماذا أرادت جون أن ترسم؟",
          options: [
            ["Smoke from the chimney", "دخاناً من المدخنة"],
            ["A new door", "باباً جديداً"],
            ["Her own name", "اسمها"],
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Not a Thief",
        titleAr: "لست لصّة",
        lines: [
          ["Nina", "I have to call the police. It's my job.", "عليّ أن أتصل بالشرطة. هذا عملي."],
          ["June", "Of course you do. Did I take anything?", "طبعاً عليكِ. هل أخذتُ شيئاً؟"],
          ["Nina", "No. But you are changing a famous painting.", "لا. لكنكِ تغيّرين لوحة مشهورة."],
          ["June", "I am not changing it. I am finishing it.", "أنا لا أغيّرها. أنا أكمّلها."],
          [
            "",
            "Nina looked at the phone in her hand. She did not press the button.",
            "نظرت نينا إلى الهاتف في يدها. ولم تضغط الزر.",
          ],
          [
            "Nina",
            "You can't finish another person's painting.",
            "لا يمكنكِ أن تكمّلي لوحة شخص آخر.",
          ],
          ["June", "No, dear. You can't.", "لا يا عزيزتي. لا يمكن."],
        ],
        question: {
          en: "What does June say she is doing?",
          ar: "ماذا تقول جون إنها تفعل؟",
          options: [
            ["Cleaning the painting", "تنظف اللوحة"],
            ["Finishing the painting", "تكمّل اللوحة"],
            ["Selling the painting", "تبيع اللوحة"],
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What did Nina learn this night?",
      ar: "ماذا عرفت نينا في هذه الليلة؟",
      options: [
        ["The cameras are simply old and broken", "الكاميرات قديمة ومعطلة فقط"],
        ["Owen has been painting as a joke", "أوين كان يرسم على سبيل المزاح"],
        [
          "The quiet woman on the bench is the night painter",
          "المرأة الهادئة على المقعد هي رسّامة الليل",
        ],
      ],
      answer: 2,
    },
    words: ["steps", "building", "brush", "chimney", "smoke"],
    next: ["Why does June paint on a famous picture?", "لماذا ترسم جون على لوحة مشهورة؟"],
  },
  {
    number: 4,
    slug: "the-girl-who-painted-the-sea",
    title: "The Girl Who Painted the Sea",
    titleAr: "الفتاة التي رسمت البحر",
    summary: "June tells a story that is fifty-eight years old.",
    summaryAr: "تحكي جون قصة عمرها ثمانٍ وخمسون سنة.",
    parts: [
      {
        title: "Coffee at Three",
        titleAr: "قهوة في الثالثة",
        lines: [
          [
            "",
            "They sat on the bench, and Nina gave June some coffee.",
            "جلستا على المقعد، وأعطت نينا جون بعض القهوة.",
          ],
          ["Nina", "Tell me why. Why this picture?", "أخبريني لماذا. لماذا هذه اللوحة بالذات؟"],
          ["June", "Because it is mine. I painted this house.", "لأنها لي. أنا رسمت هذا البيت."],
          ["Nina", "The card says Victor Lane.", "البطاقة تقول فيكتور لين."],
          ["June", "Cards believe everything they are told.", "البطاقات تصدّق كل ما يقال لها."],
          ["June", "I was twenty. He was my teacher.", "كنت في العشرين. وكان هو أستاذي."],
        ],
        question: {
          en: "Who was Victor Lane to June?",
          ar: "ماذا كان فيكتور لين بالنسبة إلى جون؟",
          options: [
            ["Her father", "والدها"],
            ["Her teacher", "أستاذها"],
            ["Her husband", "زوجها"],
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "A Room with No Heat",
        titleAr: "غرفة بلا تدفئة",
        lines: [
          [
            "June",
            "I had no home that winter. I slept in his studio.",
            "لم يكن لي بيت ذلك الشتاء. كنت أنام في مرسمه.",
          ],
          [
            "June",
            "I swept the floor, and he gave me old paint.",
            "كنت أكنس الأرض، وكان يعطيني الصبغ القديم.",
          ],
          [
            "June",
            "So I painted the house that I wanted to have.",
            "فرسمت البيت الذي كنت أتمنى أن يكون لي.",
          ],
          ["Nina", "Why are the windows dark?", "ولماذا النوافذ مظلمة؟"],
          [
            "June",
            "Nobody was waiting for me in any house. I could not paint a light.",
            "لم يكن أحد ينتظرني في أي بيت. لم أستطع أن أرسم ضوءاً.",
          ],
          [
            "",
            "Nina did not know what to say. She looked at the yellow window.",
            "لم تعرف نينا ماذا تقول. ونظرت إلى النافذة الصفراء.",
          ],
        ],
        question: {
          en: "Why did June paint the windows dark?",
          ar: "لماذا رسمت جون النوافذ مظلمة؟",
          options: [
            ["She had no yellow paint", "لم يكن عندها صبغ أصفر"],
            ["Her teacher told her to", "أستاذها طلب منها ذلك"],
            ["Nobody was waiting for her anywhere", "لم يكن أحد ينتظرها في أي مكان"],
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "His Name",
        titleAr: "اسمه هو",
        lines: [
          [
            "June",
            "In spring, a rich man saw it and wanted to buy it.",
            "في الربيع رآها رجل غني وأراد شراءها.",
          ],
          [
            "June",
            "He asked who painted it. Victor said, I did.",
            "سأل من رسمها. فقال فيكتور: أنا.",
          ],
          [
            "June",
            "Then he wrote his name in the corner while I watched.",
            "ثم كتب اسمه في الزاوية وأنا أنظر.",
          ],
          ["Nina", "And you said nothing?", "ولم تقولي شيئاً؟"],
          [
            "June",
            "I shouted. They laughed. A girl who sweeps floors?",
            "صرختُ. فضحكوا. فتاة تكنس الأرض؟",
          ],
          [
            "June",
            "So I took my bag and left that city forever. Or so I thought.",
            "فأخذت حقيبتي وتركت تلك المدينة إلى الأبد. أو هكذا ظننت.",
          ],
        ],
        question: {
          en: "What did Victor do?",
          ar: "ماذا فعل فيكتور؟",
          options: [
            ["He wrote his own name on her painting", "كتب اسمه على لوحتها"],
            ["He burned her painting", "أحرق لوحتها"],
            ["He gave her the money", "أعطاها المال"],
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Seventy-Eight",
        titleAr: "ثمانٍ وسبعون",
        lines: [
          [
            "June",
            "I am seventy-eight now. I have very little time for being angry.",
            "أنا في الثامنة والسبعين الآن. ولم يبقَ لي وقت كثير للغضب.",
          ],
          [
            "June",
            "I only wanted to switch on the lights before I go.",
            "أردت فقط أن أضيء الأنوار قبل أن أرحل.",
          ],
          ["Nina", "Can you prove that it's yours?", "هل تستطيعين أن تثبتي أنها لك؟"],
          [
            "June",
            "He took my drawings. I have nothing but what I remember.",
            "أخذ رسوماتي. لا أملك شيئاً غير ما أتذكره.",
          ],
          [
            "",
            "Suddenly they heard a noise in the office upstairs.",
            "فجأة سمعتا صوتاً في المكتب فوق.",
          ],
          ["", "Somebody else was in the museum.", "كان في المتحف شخص آخر."],
        ],
        question: {
          en: "What does June have to prove her story?",
          ar: "ماذا تملك جون لإثبات قصتها؟",
          options: [
            ["Only what she remembers", "ما تتذكره فقط"],
            ["All her old drawings", "كل رسوماتها القديمة"],
            ["A letter from Victor", "رسالة من فيكتور"],
          ],
          answer: 0,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why did June come back after so many years?",
      ar: "لماذا عادت جون بعد كل هذه السنين؟",
      options: [
        ["To get Victor's money", "لتأخذ مال فيكتور"],
        ["To light the windows of her own painting", "لتضيء نوافذ لوحتها"],
        ["To work as a night guard", "لتعمل حارسة ليلية"],
      ],
      answer: 1,
    },
    words: ["studio", "swept", "corner", "prove", "drawings"],
    next: ["Where can June's proof be?", "أين يمكن أن يكون دليل جون؟"],
  },
  {
    number: 5,
    slug: "before-friday",
    title: "Before Friday",
    titleAr: "قبل يوم الجمعة",
    summary: "On Friday the painting will be cleaned, and every new colour will disappear.",
    summaryAr: "يوم الجمعة ستُنظَّف اللوحة، وسيختفي كل لون جديد.",
    parts: [
      {
        title: "The Letter on the Door",
        titleAr: "الورقة على الباب",
        lines: [
          [
            "",
            "The next day, there was a notice on the door of the room.",
            "في اليوم التالي كان على باب القاعة إعلان.",
          ],
          [
            "",
            "It said: Closed. The painting will be cleaned on Friday.",
            "كان مكتوباً فيه: مغلق. ستُنظَّف اللوحة يوم الجمعة.",
          ],
          [
            "Nina",
            "If they clean it, the new paint will disappear.",
            "إذا نظفوها فسيختفي الصبغ الجديد.",
          ],
          [
            "Owen",
            "That's good, isn't it? Problem finished.",
            "هذا جيد، أليس كذلك؟ انتهت المشكلة.",
          ],
          [
            "Nina",
            "It's her light, Owen. They're going to switch it off.",
            "إنه ضوؤها يا أوين. سيطفئونه.",
          ],
          [
            "",
            "Owen was quiet for a moment. Then he said he would help.",
            "سكت أوين لحظة. ثم قال إنه سيساعد.",
          ],
        ],
        question: {
          en: "What will happen on Friday?",
          ar: "ماذا سيحدث يوم الجمعة؟",
          options: [
            ["The museum will be sold", "سيباع المتحف"],
            ["The painting will be cleaned", "ستنظَّف اللوحة"],
            ["June will get a prize", "ستحصل جون على جائزة"],
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Library",
        titleAr: "المكتبة العامة",
        lines: [
          [
            "",
            "Owen and Nina spent the whole afternoon in the city library.",
            "أمضى أوين ونينا العصر كله في مكتبة المدينة.",
          ],
          ["", "They opened old newspapers and art books.", "فتحا صحفاً قديمة وكتباً عن الفن."],
          [
            "Owen",
            "Look. Victor never painted the sea before 1968.",
            "انظري. فيكتور لم يرسم البحر قط قبل 1968.",
          ],
          ["Nina", "And after that year?", "وبعد تلك السنة؟"],
          [
            "Owen",
            "Never again. Only fruit. Hundreds of apples.",
            "ولا مرة. فواكه فقط. مئات التفاحات.",
          ],
          ["Nina", "It's strange, but it isn't proof.", "هذا غريب، لكنه ليس دليلاً."],
        ],
        question: {
          en: "What did Victor paint after 1968?",
          ar: "ماذا رسم فيكتور بعد 1968؟",
          options: [
            ["Only fruit", "فواكه فقط"],
            ["Only the sea", "البحر فقط"],
            ["Only houses", "بيوتاً فقط"],
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Under the Blue",
        titleAr: "تحت الأزرق",
        lines: [
          [
            "",
            "That night, June held a cup of tea and closed her eyes.",
            "في تلك الليلة أمسكت جون كوب شاي وأغمضت عينيها.",
          ],
          [
            "June",
            "I remember the smell of the paint. It was very cold.",
            "أتذكر رائحة الصبغ. كان الجو بارداً جداً.",
          ],
          ["June", "I was afraid that someone would take my house.", "كنت أخاف أن يأخذ أحد بيتي."],
          [
            "",
            "Then she opened her eyes, and the cup almost fell.",
            "ثم فتحت عينيها، وكاد الكوب يسقط.",
          ],
          [
            "June",
            "I wrote my name under the sea, before the blue.",
            "كتبت اسمي تحت البحر، قبل اللون الأزرق.",
          ],
          ["Nina", "Under the paint? Is it still there?", "تحت الصبغ؟ وهل ما زال هناك؟"],
          [
            "June",
            "Paint covers things, dear. It doesn't eat them.",
            "الصبغ يغطي الأشياء يا عزيزتي. لا يأكلها.",
          ],
        ],
        question: {
          en: "Where did June write her name?",
          ar: "أين كتبت جون اسمها؟",
          options: [
            ["On the back of the bench", "على ظهر المقعد"],
            ["Under the sea in the painting", "تحت البحر في اللوحة"],
            ["On the postcard", "على البطاقة البريدية"],
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "A Machine",
        titleAr: "جهاز",
        lines: [
          [
            "Owen",
            "A hospital can see inside people. Can someone see inside paint?",
            "المستشفى يرى داخل الناس. هل يستطيع أحد أن يرى داخل الصبغ؟",
          ],
          [
            "",
            "Yes. A scientist at the university had a special machine.",
            "نعم. كانت عند عالمة في الجامعة آلة خاصة.",
          ],
          [
            "",
            "Her name was Dr. Price, and she could come on Friday morning.",
            "اسمها الدكتورة برايس، وكان بإمكانها أن تأتي صباح الجمعة.",
          ],
          [
            "",
            "But she needed permission from the director of the museum.",
            "لكنها كانت تحتاج إلى إذن من مدير المتحف.",
          ],
          ["Owen", "So we need Mr. Hayes to say yes.", "إذن نحتاج أن يوافق السيد هيز."],
          ["Nina", "Mr. Hayes says no to chairs.", "السيد هيز يقول «لا» حتى للكراسي."],
        ],
        question: {
          en: "What does Dr. Price need?",
          ar: "ماذا تحتاج الدكتورة برايس؟",
          options: [
            ["Money from June", "مالاً من جون"],
            ["Permission from the director", "إذناً من المدير"],
            ["A new machine", "آلة جديدة"],
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What could save June's story?",
      ar: "ما الذي يمكن أن ينقذ قصة جون؟",
      options: [
        ["A name hidden under the paint", "اسم مخفي تحت الصبغ"],
        ["A picture of an apple", "صورة تفاحة"],
        ["A new card from the shop", "بطاقة جديدة من المحل"],
      ],
      answer: 0,
    },
    words: ["notice", "disappear", "smell", "scientist", "permission"],
    next: ["What is under the blue paint?", "ماذا يوجد تحت الصبغ الأزرق؟"],
  },
  {
    number: 6,
    slug: "fifteen-black-minutes",
    title: "Fifteen Black Minutes",
    titleAr: "خمس عشرة دقيقة من الظلام",
    summary:
      "The machine looks under the sea, and Nina learns who has been turning off the cameras.",
    summaryAr: "تنظر الآلة تحت البحر، وتعرف نينا من كان يطفئ الكاميرات.",
    parts: [
      {
        title: "He Said Yes",
        titleAr: "لقد وافق",
        lines: [
          [
            "",
            "Nina was ready to fight. She had a long speech in her head.",
            "كانت نينا مستعدة للمعركة. وفي رأسها خطاب طويل.",
          ],
          [
            "Nina",
            "Sir, I know you said no questions, but...",
            "سيدي، أعرف أنك قلت لا أسئلة، لكن...",
          ],
          [
            "Mr. Hayes",
            "Friday at eight. Tell your scientist to be on time.",
            "الجمعة في الثامنة. قولي لعالمتكم أن تأتي في الموعد.",
          ],
          ["Nina", "You're saying yes?", "هل توافق؟"],
          ["Mr. Hayes", "I'm saying eight o'clock.", "أقول: الساعة الثامنة."],
          ["", "He signed the paper. His hand was shaking.", "وقّع الورقة. وكانت يده ترتجف."],
        ],
        question: {
          en: "What did Mr. Hayes do?",
          ar: "ماذا فعل السيد هيز؟",
          options: [
            ["He said no", "رفض"],
            ["He gave permission", "أعطى الإذن"],
            ["He called the police", "اتصل بالشرطة"],
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Machine",
        titleAr: "الآلة",
        lines: [
          [
            "",
            "Dr. Price moved her machine slowly across the painted sea.",
            "حرّكت الدكتورة برايس آلتها ببطء فوق البحر المرسوم.",
          ],
          [
            "Dr. Price",
            "I can see old lines. A boat that somebody removed.",
            "أرى خطوطاً قديمة. قارباً أزاله أحدهم.",
          ],
          ["Dr. Price", "Wait. There are letters here.", "انتظروا. هنا حروف."],
          ["", "A grey picture appeared on her screen.", "ظهرت على شاشتها صورة رمادية."],
          [
            "",
            "It was her name: June Ellis. And the year, 1968.",
            "كان اسمها: جون إيليس. ومعه السنة: 1968.",
          ],
          [
            "",
            "June did not cry. She only held Nina's arm very hard.",
            "لم تبكِ جون. أمسكت فقط بذراع نينا بقوة.",
          ],
        ],
        question: {
          en: "What did the machine find?",
          ar: "ماذا وجدت الآلة؟",
          options: [
            ["Victor's second name", "اسم فيكتور مرة ثانية"],
            ["A map of the museum", "خريطة للمتحف"],
            ["June's name and the year", "اسم جون والسنة"],
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Code",
        titleAr: "الرمز",
        lines: [
          [
            "",
            "That afternoon, Nina checked the camera book in the office.",
            "عصر ذلك اليوم فحصت نينا سجل الكاميرات في المكتب.",
          ],
          [
            "",
            "Every night at two, somebody used the same code.",
            "كل ليلة في الثانية كان أحدهم يستعمل الرمز نفسه.",
          ],
          [
            "",
            "It was not a thief's code. It was the director's.",
            "لم يكن رمز لص. كان رمز المدير.",
          ],
          ["Nina", "It was you. You turned off the cameras.", "كان أنت. أنت من أطفأ الكاميرات."],
          [
            "Mr. Hayes",
            "And I left the side door open. For six months.",
            "وتركت الباب الجانبي مفتوحاً. ستة أشهر.",
          ],
          [
            "Nina",
            "But you told me not to talk! You were so angry!",
            "لكنك منعتني من الكلام! كنت غاضباً جداً!",
          ],
          [
            "Mr. Hayes",
            "I was not angry, Nina. I was frightened.",
            "لم أكن غاضباً يا نينا. كنت خائفاً.",
          ],
        ],
        question: {
          en: "Who turned off the cameras?",
          ar: "من كان يطفئ الكاميرات؟",
          options: [
            ["Mr. Hayes", "السيد هيز"],
            ["June", "جون"],
            ["Dr. Price", "الدكتورة برايس"],
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "My Grandfather",
        titleAr: "جدي",
        lines: [
          ["Mr. Hayes", "Victor Lane was my grandfather.", "فيكتور لين كان جدي."],
          [
            "",
            "He took a small black diary out of his desk.",
            "أخرج من مكتبه دفتر يوميات أسود صغيراً.",
          ],
          [
            "",
            "On the last page, there was one shaky line: The house is not mine.",
            "في الصفحة الأخيرة سطر مرتعش واحد: «البيت ليس لي».",
          ],
          [
            "Mr. Hayes",
            "I could not say it. He taught me to love art.",
            "لم أستطع أن أقولها. هو الذي علمني أن أحب الفن.",
          ],
          [
            "Mr. Hayes",
            "Then I saw her on the bench, and I opened the door.",
            "ثم رأيتها على المقعد، ففتحت لها الباب.",
          ],
          [
            "Nina",
            "Opening a door is not enough, sir. Her name is still not on the wall.",
            "فتح الباب لا يكفي يا سيدي. اسمها ما زال غير موجود على الحائط.",
          ],
        ],
        question: {
          en: "What was written in the diary?",
          ar: "ماذا كان مكتوباً في دفتر اليوميات؟",
          options: [
            ["The house is not mine", "البيت ليس لي"],
            ["Never open the door", "لا تفتح الباب أبداً"],
            ["Sell the house quickly", "بع البيت بسرعة"],
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "Why did Mr. Hayes help June in secret?",
      ar: "لماذا ساعد السيد هيز جون سراً؟",
      options: [
        ["June paid him every night", "كانت جون تدفع له كل ليلة"],
        ["He wanted to sell the painting twice", "أراد أن يبيع اللوحة مرتين"],
        ["He knew the truth but was afraid to say it", "كان يعرف الحقيقة لكنه خاف أن يقولها"],
      ],
      answer: 2,
    },
    words: ["speech", "screen", "shaking", "frightened", "diary"],
    next: ["What will Mr. Hayes do in front of everyone?", "ماذا سيفعل السيد هيز أمام الجميع؟"],
  },
  {
    number: 7,
    slug: "somebody-is-home",
    title: "Somebody Is Home",
    titleAr: "في البيت أحد",
    summary: "The museum opens its doors, and one man has to choose. The last episode.",
    summaryAr: "يفتح المتحف أبوابه، وعلى رجل واحد أن يختار. الحلقة الأخيرة.",
    parts: [
      {
        title: "Saturday",
        titleAr: "السبت",
        lines: [
          [
            "",
            "On Saturday, the little museum was full of people.",
            "يوم السبت امتلأ المتحف الصغير بالناس.",
          ],
          [
            "",
            "There were reporters, students and Nina's mom with her postcard.",
            "جاء صحفيون وطلاب، وأم نينا ومعها بطاقتها البريدية.",
          ],
          [
            "",
            "June sat on her bench in a blue dress. Nobody looked at her.",
            "جلست جون على مقعدها بفستان أزرق. ولم ينظر إليها أحد.",
          ],
          [
            "",
            "Mr. Hayes stood next to the painting with a paper in his hand.",
            "وقف السيد هيز بجانب اللوحة وفي يده ورقة.",
          ],
          [
            "",
            "He looked at the paper. Then he put it in his pocket.",
            "نظر إلى الورقة. ثم وضعها في جيبه.",
          ],
          ["Owen", "Is that good or bad?", "هل هذا جيد أم سيئ؟"],
        ],
        question: {
          en: "Where did June sit?",
          ar: "أين جلست جون؟",
          options: [
            ["On her bench", "على مقعدها"],
            ["In the office", "في المكتب"],
            ["Outside the museum", "خارج المتحف"],
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Truth",
        titleAr: "الحقيقة",
        lines: [
          ["Mr. Hayes", "Today I am going to tell the truth.", "اليوم سأقول الحقيقة."],
          ["Mr. Hayes", "My grandfather did not paint this house.", "جدي لم يرسم هذا البيت."],
          [
            "Mr. Hayes",
            "A girl of twenty painted it, and he took it from her.",
            "رسمته فتاة في العشرين، وهو أخذه منها.",
          ],
          ["", "The room became completely silent.", "ساد القاعة صمت تام."],
          ["Mr. Hayes", "She is here. June, will you stand up?", "إنها هنا. جون، هل تقفين؟"],
          [
            "",
            "June stood. One person started to clap, and then everybody did.",
            "وقفت جون. بدأ شخص بالتصفيق، ثم صفق الجميع.",
          ],
        ],
        question: {
          en: "What did Mr. Hayes say?",
          ar: "ماذا قال السيد هيز؟",
          options: [
            ["The painting is lost", "اللوحة ضاعت"],
            ["His grandfather did not paint the house", "جده لم يرسم البيت"],
            ["The museum is closing", "المتحف سيغلق"],
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Last Window",
        titleAr: "النافذة الأخيرة",
        lines: [
          [
            "",
            "A new card went up on the wall: June Ellis, 1968.",
            "عُلّقت على الحائط بطاقة جديدة: جون إيليس، 1968.",
          ],
          [
            "Mr. Hayes",
            "The painting is not finished. Would you like to finish it?",
            "اللوحة لم تكتمل. هل تحبين أن تكمليها؟",
          ],
          ["June", "In the daytime? With the cameras on?", "في النهار؟ والكاميرات شغالة؟"],
          [
            "",
            "This time she did not hurry. She painted every window yellow.",
            "هذه المرة لم تستعجل. لوّنت كل النوافذ بالأصفر.",
          ],
          [
            "",
            "In the last window she painted a small person with a flashlight.",
            "وفي النافذة الأخيرة رسمت شخصاً صغيراً يحمل مصباحاً.",
          ],
          ["Nina", "Is that... me?", "هل هذه... أنا؟"],
          [
            "June",
            "You waited for me at two o'clock. Nobody ever waited before.",
            "انتظرتِني في الساعة الثانية. لم ينتظرني أحد من قبل.",
          ],
        ],
        question: {
          en: "Who is in the last window?",
          ar: "من في النافذة الأخيرة؟",
          options: [
            ["Victor Lane", "فيكتور لين"],
            ["Nina's mom", "أم نينا"],
            ["Nina with her flashlight", "نينا ومعها مصباحها"],
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Home",
        titleAr: "البيت",
        lines: [
          [
            "",
            "That night, Nina walked past the painting at two o'clock.",
            "في تلك الليلة مرّت نينا باللوحة في الساعة الثانية.",
          ],
          [
            "",
            "The cameras were working. The side door was locked.",
            "كانت الكاميرات تعمل. والباب الجانبي مقفلاً.",
          ],
          [
            "",
            "The house by the sea was bright from the roof to the door.",
            "وكان البيت على البحر مضيئاً من سطحه إلى بابه.",
          ],
          ["Owen", "So? Are you scared yet?", "ها؟ هل بدأتِ تخافين؟"],
          ["Nina", "No. Somebody left the lights on for me.", "لا. أحدهم ترك لي الأنوار مضاءة."],
        ],
        question: {
          en: "How does the house look at the end?",
          ar: "كيف يبدو البيت في النهاية؟",
          options: [
            ["Dark and empty", "مظلماً وخالياً"],
            ["Full of light", "مليئاً بالضوء"],
            ["Covered with a cloth", "مغطى بقماش"],
          ],
          answer: 1,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What changed for June at the end?",
      ar: "ما الذي تغيّر بالنسبة إلى جون في النهاية؟",
      options: [
        ["She became the director of the museum", "صارت مديرة المتحف"],
        [
          "Her name is on her painting, and someone waited for her",
          "صار اسمها على لوحتها، ووجدت من ينتظرها",
        ],
        ["She moved into Victor's house", "انتقلت إلى بيت فيكتور"],
      ],
      answer: 1,
    },
    words: ["reporters", "students", "silent", "daytime", "bright"],
    next: [
      "The house has its lights. Thank you for reading.",
      "أضاء البيت أنواره. شكراً لأنك قرأت.",
    ],
  },
];

const VOICES: Record<string, PassageVoiceAlias> = {
  Nina: "ash",
  "Mr. Hayes": "calm-male",
  June: "autumn",
  Owen: "russ",
  "Dr. Price": "zara",
};

const LOOKS: Record<number, Pick<PassageSeed, "tone" | "icon">> = {
  2: { tone: "serious", icon: "map" },
  3: { tone: "serious", icon: "camera" },
  4: { tone: "serious", icon: "heart" },
  5: { tone: "funny", icon: "book" },
  6: { tone: "serious", icon: "camera" },
  7: { tone: "inspiring", icon: "sun" },
};

/** The Arabic hint of every key word. */
const HINTS: Record<string, string> = {
  sleep: "ينام.",
  unless: "إلا إذا.",
  code: "رمز سري.",
  ghost: "شبح.",
  nodded: "أومأ برأسه موافقاً.",
  steps: "خطوات.",
  building: "مبنى.",
  brush: "فرشاة.",
  chimney: "مدخنة.",
  smoke: "دخان.",
  studio: "مرسم.",
  swept: "كنس.",
  corner: "زاوية.",
  prove: "يثبت.",
  drawings: "رسومات.",
  notice: "إعلان مكتوب.",
  disappear: "يختفي.",
  smell: "رائحة.",
  scientist: "عالم أو عالمة.",
  permission: "إذن.",
  speech: "خطاب.",
  screen: "شاشة.",
  shaking: "يرتجف.",
  frightened: "خائف.",
  diary: "دفتر يوميات.",
  reporters: "صحفيون.",
  students: "طلاب.",
  silent: "صامت.",
  daytime: "وقت النهار.",
  bright: "مضيء.",
};

const options = (list: readonly Option[]) => list.map(([en, ar]) => ({ en, ar }));

/** The line a key word is taken from, with the word replaced by the blank. */
function wordSeed(episode: Episode, word: string) {
  const whole = new RegExp(`\\b${word}\\b`, "i");
  const line = episode.parts.flatMap((part) => part.lines).find(([, en]) => whole.test(en));
  if (!line) throw new Error(`${episode.slug}: "${word}" is in no line`);
  return { word, sentence: line[1].replace(whole, "___"), hintAr: HINTS[word]! };
}

function seedOf(episode: Episode): PassageSeed {
  const speakers = new Set(
    episode.parts.flatMap((part) => part.lines.flatMap(([who]) => (who ? [who] : []))),
  );
  return {
    slug: episode.slug,
    order: 15 + episode.number,
    level: "A2",
    ...LOOKS[episode.number]!,
    title: episode.title,
    titleAr: episode.titleAr,
    summary: episode.summary,
    summaryAr: episode.summaryAr,
    cast: Object.fromEntries([...speakers].map((who) => [who, VOICES[who]!])),
    sections: episode.parts.map((part) => ({
      title: part.title,
      titleAr: part.titleAr,
      lines: part.lines.map(([who, en, ar]) => (who ? { who, en, ar } : { en, ar })),
      question: { ...part.question, options: options(part.question.options) },
    })),
    closing: { ...episode.closing, options: options(episode.closing.options) },
    words: episode.words.map((word) => wordSeed(episode, word)),
  };
}

export const PAINTED_HOUSE_FINALE: PassageSeed[] = EPISODES.map(seedOf);

export const PAINTED_HOUSE_FINALE_EXAMS: Record<string, PassageExamSeed> = {
  "a-red-bicycle": [
    q(
      "When did Nina show Mr. Hayes the window?",
      "متى أرت نينا السيد هيز النافذة؟",
      1,
      ["At night", "ليلاً"],
      ["In the morning", "في الصباح"],
      ["After a week", "بعد أسبوع"],
    ),
    tf("Mr. Hayes looked very surprised.", "بدا السيد هيز مستغرباً جداً.", false),
    q(
      "What did Victor Lane's card say?",
      "ماذا كتب على بطاقة اللوحة؟",
      0,
      ["The House by the Sea, 1968", "البيت على البحر، 1968"],
      ["The Red Door, 1990", "الباب الأحمر، 1990"],
      ["My Garden, 1950", "حديقتي، 1950"],
    ),
    q(
      "What does June like most about the house?",
      "ما أكثر ما تحبه جون في البيت؟",
      2,
      ["The roof", "السطح"],
      ["The sea", "البحر"],
      ["The door", "الباب"],
    ),
    tf("The cameras went black a second time.", "اسودّت الكاميرات مرة ثانية.", true),
  ],
  "blue-fingers": [
    q(
      "What time did Nina hide?",
      "في أي ساعة اختبأت نينا؟",
      0,
      ["At half past one", "الواحدة والنصف"],
      ["At midnight", "منتصف الليل"],
      ["At three", "الثالثة"],
    ),
    tf("The side door was broken.", "كان الباب الجانبي مكسوراً.", false),
    q(
      "What did June put on the bench?",
      "ماذا وضعت جون على المقعد؟",
      2,
      ["A bag of money", "كيس نقود"],
      ["A phone", "هاتفاً"],
      ["A little wooden box", "صندوقاً خشبياً صغيراً"],
    ),
    q(
      "What colour were June's fingers?",
      "ما لون أصابع جون؟",
      1,
      ["Red", "حمراء"],
      ["Blue", "زرقاء"],
      ["Yellow", "صفراء"],
    ),
    tf("Nina did not press the button on her phone.", "لم تضغط نينا الزر في هاتفها.", true),
  ],
  "the-girl-who-painted-the-sea": [
    q(
      "What did Nina give June?",
      "ماذا أعطت نينا لجون؟",
      2,
      ["A brush", "فرشاة"],
      ["Money", "نقوداً"],
      ["Coffee", "قهوة"],
    ),
    tf("June was twenty when she painted the house.", "كانت جون في العشرين حين رسمت البيت.", true),
    q(
      "Where did June sleep that winter?",
      "أين نامت جون ذلك الشتاء؟",
      0,
      ["In the studio", "في المرسم"],
      ["In a hotel", "في فندق"],
      ["With her mother", "عند أمها"],
    ),
    q(
      "Who wanted to buy the painting?",
      "من أراد شراء اللوحة؟",
      1,
      ["A museum guard", "حارس متحف"],
      ["A rich man", "رجل غني"],
      ["A young girl", "فتاة صغيرة"],
    ),
    tf("June still has all her old drawings.", "ما زالت جون تملك كل رسوماتها القديمة.", false),
  ],
  "before-friday": [
    q(
      "What was on the door of the room?",
      "ماذا كان على باب القاعة؟",
      0,
      ["A notice", "إعلان"],
      ["A drawing", "رسم"],
      ["A key", "مفتاح"],
    ),
    tf("Owen decided to help Nina.", "قرر أوين أن يساعد نينا.", true),
    q(
      "Where did Owen and Nina look for proof?",
      "أين بحث أوين ونينا عن دليل؟",
      2,
      ["In the museum office", "في مكتب المتحف"],
      ["At June's home", "في بيت جون"],
      ["In the city library", "في مكتبة المدينة"],
    ),
    tf(
      "Victor painted the sea many times after 1968.",
      "رسم فيكتور البحر مرات كثيرة بعد 1968.",
      false,
    ),
    q(
      "Who can see under the paint?",
      "من يستطيع أن يرى تحت الصبغ؟",
      1,
      ["A police officer", "شرطي"],
      ["A scientist with a machine", "عالمة معها آلة"],
      ["A newspaper", "صحيفة"],
    ),
  ],
  "fifteen-black-minutes": [
    q(
      "When could the scientist come?",
      "متى تأتي العالمة؟",
      1,
      ["On Sunday night", "ليلة الأحد"],
      ["On Friday at eight", "الجمعة في الثامنة"],
      ["Next year", "السنة القادمة"],
    ),
    tf("Mr. Hayes's hand was shaking.", "كانت يد السيد هيز ترتجف.", true),
    q(
      "What old thing did the machine also find?",
      "ما الشيء القديم الذي وجدته الآلة أيضاً؟",
      2,
      ["A dog", "كلباً"],
      ["A bicycle", "دراجة"],
      ["A boat", "قارباً"],
    ),
    q(
      "For how long did Mr. Hayes leave the door open?",
      "منذ كم والسيد هيز يترك الباب مفتوحاً؟",
      0,
      ["Six months", "ستة أشهر"],
      ["Two days", "يومين"],
      ["Ten years", "عشر سنوات"],
    ),
    tf("Victor Lane was Nina's grandfather.", "كان فيكتور لين جد نينا.", false),
  ],
  "somebody-is-home": [
    q(
      "Who came with a postcard?",
      "من جاء ومعه بطاقة بريدية؟",
      2,
      ["A reporter", "صحفي"],
      ["Owen", "أوين"],
      ["Nina's mom", "أم نينا"],
    ),
    tf("Mr. Hayes read everything from his paper.", "قرأ السيد هيز كل شيء من ورقته.", false),
    q(
      "What did people do when June stood?",
      "ماذا فعل الناس حين وقفت جون؟",
      0,
      ["They clapped", "صفقوا"],
      ["They left", "غادروا"],
      ["They laughed", "ضحكوا"],
    ),
    q(
      "What colour did June paint the windows?",
      "بأي لون لوّنت جون النوافذ؟",
      1,
      ["Blue", "أزرق"],
      ["Yellow", "أصفر"],
      ["Grey", "رمادي"],
    ),
    tf("That night the side door was locked.", "تلك الليلة كان الباب الجانبي مقفلاً.", true),
  ],
};
