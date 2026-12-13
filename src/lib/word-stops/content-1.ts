/** The grammar stops of the first map level (A1–A2 topics), taught with rules of the A1 course. See types.ts. */

import { ex, q, stop, type WordStop } from "./types";

export const STOPS_1: Readonly<Record<string, readonly WordStop[]>> = {
  family: [
    stop(
      "a1-01",
      [
        ex("My {aunt} [is] a teacher.", "عمتي معلمة.", "Mi tía es profesora.", "Teyzem öğretmen."),
        ex(
          "My {parents} [are] at home.",
          "والداي في البيت.",
          "Mis padres están en casa.",
          "Annemle babam evde.",
        ),
      ],
      [
        q(
          "My {uncle} ___ very funny.",
          "is",
          "are",
          ["عمي مضحك جداً.", "Mi tío es muy divertido.", "Amcam çok komik."],
          [
            "uncle شخص واحد (he)، فنقول is.",
            "uncle es una persona (he): is.",
            "uncle tek kişi (he), bu yüzden is.",
          ],
        ),
        q(
          "My {cousin} and I ___ good friends.",
          "are",
          "is",
          [
            "أنا وابن عمي صديقان.",
            "Mi primo y yo somos buenos amigos.",
            "Kuzenim ve ben iyi arkadaşız.",
          ],
          ["شخصان (we)، فنقول are.", "Dos personas (we): are.", "İki kişi (we), bu yüzden are."],
        ),
        q(
          "I ___ the {grandfather} of three children.",
          "am",
          "is",
          ["أنا جدّ لثلاثة أطفال.", "Soy el abuelo de tres niños.", "Ben üç çocuğun dedesiyim."],
          ["مع I نقول am.", "Con I decimos am.", "I ile am kullanılır."],
        ),
      ],
    ),
    stop(
      "a1-03",
      [
        ex(
          "[My] {sister} is a doctor.",
          "أختي طبيبة.",
          "Mi hermana es médica.",
          "Kız kardeşim doktor.",
        ),
        ex(
          "Ali loves [his] {wife}.",
          "علي يحب زوجته.",
          "Ali quiere a su esposa.",
          "Ali karısını seviyor.",
        ),
      ],
      [
        q(
          "Sara and ___ {husband} live in Basra.",
          "her",
          "his",
          [
            "سارة وزوجها يسكنان في البصرة.",
            "Sara y su esposo viven en Basora.",
            "Sara ve kocası Basra'da yaşıyor.",
          ],
          ["Sara امرأة، فنقول her.", "Sara es mujer: her.", "Sara bir kadın, bu yüzden her."],
        ),
        q(
          "Is this ___ {son}? He looks like you.",
          "your",
          "you",
          [
            "هل هذا ابنك؟ يشبهك.",
            "¿Es tu hijo? Se parece a ti.",
            "Bu senin oğlun mu? Sana benziyor.",
          ],
          [
            "قبل الاسم نستعمل your لا you.",
            "Antes del nombre va your, no you.",
            "İsimden önce you değil your gelir.",
          ],
        ),
        q(
          "Omar has a {twin}. ___ name is Ahmed.",
          "His",
          "Her",
          [
            "لعمر توأم. اسمه أحمد.",
            "Omar tiene un gemelo. Se llama Ahmed.",
            "Ömer'in bir ikizi var. Adı Ahmet.",
          ],
          ["التوأم ولد، فنقول His.", "El gemelo es chico: His.", "İkiz erkek, bu yüzden His."],
        ),
      ],
    ),
    stop(
      "a1-09",
      [
        ex(
          "This is my [{grandson}'s] bike.",
          "هذه دراجة حفيدي.",
          "Esta es la bici de mi nieto.",
          "Bu torunumun bisikleti.",
        ),
        ex(
          "[My {stepmother}'s] food is very good.",
          "طعام زوجة أبي لذيذ جداً.",
          "La comida de mi madrastra está muy rica.",
          "Üvey annemin yemekleri çok güzel.",
        ),
      ],
      [
        q(
          "That is my ___ room.",
          "granddaughter's",
          "granddaughter",
          ["تلك غرفة حفيدتي.", "Esa es la habitación de mi nieta.", "Şu torunumun odası."],
          [
            "الغرفة لها، فنضيف 's.",
            "La habitación es suya: añadimos 's.",
            "Oda onun, bu yüzden 's ekleriz.",
          ],
        ),
        q(
          "We are going to my ___ house.",
          "in-laws'",
          "in-laws",
          [
            "نحن ذاهبون إلى بيت أهل زوجي.",
            "Vamos a casa de mis suegros.",
            "Kayınlarımın evine gidiyoruz.",
          ],
          [
            "جمع ينتهي بـ s نضيف ' فقط.",
            "Plural en s: solo añadimos '.",
            "s ile biten çoğulda sadece ' eklenir.",
          ],
        ),
        q(
          "The ___ name is Mary.",
          "widow's",
          "widow",
          ["اسم الأرملة ماري.", "La viuda se llama Mary.", "Dul kadının adı Mary."],
          ["الاسم لها، فنقول widow's.", "El nombre es suyo: widow's.", "İsim onun: widow's."],
        ),
      ],
    ),
  ],

  colors: [
    stop(
      "a1-27",
      [
        ex(
          "[Is] your car {red}? Yes, it is.",
          "هل سيارتك حمراء؟ نعم.",
          "¿Tu coche es rojo? Sí.",
          "Araban kırmızı mı? Evet.",
        ),
        ex(
          "[Are] the flowers {purple}?",
          "هل الزهور بنفسجية؟",
          "¿Las flores son moradas?",
          "Çiçekler mor mu?",
        ),
      ],
      [
        q(
          "___ the sky {blue} today?",
          "Is",
          "Are",
          ["هل السماء زرقاء اليوم؟", "¿El cielo está azul hoy?", "Bugün gökyüzü mavi mi?"],
          [
            "السؤال يبدأ بـ Is لشيء واحد.",
            "Una cosa: la pregunta empieza con Is.",
            "Tek şey için soru Is ile başlar.",
          ],
        ),
        q(
          "___ your shoes {brown}?",
          "Are",
          "Is",
          ["هل حذاؤك بني؟", "¿Tus zapatos son marrones?", "Ayakkabıların kahverengi mi?"],
          ["shoes جمع، فنبدأ بـ Are.", "shoes es plural: Are.", "shoes çoğul, bu yüzden Are."],
        ),
        q(
          "Is the bag {pink}? No, it ___.",
          "isn't",
          "aren't",
          ["هل الحقيبة وردية؟ لا.", "¿La bolsa es rosa? No.", "Çanta pembe mi? Hayır."],
          [
            "الجواب القصير: No, it isn't.",
            "Respuesta corta: No, it isn't.",
            "Kısa cevap: No, it isn't.",
          ],
        ),
      ],
    ),
    stop(
      "a1-33",
      [
        ex(
          "She has a [{black}] cat.",
          "عندها قطة سوداء.",
          "Ella tiene un gato negro.",
          "Onun siyah bir kedisi var.",
        ),
        ex(
          "I like the [{silver}] watches.",
          "تعجبني الساعات الفضية.",
          "Me gustan los relojes plateados.",
          "Gümüş saatleri seviyorum.",
        ),
      ],
      [
        q(
          "He bought a ___ .",
          "white car",
          "car white",
          ["اشترى سيارة بيضاء.", "Compró un coche blanco.", "Beyaz bir araba aldı."],
          ["الصفة قبل الاسم.", "El adjetivo va antes del nombre.", "Sıfat isimden önce gelir."],
        ),
        q(
          "Look at those ___ shoes.",
          "gray",
          "grays",
          ["انظر إلى ذلك الحذاء الرمادي.", "Mira esos zapatos grises.", "Şu gri ayakkabılara bak."],
          ["الصفة لا تأخذ s أبداً.", "El adjetivo nunca lleva s.", "Sıfat asla s almaz."],
        ),
        q(
          "My mother wears a ___ ring.",
          "gold",
          "golds",
          [
            "أمي تلبس خاتماً ذهبياً.",
            "Mi madre lleva un anillo de oro.",
            "Annem altın bir yüzük takıyor.",
          ],
          ["الصفة تبقى كما هي.", "El adjetivo no cambia.", "Sıfat değişmez."],
        ),
      ],
    ),
    stop(
      "a1-06",
      [
        ex(
          "[This] {navy} shirt is new.",
          "هذا القميص الكحلي جديد.",
          "Esta camisa azul marino es nueva.",
          "Bu lacivert gömlek yeni.",
        ),
        ex(
          "[Those] {cream} chairs are old.",
          "تلك الكراسي الكريمية قديمة.",
          "Esas sillas color crema son viejas.",
          "Şu krem sandalyeler eski.",
        ),
      ],
      [
        q(
          "___ {lime} cups here are mine.",
          "These",
          "This",
          [
            "هذه الأكواب الخضراء الفاتحة هنا لي.",
            "Estas tazas verde lima de aquí son mías.",
            "Buradaki bu açık yeşil fincanlar benim.",
          ],
          ["قريب وجمع، فنقول These.", "Cerca y plural: These.", "Yakın ve çoğul: These."],
        ),
        q(
          "Look at ___ {violet} flower over there.",
          "that",
          "those",
          [
            "انظر إلى تلك الزهرة البنفسجية هناك.",
            "Mira esa flor violeta de allí.",
            "Oradaki şu menekşe rengi çiçeğe bak.",
          ],
          ["بعيد ومفرد، فنقول that.", "Lejos y singular: that.", "Uzak ve tekil: that."],
        ),
        q(
          "___ {teal} bag in my hand is cheap.",
          "This",
          "That",
          [
            "هذه الحقيبة الزرقاء المخضرة في يدي رخيصة.",
            "Esta bolsa verde azulado en mi mano es barata.",
            "Elimdeki bu çamurcun mavisi çanta ucuz.",
          ],
          ["في يدي = قريب، فنقول This.", "En mi mano = cerca: This.", "Elimde = yakın: This."],
        ),
      ],
    ),
  ],

  animals: [
    stop(
      "a1-10",
      [
        ex(
          "My uncle has three [{horses}].",
          "عند عمي ثلاثة خيول.",
          "Mi tío tiene tres caballos.",
          "Amcamın üç atı var.",
        ),
        ex(
          "There are many [{sheep}] on the farm.",
          "في المزرعة خراف كثيرة.",
          "Hay muchas ovejas en la granja.",
          "Çiftlikte çok koyun var.",
        ),
      ],
      [
        q(
          "I can see two ___ in the yard.",
          "dogs",
          "dog",
          ["أرى كلبين في الفناء.", "Veo dos perros en el patio.", "Bahçede iki köpek görüyorum."],
          ["أكثر من واحد نضيف s.", "Más de uno: añadimos s.", "Birden fazla: s ekleriz."],
        ),
        q(
          "We have ten ___ and one rooster.",
          "chickens",
          "chicken",
          [
            "عندنا عشر دجاجات وديك واحد.",
            "Tenemos diez gallinas y un gallo.",
            "On tavuğumuz ve bir horozumuz var.",
          ],
          ["عشرة = جمع، فنقول chickens.", "Diez = plural: chickens.", "On = çoğul: chickens."],
        ),
        q(
          "Five white ___ are on the lake.",
          "ducks",
          "duck",
          [
            "خمس بطات بيضاء على البحيرة.",
            "Cinco patos blancos están en el lago.",
            "Gölde beş beyaz ördek var.",
          ],
          ["خمسة = جمع، نضيف s.", "Cinco = plural: s.", "Beş = çoğul: s."],
        ),
      ],
    ),
    stop(
      "a1-20",
      [
        ex(
          "A {monkey} [can climb] trees.",
          "القرد يستطيع تسلّق الأشجار.",
          "Un mono puede trepar árboles.",
          "Maymun ağaçlara tırmanabilir.",
        ),
        ex(
          "A {rabbit} [can't fly].",
          "الأرنب لا يستطيع الطيران.",
          "Un conejo no puede volar.",
          "Tavşan uçamaz.",
        ),
      ],
      [
        q(
          "A {tiger} can ___ very fast.",
          "run",
          "runs",
          [
            "النمر يستطيع الركض بسرعة كبيرة.",
            "Un tigre puede correr muy rápido.",
            "Kaplan çok hızlı koşabilir.",
          ],
          [
            "بعد can يأتي الفعل بلا s.",
            "Después de can, el verbo sin s.",
            "can'den sonra fiil s almaz.",
          ],
        ),
        q(
          "___ a {bear} swim? Yes, it can.",
          "Can",
          "Does",
          ["هل يستطيع الدب السباحة؟ نعم.", "¿Puede nadar un oso? Sí.", "Ayı yüzebilir mi? Evet."],
          ["السؤال يبدأ بـ Can.", "La pregunta empieza con Can.", "Soru Can ile başlar."],
        ),
        q(
          "An {elephant} ___ jump.",
          "can't",
          "don't",
          ["الفيل لا يستطيع القفز.", "Un elefante no puede saltar.", "Fil zıplayamaz."],
          ["النفي: can't + الفعل.", "Negación: can't + verbo.", "Olumsuz: can't + fiil."],
        ),
      ],
    ),
    stop(
      "a1-35",
      [
        ex(
          "A {turtle} [has got] a hard shell.",
          "للسلحفاة صدفة صلبة.",
          "La tortuga tiene un caparazón duro.",
          "Kaplumbağanın sert bir kabuğu var.",
        ),
        ex(
          "[I've got] a pet {snake}!",
          "عندي ثعبان أليف!",
          "¡Tengo una serpiente de mascota!",
          "Evcil bir yılanım var!",
        ),
      ],
      [
        q(
          "A {shark} ___ got sharp teeth.",
          "has",
          "have",
          [
            "للقرش أسنان حادة.",
            "El tiburón tiene dientes afilados.",
            "Köpekbalığının keskin dişleri var.",
          ],
          ["مع it نقول has got.", "Con it decimos has got.", "it ile has got kullanılır."],
        ),
        q(
          "{Whales} ___ got very big bodies.",
          "have",
          "has",
          [
            "للحيتان أجسام كبيرة جداً.",
            "Las ballenas tienen cuerpos muy grandes.",
            "Balinaların çok büyük vücutları var.",
          ],
          ["جمع (they)، فنقول have got.", "Plural (they): have got.", "Çoğul (they): have got."],
        ),
        q(
          "A {deer} ___ got horns? Yes, a male one has.",
          "Has",
          "Have",
          [
            "هل للغزال قرون؟ نعم، للذكر.",
            "¿El ciervo tiene cuernos? Sí, el macho.",
            "Geyiğin boynuzu var mı? Evet, erkeğin var.",
          ],
          ["السؤال مع it يبدأ بـ Has.", "Pregunta con it: Has.", "it ile soru Has ile başlar."],
        ),
      ],
    ),
  ],

  food: [
    stop(
      "a1-31",
      [
        ex(
          "I drink [{water}] every day.",
          "أشرب الماء كل يوم.",
          "Bebo agua todos los días.",
          "Her gün su içerim.",
        ),
        ex(
          "She eats two [{eggs}] for breakfast.",
          "تأكل بيضتين على الفطور.",
          "Ella come dos huevos en el desayuno.",
          "Kahvaltıda iki yumurta yer.",
        ),
      ],
      [
        q(
          "Can I have some ___ , please?",
          "rice",
          "rices",
          [
            "ممكن قليل من الرز من فضلك؟",
            "¿Me das un poco de arroz, por favor?",
            "Biraz pilav alabilir miyim lütfen?",
          ],
          ["rice لا يُعدّ، فلا يأخذ s.", "rice no se cuenta: sin s.", "rice sayılmaz, s almaz."],
        ),
        q(
          "We need ___ for the sandwiches.",
          "bread",
          "a bread",
          [
            "نحتاج خبزاً للسندويشات.",
            "Necesitamos pan para los sándwiches.",
            "Sandviçler için ekmek lazım.",
          ],
          ["bread لا يُعدّ، فلا نقول a.", "bread no se cuenta: sin a.", "bread sayılmaz, a almaz."],
        ),
        q(
          "He bought three ___ of {cheese}.",
          "pieces",
          "cheeses",
          ["اشترى ثلاث قطع من الجبن.", "Compró tres trozos de queso.", "Üç parça peynir aldı."],
          [
            "نعدّ غير المعدود بكلمة مثل pieces.",
            "Lo incontable se cuenta con pieces.",
            "Sayılmayan pieces ile sayılır.",
          ],
        ),
      ],
    ),
    stop(
      "a1-24",
      [
        ex(
          "I want [some] {fruit}.",
          "أريد بعض الفاكهة.",
          "Quiero algo de fruta.",
          "Biraz meyve istiyorum.",
        ),
        ex(
          "We don't have [any] {sugar}.",
          "ليس عندنا أي سكر.",
          "No tenemos azúcar.",
          "Hiç şekerimiz yok.",
        ),
      ],
      [
        q(
          "Is there ___ {salt} on the table?",
          "any",
          "some",
          ["هل يوجد ملح على الطاولة؟", "¿Hay sal en la mesa?", "Masada tuz var mı?"],
          ["في السؤال نستعمل any.", "En la pregunta usamos any.", "Soruda any kullanılır."],
        ),
        q(
          "I had ___ {fish} for lunch.",
          "some",
          "any",
          [
            "أكلت بعض السمك على الغداء.",
            "Comí pescado en el almuerzo.",
            "Öğle yemeğinde biraz balık yedim.",
          ],
          ["جملة مثبتة، فنستعمل some.", "Frase afirmativa: some.", "Olumlu cümle: some."],
        ),
        q(
          "There aren't ___ {vegetables} in the fridge.",
          "any",
          "some",
          [
            "لا توجد أي خضروات في الثلاجة.",
            "No hay verduras en la nevera.",
            "Buzdolabında hiç sebze yok.",
          ],
          ["جملة منفية، فنستعمل any.", "Frase negativa: any.", "Olumsuz cümle: any."],
        ),
      ],
    ),
    stop(
      "a1-38",
      [
        ex(
          "[How much] {coffee} do you drink?",
          "كم تشرب من القهوة؟",
          "¿Cuánto café bebes?",
          "Ne kadar kahve içiyorsun?",
        ),
        ex(
          "[How many] {salads} do we need?",
          "كم صحن سلطة نحتاج؟",
          "¿Cuántas ensaladas necesitamos?",
          "Kaç salata lazım?",
        ),
      ],
      [
        q(
          "How ___ {juice} is in the bottle?",
          "much",
          "many",
          [
            "كم من العصير في القنينة؟",
            "¿Cuánto zumo hay en la botella?",
            "Şişede ne kadar meyve suyu var?",
          ],
          ["juice لا يُعدّ، فنقول much.", "juice no se cuenta: much.", "juice sayılmaz: much."],
        ),
        q(
          "How ___ {restaurants} are on this street?",
          "many",
          "much",
          [
            "كم مطعماً في هذا الشارع؟",
            "¿Cuántos restaurantes hay en esta calle?",
            "Bu sokakta kaç restoran var?",
          ],
          [
            "restaurants تُعدّ، فنقول many.",
            "restaurants se cuentan: many.",
            "restaurants sayılır: many.",
          ],
        ),
        q(
          "How ___ is the {soup}? Three dollars.",
          "much",
          "many",
          [
            "بكم الشوربة؟ ثلاثة دولارات.",
            "¿Cuánto cuesta la sopa? Tres dólares.",
            "Çorba ne kadar? Üç dolar.",
          ],
          ["للسعر نقول How much.", "Para el precio: How much.", "Fiyat için How much."],
        ),
      ],
    ),
  ],

  house: [
    stop(
      "a1-21",
      [
        ex(
          "[There is] a {table} in the {kitchen}.",
          "توجد طاولة في المطبخ.",
          "Hay una mesa en la cocina.",
          "Mutfakta bir masa var.",
        ),
        ex(
          "[There are] two {windows} in my {bedroom}.",
          "توجد نافذتان في غرفة نومي.",
          "Hay dos ventanas en mi dormitorio.",
          "Yatak odamda iki pencere var.",
        ),
      ],
      [
        q(
          "There ___ four {chairs} in the room.",
          "are",
          "is",
          [
            "توجد أربعة كراسٍ في الغرفة.",
            "Hay cuatro sillas en la habitación.",
            "Odada dört sandalye var.",
          ],
          [
            "أكثر من شيء، فنقول there are.",
            "Más de una cosa: there are.",
            "Birden fazla: there are.",
          ],
        ),
        q(
          "There ___ a big {bed} in the hotel room.",
          "is",
          "are",
          [
            "يوجد سرير كبير في غرفة الفندق.",
            "Hay una cama grande en la habitación del hotel.",
            "Otel odasında büyük bir yatak var.",
          ],
          ["شيء واحد، فنقول there is.", "Una cosa: there is.", "Tek şey: there is."],
        ),
        q(
          "___ there a {bathroom} upstairs?",
          "Is",
          "Are",
          ["هل يوجد حمّام في الطابق العلوي؟", "¿Hay un baño arriba?", "Üst katta banyo var mı?"],
          [
            "السؤال: Is there + شيء واحد.",
            "Pregunta: Is there + una cosa.",
            "Soru: Is there + tek şey.",
          ],
        ),
      ],
    ),
    stop(
      "a1-08",
      [
        ex(
          "The {keys} are [on] the {sofa}.",
          "المفاتيح على الكنبة.",
          "Las llaves están en el sofá.",
          "Anahtarlar kanepenin üstünde.",
        ),
        ex(
          "The cat is [under] the {stairs}.",
          "القطة تحت الدرج.",
          "El gato está debajo de las escaleras.",
          "Kedi merdivenlerin altında.",
        ),
      ],
      [
        q(
          "The kids are playing ___ the {garden}.",
          "in",
          "on",
          [
            "الأطفال يلعبون في الحديقة.",
            "Los niños juegan en el jardín.",
            "Çocuklar bahçede oynuyor.",
          ],
          ["داخل مكان، فنقول in.", "Dentro de un lugar: in.", "Bir yerin içinde: in."],
        ),
        q(
          "There is a bird ___ the {roof}.",
          "on",
          "in",
          ["يوجد طائر على السطح.", "Hay un pájaro en el tejado.", "Çatının üstünde bir kuş var."],
          ["فوق سطح الشيء، فنقول on.", "Sobre una superficie: on.", "Bir yüzeyin üstünde: on."],
        ),
        q(
          "My shoes are ___ the bed.",
          "under",
          "on",
          [
            "حذائي تحت السرير.",
            "Mis zapatos están debajo de la cama.",
            "Ayakkabılarım yatağın altında.",
          ],
          ["تحت الشيء، فنقول under.", "Debajo de algo: under.", "Bir şeyin altında: under."],
        ),
      ],
    ),
    stop(
      "a1-43",
      [
        ex(
          "My {neighbor} lives [next to] the shop.",
          "جاري يسكن بجانب المحل.",
          "Mi vecino vive al lado de la tienda.",
          "Komşum dükkânın yanında oturuyor.",
        ),
        ex(
          "The bus stop is [in front of] our {apartment}.",
          "موقف الباص أمام شقتنا.",
          "La parada está delante de nuestro piso.",
          "Otobüs durağı dairemizin önünde.",
        ),
      ],
      [
        q(
          "The car is ___ the house, so we can't see it.",
          "behind",
          "in front of",
          [
            "السيارة خلف البيت، لذلك لا نراها.",
            "El coche está detrás de la casa, así que no lo vemos.",
            "Araba evin arkasında, o yüzden göremiyoruz.",
          ],
          ["لا نراها = خلف، behind.", "No se ve = detrás: behind.", "Görünmüyor = arkada: behind."],
        ),
        q(
          "The lamp is ___ the sofa and the TV.",
          "between",
          "next",
          [
            "المصباح بين الكنبة والتلفاز.",
            "La lámpara está entre el sofá y la tele.",
            "Lamba kanepeyle televizyonun arasında.",
          ],
          [
            "بين شيئين، فنقول between.",
            "Entre dos cosas: between.",
            "İki şeyin arasında: between.",
          ],
        ),
        q(
          "Put the {furniture} next ___ the wall.",
          "to",
          "of",
          [
            "ضع الأثاث بجانب الحائط.",
            "Pon los muebles junto a la pared.",
            "Mobilyaları duvarın yanına koy.",
          ],
          ["نقول next to دائماً.", "Siempre decimos next to.", "Her zaman next to deriz."],
        ),
      ],
    ),
  ],

  clothes: [
    stop(
      "a1-02",
      [
        ex(
          "I need [a] new {shirt}.",
          "أحتاج قميصاً جديداً.",
          "Necesito una camisa nueva.",
          "Yeni bir gömleğe ihtiyacım var.",
        ),
        ex(
          "[The] {dress} in the window is beautiful.",
          "الفستان في الواجهة جميل.",
          "El vestido del escaparate es precioso.",
          "Vitrindeki elbise çok güzel.",
        ),
      ],
      [
        q(
          "He is wearing ___ old {jacket}.",
          "an",
          "a",
          ["يلبس سترة قديمة.", "Lleva una chaqueta vieja.", "Eski bir ceket giyiyor."],
          ["old تبدأ بصوت علة، فنقول an.", "old empieza con vocal: an.", "old ünlüyle başlar: an."],
        ),
        q(
          "I bought a {hat} and ___ {scarf}.",
          "a",
          "an",
          [
            "اشتريت قبعة ووشاحاً.",
            "Compré un sombrero y una bufanda.",
            "Bir şapka ve bir atkı aldım.",
          ],
          [
            "scarf تبدأ بصوت ساكن، فنقول a.",
            "scarf empieza con consonante: a.",
            "scarf ünsüzle başlar: a.",
          ],
        ),
        q(
          "Where are ___ {socks} I bought yesterday?",
          "the",
          "a",
          [
            "أين الجوارب التي اشتريتها أمس؟",
            "¿Dónde están los calcetines que compré ayer?",
            "Dün aldığım çoraplar nerede?",
          ],
          ["جوارب معروفة لنا، فنقول the.", "Calcetines conocidos: the.", "Bilinen çoraplar: the."],
        ),
      ],
    ),
    stop(
      "a1-32",
      [
        ex("This {belt} is [mine].", "هذا الحزام لي.", "Este cinturón es mío.", "Bu kemer benim."),
        ex(
          "Are these {gloves} [yours]?",
          "هل هذه القفازات لك؟",
          "¿Estos guantes son tuyos?",
          "Bu eldivenler senin mi?",
        ),
      ],
      [
        q(
          "That {outfit} isn't mine. It's ___ .",
          "hers",
          "her",
          [
            "ذلك الطقم ليس لي. إنه لها.",
            "Ese conjunto no es mío. Es de ella.",
            "O kıyafet benim değil. Onun.",
          ],
          ["في آخر الجملة نقول hers.", "Al final de la frase: hers.", "Cümle sonunda hers."],
        ),
        q(
          "The {wool} coats are ___ , not yours.",
          "ours",
          "our",
          [
            "المعاطف الصوفية لنا، لا لكم.",
            "Los abrigos de lana son nuestros, no vuestros.",
            "Yün paltolar bizim, sizin değil.",
          ],
          ["وحدها بلا اسم: ours.", "Solo, sin nombre: ours.", "Tek başına, isimsiz: ours."],
        ),
        q(
          "Is this {cotton} shirt ___ ? It looks like his.",
          "his",
          "him",
          [
            "هل هذا القميص القطني له؟ يبدو كقميصه.",
            "¿Esta camisa de algodón es suya? Parece la de él.",
            "Bu pamuk gömlek onun mu? Onunkine benziyor.",
          ],
          ["ملكية للرجل: his.", "Posesión de él: his.", "Erkeğin sahipliği: his."],
        ),
      ],
    ),
    stop(
      "a1-39",
      [
        ex(
          "[Can I] try on this {sweater}?",
          "هل يمكنني قياس هذه الكنزة؟",
          "¿Puedo probarme este jersey?",
          "Bu kazağı deneyebilir miyim?",
        ),
        ex(
          "[Would you like] a bag for your {jeans}?",
          "هل تريد كيساً لبنطالك؟",
          "¿Quieres una bolsa para tus vaqueros?",
          "Kotun için poşet ister misin?",
        ),
      ],
      [
        q(
          "___ you {iron} my shirt, please?",
          "Could",
          "Would like",
          [
            "هل يمكنك كيّ قميصي من فضلك؟",
            "¿Podrías planchar mi camisa, por favor?",
            "Gömleğimi ütüler misin lütfen?",
          ],
          [
            "طلب بأدب من أحد: Could you.",
            "Pedir con cortesía: Could you.",
            "Kibar rica: Could you.",
          ],
        ),
        q(
          "Would you ___ some help with the {laundry}?",
          "like",
          "want to",
          [
            "هل تريد مساعدة في الغسيل؟",
            "¿Quieres ayuda con la colada?",
            "Çamaşırlarda yardım ister misin?",
          ],
          ["العرض: Would you like.", "Para ofrecer: Would you like.", "Teklif: Would you like."],
        ),
        q(
          "___ I have a bigger size, please?",
          "Can",
          "Would",
          [
            "هل يمكنني أخذ مقاس أكبر من فضلك؟",
            "¿Me da una talla más grande, por favor?",
            "Daha büyük beden alabilir miyim lütfen?",
          ],
          ["نطلب شيئاً لنا: Can I.", "Pedir algo: Can I.", "Bir şey istemek: Can I."],
        ),
      ],
    ),
  ],

  body: [
    stop(
      "a1-04",
      [
        ex("My {head} [hurts].", "رأسي يؤلمني.", "Me duele la cabeza.", "Başım ağrıyor."),
        ex(
          "She [brushes] her {teeth} twice a day.",
          "تنظّف أسنانها مرتين في اليوم.",
          "Se cepilla los dientes dos veces al día.",
          "Dişlerini günde iki kez fırçalıyor.",
        ),
      ],
      [
        q(
          "My {ear} ___ a lot today.",
          "hurts",
          "hurt",
          [
            "أذني تؤلمني كثيراً اليوم.",
            "Hoy me duele mucho el oído.",
            "Bugün kulağım çok ağrıyor.",
          ],
          ["ear = it، فنضيف s.", "ear = it: añadimos s.", "ear = it: s ekleriz."],
        ),
        q(
          "He ___ his {hair} every morning.",
          "washes",
          "wash",
          ["يغسل شعره كل صباح.", "Se lava el pelo cada mañana.", "Her sabah saçını yıkıyor."],
          ["بعد sh نضيف es.", "Después de sh: es.", "sh'den sonra es."],
        ),
        q(
          "A baby ___ with its {mouth} and {nose}.",
          "breathes",
          "breathe",
          [
            "الطفل يتنفس بفمه وأنفه.",
            "Un bebé respira por la boca y la nariz.",
            "Bebek ağzı ve burnuyla nefes alır.",
          ],
          ["baby = it، فنضيف s.", "baby = it: s.", "baby = it: s."],
        ),
      ],
    ),
    stop(
      "a1-18",
      [
        ex(
          "My {arm} [doesn't] hurt now.",
          "ذراعي لا تؤلمني الآن.",
          "Ya no me duele el brazo.",
          "Kolum artık ağrımıyor.",
        ),
        ex(
          "I [don't] cut my {nails} at night.",
          "لا أقص أظافري في الليل.",
          "No me corto las uñas por la noche.",
          "Tırnaklarımı gece kesmem.",
        ),
      ],
      [
        q(
          "She ___ wear rings on her {fingers}.",
          "doesn't",
          "don't",
          [
            "لا تلبس خواتم في أصابعها.",
            "Ella no lleva anillos en los dedos.",
            "Parmaklarına yüzük takmaz.",
          ],
          ["مع she نقول doesn't.", "Con she: doesn't.", "she ile doesn't."],
        ),
        q(
          "We ___ use our left {hand} to eat.",
          "don't",
          "doesn't",
          [
            "لا نأكل بيدنا اليسرى.",
            "No usamos la mano izquierda para comer.",
            "Yemek için sol elimizi kullanmayız.",
          ],
          ["مع we نقول don't.", "Con we: don't.", "we ile don't."],
        ),
        q(
          "My {shoulder} doesn't ___ any more.",
          "hurt",
          "hurts",
          ["كتفي لم يعد يؤلمني.", "Ya no me duele el hombro.", "Omzum artık ağrımıyor."],
          ["بعد doesn't الفعل بلا s.", "Después de doesn't, sin s.", "doesn't'tan sonra s yok."],
        ),
      ],
    ),
    stop(
      "a1-14",
      [
        ex(
          "He [fell] and hurt his {knee}.",
          "سقط وجرح ركبته.",
          "Se cayó y se hizo daño en la rodilla.",
          "Düştü ve dizini incitti.",
        ),
        ex(
          "I [broke] my {leg} last year.",
          "كسرت ساقي في السنة الماضية.",
          "Me rompí la pierna el año pasado.",
          "Geçen yıl bacağımı kırdım.",
        ),
      ],
      [
        q(
          "Yesterday I ___ too much and my {stomach} hurt.",
          "ate",
          "eated",
          [
            "أمس أكلت كثيراً فآلمتني معدتي.",
            "Ayer comí demasiado y me dolió el estómago.",
            "Dün çok yedim ve midem ağrıdı.",
          ],
          ["ماضي eat هو ate.", "El pasado de eat es ate.", "eat'in geçmişi ate."],
        ),
        q(
          "She ___ on her {foot} by mistake.",
          "stood",
          "standed",
          ["وقفت على قدمه بالخطأ.", "Le pisó el pie sin querer.", "Yanlışlıkla ayağına bastı."],
          ["ماضي stand هو stood.", "El pasado de stand es stood.", "stand'in geçmişi stood."],
        ),
        q(
          "I ___ a pain in my {back} this morning.",
          "felt",
          "feeled",
          [
            "شعرت بألم في ظهري هذا الصباح.",
            "Esta mañana sentí un dolor de espalda.",
            "Bu sabah sırtımda ağrı hissettim.",
          ],
          ["ماضي feel هو felt.", "El pasado de feel es felt.", "feel'in geçmişi felt."],
        ),
      ],
    ),
  ],

  transportation: [
    stop(
      "a1-05",
      [
        ex(
          "We [take] the {bus} to school.",
          "نأخذ الباص إلى المدرسة.",
          "Tomamos el autobús al colegio.",
          "Okula otobüsle gideriz.",
        ),
        ex(
          "They [ride] {bicycles} on Fridays.",
          "يركبون الدراجات يوم الجمعة.",
          "Montan en bici los viernes.",
          "Cuma günleri bisiklete binerler.",
        ),
      ],
      [
        q(
          "I ___ a {taxi} to work.",
          "take",
          "takes",
          ["آخذ تاكسي إلى العمل.", "Tomo un taxi al trabajo.", "İşe taksiyle giderim."],
          ["مع I الفعل بلا s.", "Con I, el verbo sin s.", "I ile fiil s almaz."],
        ),
        q(
          "You ___ the {subway} every day, right?",
          "use",
          "uses",
          [
            "تستعمل المترو كل يوم، صحيح؟",
            "Usas el metro cada día, ¿verdad?",
            "Her gün metroyu kullanıyorsun, değil mi?",
          ],
          ["مع you الفعل بلا s.", "Con you, sin s.", "you ile s yok."],
        ),
        q(
          "My brothers ___ {trucks}.",
          "drive",
          "drives",
          [
            "إخوتي يقودون شاحنات.",
            "Mis hermanos conducen camiones.",
            "Erkek kardeşlerim kamyon sürer.",
          ],
          ["brothers = they، بلا s.", "brothers = they: sin s.", "brothers = they: s yok."],
        ),
      ],
    ),
    stop(
      "a1-19",
      [
        ex(
          "[Does] the {ship} leave at night?",
          "هل تغادر السفينة في الليل؟",
          "¿El barco sale por la noche?",
          "Gemi gece mi kalkıyor?",
        ),
        ex(
          "[Do] you like {boats}?",
          "هل تحب القوارب؟",
          "¿Te gustan los barcos?",
          "Tekneleri sever misin?",
        ),
      ],
      [
        q(
          "___ the {driver} speak English?",
          "Does",
          "Do",
          [
            "هل يتكلم السائق الإنجليزية؟",
            "¿El conductor habla inglés?",
            "Şoför İngilizce konuşuyor mu?",
          ],
          ["driver = he، فنبدأ بـ Does.", "driver = he: Does.", "driver = he: Does."],
        ),
        q(
          "___ {passengers} need a ticket?",
          "Do",
          "Does",
          [
            "هل يحتاج الركاب تذكرة؟",
            "¿Los pasajeros necesitan billete?",
            "Yolcuların bilete ihtiyacı var mı?",
          ],
          ["passengers = they، فنبدأ بـ Do.", "passengers = they: Do.", "passengers = they: Do."],
        ),
        q(
          "Does the {traffic} ___ in the evening?",
          "stop",
          "stops",
          [
            "هل يتوقف الزحام في المساء؟",
            "¿El tráfico para por la tarde?",
            "Akşam trafik duruyor mu?",
          ],
          ["بعد Does الفعل بلا s.", "Después de Does, sin s.", "Does'tan sonra s yok."],
        ),
      ],
    ),
    stop(
      "a1-42",
      [
        ex(
          "I [need to] change the {wheel}.",
          "أحتاج أن أغيّر العجلة.",
          "Necesito cambiar la rueda.",
          "Tekerleği değiştirmem lazım.",
        ),
        ex(
          "She [wants to] get her {license}.",
          "تريد أن تحصل على رخصتها.",
          "Quiere sacarse el carné.",
          "Ehliyetini almak istiyor.",
        ),
      ],
      [
        q(
          "You need ___ wear your {seatbelt}.",
          "to",
          "—",
          [
            "يجب أن تضع حزام الأمان.",
            "Tienes que ponerte el cinturón.",
            "Emniyet kemerini takman gerek.",
          ],
          ["need to + الفعل.", "need to + verbo.", "need to + fiil."],
        ),
        q(
          "We want ___ park in the {garage}.",
          "to",
          "for",
          [
            "نريد أن نركن في المرآب.",
            "Queremos aparcar en el garaje.",
            "Garaja park etmek istiyoruz.",
          ],
          ["want to + الفعل.", "want to + verbo.", "want to + fiil."],
        ),
        q(
          "I would like to ___ the {brakes} checked.",
          "get",
          "getting",
          [
            "أريد أن أفحص الفرامل.",
            "Quiero que revisen los frenos.",
            "Frenleri kontrol ettirmek istiyorum.",
          ],
          ["بعد to الفعل الأساسي.", "Después de to, verbo base.", "to'dan sonra yalın fiil."],
        ),
      ],
    ),
  ],

  "everyday-actions": [
    stop(
      "a1-41",
      [
        ex(
          "I [love] [{sleeping}] late on Fridays.",
          "أحب النوم متأخراً يوم الجمعة.",
          "Me encanta dormir hasta tarde los viernes.",
          "Cuma günleri geç uyumayı severim.",
        ),
        ex(
          "She [hates] [{eating}] alone.",
          "تكره الأكل وحدها.",
          "Odia comer sola.",
          "Yalnız yemek yemekten nefret eder.",
        ),
      ],
      [
        q(
          "My father likes ___ tea after dinner.",
          "drinking",
          "drink",
          [
            "أبي يحب شرب الشاي بعد العشاء.",
            "A mi padre le gusta tomar té después de cenar.",
            "Babam akşam yemeğinden sonra çay içmeyi sever.",
          ],
          ["بعد like نستعمل -ing.", "Después de like: -ing.", "like'tan sonra -ing."],
        ),
        q(
          "Do you like ___ at old photos?",
          "looking",
          "look",
          [
            "هل تحب النظر إلى الصور القديمة؟",
            "¿Te gusta mirar fotos antiguas?",
            "Eski fotoğraflara bakmayı sever misin?",
          ],
          ["بعد like نستعمل -ing.", "Después de like: -ing.", "like'tan sonra -ing."],
        ),
        q(
          "Kids love ___ to the park.",
          "going",
          "goes",
          [
            "الأطفال يحبون الذهاب إلى الحديقة.",
            "A los niños les encanta ir al parque.",
            "Çocuklar parka gitmeyi sever.",
          ],
          ["بعد love نستعمل -ing.", "Después de love: -ing.", "love'dan sonra -ing."],
        ),
      ],
    ),
    stop(
      "a1-12",
      [
        ex(
          "Please [{listen}] to [me].",
          "من فضلك استمع إليّ.",
          "Escúchame, por favor.",
          "Lütfen beni dinle.",
        ),
        ex(
          "I [{read}] the book and liked [it].",
          "قرأت الكتاب وأعجبني.",
          "Leí el libro y me gustó.",
          "Kitabı okudum ve beğendim.",
        ),
      ],
      [
        q(
          "{Speak} to ___ slowly, please. He is new.",
          "him",
          "he",
          [
            "كلّمه ببطء من فضلك. هو جديد.",
            "Háblale despacio, por favor. Es nuevo.",
            "Onunla yavaş konuş lütfen. O yeni.",
          ],
          ["بعد to نستعمل him.", "Después de to: him.", "to'dan sonra him."],
        ),
        q(
          "The window is open. Can you {close} ___ ?",
          "it",
          "its",
          [
            "النافذة مفتوحة. هل يمكنك إغلاقها؟",
            "La ventana está abierta. ¿Puedes cerrarla?",
            "Pencere açık. Kapatabilir misin?",
          ],
          ["بعد الفعل نستعمل it.", "Después del verbo: it.", "Fiilden sonra it."],
        ),
        q(
          "My friends are here. I'll {sit} with ___ .",
          "them",
          "they",
          [
            "أصدقائي هنا. سأجلس معهم.",
            "Mis amigos están aquí. Me sentaré con ellos.",
            "Arkadaşlarım burada. Onlarla oturacağım.",
          ],
          ["بعد with نستعمل them.", "Después de with: them.", "with'ten sonra them."],
        ),
      ],
    ),
    stop(
      "a1-40",
      [
        ex(
          "[Let's] {play} football after school.",
          "لنلعب كرة القدم بعد المدرسة.",
          "Juguemos al fútbol después del cole.",
          "Okuldan sonra futbol oynayalım.",
        ),
        ex(
          "[Let's] {wait} for the bus here.",
          "لننتظر الباص هنا.",
          "Esperemos el autobús aquí.",
          "Otobüsü burada bekleyelim.",
        ),
      ],
      [
        q(
          "Let's ___ dinner together.",
          "make",
          "making",
          ["لنحضّر العشاء معاً.", "Hagamos la cena juntos.", "Akşam yemeğini birlikte yapalım."],
          [
            "بعد Let's الفعل الأساسي.",
            "Después de Let's, verbo base.",
            "Let's'ten sonra yalın fiil.",
          ],
        ),
        q(
          "Let's ___ to the park. It's sunny!",
          "run",
          "to run",
          [
            "لنركض إلى الحديقة. الجو مشمس!",
            "¡Corramos al parque! Hace sol.",
            "Parka koşalım. Hava güneşli!",
          ],
          ["Let's بلا to.", "Let's sin to.", "Let's to almaz."],
        ),
        q(
          "___ give him a present.",
          "Let's",
          "Let",
          ["لنعطه هدية.", "Démosle un regalo.", "Ona bir hediye verelim."],
          ["للاقتراح نقول Let's.", "Para sugerir: Let's.", "Öneri için Let's."],
        ),
      ],
    ),
  ],

  time: [
    stop(
      "a1-22",
      [
        ex(
          "I walk [in] the {morning}.",
          "أمشي في الصباح.",
          "Camino por la mañana.",
          "Sabahları yürürüm.",
        ),
        ex(
          "We eat dinner [at] seven in the {evening}.",
          "نتعشى في السابعة مساءً.",
          "Cenamos a las siete de la tarde.",
          "Akşam yedide yemek yeriz.",
        ),
      ],
      [
        q(
          "I can't sleep ___ {night}.",
          "at",
          "in",
          ["لا أستطيع النوم في الليل.", "No puedo dormir por la noche.", "Geceleri uyuyamıyorum."],
          ["نقول دائماً at night.", "Siempre: at night.", "Her zaman at night."],
        ),
        q(
          "The shop is closed ___ Friday.",
          "on",
          "in",
          ["المحل مغلق يوم الجمعة.", "La tienda cierra el viernes.", "Dükkân cuma günü kapalı."],
          ["مع الأيام نستعمل on.", "Con los días: on.", "Günlerle on."],
        ),
        q(
          "She studies ___ the {afternoon}.",
          "in",
          "on",
          ["تدرس في فترة العصر.", "Ella estudia por la tarde.", "Öğleden sonra ders çalışır."],
          ["أجزاء اليوم مع in.", "Partes del día: in.", "Günün bölümleri: in."],
        ),
      ],
    ),
    stop(
      "a1-15",
      [
        ex(
          "I [was] {late} for work today.",
          "تأخرت عن العمل اليوم.",
          "Hoy llegué tarde al trabajo.",
          "Bugün işe geç kaldım.",
        ),
        ex(
          "They [were] here {early}.",
          "كانوا هنا مبكراً.",
          "Estuvieron aquí temprano.",
          "Erkenden buradaydılar.",
        ),
      ],
      [
        q(
          "Last {week} we ___ in Erbil.",
          "were",
          "was",
          [
            "في الأسبوع الماضي كنا في أربيل.",
            "La semana pasada estuvimos en Erbil.",
            "Geçen hafta Erbil'deydik.",
          ],
          ["مع we نقول were.", "Con we: were.", "we ile were."],
        ),
        q(
          "The weather ___ cold last {month}.",
          "was",
          "were",
          [
            "كان الطقس بارداً الشهر الماضي.",
            "El tiempo fue frío el mes pasado.",
            "Geçen ay hava soğuktu.",
          ],
          ["مع it نقول was.", "Con it: was.", "it ile was."],
        ),
        q(
          "___ you at home an hour ago?",
          "Were",
          "Was",
          [
            "هل كنت في البيت قبل ساعة؟",
            "¿Estabas en casa hace una hora?",
            "Bir saat önce evde miydin?",
          ],
          ["مع you نقول Were.", "Con you: Were.", "you ile Were."],
        ),
      ],
    ),
    stop(
      "a1-23",
      [
        ex(
          "I [usually] wake up at six.",
          "عادةً أستيقظ في السادسة.",
          "Normalmente me despierto a las seis.",
          "Genellikle altıda uyanırım.",
        ),
        ex(
          "She [never] drinks coffee.",
          "هي لا تشرب القهوة أبداً.",
          "Ella nunca toma café.",
          "O asla kahve içmez.",
        ),
      ],
      [
        q(
          "We ___ visit my grandmother on the {weekend}.",
          "often",
          "are often",
          [
            "كثيراً ما نزور جدتي في العطلة.",
            "A menudo visitamos a mi abuela el fin de semana.",
            "Hafta sonu sık sık büyükannemi ziyaret ederiz.",
          ],
          ["often قبل الفعل الأساسي.", "often va antes del verbo.", "often fiilden önce gelir."],
        ),
        q(
          "He ___ late.",
          "is sometimes",
          "sometimes is",
          ["هو يتأخر أحياناً.", "A veces llega tarde.", "Bazen geç kalır."],
          [
            "مع be تأتي بعدها: is sometimes.",
            "Con be va después: is sometimes.",
            "be'den sonra gelir: is sometimes.",
          ],
        ),
        q(
          "I ___ forget my keys. Never!",
          "never",
          "always",
          [
            "أنا لا أنسى مفاتيحي أبداً!",
            "Nunca olvido las llaves. ¡Nunca!",
            "Anahtarlarımı asla unutmam!",
          ],
          ["«أبداً» = never.", "«¡Nunca!» = never.", "«Asla!» = never."],
        ),
      ],
    ),
  ],

  "describing-things": [
    stop(
      "a1-28",
      [
        ex(
          "My grandmother [is] {old} but strong.",
          "جدتي كبيرة في السن لكنها قوية.",
          "Mi abuela es mayor pero fuerte.",
          "Büyükannem yaşlı ama güçlü.",
        ),
        ex(
          "The rooms [are] {small}.",
          "الغرف صغيرة.",
          "Las habitaciones son pequeñas.",
          "Odalar küçük.",
        ),
      ],
      [
        q(
          "This phone ___ {new}.",
          "is",
          "—",
          ["هذا الهاتف جديد.", "Este teléfono es nuevo.", "Bu telefon yeni."],
          ["لا نحذف is من الجملة.", "No quitamos is.", "is atılmaz."],
        ),
        q(
          "The news ___ {good} today.",
          "is",
          "—",
          ["الأخبار جيدة اليوم.", "Las noticias son buenas hoy.", "Bugün haberler iyi."],
          ["كل جملة تحتاج فعلاً.", "Toda frase necesita verbo.", "Her cümle fiil ister."],
        ),
        q(
          "My brothers ___ {young}.",
          "are",
          "—",
          ["إخوتي صغار.", "Mis hermanos son jóvenes.", "Kardeşlerim genç."],
          ["جمع، فنقول are ولا نحذفها.", "Plural: are, sin quitarlo.", "Çoğul: are, atılmaz."],
        ),
      ],
    ),
    stop(
      "a1-30",
      [
        ex(
          "[It is] very {hot} today.",
          "الجو حار جداً اليوم.",
          "Hoy hace mucho calor.",
          "Bugün hava çok sıcak.",
        ),
        ex(
          "I like this test. [It is] {easy}.",
          "يعجبني هذا الامتحان. إنه سهل.",
          "Me gusta este examen. Es fácil.",
          "Bu sınavı sevdim. Kolay.",
        ),
      ],
      [
        q(
          "Close the window. ___ is {cold}.",
          "It",
          "He",
          [
            "أغلق النافذة. الجو بارد.",
            "Cierra la ventana. Hace frío.",
            "Pencereyi kapat. Hava soğuk.",
          ],
          ["للطقس نستعمل It.", "Para el tiempo: It.", "Hava için It."],
        ),
        q(
          "Where is my coat? ___ is {wet}.",
          "It",
          "She",
          ["أين معطفي؟ إنه مبلل.", "¿Dónde está mi abrigo? Está mojado.", "Montum nerede? Islak."],
          ["للأشياء نستعمل it.", "Para las cosas: it.", "Eşyalar için it."],
        ),
        q(
          "I have a dog. ___ is very {tall}.",
          "It",
          "He's",
          [
            "عندي كلب. إنه طويل جداً.",
            "Tengo un perro. Es muy alto.",
            "Bir köpeğim var. Çok uzun.",
          ],
          ["للحيوان نستعمل it عادةً.", "Para animales: it.", "Hayvanlar için genelde it."],
        ),
      ],
    ),
    stop(
      "a1-34",
      [
        ex(
          "He drives [{slowly}] in the city.",
          "يقود ببطء في المدينة.",
          "Conduce despacio en la ciudad.",
          "Şehirde yavaş sürer.",
        ),
        ex(
          "She speaks English [well].",
          "تتكلم الإنجليزية جيداً.",
          "Habla bien inglés.",
          "İngilizceyi iyi konuşuyor.",
        ),
      ],
      [
        q(
          "Please walk ___ . The baby is sleeping.",
          "quietly",
          "quiet",
          [
            "امشِ بهدوء من فضلك. الطفل نائم.",
            "Camina en silencio, por favor. El bebé duerme.",
            "Lütfen sessizce yürü. Bebek uyuyor.",
          ],
          ["كيف نمشي؟ نضيف -ly.", "¿Cómo? Añadimos -ly.", "Nasıl? -ly ekleriz."],
        ),
        q(
          "She dresses ___ for the party.",
          "beautifully",
          "beautiful",
          [
            "تلبس بشكل جميل للحفلة.",
            "Se viste preciosa para la fiesta.",
            "Parti için çok güzel giyiniyor.",
          ],
          ["تصف كيف تلبس: -ly.", "Describe cómo: -ly.", "Nasıl giyindiği: -ly."],
        ),
        q(
          "He plays football very ___ .",
          "well",
          "good",
          ["يلعب كرة القدم جيداً جداً.", "Juega muy bien al fútbol.", "Çok iyi futbol oynar."],
          ["good تصبح well.", "good se vuelve well.", "good, well olur."],
        ),
      ],
    ),
  ],

  "around-town": [
    stop(
      "a1-07",
      [
        ex("[Where] is the {market}?", "أين السوق؟", "¿Dónde está el mercado?", "Pazar nerede?"),
        ex(
          "[What] is the name of this {street}?",
          "ما اسم هذا الشارع؟",
          "¿Cómo se llama esta calle?",
          "Bu sokağın adı ne?",
        ),
      ],
      [
        q(
          "___ is your teacher at {school}?",
          "Who",
          "Where",
          [
            "من معلمك في المدرسة؟",
            "¿Quién es tu profesor en el colegio?",
            "Okulda öğretmenin kim?",
          ],
          ["للأشخاص نسأل بـ Who.", "Para personas: Who.", "Kişiler için Who."],
        ),
        q(
          "___ is the {park}? It's near here.",
          "Where",
          "What",
          [
            "أين الحديقة؟ إنها قريبة من هنا.",
            "¿Dónde está el parque? Está cerca.",
            "Park nerede? Buraya yakın.",
          ],
          ["للأماكن نسأل بـ Where.", "Para lugares: Where.", "Yerler için Where."],
        ),
        q(
          "___ is your {city} famous for?",
          "What",
          "Who",
          ["بماذا تشتهر مدينتك؟", "¿Por qué es famosa tu ciudad?", "Şehrin ne ile ünlü?"],
          ["للأشياء نسأل بـ What.", "Para cosas: What.", "Şeyler için What."],
        ),
      ],
    ),
    stop(
      "a1-11",
      [
        ex(
          "[Turn] {left} at the {bank}.",
          "انعطف يساراً عند البنك.",
          "Gira a la izquierda en el banco.",
          "Bankadan sola dön.",
        ),
        ex(
          "[Go] {straight} and you will see the {museum}.",
          "امشِ مستقيماً وسترى المتحف.",
          "Sigue recto y verás el museo.",
          "Düz git, müzeyi göreceksin.",
        ),
      ],
      [
        q(
          "___ right after the {building}.",
          "Turn",
          "Turning",
          [
            "انعطف يميناً بعد المبنى.",
            "Gira a la derecha después del edificio.",
            "Binadan sonra sağa dön.",
          ],
          ["الأمر يبدأ بالفعل.", "La orden empieza con el verbo.", "Emir fiille başlar."],
        ),
        q(
          "___ go there. It's too {far}.",
          "Don't",
          "No",
          [
            "لا تذهب إلى هناك. إنه بعيد جداً.",
            "No vayas allí. Está muy lejos.",
            "Oraya gitme. Çok uzak.",
          ],
          ["النهي: Don't + الفعل.", "Negativo: Don't + verbo.", "Olumsuz emir: Don't + fiil."],
        ),
        q(
          "Please ___ me the way to the bank.",
          "show",
          "shows",
          [
            "من فضلك دلّني على طريق البنك.",
            "Por favor, muéstrame el camino al banco.",
            "Lütfen bana bankanın yolunu göster.",
          ],
          ["الأمر بالفعل الأساسي.", "Orden: verbo base.", "Emir: yalın fiil."],
        ),
      ],
    ),
    stop(
      "a1-16",
      [
        ex(
          "[Did] you go to the {zoo}?",
          "هل ذهبت إلى حديقة الحيوان؟",
          "¿Fuiste al zoo?",
          "Hayvanat bahçesine gittin mi?",
        ),
        ex(
          "[Did] she find the {station}?",
          "هل وجدت المحطة؟",
          "¿Encontró la estación?",
          "İstasyonu buldu mu?",
        ),
      ],
      [
        q(
          "___ they cross the {bridge}?",
          "Did",
          "Do",
          ["هل عبروا الجسر؟", "¿Cruzaron el puente?", "Köprüyü geçtiler mi?"],
          ["سؤال عن الماضي: Did.", "Pregunta en pasado: Did.", "Geçmiş soru: Did."],
        ),
        q(
          "Did you ___ at the {corner}?",
          "wait",
          "waited",
          ["هل انتظرت عند الزاوية؟", "¿Esperaste en la esquina?", "Köşede bekledin mi?"],
          ["بعد Did الفعل الأساسي.", "Después de Did, verbo base.", "Did'den sonra yalın fiil."],
        ),
        q(
          "Did he ___ on a {farm}?",
          "grow up",
          "grew up",
          ["هل نشأ في مزرعة؟", "¿Creció en una granja?", "Bir çiftlikte mi büyüdü?"],
          ["بعد Did لا نستعمل الماضي.", "Después de Did, sin pasado.", "Did'den sonra geçmiş yok."],
        ),
      ],
    ),
  ],
};
