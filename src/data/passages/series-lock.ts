import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The fourth series (permission passageSeries): "The Seventh Lock", seven B2 episodes in a millionaire
 * inventor's mansion, where the will leaves everything to whoever opens the seventh door of the vault, and
 * a locksmith nobody expected has to work out who in the house is lying. Each episode ends on a question the
 * next one answers (see src/lib/passages/series.ts). B2 by its words, not by long sentences: four options,
 * questions about implication and intention.
 */

export const LOCK_EPISODES: PassageSeed[] = [
  {
    slug: "whoever-opens-the-door",
    order: 12,
    level: "B2",
    tone: "serious",
    icon: "house",
    title: "Whoever Opens the Door",
    titleAr: "من يفتح الباب",
    summary:
      "A locksmith is invited to a millionaire's will. She has no idea why, and his family is not pleased.",
    summaryAr: "تُدعى صانعة أقفال إلى قراءة وصية مليونير. لا تعرف السبب، وعائلته ليست سعيدة بذلك.",
    cast: {
      Lily: "ash",
      Pemberton: "calm-male",
      Brandon: "russ",
      Claire: "zara",
      "Mr. Webb": "david",
    },
    sections: [
      {
        title: "A Letter on Cream Paper",
        titleAr: "رسالة على ورق فاخر",
        lines: [
          {
            en: "Lily Carter was a locksmith, which meant that strangers usually called her at midnight, furious, standing outside their own front doors.",
            ar: "كانت ليلي كارتر صانعة أقفال، وهذا يعني أن الغرباء كانوا يتصلون بها عادةً في منتصف الليل، غاضبين، واقفين خارج أبواب بيوتهم.",
          },
          {
            en: "So she was astonished when a letter arrived on heavy cream paper, delivered by hand, inviting her to the reading of a millionaire's will.",
            ar: "لذلك ذُهلت حين وصلتها رسالة على ورق سميك فاخر، سُلّمت باليد، تدعوها إلى قراءة وصية مليونير.",
          },
          {
            en: "The millionaire was Victor Hale, an eccentric inventor whose mansion stood alone on a cliff above the sea. Lily had met him exactly once.",
            ar: "كان المليونير فيكتور هيل، مخترعاً غريب الأطوار يقف قصره وحيداً على جرف فوق البحر. وكانت ليلي قد التقته مرة واحدة فقط.",
          },
          {
            who: "Lily",
            en: "There must be a mistake. I changed one lock for him two years ago. He didn't even leave a tip.",
            ar: "لا بد أن هناك خطأ. غيّرتُ له قفلاً واحداً قبل سنتين. ولم يترك لي حتى بقشيشاً.",
          },
          {
            en: "The butler who opened the mansion's door was a thin, silver-haired man who looked as though he had never laughed in his life.",
            ar: "كان كبير الخدم الذي فتح باب القصر رجلاً نحيلاً فضيّ الشعر، يبدو كأنه لم يضحك في حياته قط.",
          },
          {
            who: "Pemberton",
            en: "Miss Carter. You're expected. Please don't touch the doorknob; it bites.",
            ar: "الآنسة كارتر. نحن بانتظاركِ. أرجو ألّا تلمسي مقبض الباب؛ إنه يعضّ.",
          },
          {
            who: "Pemberton",
            en: "A joke, madam. Mr. Hale insisted that I make at least one a day.",
            ar: "إنها مزحة يا سيدتي. كان السيد هيل يُصرّ على أن أقول واحدة على الأقل كل يوم.",
          },
        ],
        question: {
          en: "Why was Lily so astonished by the letter?",
          ar: "لماذا ذُهلت ليلي إلى هذا الحد من الرسالة؟",
          options: [
            { en: "It had been sent to the wrong address", ar: "لأنها أُرسلت إلى عنوان خاطئ" },
            { en: "She hardly knew the man who had died", ar: "لأنها بالكاد تعرف الرجل الذي مات" },
            { en: "She had never been inside a mansion", ar: "لأنها لم تدخل قصراً من قبل" },
            { en: "It asked her to change every lock", ar: "لأنها طلبت منها تغيير كل الأقفال" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Family",
        titleAr: "العائلة",
        lines: [
          {
            en: "In the library, two people were already waiting, and neither of them seemed pleased that a third one had arrived.",
            ar: "في المكتبة كان شخصان ينتظران بالفعل، ولم يبدُ أيٌّ منهما سعيداً بوصول شخص ثالث.",
          },
          {
            en: "Brandon, Victor's nephew, was a fitness influencer with perfect teeth who filmed himself drinking a green smoothie while people offered their condolences.",
            ar: "براندون، ابن أخي فيكتور، كان مؤثراً في مجال اللياقة بأسنان مثالية، صوّر نفسه وهو يشرب عصيراً أخضر بينما كان الناس يقدّمون التعازي.",
          },
          {
            en: "Claire, Victor's niece, wore a black suit, typed constantly on her phone, and studied Lily as though she were a suspicious invoice.",
            ar: "أما كلير، ابنة أخيه، فكانت ترتدي بدلة سوداء، وتكتب على هاتفها بلا توقف، وتتفحّص ليلي كأنها فاتورة مشبوهة.",
          },
          {
            who: "Brandon",
            en: "Sorry, who are you? The caterer? Because the cheese situation is honestly tragic.",
            ar: "عذراً، من أنتِ؟ متعهّدة الطعام؟ لأن وضع الجبن مأساوي بصراحة.",
          },
          { who: "Lily", en: "I'm the locksmith.", ar: "أنا صانعة الأقفال." },
          {
            who: "Claire",
            en: "Of course you are. My uncle left money to his dentist, his gardener and a parrot. Why not a locksmith?",
            ar: "طبعاً أنتِ كذلك. عمي ترك مالاً لطبيب أسنانه، ولبستانيّه، ولببغاء. فلمَ لا يتركه لصانعة أقفال؟",
          },
          {
            who: "Brandon",
            en: "The parrot got more than me, by the way. I'm still processing that.",
            ar: "بالمناسبة، الببغاء حصل على أكثر مما حصلتُ عليه. ما زلتُ أحاول استيعاب ذلك.",
          },
        ],
        question: {
          en: "What does Claire's remark about the dentist and the parrot suggest about her uncle?",
          ar: "ماذا يوحي تعليق كلير عن طبيب الأسنان والببغاء بشأن عمها؟",
          options: [
            {
              en: "He was well known for making strange decisions",
              ar: "أنه كان معروفاً بقراراته الغريبة",
            },
            {
              en: "He had been a dentist before he was an inventor",
              ar: "أنه كان طبيب أسنان قبل أن يصبح مخترعاً",
            },
            {
              en: "He had left nothing at all to his family",
              ar: "أنه لم يترك شيئاً لعائلته على الإطلاق",
            },
            {
              en: "He had always trusted locksmiths more than lawyers",
              ar: "أنه كان يثق بصانعي الأقفال أكثر من المحامين",
            },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "The Will",
        titleAr: "الوصية",
        lines: [
          {
            en: "At exactly four o'clock, the family lawyer, Mr. Webb, a smooth man with a gold pen, opened a leather folder and cleared his throat.",
            ar: "في الرابعة تماماً، فتح محامي العائلة، السيد ويب، وهو رجل أنيق الكلام يحمل قلماً ذهبياً، ملفاً جلدياً وتنحنح.",
          },
          {
            who: "Mr. Webb",
            en: "Mr. Hale's estate, including this house and everything in it, will not be divided. It will go to one person only.",
            ar: "تركة السيد هيل، بما فيها هذا البيت وكل ما فيه، لن تُقسَّم. ستذهب إلى شخص واحد فقط.",
          },
          {
            who: "Mr. Webb",
            en: "Beneath this house there is a vault with seven doors. Mr. Hale designed every lock himself, and they unlock one after another during this week.",
            ar: "تحت هذا البيت قبو محصّن له سبعة أبواب. صمّم السيد هيل كل قفل بنفسه، وستُفتح الأقفال واحداً تلو الآخر خلال هذا الأسبوع.",
          },
          {
            who: "Mr. Webb",
            en: "Whoever opens the seventh door first inherits everything. Anyone who leaves the house before Sunday loses the right to try.",
            ar: "من يفتح الباب السابع أولاً يرث كل شيء. ومن يغادر البيت قبل يوم الأحد يفقد حقّه في المحاولة.",
          },
          {
            who: "Brandon",
            en: "So it's an escape room. My uncle turned his own death into an escape room.",
            ar: "إذن هي غرفة هروب. عمي حوّل موته إلى لعبة غرفة هروب.",
          },
          {
            who: "Claire",
            en: "And he invited a professional. How convenient.",
            ar: "ودعا محترفة أيضاً. يا لها من مصادفة مريحة.",
          },
          {
            en: "Everyone turned towards Lily, who suddenly wished she had worn something less conspicuous than the orange jacket with her company's name on the back.",
            ar: "التفت الجميع نحو ليلي، التي تمنّت فجأة لو أنها ارتدت شيئاً أقل لفتاً للنظر من السترة البرتقالية التي يحمل ظهرها اسم شركتها.",
          },
        ],
        question: {
          en: "Why did Claire say 'How convenient'?",
          ar: "لماذا قالت كلير: «يا لها من مصادفة مريحة»؟",
          options: [
            {
              en: "She was relieved that the locks would finally be repaired",
              ar: "لأنها ارتاحت لأن الأقفال ستُصلَح أخيراً",
            },
            {
              en: "She wanted the reading of the will to end quickly",
              ar: "لأنها أرادت أن تنتهي قراءة الوصية بسرعة",
            },
            {
              en: "She suspected that Lily had an unfair advantage",
              ar: "لأنها شكّت في أن لدى ليلي أفضلية غير عادلة",
            },
            {
              en: "She believed the will had been written by Brandon",
              ar: "لأنها اعتقدت أن براندون كتب الوصية",
            },
          ],
          answer: 2,
          evidence: 5,
        },
      },
      {
        title: "The Envelope",
        titleAr: "الظرف",
        lines: [
          {
            en: "When the others had gone, Mr. Webb handed Lily a small envelope which, he said, Victor had sealed with his own hands.",
            ar: "حين انصرف الآخرون، ناول السيد ويب ليلي ظرفاً صغيراً قال إن فيكتور ختمه بيديه.",
          },
          {
            en: "Inside was an old brass key, heavier than it looked, and a card bearing one line in Victor's tiny, impatient handwriting.",
            ar: "كان في داخله مفتاح نحاسي قديم، أثقل مما يبدو، وبطاقة عليها سطر واحد بخط فيكتور الصغير المستعجل.",
          },
          {
            en: "It said: Trust the doors, not the people.",
            ar: "كان مكتوباً عليها: ثِقي بالأبواب، لا بالناس.",
          },
          {
            who: "Lily",
            en: "Mr. Webb, do you know what this key opens?",
            ar: "سيد ويب، هل تعرف ماذا يفتح هذا المفتاح؟",
          },
          {
            who: "Mr. Webb",
            en: "I'm only the lawyer, Miss Carter. But if I were you, I wouldn't show it to anyone.",
            ar: "أنا مجرد محامٍ يا آنسة كارتر. لكن لو كنتُ مكانكِ، لما أريتُه لأحد.",
          },
          {
            en: "That night, from her window, Lily watched a light move slowly across the dark garden, as if somebody were searching for something they had lost.",
            ar: "في تلك الليلة، راقبت ليلي من نافذتها ضوءاً يتحرك ببطء عبر الحديقة المظلمة، كأن أحداً يبحث عن شيء أضاعه.",
          },
          {
            en: "She looked at the key again and realized she still had no idea why, out of everyone he knew, Victor Hale had chosen her.",
            ar: "نظرت إلى المفتاح مرة أخرى وأدركت أنها ما زالت لا تعرف لماذا اختارها فيكتور هيل هي، من بين كل من يعرفهم.",
          },
        ],
        question: {
          en: "What did Mr. Webb advise Lily to do with the key?",
          ar: "بماذا نصح السيد ويب ليلي أن تفعل بالمفتاح؟",
          options: [
            { en: "Give it to Claire for safekeeping", ar: "أن تعطيه لكلير لتحفظه" },
            { en: "Try it on every door in the house", ar: "أن تجرّبه على كل أبواب البيت" },
            { en: "Return it to him after the funeral", ar: "أن تعيده إليه بعد الجنازة" },
            { en: "Keep it hidden from everyone", ar: "أن تخفيه عن الجميع" },
          ],
          answer: 3,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "According to the will, what must a person do to inherit Victor's estate?",
      ar: "بحسب الوصية، ماذا يجب أن يفعل الشخص ليرث تركة فيكتور؟",
      options: [
        {
          en: "Stay in the house longer than everyone else",
          ar: "أن يبقى في البيت أطول من الجميع",
        },
        { en: "Be the first to open the seventh door", ar: "أن يكون أول من يفتح الباب السابع" },
        { en: "Find the will hidden in the library", ar: "أن يجد الوصية المخبأة في المكتبة" },
        {
          en: "Prove that he or she loved Victor most",
          ar: "أن يثبت أنه أحبّ فيكتور أكثر من غيره",
        },
      ],
      answer: 1,
    },
    words: [
      {
        word: "astonished",
        sentence: "So she was ___ when a letter arrived on heavy cream paper",
        hintAr: "مذهول، مندهش جداً.",
      },
      {
        word: "eccentric",
        sentence: "an ___ inventor whose mansion stood alone on a cliff above the sea",
        hintAr: "غريب الأطوار.",
      },
      { word: "condolences", sentence: "while people offered their ___", hintAr: "التعازي." },
      {
        word: "estate",
        sentence: "Mr. Hale's ___, including this house and everything in it, will not be divided.",
        hintAr: "التركة، ممتلكات المتوفى.",
      },
      {
        word: "conspicuous",
        sentence: "she had worn something less ___ than the orange jacket",
        hintAr: "لافت للنظر.",
      },
    ],
  },
  {
    slug: "forty-seconds",
    order: 13,
    level: "B2",
    tone: "funny",
    icon: "coffee",
    title: "Forty Seconds",
    titleAr: "أربعون ثانية",
    summary:
      "The butler explains why Lily is here, the first door asks a riddle, and something disappears from her room.",
    summaryAr: "يشرح كبير الخدم سبب وجود ليلي، ويطرح الباب الأول لغزاً، ويختفي شيء من غرفتها.",
    cast: { Lily: "ash", Pemberton: "calm-male", Brandon: "russ", Claire: "zara" },
    sections: [
      {
        title: "The Butler's Story",
        titleAr: "حكاية كبير الخدم",
        lines: [
          {
            en: "At breakfast, Pemberton poured Lily's coffee with the precision of a surgeon and, without being asked, answered the question that had kept her awake.",
            ar: "على الفطور، صبّ بيمبرتون قهوة ليلي بدقة جرّاح، ومن دون أن يُسأل، أجاب عن السؤال الذي أبقاها مستيقظة.",
          },
          {
            who: "Pemberton",
            en: "You are wondering why you are here. Mr. Hale once told me the story twice, and the second time he enjoyed it even more.",
            ar: "أنتِ تتساءلين لماذا أنتِ هنا. روى لي السيد هيل الحكاية مرتين، وفي المرة الثانية استمتع بها أكثر.",
          },
          {
            who: "Pemberton",
            en: "Two years ago he installed a lock he considered impossible to pick. He had spent eleven months designing it.",
            ar: "قبل سنتين ركّب قفلاً كان يعدّه مستحيلاً على الفتح. وكان قد أمضى أحد عشر شهراً في تصميمه.",
          },
          {
            who: "Pemberton",
            en: "You opened it in forty seconds, Miss Carter. Then you told him it was the most beautiful rubbish you had ever seen.",
            ar: "فتحتِه في أربعين ثانية يا آنسة كارتر. ثم قلتِ له إنه أجمل خردة رأيتِها في حياتك.",
          },
          {
            who: "Lily",
            en: "Oh no. I said that out loud? In my defence, I was having a terrible day.",
            ar: "يا إلهي. قلتُ ذلك بصوت عالٍ؟ دفاعاً عن نفسي، كان يومي سيئاً جداً.",
          },
          {
            who: "Pemberton",
            en: "He was humiliated for a week. After that, he redesigned every lock in this house with you in mind.",
            ar: "ظلّ يشعر بالإهانة أسبوعاً كاملاً. بعدها أعاد تصميم كل قفل في هذا البيت وهو يفكر فيكِ.",
          },
        ],
        question: {
          en: "How did Victor's feelings change after Lily opened his lock?",
          ar: "كيف تغيّرت مشاعر فيكتور بعد أن فتحت ليلي قفله؟",
          options: [
            {
              en: "He was grateful at first and angry later",
              ar: "كان ممتناً أولاً ثم غضب لاحقاً",
            },
            {
              en: "He felt humiliated, and then it inspired him",
              ar: "شعر بالإهانة، ثم ألهمه ذلك",
            },
            { en: "He decided never to design a lock again", ar: "قرّر ألّا يصمّم قفلاً مرة أخرى" },
            { en: "He did not care at all", ar: "لم يكترث على الإطلاق" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The First Door",
        titleAr: "الباب الأول",
        lines: [
          {
            en: "At noon a bell rang somewhere below the house, and the four of them followed Mr. Webb down a narrow stone staircase into the vault.",
            ar: "عند الظهر رنّ جرس في مكان ما تحت البيت، فتبع الأربعة السيد ويب على درج حجري ضيق نزولاً إلى القبو.",
          },
          {
            en: "The first door was made of dark oak, and instead of a keyhole it had a small brass plate engraved with a riddle.",
            ar: "كان الباب الأول من خشب البلوط الداكن، وبدلاً من ثقب المفتاح كانت عليه لوحة نحاسية صغيرة نُقش عليها لغز.",
          },
          {
            en: "It said: I have keys but open no doors. I have space but no room. You can enter, but you can never go inside.",
            ar: "كان مكتوباً: لديّ مفاتيح لكني لا أفتح أبواباً. لديّ مسافة لكن لا غرفة. يمكنك الإدخال، لكنك لا تستطيع الدخول أبداً.",
          },
          {
            who: "Brandon",
            en: "Easy. Stand back, everyone. I've got this.",
            ar: "سهلة. ابتعدوا جميعاً. أنا أتولّى الأمر.",
          },
          {
            en: "He produced a crowbar from his gym bag, but before he could touch the door, a crackling recording of Victor's voice filled the stairwell.",
            ar: "أخرج عتلة حديدية من حقيبة النادي الرياضي، لكن قبل أن يلمس الباب، ملأ تسجيلٌ متقطّع لصوت فيكتور بيت الدرج.",
          },
          {
            en: "It said: Brandon, put the crowbar down. You have been predictable since you were six.",
            ar: "قال: براندون، ضع العتلة جانباً. أنت متوقَّع منذ أن كنت في السادسة.",
          },
        ],
        question: {
          en: "What does the recording reveal about Victor's plan?",
          ar: "ماذا يكشف التسجيل عن خطة فيكتور؟",
          options: [
            { en: "He had recorded it by mistake", ar: "أنه سجّله بالخطأ" },
            { en: "He wanted Brandon to open the door", ar: "أنه أراد أن يفتح براندون الباب" },
            { en: "He was hiding behind the door", ar: "أنه كان مختبئاً خلف الباب" },
            {
              en: "He had expected Brandon to try force",
              ar: "أنه توقّع أن يلجأ براندون إلى القوة",
            },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "A Keyboard",
        titleAr: "لوحة مفاتيح",
        lines: [
          {
            who: "Claire",
            en: "Keys but no doors, space but no room, enter but never inside. It's a keyboard.",
            ar: "مفاتيح بلا أبواب، ومسافة بلا غرفة، وإدخال بلا دخول. إنها لوحة مفاتيح.",
          },
          {
            en: "Lily ran her fingers along the edge of the brass plate and felt a row of tiny buttons hidden beneath it, like teeth.",
            ar: "مرّرت ليلي أصابعها على حافة اللوحة النحاسية فتحسّست صفاً من الأزرار الصغيرة المخبأة تحتها، كأنها أسنان.",
          },
          {
            en: "She pressed them in the order of the riddle, and with a soft, satisfied click, the oak door swung open.",
            ar: "ضغطتها بترتيب اللغز، وبنقرة ناعمة راضية، انفتح باب البلوط.",
          },
          {
            who: "Brandon",
            en: "Okay, but for the record, the crowbar was going to work.",
            ar: "حسناً، لكن للتوثيق فقط، العتلة كانت ستنجح.",
          },
          {
            en: "Behind the oak door was a short corridor and a second door of grey steel, with a clock above it counting down to noon tomorrow.",
            ar: "خلف باب البلوط كان ممرّ قصير وباب ثانٍ من الفولاذ الرمادي، فوقه ساعة تعدّ تنازلياً حتى ظهر الغد.",
          },
          {
            en: "Mr. Webb congratulated her warmly, but Lily noticed that he wrote something in his notebook, and that his smile never reached his eyes.",
            ar: "هنّأها السيد ويب بحرارة، لكن ليلي لاحظت أنه كتب شيئاً في دفتره، وأن ابتسامته لم تصل إلى عينيه قط.",
          },
        ],
        question: {
          en: "How did Claire and Lily share the work at the first door?",
          ar: "كيف تقاسمت كلير وليلي العمل عند الباب الأول؟",
          options: [
            {
              en: "Claire solved the riddle and Lily found the hidden buttons",
              ar: "حلّت كلير اللغز ووجدت ليلي الأزرار المخبأة",
            },
            {
              en: "Lily solved the riddle and Claire pressed the buttons",
              ar: "حلّت ليلي اللغز وضغطت كلير الأزرار",
            },
            {
              en: "Claire held the crowbar while Lily read the riddle",
              ar: "أمسكت كلير العتلة بينما قرأت ليلي اللغز",
            },
            { en: "They did not work together at all", ar: "لم تعملا معاً على الإطلاق" },
          ],
          answer: 0,
          evidence: 0,
        },
      },
      {
        title: "An Empty Pocket",
        titleAr: "جيب فارغ",
        lines: [
          {
            en: "That evening Lily left the brass key in the inside pocket of her jacket, which she hung, as always, on the back of her door.",
            ar: "في ذلك المساء تركت ليلي المفتاح النحاسي في الجيب الداخلي لسترتها، التي علّقتها كعادتها خلف باب غرفتها.",
          },
          {
            en: "She took a long bath, the first in months that nobody had interrupted with an emergency about a lost car key.",
            ar: "أخذت حماماً طويلاً، الأول منذ شهور لم يقاطعه أحد بحالة طارئة عن مفتاح سيارة ضائع.",
          },
          {
            en: "When she came back, the jacket was exactly where she had left it, but the pocket was empty.",
            ar: "حين عادت، كانت السترة في مكانها تماماً، لكن الجيب كان فارغاً.",
          },
          {
            who: "Lily",
            en: "Pemberton! Has anyone been in my room?",
            ar: "بيمبرتون! هل دخل أحد غرفتي؟",
          },
          {
            who: "Pemberton",
            en: "Only the house, madam. It does tend to wander at night.",
            ar: "البيت وحده يا سيدتي. فهو يميل إلى التجوّل ليلاً.",
          },
          {
            en: "On the carpet, leading from her door towards the east wing, there was a faint trail of white powder that smelled, strangely, of vanilla.",
            ar: "على السجادة، من بابها باتجاه الجناح الشرقي، كان هناك أثر خفيف لمسحوق أبيض تفوح منه، على نحو غريب، رائحة الفانيليا.",
          },
        ],
        question: {
          en: "What does Pemberton's answer about the house tell us?",
          ar: "ماذا يخبرنا جواب بيمبرتون عن البيت؟",
          options: [
            {
              en: "He had seen the thief and wanted to protect him",
              ar: "أنه رأى اللص وأراد حمايته",
            },
            { en: "The house was really haunted", ar: "أن البيت مسكون فعلاً" },
            {
              en: "He was joking rather than giving a real answer",
              ar: "أنه كان يمزح بدلاً من أن يعطي جواباً حقيقياً",
            },
            { en: "He had moved the jacket himself", ar: "أنه هو من نقل السترة" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What did Victor do after Lily opened his lock two years ago?",
      ar: "ماذا فعل فيكتور بعد أن فتحت ليلي قفله قبل سنتين؟",
      options: [
        { en: "He sued her company for damage", ar: "رفع دعوى على شركتها بسبب الضرر" },
        { en: "He offered her a job as his butler", ar: "عرض عليها العمل كبيرةً للخدم" },
        { en: "He stopped inventing for good", ar: "توقّف عن الاختراع نهائياً" },
        {
          en: "He redesigned every lock in the house with her in mind",
          ar: "أعاد تصميم كل أقفال البيت وهو يفكر فيها",
        },
      ],
      answer: 3,
    },
    words: [
      {
        word: "precision",
        sentence: "Pemberton poured Lily's coffee with the ___ of a surgeon",
        hintAr: "الدقة المتناهية.",
      },
      { word: "humiliated", sentence: "He was ___ for a week.", hintAr: "شعر بالإهانة والإذلال." },
      {
        word: "riddle",
        sentence: "a small brass plate engraved with a ___",
        hintAr: "لغز، أحجية.",
      },
      {
        word: "crowbar",
        sentence: "He produced a ___ from his gym bag",
        hintAr: "عتلة حديدية لفتح الأشياء بالقوة.",
      },
      {
        word: "predictable",
        sentence: "You have been ___ since you were six.",
        hintAr: "يمكن توقّع تصرفاته.",
      },
    ],
  },
  {
    slug: "the-sleepwalker",
    order: 14,
    level: "B2",
    tone: "funny",
    icon: "smartphone",
    title: "The Sleepwalker",
    titleAr: "السائر في نومه",
    summary:
      "Lily follows a trail of vanilla, a door needs two people who dislike each other, and a trap is set in the greenhouse.",
    summaryAr:
      "تتبع ليلي أثر الفانيليا، ويحتاج باب إلى شخصين لا يطيق أحدهما الآخر، ويُنصب فخ في البيت الزجاجي.",
    cast: { Lily: "ash", Brandon: "russ", Claire: "zara", "Mr. Webb": "david" },
    sections: [
      {
        title: "Vanilla",
        titleAr: "فانيليا",
        lines: [
          {
            en: "Lily followed the trail of white powder down the east corridor and stopped outside a door covered in motivational stickers.",
            ar: "تتبّعت ليلي أثر المسحوق الأبيض عبر الممر الشرقي، وتوقفت أمام باب مغطّى بملصقات تحفيزية.",
          },
          {
            en: "Inside, Brandon was doing push-ups, and on his pillow, shining in the lamplight, lay her brass key.",
            ar: "في الداخل كان براندون يمارس تمارين الضغط، وعلى وسادته، يلمع تحت ضوء المصباح، كان مفتاحها النحاسي.",
          },
          { who: "Lily", en: "You took my key.", ar: "أخذتَ مفتاحي." },
          {
            who: "Brandon",
            en: "I didn't take it. I sleepwalk. It's a documented medical condition. I once woke up in a car wash.",
            ar: "لم آخذه. أنا أمشي وأنا نائم. إنها حالة طبية موثّقة. استيقظتُ مرة في مغسلة سيارات.",
          },
          {
            who: "Lily",
            en: "You're wide awake, Brandon. You're doing push-ups.",
            ar: "أنت مستيقظ تماماً يا براندون. أنت تمارس تمارين الضغط.",
          },
          {
            who: "Brandon",
            en: "Fine. Fine! But I wasn't going to keep it. Somebody offered to buy it from me.",
            ar: "حسناً. حسناً! لكني لم أكن سأحتفظ به. شخص ما عرض أن يشتريه مني.",
          },
        ],
        question: {
          en: "Why was Brandon's excuse so unconvincing?",
          ar: "لماذا كانت حجّة براندون غير مقنعة إلى هذا الحد؟",
          options: [
            { en: "He had never been to a car wash", ar: "لأنه لم يذهب قط إلى مغسلة سيارات" },
            { en: "Lily had seen him take the key", ar: "لأن ليلي رأته يأخذ المفتاح" },
            {
              en: "He was obviously awake and exercising",
              ar: "لأنه كان مستيقظاً بوضوح ويمارس الرياضة",
            },
            { en: "The key was hidden under his bed", ar: "لأن المفتاح كان مخبأً تحت سريره" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Note Under the Door",
        titleAr: "الورقة تحت الباب",
        lines: [
          {
            en: "Brandon took a folded note from under his yoga mat. It had been typed, not handwritten, and slipped under his door the night before.",
            ar: "أخرج براندون ورقة مطويّة من تحت سجادة اليوغا. كانت مطبوعة لا مكتوبة باليد، ودُسّت تحت بابه في الليلة السابقة.",
          },
          {
            en: "It said: Bring me the locksmith's key and I will pay you fifty thousand dollars. Leave it in the greenhouse at midnight.",
            ar: "كان مكتوباً فيها: أحضر لي مفتاح صانعة الأقفال وسأدفع لك خمسين ألف دولار. اتركه في البيت الزجاجي عند منتصف الليل.",
          },
          {
            who: "Brandon",
            en: "I owe a lot of money, Lily. My smoothie brand collapsed. Apparently nobody wants kale in a can.",
            ar: "أنا مدين بمال كثير يا ليلي. علامتي التجارية للعصائر انهارت. يبدو أن لا أحد يريد الكرنب في علبة.",
          },
          {
            who: "Lily",
            en: "So you robbed a woman while she was in the bath.",
            ar: "إذن سرقتَ امرأة وهي في الحمّام.",
          },
          {
            who: "Brandon",
            en: "Technically, you were in the bath. I robbed the jacket.",
            ar: "من الناحية التقنية، أنتِ كنتِ في الحمّام. أنا سرقتُ السترة.",
          },
          {
            en: "Despite herself, Lily laughed, and Brandon, looking genuinely ashamed, handed back the key with both hands, like an apology.",
            ar: "رغماً عنها ضحكت ليلي، وأعاد براندون المفتاح بكلتا يديه، وقد بدا خجلاً حقاً، كأنه يعتذر.",
          },
        ],
        question: {
          en: "What does the way Brandon returned the key suggest?",
          ar: "ماذا توحي الطريقة التي أعاد بها براندون المفتاح؟",
          options: [
            { en: "He was afraid of Lily", ar: "أنه كان خائفاً من ليلي" },
            { en: "He expected to be paid for it", ar: "أنه كان ينتظر مقابلاً" },
            { en: "He had already made a copy", ar: "أنه صنع نسخة منه مسبقاً" },
            { en: "He was truly sorry", ar: "أنه كان نادماً حقاً" },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "The Second Door",
        titleAr: "الباب الثاني",
        lines: [
          {
            en: "At noon the steel door turned out to have no keyhole at all, only two handles at opposite ends of the corridor, too far apart for one person.",
            ar: "عند الظهر تبيّن أن الباب الفولاذي لا ثقب مفتاح له على الإطلاق، بل مقبضان في طرفي الممر المتقابلين، متباعدان جداً على شخص واحد.",
          },
          {
            who: "Mr. Webb",
            en: "Mr. Hale's note says: This door opens only for people who can cooperate. In this family, that makes it unbreakable.",
            ar: "تقول ملاحظة السيد هيل: هذا الباب لا يُفتح إلا لمن يستطيعون التعاون. وفي هذه العائلة، هذا يجعله مستحيلاً.",
          },
          {
            en: "Claire and Lily regarded each other with mutual suspicion, then each took a handle and turned it at the same moment.",
            ar: "تبادلت كلير وليلي نظرات الريبة المتبادلة، ثم أمسكت كل منهما مقبضاً وأدارته في اللحظة نفسها.",
          },
          {
            en: "Nothing happened. They tried again, counting aloud, and on the third attempt the door sighed open like an old man getting out of an armchair.",
            ar: "لم يحدث شيء. حاولتا مرة أخرى وهما تعدّان بصوت عالٍ، وفي المحاولة الثالثة انفتح الباب بتنهيدة كعجوز ينهض من كرسيه.",
          },
          {
            who: "Claire",
            en: "Don't think this makes us friends.",
            ar: "لا تظنّي أن هذا يجعلنا صديقتين.",
          },
          { who: "Lily", en: "I wouldn't dream of it.", ar: "لن يخطر لي ذلك ولو في الحلم." },
        ],
        question: {
          en: "What was Victor implying about his family in the note?",
          ar: "ماذا كان فيكتور يلمّح إليه بشأن عائلته في ملاحظته؟",
          options: [
            { en: "They were terrible at working together", ar: "أنهم سيئون جداً في العمل معاً" },
            { en: "They were stronger than they looked", ar: "أنهم أقوى مما يبدون" },
            {
              en: "They had all helped him build the vault",
              ar: "أنهم جميعاً ساعدوه في بناء القبو",
            },
            { en: "They should break the door down", ar: "أن عليهم كسر الباب" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "The Greenhouse",
        titleAr: "البيت الزجاجي",
        lines: [
          {
            en: "That night Lily and Brandon crouched behind the tomato plants in the greenhouse. On the bench lay a decoy key that Lily had made from a spoon.",
            ar: "في تلك الليلة جثت ليلي وبراندون خلف نباتات الطماطم في البيت الزجاجي. وعلى المقعد كان مفتاح مزيّف للتمويه صنعته ليلي من ملعقة.",
          },
          {
            en: "At midnight, footsteps crossed the gravel, slow and careful, and a figure in a long coat bent down to pick up the decoy.",
            ar: "عند منتصف الليل عبرت خطوات بطيئة حذرة فوق الحصى، وانحنى شخص يرتدي معطفاً طويلاً ليلتقط المفتاح المزيّف.",
          },
          {
            who: "Brandon",
            en: "That's a terrible disguise. Who wears a long coat in a greenhouse?",
            ar: "هذا تنكّر فاشل. من يرتدي معطفاً طويلاً في بيت زجاجي؟",
          },
          {
            en: "The figure froze, turned, and a torch beam swept across the leaves, missing Brandon's head by a few centimetres.",
            ar: "تجمّد الشخص في مكانه، واستدار، واجتاح شعاع مصباح يدوي الأوراق، فأخطأ رأس براندون ببضعة سنتيمترات.",
          },
          {
            en: "Then, before either of them could move, the stranger was gone, and the decoy had gone with them.",
            ar: "ثم، قبل أن يتحرك أيٌّ منهما، اختفى الغريب، واختفى المفتاح المزيّف معه.",
          },
          {
            en: "But on the gravel, exactly where the figure had stood, something small was shining in the moonlight: a gold pen.",
            ar: "لكن على الحصى، في المكان الذي وقف فيه الشخص تماماً، كان شيء صغير يلمع تحت ضوء القمر: قلم ذهبي.",
          },
        ],
        question: {
          en: "What did the stranger leave behind in the greenhouse?",
          ar: "ماذا ترك الغريب وراءه في البيت الزجاجي؟",
          options: [
            { en: "A long coat", ar: "معطفاً طويلاً" },
            { en: "A gold pen", ar: "قلماً ذهبياً" },
            { en: "A torch", ar: "مصباحاً يدوياً" },
            { en: "The spoon key", ar: "مفتاح الملعقة" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "Why had Brandon taken Lily's key in the first place?",
      ar: "لماذا أخذ براندون مفتاح ليلي في الأصل؟",
      options: [
        { en: "He thought it opened the wine cellar", ar: "ظنّ أنه يفتح قبو النبيذ" },
        { en: "He really was sleepwalking", ar: "لأنه كان يمشي نائماً فعلاً" },
        { en: "Someone had offered him money for it", ar: "لأن شخصاً عرض عليه مالاً مقابله" },
        { en: "Claire had asked him to take it", ar: "لأن كلير طلبت منه أخذه" },
      ],
      answer: 2,
    },
    words: [
      { word: "sleepwalk", sentence: "I didn't take it. I ___.", hintAr: "يمشي وهو نائم." },
      {
        word: "documented",
        sentence: "It's a ___ medical condition.",
        hintAr: "موثَّق، مسجَّل رسمياً.",
      },
      {
        word: "cooperate",
        sentence: "This door opens only for people who can ___.",
        hintAr: "يتعاون.",
      },
      {
        word: "mutual",
        sentence: "Claire and Lily regarded each other with ___ suspicion",
        hintAr: "متبادَل.",
      },
      {
        word: "decoy",
        sentence: "On the bench lay a ___ key that Lily had made from a spoon.",
        hintAr: "شيء مزيّف يُستعمل للخداع والتمويه.",
      },
    ],
  },
  {
    slug: "fifty-thousand-dollars",
    order: 15,
    level: "B2",
    tone: "serious",
    icon: "briefcase",
    title: "Fifty Thousand Dollars",
    titleAr: "خمسون ألف دولار",
    summary:
      "The owner of the gold pen confesses, and then points at someone else. A photograph changes what Lily thinks.",
    summaryAr: "يعترف صاحب القلم الذهبي، ثم يشير إلى شخص آخر. وصورة تغيّر رأي ليلي.",
    cast: {
      Lily: "ash",
      Pemberton: "calm-male",
      Brandon: "russ",
      Claire: "zara",
      "Mr. Webb": "david",
    },
    sections: [
      {
        title: "A Gold Pen",
        titleAr: "قلم ذهبي",
        lines: [
          {
            en: "At breakfast, Lily placed the gold pen beside Mr. Webb's plate, and the room went so quiet that everyone could hear the sea.",
            ar: "على الفطور، وضعت ليلي القلم الذهبي بجانب طبق السيد ويب، فساد في الغرفة صمت جعل الجميع يسمعون البحر.",
          },
          {
            who: "Lily",
            en: "You dropped this in the greenhouse last night. Together with your fifty thousand dollars.",
            ar: "أوقعتَ هذا في البيت الزجاجي ليلة أمس. ومعه خمسون ألف دولار.",
          },
          {
            en: "Mr. Webb studied the pen for a long moment, and then, to everyone's astonishment, he smiled.",
            ar: "تأمّل السيد ويب القلم لحظة طويلة، ثم ابتسم، لدهشة الجميع.",
          },
          {
            who: "Mr. Webb",
            en: "Yes, I wrote that note. And I would do it again, because I was trying to keep the key away from the thief at this table.",
            ar: "نعم، أنا كتبتُ تلك الورقة. وسأفعلها مجدداً، لأنني كنتُ أحاول إبعاد المفتاح عن اللص الجالس إلى هذه المائدة.",
          },
          { who: "Brandon", en: "Hey! I gave it back!", ar: "مهلاً! لقد أعدتُه!" },
          { who: "Mr. Webb", en: "Not you, Brandon. Her.", ar: "لستَ أنت يا براندون. هي." },
          { en: "He was pointing at Claire.", ar: "كان يشير إلى كلير." },
        ],
        question: {
          en: "How did Mr. Webb respond when Lily confronted him?",
          ar: "كيف تصرّف السيد ويب حين واجهته ليلي؟",
          options: [
            { en: "He denied everything and left the room", ar: "أنكر كل شيء وغادر الغرفة" },
            {
              en: "He calmly admitted it and accused someone else",
              ar: "اعترف بهدوء واتّهم شخصاً آخر",
            },
            {
              en: "He offered Lily the fifty thousand dollars",
              ar: "عرض على ليلي الخمسين ألف دولار",
            },
            { en: "He said the pen belonged to Pemberton", ar: "قال إن القلم يخصّ بيمبرتون" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "The Accusation",
        titleAr: "الاتهام",
        lines: [
          {
            who: "Mr. Webb",
            en: "For three years someone has been embezzling money from the Hale Foundation, a charity that builds schools. Four million dollars, a little at a time.",
            ar: "منذ ثلاث سنوات وشخص ما يختلس المال من مؤسسة هيل، وهي جمعية خيرية تبني المدارس. أربعة ملايين دولار، شيئاً فشيئاً.",
          },
          {
            who: "Mr. Webb",
            en: "Victor asked me to find out who. Every false payment in those accounts was approved by the same person.",
            ar: "طلب مني فيكتور أن أعرف من الفاعل. وكل دفعة مزوّرة في تلك الحسابات وافق عليها الشخص نفسه.",
          },
          {
            en: "He laid a photocopied page on the table. At the end of every line was the same neat, slanting signature: C. Hale.",
            ar: "وضع على الطاولة صفحة مصوّرة. وفي نهاية كل سطر كان التوقيع نفسه، أنيقاً ومائلاً: سي. هيل.",
          },
          {
            who: "Claire",
            en: "That is my signature. But it isn't what it looks like.",
            ar: "هذا توقيعي. لكن الأمر ليس كما يبدو.",
          },
          {
            who: "Brandon",
            en: "Which is exactly what people say when it's exactly what it looks like.",
            ar: "وهذا بالضبط ما يقوله الناس حين يكون الأمر كما يبدو بالضبط.",
          },
          {
            en: "Claire stood up, pale with anger, and walked out without another word. Lily noticed that her hands were perfectly steady.",
            ar: "نهضت كلير شاحبة من الغضب وخرجت من دون أن تنطق بكلمة. ولاحظت ليلي أن يديها كانتا ثابتتين تماماً.",
          },
        ],
        question: {
          en: "Why might Lily pay attention to Claire's steady hands?",
          ar: "لماذا قد تنتبه ليلي إلى يدي كلير الثابتتين؟",
          options: [
            {
              en: "They proved Claire was a skilled locksmith",
              ar: "لأنهما تثبتان أن كلير صانعة أقفال ماهرة",
            },
            {
              en: "They showed Claire was about to hit Webb",
              ar: "لأنهما تُظهران أن كلير كانت على وشك ضرب ويب",
            },
            {
              en: "They meant Claire had signed the page that morning",
              ar: "لأنهما تعنيان أن كلير وقّعت الصفحة ذلك الصباح",
            },
            {
              en: "A panicking thief would probably be shaking",
              ar: "لأن اللص المذعور يرتجف عادةً",
            },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "The Third Door",
        titleAr: "الباب الثالث",
        lines: [
          {
            en: "The third lock opened at noon, but its instructions were written in a code made entirely of numbers, and nobody could read them.",
            ar: "انفتح القفل الثالث عند الظهر، لكن تعليماته كانت مكتوبة بشيفرة مؤلّفة من أرقام فقط، ولم يستطع أحد قراءتها.",
          },
          {
            en: "Lily stared at them until she realized, slowly, that the numbers were page numbers, and the pages belonged to a book.",
            ar: "حدّقت ليلي فيها حتى أدركت ببطء أن الأرقام أرقام صفحات، وأن الصفحات تعود إلى كتاب.",
          },
          {
            who: "Pemberton",
            en: "Mr. Hale's favourite, madam. A rather dull history of bridges. He read it every single winter.",
            ar: "كتاب السيد هيل المفضّل يا سيدتي. تاريخ مملّ إلى حدّ ما عن الجسور. كان يقرؤه كل شتاء.",
          },
          {
            en: "In the library, on the highest shelf, Lily found the book, and inside its cover a photograph of a girl of about ten standing beside Victor in a workshop.",
            ar: "في المكتبة، على أعلى رف، وجدت ليلي الكتاب، وداخل غلافه صورة لفتاة في العاشرة تقريباً تقف بجانب فيكتور في ورشة.",
          },
          {
            en: "On the back, in Victor's handwriting, were the words: Claire, my best apprentice. One day she will catch them all.",
            ar: "وعلى ظهرها، بخط فيكتور، كُتب: كلير، أفضل تلامذتي. يوماً ما ستُمسك بهم جميعاً.",
          },
          { who: "Lily", en: "Catch who?", ar: "تُمسك بمن؟" },
        ],
        question: {
          en: "What does the photograph suggest about Claire and Victor?",
          ar: "ماذا توحي الصورة بشأن كلير وفيكتور؟",
          options: [
            { en: "They had never met before the will", ar: "أنهما لم يلتقيا قبل الوصية" },
            {
              en: "Victor had disliked her since childhood",
              ar: "أن فيكتور كان يكرهها منذ طفولتها",
            },
            {
              en: "They had once been close, and he believed in her",
              ar: "أنهما كانا مقرّبين يوماً، وكان يؤمن بها",
            },
            { en: "Claire had built the vault herself", ar: "أن كلير بنت القبو بنفسها" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Midnight",
        titleAr: "منتصف الليل",
        lines: [
          {
            en: "That night Lily knocked on Claire's door. It opened immediately, as if Claire had been standing behind it for hours.",
            ar: "في تلك الليلة طرقت ليلي باب كلير. فانفتح فوراً، كأن كلير كانت واقفة خلفه منذ ساعات.",
          },
          {
            who: "Claire",
            en: "If you've come to accuse me as well, join the queue.",
            ar: "إن كنتِ جئتِ لتتّهميني أنتِ أيضاً، فقفي في الطابور.",
          },
          {
            who: "Lily",
            en: "I've come to show you something. He called you his best apprentice.",
            ar: "جئتُ لأريكِ شيئاً. لقد سمّاكِ أفضل تلامذته.",
          },
          {
            en: "Claire took the photograph, and for the first time since Lily had arrived, her face changed completely.",
            ar: "أخذت كلير الصورة، ولأول مرة منذ وصول ليلي، تغيّر وجهها تماماً.",
          },
          {
            who: "Claire",
            en: "He kept this? He told me he'd thrown everything away after our argument.",
            ar: "احتفظ بها؟ قال لي إنه رمى كل شيء بعد شجارنا.",
          },
          {
            who: "Claire",
            en: "Those signatures are mine, Lily. I made every single one of them. But not for the reason Webb thinks.",
            ar: "تلك التواقيع لي يا ليلي. أنا من وقّعها كلها. لكن ليس للسبب الذي يظنّه ويب.",
          },
        ],
        question: {
          en: "What did Claire admit to Lily that night?",
          ar: "بماذا اعترفت كلير لليلي في تلك الليلة؟",
          options: [
            { en: "She had made all the signatures herself", ar: "أنها هي من وقّعت كل التواقيع" },
            { en: "She had stolen four million dollars", ar: "أنها سرقت أربعة ملايين دولار" },
            { en: "She had written the note to Brandon", ar: "أنها كتبت الورقة لبراندون" },
            { en: "She had never argued with Victor", ar: "أنها لم تتشاجر مع فيكتور قط" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "According to Mr. Webb, what has been happening to the Hale Foundation?",
      ar: "بحسب السيد ويب، ماذا كان يحدث لمؤسسة هيل؟",
      options: [
        { en: "It has been building too many schools", ar: "كانت تبني مدارس أكثر من اللازم" },
        { en: "Someone has been secretly stealing its money", ar: "شخص ما كان يسرق أموالها سراً" },
        { en: "Victor had decided to close it down", ar: "قرّر فيكتور إغلاقها" },
        { en: "Claire had been chosen to run it", ar: "اختيرت كلير لإدارتها" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "embezzling",
        sentence: "someone has been ___ money from the Hale Foundation",
        hintAr: "يختلس المال المؤتمَن عليه.",
      },
      { word: "signature", sentence: "the same neat, slanting ___: C. Hale", hintAr: "التوقيع." },
      {
        word: "steady",
        sentence: "Lily noticed that her hands were perfectly ___.",
        hintAr: "ثابت لا يرتجف.",
      },
      {
        word: "apprentice",
        sentence: "Claire, my best ___.",
        hintAr: "تلميذ يتعلّم حرفة على يد معلّم.",
      },
      {
        word: "accuse",
        sentence: "If you've come to ___ me as well, join the queue.",
        hintAr: "يتّهم.",
      },
    ],
  },
  {
    slug: "claires-handwriting",
    order: 16,
    level: "B2",
    tone: "serious",
    icon: "mail",
    title: "Claire's Handwriting",
    titleAr: "خطّ كلير",
    summary:
      "Claire explains her signatures, three unlikely allies make a plan, and the butler says one sentence too many.",
    summaryAr:
      "تشرح كلير تواقيعها، ويضع ثلاثة حلفاء غير متوقَّعين خطة، ويقول كبير الخدم جملة أكثر مما ينبغي.",
    cast: { Lily: "ash", Pemberton: "calm-male", Brandon: "russ", Claire: "zara" },
    sections: [
      {
        title: "The Trap",
        titleAr: "الفخّ",
        lines: [
          {
            who: "Claire",
            en: "A year ago my uncle phoned me for the first time in ten years. Someone was stealing from the foundation, and he didn't know whom to trust.",
            ar: "قبل سنة اتصل بي عمي لأول مرة منذ عشر سنوات. كان شخص ما يسرق من المؤسسة، ولم يكن يعرف بمن يثق.",
          },
          {
            who: "Claire",
            en: "I'm a forensic accountant. I find money that people believe they've hidden. So he hired me secretly, and I set a trap.",
            ar: "أنا محاسبة جنائية. أجد الأموال التي يظن الناس أنهم أخفوها. فاستأجرني سراً، ونصبتُ فخاً.",
          },
          {
            who: "Claire",
            en: "I approved fake payments with my own signature, to accounts I controlled, to see who would quietly copy the method.",
            ar: "وافقتُ على دفعات وهمية بتوقيعي، إلى حسابات أتحكّم بها، لأرى من سينسخ الطريقة بهدوء.",
          },
          {
            who: "Claire",
            en: "Someone did. Twenty-two times. And every one of those payments went to a company registered in a lawyer's name.",
            ar: "وقد فعلها أحدهم. اثنتين وعشرين مرة. وكل واحدة من تلك الدفعات ذهبت إلى شركة مسجّلة باسم محامٍ.",
          },
          { who: "Lily", en: "Webb.", ar: "ويب." },
          {
            who: "Claire",
            en: "Webb. But I can't prove it. The original records are locked behind the seventh door. Victor put them there himself.",
            ar: "ويب. لكني لا أستطيع إثبات ذلك. السجلات الأصلية مقفل عليها خلف الباب السابع. فيكتور وضعها هناك بنفسه.",
          },
        ],
        question: {
          en: "Why had Claire signed the fake payments?",
          ar: "لماذا وقّعت كلير على الدفعات الوهمية؟",
          options: [
            { en: "To pay back the money Brandon owed", ar: "لتسدّد المال الذي يدين به براندون" },
            { en: "To see who would copy the method", ar: "لترى من سينسخ الطريقة" },
            { en: "To punish her uncle for their argument", ar: "لتعاقب عمها على شجارهما" },
            {
              en: "To buy the mansion before the will was read",
              ar: "لتشتري القصر قبل قراءة الوصية",
            },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Allies",
        titleAr: "حلفاء",
        lines: [
          {
            en: "By breakfast the next morning, the three youngest people in the house had formed an alliance that none of them would have predicted on Monday.",
            ar: "بحلول الفطور في صباح اليوم التالي، كان أصغر ثلاثة في البيت قد شكّلوا تحالفاً لم يكن أيٌّ منهم ليتوقّعه يوم الاثنين.",
          },
          {
            en: "Lily would open the doors, Claire would watch Mr. Webb, and Brandon, who insisted on having a role, would be in charge of distraction.",
            ar: "ليلي ستفتح الأبواب، وكلير ستراقب السيد ويب، وبراندون، الذي أصرّ على أن يكون له دور، سيتولّى مهمة إلهاء الآخرين.",
          },
          {
            who: "Brandon",
            en: "Distraction is my core skill. I've been distracting people from my lack of talent for years.",
            ar: "الإلهاء مهارتي الأساسية. منذ سنوات وأنا ألهي الناس عن قلّة موهبتي.",
          },
          {
            who: "Claire",
            en: "That's the most honest thing you've ever said.",
            ar: "هذا أصدق شيء قلتَه في حياتك.",
          },
          { who: "Brandon", en: "Thank you. I think.", ar: "شكراً. على ما أظن." },
          {
            en: "Across the table, Mr. Webb buttered his toast with great care and never once looked up, which, Lily thought, was far worse than if he had stared.",
            ar: "على الجانب الآخر من المائدة، كان السيد ويب يدهن خبزه بالزبدة بعناية فائقة ولم يرفع نظره مرة واحدة، وهذا في رأي ليلي أسوأ بكثير مما لو كان يحدّق.",
          },
        ],
        question: {
          en: "Why did Webb's calm behaviour worry Lily?",
          ar: "لماذا أقلق هدوء ويب ليلي؟",
          options: [
            { en: "It meant he had already left the house", ar: "لأنه يعني أنه غادر البيت" },
            {
              en: "It showed he was too tired to cause trouble",
              ar: "لأنه يُظهر أنه متعب جداً ليسبّب المتاعب",
            },
            { en: "It proved he was innocent", ar: "لأنه يثبت براءته" },
            {
              en: "It seemed deliberate, as if he were hiding a plan",
              ar: "لأنه بدا متعمَّداً، كأنه يخفي خطة",
            },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "Doors Four and Five",
        titleAr: "البابان الرابع والخامس",
        lines: [
          {
            en: "The fourth door was a wall of tiny drawers, hundreds of them, and according to Victor's note, only one of them contained the handle.",
            ar: "كان الباب الرابع جداراً من الأدراج الصغيرة، مئات منها، وبحسب ملاحظة فيكتور، لم يكن المقبض إلا في درج واحد.",
          },
          {
            who: "Brandon",
            en: "Hundreds of drawers. We'll be here until Christmas.",
            ar: "مئات الأدراج. سنبقى هنا حتى عيد الميلاد.",
          },
          {
            en: "Lily didn't open a single drawer. She studied them closely and pointed to the one whose brass knob had been polished smooth by years of Victor's fingers.",
            ar: "لم تفتح ليلي درجاً واحداً. تفحّصتها عن قرب وأشارت إلى الدرج الذي صقلت أصابع فيكتور مقبضه النحاسي على مدى سنوات حتى صار أملس.",
          },
          {
            en: "Behind the fifth door, which opened an hour later, there was nothing but a mirror, and on the mirror a message painted backwards: Look behind you.",
            ar: "خلف الباب الخامس، الذي انفتح بعد ساعة، لم يكن هناك سوى مرآة، وعليها رسالة مرسومة بالمقلوب: انظر خلفك.",
          },
          {
            en: "They turned. In the doorway stood Pemberton with a tray of tea, as calm as ever.",
            ar: "استداروا. وفي المدخل كان بيمبرتون واقفاً يحمل صينية شاي، هادئاً كعادته.",
          },
          {
            who: "Pemberton",
            en: "I thought you might be thirsty. Doors are tiring work.",
            ar: "ظننتُ أنكم قد تكونون عطشى. الأبواب عمل مُتعب.",
          },
        ],
        question: {
          en: "How did Lily find the right drawer without opening any?",
          ar: "كيف وجدت ليلي الدرج الصحيح من دون أن تفتح أياً منها؟",
          options: [
            {
              en: "Its knob had been worn smooth by years of use",
              ar: "لأن مقبضه صار أملس من سنوات الاستعمال",
            },
            { en: "It was the only drawer with a number", ar: "لأنه الدرج الوحيد الذي يحمل رقماً" },
            { en: "Pemberton secretly pointed to it", ar: "لأن بيمبرتون أشار إليه سراً" },
            { en: "She heard a click behind it", ar: "لأنها سمعت نقرة خلفه" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Ten Seconds",
        titleAr: "عشر ثوانٍ",
        lines: [
          {
            en: "Over tea, Lily told the story of Victor's lock again, for Claire, and made herself sound far more modest than she had really been.",
            ar: "على الشاي، روت ليلي حكاية قفل فيكتور من جديد لكلير، وجعلت نفسها تبدو أكثر تواضعاً بكثير مما كانت حقاً.",
          },
          {
            who: "Lily",
            en: "I opened it, said something slightly rude, and left. That was all.",
            ar: "فتحتُه، وقلتُ شيئاً فيه شيء من الوقاحة، وغادرت. هذا كل ما في الأمر.",
          },
          {
            who: "Pemberton",
            en: "Not quite all, madam. You also laughed. For at least ten seconds. He timed it.",
            ar: "ليس كل ما في الأمر يا سيدتي. لقد ضحكتِ أيضاً. عشر ثوانٍ على الأقل. وقد حسبها بالساعة.",
          },
          {
            en: "Lily put down her cup. She had never told anyone about the laugh. There had been only two people in that room: herself and Victor Hale.",
            ar: "وضعت ليلي فنجانها. لم تخبر أحداً قط عن الضحكة. لم يكن في تلك الغرفة سوى شخصين: هي وفيكتور هيل.",
          },
          {
            en: "As Pemberton collected the cups, she noticed a thin white scar across his right thumb, the kind an inventor might get from his own machine.",
            ar: "وبينما كان بيمبرتون يجمع الفناجين، لاحظت ندبة بيضاء رفيعة على إبهامه الأيمن، من النوع الذي قد يصاب به مخترع من آلته نفسها.",
          },
          {
            en: "When she looked up, Pemberton was watching her, and for the very first time since she had arrived, he blinked.",
            ar: "وحين رفعت نظرها، كان بيمبرتون يراقبها، ولأول مرة منذ وصولها، رمش بعينيه.",
          },
        ],
        question: {
          en: "Why did Lily suddenly put down her cup?",
          ar: "لماذا وضعت ليلي فنجانها فجأة؟",
          options: [
            { en: "The tea was much too hot", ar: "لأن الشاي كان ساخناً جداً" },
            { en: "Claire had insulted her", ar: "لأن كلير أهانتها" },
            {
              en: "Pemberton knew something only Victor could know",
              ar: "لأن بيمبرتون يعرف شيئاً لا يعرفه إلا فيكتور",
            },
            { en: "She had heard Webb on the stairs", ar: "لأنها سمعت ويب على الدرج" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What is Claire's real profession?",
      ar: "ما المهنة الحقيقية لكلير؟",
      options: [
        { en: "She is a forensic accountant", ar: "محاسبة جنائية" },
        { en: "She is a fitness influencer", ar: "مؤثرة في مجال اللياقة" },
        { en: "She is a lawyer like Webb", ar: "محامية مثل ويب" },
        { en: "She is a locksmith", ar: "صانعة أقفال" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "forensic",
        sentence: "I'm a ___ accountant.",
        hintAr: "جنائي، يخصّ التحقيق في الجرائم.",
      },
      {
        word: "alliance",
        sentence: "the three youngest people in the house had formed an ___",
        hintAr: "تحالف.",
      },
      {
        word: "distraction",
        sentence: "would be in charge of ___",
        hintAr: "إلهاء، تشتيت الانتباه.",
      },
      {
        word: "modest",
        sentence: "made herself sound far more ___ than she had really been",
        hintAr: "متواضع.",
      },
      {
        word: "scar",
        sentence: "she noticed a thin white ___ across his right thumb",
        hintAr: "ندبة، أثر جرح قديم.",
      },
    ],
  },
  {
    slug: "the-man-who-served-the-tea",
    order: 17,
    level: "B2",
    tone: "funny",
    icon: "map",
    title: "The Man Who Served the Tea",
    titleAr: "الرجل الذي قدّم الشاي",
    summary:
      "The butler takes off his wig, a dead man explains himself, and on the last morning someone is missing.",
    summaryAr: "ينزع كبير الخدم شعره المستعار، ويشرح رجل ميت نفسه، وفي الصباح الأخير يختفي أحدهم.",
    cast: { Lily: "ash", Victor: "calm-male", Brandon: "russ", Claire: "zara" },
    sections: [
      {
        title: "The Wig",
        titleAr: "الشعر المستعار",
        lines: [
          {
            who: "Lily",
            en: "How long have you worked here, Pemberton?",
            ar: "منذ متى تعمل هنا يا بيمبرتون؟",
          },
          { en: "Six weeks, madam, said the butler.", ar: "ستة أسابيع يا سيدتي، قال كبير الخدم." },
          {
            who: "Lily",
            en: "And before that, you spent eleven months designing a lock that I opened in forty seconds.",
            ar: "وقبل ذلك، أمضيتَ أحد عشر شهراً في تصميم قفل فتحتُه في أربعين ثانية.",
          },
          {
            en: "For a while he said nothing. Then he removed his silver wig, laid it carefully on the tray, and sighed like a man taking off tight shoes.",
            ar: "ظلّ صامتاً لحظة طويلة. ثم نزع شعره المستعار الفضي، ووضعه بعناية على الصينية، وتنهّد كرجل يخلع حذاءً ضيقاً.",
          },
          {
            who: "Victor",
            en: "Thirty-eight seconds, actually. I rounded it up to protect my pride.",
            ar: "ثمانٍ وثلاثون ثانية في الحقيقة. قرّبتُ الرقم إلى الأعلى لأحمي كبريائي.",
          },
          {
            who: "Brandon",
            en: "Uncle Victor? You're alive? I bought a whole funeral outfit!",
            ar: "عمي فيكتور؟ أنت حيّ؟ لقد اشتريتُ طقماً كاملاً للجنازة!",
          },
        ],
        question: {
          en: "What does Victor's correction to 'thirty-eight seconds' show?",
          ar: "ماذا يُظهر تصحيح فيكتور إلى «ثمانٍ وثلاثين ثانية»؟",
          options: [
            { en: "He had forgotten the real time", ar: "أنه نسي الوقت الحقيقي" },
            {
              en: "The defeat still mattered to him enough to remember exactly",
              ar: "أن الهزيمة ما زالت تهمّه إلى حدّ أنه يتذكّرها بالضبط",
            },
            { en: "He wanted Lily to feel ashamed", ar: "أنه أراد أن تخجل ليلي" },
            { en: "He had timed Lily with a broken watch", ar: "أنه حسب وقت ليلي بساعة معطّلة" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Why?",
        titleAr: "لماذا؟",
        lines: [
          {
            who: "Claire",
            en: "You faked your own death. Do you have any idea what that does to a family?",
            ar: "زيّفتَ موتك. هل لديك أدنى فكرة عمّا يفعله ذلك بعائلة؟",
          },
          {
            who: "Victor",
            en: "It shows you who they really are. And it brought you back, Claire, which nothing else had managed in ten years.",
            ar: "إنه يُريك حقيقتهم. وقد أعادكِ يا كلير، وهو ما لم ينجح فيه شيء آخر طوال عشر سنوات.",
          },
          {
            who: "Victor",
            en: "I knew Webb was stealing, but I needed him to try for the vault. A guilty man always returns to the scene of his future crime.",
            ar: "كنتُ أعرف أن ويب يسرق، لكني احتجتُ أن يحاول الوصول إلى القبو. فالمذنب يعود دائماً إلى مسرح جريمته المقبلة.",
          },
          { who: "Brandon", en: "That's not a saying.", ar: "هذا ليس مثلاً معروفاً." },
          {
            who: "Victor",
            en: "It is now. I'm a genius; I'm allowed to invent sayings.",
            ar: "صار مثلاً الآن. أنا عبقري؛ ويحقّ لي أن أخترع الأمثال.",
          },
          {
            en: "Claire looked as if she wanted to shout at him and hug him at the same time. In the end she did neither; she simply poured him a cup of his own tea.",
            ar: "بدت كلير كأنها تريد أن تصرخ في وجهه وتعانقه في الوقت نفسه. وفي النهاية لم تفعل هذا ولا ذاك؛ بل صبّت له ببساطة فنجاناً من شايه هو.",
          },
        ],
        question: {
          en: "What does Claire pouring Victor a cup of tea suggest?",
          ar: "ماذا يوحي صبّ كلير فنجان شاي لفيكتور؟",
          options: [
            { en: "She wanted to poison him", ar: "أنها أرادت أن تسمّمه" },
            {
              en: "She had decided to work as the new butler",
              ar: "أنها قرّرت أن تعمل كبيرة خدم جديدة",
            },
            { en: "She was too angry to speak", ar: "أنها كانت غاضبة جداً لتتكلم" },
            { en: "She was beginning to forgive him", ar: "أنها بدأت تسامحه" },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "The Sixth Door",
        titleAr: "الباب السادس",
        lines: [
          {
            en: "At noon the sixth door opened onto a room the size of a wardrobe, completely empty except for a small screen on the wall.",
            ar: "عند الظهر انفتح الباب السادس على غرفة بحجم خزانة ملابس، فارغة تماماً إلا من شاشة صغيرة على الجدار.",
          },
          {
            en: "The screen showed the corridor upstairs, live, and on it a man in a long coat was walking quickly towards Lily's room.",
            ar: "كانت الشاشة تعرض الممر في الطابق العلوي مباشرة، وعليها رجل يرتدي معطفاً طويلاً يمشي مسرعاً نحو غرفة ليلي.",
          },
          {
            who: "Victor",
            en: "Ah. Mr. Webb has decided not to wait for Sunday.",
            ar: "آه. يبدو أن السيد ويب قرّر ألّا ينتظر يوم الأحد.",
          },
          {
            en: "By the time they had run back up the stone stairs, the corridor was empty, and so was Lily's room.",
            ar: "وحين صعدوا الدرج الحجري ركضاً، كان الممر فارغاً، وكذلك غرفة ليلي.",
          },
          {
            en: "Her jacket lay on the floor with its lining slit open by a knife, and the real brass key was gone.",
            ar: "كانت سترتها ملقاة على الأرض وبطانتها مشقوقة بسكين، والمفتاح النحاسي الحقيقي قد اختفى.",
          },
          {
            who: "Lily",
            en: "He took it. The real one. I'm the worst locksmith in the entire history of keys.",
            ar: "أخذه. الحقيقي. أنا أسوأ صانعة أقفال في تاريخ المفاتيح كله.",
          },
        ],
        question: {
          en: "Why did Victor say that Webb had 'decided not to wait for Sunday'?",
          ar: "لماذا قال فيكتور إن ويب «قرّر ألّا ينتظر يوم الأحد»؟",
          options: [
            {
              en: "Webb was leaving the house to go home",
              ar: "لأن ويب كان يغادر البيت عائداً إلى منزله",
            },
            {
              en: "Webb was going to take the key before the last day",
              ar: "لأن ويب كان سيأخذ المفتاح قبل اليوم الأخير",
            },
            { en: "Webb had forgotten what day it was", ar: "لأن ويب نسي أي يوم هو" },
            {
              en: "Webb wanted to open the sixth door himself",
              ar: "لأن ويب أراد أن يفتح الباب السادس بنفسه",
            },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "Sunday",
        titleAr: "الأحد",
        lines: [
          {
            en: "Nobody slept. At dawn on Sunday, Brandon went to wake his uncle with a coffee and came back without the coffee and without his smile.",
            ar: "لم ينم أحد. وعند فجر الأحد ذهب براندون ليوقظ عمه بفنجان قهوة، فعاد بلا قهوة وبلا ابتسامة.",
          },
          {
            who: "Brandon",
            en: "He's gone. His bed hasn't been slept in, and there's a note on the pillow.",
            ar: "لقد اختفى. لم ينم أحد في سريره، وهناك ورقة على الوسادة.",
          },
          {
            en: "The note was typed, like the one Brandon had found under his door, and it was very short.",
            ar: "كانت الورقة مطبوعة، مثل تلك التي وجدها براندون تحت بابه، وكانت قصيرة جداً.",
          },
          {
            en: "It said: The old man is with me. Open the seventh door and bring me what is inside, or you will never see him again.",
            ar: "كان مكتوباً فيها: العجوز معي. افتحوا الباب السابع وأحضروا لي ما بداخله، وإلا فلن تروه مرة أخرى.",
          },
          { who: "Claire", en: "Webb.", ar: "ويب." },
          {
            en: "Lily looked at the clock. The seventh lock would open at noon, and she had six hours to work out how to beat a door without its key.",
            ar: "نظرت ليلي إلى الساعة. سيُفتح القفل السابع عند الظهر، وأمامها ست ساعات لتكتشف كيف تتغلّب على باب من دون مفتاحه.",
          },
        ],
        question: {
          en: "What did the note on the pillow demand?",
          ar: "ماذا طلبت الورقة التي على الوسادة؟",
          options: [
            { en: "Fifty thousand dollars by noon", ar: "خمسين ألف دولار قبل الظهر" },
            { en: "That everyone leave the house at once", ar: "أن يغادر الجميع البيت فوراً" },
            {
              en: "The contents of the room behind the seventh door",
              ar: "محتويات الغرفة خلف الباب السابع",
            },
            { en: "That Lily give back the brass key", ar: "أن تعيد ليلي المفتاح النحاسي" },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Why had Victor faked his death?",
      ar: "لماذا زيّف فيكتور موته؟",
      options: [
        { en: "To escape from the people he owed money to", ar: "ليهرب ممّن يدين لهم بالمال" },
        {
          en: "To see who his family really were and draw Webb to the vault",
          ar: "ليرى حقيقة عائلته ويستدرج ويب إلى القبو",
        },
        { en: "To test a new kind of wig", ar: "ليجرّب نوعاً جديداً من الشعر المستعار" },
        {
          en: "To give Brandon a reason to buy new clothes",
          ar: "ليعطي براندون سبباً لشراء ملابس جديدة",
        },
      ],
      answer: 1,
    },
    words: [
      { word: "wig", sentence: "Then he removed his silver ___", hintAr: "شعر مستعار." },
      {
        word: "pride",
        sentence: "I rounded it up to protect my ___.",
        hintAr: "الكبرياء، الاعتزاز بالنفس.",
      },
      { word: "faked", sentence: "You ___ your own death.", hintAr: "زيّف، ادّعى كذباً." },
      { word: "genius", sentence: "I'm a ___; I'm allowed to invent sayings.", hintAr: "عبقري." },
      {
        word: "lining",
        sentence: "Her jacket lay on the floor with its ___ slit open by a knife",
        hintAr: "بطانة الثوب من الداخل.",
      },
    ],
  },
  {
    slug: "the-seventh-lock",
    order: 18,
    level: "B2",
    tone: "inspiring",
    icon: "heart",
    title: "The Seventh Lock",
    titleAr: "القفل السابع",
    summary:
      "A padlock, a door without a keyhole, and what Victor Hale really left behind. The last episode.",
    summaryAr: "قفل معلّق، وباب بلا ثقب مفتاح، وما تركه فيكتور هيل حقاً. الحلقة الأخيرة.",
    cast: {
      Lily: "ash",
      Victor: "calm-male",
      Brandon: "russ",
      Claire: "zara",
      "Mr. Webb": "david",
    },
    sections: [
      {
        title: "Two Pairs of Feet",
        titleAr: "زوجان من الأقدام",
        lines: [
          {
            en: "It was Brandon, of all people, who noticed that the dust on the stairs to the wine cellar had been disturbed by two pairs of feet, one of them dragging.",
            ar: "كان براندون، من بين الجميع، هو من لاحظ أن الغبار على درج قبو النبيذ قد بعثرته خطوات قدمين اثنتين، إحداهما تُجَرّ جرّاً.",
          },
          {
            en: "Behind a rack of very old wine, Victor sat tied to a chair, furious but entirely unharmed, still wearing half of his butler's uniform.",
            ar: "خلف رفّ من النبيذ القديم جداً، كان فيكتور مربوطاً إلى كرسي، غاضباً لكن سليماً تماماً، وما زال يرتدي نصف زيّ كبير الخدم.",
          },
          {
            who: "Victor",
            en: "Took you long enough. He locked me in with a padlock. A cheap padlock! It's an insult to my profession.",
            ar: "تأخرتم كثيراً. حبسني بقفل معلّق. قفل رخيص! إنها إهانة لمهنتي.",
          },
          {
            en: "Lily opened it before he had finished complaining.",
            ar: "فتحته ليلي قبل أن يُنهي تذمّره.",
          },
          { who: "Lily", en: "Twelve seconds.", ar: "اثنتا عشرة ثانية." },
          { who: "Victor", en: "Show-off.", ar: "مُتباهية." },
          {
            en: "But Webb was not in the cellar. He was already waiting below, in front of the last door, clutching the stolen key.",
            ar: "لكن ويب لم يكن في القبو. كان ينتظر بالفعل في الأسفل أمام الباب الأخير، قابضاً على المفتاح المسروق.",
          },
        ],
        question: {
          en: "Why did Victor call the padlock an insult?",
          ar: "لماذا وصف فيكتور القفل المعلّق بأنه إهانة؟",
          options: [
            { en: "Because it had hurt his wrists", ar: "لأنه آلم معصميه" },
            { en: "Because Webb had stolen it from him", ar: "لأن ويب سرقه منه" },
            { en: "Because it was locked from the inside", ar: "لأنه كان مقفلاً من الداخل" },
            {
              en: "Because a famous lock designer had been held by a cheap lock",
              ar: "لأن مصمّم أقفال مشهوراً حُبس بقفل رخيص",
            },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "A Door Without a Keyhole",
        titleAr: "باب بلا ثقب مفتاح",
        lines: [
          {
            en: "At noon the four of them descended into the vault together. Webb turned and held up the stolen key as if it were a trophy.",
            ar: "عند الظهر نزل الأربعة إلى القبو معاً. فاستدار ويب ورفع المفتاح المسروق كأنه كأس بطولة.",
          },
          {
            who: "Mr. Webb",
            en: "No more games, Victor. I open this door, I take the records, and I walk out. Nobody needs to get hurt.",
            ar: "كفى ألعاباً يا فيكتور. أفتح هذا الباب، وآخذ السجلات، وأخرج. لا داعي لأن يتأذى أحد.",
          },
          {
            en: "He stepped up to the seventh door and searched for the keyhole. He searched for a long time. There wasn't one.",
            ar: "تقدّم نحو الباب السابع وبحث عن ثقب المفتاح. بحث طويلاً. لم يكن هناك ثقب.",
          },
          {
            who: "Victor",
            en: "Trust the doors, not the people, Webb. That key opens my garden shed. I gave it to Lily precisely so that someone would steal it.",
            ar: "ثِق بالأبواب لا بالناس يا ويب. ذلك المفتاح يفتح كوخ حديقتي. أعطيتُه لليلي بالضبط كي يسرقه أحدهم.",
          },
          { who: "Mr. Webb", en: "Then how does it open?", ar: "إذن كيف يُفتح؟" },
          {
            who: "Lily",
            en: "The way Victor learned from me. You listen to it.",
            ar: "بالطريقة التي تعلّمها فيكتور مني. تُصغي إليه.",
          },
        ],
        question: {
          en: "Why had Victor given Lily the brass key?",
          ar: "لماذا أعطى فيكتور ليلي المفتاح النحاسي؟",
          options: [
            { en: "It opened the seventh door", ar: "لأنه يفتح الباب السابع" },
            {
              en: "As bait, so that the thief would reveal himself",
              ar: "كطُعم، كي يكشف اللص نفسه",
            },
            { en: "Because she needed a key for her shop", ar: "لأنها احتاجت مفتاحاً لمحلّها" },
            { en: "To pay her for changing his lock", ar: "ليدفع لها أجر تغيير قفله" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Thirty-eight Seconds",
        titleAr: "ثمانٍ وثلاثون ثانية",
        lines: [
          {
            en: "Lily pressed her ear to the cold steel and tapped it gently, the way she had tapped Victor's famous lock two years earlier, listening for the hollow places.",
            ar: "ألصقت ليلي أذنها بالفولاذ البارد ونقرت عليه برفق، كما نقرت على قفل فيكتور الشهير قبل سنتين، مُصغيةً إلى المواضع المجوّفة.",
          },
          {
            en: "Webb watched, sweating, while Claire very calmly took out her phone and began to record.",
            ar: "كان ويب يراقب وهو يتصبّب عرقاً، بينما أخرجت كلير هاتفها بهدوء شديد وبدأت التسجيل.",
          },
          {
            en: "After thirty-eight seconds, which Victor counted out loud, something inside the door clicked, and the heavy steel swung slowly inward.",
            ar: "بعد ثمانٍ وثلاثين ثانية، عدّها فيكتور بصوت عالٍ، طقطق شيء داخل الباب، وانفتح الفولاذ الثقيل ببطء إلى الداخل.",
          },
          {
            en: "Webb pushed past them all and ran into the room. Lily simply let go of the door, and it closed behind him with a deep, satisfying thud.",
            ar: "دفعهم ويب جميعاً واندفع إلى الغرفة. فتركت ليلي الباب ببساطة، فانغلق خلفه بصوت عميق مُرضٍ.",
          },
          {
            who: "Victor",
            en: "That chamber only opens from the outside. I designed it for exactly this moment, and I must say I'm rather proud of it.",
            ar: "تلك الغرفة لا تُفتح إلا من الخارج. صمّمتُها لهذه اللحظة بالضبط، ولا بدّ أن أقول إنني فخور بها إلى حدّ ما.",
          },
          {
            who: "Claire",
            en: "And the police are already on their way. I called them at dawn.",
            ar: "والشرطة في طريقها إلى هنا بالفعل. اتصلتُ بهم عند الفجر.",
          },
        ],
        question: {
          en: "Why did Lily let Webb run into the room?",
          ar: "لماذا تركت ليلي ويب يندفع إلى الغرفة؟",
          options: [
            { en: "She was too frightened to stop him", ar: "لأنها كانت خائفة جداً لتوقفه" },
            { en: "She wanted him to bring out the records", ar: "لأنها أرادت أن يُخرج السجلات" },
            {
              en: "She knew the room could only be opened from outside",
              ar: "لأنها كانت تعرف أن الغرفة لا تُفتح إلا من الخارج",
            },
            { en: "She had not noticed him", ar: "لأنها لم تلاحظه" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "What Was Inside",
        titleAr: "ما كان في الداخل",
        lines: [
          {
            en: "When the police had led Mr. Webb away, still shouting about his rights, the four of them opened the door again and went in together.",
            ar: "وبعد أن اقتادت الشرطة السيد ويب وهو ما زال يصرخ مطالباً بحقوقه، فتح الأربعة الباب مجدداً ودخلوا معاً.",
          },
          {
            en: "There was no gold and no money, only the foundation's original records, a workbench covered in drawings, and a large envelope with three names on it.",
            ar: "لم يكن هناك ذهب ولا مال، بل سجلات المؤسسة الأصلية فقط، وطاولة عمل مغطاة بالرسوم، وظرف كبير عليه ثلاثة أسماء.",
          },
          {
            who: "Victor",
            en: "I gave my fortune to the schools years ago. What's left is this house, my patents and my workshop, and I'd like the three of you to run them.",
            ar: "وهبتُ ثروتي للمدارس منذ سنوات. ما تبقّى هو هذا البيت، وبراءات اختراعي، وورشتي، وأودّ أن تديروها أنتم الثلاثة.",
          },
          {
            who: "Brandon",
            en: "Do patents come in cash, or...?",
            ar: "هل تأتي براءات الاختراع نقداً، أم...؟",
          },
          {
            who: "Victor",
            en: "They come in hard work, Brandon. You'll hate it at first, and then you'll be extremely good at it.",
            ar: "تأتي على شكل عمل شاقّ يا براندون. ستكرهه في البداية، ثم ستصبح بارعاً فيه جداً.",
          },
          {
            en: "Lily looked at the drawings on the bench: locks she had never seen, cleverer than anything in the world, each with a few words in the corner.",
            ar: "نظرت ليلي إلى الرسوم على الطاولة: أقفال لم ترَ مثلها قط، أذكى من أي شيء في العالم، على زاوية كل منها ملاحظة صغيرة.",
          },
          {
            en: "Every note said the same thing, in Victor's tiny, impatient handwriting: Ask Lily if she can open this one.",
            ar: "وكانت كل ملاحظة تقول الشيء نفسه، بخط فيكتور الصغير المستعجل: اسألوا ليلي إن كانت تستطيع فتح هذا.",
          },
        ],
        question: {
          en: "What do the notes on the drawings tell us about Victor's feelings for Lily?",
          ar: "ماذا تخبرنا الملاحظات على الرسوم عن مشاعر فيكتور تجاه ليلي؟",
          options: [
            {
              en: "He still wanted revenge for his lost pride",
              ar: "أنه ما زال يريد الانتقام لكبريائه الجريح",
            },
            { en: "He did not trust her at all", ar: "أنه لا يثق بها على الإطلاق" },
            {
              en: "He wanted her to stop being a locksmith",
              ar: "أنه أراد أن تتوقف عن صنع الأقفال",
            },
            {
              en: "She was the person whose judgement he respected most",
              ar: "أنها الشخص الذي يحترم رأيه أكثر من أي أحد",
            },
          ],
          answer: 3,
          evidence: 6,
        },
      },
    ],
    closing: {
      en: "What was really behind the seventh door?",
      ar: "ما الذي كان حقاً خلف الباب السابع؟",
      options: [
        { en: "Gold and four million dollars", ar: "ذهب وأربعة ملايين دولار" },
        {
          en: "Records, drawings and an envelope, but no money",
          ar: "سجلات ورسوم وظرف، لكن بلا مال",
        },
        { en: "Victor's real butler", ar: "كبير الخدم الحقيقي لفيكتور" },
        { en: "Nothing at all", ar: "لا شيء على الإطلاق" },
      ],
      answer: 1,
    },
    words: [
      { word: "unharmed", sentence: "furious but entirely ___", hintAr: "سليم، لم يُصَب بأذى." },
      { word: "padlock", sentence: "He locked me in with a ___.", hintAr: "قفل معلّق." },
      {
        word: "trophy",
        sentence: "held up the stolen key as if it were a ___",
        hintAr: "كأس الفوز، جائزة.",
      },
      {
        word: "hollow",
        sentence: "listening for the ___ places",
        hintAr: "مجوَّف، فارغ من الداخل.",
      },
      {
        word: "patents",
        sentence: "What's left is this house, my ___ and my workshop",
        hintAr: "براءات الاختراع.",
      },
    ],
  },
];

export const LOCK_EXAMS: Record<string, PassageExamSeed> = {
  "whoever-opens-the-door": [
    q(
      "When did strangers usually call Lily?",
      "متى كان الغرباء يتصلون بليلي عادةً؟",
      2,
      ["Early in the morning, before work", "في الصباح الباكر قبل العمل"],
      ["Only at weekends", "في عطلات نهاية الأسبوع فقط"],
      ["At midnight, when they were locked out", "في منتصف الليل حين يُحبَسون خارج بيوتهم"],
      ["Never, she found her own customers", "لم يتصلوا قط، فهي تبحث عن زبائنها بنفسها"],
    ),
    tf(
      "Brandon filmed himself while people offered their condolences.",
      "صوّر براندون نفسه بينما كان الناس يقدّمون التعازي.",
      true,
    ),
    q(
      "What was Lily wearing when she arrived at the reading of the will?",
      "ماذا كانت ليلي ترتدي حين وصلت إلى قراءة الوصية؟",
      0,
      ["An orange jacket with her company's name", "سترة برتقالية عليها اسم شركتها"],
      ["A black suit", "بدلة سوداء"],
      ["A red hat", "قبعة حمراء"],
      ["A butler's uniform", "زيّ كبير الخدم"],
    ),
    tf(
      "The estate will be divided equally between Brandon and Claire.",
      "ستُقسَّم التركة بالتساوي بين براندون وكلير.",
      false,
    ),
    q(
      "What did Lily see from her window that night?",
      "ماذا رأت ليلي من نافذتها في تلك الليلة؟",
      3,
      ["A car leaving the mansion", "سيارة تغادر القصر"],
      ["Mr. Webb burning a letter", "السيد ويب يحرق رسالة"],
      ["Brandon running on the beach", "براندون يركض على الشاطئ"],
      ["A light moving across the garden", "ضوءاً يتحرك عبر الحديقة"],
    ),
  ],
  "forty-seconds": [
    tf(
      "Victor had spent eleven months designing the lock that Lily opened.",
      "أمضى فيكتور أحد عشر شهراً في تصميم القفل الذي فتحته ليلي.",
      true,
    ),
    q(
      "What did Lily call Victor's lock two years ago?",
      "بماذا وصفت ليلي قفل فيكتور قبل سنتين؟",
      1,
      ["The strongest lock in the country", "أقوى قفل في البلد"],
      ["The most beautiful rubbish she had ever seen", "أجمل خردة رأتها في حياتها"],
      ["A copy of an old design", "نسخة من تصميم قديم"],
      ["Too expensive for a house", "أغلى من أن يوضع في بيت"],
    ),
    q(
      "Where did Brandon keep his crowbar?",
      "أين كان براندون يحتفظ بالعتلة؟",
      3,
      ["Under his bed", "تحت سريره"],
      ["In the library", "في المكتبة"],
      ["In his car", "في سيارته"],
      ["In his gym bag", "في حقيبة النادي الرياضي"],
    ),
    tf(
      "The second door was made of oak, like the first.",
      "كان الباب الثاني من خشب البلوط مثل الأول.",
      false,
    ),
    q(
      "What did the trail on the carpet smell of?",
      "ما رائحة الأثر الذي كان على السجادة؟",
      0,
      ["Vanilla", "الفانيليا"],
      ["Coffee", "القهوة"],
      ["Sea water", "ماء البحر"],
      ["Smoke", "الدخان"],
    ),
  ],
  "the-sleepwalker": [
    q(
      "What was Brandon doing when Lily found him?",
      "ماذا كان براندون يفعل حين وجدته ليلي؟",
      2,
      ["Sleeping in his bed", "ينام في سريره"],
      ["Making a smoothie", "يحضّر عصيراً"],
      ["Doing push-ups", "يمارس تمارين الضغط"],
      ["Typing a note", "يطبع ورقة"],
    ),
    tf(
      "The note offered Brandon fifty thousand dollars for the key.",
      "عرضت الورقة على براندون خمسين ألف دولار مقابل المفتاح.",
      true,
    ),
    q(
      "Why did Brandon need money?",
      "لماذا كان براندون بحاجة إلى المال؟",
      0,
      ["His smoothie brand had failed", "لأن علامته التجارية للعصائر فشلت"],
      ["He wanted to buy the mansion", "لأنه أراد شراء القصر"],
      ["He had lost his car", "لأنه أضاع سيارته"],
      ["He owed money to Mr. Webb", "لأنه مدين للسيد ويب"],
    ),
    tf(
      "The second door opened on the very first attempt.",
      "انفتح الباب الثاني من المحاولة الأولى.",
      false,
    ),
    q(
      "What had Lily made the decoy key from?",
      "مِمّ صنعت ليلي المفتاح المزيّف؟",
      3,
      ["A fork", "شوكة"],
      ["A coin", "قطعة نقدية"],
      ["A gold pen", "قلم ذهبي"],
      ["A spoon", "ملعقة"],
    ),
  ],
  "fifty-thousand-dollars": [
    tf(
      "The room was so quiet at breakfast that everyone could hear the sea.",
      "كانت الغرفة هادئة جداً على الفطور حتى إن الجميع كانوا يسمعون البحر.",
      true,
    ),
    q(
      "What kind of charity is the Hale Foundation?",
      "ما نوع الجمعية الخيرية التي تمثّلها مؤسسة هيل؟",
      3,
      ["It protects old bridges", "تحمي الجسور القديمة"],
      ["It helps locksmiths find work", "تساعد صانعي الأقفال على إيجاد عمل"],
      ["It pays for hospitals", "تموّل المستشفيات"],
      ["It builds schools", "تبني المدارس"],
    ),
    q(
      "How much money is said to have been taken?",
      "كم يُقال إن المبلغ المأخوذ؟",
      0,
      ["Four million dollars", "أربعة ملايين دولار"],
      ["Fifty thousand dollars", "خمسون ألف دولار"],
      ["Forty million dollars", "أربعون مليون دولار"],
      ["Three hundred dollars", "ثلاثمئة دولار"],
    ),
    tf(
      "Victor's favourite book was an exciting novel about pirates.",
      "كان كتاب فيكتور المفضّل رواية مثيرة عن القراصنة.",
      false,
    ),
    q(
      "How old was the girl in the photograph?",
      "كم كان عمر الفتاة في الصورة؟",
      2,
      ["About five", "خمس سنوات تقريباً"],
      ["About sixteen", "ست عشرة سنة تقريباً"],
      ["About ten", "عشر سنوات تقريباً"],
      ["About twenty", "عشرون سنة تقريباً"],
    ),
  ],
  "claires-handwriting": [
    q(
      "How long had Claire and Victor not spoken before his phone call?",
      "كم مضى على آخر حديث بين كلير وفيكتور قبل اتصاله؟",
      1,
      ["Two years", "سنتان"],
      ["Ten years", "عشر سنوات"],
      ["Six weeks", "ستة أسابيع"],
      ["One month", "شهر واحد"],
    ),
    tf(
      "The copied payments went to a company in a lawyer's name.",
      "ذهبت الدفعات المنسوخة إلى شركة باسم محامٍ.",
      true,
    ),
    q(
      "How many times did someone copy Claire's method?",
      "كم مرة نسخ أحدهم طريقة كلير؟",
      3,
      ["Twice", "مرتين"],
      ["Seven times", "سبع مرات"],
      ["Forty times", "أربعين مرة"],
      ["Twenty-two times", "اثنتين وعشرين مرة"],
    ),
    tf(
      "Lily opened dozens of drawers before she found the handle.",
      "فتحت ليلي عشرات الأدراج قبل أن تجد المقبض.",
      false,
    ),
    q(
      "What was written on the mirror behind the fifth door?",
      "ماذا كان مكتوباً على المرآة خلف الباب الخامس؟",
      2,
      ["Trust the doors", "ثِق بالأبواب"],
      ["You are too late", "لقد تأخرتَ كثيراً"],
      ["Look behind you", "انظر خلفك"],
      ["Open the seventh door", "افتح الباب السابع"],
    ),
  ],
  "the-man-who-served-the-tea": [
    tf(
      "Pemberton had worked at the mansion for six weeks.",
      "كان بيمبرتون يعمل في القصر منذ ستة أسابيع.",
      true,
    ),
    q(
      "What had Brandon bought for the funeral?",
      "ماذا اشترى براندون للجنازة؟",
      0,
      ["A whole outfit", "طقماً كاملاً"],
      ["Flowers", "زهوراً"],
      ["A new camera", "كاميرا جديدة"],
      ["A gold pen", "قلماً ذهبياً"],
    ),
    q(
      "What was inside the room behind the sixth door?",
      "ماذا كان داخل الغرفة خلف الباب السادس؟",
      2,
      ["A wall of drawers", "جدار من الأدراج"],
      ["A mirror", "مرآة"],
      ["Only a small screen", "شاشة صغيرة فقط"],
      ["The foundation's records", "سجلات المؤسسة"],
    ),
    tf(
      "The note on the pillow was handwritten by Victor.",
      "كتب فيكتور الورقة التي على الوسادة بخط يده.",
      false,
    ),
    q(
      "How many hours did Lily have before the seventh lock opened?",
      "كم ساعة كانت أمام ليلي قبل أن يُفتح القفل السابع؟",
      3,
      ["Two", "ساعتان"],
      ["Twelve", "اثنتا عشرة ساعة"],
      ["Ten", "عشر ساعات"],
      ["Six", "ست ساعات"],
    ),
  ],
  "the-seventh-lock": [
    q(
      "Where did they find Victor?",
      "أين وجدوا فيكتور؟",
      0,
      ["In the wine cellar", "في قبو النبيذ"],
      ["In the greenhouse", "في البيت الزجاجي"],
      ["In the garden shed", "في كوخ الحديقة"],
      ["Behind the seventh door", "خلف الباب السابع"],
    ),
    tf(
      "Lily needed twelve seconds to open the padlock.",
      "احتاجت ليلي اثنتي عشرة ثانية لتفتح القفل المعلّق.",
      true,
    ),
    q(
      "What did the brass key actually open?",
      "ماذا كان المفتاح النحاسي يفتح في الحقيقة؟",
      2,
      ["The wine cellar", "قبو النبيذ"],
      ["Webb's office", "مكتب ويب"],
      ["The garden shed", "كوخ الحديقة"],
      ["The front door", "الباب الأمامي"],
    ),
    tf(
      "Claire called the police after Webb was locked in.",
      "اتصلت كلير بالشرطة بعد أن حُبس ويب.",
      false,
    ),
    q(
      "Where had Victor's fortune gone?",
      "أين ذهبت ثروة فيكتور؟",
      3,
      ["Mr. Webb had stolen all of it", "سرقها السيد ويب كلها"],
      ["It was hidden in the garden", "كانت مخبأة في الحديقة"],
      ["He had spent it on his locks", "أنفقها على أقفاله"],
      ["He had given it to the schools", "وهبها للمدارس"],
    ),
  ],
};
