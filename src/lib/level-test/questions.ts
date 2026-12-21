/**
 * Every question of the level test (permission levelTest), by stage of the words road. The words are the
 * road's own; the wrong choices were written by hand, so none of them can also be true. The first choice
 * is always the right one (the screen shuffles them). Sentences to write are all recorded on the site.
 */

/** [word, right meaning, wrong meaning, wrong meaning] */
export type ChoiceRow = readonly [string, string, string, string];
/** [sentence with ___, right word, wrong word, wrong word, the right word's meaning] */
export type FillRow = readonly [string, string, string, string, string];
/** [word, meaning] */
export type PairRow = readonly [string, string];
/** [English, Arabic] */
export type WriteRow = readonly [string, string];

export interface StageQuestions {
  meaning: readonly ChoiceRow[];
  listen: readonly ChoiceRow[];
  match: readonly PairRow[];
  fill: readonly FillRow[];
  write: readonly WriteRow[];
}

/** Index 0 is stage 1. */
export const STAGE_QUESTIONS: readonly StageQuestions[] = [
  {
    meaning: [
      ["father", "أب", "أخ", "ابن"],
      ["start", "يبدأ", "ينتهي", "يتوقف"],
      ["bad", "سيئ", "جيد", "جديد"],
      ["last", "الأخير", "الأول", "الجديد"],
      ["room", "غرفة", "باب", "بيت"],
      ["good", "جيد", "سيئ", "كبير"],
      ["make", "يصنع", "يأخذ", "يذهب"],
      ["sure", "متأكد", "سعيد", "متعب"],
      ["time", "وقت", "مكان", "اسم"],
      ["give", "يعطي", "يأخذ", "يطلب"],
      ["say", "يقول", "يسمع", "يكتب"],
    ],
    listen: [
      ["write", "يكتب", "يقرأ", "يتكلم"],
      ["remember", "يتذكر", "ينسى", "يفكر"],
      ["woman", "امرأة", "رجل", "طفل"],
    ],
    match: [
      ["door", "باب"],
      ["family", "عائلة"],
      ["money", "مال"],
      ["day", "يوم"],
    ],
    fill: [
      ["I can't ___ my keys anywhere.", "find", "hear", "play", "يجد"],
      ["Please ___ your name on this paper.", "write", "live", "want", "يكتب"],
    ],
    write: [
      ["Where are you going?", "إلى أين أنت ذاهب؟"],
      ["How do you know?", "كيف تعرف؟"],
      ["Can you hear me now?", "هل تسمعني الآن؟"],
    ],
  },
  {
    meaning: [
      ["son", "ابن", "أب", "أخ"],
      ["again", "مرة أخرى", "دائماً", "أحياناً"],
      ["kitchen", "مطبخ", "حمّام", "غرفة نوم"],
      ["team", "فريق", "لاعب", "مباراة"],
      ["after", "بعد", "قبل", "تحت"],
      ["before", "قبل", "بعد", "فوق"],
      ["holiday", "عطلة", "مدرسة", "عمل"],
      ["bed", "سرير", "كرسي", "طاولة"],
      ["moment", "لحظة", "سنة", "أسبوع"],
      ["sleep", "ينام", "يستيقظ", "يأكل"],
      ["group", "مجموعة", "شخص", "صديق"],
    ],
    listen: [
      ["police", "شرطة", "مستشفى", "مدرسة"],
      ["birthday", "عيد ميلاد", "عرس", "عطلة"],
      ["summer", "صيف", "شتاء", "ربيع"],
    ],
    match: [
      ["window", "نافذة"],
      ["chair", "كرسي"],
      ["breakfast", "فطور"],
      ["sister", "أخت"],
    ],
    fill: [
      ["Please ___ your hands before dinner.", "wash", "cook", "pay", "يغسل"],
      ["Open the ___, it's warm in here.", "window", "chair", "baby", "نافذة"],
    ],
    write: [
      ["What's in the box?", "ماذا يوجد في الصندوق؟"],
      ["When is your birthday?", "متى عيد ميلادك؟"],
      ["Is that your sister?", "هل هذه أختك؟"],
    ],
  },
  {
    meaning: [
      ["bus", "حافلة", "قطار", "طائرة"],
      ["business", "عمل تجاري", "دراسة", "سفر"],
      ["eye", "عين", "أذن", "أنف"],
      ["hot", "حار", "بارد", "جاف"],
      ["body", "جسم", "رأس", "وجه"],
      ["hand", "يد", "قدم", "رأس"],
      ["idea", "فكرة", "مشكلة", "سؤال"],
      ["sit", "يجلس", "يقف", "يمشي"],
      ["road", "طريق", "جسر", "بيت"],
      ["agree", "يوافق", "يرفض", "يسأل"],
      ["wish", "يتمنى", "يخاف", "ينسى"],
    ],
    listen: [
      ["problem", "مشكلة", "حل", "فكرة"],
      ["health", "صحة", "مرض", "طعام"],
      ["manager", "مدير", "موظف", "زبون"],
    ],
    match: [
      ["airport", "مطار"],
      ["hungry", "جائع"],
      ["street", "شارع"],
      ["story", "قصة"],
    ],
    fill: [
      ["We arrived at the ___ two hours early.", "airport", "story", "arm", "مطار"],
      ["The baby started to ___ when she was hungry.", "cry", "drive", "earn", "يبكي"],
    ],
    write: [
      ["I wait at the bus stop.", "أنتظر عند موقف الحافلة."],
      ["So what is the true number?", "إذن ما الرقم الصحيح؟"],
      ["He sits down at the table.", "يجلس إلى الطاولة."],
    ],
  },
  {
    meaning: [
      ["bored", "ضجران", "متحمّس", "خائف"],
      ["safe", "آمن", "خطير", "بعيد"],
      ["empty", "فارغ", "ممتلئ", "ثقيل"],
      ["worried", "قلق", "مرتاح", "غاضب"],
      ["funny", "مضحك", "حزين", "ممل"],
      ["beach", "شاطئ", "جبل", "نهر"],
      ["alone", "بمفرده", "معاً", "بسرعة"],
      ["glad", "مسرور", "حزين", "غاضب"],
      ["hill", "تلّة", "نهر", "غابة"],
      ["quiet", "هادئ", "صاخب", "سريع"],
    ],
    listen: [
      ["weather", "طقس", "بحر", "سماء"],
      ["careful", "حذر", "كسول", "سريع"],
      ["arrive", "يصل", "يغادر", "ينتظر"],
    ],
    match: [
      ["mountain", "جبل"],
      ["heavy", "ثقيل"],
      ["fire", "نار"],
      ["lucky", "محظوظ"],
    ],
    fill: [
      ["This bag is too ___, I can't carry it.", "heavy", "sad", "slow", "ثقيل"],
      ["Don't touch the ___! It's hot.", "fire", "wind", "mistake", "نار"],
    ],
    write: [
      ["The sea is big and blue.", "البحر كبير وأزرق."],
      ["Why are the windows dark?", "لماذا النوافذ مظلمة؟"],
      ["My phone always drops.", "هاتفي يسقط دائماً."],
    ],
  },
  {
    meaning: [
      ["chat", "دردشة", "زيارة", "نوم"],
      ["garden", "حديقة", "مطبخ", "سوق"],
      ["coat", "معطف", "حذاء", "قبعة"],
      ["seller", "بائع", "مشترٍ", "سائق"],
      ["clothes", "ملابس", "أثاث", "كتب"],
      ["dress", "فستان", "قميص", "حذاء"],
      ["test", "اختبار", "واجب", "درس"],
      ["wall", "جدار", "سقف", "أرض"],
      ["repeat", "يكرر", "يتوقف", "يبدأ"],
      ["knowledge", "معرفة", "نسيان", "لعبة"],
      ["sentence", "جملة", "كلمة", "صفحة"],
    ],
    listen: [
      ["language", "لغة", "بلد", "كتاب"],
      ["whisper", "يهمس", "يصرخ", "يغنّي"],
      ["shelf", "رف", "باب", "كرسي"],
    ],
    match: [
      ["wallet", "محفظة"],
      ["shirt", "قميص"],
      ["roof", "سطح"],
      ["noise", "ضجيج"],
    ],
    fill: [
      ["Turn on the ___, it's getting dark.", "lamp", "shelf", "roof", "مصباح"],
      ["The baby is sleeping, so please ___.", "whisper", "deny", "teach", "يهمس"],
    ],
    write: [
      ["I'm ready for college too!", "أنا جاهز للكلية أيضاً!"],
      ["The office has a big glass door.", "للمكتب باب زجاجي كبير."],
      ["It is a small key on the floor.", "إنه مفتاح صغير على الأرض."],
    ],
  },
  {
    meaning: [
      ["situation", "وضع", "هدف", "مكان"],
      ["cause", "سبب", "نتيجة", "حل"],
      ["during", "خلال", "قبل", "بدون"],
      ["crime", "جريمة", "قانون", "عقوبة"],
      ["imagine", "يتخيّل", "يتذكر", "ينسى"],
      ["vacation", "إجازة", "عمل", "موعد"],
      ["prepare", "يحضّر", "يلغي", "ينتظر"],
      ["realize", "يدرك", "يتجاهل", "ينسى"],
      ["delay", "يؤخّر", "يسرّع", "يلغي"],
      ["event", "حدث", "مكان", "شخص"],
      ["society", "مجتمع", "عائلة", "مدينة"],
    ],
    listen: [
      ["advice", "نصيحة", "سؤال", "خبر"],
      ["tradition", "تقليد", "قانون", "لعبة"],
      ["reduce", "يقلّل", "يزيد", "يبدّل"],
    ],
    match: [
      ["government", "حكومة"],
      ["vote", "يصوّت"],
      ["prison", "سجن"],
      ["decision", "قرار"],
    ],
    fill: [
      ["You should ___ the sugar you eat, it is too much.", "reduce", "vote", "organize", "يقلّل"],
      ["Can you give me some ___?", "advice", "prison", "decade", "نصيحة"],
    ],
    write: [
      ["Then I saw the finish line.", "ثم رأيت خط النهاية."],
      ["And what is rule number two?", "وما القاعدة رقم اثنين؟"],
      ["I catch a small fish on my trip.", "أصطاد سمكة صغيرة في رحلتي."],
    ],
  },
  {
    meaning: [
      ["rich", "غني", "فقير", "مشهور"],
      ["serious", "جاد", "مضحك", "كسول"],
      ["healthy", "صحي", "مريض", "لذيذ"],
      ["tower", "برج", "جسر", "نفق"],
      ["address", "عنوان", "اسم", "رقم"],
      ["plane", "طائرة", "سفينة", "قطار"],
      ["button", "زر", "شاشة", "سلك"],
      ["strong", "قوي", "ضعيف", "سريع"],
      ["data", "بيانات", "أجهزة", "صور"],
      ["connect", "يوصل", "يفصل", "يطفئ"],
      ["file", "ملف", "برنامج", "شاشة"],
    ],
    listen: [
      ["electricity", "كهرباء", "ماء", "غاز"],
      ["honest", "صادق", "كاذب", "خجول"],
      ["farm", "مزرعة", "مصنع", "غابة"],
    ],
    match: [
      ["battery", "بطارية"],
      ["brave", "شجاع"],
      ["ship", "سفينة"],
      ["museum", "متحف"],
    ],
    fill: [
      ["The ___ went off during the storm.", "electricity", "farm", "tool", "كهرباء"],
      ["A big ___ is blocking the road.", "truck", "app", "battery", "شاحنة"],
    ],
    write: [
      ["The camera was still on.", "كانت الكاميرا لا تزال تعمل."],
      ["I wish for a red bike.", "أتمنى دراجة حمراء."],
      ["How heavy is a sign like that?", "كم تزن لافتة كهذه؟"],
    ],
  },
  {
    meaning: [
      ["funeral", "جنازة", "عرس", "حفلة"],
      ["bone", "عظم", "دم", "جلد"],
      ["piece", "قطعة", "الكل", "صندوق"],
      ["kiss", "يقبّل", "يعانق", "يصافح"],
      ["together", "معاً", "وحيداً", "لاحقاً"],
      ["dozen", "دزينة", "مئة", "نصف"],
      ["measure", "يقيس", "يقطع", "يرسم"],
      ["interview", "مقابلة", "استقالة", "إجازة"],
      ["weigh", "يزن", "يقيس الطول", "يحمل"],
      ["death", "موت", "حياة", "مرض"],
      ["hug", "يعانق", "يصافح", "يودّع"],
    ],
    listen: [
      ["blood", "دم", "عظم", "قلب"],
      ["height", "ارتفاع", "وزن", "عمق"],
      ["breathe", "يتنفّس", "يبتلع", "ينام"],
    ],
    match: [
      ["nurse", "ممرّض"],
      ["salary", "راتب"],
      ["enemy", "عدو"],
      ["wedding", "عرس"],
    ],
    fill: [
      ["Read the ___ before you sign it.", "contract", "injury", "enemy", "عقد"],
      ["My ___ hurts. I ate too much.", "stomach", "salary", "height", "معدة"],
    ],
    write: [
      ["Can we watch it together?", "هل يمكن أن نشاهدها معاً؟"],
      ["I apply again at a different company.", "أتقدم مرة أخرى لشركة مختلفة."],
      ["She smiles and gives me a hug.", "تبتسم وتحتضنني."],
    ],
  },
  {
    meaning: [
      ["quality", "جودة", "كمية", "سعر"],
      ["discover", "يكتشف", "يخفي", "يخترع"],
      ["theory", "نظرية", "تجربة", "حقيقة"],
      ["replace", "يستبدل", "يحتفظ بـ", "يصلح"],
      ["suddenly", "فجأة", "تدريجياً", "دائماً"],
      ["value", "قيمة", "وزن", "شكل"],
      ["quickly", "بسرعة", "ببطء", "بهدوء"],
      ["finally", "أخيراً", "أولاً", "أبداً"],
      ["perform", "يؤدّي", "يشاهد", "يلغي"],
      ["film", "فيلم", "أغنية", "كتاب"],
      ["ball", "كرة", "ملعب", "لاعب"],
    ],
    listen: [
      ["behave", "يتصرّف", "يتكلم", "يرتاح"],
      ["responsibility", "مسؤولية", "حرية", "عقوبة"],
      ["despite", "رغم", "بسبب", "بدون"],
    ],
    match: [
      ["freedom", "حرية"],
      ["audience", "جمهور"],
      ["climate", "مناخ"],
      ["step", "خطوة"],
    ],
    fill: [
      ["They finished the match ___ the heavy rain.", "despite", "especially", "slowly", "رغم"],
      ["These boxes ___ old books.", "contain", "behave", "observe", "يحتوي"],
    ],
    write: [
      ["Maybe he is not coming back.", "ربما لن يعود."],
      ["Finally, we open the box together.", "أخيراً نفتح الصندوق معاً."],
      ["Maybe this was a mistake.", "ربما كان هذا خطأ."],
    ],
  },
  {
    meaning: [
      ["foreign", "أجنبي", "محلي", "قديم"],
      ["international", "دولي", "محلي", "شخصي"],
      ["essential", "أساسي", "ثانوي", "ممتع"],
      ["global", "عالمي", "محلي", "يومي"],
      ["department", "قسم", "شركة", "مدير"],
      ["general", "عام", "خاص", "نادر"],
      ["contribute", "يساهم", "يمنع", "ينتظر"],
      ["familiar", "مألوف", "غريب", "جديد"],
      ["temporary", "مؤقت", "دائم", "قديم"],
      ["growth", "نمو", "انخفاض", "توقّف"],
      ["institution", "مؤسسة", "قانون", "مبنى"],
    ],
    listen: [
      ["income", "دخل", "ضريبة", "دَين"],
      ["assume", "يفترض", "يثبت", "ينفي"],
      ["reasonable", "معقول", "مبالغ فيه", "سريع"],
    ],
    match: [
      ["economy", "اقتصاد"],
      ["opinion", "رأي"],
      ["campaign", "حملة"],
      ["permanent", "دائم"],
    ],
    fill: [
      ["Don't ___ that he is angry; ask him first.", "assume", "adapt", "ensure", "يفترض"],
      ["Lack of sleep can ___ your memory.", "affect", "ensure", "adapt", "يؤثّر"],
    ],
    write: [
      ["I did not expect so many people.", "لم أتوقع هذا العدد من الناس."],
      ["I wondered who would find it first.", "كنت أتساءل من سيجده أولاً."],
      ["I told you we'd lose money.", "قلت لك إننا سنخسر مالاً."],
    ],
  },
];

