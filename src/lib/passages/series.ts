/**
 * Series (permission passageSeries): passages that follow one another with the same people, each
 * ending on a question the next episode answers. Which passage is which episode lives here, with the
 * few words the screens say about it. Pure: nothing here reads or writes anything.
 */

import type { SupportLocale } from "@/lib/i18n/locales";
import { PASSAGE_LEVELS, type PassageLevel, type PassageProgress } from "@/lib/passages/types";
import type { CefrReading } from "@/lib/level-test/reading";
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
    id: "six-penguins",
    level: "A1",
    title: { en: "Six Penguins", ar: "ستة بطاريق", es: "Seis pingüinos", tr: "Altı Penguen" },
    total: 7,
    women: ["Holly", "Ruby", "Ms. Stone"],
    episodes: [
      {
        passageId: "five-not-six",
        next: {
          en: "How many penguins will Holly count tomorrow?",
          ar: "كم بطريقاً ستعدّ هولي غداً؟",
          es: "¿Cuántos pingüinos contará Holly mañana?",
          tr: "Holly yarın kaç penguen sayacak?",
        },
      },
      {
        passageId: "number-seven",
        next: {
          en: "How does Button leave the zoo at night?",
          ar: "كيف يخرج بوتون من الحديقة في الليل؟",
          es: "¿Cómo sale Button del zoo por la noche?",
          tr: "Button geceleri hayvanat bahçesinden nasıl çıkıyor?",
        },
      },
      {
        passageId: "behind-the-big-rock",
        next: {
          en: "Who is the man in the blue house?",
          ar: "من الرجل في البيت الأزرق؟",
          es: "¿Quién es el hombre de la casa azul?",
          tr: "Mavi evdeki adam kim?",
        },
      },
      {
        passageId: "late-for-work",
        next: {
          en: "What number will the woman from the city write?",
          ar: "أي رقم ستكتب المرأة القادمة من المدينة؟",
          es: "¿Qué número escribirá la mujer de la ciudad?",
          tr: "Şehirden gelen kadın hangi sayıyı yazacak?",
        },
      },
      {
        passageId: "the-woman-with-the-pencil",
        next: {
          en: "Where is Mr. Bird?",
          ar: "أين السيد بيرد؟",
          es: "¿Dónde está el señor Bird?",
          tr: "Bay Bird nerede?",
        },
      },
      {
        passageId: "follow-the-penguins",
        next: {
          en: "What is under number seven?",
          ar: "ماذا يوجد تحت رقم سبعة؟",
          es: "¿Qué hay debajo del número siete?",
          tr: "Yedi numaranın altında ne var?",
        },
      },
      {
        passageId: "number-eight",
        next: {
          en: "The penguins are safe. Thank you for reading.",
          ar: "البطاريق بأمان. شكراً لأنك قرأت.",
          es: "Los pingüinos están a salvo. Gracias por leer.",
          tr: "Penguenler güvende. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "same-class",
    level: "A1",
    title: { en: "Same Class", ar: "الصف نفسه", es: "La misma clase", tr: "Aynı Sınıf" },
    total: 7,
    women: ["Mom", "Kayla", "Ms. Hill"],
    episodes: [
      {
        passageId: "here-mom",
        next: {
          en: "Why is Mom in Ben's class?",
          ar: "لماذا الأم في صفّ بن؟",
          es: "¿Por qué está la madre en la clase de Ben?",
          tr: "Annesi neden Ben'in sınıfında?",
        },
      },
      {
        passageId: "hands-up",
        next: {
          en: "Can Ben and his mom work together?",
          ar: "هل يستطيع بن وأمه أن يعملا معاً؟",
          es: "¿Pueden Ben y su madre trabajar juntos?",
          tr: "Ben ve annesi birlikte çalışabilir mi?",
        },
      },
      {
        passageId: "a-person-i-admire",
        next: {
          en: "What will Ben do with the letter?",
          ar: "ماذا سيفعل بن بالرسالة؟",
          es: "¿Qué hará Ben con la carta?",
          tr: "Ben mektupla ne yapacak?",
        },
      },
      {
        passageId: "dont-tell-dad",
        next: {
          en: "Will Ben go to the party?",
          ar: "هل سيذهب بن إلى الحفلة؟",
          es: "¿Irá Ben a la fiesta?",
          tr: "Ben partiye gidecek mi?",
        },
      },
      {
        passageId: "flashcards-on-the-fridge",
        next: {
          en: "What is Mom's score?",
          ar: "ما درجة الأم؟",
          es: "¿Qué nota saca la madre?",
          tr: "Annesi kaç aldı?",
        },
      },
      {
        passageId: "after-class",
        next: {
          en: "Where is Mom?",
          ar: "أين الأم؟",
          es: "¿Dónde está la madre?",
          tr: "Annesi nerede?",
        },
      },
      {
        passageId: "my-hero",
        next: {
          en: "Ben and his mom are classmates again. Thank you for reading.",
          ar: "بن وأمه زميلان في الصف من جديد. شكراً لأنك قرأت.",
          es: "Ben y su madre vuelven a ser compañeros de clase. Gracias por leer.",
          tr: "Ben ve annesi yine sınıf arkadaşı. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "monday-again",
    level: "A1",
    title: {
      en: "Monday Again",
      ar: "الاثنين من جديد",
      es: "Otra vez lunes",
      tr: "Yine Pazartesi",
    },
    total: 7,
    women: ["Ella", "Mrs. Lake"],
    episodes: [
      {
        passageId: "a-very-bad-monday",
        next: {
          en: "Why is it Monday again?",
          ar: "لماذا عاد الاثنين من جديد؟",
          es: "¿Por qué es lunes otra vez?",
          tr: "Neden yine pazartesi?",
        },
      },
      {
        passageId: "the-same-song",
        next: {
          en: "What can you do on a day with no tomorrow?",
          ar: "ماذا يمكنك أن تفعل في يوم بلا غد؟",
          es: "¿Qué puedes hacer en un día sin mañana?",
          tr: "Yarını olmayan bir günde ne yapabilirsin?",
        },
      },
      {
        passageId: "no-tomorrow",
        next: {
          en: "Who is the woman with the cake?",
          ar: "من المرأة صاحبة الكعكة؟",
          es: "¿Quién es la mujer de la tarta?",
          tr: "Pastalı kadın kim?",
        },
      },
      {
        passageId: "the-woman-with-the-cake",
        next: {
          en: "Who is Mrs. Lake's son?",
          ar: "من ابن السيدة ليك؟",
          es: "¿Quién es el hijo de la señora Lake?",
          tr: "Bayan Lake'in oğlu kim?",
        },
      },
      {
        passageId: "the-boy-in-the-red-hat",
        next: {
          en: "Will Mr. Dunn go to his mother?",
          ar: "هل سيذهب السيد دان إلى أمه؟",
          es: "¿Irá el señor Dunn a ver a su madre?",
          tr: "Bay Dunn annesine gidecek mi?",
        },
      },
      {
        passageId: "mr-dunns-mother",
        next: {
          en: "Will there be a Tuesday?",
          ar: "هل سيأتي الثلاثاء؟",
          es: "¿Habrá un martes?",
          tr: "Salı gelecek mi?",
        },
      },
      {
        passageId: "good-morning-tuesday",
        next: {
          en: "It is Tuesday at last. Thank you for reading.",
          ar: "جاء الثلاثاء أخيراً. شكراً لأنك قرأت.",
          es: "Por fin es martes. Gracias por leer.",
          tr: "Sonunda salı oldu. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "restaurant-twelve",
    level: "A1",
    title: {
      en: "Restaurant Twelve",
      ar: "مطعم رقم 12",
      es: "Restaurante doce",
      tr: "On İki Numaralı Restoran",
    },
    total: 7,
    women: ["Grace", "Penny"],
    episodes: [
      {
        passageId: "the-old-shoes",
        next: {
          en: "What does Luis have in his bag?",
          ar: "ماذا مع لويس في حقيبته؟",
          es: "¿Qué lleva Luis en su bolsa?",
          tr: "Luis'in çantasında ne var?",
        },
      },
      {
        passageId: "ten-burgers",
        next: {
          en: "What does Rick take from Penny?",
          ar: "ماذا يأخذ ريك من بيني؟",
          es: "¿Qué le quita Rick a Penny?",
          tr: "Rick, Penny'den ne alıyor?",
        },
      },
      {
        passageId: "the-glass-jar",
        next: {
          en: "What is in Rick's office?",
          ar: "ماذا يوجد في مكتب ريك؟",
          es: "¿Qué hay en el despacho de Rick?",
          tr: "Rick'in ofisinde ne var?",
        },
      },
      {
        passageId: "forty-letters",
        next: {
          en: "Who does Rick think Grace is?",
          ar: "من يظن ريك أن غريس هي؟",
          es: "¿Quién cree Rick que es Grace?",
          tr: "Rick, Grace'in kim olduğunu sanıyor?",
        },
      },
      {
        passageId: "the-red-dots",
        next: {
          en: "Where do the police find the money?",
          ar: "أين تجد الشرطة المال؟",
          es: "¿Dónde encuentra la policía el dinero?",
          tr: "Polis parayı nerede buluyor?",
        },
      },
      {
        passageId: "the-police-car",
        next: {
          en: "What does the owner ask Rick to open?",
          ar: "ماذا تطلب المالكة من ريك أن يفتح؟",
          es: "¿Qué le pide la dueña a Rick que abra?",
          tr: "Restoranın sahibi Rick'ten neyi açmasını istiyor?",
        },
      },
      {
        passageId: "the-owner",
        next: {
          en: "Restaurant twelve is a good place now. Thank you for reading.",
          ar: "المطعم رقم اثني عشر مكان جيد الآن. شكراً لأنك قرأت.",
          es: "El restaurante doce ya es un buen lugar. Gracias por leer.",
          tr: "On iki numaralı restoran artık güzel bir yer. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-parrot-knows",
    level: "A1",
    title: {
      en: "The Parrot Knows",
      ar: "الببغاء يعرف",
      es: "El loro lo sabe",
      tr: "Papağan Biliyor",
    },
    total: 7,
    women: ["Molly", "Daisy", "Officer Banks", "Mrs. Frost"],
    episodes: [
      {
        passageId: "ten-dollars",
        next: {
          en: "Who teaches a parrot words like that?",
          ar: "من يعلّم ببغاء كلمات كهذه؟",
          es: "¿Quién le enseña a un loro palabras así?",
          tr: "Bir papağana böyle sözleri kim öğretir?",
        },
      },
      {
        passageId: "a-man-at-the-door",
        next: {
          en: "What is really under the tree?",
          ar: "ماذا يوجد حقاً تحت الشجرة؟",
          es: "¿Qué hay de verdad debajo del árbol?",
          tr: "Ağacın altında gerçekten ne var?",
        },
      },
      {
        passageId: "under-the-big-tree",
        next: {
          en: "Whose voice does the parrot have?",
          ar: "صوت من يحمل الببغاء؟",
          es: "¿De quién es la voz del loro?",
          tr: "Papağanın sesi kimin sesi?",
        },
      },
      {
        passageId: "detective-storm",
        next: {
          en: "Where is Henry Bloom now?",
          ar: "أين هنري بلوم الآن؟",
          es: "¿Dónde está ahora Henry Bloom?",
          tr: "Henry Bloom şimdi nerede?",
        },
      },
      {
        passageId: "no-birds-please",
        next: {
          en: "Why does Carl want the parrot so much?",
          ar: "لماذا يريد كارل الببغاء إلى هذا الحد؟",
          es: "¿Por qué quiere tanto Carl al loro?",
          tr: "Carl papağanı neden bu kadar çok istiyor?",
        },
      },
      {
        passageId: "an-open-window",
        next: {
          en: "What is in Alice's metal box?",
          ar: "ماذا يوجد في صندوق أليس المعدني؟",
          es: "¿Qué hay en la caja de metal de Alice?",
          tr: "Alice'in metal kutusunda ne var?",
        },
      },
      {
        passageId: "the-blue-cup",
        next: {
          en: "Captain is home again. Thank you for reading.",
          ar: "عاد كابتن إلى بيته. شكراً لأنك قرأت.",
          es: "Captain está de nuevo en casa. Gracias por leer.",
          tr: "Captain yeniden evinde. Okuduğun için teşekkürler.",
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
    id: "one-goal-season",
    level: "A2",
    title: { en: "One Goal", ar: "هدف واحد", es: "Un solo gol", tr: "Tek Gol" },
    total: 7,
    women: ["Amy", "Tilly", "Ms. Blake"],
    episodes: [
      {
        passageId: "zero-goals",
        next: {
          en: "Who is the man on the hill?",
          ar: "من الرجل الواقف على التلّ؟",
          es: "¿Quién es el hombre de la colina?",
          tr: "Tepedeki adam kim?",
        },
      },
      {
        passageId: "the-man-who-missed",
        next: {
          en: "Why does Jack watch the worst team in England?",
          ar: "لماذا يشاهد جاك أسوأ فريق في إنجلترا؟",
          es: "¿Por qué ve Jack al peor equipo de Inglaterra?",
          tr: "Jack neden İngiltere'nin en kötü takımını izliyor?",
        },
      },
      {
        passageId: "eleven-chairs",
        next: {
          en: "Who made the holes in the field?",
          ar: "من حفر الحفر في الملعب؟",
          es: "¿Quién hizo los agujeros en el campo?",
          tr: "Sahadaki çukurları kim kazdı?",
        },
      },
      {
        passageId: "thirty-holes",
        next: {
          en: "Why did Kyle give back his shirt?",
          ar: "لماذا أعاد كايل قميصه؟",
          es: "¿Por qué devolvió Kyle su camiseta?",
          tr: "Kyle formasını neden geri verdi?",
        },
      },
      {
        passageId: "kyles-shirt",
        next: {
          en: "Who still has an old Dunby shirt?",
          ar: "من ما زال عنده قميص دنبي قديم؟",
          es: "¿Quién tiene todavía una vieja camiseta del Dunby?",
          tr: "Hâlâ eski bir Dunby forması olan kim?",
        },
      },
      {
        passageId: "page-forty",
        next: {
          en: "Who will score the goal?",
          ar: "من سيسجّل الهدف؟",
          es: "¿Quién marcará el gol?",
          tr: "Golü kim atacak?",
        },
      },
      {
        passageId: "one-goal",
        next: {
          en: "One goal was enough. Thank you for reading.",
          ar: "هدف واحد كان كافياً. شكراً لأنك قرأت.",
          es: "Un gol fue suficiente. Gracias por leer.",
          tr: "Bir gol yetti. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-house-on-palm-street",
    level: "A2",
    title: {
      en: "The House on Palm Street",
      ar: "البيت في شارع النخيل",
      es: "La casa de la calle Palm",
      tr: "Palm Sokağındaki Ev",
    },
    total: 7,
    women: ["Jen", "Zoe", "Officer Ruiz", "Carla"],
    episodes: [
      {
        passageId: "the-key-does-not-turn",
        next: {
          en: "Whose house is it?",
          ar: "بيت من هذا؟",
          es: "¿De quién es la casa?",
          tr: "Bu ev kimin?",
        },
      },
      {
        passageId: "one-house-two-families",
        next: {
          en: "Who is the man in the photo?",
          ar: "من الرجل في الصورة؟",
          es: "¿Quién es el hombre de la foto?",
          tr: "Fotoğraftaki adam kim?",
        },
      },
      {
        passageId: "kevin",
        next: {
          en: "What will happen on Saturday?",
          ar: "ماذا سيحدث يوم السبت؟",
          es: "¿Qué pasará el sábado?",
          tr: "Cumartesi ne olacak?",
        },
      },
      {
        passageId: "four-days",
        next: {
          en: "Who is the woman, and where is Kevin?",
          ar: "من المرأة، وأين كيفن؟",
          es: "¿Quién es la mujer y dónde está Kevin?",
          tr: "Kadın kim ve Kevin nerede?",
        },
      },
      {
        passageId: "the-third-family",
        next: {
          en: "Will Kevin come to the café?",
          ar: "هل سيأتي كيفن إلى المقهى؟",
          es: "¿Irá Kevin al café?",
          tr: "Kevin kafeye gelecek mi?",
        },
      },
      {
        passageId: "the-blue-pelican",
        next: {
          en: "Where did Kevin go?",
          ar: "إلى أين ذهب كيفن؟",
          es: "¿Adónde fue Kevin?",
          tr: "Kevin nereye gitti?",
        },
      },
      {
        passageId: "fourteen-palm-street",
        next: {
          en: "The key turns now, but please knock. Thank you for reading.",
          ar: "المفتاح يدور الآن، لكن اطرق الباب من فضلك. شكراً لأنك قرأت.",
          es: "Ahora la llave gira, pero llame, por favor. Gracias por leer.",
          tr: "Anahtar artık dönüyor ama lütfen kapıyı çalın. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "who-killed-the-cake",
    level: "A2",
    title: {
      en: "Who Killed the Cake?",
      ar: "من خرّب الكعكة؟",
      es: "¿Quién mató la tarta?",
      tr: "Pastayı Kim Öldürdü?",
    },
    total: 7,
    women: ["Hazel", "Dolores", "Bianca"],
    episodes: [
      {
        passageId: "salt",
        next: {
          en: "What will go wrong next?",
          ar: "ما الذي سيسوء بعد ذلك؟",
          es: "¿Qué saldrá mal después?",
          tr: "Sırada ne ters gidecek?",
        },
      },
      {
        passageId: "the-cold-oven",
        next: {
          en: "Who wears white gloves in the tent?",
          ar: "من يلبس قفازين أبيضين في الخيمة؟",
          es: "¿Quién lleva guantes blancos en la carpa?",
          tr: "Çadırda kim beyaz eldiven takıyor?",
        },
      },
      {
        passageId: "white-gloves",
        next: {
          en: "Who is the voice in the judge's ear?",
          ar: "من صاحب الصوت في أذن الحكم؟",
          es: "¿De quién es la voz en la oreja del juez?",
          tr: "Jürinin kulağındaki ses kimin?",
        },
      },
      {
        passageId: "the-voice-in-his-ear",
        next: {
          en: "Who has very small feet and loves cream?",
          ar: "من لديه أقدام صغيرة جداً ويحب الكريمة؟",
          es: "¿Quién tiene los pies muy pequeños y adora la nata?",
          tr: "Kimin çok küçük ayakları var ve kremayı çok seviyor?",
        },
      },
      {
        passageId: "small-feet",
        next: {
          en: "Why did Dolores put salt in her own cake?",
          ar: "لماذا وضعت دولوريس ملحاً في كعكتها هي؟",
          es: "¿Por qué puso Dolores sal en su propia tarta?",
          tr: "Dolores neden kendi pastasına tuz koydu?",
        },
      },
      {
        passageId: "half-a-recipe",
        next: {
          en: "What has the judge kept for fifty years?",
          ar: "ماذا احتفظ الحكم به خمسين عاماً؟",
          es: "¿Qué ha guardado el juez durante cincuenta años?",
          tr: "Jüri elli yıldır neyi saklıyor?",
        },
      },
      {
        passageId: "the-golden-spoon",
        next: {
          en: "The cakes are safe now. Thank you for reading.",
          ar: "الكعك بأمان الآن. شكراً لأنك قرأت.",
          es: "Las tartas ya están a salvo. Gracias por leer.",
          tr: "Pastalar artık güvende. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "grandson-for-rent",
    level: "A2",
    title: {
      en: "Grandson for Rent",
      ar: "حفيد للإيجار",
      es: "Se alquila nieto",
      tr: "Kiralık Torun",
    },
    total: 7,
    women: ["Rose", "Vera", "Jo"],
    episodes: [
      {
        passageId: "must-like-soup",
        next: {
          en: "How does Owen escape from the piano?",
          ar: "كيف يهرب أوين من البيانو؟",
          es: "¿Cómo se libra Owen del piano?",
          tr: "Owen piyanodan nasıl kurtuluyor?",
        },
      },
      {
        passageId: "doctor-daniel",
        next: {
          en: "How does Owen get a scar in four minutes?",
          ar: "كيف يحصل أوين على ندبة في أربع دقائق؟",
          es: "¿Cómo consigue Owen una cicatriz en cuatro minutos?",
          tr: "Owen dört dakikada nasıl yara izi yapıyor?",
        },
      },
      {
        passageId: "the-scar",
        next: {
          en: "What is at 9 Harbor Road?",
          ar: "ماذا يوجد في 9 طريق الميناء؟",
          es: "¿Qué hay en Harbor Road, 9?",
          tr: "Harbor Road 9'da ne var?",
        },
      },
      {
        passageId: "return-to-sender",
        next: {
          en: "What is Vera hiding?",
          ar: "ماذا تخفي فيرا؟",
          es: "¿Qué esconde Vera?",
          tr: "Vera ne saklıyor?",
        },
      },
      {
        passageId: "the-rented-coat",
        next: {
          en: "What name does Daniel give at the door?",
          ar: "أي اسم يقوله دانيال عند الباب؟",
          es: "¿Qué nombre da Daniel en la puerta?",
          tr: "Daniel kapıda hangi adı söylüyor?",
        },
      },
      {
        passageId: "two-grandsons",
        next: {
          en: "Where is Vera?",
          ar: "أين فيرا؟",
          es: "¿Dónde está Vera?",
          tr: "Vera nerede?",
        },
      },
      {
        passageId: "a-lamp-in-the-window",
        next: {
          en: "The lamp is still on. Thank you for reading.",
          ar: "المصباح ما زال مضاءً. شكراً لأنك قرأت.",
          es: "La lámpara sigue encendida. Gracias por leer.",
          tr: "Lamba hâlâ yanıyor. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-good-thief",
    level: "A2",
    title: {
      en: "The Good Thief",
      ar: "اللص الطيّب",
      es: "El ladrón bueno",
      tr: "İyi Kalpli Hırsız",
    },
    total: 7,
    women: ["Abby", "Mrs. Potts", "Rita"],
    episodes: [
      {
        passageId: "nothing-is-missing",
        next: {
          en: "What does the town do with a thief like that?",
          ar: "ماذا تفعل البلدة مع لص كهذا؟",
          es: "¿Qué hace el pueblo con un ladrón así?",
          tr: "Kasaba böyle bir hırsıza ne yapar?",
        },
      },
      {
        passageId: "dear-thief",
        next: {
          en: "Who was George Bishop, and what did he do?",
          ar: "من كان جورج بيشوب، وماذا فعل؟",
          es: "¿Quién era George Bishop y qué hizo?",
          tr: "George Bishop kimdi ve ne yaptı?",
        },
      },
      {
        passageId: "the-red-hammer",
        next: {
          en: "Why does a boy break into houses to fix things?",
          ar: "لماذا يقتحم فتى البيوت ليُصلح الأشياء؟",
          es: "¿Por qué un chico entra en las casas para arreglar cosas?",
          tr: "Bir çocuk eşyaları tamir etmek için neden evlere girer?",
        },
      },
      {
        passageId: "twelve-promises",
        next: {
          en: "What is hidden inside the white horse?",
          ar: "ما المخبّأ داخل الحصان الأبيض؟",
          es: "¿Qué se esconde dentro del caballo blanco?",
          tr: "Beyaz atın içinde ne saklı?",
        },
      },
      {
        passageId: "the-white-horse",
        next: {
          en: "Why did George hide the money in a horse?",
          ar: "لماذا خبّأ جورج المال في حصان؟",
          es: "¿Por qué escondió George el dinero en un caballo?",
          tr: "George parayı neden bir atın içine sakladı?",
        },
      },
      {
        passageId: "a-box-with-his-name",
        next: {
          en: "Will anybody help Eli with number twelve?",
          ar: "هل سيساعد أحد إيلاي في الرقم اثني عشر؟",
          es: "¿Ayudará alguien a Eli con el número doce?",
          tr: "On iki numara için Eli'ye yardım eden olacak mı?",
        },
      },
      {
        passageId: "one-more-ride",
        next: {
          en: "The carousel is turning again. Thank you for reading.",
          ar: "عادت دوّامة الخيل تدور. شكراً لأنك قرأت.",
          es: "El tiovivo vuelve a girar. Gracias por leer.",
          tr: "Atlıkarınca yeniden dönüyor. Okuduğun için teşekkürler.",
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
    id: "line-three",
    level: "B1",
    title: { en: "Line Three", ar: "الخط الثالث", es: "La línea tres", tr: "Üçüncü Hat" },
    total: 7,
    women: ["Tess", "Gloria", "Diane"],
    episodes: [
      {
        passageId: "eleven-listeners",
        next: {
          en: "What will the caller predict next?",
          ar: "بماذا سيتنبأ المتصل بعد ذلك؟",
          es: "¿Qué predecirá ahora la voz misteriosa?",
          tr: "Arayan kişi sırada neyi tahmin edecek?",
        },
      },
      {
        passageId: "brown-water",
        next: {
          en: "How does the caller know the future?",
          ar: "كيف يعرف المتصل المستقبل؟",
          es: "¿Cómo conoce el futuro la voz misteriosa?",
          tr: "Arayan kişi geleceği nereden biliyor?",
        },
      },
      {
        passageId: "three-hundred-pages",
        next: {
          en: "What is the city hiding about the bridge?",
          ar: "ماذا تخفي المدينة بشأن الجسر؟",
          es: "¿Qué oculta la ciudad sobre el puente?",
          tr: "Belediye köprüyle ilgili neyi saklıyor?",
        },
      },
      {
        passageId: "the-man-who-smiled",
        next: {
          en: "Who is G. Ramos?",
          ar: "من هو غ. راموس؟",
          es: "¿Quién es G. Ramos?",
          tr: "G. Ramos kim?",
        },
      },
      {
        passageId: "the-call-from-inside",
        next: {
          en: "What is hidden under Gloria's bucket?",
          ar: "ماذا يوجد مخفياً تحت دلو غلوريا؟",
          es: "¿Qué hay escondido debajo del cubo de Gloria?",
          tr: "Gloria'nın kovasının altında ne saklı?",
        },
      },
      {
        passageId: "minus-six",
        next: {
          en: "Who will come to help at the bridge?",
          ar: "من سيأتي للمساعدة عند الجسر؟",
          es: "¿Quién vendrá a ayudar al puente?",
          tr: "Köprüye yardıma kim gelecek?",
        },
      },
      {
        passageId: "the-ice-cream-van",
        next: {
          en: "Somebody finally listened. Thank you for reading.",
          ar: "أخيراً استمع أحدهم. شكراً لأنك قرأت.",
          es: "Por fin alguien escuchó. Gracias por leer.",
          tr: "Sonunda biri dinledi. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "no-signal",
    level: "B1",
    title: { en: "No Signal", ar: "بلا إشارة", es: "Sin señal", tr: "Sinyal Yok" },
    total: 7,
    women: ["Grandma", "Ava", "Mom"],
    episodes: [
      {
        passageId: "the-basket",
        next: {
          en: "Who is awake in Ava's room?",
          ar: "من المستيقظ في غرفة آفا؟",
          es: "¿Quién está despierto en el cuarto de Ava?",
          tr: "Ava'nın odasında kim uyanık?",
        },
      },
      {
        passageId: "the-blue-light",
        next: {
          en: "What does Grandma bring for Dad?",
          ar: "ماذا تُحضر الجدة للأب؟",
          es: "¿Qué le trae la abuela a papá?",
          tr: "Büyükanne babası için ne getiriyor?",
        },
      },
      {
        passageId: "the-paper-map",
        next: {
          en: "What is in the garden?",
          ar: "ماذا يوجد في الحديقة؟",
          es: "¿Qué hay en el jardín?",
          tr: "Bahçede ne var?",
        },
      },
      {
        passageId: "the-telescope",
        next: {
          en: "Where is Tyler?",
          ar: "أين تايلر؟",
          es: "¿Dónde está Tyler?",
          tr: "Tyler nerede?",
        },
      },
      {
        passageId: "nobody-can-call",
        next: {
          en: "What is happening to Grandma's eyes?",
          ar: "ماذا يحدث لعيني الجدة؟",
          es: "¿Qué les pasa a los ojos de la abuela?",
          tr: "Büyükannenin gözlerine ne oluyor?",
        },
      },
      {
        passageId: "the-tops-of-your-heads",
        next: {
          en: "What is Ava's idea?",
          ar: "ما فكرة آفا؟",
          es: "¿Cuál es la idea de Ava?",
          tr: "Ava'nın fikri ne?",
        },
      },
      {
        passageId: "day-fourteen",
        next: {
          en: "The basket stays on the table every Sunday. Thank you for reading.",
          ar: "تبقى السلّة على الطاولة كل يوم أحد. شكراً لأنك قرأت.",
          es: "La cesta se queda en la mesa cada domingo. Gracias por leer.",
          tr: "Sepet her pazar masada kalıyor. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "nobody-is-filming",
    level: "B1",
    title: {
      en: "Nobody Is Filming",
      ar: "لا أحد يصوّر",
      es: "Nadie está grabando",
      tr: "Kimse Çekmiyor",
    },
    total: 7,
    women: ["Iris", "Priya", "Wendy"],
    episodes: [
      {
        passageId: "day-nine",
        next: {
          en: "Whose photo is missing from the wall?",
          ar: "صورة من المفقودة على الجدار؟",
          es: "¿De quién es la foto que falta en la pared?",
          tr: "Duvarda kimin fotoğrafı eksik?",
        },
      },
      {
        passageId: "the-sixth-photo",
        next: {
          en: "Why did the red light go out?",
          ar: "لماذا انطفأ الضوء الأحمر؟",
          es: "¿Por qué se apagó la luz roja?",
          tr: "Kırmızı ışık neden söndü?",
        },
      },
      {
        passageId: "the-storm",
        next: {
          en: "What is waiting in the room with the yellow window?",
          ar: "ما الذي ينتظر في الغرفة ذات النافذة الصفراء؟",
          es: "¿Qué espera en la habitación de la ventana amarilla?",
          tr: "Sarı pencereli odada ne bekliyor?",
        },
      },
      {
        passageId: "the-yellow-window",
        next: {
          en: "What was Finn's real job on the show?",
          ar: "ما عمل فين الحقيقي في البرنامج؟",
          es: "¿Cuál era el verdadero trabajo de Finn en el programa?",
          tr: "Finn'in programdaki gerçek işi neydi?",
        },
      },
      {
        passageId: "the-insider",
        next: {
          en: "Where is the missing crew?",
          ar: "أين الطاقم المفقود؟",
          es: "¿Dónde está el equipo desaparecido?",
          tr: "Kayıp ekip nerede?",
        },
      },
      {
        passageId: "the-raft",
        next: {
          en: "Who falls into the water?",
          ar: "من يسقط في الماء؟",
          es: "¿Quién se cae al agua?",
          tr: "Suya kim düşüyor?",
        },
      },
      {
        passageId: "no-cameras",
        next: {
          en: "Nobody filmed it, but you were there. Thank you for reading.",
          ar: "لم يصوّره أحد، لكنك كنتَ هناك. شكراً لأنك قرأت.",
          es: "Nadie lo grabó, pero tú estuviste allí. Gracias por leer.",
          tr: "Kimse çekmedi ama sen oradaydın. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "notes-to-myself",
    level: "B1",
    title: {
      en: "Notes to Myself",
      ar: "ملاحظات إلى نفسي",
      es: "Notas para mí misma",
      tr: "Kendime Notlar",
    },
    total: 7,
    women: ["Julia", "Pat", "Kim"],
    episodes: [
      {
        passageId: "the-man-with-the-flowers",
        next: {
          en: "Where will Julia find the second note?",
          ar: "أين ستجد جوليا الورقة الثانية؟",
          es: "¿Dónde encontrará Julia la segunda nota?",
          tr: "Julia ikinci notu nerede bulacak?",
        },
      },
      {
        passageId: "a-stranger-at-home",
        next: {
          en: "Who comes to visit Julia?",
          ar: "من يأتي لزيارة جوليا؟",
          es: "¿Quién viene a visitar a Julia?",
          tr: "Julia'yı ziyarete kim geliyor?",
        },
      },
      {
        passageId: "the-editor",
        next: {
          en: "What does 4417 open?",
          ar: "ماذا يفتح الرقم 4417؟",
          es: "¿Qué abre el 4417?",
          tr: "4417 neyi açıyor?",
        },
      },
      {
        passageId: "the-number",
        next: {
          en: "Whose voice is on the recorder?",
          ar: "صوت من في جهاز التسجيل؟",
          es: "¿De quién es la voz de la grabadora?",
          tr: "Kayıt cihazındaki ses kimin?",
        },
      },
      {
        passageId: "my-own-voice",
        next: {
          en: "What else has Mr. Vance hidden?",
          ar: "ماذا أخفى السيد فانس أيضاً؟",
          es: "¿Qué más ha escondido el señor Vance?",
          tr: "Bay Vance başka ne sakladı?",
        },
      },
      {
        passageId: "the-white-rose",
        next: {
          en: "What word does Julia answer with?",
          ar: "بأي كلمة تجيب جوليا؟",
          es: "¿Con qué palabra contesta Julia?",
          tr: "Julia hangi kelimeyle cevap veriyor?",
        },
      },
      {
        passageId: "the-man-with-the-coffee",
        next: {
          en: "Some things are worth remembering. Thank you for reading.",
          ar: "بعض الأشياء تستحق أن نتذكّرها. شكراً لأنك قرأت.",
          es: "Hay cosas que merece la pena recordar. Gracias por leer.",
          tr: "Bazı şeyler hatırlanmaya değer. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-sorry-office",
    level: "B1",
    title: {
      en: "The Sorry Office",
      ar: "مكتب الاعتذارات",
      es: "La oficina de disculpas",
      tr: "Özür Ofisi",
    },
    total: 7,
    women: ["Audrey", "Bride", "Gwen", "Mrs. Dalton"],
    episodes: [
      {
        passageId: "order-314",
        next: {
          en: "Who is sorry about a fire that happened long ago?",
          ar: "من الذي يعتذر عن حريق حدث منذ زمن بعيد؟",
          es: "¿Quién lamenta un incendio de hace tantos años?",
          tr: "Çok eski bir yangın için kim özür diliyor?",
        },
      },
      {
        passageId: "rule-one",
        next: {
          en: "What will Audrey find in the town where it happened?",
          ar: "ماذا ستجد أودري في البلدة التي حدث فيها ذلك؟",
          es: "¿Qué encontrará Audrey en el pueblo donde ocurrió?",
          tr: "Audrey olayın geçtiği kasabada ne bulacak?",
        },
      },
      {
        passageId: "the-music-shop",
        next: {
          en: "What is written on page three?",
          ar: "ماذا كُتب في الصفحة الثالثة؟",
          es: "¿Qué pone en la página tres?",
          tr: "Üçüncü sayfada ne yazıyor?",
        },
      },
      {
        passageId: "page-three",
        next: {
          en: "What will Audrey find in Nathan's office?",
          ar: "ماذا ستجد أودري في مكتب ناثان؟",
          es: "¿Qué encontrará Audrey en el despacho de Nathan?",
          tr: "Audrey, Nathan'ın odasında ne bulacak?",
        },
      },
      {
        passageId: "dear-audrey",
        next: {
          en: "What will Nathan do when he can't use a letter?",
          ar: "ماذا سيفعل ناثان عندما لا يستطيع استعمال رسالة؟",
          es: "¿Qué hará Nathan cuando no pueda usar una carta?",
          tr: "Nathan mektup kullanamayınca ne yapacak?",
        },
      },
      {
        passageId: "no-envelope",
        next: {
          en: "What will Dad say when the glass door opens?",
          ar: "ماذا سيقول الأب عندما يُفتح الباب الزجاجي؟",
          es: "¿Qué dirá el padre cuando se abra la puerta de cristal?",
          tr: "Cam kapı açılınca baba ne diyecek?",
        },
      },
      {
        passageId: "delivered-in-person",
        next: {
          en: "Order 314 is closed. Thank you for reading.",
          ar: "أُغلق الطلب رقم 314. شكراً لك على القراءة.",
          es: "El pedido 314 está cerrado. Gracias por leer.",
          tr: "314 numaralı sipariş kapandı. Okuduğun için teşekkürler.",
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
  {
    id: "employee-of-the-year",
    level: "B2",
    title: {
      en: "Employee of the Year",
      ar: "موظف السنة",
      es: "El empleado del año",
      tr: "Yılın Çalışanı",
    },
    total: 7,
    women: ["Naomi", "Bea", "Irene"],
    episodes: [
      {
        passageId: "desk-forty-seven",
        next: {
          en: "Why has nobody ever really met Martin Doyle?",
          ar: "لماذا لم يلتقِ أحد مارتن دويل حقاً؟",
          es: "¿Por qué nadie ha conocido de verdad a Martin Doyle?",
          tr: "Martin Doyle ile neden hiç kimse gerçekten tanışmadı?",
        },
      },
      {
        passageId: "the-man-in-the-picture",
        next: {
          en: "Who is really doing Martin Doyle's work?",
          ar: "من الذي يقوم حقاً بعمل مارتن دويل؟",
          es: "¿Quién hace en realidad el trabajo de Martin Doyle?",
          tr: "Martin Doyle'un işini aslında kim yapıyor?",
        },
      },
      {
        passageId: "one-wrong-letter",
        next: {
          en: "Where does Martin's salary go every month?",
          ar: "إلى أين يذهب راتب مارتن كل شهر؟",
          es: "¿Adónde va cada mes el sueldo de Martin?",
          tr: "Martin'in maaşı her ay nereye gidiyor?",
        },
      },
      {
        passageId: "the-twenty-eighth",
        next: {
          en: "What does the director want from Martin Doyle?",
          ar: "ماذا يريد المدير من مارتن دويل؟",
          es: "¿Qué quiere el director de Martin Doyle?",
          tr: "Direktör, Martin Doyle'dan ne istiyor?",
        },
      },
      {
        passageId: "vice-president-nobody",
        next: {
          en: "Who will walk onto the stage as Martin Doyle?",
          ar: "من سيصعد إلى المنصة باسم مارتن دويل؟",
          es: "¿Quién subirá al escenario como Martin Doyle?",
          tr: "Sahneye Martin Doyle olarak kim çıkacak?",
        },
      },
      {
        passageId: "martin-doyle-speaks",
        next: {
          en: "Why was Daniel's form really one day late?",
          ar: "لماذا تأخرت استمارة دانيال يوماً واحداً حقاً؟",
          es: "¿Por qué el formulario de Daniel llegó en realidad un día tarde?",
          tr: "Daniel'in formu aslında neden bir gün geç kalmıştı?",
        },
      },
      {
        passageId: "the-first-of-may",
        next: {
          en: "Martin Doyle has retired. Thank you for reading.",
          ar: "تقاعد مارتن دويل. شكراً لأنك قرأت.",
          es: "Martin Doyle se ha jubilado. Gracias por leer.",
          tr: "Martin Doyle emekli oldu. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "second-opinion",
    level: "B2",
    title: { en: "Second Opinion", ar: "رأي ثانٍ", es: "Segunda opinión", tr: "İkinci Görüş" },
    total: 7,
    women: ["Rachel", "Hannah", "Mrs. Chen"],
    episodes: [
      {
        passageId: "the-new-colleague",
        next: {
          en: "Who will Sage be right about next?",
          ar: "في حالة من سيكون سيج محقاً في المرة القادمة؟",
          es: "¿En qué acertará Sage la próxima vez?",
          tr: "Sage bir dahaki sefere kimin hakkında haklı çıkacak?",
        },
      },
      {
        passageId: "low-risk",
        next: {
          en: "Will Lily be all right?",
          ar: "هل ستكون ليلي بخير؟",
          es: "¿Se pondrá bien Lily?",
          tr: "Lily iyi olacak mı?",
        },
      },
      {
        passageId: "a-simple-statement",
        next: {
          en: "What has Hannah been keeping in her drawer?",
          ar: "ماذا كانت هانا تحتفظ في درجها؟",
          es: "¿Qué guardaba Hannah en su cajón?",
          tr: "Hannah çekmecesinde ne saklıyordu?",
        },
      },
      {
        passageId: "what-the-nurses-saw",
        next: {
          en: "What did Sage learn from?",
          ar: "من أي شيء تعلّم سيج؟",
          es: "¿De qué aprendió Sage?",
          tr: "Sage neyden öğrendi?",
        },
      },
      {
        passageId: "the-fine-print",
        next: {
          en: "What will Marcus bring to the hearing?",
          ar: "ماذا سيُحضر ماركوس إلى الجلسة؟",
          es: "¿Qué llevará Marcus a la audiencia?",
          tr: "Marcus oturuma ne getirecek?",
        },
      },
      {
        passageId: "page-twelve",
        next: {
          en: "What will the board decide about Sage?",
          ar: "ماذا سيقرّر المجلس بشأن سيج؟",
          es: "¿Qué decidirá el consejo sobre Sage?",
          tr: "Kurul Sage hakkında ne karar verecek?",
        },
      },
      {
        passageId: "recommend-coffee",
        next: {
          en: "Two opinions, side by side. Thank you for reading.",
          ar: "رأيان، جنباً إلى جنب. شكراً لأنك قرأت.",
          es: "Dos opiniones, una al lado de la otra. Gracias por leer.",
          tr: "İki görüş, yan yana. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "box-212",
    level: "B2",
    title: { en: "Box 212", ar: "الصندوق 212", es: "La caja 212", tr: "212 Numaralı Kasa" },
    total: 7,
    women: ["Helen", "Olivia", "Mrs. Whitlock"],
    episodes: [
      {
        passageId: "ten-oh-four",
        next: {
          en: "How does the robber know the bank so well?",
          ar: "كيف يعرف اللص البنك بهذا القدر؟",
          es: "¿Cómo conoce tan bien el banco el atracador?",
          tr: "Soyguncu bankayı nasıl bu kadar iyi biliyor?",
        },
      },
      {
        passageId: "four-minutes-slow",
        next: {
          en: "What does Arthur believe is in the box?",
          ar: "ماذا يعتقد آرثر أن في الخزنة؟",
          es: "¿Qué cree Arthur que hay en la caja?",
          tr: "Arthur kasada ne olduğuna inanıyor?",
        },
      },
      {
        passageId: "thirty-years-of-interest",
        next: {
          en: "Who is Arthur's partner?",
          ar: "من شريك آرثر؟",
          es: "¿Quién es el cómplice de Arthur?",
          tr: "Arthur'un ortağı kim?",
        },
      },
      {
        passageId: "the-eleventh-hostage",
        next: {
          en: "What is hidden inside the ball of wool?",
          ar: "ما المخبّأ داخل كرة الصوف؟",
          es: "¿Qué se esconde dentro del ovillo de lana?",
          tr: "Yün yumağının içinde ne saklı?",
        },
      },
      {
        passageId: "the-key-in-the-wool",
        next: {
          en: "What do the hostages do in the dark?",
          ar: "ماذا يفعل الرهائن في الظلام؟",
          es: "¿Qué hacen los rehenes a oscuras?",
          tr: "Rehineler karanlıkta ne yapıyor?",
        },
      },
      {
        passageId: "lights-out",
        next: {
          en: "Why is Mrs. Whitlock smiling at an empty box?",
          ar: "لماذا تبتسم السيدة ويتلوك لخزنة فارغة؟",
          es: "¿Por qué sonríe la señora Whitlock ante una caja vacía?",
          tr: "Bayan Whitlock boş kasaya neden gülümsüyor?",
        },
      },
      {
        passageId: "nothing-was-stolen",
        next: {
          en: "The clock is right at last. Thank you for reading.",
          ar: "صارت الساعة مضبوطة أخيراً. شكراً لأنك قرأت.",
          es: "Por fin el reloj está en hora. Gracias por leer.",
          tr: "Saat nihayet doğru. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "the-man-from-velmora",
    level: "B2",
    title: {
      en: "The Man from Velmora",
      ar: "الرجل القادم من فيلمورا",
      es: "El hombre de Velmora",
      tr: "Velmora'dan Gelen Adam",
    },
    total: 7,
    women: ["Quinn", "Finch", "Petra"],
    episodes: [
      {
        passageId: "country-of-origin",
        next: {
          en: "Is his language real?",
          ar: "هل لغته حقيقية؟",
          es: "¿Es real su idioma?",
          tr: "Dili gerçek mi?",
        },
      },
      {
        passageId: "forty-words-for-rain",
        next: {
          en: "Who was singing in the corridor?",
          ar: "من كان يغنّي في الممر؟",
          es: "¿Quién cantaba en el pasillo?",
          tr: "Koridorda kim şarkı söylüyordu?",
        },
      },
      {
        passageId: "the-night-cleaner",
        next: {
          en: "What is under the lake?",
          ar: "ماذا يوجد تحت البحيرة؟",
          es: "¿Qué hay debajo del lago?",
          tr: "Gölün altında ne var?",
        },
      },
      {
        passageId: "uninhabited",
        next: {
          en: "What does the deportation form refuse to accept?",
          ar: "ما الذي ترفض استمارة الترحيل قبوله؟",
          es: "¿Qué se niega a aceptar el formulario de deportación?",
          tr: "Sınır dışı formu neyi kabul etmiyor?",
        },
      },
      {
        passageId: "deport-him-where",
        next: {
          en: "What did the newspaper's headline say?",
          ar: "ماذا كان عنوان الجريدة يقول؟",
          es: "¿Qué decía el titular del periódico?",
          tr: "Gazetenin manşetinde ne yazıyordu?",
        },
      },
      {
        passageId: "arrivals",
        next: {
          en: "Who opens a second desk?",
          ar: "من يفتح مكتباً ثانياً؟",
          es: "¿Quién abre un segundo mostrador?",
          tr: "İkinci masayı kim açıyor?",
        },
      },
      {
        passageId: "page-one",
        next: {
          en: "Velmora is on the map again. Thank you for reading.",
          ar: "عادت فيلمورا إلى الخريطة. شكراً لأنك قرأت.",
          es: "Velmora vuelve a estar en el mapa. Gracias por leer.",
          tr: "Velmora yeniden haritada. Okuduğun için teşekkürler.",
        },
      },
    ],
  },
  {
    id: "seven-seconds",
    level: "B2",
    title: { en: "Seven Seconds", ar: "سبع ثوانٍ", es: "Siete segundos", tr: "Yedi Saniye" },
    total: 7,
    women: ["Miriam", "Lena", "Mrs. Kessler"],
    episodes: [
      {
        passageId: "the-hero-of-flight-616",
        next: {
          en: "What made that small, sharp sound?",
          ar: "ما الذي أصدر ذلك الصوت الصغير الحادّ؟",
          es: "¿Qué produjo aquel sonido pequeño y seco?",
          tr: "O küçük, keskin sesi ne çıkardı?",
        },
      },
      {
        passageId: "word-by-word",
        next: {
          en: "Where is the first officer now?",
          ar: "أين مساعدة القائد الآن؟",
          es: "¿Dónde está ahora la copiloto?",
          tr: "İkinci pilot şimdi nerede?",
        },
      },
      {
        passageId: "behind-the-wheel",
        next: {
          en: "What did the passenger in the first row see?",
          ar: "ماذا رأت الراكبة في الصف الأول؟",
          es: "¿Qué vio la pasajera de la primera fila?",
          tr: "Ön sıradaki yolcu ne gördü?",
        },
      },
      {
        passageId: "seat-1a",
        next: {
          en: "Who turned the volume down?",
          ar: "من خفض الصوت؟",
          es: "¿Quién bajó el volumen?",
          tr: "Sesi kim kıstı?",
        },
      },
      {
        passageId: "fourteen-hours",
        next: {
          en: "How will the captain explain his perfect story?",
          ar: "كيف سيفسّر القائد قصته المتقنة؟",
          es: "¿Cómo explicará el comandante su historia perfecta?",
          tr: "Kaptan kusursuz hikâyesini nasıl açıklayacak?",
        },
      },
      {
        passageId: "two-cups",
        next: {
          en: "Two seconds are still silent. What is hidden in them?",
          ar: "ما زالت هناك ثانيتان صامتتان. ماذا تخفيان؟",
          es: "Quedan dos segundos en silencio. ¿Qué esconden?",
          tr: "Hâlâ sessiz olan iki saniye var. İçlerinde ne saklı?",
        },
      },
      {
        passageId: "the-last-two-seconds",
        next: {
          en: "The transcript is signed. Thank you for reading.",
          ar: "وُقّع النص. شكراً لك على القراءة.",
          es: "La transcripción está firmada. Gracias por leer.",
          tr: "Döküm imzalandı. Okuduğun için teşekkürler.",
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
  cefrLevels: CefrReading = false,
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
  cefrLevels: CefrReading = false,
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
