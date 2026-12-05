import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * «What happens next?» (permission seriesGuess): at the end of an episode the learner picks one of
 * these guesses and it is sealed in an envelope; the next episode opens it at the line that answers the question. One
 * entry per episode whose NEXT episode is already written (the question itself is the series' own,
 * see lib/passages/series.ts).
 */

type Said = Record<SupportLocale, string>;

export interface GuessOption {
  /** The words the guess is chosen by. */
  label: string;
  support: Said;
  /** The sentence put in the envelope: its start, then the answer's word. */
  lead: string;
  word: string;
}

export interface SeriesGuess {
  /** The episode the guess is made after. */
  after: string;
  /** The episode that answers it, and its title. */
  next: string;
  nextTitle: string;
  options: readonly GuessOption[];
  /** The option word that turns out right. */
  answer: string;
  /** A line of the next episode shown with the answer hidden. */
  teaser: { before: string; after: string };
  /** Where the next episode answers it (part and line, from 0) and the words to light up there. */
  reveal: { section: number; line: number; light: readonly string[] };
}

export const SERIES_GUESSES: readonly SeriesGuess[] = [
  {
    after: "open-on-your-first-day",
    next: "a-letter-from-nora",
    nextTitle: "A Letter from Nora",
    options: [
      {
        label: "Mr. Cole",
        support: { ar: "السيد كول", es: "El señor Cole", tr: "Bay Cole" },
        lead: "It was Mr.",
        word: "Cole",
      },
      {
        label: "Her grandmother",
        support: { ar: "جدتها", es: "Su abuela", tr: "Büyükannesi" },
        lead: "It was her",
        word: "grandmother",
      },
      {
        label: "Her mother",
        support: { ar: "أمها", es: "Su madre", tr: "Annesi" },
        lead: "It was her",
        word: "mother",
      },
    ],
    answer: "grandmother",
    teaser: { before: "Your ", after: " wrote it." },
    reveal: { section: 0, line: 5, light: ["grandmother", "Nora"] },
  },
  {
    after: "a-letter-from-nora",
    next: "ten-past-four",
    nextTitle: "Ten Past Four",
    options: [
      {
        label: "A key",
        support: { ar: "مفتاح", es: "Una llave", tr: "Bir anahtar" },
        lead: "There is a",
        word: "key",
      },
      {
        label: "A letter",
        support: { ar: "رسالة", es: "Una carta", tr: "Bir mektup" },
        lead: "There is a",
        word: "letter",
      },
      {
        label: "A bird",
        support: { ar: "طائر", es: "Un pájaro", tr: "Bir kuş" },
        lead: "There is a",
        word: "bird",
      },
    ],
    answer: "key",
    teaser: { before: "Look, a ", after: "." },
    reveal: { section: 1, line: 1, light: ["key"] },
  },
  {
    after: "ten-past-four",
    next: "the-rose-under-the-floor",
    nextTitle: "The Rose Under the Floor",
    options: [
      {
        label: "An old ghost",
        support: { ar: "شبح قديم", es: "Un viejo fantasma", tr: "Eski bir hayalet" },
        lead: "Because of an old",
        word: "ghost",
      },
      {
        label: "A big fight",
        support: { ar: "شجار كبير", es: "Una gran pelea", tr: "Büyük bir kavga" },
        lead: "Because of a big",
        word: "fight",
      },
      {
        label: "A lost ring",
        support: { ar: "خاتم ضائع", es: "Un anillo perdido", tr: "Kayıp bir yüzük" },
        lead: "Because of a lost",
        word: "ring",
      },
    ],
    answer: "fight",
    teaser: { before: "I had a big ", after: " with my mother in this shop." },
    reveal: { section: 2, line: 0, light: ["fight", "mother"] },
  },
  {
    after: "the-rose-under-the-floor",
    next: "twenty-birthdays",
    nextTitle: "Twenty Birthdays",
    options: [
      {
        label: "Money",
        support: { ar: "نقود", es: "Dinero", tr: "Para" },
        lead: "There is old",
        word: "money",
      },
      {
        label: "A map",
        support: { ar: "خريطة", es: "Un mapa", tr: "Bir harita" },
        lead: "There is a",
        word: "map",
      },
      {
        label: "Letters",
        support: { ar: "رسائل", es: "Cartas", tr: "Mektuplar" },
        lead: "There are many",
        word: "letters",
      },
    ],
    answer: "letters",
    teaser: { before: "Under the rose there are many ", after: ", tied with red string." },
    reveal: { section: 0, line: 0, light: ["letters", "string"] },
  },
  {
    after: "twenty-birthdays",
    next: "the-man-in-the-grey-hat",
    nextTitle: "The Man in the Grey Hat",
    options: [
      {
        label: "For a hotel",
        support: { ar: "ليبني فندقاً", es: "Para un hotel", tr: "Otel yapmak için" },
        lead: "He wants a",
        word: "hotel",
      },
      {
        label: "Because of the bank",
        support: { ar: "بسبب المصرف", es: "Por el banco", tr: "Banka yüzünden" },
        lead: "Because of the",
        word: "bank",
      },
      {
        label: "For a treasure",
        support: { ar: "من أجل كنز", es: "Por un tesoro", tr: "Bir hazine için" },
        lead: "He wants the",
        word: "treasure",
      },
    ],
    answer: "bank",
    teaser: { before: "Because on Friday the ", after: " will take this shop." },
    reveal: { section: 0, line: 4, light: ["bank", "Friday"] },
  },
  {
    after: "the-man-in-the-grey-hat",
    next: "eleven-past-four",
    nextTitle: "Eleven Past Four",
    options: [
      {
        label: "She is sorry",
        support: { ar: "أنها آسفة", es: "Que lo siente", tr: "Üzgün olduğunu" },
        lead: "I am so",
        word: "sorry",
      },
      {
        label: "She is angry",
        support: { ar: "أنها غاضبة", es: "Que está enojada", tr: "Kızgın olduğunu" },
        lead: "I am so",
        word: "angry",
      },
      {
        label: "She is rich",
        support: { ar: "أنها غنية", es: "Que es rica", tr: "Zengin olduğunu" },
        lead: "I am so",
        word: "rich",
      },
    ],
    answer: "sorry",
    teaser: { before: "I am so ", after: ", Anna. I love you more than every book here." },
    reveal: { section: 0, line: 3, light: ["sorry", "love"] },
  },
  {
    after: "the-light-in-the-window",
    next: "a-red-bicycle",
    nextTitle: "A Red Bicycle",
    options: [
      {
        label: "A bicycle",
        support: { ar: "دراجة", es: "Una bicicleta", tr: "Bir bisiklet" },
        lead: "There is a red",
        word: "bicycle",
      },
      {
        label: "A dog",
        support: { ar: "كلب", es: "Un perro", tr: "Bir köpek" },
        lead: "There is a black",
        word: "dog",
      },
      {
        label: "A boat",
        support: { ar: "قارب", es: "Un barco", tr: "Bir tekne" },
        lead: "There is a small",
        word: "boat",
      },
    ],
    answer: "bicycle",
    teaser: { before: "there was a red ", after: "." },
    reveal: { section: 3, line: 2, light: ["bicycle", "door"] },
  },
  {
    after: "a-red-bicycle",
    next: "blue-fingers",
    nextTitle: "Blue Fingers",
    options: [
      {
        label: "Mr. Hayes",
        support: { ar: "السيد هيز", es: "El señor Hayes", tr: "Bay Hayes" },
        lead: "It is Mr.",
        word: "Hayes",
      },
      {
        label: "June",
        support: { ar: "جون", es: "June", tr: "June" },
        lead: "It is",
        word: "June",
      },
      {
        label: "Owen",
        support: { ar: "أوين", es: "Owen", tr: "Owen" },
        lead: "It is",
        word: "Owen",
      },
    ],
    answer: "June",
    teaser: { before: "It was ", after: ". In her hand there was a thin brush." },
    reveal: { section: 1, line: 4, light: ["June", "brush"] },
  },
  {
    after: "blue-fingers",
    next: "the-girl-who-painted-the-sea",
    nextTitle: "The Girl Who Painted the Sea",
    options: [
      {
        label: "It is hers",
        support: { ar: "لأنها لوحتها", es: "Es suyo", tr: "Onun olduğu için" },
        lead: "Because it is",
        word: "mine",
      },
      {
        label: "She is angry",
        support: { ar: "لأنها غاضبة", es: "Está enojada", tr: "Kızgın olduğu için" },
        lead: "Because she is",
        word: "angry",
      },
      {
        label: "For money",
        support: { ar: "من أجل المال", es: "Por dinero", tr: "Para için" },
        lead: "For the",
        word: "money",
      },
    ],
    answer: "mine",
    teaser: { before: "Because it is ", after: ". I painted this house." },
    reveal: { section: 0, line: 2, light: ["mine", "painted"] },
  },
  {
    after: "the-girl-who-painted-the-sea",
    next: "before-friday",
    nextTitle: "Before Friday",
    options: [
      {
        label: "Under the sea",
        support: { ar: "تحت البحر", es: "Debajo del mar", tr: "Denizin altında" },
        lead: "It is under the",
        word: "sea",
      },
      {
        label: "Behind the frame",
        support: { ar: "خلف الإطار", es: "Detrás del marco", tr: "Çerçevenin arkasında" },
        lead: "It is behind the",
        word: "frame",
      },
      {
        label: "In an old letter",
        support: { ar: "في رسالة قديمة", es: "En una carta vieja", tr: "Eski bir mektupta" },
        lead: "It is in a",
        word: "letter",
      },
    ],
    answer: "sea",
    teaser: { before: "under the ", after: ", before the blue." },
    reveal: { section: 2, line: 4, light: ["name", "sea"] },
  },
  {
    after: "before-friday",
    next: "fifteen-black-minutes",
    nextTitle: "Fifteen Black Minutes",
    options: [
      {
        label: "Her name",
        support: { ar: "اسمها", es: "Su nombre", tr: "Onun adı" },
        lead: "It is her",
        word: "name",
      },
      {
        label: "A little girl",
        support: { ar: "بنت صغيرة", es: "Una niña", tr: "Küçük bir kız" },
        lead: "It is a little",
        word: "girl",
      },
      {
        label: "Nothing",
        support: { ar: "لا شيء", es: "Nada", tr: "Hiçbir şey" },
        lead: "There is",
        word: "nothing",
      },
    ],
    answer: "name",
    teaser: { before: "It was her ", after: ": June Ellis. And the year, 1968." },
    reveal: { section: 1, line: 4, light: ["name", "1968"] },
  },
  {
    after: "fifteen-black-minutes",
    next: "somebody-is-home",
    nextTitle: "Somebody Is Home",
    options: [
      {
        label: "Tell the truth",
        support: { ar: "يقول الحقيقة", es: "Decir la verdad", tr: "Gerçeği söyleyecek" },
        lead: "He will tell the",
        word: "truth",
      },
      {
        label: "Call the police",
        support: { ar: "يتصل بالشرطة", es: "Llamar a la policía", tr: "Polisi arayacak" },
        lead: "He will call the",
        word: "police",
      },
      {
        label: "Close the museum",
        support: { ar: "يغلق المتحف", es: "Cerrar el museo", tr: "Müzeyi kapatacak" },
        lead: "He will close the",
        word: "museum",
      },
    ],
    answer: "truth",
    teaser: { before: "to tell the ", after: "." },
    reveal: { section: 1, line: 0, light: ["truth"] },
  },
  {
    after: "the-road-is-closed",
    next: "too-much-salt",
    nextTitle: "Too Much Salt",
    options: [
      {
        label: "Ghosts",
        support: { ar: "الأشباح", es: "Fantasmas", tr: "Hayaletler" },
        lead: "She writes about",
        word: "ghosts",
      },
      {
        label: "Food",
        support: { ar: "الطعام", es: "Comida", tr: "Yemek" },
        lead: "She writes about",
        word: "food",
      },
      {
        label: "Hotels",
        support: { ar: "الفنادق", es: "Hoteles", tr: "Oteller" },
        lead: "She writes about",
        word: "hotels",
      },
    ],
    answer: "ghosts",
    teaser: { before: "videos about ", after: ". Two million" },
    reveal: { section: 3, line: 4, light: ["ghosts"] },
  },
  {
    after: "too-much-salt",
    next: "something-under-the-snow",
    nextTitle: "Something Under the Snow",
    options: [
      {
        label: "His phone",
        support: { ar: "هاتفه", es: "Su teléfono", tr: "Telefonunu" },
        lead: "He buried his",
        word: "phone",
      },
      {
        label: "A notebook",
        support: { ar: "دفتراً", es: "Una libreta", tr: "Bir defter" },
        lead: "He buried a",
        word: "notebook",
      },
      {
        label: "Some money",
        support: { ar: "بعض المال", es: "Dinero", tr: "Biraz para" },
        lead: "He buried some",
        word: "money",
      },
    ],
    answer: "phone",
    teaser: { before: "there was a ", after: ". When Maya" },
    reveal: { section: 1, line: 2, light: ["phone"] },
  },
  {
    after: "something-under-the-snow",
    next: "the-piano-in-the-lobby",
    nextTitle: "The Piano in the Lobby",
    options: [
      {
        label: "He is afraid to play",
        support: { ar: "يخاف أن يعزف", es: "Tiene miedo de tocar", tr: "Çalmaktan korkuyor" },
        lead: "He is",
        word: "afraid",
      },
      {
        label: "He is ill",
        support: { ar: "هو مريض", es: "Está enfermo", tr: "Hasta" },
        lead: "He is",
        word: "ill",
      },
      {
        label: "He is bored of music",
        support: { ar: "ملّ الموسيقى", es: "Está harto de la música", tr: "Müzikten sıkıldı" },
        lead: "He is",
        word: "bored",
      },
    ],
    answer: "afraid",
    teaser: { before: "I'm ", after: ", Maya." },
    reveal: { section: 0, line: 3, light: ["afraid"] },
  },
  {
    after: "the-piano-in-the-lobby",
    next: "thirty-one-years",
    nextTitle: "Thirty-One Years",
    options: [
      {
        label: "An old inspector",
        support: { ar: "مفتش قديم", es: "Un antiguo inspector", tr: "Eski bir müfettiş" },
        lead: "He was an",
        word: "inspector",
      },
      {
        label: "A police officer",
        support: { ar: "شرطي", es: "Un policía", tr: "Bir polis memuru" },
        lead: "He was a police",
        word: "officer",
      },
      {
        label: "A teacher",
        support: { ar: "معلّم", es: "Un profesor", tr: "Bir öğretmen" },
        lead: "He was a",
        word: "teacher",
      },
    ],
    answer: "inspector",
    teaser: { before: "I was an ", after: " for Mountain Stars" },
    reveal: { section: 0, line: 3, light: ["inspector", "thirty-one years"] },
  },
  {
    after: "thirty-one-years",
    next: "the-hut-by-the-ski-lift",
    nextTitle: "The Hut by the Ski Lift",
    options: [
      {
        label: "To an old hut",
        support: { ar: "إلى كوخ قديم", es: "A una vieja cabaña", tr: "Eski bir kulübeye" },
        lead: "He went to a small wooden",
        word: "hut",
      },
      {
        label: "Down to the village",
        support: { ar: "نزل إلى القرية", es: "Bajó al pueblo", tr: "Köye indi" },
        lead: "He went down to the",
        word: "village",
      },
      {
        label: "Into the garage",
        support: { ar: "إلى المرآب", es: "Al garaje", tr: "Garaja" },
        lead: "He hid in the",
        word: "garage",
      },
    ],
    answer: "hut",
    teaser: { before: "small wooden ", after: " that skiers" },
    reveal: { section: 0, line: 1, light: ["hut"] },
  },
  {
    after: "the-hut-by-the-ski-lift",
    next: "the-front-door",
    nextTitle: "The Front Door",
    options: [
      {
        label: "Sam",
        support: { ar: "سام", es: "Sam", tr: "Sam" },
        lead: "The inspector was",
        word: "Sam",
      },
      {
        label: "Theo",
        support: { ar: "ثيو", es: "Theo", tr: "Theo" },
        lead: "The inspector was",
        word: "Theo",
      },
      {
        label: "Dana",
        support: { ar: "دانا", es: "Dana", tr: "Dana" },
        lead: "The inspector was",
        word: "Dana",
      },
    ],
    answer: "Sam",
    teaser: { before: "The inspector was ", after: ". And I put" },
    reveal: { section: 0, line: 4, light: ["Sam"] },
  },
  {
    after: "whoever-opens-the-door",
    next: "forty-seconds",
    nextTitle: "Forty Seconds",
    options: [
      {
        label: "She beat his lock",
        support: { ar: "تغلّبت على قفله", es: "Venció su cerradura", tr: "Kilidini yendi" },
        lead: "He had installed a",
        word: "lock",
      },
      {
        label: "She saved his life",
        support: { ar: "أنقذت حياته", es: "Le salvó la vida", tr: "Hayatını kurtardı" },
        lead: "She once saved his",
        word: "life",
      },
      {
        label: "She is his daughter",
        support: { ar: "إنها ابنته", es: "Es su hija", tr: "Onun kızı" },
        lead: "She is his",
        word: "daughter",
      },
    ],
    answer: "lock",
    teaser: {
      before: "Two years ago he installed a ",
      after: " he considered impossible to pick.",
    },
    reveal: { section: 0, line: 2, light: ["lock"] },
  },
  {
    after: "forty-seconds",
    next: "the-sleepwalker",
    nextTitle: "The Sleepwalker",
    options: [
      {
        label: "Brandon",
        support: { ar: "براندون", es: "Brandon", tr: "Brandon" },
        lead: "It was",
        word: "Brandon",
      },
      {
        label: "Claire",
        support: { ar: "كلير", es: "Claire", tr: "Claire" },
        lead: "It was",
        word: "Claire",
      },
      {
        label: "Mr. Webb",
        support: { ar: "السيد ويب", es: "El señor Webb", tr: "Bay Webb" },
        lead: "It was Mr.",
        word: "Webb",
      },
    ],
    answer: "Brandon",
    teaser: { before: "Inside, ", after: " was doing push-ups" },
    reveal: { section: 0, line: 1, light: ["Brandon"] },
  },
  {
    after: "the-sleepwalker",
    next: "fifty-thousand-dollars",
    nextTitle: "Fifty Thousand Dollars",
    options: [
      {
        label: "Mr. Webb",
        support: { ar: "السيد ويب", es: "El señor Webb", tr: "Bay Webb" },
        lead: "It was Mr.",
        word: "Webb",
      },
      {
        label: "Claire",
        support: { ar: "كلير", es: "Claire", tr: "Claire" },
        lead: "It was",
        word: "Claire",
      },
      {
        label: "Pemberton",
        support: { ar: "بيمبرتون", es: "Pemberton", tr: "Pemberton" },
        lead: "It was",
        word: "Pemberton",
      },
    ],
    answer: "Webb",
    teaser: { before: "Mr. ", after: " studied the pen for a long moment" },
    reveal: { section: 0, line: 2, light: ["Webb"] },
  },
  {
    after: "fifty-thousand-dollars",
    next: "claires-handwriting",
    nextTitle: "Claire's Handwriting",
    options: [
      {
        label: "To set a trap",
        support: { ar: "لتنصب فخاً", es: "Para tender una trampa", tr: "Tuzak kurmak için" },
        lead: "She was setting a",
        word: "trap",
      },
      {
        label: "To steal money",
        support: { ar: "لتسرق المال", es: "Para robar dinero", tr: "Para çalmak için" },
        lead: "She was taking the",
        word: "money",
      },
      {
        label: "To help Webb",
        support: { ar: "لتساعد ويب", es: "Para ayudar a Webb", tr: "Webb'e yardım etmek için" },
        lead: "She was helping Mr.",
        word: "Webb",
      },
    ],
    answer: "trap",
    teaser: { before: "So he hired me secretly, and I set a ", after: "." },
    reveal: { section: 0, line: 1, light: ["trap"] },
  },
  {
    after: "claires-handwriting",
    next: "the-man-who-served-the-tea",
    nextTitle: "The Man Who Served the Tea",
    options: [
      {
        label: "Victor himself",
        support: { ar: "فيكتور نفسه", es: "El propio Victor", tr: "Victor'ın kendisi" },
        lead: "He is",
        word: "Victor",
      },
      {
        label: "Webb's brother",
        support: { ar: "أخو ويب", es: "El hermano de Webb", tr: "Webb'in kardeşi" },
        lead: "He is Webb's",
        word: "brother",
      },
      {
        label: "A detective",
        support: { ar: "محقّق", es: "Un detective", tr: "Bir dedektif" },
        lead: "He is a",
        word: "detective",
      },
    ],
    answer: "Victor",
    teaser: { before: "Uncle ", after: "? You're alive?" },
    reveal: { section: 0, line: 5, light: ["Victor"] },
  },
  {
    after: "the-man-who-served-the-tea",
    next: "the-seventh-lock",
    nextTitle: "The Seventh Lock",
    options: [
      {
        label: "In the wine cellar",
        support: { ar: "في قبو النبيذ", es: "En la bodega", tr: "Şarap mahzeninde" },
        lead: "He is in the wine",
        word: "cellar",
      },
      {
        label: "In the greenhouse",
        support: { ar: "في البيت الزجاجي", es: "En el invernadero", tr: "Serada" },
        lead: "He is in the",
        word: "greenhouse",
      },
      {
        label: "Behind the seventh door",
        support: {
          ar: "خلف الباب السابع",
          es: "Tras la séptima puerta",
          tr: "Yedinci kapının ardında",
        },
        lead: "He is behind the seventh",
        word: "door",
      },
    ],
    answer: "cellar",
    teaser: { before: "the dust on the stairs to the wine ", after: " had been disturbed" },
    reveal: { section: 0, line: 0, light: ["cellar"] },
  },
  {
    after: "thirty-days",
    next: "dads-notebook",
    nextTitle: "Dad's Notebook",
    options: [
      {
        label: "Soup",
        support: { ar: "الحساء", es: "Sopa", tr: "Çorba" },
        lead: "The usual is",
        word: "Soup",
      },
      {
        label: "Tacos",
        support: { ar: "التاكو", es: "Tacos", tr: "Tako" },
        lead: "The usual is",
        word: "Tacos",
      },
      {
        label: "Pancakes",
        support: { ar: "الفطائر", es: "Tortitas", tr: "Pankek" },
        lead: "The usual is",
        word: "Pancakes",
      },
    ],
    answer: "Soup",
    teaser: { before: "H. ", after: ", no bread" },
    reveal: { section: 0, line: 3, light: ["Soup", "two coffees"] },
  },
  {
    after: "dads-notebook",
    next: "not-now",
    nextTitle: "Not Now",
    options: [
      {
        label: "Danny",
        support: { ar: "داني", es: "Danny", tr: "Danny" },
        lead: "To pay the debts of",
        word: "Danny",
      },
      {
        label: "Tony",
        support: { ar: "توني", es: "Tony", tr: "Tony" },
        lead: "To pay the debts of",
        word: "Tony",
      },
      {
        label: "Rosa",
        support: { ar: "روزا", es: "Rosa", tr: "Rosa" },
        lead: "To pay the debts of",
        word: "Rosa",
      },
    ],
    answer: "Danny",
    teaser: { before: "the debts of ", after: " Miller" },
    reveal: { section: 0, line: 1, light: ["Danny"] },
  },
  {
    after: "not-now",
    next: "the-angry-sister",
    nextTitle: "The Angry Sister",
    options: [
      {
        label: "A video",
        support: { ar: "فيديو", es: "Un vídeo", tr: "Bir video" },
        lead: "They came because of a",
        word: "video",
      },
      {
        label: "A sale",
        support: { ar: "تخفيضات", es: "Unas rebajas", tr: "Bir indirim" },
        lead: "They came because of a",
        word: "sale",
      },
      {
        label: "A festival",
        support: { ar: "مهرجان", es: "Un festival", tr: "Bir festival" },
        lead: "They came because of a",
        word: "festival",
      },
    ],
    answer: "video",
    teaser: { before: "posted a ", after: " of our fight" },
    reveal: { section: 0, line: 0, light: ["video"] },
  },
  {
    after: "the-angry-sister",
    next: "eight-months",
    nextTitle: "Eight Months",
    options: [
      {
        label: "Friend",
        support: { ar: "صديقه", es: "Amigo", tr: "Arkadaşı" },
        lead: "He is Danny's",
        word: "friend",
      },
      {
        label: "Boss",
        support: { ar: "مديره", es: "Jefe", tr: "Patronu" },
        lead: "He is Danny's",
        word: "boss",
      },
      {
        label: "Cousin",
        support: { ar: "ابن عمّه", es: "Primo", tr: "Kuzeni" },
        lead: "He is Danny's",
        word: "cousin",
      },
    ],
    answer: "friend",
    teaser: { before: "He's my ", after: " from college" },
    reveal: { section: 0, line: 2, light: ["friend"] },
  },
  {
    after: "eight-months",
    next: "two-coffees",
    nextTitle: "Two Coffees",
    options: [
      {
        label: "Homeless",
        support: { ar: "بلا مأوى", es: "Sin hogar", tr: "Evsiz" },
        lead: "Two winters ago he was",
        word: "homeless",
      },
      {
        label: "Rich",
        support: { ar: "غنيّاً", es: "Rico", tr: "Zengin" },
        lead: "Two winters ago he was",
        word: "rich",
      },
      {
        label: "Famous",
        support: { ar: "مشهوراً", es: "Famoso", tr: "Ünlü" },
        lead: "Two winters ago he was",
        word: "famous",
      },
    ],
    answer: "homeless",
    teaser: { before: "I was ", after: ". I slept" },
    reveal: { section: 0, line: 0, light: ["homeless"] },
  },
  {
    after: "two-coffees",
    next: "the-war-jar",
    nextTitle: "The War Jar",
    options: [
      {
        label: "A promise",
        support: { ar: "وعد", es: "Una promesa", tr: "Bir söz" },
        lead: "Tony made a",
        word: "promise",
      },
      {
        label: "A mistake",
        support: { ar: "خطأ", es: "Un error", tr: "Bir hata" },
        lead: "Tony made a",
        word: "mistake",
      },
      {
        label: "A bet",
        support: { ar: "رهان", es: "Una apuesta", tr: "Bir bahis" },
        lead: "Tony made a",
        word: "bet",
      },
    ],
    answer: "promise",
    teaser: { before: "I made a ", after: " to your father" },
    reveal: { section: 0, line: 0, light: ["promise"] },
  },
  {
    after: "nine-hundred-dollars",
    next: "dots-garage",
    nextTitle: "Dot's Garage",
    options: [
      {
        label: "A mechanic",
        support: { ar: "ميكانيكي", es: "Un mecánico", tr: "Bir tamirci" },
        lead: "The person who stops is a",
        word: "mechanic",
      },
      {
        label: "A police officer",
        support: { ar: "شرطي", es: "Un policía", tr: "Bir polis" },
        lead: "The person who stops is a",
        word: "police officer",
      },
      {
        label: "A farmer",
        support: { ar: "مزارع", es: "Un granjero", tr: "Bir çiftçi" },
        lead: "The person who stops is a",
        word: "farmer",
      },
    ],
    answer: "mechanic",
    teaser: { before: "The woman was a ", after: ", and her name was Dot." },
    reveal: { section: 0, line: 5, light: ["mechanic", "Dot"] },
  },
  {
    after: "dots-garage",
    next: "room-twelve",
    nextTitle: "Room Twelve",
    options: [
      {
        label: "His job",
        support: { ar: "عمله", es: "Su trabajo", tr: "İşini" },
        lead: "Nick lost his",
        word: "job",
      },
      {
        label: "His wallet",
        support: { ar: "محفظته", es: "Su cartera", tr: "Cüzdanını" },
        lead: "Nick lost his",
        word: "wallet",
      },
      {
        label: "His girlfriend",
        support: { ar: "حبيبته", es: "Su novia", tr: "Kız arkadaşını" },
        lead: "Nick lost his",
        word: "girlfriend",
      },
    ],
    answer: "job",
    teaser: { before: "I lost my ", after: " three weeks ago. The warehouse closed." },
    reveal: { section: 1, line: 3, light: ["job"] },
  },
  {
    after: "room-twelve",
    next: "the-girl-in-the-photo",
    nextTitle: "The Girl in the Photo",
    options: [
      {
        label: "At a diner",
        support: { ar: "في مطعم صغير", es: "En un restaurante", tr: "Bir lokantada" },
        lead: "The person who knows Ruth works at a",
        word: "diner",
      },
      {
        label: "At a hospital",
        support: { ar: "في مستشفى", es: "En un hospital", tr: "Bir hastanede" },
        lead: "The person who knows Ruth works at a",
        word: "hospital",
      },
      {
        label: "At a library",
        support: { ar: "في مكتبة", es: "En una biblioteca", tr: "Bir kütüphanede" },
        lead: "The person who knows Ruth works at a",
        word: "library",
      },
    ],
    answer: "diner",
    teaser: { before: "Earl had worked at that ", after: " for fifty years, and he knew everybody." },
    reveal: { section: 1, line: 1, light: ["diner", "knew everybody"] },
  },
  {
    after: "the-girl-in-the-photo",
    next: "side-b",
    nextTitle: "Side B",
    options: [
      {
        label: "She cries",
        support: { ar: "تبكي", es: "Llora", tr: "Ağlar" },
        lead: "When Ruth hears the tape, she",
        word: "cried",
      },
      {
        label: "She laughs",
        support: { ar: "تضحك", es: "Se ríe", tr: "Güler" },
        lead: "When Ruth hears the tape, she",
        word: "laughed",
      },
      {
        label: "She walks away",
        support: { ar: "تمشي مبتعدة", es: "Se va", tr: "Çekip gider" },
        lead: "When Ruth hears the tape, she",
        word: "left",
      },
    ],
    answer: "laughed",
    teaser: { before: "For a long moment, Ruth said nothing. Then she ", after: "." },
    reveal: { section: 1, line: 2, light: ["laughed"] },
  },
  {
    after: "side-b",
    next: "the-clock-shop",
    nextTitle: "The Clock Shop",
    options: [
      {
        label: "Clocks",
        support: { ar: "ساعات", es: "Relojes", tr: "Saatler" },
        lead: "Henry's shop is full of",
        word: "clocks",
      },
      {
        label: "Guitars",
        support: { ar: "قيثارات", es: "Guitarras", tr: "Gitarlar" },
        lead: "Henry's shop is full of",
        word: "guitars",
      },
      {
        label: "Old cars",
        support: { ar: "سيارات قديمة", es: "Coches viejos", tr: "Eski arabalar" },
        lead: "Henry's shop is full of",
        word: "old cars",
      },
    ],
    answer: "clocks",
    teaser: { before: "The shop was full of ", after: ", and every clock showed the right time." },
    reveal: { section: 2, line: 1, light: ["clocks", "the right time"] },
  },
  {
    after: "the-clock-shop",
    next: "ninety-candles",
    nextTitle: "Ninety Candles",
    options: [
      {
        label: "You're late",
        support: { ar: "تأخرت", es: "Llegas tarde", tr: "Geç kaldın" },
        lead: "Ruth's first words: You're",
        word: "late",
      },
      {
        label: "You're old",
        support: { ar: "صرتَ عجوزاً", es: "Estás viejo", tr: "Yaşlanmışsın" },
        lead: "Ruth's first words: You're",
        word: "old",
      },
      {
        label: "You're beautiful",
        support: { ar: "أنت جميل", es: "Estás guapo", tr: "Çok yakışıklısın" },
        lead: "Ruth's first words: You're",
        word: "beautiful",
      },
    ],
    answer: "late",
    teaser: { before: "You're ", after: ", Henry." },
    reveal: { section: 0, line: 0, light: ["late"] },
  },
  {
    after: "forty-thousand-pounds",
    next: "the-menu-from-1991",
    nextTitle: "The Menu from 1991",
    options: [
      {
        label: "The dishwasher",
        support: { ar: "غاسل الصحون", es: "El friegaplatos", tr: "Bulaşıkçı" },
        lead: "In 1991, Tomasz was the restaurant's",
        word: "dishwasher",
      },
      {
        label: "The accountant",
        support: { ar: "المحاسب", es: "El contable", tr: "Muhasebeci" },
        lead: "In 1991, Tomasz was the restaurant's",
        word: "accountant",
      },
      {
        label: "The owner",
        support: { ar: "المالك", es: "El dueño", tr: "Sahibi" },
        lead: "In 1991, Tomasz was the restaurant's",
        word: "owner",
      },
    ],
    answer: "dishwasher",
    teaser: { before: "Tomasz was our ", after: ", and the best cook in the building." },
    reveal: { section: 0, line: 2, light: ["dishwasher", "the best cook"] },
  },
  {
    after: "the-menu-from-1991",
    next: "mill-street",
    nextTitle: "Mill Street",
    options: [
      {
        label: "The rent",
        support: { ar: "الإيجار", es: "El alquiler", tr: "Kira" },
        lead: "The bakery closed because of the",
        word: "rent",
      },
      {
        label: "A fire",
        support: { ar: "حريق", es: "Un incendio", tr: "Bir yangın" },
        lead: "The bakery closed because of a",
        word: "fire",
      },
      {
        label: "Raymond",
        support: { ar: "ريموند", es: "Raymond", tr: "Raymond" },
        lead: "The bakery closed because of",
        word: "Raymond",
      },
    ],
    answer: "rent",
    teaser: { before: "The landlord doubled the ", after: ", so Dad closed it." },
    reveal: { section: 1, line: 1, light: ["rent"] },
  },
  {
    after: "mill-street",
    next: "delete-it",
    nextTitle: "Delete It",
    options: [
      {
        label: "Delete it",
        support: { ar: "احذفيه", es: "Bórralo", tr: "Sil onu" },
        lead: "Raymond's answer:",
        word: "Delete",
      },
      {
        label: "Publish it",
        support: { ar: "انشريه", es: "Publícalo", tr: "Yayımla onu" },
        lead: "Raymond's answer:",
        word: "Publish",
      },
      {
        label: "Thank you",
        support: { ar: "شكراً", es: "Gracias", tr: "Teşekkürler" },
        lead: "Raymond's answer:",
        word: "Thank",
      },
    ],
    answer: "Delete",
    teaser: { before: "Then he said two words: '", after: " it.'" },
    reveal: { section: 2, line: 4, light: ["Delete it"] },
  },
  {
    after: "delete-it",
    next: "a-handful-of-flour",
    nextTitle: "A Handful of Flour",
    options: [
      {
        label: "With flour",
        support: { ar: "بالطحين", es: "Con harina", tr: "Unla" },
        lead: "Tomasz greets him with a handful of",
        word: "flour",
      },
      {
        label: "With a hug",
        support: { ar: "بعناق", es: "Con un abrazo", tr: "Sarılarak" },
        lead: "Tomasz greets him with",
        word: "a hug",
      },
      {
        label: "With a closed door",
        support: { ar: "بباب مغلق", es: "Con la puerta cerrada", tr: "Kapalı bir kapıyla" },
        lead: "Tomasz greets him with",
        word: "a closed door",
      },
    ],
    answer: "flour",
    teaser: { before: "Tomasz answered with a handful of ", after: ", straight in Raymond's face." },
    reveal: { section: 1, line: 4, light: ["flour"] },
  },
  {
    after: "a-handful-of-flour",
    next: "live-at-seven",
    nextTitle: "Live at Seven",
    options: [
      {
        label: "It cancels his show",
        support: { ar: "تلغي برنامجه", es: "Cancela su programa", tr: "Programını iptal eder" },
        lead: "The channel has",
        word: "cancelled",
      },
      {
        label: "It gives him a bigger show",
        support: { ar: "تعطيه برنامجاً أكبر", es: "Le da un programa más grande", tr: "Ona daha büyük bir program verir" },
        lead: "The channel has",
        word: "promoted",
      },
      {
        label: "It does nothing",
        support: { ar: "لا تفعل شيئاً", es: "No hace nada", tr: "Hiçbir şey yapmaz" },
        lead: "The channel has",
        word: "ignored",
      },
    ],
    answer: "cancelled",
    teaser: { before: "By midnight, the channel had ", after: " his show." },
    reveal: { section: 3, line: 1, light: ["cancelled"] },
  },
  {
    after: "live-at-seven",
    next: "three-names",
    nextTitle: "Three Names",
    options: [
      {
        label: "One name",
        support: { ar: "اسم واحد", es: "Un nombre", tr: "Bir isim" },
        lead: "Names on the cover:",
        word: "one",
      },
      {
        label: "Two names",
        support: { ar: "اسمان", es: "Dos nombres", tr: "İki isim" },
        lead: "Names on the cover:",
        word: "two",
      },
      {
        label: "Three names",
        support: { ar: "ثلاثة أسماء", es: "Tres nombres", tr: "Üç isim" },
        lead: "Names on the cover:",
        word: "three",
      },
    ],
    answer: "three",
    teaser: { before: "For the first time in her career, the cover had ", after: " names on it." },
    reveal: { section: 3, line: 1, light: ["three names"] },
  },
  {
    after: "match-found",
    next: "blue-hair",
    nextTitle: "Blue Hair",
    options: [
      {
        label: "A photo",
        support: { ar: "صورة", es: "Una foto", tr: "Bir fotoğraf" },
        lead: "Ana sends one thing: a",
        word: "photo",
      },
      {
        label: "A song",
        support: { ar: "أغنية", es: "Una canción", tr: "Bir şarkı" },
        lead: "Ana sends one thing: a",
        word: "song",
      },
      {
        label: "Her address",
        support: { ar: "عنوانها", es: "Su dirección", tr: "Adresi" },
        lead: "Ana sends one thing: her",
        word: "address",
      },
    ],
    answer: "photo",
    teaser: { before: "Ana sends one thing: a ", after: " of her face." },
    reveal: { section: 0, line: 1, light: ["photo"] },
  },
  {
    after: "blue-hair",
    next: "sunday-dinner",
    nextTitle: "Sunday Dinner",
    options: [
      {
        label: "She drops a plate",
        support: { ar: "تُسقط صحناً", es: "Se le cae un plato", tr: "Tabağı düşürür" },
        lead: "Mom looks at the photo and drops a",
        word: "plate",
      },
      {
        label: "She laughs",
        support: { ar: "تضحك", es: "Se ríe", tr: "Güler" },
        lead: "Mom looks at the photo and",
        word: "laughs",
      },
      {
        label: "She calls Ana",
        support: { ar: "تتصل بآنا", es: "Llama a Ana", tr: "Ana'yı arar" },
        lead: "Mom looks at the photo and calls",
        word: "Ana",
      },
    ],
    answer: "plate",
    teaser: { before: "Mom looks at the photo and drops a ", after: "." },
    reveal: { section: 1, line: 4, light: ["drops a plate"] },
  },
  {
    after: "sunday-dinner",
    next: "table-for-three",
    nextTitle: "Table for Three",
    options: [
      {
        label: "The same coat",
        support: { ar: "المعطف نفسه", es: "El mismo abrigo", tr: "Aynı palto" },
        lead: "They both wear the same green",
        word: "coat",
      },
      {
        label: "The same hat",
        support: { ar: "القبعة نفسها", es: "El mismo gorro", tr: "Aynı şapka" },
        lead: "They both wear the same green",
        word: "hat",
      },
      {
        label: "The same shoes",
        support: { ar: "الحذاء نفسه", es: "Los mismos zapatos", tr: "Aynı ayakkabılar" },
        lead: "They both wear the same green",
        word: "shoes",
      },
    ],
    answer: "coat",
    teaser: { before: "They both wear the same green ", after: "." },
    reveal: { section: 0, line: 3, light: ["the same green coat"] },
  },
  {
    after: "table-for-three",
    next: "mrs-grant",
    nextTitle: "Mrs. Grant",
    options: [
      {
        label: "No family wants two babies",
        support: { ar: "لا عائلة تريد طفلتين", es: "Ninguna familia quiere dos bebés", tr: "Hiçbir aile iki bebek istemiyor" },
        lead: "No family wants",
        word: "two",
      },
      {
        label: "It is a mistake",
        support: { ar: "كان خطأ", es: "Es un error", tr: "Bir hata" },
        lead: "It is a",
        word: "mistake",
      },
      {
        label: "For money",
        support: { ar: "من أجل المال", es: "Por dinero", tr: "Para için" },
        lead: "It is for",
        word: "money",
      },
    ],
    answer: "two",
    teaser: { before: "It's 1997. No family wants ", after: " babies." },
    reveal: { section: 1, line: 2, light: ["No family wants two babies"] },
  },
  {
    after: "mrs-grant",
    next: "seventeen",
    nextTitle: "Seventeen",
    options: [
      {
        label: "Keep them together",
        support: { ar: "أبقوهما معاً", es: "Mantenedlas juntas", tr: "Onları birlikte tutun" },
        lead: "Please keep them",
        word: "together",
      },
      {
        label: "Give them my name",
        support: { ar: "أعطوهما اسمي", es: "Dadles mi nombre", tr: "Onlara benim adımı verin" },
        lead: "Please give them my",
        word: "name",
      },
      {
        label: "Don't look for me",
        support: { ar: "لا تبحثا عني", es: "No me busquéis", tr: "Beni aramayın" },
        lead: "Please don't look for",
        word: "me",
      },
    ],
    answer: "together",
    teaser: { before: "Only one line is in big letters: Please keep them ", after: "." },
    reveal: { section: 0, line: 3, light: ["Please keep them together"] },
  },
  {
    after: "seventeen",
    next: "march-third",
    nextTitle: "March Third",
    options: [
      {
        label: "A big cake",
        support: { ar: "كعكة كبيرة", es: "Una gran tarta", tr: "Büyük bir pasta" },
        lead: "In her hands is a big",
        word: "cake",
      },
      {
        label: "Flowers",
        support: { ar: "زهور", es: "Flores", tr: "Çiçekler" },
        lead: "In her hands are",
        word: "flowers",
      },
      {
        label: "A letter",
        support: { ar: "رسالة", es: "Una carta", tr: "Bir mektup" },
        lead: "In her hands is a",
        word: "letter",
      },
    ],
    answer: "cake",
    teaser: { before: "In her hands is a big ", after: " with two names on it." },
    reveal: { section: 0, line: 3, light: ["a big cake"] },
  },
];