/** A complete beginner's first sentence: written over its own letters. */
export const FIRST_SENTENCE: WriteRow = ["The sea is big and blue.", "البحر كبير وأزرق."];

/** [sentence with ___, right, wrong, wrong, Arabic, why] */
export type GrammarRow = readonly [string, string, string, string, string, string];

/** Index 0 is A1, 1 is A2–B1, 2 is B2: the three parts of the site's grammar course. */
export const GRAMMAR_QUESTIONS: readonly (readonly GrammarRow[])[] = [
  [
    [
      "My cousin and I ___ good friends.",
      "are",
      "is",
      "am",
      "أنا وابن عمي صديقان.",
      "شخصان (we)، فنقول are.",
    ],
    [
      "We have ten ___ and one rooster.",
      "chickens",
      "chicken",
      "chicken's",
      "عندنا عشر دجاجات وديك واحد.",
      "عشرة = جمع، فنقول chickens.",
    ],
    [
      "There ___ a big bed in the hotel room.",
      "is",
      "are",
      "have",
      "يوجد سرير كبير في غرفة الفندق.",
      "شيء واحد، فنقول there is.",
    ],
    [
      "He ___ his hair every morning.",
      "washes",
      "wash",
      "washing",
      "يغسل شعره كل صباح.",
      "مع he، وبعد sh نضيف es.",
    ],
    [
      "___ passengers need a ticket?",
      "Do",
      "Does",
      "Are",
      "هل يحتاج الركاب تذكرة؟",
      "passengers = they، فنبدأ بـ Do.",
    ],
    [
      "She ___ like coffee.",
      "doesn't",
      "don't",
      "isn't",
      "لا تحب القهوة.",
      "مع she في النفي: doesn't.",
    ],
    [
      "This is my brother. ___ name is Omar.",
      "His",
      "Her",
      "He",
      "هذا أخي. اسمه عمر.",
      "لشيء يخص رجلاً نقول his.",
    ],
    [
      "I ___ to school by bus yesterday.",
      "went",
      "go",
      "goes",
      "ذهبت إلى المدرسة بالحافلة أمس.",
      "yesterday ماضٍ، وماضي go هو went.",
    ],
  ],
  [
    [
      "He ___ never betrayed a friend.",
      "has",
      "have",
      "is",
      "لم يخن صديقاً أبداً.",
      "مع he نقول has.",
    ],
    [
      "When ___ the tour begin?",
      "does",
      "is",
      "do",
      "متى تبدأ الجولة؟",
      "سؤال المضارع البسيط: does.",
    ],
    [
      "We may ___ the thunder tonight.",
      "hear",
      "to hear",
      "hearing",
      "قد نسمع الرعد الليلة.",
      "بعد may الفعل بلا to.",
    ],
    [
      "The project isn't finished ___.",
      "yet",
      "already",
      "still",
      "المشروع لم ينتهِ بعد.",
      "في النفي: yet في الآخر.",
    ],
    [
      "We were celebrating when it ___ to rain.",
      "started",
      "was starting",
      "starts",
      "كنا نحتفل عندما بدأ المطر.",
      "الحدث القصير: started.",
    ],
    [
      "This bag is ___ than mine.",
      "heavier",
      "heavy",
      "heaviest",
      "هذه الحقيبة أثقل من حقيبتي.",
      "مع than نقارن: heavier.",
    ],
    [
      "I have lived here ___ 2015.",
      "since",
      "for",
      "from",
      "أعيش هنا منذ 2015.",
      "قبل نقطة البداية: since.",
    ],
    [
      "If it rains, we ___ at home.",
      "will stay",
      "stayed",
      "staying",
      "إذا أمطرت فسنبقى في البيت.",
      "شرط ممكن: will ثم الفعل.",
    ],
  ],
  [
    [
      "I'm getting my phone ___ tomorrow.",
      "repaired",
      "repair",
      "repairing",
      "سأصلح هاتفي غداً عند محل.",
      "get + شيء + التصريف الثالث.",
    ],
    [
      "In spite of ___ tired, she finished the essay.",
      "being",
      "she was",
      "to be",
      "رغم تعبها أنهت المقال.",
      "بعد in spite of نستعمل -ing.",
    ],
    [
      "She suggested ___ the plan.",
      "changing",
      "to change",
      "change",
      "اقترحت تغيير الخطة.",
      "بعد suggest نستعمل -ing.",
    ],
    [
      "He wishes he ___ a better grade.",
      "had",
      "has",
      "have",
      "يتمنى لو كانت عنده درجة أفضل.",
      "بعد wish: ‏have تصير had.",
    ],
    [
      "New rules are ___ written this year.",
      "being",
      "been",
      "be",
      "تُكتب قواعد جديدة هذا العام.",
      "المجهول المستمر: are being.",
    ],
    [
      "By the time we arrived, the film ___.",
      "had started",
      "has started",
      "starts",
      "عندما وصلنا كان الفيلم قد بدأ.",
      "حدث قبل حدث ماضٍ: had started.",
    ],
    [
      "If I ___ you, I would apologize.",
      "were",
      "am",
      "be",
      "لو كنت مكانك لاعتذرت.",
      "شرط خيالي: if I were.",
    ],
    [
      "The man ___ car was stolen called the police.",
      "whose",
      "who",
      "which",
      "الرجل الذي سُرقت سيارته اتصل بالشرطة.",
      "للملكية نقول whose.",
    ],
  ],
];

/** Sentences to read aloud: stages 1 to 4, 5 to 8, 9 and 10. */
export const SPEAK_SENTENCES: readonly (readonly string[])[] = [
  [
    "Please close the door behind you.",
    "My family eats dinner together every evening.",
    "I drink tea with my breakfast every day.",
  ],
  [
    "He left his wallet at the checkout counter.",
    "Let's take the elevator to the tenth floor.",
    "We missed the bus, so we walked home.",
  ],
  [
    "The country's economy is getting stronger.",
    "It took him a year to adapt to life in a new country.",
    "She explained the problem clearly to the whole team.",
  ],
];
