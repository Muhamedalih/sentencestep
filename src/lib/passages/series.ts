/**
 * Series (permission passageSeries): passages that follow one another with the same people, each
 * ending on a question the next episode answers. Which passage is which episode lives here, with the
 * few words the screens say about it. Pure: nothing here reads or writes anything.
 */

import type { SupportLocale } from "@/lib/i18n/locales";
import { PASSAGE_LEVELS, type PassageLevel, type PassageProgress } from "@/lib/passages/types";
import { passageStartIndex } from "@/lib/today/next";

type Said = Record<"en" | SupportLocale, string>;

export interface PassageSeries {
  id: string;
  /** The level its episodes are written for. */
  level: PassageLevel;
  title: Said;
  /** How many episodes the season has, written or not. */
  total: number;
  /** The characters who are women; everyone else, and the narrator, is a man. */
  women: readonly string[];
  /** The written episodes, in order. */
  episodes: { passageId: string; next: Said }[];
}

export const PASSAGE_SERIES: readonly PassageSeries[] = [
  {
    id: "red-book",
    level: "A1",
    title: { en: "The Red Book", ar: "الكتاب الأحمر", es: "El libro rojo", tr: "Kırmızı Kitap" },
    total: 7,
    women: ["Sara", "Mom"],
    episodes: [
      {
        passageId: "open-on-your-first-day",
        next: {
          en: "Who wrote to Sara twenty years ago?",
          ar: "من كتب لسارة قبل عشرين عاماً؟",
          es: "¿Quién le escribió a Sara hace veinte años?",
          tr: "Yirmi yıl önce Sara'ya kim yazdı?",
        },
      },
      {
        passageId: "a-letter-from-nora",
        next: {
          en: "What is inside the old clock?",
          ar: "ماذا يوجد داخل الساعة القديمة؟",
          es: "¿Qué hay dentro del viejo reloj?",
          tr: "Eski saatin içinde ne var?",
        },
      },
      {
        passageId: "ten-past-four",
        next: {
          en: "Why is Mom afraid of the small key?",
          ar: "لماذا تخاف الأم من المفتاح الصغير؟",
          es: "¿Por qué mamá le tiene miedo a la llave pequeña?",
          tr: "Annesi küçük anahtardan neden korkuyor?",
        },
      },
      {
        passageId: "the-rose-under-the-floor",
        next: {
          en: "What is under the white rose?",
          ar: "ماذا يوجد تحت الوردة البيضاء؟",
          es: "¿Qué hay debajo de la rosa blanca?",
          tr: "Beyaz gülün altında ne var?",
        },
      },
      {
        passageId: "twenty-birthdays",
        next: {
          en: "Why does the quiet reader want the shop?",
          ar: "لماذا يريد القارئ الصامت المحل؟",
          es: "¿Por qué el lector callado quiere la tienda?",
          tr: "Sessiz okur dükkânı neden istiyor?",
        },
      },
      {
        passageId: "the-man-in-the-grey-hat",
        next: {
          en: "What did Nora write to her daughter?",
          ar: "ماذا كتبت نورا لابنتها؟",
          es: "¿Qué le escribió Nora a su hija?",
          tr: "Nora kızına ne yazdı?",
        },
      },
      {
        passageId: "eleven-past-four",
        next: {
          en: "The Red Book is closed. Thank you for reading.",
          ar: "انتهت حكاية «الكتاب الأحمر». شكراً لأنك قرأتها.",
          es: "El libro rojo se cierra. Gracias por leer.",
          tr: "Kırmızı Kitap kapandı. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-other-me",
    level: "A1",
    title: { en: "The Other Me", ar: "نسختي الأخرى", es: "La otra yo", tr: "Öteki Ben" },
    total: 7,
    women: ["Nina", "Ana", "Jen", "Mom", "Mrs. Grant"],
    episodes: [
      {
        passageId: "match-found",
        next: {
          en: "What does Ana send to Nina?",
          ar: "ماذا ترسل آنا إلى نينا؟",
          es: "¿Qué le manda Ana a Nina?",
          tr: "Ana, Nina'ya ne gönderir?",
        },
      },
      {
        passageId: "blue-hair",
        next: {
          en: "What will Mom do when she sees Ana's photo?",
          ar: "ماذا ستفعل الأم عندما ترى صورة آنا؟",
          es: "¿Qué hará mamá cuando vea la foto de Ana?",
          tr: "Annesi Ana'nın fotoğrafını görünce ne yapacak?",
        },
      },
      {
        passageId: "sunday-dinner",
        next: {
          en: "What will the twins wear when they meet?",
          ar: "ماذا سترتدي التوأمان عندما تلتقيان؟",
          es: "¿Qué llevarán las gemelas cuando se vean?",
          tr: "İkizler buluştuklarında ne giyecek?",
        },
      },
      {
        passageId: "table-for-three",
        next: {
          en: "Why did Mrs. Grant separate the twins?",
          ar: "لماذا فرّقت السيدة غرانت بين التوأمين؟",
          es: "¿Por qué separó la señora Grant a las gemelas?",
          tr: "Bayan Grant ikizleri neden ayırdı?",
        },
      },
      {
        passageId: "mrs-grant",
        next: {
          en: "What does the letter ask for?",
          ar: "ماذا تطلب الرسالة؟",
          es: "¿Qué pide la carta?",
          tr: "Mektup ne istiyor?",
        },
      },
      {
        passageId: "seventeen",
        next: {
          en: "What will Nina take to Denver?",
          ar: "ماذا ستأخذ نينا معها إلى دنفر؟",
          es: "¿Qué llevará Nina a Denver?",
          tr: "Nina Denver'a ne götürecek?",
        },
      },
      {
        passageId: "march-third",
        next: {
          en: "The Other Me is finished. Thank you for reading.",
          ar: "انتهت حكاية «نسختي الأخرى». شكراً لأنك قرأتها.",
          es: "La otra yo ha terminado. Gracias por leer.",
          tr: "Öteki Ben sona erdi. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "painted-house",
    level: "A2",
    title: { en: "The Painted House", ar: "البيت المرسوم", es: "La casa pintada", tr: "Boyalı Ev" },
    total: 7,
    women: ["Nina", "June", "Dr. Price"],
    episodes: [
      {
        passageId: "the-light-in-the-window",
        next: {
          en: "What will appear in the painting next?",
          ar: "ماذا سيظهر في اللوحة الليلة القادمة؟",
          es: "¿Qué aparecerá la próxima noche en el cuadro?",
          tr: "Sonraki gece tabloda ne belirecek?",
        },
      },
      {
        passageId: "a-red-bicycle",
        next: {
          en: "Who comes into the museum at two o'clock?",
          ar: "من يدخل المتحف في الساعة الثانية؟",
          es: "¿Quién entra en el museo a las dos en punto?",
          tr: "Saat ikide müzeye kim giriyor?",
        },
      },
      {
        passageId: "blue-fingers",
        next: {
          en: "Why does June paint on a famous picture?",
          ar: "لماذا ترسم جون على لوحة مشهورة؟",
          es: "¿Por qué June pinta en un cuadro famoso?",
          tr: "June neden ünlü bir tablonun üstüne resim yapıyor?",
        },
      },
      {
        passageId: "the-girl-who-painted-the-sea",
        next: {
          en: "Where can June's proof be?",
          ar: "أين يمكن أن يكون دليل جون؟",
          es: "¿Dónde puede estar la prueba de June?",
          tr: "June'un kanıtı nerede olabilir?",
        },
      },
      {
        passageId: "before-friday",
        next: {
          en: "What is under the blue paint?",
          ar: "ماذا يوجد تحت الصبغ الأزرق؟",
          es: "¿Qué hay debajo de la pintura azul?",
          tr: "Mavi boyanın altında ne var?",
        },
      },
      {
        passageId: "fifteen-black-minutes",
        next: {
          en: "What will Mr. Hayes do in front of everyone?",
          ar: "ماذا سيفعل السيد هيز أمام الجميع؟",
          es: "¿Qué hará el señor Hayes delante de todos?",
          tr: "Bay Hayes herkesin önünde ne yapacak?",
        },
      },
      {
        passageId: "somebody-is-home",
        next: {
          en: "The house has its lights. Thank you for reading.",
          ar: "أضاء البيت أنواره. شكراً لأنك قرأت.",
          es: "La casa ya tiene sus luces. Gracias por leer.",
          tr: "Evin ışıkları yandı. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "a-car-called-betty",
    level: "A2",
    title: {
      en: "A Car Called Betty",
      ar: "سيارة اسمها بيتي",
      es: "Un coche llamado Betty",
      tr: "Betty Adında Bir Araba",
    },
    total: 7,
    women: ["Lucy", "Grandma", "Dot", "Megan", "Ruth"],
    episodes: [
      {
        passageId: "nine-hundred-dollars",
        next: {
          en: "Who stops to help them on the dark highway?",
          ar: "من يتوقف ليساعدهما على الطريق المظلم؟",
          es: "¿Quién para a ayudarlos en la autopista oscura?",
          tr: "Karanlık otoyolda onlara yardım etmek için kim duruyor?",
        },
      },
      {
        passageId: "dots-garage",
        next: {
          en: "What did Nick lose?",
          ar: "ماذا خسر نِك؟",
          es: "¿Qué perdió Nick?",
          tr: "Nick neyi kaybetti?",
        },
      },
      {
        passageId: "room-twelve",
        next: {
          en: "Who in Santa Fe knows Ruth?",
          ar: "من في سانتا في يعرف روث؟",
          es: "¿Quién conoce a Ruth en Santa Fe?",
          tr: "Santa Fe'de Ruth'u kim tanıyor?",
        },
      },
      {
        passageId: "the-girl-in-the-photo",
        next: {
          en: "What will Ruth do when she hears the tape?",
          ar: "ماذا ستفعل روث عندما تسمع الشريط؟",
          es: "¿Qué hará Ruth cuando oiga la cinta?",
          tr: "Ruth kaseti duyunca ne yapacak?",
        },
      },
      {
        passageId: "side-b",
        next: {
          en: "What is Henry's shop full of?",
          ar: "بماذا يمتلئ محل هنري؟",
          es: "¿De qué está llena la tienda de Henry?",
          tr: "Henry'nin dükkânı ne dolu?",
        },
      },
      {
        passageId: "the-clock-shop",
        next: {
          en: "What will Ruth say to Henry first?",
          ar: "ماذا ستقول روث لهنري أولاً؟",
          es: "¿Qué le dirá Ruth a Henry primero?",
          tr: "Ruth, Henry'ye ilk ne diyecek?",
        },
      },
      {
        passageId: "ninety-candles",
        next: {
          en: "Betty made it to San Diego. Thank you for reading.",
          ar: "وصلت بيتي إلى سان دييغو. شكراً لأنك قرأت.",
          es: "Betty llegó a San Diego. Gracias por leer.",
          tr: "Betty San Diego'ya vardı. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "seven-days-of-snow",
    level: "B1",
    title: {
      en: "Seven Days of Snow",
      ar: "سبعة أيام من الثلج",
      es: "Siete días de nieve",
      tr: "Yedi Gün Kar",
    },
    total: 7,
    women: ["Maya", "Mrs. Bell", "Dana"],
    episodes: [
      {
        passageId: "the-road-is-closed",
        next: {
          en: "What is Dana really writing about?",
          ar: "عن ماذا تكتب دانا حقاً؟",
          es: "¿Sobre qué escribe Dana en realidad?",
          tr: "Dana aslında ne hakkında yazıyor?",
        },
      },
      {
        passageId: "too-much-salt",
        next: {
          en: "What did Theo bury in the snow?",
          ar: "ماذا دفن ثيو في الثلج؟",
          es: "¿Qué enterró Theo en la nieve?",
          tr: "Theo kara ne gömdü?",
        },
      },
      {
        passageId: "something-under-the-snow",
        next: {
          en: "Why is Theo hiding from everyone?",
          ar: "لماذا يختبئ ثيو من الجميع؟",
          es: "¿Por qué se esconde Theo de todo el mundo?",
          tr: "Theo neden herkesten saklanıyor?",
        },
      },
      {
        passageId: "the-piano-in-the-lobby",
        next: {
          en: "Who is Mr. Grant really?",
          ar: "من هو السيد غرانت حقاً؟",
          es: "¿Quién es en realidad el señor Grant?",
          tr: "Bay Grant aslında kim?",
        },
      },
      {
        passageId: "thirty-one-years",
        next: {
          en: "Where did Sam go in the storm?",
          ar: "إلى أين ذهب سام في العاصفة؟",
          es: "¿Adónde fue Sam en la tormenta?",
          tr: "Sam fırtınada nereye gitti?",
        },
      },
      {
        passageId: "the-hut-by-the-ski-lift",
        next: {
          en: "Who is the real inspector?",
          ar: "من هو المفتش الحقيقي؟",
          es: "¿Quién es el verdadero inspector?",
          tr: "Asıl müfettiş kim?",
        },
      },
      {
        passageId: "the-front-door",
        next: {
          en: "Seven Days of Snow is over. Thank you for reading.",
          ar: "انتهت حكاية «سبعة أيام من الثلج». شكراً لأنك قرأتها.",
          es: "Siete días de nieve ha terminado. Gracias por leer.",
          tr: "Yedi Gün Kar sona erdi. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "dads-truck",
    level: "B1",
    title: { en: "Dad's Truck", ar: "شاحنة أبي", es: "El camión de papá", tr: "Babamın Kamyonu" },
    total: 7,
    women: ["Kate", "Mom", "Rosa", "Ms. Ford"],
    episodes: [
      {
        passageId: "thirty-days",
        next: {
          en: "What is the man's usual?",
          ar: "ما هو «المعتاد» الذي يطلبه الرجل؟",
          es: "¿Qué es «lo de siempre» del hombre?",
          tr: "Adamın «her zamankisi» ne?",
        },
      },
      {
        passageId: "dads-notebook",
        next: {
          en: "Whose debts did Dad borrow the money for?",
          ar: "لِسَداد ديون مَن اقترض الأب المال؟",
          es: "¿Para pagar las deudas de quién pidió papá el dinero prestado?",
          tr: "Babası kimin borçlarını ödemek için borç aldı?",
        },
      },
      {
        passageId: "not-now",
        next: {
          en: "Why are a hundred and fifty people waiting at the truck?",
          ar: "لماذا ينتظر مئة وخمسون شخصاً عند الشاحنة؟",
          es: "¿Por qué hay ciento cincuenta personas esperando en el camión?",
          tr: "Kamyonun önünde neden yüz elli kişi bekliyor?",
        },
      },
      {
        passageId: "the-angry-sister",
        next: {
          en: "Who is the man in the black car?",
          ar: "من هو الرجل الذي في السيارة السوداء؟",
          es: "¿Quién es el hombre del coche negro?",
          tr: "Siyah arabadaki adam kim?",
        },
      },
      {
        passageId: "eight-months",
        next: {
          en: "Who is the man in the grey suit?",
          ar: "من هو الرجل ذو البدلة الرمادية؟",
          es: "¿Quién es el hombre del traje gris?",
          tr: "Gri takımlı adam kim?",
        },
      },
      {
        passageId: "two-coffees",
        next: {
          en: "Why does Tony want Dad's truck?",
          ar: "لماذا يريد توني شاحنة الأب؟",
          es: "¿Por qué quiere Tony el camión de papá?",
          tr: "Tony babalarının kamyonunu neden istiyor?",
        },
      },
      {
        passageId: "the-war-jar",
        next: {
          en: "Dad's Truck is back on the road. Thank you for reading.",
          ar: "عادت «شاحنة أبي» إلى الطريق. شكراً لأنك قرأت.",
          es: "El camión de papá vuelve a la calle. Gracias por leer.",
          tr: "Babamın Kamyonu yeniden yolda. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-seventh-lock",
    level: "B2",
    title: {
      en: "The Seventh Lock",
      ar: "القفل السابع",
      es: "La séptima cerradura",
      tr: "Yedinci Kilit",
    },
    total: 7,
    women: ["Lily", "Claire"],
    episodes: [
      {
        passageId: "whoever-opens-the-door",
        next: {
          en: "Why did Victor choose Lily?",
          ar: "لماذا اختار فيكتور ليلي؟",
          es: "¿Por qué eligió Victor a Lily?",
          tr: "Victor neden Lily'yi seçti?",
        },
      },
      {
        passageId: "forty-seconds",
        next: {
          en: "Who took Lily's key?",
          ar: "من أخذ مفتاح ليلي؟",
          es: "¿Quién se llevó la llave de Lily?",
          tr: "Lily'nin anahtarını kim aldı?",
        },
      },
      {
        passageId: "the-sleepwalker",
        next: {
          en: "Who offered Brandon the money?",
          ar: "من عرض المال على براندون؟",
          es: "¿Quién le ofreció el dinero a Brandon?",
          tr: "Brandon'a parayı kim teklif etti?",
        },
      },
      {
        passageId: "fifty-thousand-dollars",
        next: {
          en: "Why did Claire make those signatures?",
          ar: "لماذا وقّعت كلير تلك التواقيع؟",
          es: "¿Por qué hizo Claire esas firmas?",
          tr: "Claire o imzaları neden attı?",
        },
      },
      {
        passageId: "claires-handwriting",
        next: {
          en: "Who is Pemberton really?",
          ar: "من هو بيمبرتون حقاً؟",
          es: "¿Quién es Pemberton en realidad?",
          tr: "Pemberton aslında kim?",
        },
      },
      {
        passageId: "the-man-who-served-the-tea",
        next: {
          en: "Where is Victor?",
          ar: "أين فيكتور؟",
          es: "¿Dónde está Victor?",
          tr: "Victor nerede?",
        },
      },
      {
        passageId: "the-seventh-lock",
        next: {
          en: "The Seventh Lock is over. Thank you for reading.",
          ar: "انتهت حكاية «القفل السابع». شكراً لأنك قرأتها.",
          es: "La séptima cerradura ha terminado. Gracias por leer.",
          tr: "Yedinci Kilit sona erdi. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-ghostwriter",
    level: "B2",
    title: {
      en: "The Ghostwriter",
      ar: "الكاتبة الخفية",
      es: "La escritora fantasma",
      tr: "Hayalet Yazar",
    },
    total: 7,
    women: ["Ellie", "Priya", "Joan", "Kasia"],
    episodes: [
      {
        passageId: "forty-thousand-pounds",
        next: {
          en: "Who was Tomasz in 1991?",
          ar: "من كان توماش عام ١٩٩١؟",
          es: "¿Quién era Tomasz en 1991?",
          tr: "Tomasz 1991'de kimdi?",
        },
      },
      {
        passageId: "the-menu-from-1991",
        next: {
          en: "Why did the bakery on Mill Street close?",
          ar: "لماذا أُغلق المخبز في شارع الطاحونة؟",
          es: "¿Por qué cerró la panadería de Mill Street?",
          tr: "Mill Sokağı'ndaki fırın neden kapandı?",
        },
      },
      {
        passageId: "mill-street",
        next: {
          en: "What will Raymond say when he reads the true chapter?",
          ar: "ماذا سيقول ريموند عندما يقرأ الفصل الحقيقي؟",
          es: "¿Qué dirá Raymond cuando lea el capítulo verdadero?",
          tr: "Raymond gerçek bölümü okuyunca ne diyecek?",
        },
      },
      {
        passageId: "delete-it",
        next: {
          en: "How will Tomasz greet Raymond after thirty-three years?",
          ar: "كيف سيستقبل توماش ريموند بعد ثلاثة وثلاثين عاماً؟",
          es: "¿Cómo recibirá Tomasz a Raymond después de treinta y tres años?",
          tr: "Tomasz otuz üç yıl sonra Raymond'ı nasıl karşılayacak?",
        },
      },
      {
        passageId: "a-handful-of-flour",
        next: {
          en: "What will the channel do after Raymond's confession?",
          ar: "ماذا ستفعل القناة بعد اعتراف ريموند؟",
          es: "¿Qué hará la cadena después de la confesión de Raymond?",
          tr: "Raymond'ın itirafından sonra kanal ne yapacak?",
        },
      },
      {
        passageId: "live-at-seven",
        next: {
          en: "How many names will be on the cover of the true book?",
          ar: "كم اسماً سيكون على غلاف الكتاب الحقيقي؟",
          es: "¿Cuántos nombres llevará la portada del libro verdadero?",
          tr: "Gerçek kitabın kapağında kaç isim olacak?",
        },
      },
      {
        passageId: "three-names",
        next: {
          en: "The Ghostwriter is finished. Thank you for reading.",
          ar: "انتهت حكاية «الكاتبة الخفية». شكراً لأنك قرأتها.",
          es: "La escritora fantasma ha terminado. Gracias por leer.",
          tr: "Hayalet Yazar sona erdi. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
];

/** The written episodes of every series, in order. */
export const SERIES_PASSAGE_IDS: readonly string[] = PASSAGE_SERIES.flatMap((series) =>
  series.episodes.map((episode) => episode.passageId),
);

/** An episode's place in its own series, from 1, or 0 when the passage is in none. */
export function episodeNumber(passageId: string): number {
  for (const series of PASSAGE_SERIES) {
    const index = series.episodes.findIndex((episode) => episode.passageId === passageId);
    if (index >= 0) return index + 1;
  }
  return 0;
}

/** Whose voice a line of a series episode is, or null when the passage is in no series. */
export function seriesLineGender(
  passageId: string,
  speaker: string | null,
): "female" | "male" | null {
  const series = PASSAGE_SERIES.find((entry) =>
    entry.episodes.some((episode) => episode.passageId === passageId),
  );
  if (!series) return null;
  return speaker && series.women.includes(speaker) ? "female" : "male";
}

export interface EpisodeInfo {
  seriesTitle: string;
  number: number;
  total: number;
  /** The question the next episode answers. */
  next: string;
}

/** What a passage is in a series, in the learner's support language, or null when it is in none. */
export function episodeOf(
  passageId: string,
  locale: SupportLocale | null | undefined,
): EpisodeInfo | null {
  for (const series of PASSAGE_SERIES) {
    const index = series.episodes.findIndex((episode) => episode.passageId === passageId);
    if (index < 0) continue;
    return {
      seriesTitle: series.title[locale ?? "en"],
      number: index + 1,
      total: series.total,
      next: series.episodes[index]!.next[locale ?? "en"],
    };
  }
  return null;
}

export interface SeriesShelfEntry<Episode> {
  series: PassageSeries;
  episodes: Episode[];
  /** The series is written for the level the learner chose. */
  yours: boolean;
}

/**
 * The series as the learner is shown them, from their level outwards: their own level's first, then
 * the nearest ones (the harder one first when two are as near). A learner who chose no level starts
 * from A1 and is told no series is theirs. Series with none of these episodes are left out.
 */
export function seriesForLearner<Episode extends { id: string }>(
  episodes: readonly Episode[],
  startingLevel: number | null,
  /** The "cefrLevels" permission: Intermediate reads the B1 series and Advanced the B2 one. */
  cefrLevels = false,
): SeriesShelfEntry<Episode>[] {
  // Level 4 (the hardest a learner can choose) reads the B2 series; the rest as the day's passages.
  const own =
    startingLevel === 4
      ? PASSAGE_LEVELS.indexOf("B2")
      : passageStartIndex(startingLevel, cefrLevels);
  const at = (series: PassageSeries) => PASSAGE_LEVELS.indexOf(series.level);
  return PASSAGE_SERIES.flatMap((series) => {
    const found = series.episodes.flatMap(({ passageId }) =>
      episodes.filter((episode) => episode.id === passageId),
    );
    // Under "cefrLevels" Beginner is A1–A2, so the A2 series are a beginner's own too.
    const beginnerA2 = cefrLevels && startingLevel === 1 && series.level === "A2";
    const yours = Boolean(startingLevel) && (at(series) === own || beginnerA2);
    return found.length ? [{ series, episodes: found, yours }] : [];
  }).sort(
    (a, b) =>
      Math.abs(at(a.series) - own) - Math.abs(at(b.series) - own) || at(b.series) - at(a.series),
  );
}

/**
 * Which series episodes a learner's day is made of. Someone who opens every episode goes through all
 * the series from their level outwards. Anyone else has only the free ones, and a new day starts only
 * with their own level's: after it, the day goes back to the usual passages.
 */
export function dayEpisodes<Episode extends { id: string; isFree: boolean }>(
  episodes: readonly Episode[],
  startingLevel: number | null,
  opensAll: boolean,
  cefrLevels = false,
): { open: Episode[]; upcoming: Episode[] } {
  const shelves = seriesForLearner(episodes, startingLevel, cefrLevels);
  const opens = (episode: Episode) => opensAll || episode.isFree;
  const open = shelves.flatMap((entry) => entry.episodes).filter(opens);
  return { open, upcoming: opensAll ? open : (shelves[0]?.episodes.filter(opens) ?? []) };
}

/**
 * The episode today's scene is made of: the one finished latest today (so its lines and words stay the
 * day's), else the first one not finished yet. Null once every written episode was finished earlier:
 * the day is then built from the usual passages.
 */
export function seriesDayEpisode(args: {
  episodes: readonly string[];
  progress: readonly Pick<PassageProgress, "passageId" | "completedAt">[];
  todayISO: string;
  dayOf: (iso: string) => string;
  /** The episodes a new day may start with, when narrower than `episodes` (see dayEpisodes). */
  upcoming?: readonly string[];
}): string | null {
  const done = new Map(
    args.progress.flatMap((entry) =>
      entry.completedAt ? [[entry.passageId, entry.completedAt] as const] : [],
    ),
  );
  const today = args.episodes
    .filter((id) => done.has(id) && args.dayOf(done.get(id)!) === args.todayISO)
    .sort((a, b) => done.get(b)!.localeCompare(done.get(a)!))[0];
  return today ?? (args.upcoming ?? args.episodes).find((id) => !done.has(id)) ?? null;
}

const LABELS: Record<
  "en" | SupportLocale,
  {
    episode: (n: number, total: number) => string;
    next: string;
    end: string;
    series: string;
    yours: string;
    episodes: (total: number) => string;
  }
> = {
  en: {
    episode: (n, total) => `Episode ${n} of ${total}`,
    next: "Next episode",
    end: "The end",
    series: "Series",
    yours: "Your level",
    episodes: (total) => `${total} episodes`,
  },
  ar: {
    episode: (n, total) => `الحلقة ${n} من ${total}`,
    next: "في الحلقة القادمة",
    end: "النهاية",
    series: "مسلسل",
    yours: "مستواك",
    episodes: (total) => `${total} حلقات`,
  },
  es: {
    episode: (n, total) => `Episodio ${n} de ${total}`,
    next: "En el próximo episodio",
    end: "Fin",
    series: "Serie",
    yours: "Tu nivel",
    episodes: (total) => `${total} episodios`,
  },
  tr: {
    episode: (n, total) => `Bölüm ${n}/${total}`,
    next: "Gelecek bölümde",
    end: "Son",
    series: "Dizi",
    yours: "Seviyen",
    episodes: (total) => `${total} bölüm`,
  },
};

export function seriesLabels(locale: SupportLocale | null | undefined) {
  return LABELS[locale ?? "en"];
}

/** The two halves of the Passages section (the menu's sub-items and the phone's tabs). */
const SECTION: Record<
  "en" | SupportLocale,
  {
    series: string;
    texts: string;
    intro: string;
    progress: (done: number, total: number) => string;
  }
> = {
  en: {
    series: "Series",
    texts: "Listening texts",
    intro: "Choose a series to see its episodes.",
    progress: (done, total) => `${done} of ${total} episodes`,
  },
  ar: {
    series: "المسلسلات",
    texts: "نصوص الاستماع",
    intro: "اختر مسلسلاً لترى حلقاته.",
    progress: (done, total) => `${done} من ${total} حلقات`,
  },
  es: {
    series: "Series",
    texts: "Textos para escuchar",
    intro: "Elige una serie para ver sus episodios.",
    progress: (done, total) => `${done} de ${total} episodios`,
  },
  tr: {
    series: "Diziler",
    texts: "Dinleme metinleri",
    intro: "Bölümlerini görmek için bir dizi seç.",
    progress: (done, total) => `${done} / ${total} bölüm`,
  },
};

export function seriesSectionLabels(locale: SupportLocale | null | undefined) {
  return SECTION[locale ?? "en"];
}

/** The series' own rating card, shown once after an episode's lines are written. */
const RATING: Record<
  "en" | SupportLocale,
  {
    headline: string;
    subtitle: string;
    commentPlaceholder: string;
    thanksTitle: string;
    thanksBody: string;
  }
> = {
  en: {
    headline: "How do you like the series?",
    subtitle: "Your honest opinion decides how the next episodes are made.",
    commentPlaceholder: "What did you like, and what should we change? (optional)",
    thanksTitle: "Thank you",
    thanksBody: "Your rating arrived.",
  },
  ar: {
    headline: "ما رأيك في المسلسل؟",
    subtitle: "رأيك الصادق هو ما يقرر شكل الحلقات القادمة.",
    commentPlaceholder: "ما الذي أعجبك، وما الذي نغيّره؟ (اختياري)",
    thanksTitle: "شكراً لك",
    thanksBody: "وصلنا تقييمك.",
  },
  es: {
    headline: "¿Qué te parece la serie?",
    subtitle: "Tu opinión sincera decide cómo serán los próximos episodios.",
    commentPlaceholder: "¿Qué te gustó y qué deberíamos cambiar? (opcional)",
    thanksTitle: "Gracias",
    thanksBody: "Tu valoración ha llegado.",
  },
  tr: {
    headline: "Diziyi nasıl buldun?",
    subtitle: "Dürüst görüşün sonraki bölümlerin nasıl olacağını belirliyor.",
    commentPlaceholder: "Neyi beğendin, neyi değiştirelim? (isteğe bağlı)",
    thanksTitle: "Teşekkürler",
    thanksBody: "Puanın bize ulaştı.",
  },
};

export function seriesRatingCopy(locale: SupportLocale | null | undefined) {
  return RATING[locale ?? "en"];
}

/**
 * What the cover strip at the top of an episode's page says (permission episodeStrip): the series' own
 * English name as on its cover, the episode's place and which of the season's episodes are finished.
 * Null when the passage is in no series.
 */
export function episodeStripFor(
  passageId: string,
  episodeTitle: string,
  progress: readonly PassageProgress[],
): {
  seriesId: string;
  seriesTitle: string;
  number: number;
  total: number;
  episodeTitle: string;
  done: number[];
} | null {
  for (const series of PASSAGE_SERIES) {
    const index = series.episodes.findIndex((episode) => episode.passageId === passageId);
    if (index < 0) continue;
    const finished = new Set(
      progress.filter((entry) => entry.completedAt !== null).map((entry) => entry.passageId),
    );
    return {
      seriesId: series.id,
      seriesTitle: series.title.en,
      number: index + 1,
      total: series.total,
      episodeTitle,
      done: series.episodes.flatMap((episode, i) =>
        finished.has(episode.passageId) ? [i + 1] : [],
      ),
    };
  }
  return null;
}
