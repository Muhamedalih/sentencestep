/**
 * The opening lesson's scenes (permission openerScenes): the text of the twelve draft rows
 * `onboarding-scene-<scene>-<tier>` — four scenes, a four-sentence story for each tier, written in the
 * second person so the visitor types themselves succeeding. Owner-approved 2026-12-05. This file is
 * the record of what was inserted (insert only, new rows, new clips); the lesson page reads the rows
 * themselves, never this file.
 *
 * As in every opening-lesson row, `en` carries no full stop at the end (commas and colons stay).
 * `words` is the Arabic gloss of each space-separated token, in order.
 */

import type { OpenerSceneId, OpenerSceneTier } from "@/lib/opener/scenes";

export interface OpenerSceneLine {
  en: string;
  ar: string;
  es: string;
  tr: string;
  words: readonly string[];
}

export const OPENER_SCENE_TEXT: Record<
  OpenerSceneId,
  Record<OpenerSceneTier, readonly OpenerSceneLine[]>
> = {
  airport: {
    beginner: [
      {
        en: "You are at the airport",
        ar: "أنت في المطار.",
        es: "Estás en el aeropuerto",
        tr: "Havalimanındasın",
        words: ["أنت", "تكون", "في", "الـ", "المطار"],
      },
      {
        en: "A man asks you a question",
        ar: "رجل يسألك سؤالاً.",
        es: "Un hombre te hace una pregunta",
        tr: "Bir adam sana bir soru soruyor",
        words: ["أداة نكرة", "رجل", "يسأل", "ـكَ", "أداة نكرة", "سؤالاً"],
      },
      {
        en: "You understand him",
        ar: "تفهمه.",
        es: "Lo entiendes",
        tr: "Onu anlıyorsun",
        words: ["أنت", "تفهم", "ـهُ"],
      },
      {
        en: "You answer in English, and he smiles",
        ar: "تجيبه بالإنجليزية، فيبتسم.",
        es: "Le respondes en inglés, y él sonríe",
        tr: "Ona İngilizce cevap veriyorsun ve o gülümsüyor",
        words: ["أنت", "تجيب", "بـ", "الإنجليزية", "و", "هو", "يبتسم"],
      },
    ],
    intermediate: [
      {
        en: "Your flight lands at night",
        ar: "طائرتك تهبط ليلاً.",
        es: "Tu vuelo aterriza de noche",
        tr: "Uçağın gece iniyor",
        words: ["ـكَ", "رحلة طيران", "تهبط", "في", "الليل"],
      },
      {
        en: "The officer asks why you came",
        ar: "يسألك الضابط لماذا أتيت.",
        es: "El agente te pregunta por qué viniste",
        tr: "Memur neden geldiğini soruyor",
        words: ["الـ", "الضابط", "يسأل", "لماذا", "أنت", "أتيت"],
      },
      {
        en: "Last year, you could not answer this question",
        ar: "في العام الماضي، لم تكن تستطيع الإجابة عن هذا السؤال.",
        es: "El año pasado, no podías responder esta pregunta",
        tr: "Geçen yıl bu soruya cevap veremiyordun",
        words: ["الماضي", "عام", "أنت", "استطعت", "لا", "تجيب", "هذا", "السؤال"],
      },
      {
        en: "Tonight, you explain everything with a smile",
        ar: "الليلة، تشرح كل شيء بابتسامة.",
        es: "Esta noche, lo explicas todo con una sonrisa",
        tr: "Bu gece her şeyi gülümseyerek anlatıyorsun",
        words: ["الليلة", "أنت", "تشرح", "كل شيء", "مع", "أداة نكرة", "ابتسامة"],
      },
    ],
    advanced: [
      {
        en: "Your connecting flight is canceled",
        ar: "رحلتك التالية أُلغيت.",
        es: "Tu vuelo de conexión está cancelado",
        tr: "Aktarmalı uçuşun iptal edildi",
        words: ["ـكَ", "المتصلة", "رحلة", "تكون", "أُلغيت"],
      },
      {
        en: "Every announcement is fast, noisy and full of details",
        ar: "كل الإعلانات سريعة ومزدحمة ومليئة بالتفاصيل.",
        es: "Cada anuncio es rápido, ruidoso y lleno de detalles",
        tr: "Her anons hızlı, gürültülü ve ayrıntılarla dolu",
        words: ["كل", "إعلان", "يكون", "سريع", "صاخب", "و", "مليء", "بـ", "التفاصيل"],
      },
      {
        en: "You catch the one detail everyone missed: gate nine",
        ar: "تلتقط التفصيلة التي فاتت الجميع: البوابة التاسعة.",
        es: "Captas el único detalle que todos se perdieron: la puerta nueve",
        tr: "Herkesin kaçırdığı tek ayrıntıyı yakalıyorsun: dokuz numaralı kapı",
        words: ["أنت", "تلتقط", "الـ", "الوحيدة", "التفصيلة", "الجميع", "فاتَ", "بوابة", "تسعة"],
      },
      {
        en: "By the time they work it out, you are already boarding",
        ar: "وحين يفهمون، تكون أنت قد بدأت الصعود.",
        es: "Para cuando ellos lo entienden, tú ya estás embarcando",
        tr: "Onlar durumu anladığında sen çoktan uçağa biniyorsun",
        words: [
          "عند",
          "الـ",
          "وقت",
          "هم",
          "يكتشفون",
          "ـهُ",
          "(work out = يفهم)",
          "أنت",
          "تكون",
          "بالفعل",
          "تصعد الطائرة",
        ],
      },
    ],
  },
  work: {
    beginner: [
      {
        en: "You have a new job",
        ar: "عندك وظيفة جديدة.",
        es: "Tienes un trabajo nuevo",
        tr: "Yeni bir işin var",
        words: ["أنت", "تملك", "أداة نكرة", "جديدة", "وظيفة"],
      },
      {
        en: "Your boss speaks English",
        ar: "مديرك يتكلم الإنجليزية.",
        es: "Tu jefe habla inglés",
        tr: "Patronun İngilizce konuşuyor",
        words: ["ـكَ", "مدير", "يتكلم", "الإنجليزية"],
      },
      {
        en: "Today, you understand every word",
        ar: "اليوم، تفهم كل كلمة.",
        es: "Hoy entiendes cada palabra",
        tr: "Bugün her kelimeyi anlıyorsun",
        words: ["اليوم", "أنت", "تفهم", "كل", "كلمة"],
      },
      {
        en: "And you answer without fear",
        ar: "وتجيب بلا خوف.",
        es: "Y respondes sin miedo",
        tr: "Ve korkmadan cevap veriyorsun",
        words: ["و", "أنت", "تجيب", "بدون", "خوف"],
      },
    ],
    intermediate: [
      {
        en: "The meeting starts in five minutes",
        ar: "الاجتماع يبدأ بعد خمس دقائق.",
        es: "La reunión empieza en cinco minutos",
        tr: "Toplantı beş dakika sonra başlıyor",
        words: ["الـ", "الاجتماع", "يبدأ", "بعد", "خمس", "دقائق"],
      },
      {
        en: "Everyone in the room speaks English",
        ar: "كل من في الغرفة يتكلم الإنجليزية.",
        es: "Todos en la sala hablan inglés",
        tr: "Odadaki herkes İngilizce konuşuyor",
        words: ["الجميع", "في", "الـ", "الغرفة", "يتكلم", "الإنجليزية"],
      },
      {
        en: "You used to stay quiet in meetings like this",
        ar: "كنت تبقى صامتاً في اجتماعات مثل هذا.",
        es: "Antes te quedabas callado en reuniones como esta",
        tr: "Eskiden böyle toplantılarda sessiz kalırdın",
        words: ["أنت", "اعتدتَ", "أن", "تبقى", "صامتاً", "في", "اجتماعات", "مثل", "هذا"],
      },
      {
        en: "Today, you share your idea, and they listen",
        ar: "اليوم، تطرح فكرتك، فيستمعون.",
        es: "Hoy compartes tu idea, y ellos escuchan",
        tr: "Bugün fikrini paylaşıyorsun ve onlar dinliyor",
        words: ["اليوم", "أنت", "تشارك", "ـكَ", "فكرة", "و", "هم", "يستمعون"],
      },
    ],
    advanced: [
      {
        en: "The client calls with a serious problem",
        ar: "العميل يتصل بمشكلة جدية.",
        es: "El cliente llama con un problema serio",
        tr: "Müşteri ciddi bir sorunla arıyor",
        words: ["الـ", "العميل", "يتصل", "مع", "أداة نكرة", "جدية", "مشكلة"],
      },
      {
        en: "He talks fast, and he is clearly upset",
        ar: "يتكلم بسرعة، ومن الواضح أنه منزعج.",
        es: "Habla rápido, y está claramente molesto",
        tr: "Hızlı konuşuyor ve belli ki sinirli",
        words: ["هو", "يتكلم", "بسرعة", "و", "هو", "يكون", "بوضوح", "منزعج"],
      },
      {
        en: "You stay calm and ask exactly the right questions",
        ar: "تبقى هادئاً وتسأل الأسئلة الصحيحة تماماً.",
        es: "Mantienes la calma y haces exactamente las preguntas correctas",
        tr: "Sakin kalıyor ve tam da doğru soruları soruyorsun",
        words: ["أنت", "تبقى", "هادئاً", "و", "تسأل", "تماماً", "الـ", "الصحيحة", "الأسئلة"],
      },
      {
        en: "Ten minutes later, he thanks you for saving the deal",
        ar: "بعد عشر دقائق، يشكرك لأنك أنقذت الصفقة.",
        es: "Diez minutos después, te agradece por salvar el trato",
        tr: "On dakika sonra anlaşmayı kurtardığın için sana teşekkür ediyor",
        words: ["عشر", "دقائق", "لاحقاً", "هو", "يشكر", "ـكَ", "على", "إنقاذ", "الـ", "الصفقة"],
      },
    ],
  },
  university: {
    beginner: [
      {
        en: "You open an English book",
        ar: "تفتح كتاباً بالإنجليزية.",
        es: "Abres un libro en inglés",
        tr: "İngilizce bir kitap açıyorsun",
        words: ["أنت", "تفتح", "أداة نكرة", "إنجليزي", "كتاب"],
      },
      {
        en: "The first page looks hard",
        ar: "الصفحة الأولى تبدو صعبة.",
        es: "La primera página parece difícil",
        tr: "İlk sayfa zor görünüyor",
        words: ["الـ", "الأولى", "الصفحة", "تبدو", "صعبة"],
      },
      {
        en: "You read it again, slowly",
        ar: "تقرؤها مرة أخرى، ببطء.",
        es: "La lees otra vez, despacio",
        tr: "Onu tekrar, yavaşça okuyorsun",
        words: ["أنت", "تقرأ", "ـها", "مرة أخرى", "ببطء"],
      },
      {
        en: "Now you understand it",
        ar: "الآن تفهمها.",
        es: "Ahora la entiendes",
        tr: "Şimdi onu anlıyorsun",
        words: ["الآن", "أنت", "تفهم", "ـها"],
      },
    ],
    intermediate: [
      {
        en: "Your first lecture is in English",
        ar: "محاضرتك الأولى بالإنجليزية.",
        es: "Tu primera clase es en inglés",
        tr: "İlk dersin İngilizce",
        words: ["ـكَ", "الأولى", "محاضرة", "تكون", "بـ", "الإنجليزية"],
      },
      {
        en: "The professor speaks quickly",
        ar: "الأستاذ يتكلم بسرعة.",
        es: "El profesor habla rápido",
        tr: "Profesör hızlı konuşuyor",
        words: ["الـ", "الأستاذ", "يتكلم", "بسرعة"],
      },
      {
        en: "But you follow every point and take notes",
        ar: "لكنك تتابع كل نقطة وتدوّن الملاحظات.",
        es: "Pero sigues cada punto y tomas apuntes",
        tr: "Ama her noktayı takip edip not alıyorsun",
        words: ["لكن", "أنت", "تتابع", "كل", "نقطة", "و", "تأخذ", "ملاحظات"],
      },
      {
        en: "After class, a student asks to borrow your notes",
        ar: "بعد المحاضرة، يطلب منك طالب أن يستعير ملاحظاتك.",
        es: "Después de clase, un estudiante te pide prestados tus apuntes",
        tr: "Dersten sonra bir öğrenci notlarını ödünç istiyor",
        words: ["بعد", "المحاضرة", "أداة نكرة", "طالب", "يطلب", "أن", "يستعير", "ـكَ", "ملاحظات"],
      },
    ],
    advanced: [
      {
        en: "You stand up to present your research",
        ar: "تقف لتعرض بحثك.",
        es: "Te levantas para presentar tu investigación",
        tr: "Araştırmanı sunmak için ayağa kalkıyorsun",
        words: ["أنت", "تقف", "(stand up = تنهض)", "لـ", "تعرض", "ـكَ", "بحث"],
      },
      {
        en: "The hall is full, and the questions are tough",
        ar: "القاعة ممتلئة، والأسئلة صعبة.",
        es: "La sala está llena, y las preguntas son difíciles",
        tr: "Salon dolu ve sorular zor",
        words: ["الـ", "القاعة", "تكون", "ممتلئة", "و", "الـ", "الأسئلة", "تكون", "صعبة"],
      },
      {
        en: "You answer each one clearly, without notes",
        ar: "تجيب عن كل سؤال بوضوح، دون أوراق.",
        es: "Respondes cada una con claridad, sin notas",
        tr: "Her birini notsuz, net bir şekilde cevaplıyorsun",
        words: ["أنت", "تجيب", "كل", "واحد", "بوضوح", "دون", "أوراق"],
      },
      {
        en: "When you finish, the room breaks into applause",
        ar: "وحين تنتهي، تضجّ القاعة بالتصفيق.",
        es: "Cuando terminas, la sala estalla en aplausos",
        tr: "Bitirdiğinde salon alkışlarla inliyor",
        words: ["عندما", "أنت", "تنتهي", "الـ", "القاعة", "تنفجر", "بـ", "تصفيق"],
      },
    ],
  },
  films: {
    beginner: [
      {
        en: "You watch a new film",
        ar: "تشاهد فيلماً جديداً.",
        es: "Ves una película nueva",
        tr: "Yeni bir film izliyorsun",
        words: ["أنت", "تشاهد", "أداة نكرة", "جديد", "فيلم"],
      },
      {
        en: "There are no subtitles",
        ar: "لا توجد ترجمة.",
        es: "No hay subtítulos",
        tr: "Altyazı yok",
        words: ["هناك", "يوجد", "لا", "ترجمة"],
      },
      {
        en: "But you understand the jokes",
        ar: "لكنك تفهم النكات.",
        es: "Pero entiendes los chistes",
        tr: "Ama şakaları anlıyorsun",
        words: ["لكن", "أنت", "تفهم", "الـ", "النكات"],
      },
      {
        en: "You laugh before your friends",
        ar: "تضحك قبل أصدقائك.",
        es: "Te ríes antes que tus amigos",
        tr: "Arkadaşlarından önce gülüyorsun",
        words: ["أنت", "تضحك", "قبل", "ـكَ", "أصدقاء"],
      },
    ],
    intermediate: [
      {
        en: "Your favorite series has a new episode",
        ar: "مسلسلك المفضّل نزلت منه حلقة جديدة.",
        es: "Tu serie favorita tiene un episodio nuevo",
        tr: "En sevdiğin dizinin yeni bölümü çıktı",
        words: ["ـكَ", "المفضّل", "مسلسل", "لديه", "أداة نكرة", "جديدة", "حلقة"],
      },
      {
        en: "The translation will not be ready until tomorrow",
        ar: "الترجمة لن تكون جاهزة قبل الغد.",
        es: "La traducción no estará lista hasta mañana",
        tr: "Çeviri yarına kadar hazır olmayacak",
        words: ["الـ", "الترجمة", "سوف", "لا", "تكون", "جاهزة", "حتى", "الغد"],
      },
      {
        en: "So you watch it in English tonight",
        ar: "فتشاهدها بالإنجليزية الليلة.",
        es: "Así que la ves en inglés esta noche",
        tr: "Bu yüzden bu gece İngilizce izliyorsun",
        words: ["لذلك", "أنت", "تشاهد", "ـها", "بـ", "الإنجليزية", "الليلة"],
      },
      {
        en: "You catch every word, and the ending surprises you",
        ar: "تلتقط كل كلمة، والنهاية تفاجئك.",
        es: "Captas cada palabra, y el final te sorprende",
        tr: "Her kelimeyi yakalıyorsun ve son seni şaşırtıyor",
        words: ["أنت", "تلتقط", "كل", "كلمة", "و", "الـ", "النهاية", "تفاجئ", "ـكَ"],
      },
    ],
    advanced: [
      {
        en: "The film has no subtitles and a lot of slang",
        ar: "الفيلم بلا ترجمة ومليء بالعامية.",
        es: "La película no tiene subtítulos y tiene mucha jerga",
        tr: "Filmin altyazısı yok ve bolca argo var",
        words: ["الـ", "الفيلم", "لديه", "لا", "ترجمة", "و", "أداة نكرة", "كثير", "من", "العامية"],
      },
      {
        en: "The actors talk fast and mumble their lines",
        ar: "الممثلون يتكلمون بسرعة ويتمتمون بجملهم.",
        es: "Los actores hablan rápido y murmuran sus frases",
        tr: "Oyuncular hızlı konuşuyor ve repliklerini mırıldanıyor",
        words: ["الـ", "الممثلون", "يتكلمون", "بسرعة", "و", "يتمتمون", "ـهم", "جمل"],
      },
      {
        en: "You catch the joke hidden in the last scene",
        ar: "تلتقط النكتة المخفية في المشهد الأخير.",
        es: "Captas el chiste escondido en la última escena",
        tr: "Son sahnede saklı şakayı yakalıyorsun",
        words: ["أنت", "تلتقط", "الـ", "النكتة", "المخفية", "في", "الـ", "الأخير", "المشهد"],
      },
      {
        en: "Your friends need you to explain it to them",
        ar: "أصدقاؤك يحتاجونك لتشرحها لهم.",
        es: "Tus amigos necesitan que se lo expliques",
        tr: "Arkadaşlarının ona açıklamana ihtiyacı var",
        words: ["ـكَ", "أصدقاء", "يحتاجون", "ـكَ", "أن", "تشرح", "ـها", "لـ", "ـهم"],
      },
    ],
  },
};
