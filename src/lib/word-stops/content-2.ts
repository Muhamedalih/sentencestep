/** The grammar stops of the second map level (B1 topics), taught with rules of the A2–B1 course. See types.ts. */

import { ex, q, stop, type WordStop } from "./types";

export const STOPS_2: Readonly<Record<string, readonly WordStop[]>> = {
  friendship: [
    stop(
      "a2-03",
      [
        ex("I [have forgiven] him.", "لقد سامحته.", "Lo he perdonado.", "Onu affettim."),
        ex(
          "She [has] always [supported] me.",
          "لقد دعمتني دائماً.",
          "Ella siempre me ha apoyado.",
          "O bana hep destek oldu.",
        ),
      ],
      [
        q(
          "We have ___ an {argument} about money.",
          "had",
          "have",
          [
            "تشاجرنا بسبب المال.",
            "Hemos tenido una discusión por dinero.",
            "Para yüzünden tartıştık.",
          ],
          ["have + التصريف الثالث: had.", "have + participio: had.", "have + üçüncü hâl: had."],
        ),
        q(
          "He ___ never betrayed a friend.",
          "has",
          "have",
          [
            "لم يخن صديقاً أبداً.",
            "Él nunca ha traicionado a un amigo.",
            "O hiç bir arkadaşına ihanet etmedi.",
          ],
          ["مع he نقول has.", "Con he: has.", "he ile has."],
        ),
        q(
          "They have finally ___ .",
          "reconciled",
          "reconcile",
          ["لقد تصالحوا أخيراً.", "Por fin se han reconciliado.", "Sonunda barıştılar."],
          [
            "بعد have التصريف الثالث.",
            "Después de have: participio.",
            "have'den sonra üçüncü hâl.",
          ],
        ),
      ],
    ),
    stop(
      "a2-16",
      [
        ex(
          "He has been my {companion} [for] ten years.",
          "هو رفيقي منذ عشر سنوات.",
          "Es mi compañero desde hace diez años.",
          "On yıldır benim yol arkadaşım.",
        ),
        ex(
          "We have had a strong {bond} [since] school.",
          "بيننا رابط قوي منذ المدرسة.",
          "Tenemos un vínculo fuerte desde el colegio.",
          "Okuldan beri güçlü bir bağımız var.",
        ),
      ],
      [
        q(
          "She has been {distant} ___ last summer.",
          "since",
          "for",
          [
            "هي بعيدة منذ الصيف الماضي.",
            "Ha estado distante desde el verano pasado.",
            "Geçen yazdan beri mesafeli.",
          ],
          ["نقطة البداية: since.", "Punto de inicio: since.", "Başlangıç noktası: since."],
        ),
        q(
          "I have known him ___ two months.",
          "for",
          "since",
          ["أعرفه منذ شهرين.", "Lo conozco desde hace dos meses.", "Onu iki aydır tanıyorum."],
          ["مدة زمنية: for.", "Duración: for.", "Süre: for."],
        ),
        q(
          "He has been {reliable} ___ the day we met.",
          "since",
          "for",
          [
            "هو أهل للثقة منذ يوم التقينا.",
            "Ha sido fiable desde el día en que nos conocimos.",
            "Tanıştığımız günden beri güvenilir.",
          ],
          [
            "the day we met نقطة بداية: since.",
            "Un momento de inicio: since.",
            "Başlangıç anı: since.",
          ],
        ),
      ],
    ),
    stop(
      "a2-43",
      [
        ex(
          "They [respect each other].",
          "يحترمون بعضهم بعضاً.",
          "Se respetan mutuamente.",
          "Birbirlerine saygı duyuyorlar.",
        ),
        ex(
          "Be {honest} with [yourself].",
          "كن صادقاً مع نفسك.",
          "Sé honesto contigo mismo.",
          "Kendine karşı dürüst ol.",
        ),
      ],
      [
        q(
          "The two friends {reunited} and hugged ___ .",
          "each other",
          "themselves",
          [
            "التقى الصديقان مجدداً وتعانقا.",
            "Los dos amigos se reencontraron y se abrazaron.",
            "İki arkadaş kavuştu ve birbirine sarıldı.",
          ],
          [
            "كل واحد عانق الآخر: each other.",
            "Uno al otro: each other.",
            "Birbirlerine: each other.",
          ],
        ),
        q(
          "She was angry with ___ for the {grudge}.",
          "herself",
          "her",
          [
            "كانت غاضبة من نفسها بسبب الضغينة.",
            "Estaba enfadada consigo misma por el rencor.",
            "Kin yüzünden kendine kızgındı.",
          ],
          [
            "الفاعل والمفعول واحد: herself.",
            "Sujeto y objeto iguales: herself.",
            "Özne ve nesne aynı: herself.",
          ],
        ),
        q(
          "We were {inseparable}; we told ___ everything.",
          "each other",
          "ourselves",
          [
            "كنا لا نفترق؛ نحكي لبعضنا كل شيء.",
            "Éramos inseparables; nos lo contábamos todo.",
            "Ayrılmazdık; birbirimize her şeyi anlatırdık.",
          ],
          ["كل واحد للآخر: each other.", "Uno al otro: each other.", "Birbirimize: each other."],
        ),
      ],
    ),
  ],

  travel: [
    stop(
      "a2-04",
      [
        ex(
          "We [are going to] visit Istanbul in May.",
          "سنزور إسطنبول في مايو.",
          "Vamos a visitar Estambul en mayo.",
          "Mayısta İstanbul'u ziyaret edeceğiz.",
        ),
        ex(
          "Look at the board. There [is going to] be a {delay}.",
          "انظر إلى اللوحة. سيكون هناك تأخير.",
          "Mira el panel. Va a haber un retraso.",
          "Panoya bak. Rötar olacak.",
        ),
      ],
      [
        q(
          "I'm going ___ check my {luggage}.",
          "to",
          "—",
          ["سأشحن أمتعتي.", "Voy a facturar mi equipaje.", "Bagajımı teslim edeceğim."],
          ["going to + الفعل.", "going to + verbo.", "going to + fiil."],
        ),
        q(
          "She ___ going to renew her {passport}.",
          "is",
          "are",
          ["ستجدد جواز سفرها.", "Va a renovar su pasaporte.", "Pasaportunu yenileyecek."],
          ["مع she نقول is going to.", "Con she: is going to.", "she ile is going to."],
        ),
        q(
          "What is your {destination}? We are going to ___ Rome.",
          "visit",
          "visiting",
          [
            "ما وجهتك؟ سنزور روما.",
            "¿Cuál es tu destino? Vamos a visitar Roma.",
            "Varış noktan neresi? Roma'yı ziyaret edeceğiz.",
          ],
          [
            "بعد going to الفعل الأساسي.",
            "Después de going to: verbo base.",
            "going to'dan sonra yalın fiil.",
          ],
        ),
      ],
    ),
    stop(
      "a2-24",
      [
        ex(
          "The {excursion} [starts] at nine tomorrow.",
          "الرحلة تبدأ غداً في التاسعة.",
          "La excursión empieza mañana a las nueve.",
          "Gezi yarın dokuzda başlıyor.",
        ),
        ex(
          "The museum [opens] at ten for {sightseeing}.",
          "المتحف يفتح في العاشرة للزيارة.",
          "El museo abre a las diez para las visitas.",
          "Müze gezi için onda açılıyor.",
        ),
      ],
      [
        q(
          "Our bus ___ at six tomorrow morning.",
          "leaves",
          "is leave",
          [
            "باصنا يغادر غداً في السادسة صباحاً.",
            "Nuestro autobús sale mañana a las seis.",
            "Otobüsümüz yarın sabah altıda kalkıyor.",
          ],
          [
            "جدول ثابت: المضارع البسيط.",
            "Horario fijo: presente simple.",
            "Sabit tarife: geniş zaman.",
          ],
        ),
        q(
          "When ___ the tour begin?",
          "does",
          "is",
          ["متى تبدأ الجولة؟", "¿Cuándo empieza el tour?", "Tur ne zaman başlıyor?"],
          [
            "سؤال المضارع البسيط: does.",
            "Pregunta en presente: does.",
            "Geniş zaman sorusu: does.",
          ],
        ),
        q(
          "The exchange office ___ at five today.",
          "closes",
          "close",
          [
            "مكتب الصرافة يغلق اليوم في الخامسة.",
            "La casa de cambio cierra hoy a las cinco.",
            "Döviz bürosu bugün beşte kapanıyor.",
          ],
          ["office = it، فنضيف s.", "office = it: s.", "office = it: s."],
        ),
      ],
    ),
    stop(
      "a2-20",
      [
        ex(
          "[Have] you [ever] missed a {flight}?",
          "هل فاتتك رحلة طيران من قبل؟",
          "¿Alguna vez has perdido un vuelo?",
          "Hiç uçak kaçırdın mı?",
        ),
        ex(
          "I have [never] needed a {visa}.",
          "لم أحتج تأشيرة أبداً.",
          "Nunca he necesitado visado.",
          "Hiç vizeye ihtiyacım olmadı.",
        ),
      ],
      [
        q(
          "Have you ever ___ in a big {airport}?",
          "been lost",
          "be lost",
          [
            "هل ضعت يوماً في مطار كبير؟",
            "¿Alguna vez te has perdido en un aeropuerto grande?",
            "Hiç büyük bir havalimanında kayboldun mu?",
          ],
          [
            "Have you ever + التصريف الثالث.",
            "Have you ever + participio.",
            "Have you ever + üçüncü hâl.",
          ],
        ),
        q(
          "Has she ever ___ Japanese {hospitality}?",
          "experienced",
          "experience",
          [
            "هل جرّبت يوماً الضيافة اليابانية؟",
            "¿Ha conocido alguna vez la hospitalidad japonesa?",
            "Hiç Japon misafirperverliğini yaşadı mı?",
          ],
          [
            "بعد has ever التصريف الثالث.",
            "Después de has ever: participio.",
            "has ever'dan sonra üçüncü hâl.",
          ],
        ),
        q(
          "Have you ever been in {transit} for a day? No, I ___ .",
          "haven't",
          "didn't",
          [
            "هل بقيت يوماً كاملاً في الترانزيت؟ لا.",
            "¿Has estado un día en tránsito? No.",
            "Hiç bir gün transitte kaldın mı? Hayır.",
          ],
          ["الجواب: No, I haven't.", "Respuesta: No, I haven't.", "Cevap: No, I haven't."],
        ),
      ],
    ),
  ],

  health: [
    stop(
      "a2-26",
      [
        ex(
          "You [should] make an {appointment}.",
          "يجب أن تحجز موعداً.",
          "Deberías pedir cita.",
          "Randevu almalısın.",
        ),
        ex(
          "You look {exhausted}. You [should] rest.",
          "تبدو منهكاً. عليك أن ترتاح.",
          "Pareces agotado. Deberías descansar.",
          "Çok yorgun görünüyorsun. Dinlenmelisin.",
        ),
      ],
      [
        q(
          "If you are {allergic}, you ___ eat nuts.",
          "shouldn't",
          "should",
          [
            "إن كانت لديك حساسية فلا تأكل المكسرات.",
            "Si eres alérgico, no deberías comer frutos secos.",
            "Alerjin varsa fındık fıstık yememelisin.",
          ],
          [
            "نصيحة بعدم الفعل: shouldn't.",
            "Consejo negativo: shouldn't.",
            "Olumsuz öneri: shouldn't.",
          ],
        ),
        q(
          "You should ___ the {prescription} today.",
          "get",
          "to get",
          [
            "عليك أن تأخذ الوصفة اليوم.",
            "Deberías recoger la receta hoy.",
            "Reçeteyi bugün almalısın.",
          ],
          ["بعد should الفعل بلا to.", "Después de should, sin to.", "should'dan sonra to yok."],
        ),
        q(
          "This {infection} is bad. ___ I see a doctor?",
          "Should",
          "Do",
          [
            "هذه العدوى سيئة. هل يجب أن أرى طبيباً؟",
            "Esta infección es mala. ¿Debería ver a un médico?",
            "Bu enfeksiyon kötü. Doktora görünmeli miyim?",
          ],
          ["طلب النصيحة: Should I.", "Pedir consejo: Should I.", "Tavsiye istemek: Should I."],
        ),
      ],
    ),
    stop(
      "a2-07",
      [
        ex(
          "[If] you eat well, your {immune} system [will] be stronger.",
          "إذا أكلت جيداً، سيصبح جهازك المناعي أقوى.",
          "Si comes bien, tu sistema inmune será más fuerte.",
          "İyi beslenirsen bağışıklık sistemin güçlenir.",
        ),
        ex(
          "[If] the {fever} goes up, I [will] call the doctor.",
          "إذا ارتفعت الحرارة سأتصل بالطبيب.",
          "Si sube la fiebre, llamaré al médico.",
          "Ateş yükselirse doktoru arayacağım.",
        ),
      ],
      [
        q(
          "If you stand up fast, you ___ feel {dizzy}.",
          "will",
          "would",
          [
            "إذا وقفت بسرعة ستشعر بالدوار.",
            "Si te levantas rápido, te marearás.",
            "Hızlı kalkarsan başın döner.",
          ],
          ["if + مضارع، ثم will.", "if + presente, luego will.", "if + şimdiki, sonra will."],
        ),
        q(
          "If she ___ the {treatment}, she will feel better.",
          "follows",
          "will follow",
          [
            "إذا اتبعت العلاج ستشعر بتحسن.",
            "Si sigue el tratamiento, se sentirá mejor.",
            "Tedaviye uyarsa daha iyi hissedecek.",
          ],
          [
            "بعد if المضارع لا will.",
            "Después de if, presente, no will.",
            "if'ten sonra will değil şimdiki zaman.",
          ],
        ),
        q(
          "You will heal faster if you ___ good {nutrition}.",
          "have",
          "will have",
          [
            "ستشفى أسرع إذا كانت تغذيتك جيدة.",
            "Te curarás antes si te alimentas bien.",
            "İyi beslenirsen daha hızlı iyileşirsin.",
          ],
          ["بعد if المضارع.", "Después de if: presente.", "if'ten sonra şimdiki zaman."],
        ),
      ],
    ),
    stop(
      "a2-27",
      [
        ex(
          "I [have to] go to the {hospital} today.",
          "يجب أن أذهب إلى المستشفى اليوم.",
          "Tengo que ir al hospital hoy.",
          "Bugün hastaneye gitmem gerek.",
        ),
        ex(
          "You [don't have to] take this {medicine} every day.",
          "ليس عليك أن تأخذ هذا الدواء كل يوم.",
          "No tienes que tomar esta medicina cada día.",
          "Bu ilacı her gün almak zorunda değilsin.",
        ),
      ],
      [
        q(
          "The {nurse} ___ work tonight.",
          "has to",
          "have to",
          [
            "على الممرضة أن تعمل الليلة.",
            "La enfermera tiene que trabajar esta noche.",
            "Hemşire bu gece çalışmak zorunda.",
          ],
          ["مع she نقول has to.", "Con she: has to.", "she ile has to."],
        ),
        q(
          "It's a simple {checkup}. You ___ worry.",
          "don't have to",
          "have to",
          [
            "إنه فحص بسيط. لا داعي للقلق.",
            "Es una revisión sencilla. No tienes que preocuparte.",
            "Basit bir kontrol. Endişelenmene gerek yok.",
          ],
          [
            "غير ضروري: don't have to.",
            "No es necesario: don't have to.",
            "Gerekli değil: don't have to.",
          ],
        ),
        q(
          "Do I have ___ stay in bed?",
          "to",
          "—",
          [
            "هل يجب أن أبقى في السرير؟",
            "¿Tengo que quedarme en la cama?",
            "Yatakta kalmak zorunda mıyım?",
          ],
          ["have to + الفعل.", "have to + verbo.", "have to + fiil."],
        ),
      ],
    ),
  ],

  shopping: [
    stop(
      "a2-05",
      [
        ex(
          "This store is [cheaper than] the mall.",
          "هذا المحل أرخص من المول.",
          "Esta tienda es más barata que el centro comercial.",
          "Bu dükkân AVM'den daha ucuz.",
        ),
        ex(
          "The red bag is [more expensive than] the blue one.",
          "الحقيبة الحمراء أغلى من الزرقاء.",
          "La bolsa roja es más cara que la azul.",
          "Kırmızı çanta mavisinden daha pahalı.",
        ),
      ],
      [
        q(
          "The {price} here is ___ than online.",
          "higher",
          "more high",
          [
            "السعر هنا أعلى منه على الإنترنت.",
            "El precio aquí es más alto que en internet.",
            "Fiyat burada internetten daha yüksek.",
          ],
          ["كلمة قصيرة: نضيف -er.", "Palabra corta: -er.", "Kısa kelime: -er."],
        ),
        q(
          "Paying in {cash} is ___ than using a card.",
          "easier",
          "more easy",
          [
            "الدفع نقداً أسهل من البطاقة.",
            "Pagar en efectivo es más fácil que con tarjeta.",
            "Nakit ödemek kartla ödemekten daha kolay.",
          ],
          ["easy → easier.", "easy → easier.", "easy → easier."],
        ),
        q(
          "This {discount} is better ___ last week's.",
          "than",
          "that",
          [
            "هذا الخصم أفضل من خصم الأسبوع الماضي.",
            "Este descuento es mejor que el de la semana pasada.",
            "Bu indirim geçen haftakinden daha iyi.",
          ],
          ["المقارنة مع than.", "Comparación con than.", "Karşılaştırma than ile."],
        ),
      ],
    ),
    stop(
      "a2-32",
      [
        ex(
          "This is [the cheapest] {bag} in the shop.",
          "هذه أرخص حقيبة في المحل.",
          "Esta es la bolsa más barata de la tienda.",
          "Bu dükkândaki en ucuz çanta.",
        ),
        ex(
          "She is [the most helpful] {cashier} here.",
          "هي أكثر أمينة صندوق مساعِدة هنا.",
          "Es la cajera más amable de aquí.",
          "Buradaki en yardımsever kasiyer o.",
        ),
      ],
      [
        q(
          "{Delivery} on Friday is the ___ .",
          "fastest",
          "most fast",
          [
            "التوصيل يوم الجمعة هو الأسرع.",
            "La entrega del viernes es la más rápida.",
            "Cuma teslimatı en hızlısı.",
          ],
          ["كلمة قصيرة: the + -est.", "Palabra corta: the + -est.", "Kısa kelime: the + -est."],
        ),
        q(
          "He is our ___ important {customer}.",
          "most",
          "more",
          [
            "هو أهم زبائننا.",
            "Es nuestro cliente más importante.",
            "O bizim en önemli müşterimiz.",
          ],
          ["كلمة طويلة: the most.", "Palabra larga: the most.", "Uzun kelime: the most."],
        ),
        q(
          "This is the ___ shopping day of the year.",
          "busiest",
          "busyest",
          [
            "هذا أكثر أيام التسوق ازدحاماً في السنة.",
            "Es el día de compras con más gente del año.",
            "Bu, yılın en yoğun alışveriş günü.",
          ],
          ["busy → busiest (y تصبح i).", "busy → busiest (y → i).", "busy → busiest (y → i)."],
        ),
      ],
    ),
    stop(
      "a2-44",
      [
        ex(
          "I don't like this {wallet}. Can I see the black [one]?",
          "لا تعجبني هذه المحفظة. هل أرى السوداء؟",
          "No me gusta esta cartera. ¿Puedo ver la negra?",
          "Bu cüzdanı sevmedim. Siyahını görebilir miyim?",
        ),
        ex(
          "These {coupons} are old. Use the new [ones].",
          "هذه القسائم قديمة. استعمل الجديدة.",
          "Estos cupones son viejos. Usa los nuevos.",
          "Bu kuponlar eski. Yenilerini kullan.",
        ),
      ],
      [
        q(
          "Which shoes can I {afford}? The cheap ___ .",
          "ones",
          "one",
          [
            "أي حذاء أقدر على شرائه؟ الرخيص.",
            "¿Qué zapatos me puedo permitir? Los baratos.",
            "Hangi ayakkabılara gücüm yeter? Ucuz olanlara.",
          ],
          ["shoes جمع، فنقول ones.", "shoes es plural: ones.", "shoes çoğul: ones."],
        ),
        q(
          "My {order} was wrong. They sent the wrong ___ .",
          "one",
          "ones",
          [
            "طلبيتي خاطئة. أرسلوا الطلبية الخطأ.",
            "Mi pedido estaba mal. Me enviaron el equivocado.",
            "Siparişim yanlıştı. Yanlış olanı gönderdiler.",
          ],
          ["order مفرد، فنقول one.", "order es singular: one.", "order tekil: one."],
        ),
        q(
          "This {mall} is small. The ___ in the city is bigger.",
          "one",
          "ones",
          [
            "هذا المول صغير. المول الذي في المدينة أكبر.",
            "Este centro comercial es pequeño. El de la ciudad es más grande.",
            "Bu AVM küçük. Şehirdeki daha büyük.",
          ],
          ["مفرد: one.", "Singular: one.", "Tekil: one."],
        ),
      ],
    ),
  ],

  weather: [
    stop(
      "a2-28",
      [
        ex(
          "It [might] be {windy} tomorrow.",
          "قد تكون الريح قوية غداً.",
          "Puede que mañana haga viento.",
          "Yarın rüzgârlı olabilir.",
        ),
        ex(
          "There [may] be a {storm} tonight.",
          "قد تهب عاصفة الليلة.",
          "Puede que haya tormenta esta noche.",
          "Bu gece fırtına olabilir.",
        ),
      ],
      [
        q(
          "Take a coat. It might ___ {snow}.",
          "snow",
          "snows",
          [
            "خذ معطفاً. قد تتساقط الثلوج.",
            "Llévate un abrigo. Puede que nieve.",
            "Mont al. Kar yağabilir.",
          ],
          ["بعد might الفعل بلا s.", "Después de might, sin s.", "might'tan sonra s yok."],
        ),
        q(
          "We may ___ the {thunder} tonight.",
          "hear",
          "to hear",
          [
            "قد نسمع الرعد الليلة.",
            "Puede que oigamos truenos esta noche.",
            "Bu gece gök gürültüsünü duyabiliriz.",
          ],
          ["بعد may الفعل بلا to.", "Después de may, sin to.", "may'den sonra to yok."],
        ),
        q(
          "The sky is grey. It ___ be {rainy} later.",
          "might",
          "mights",
          [
            "السماء رمادية. قد تمطر لاحقاً.",
            "El cielo está gris. Puede que llueva luego.",
            "Gökyüzü gri. Sonra yağmurlu olabilir.",
          ],
          ["might لا تتغير أبداً.", "might nunca cambia.", "might hiç değişmez."],
        ),
      ],
    ),
    stop(
      "a2-22",
      [
        ex(
          "The {forecast} says it [will] be hot.",
          "النشرة الجوية تقول إن الجو سيكون حاراً.",
          "El pronóstico dice que hará calor.",
          "Hava tahmini sıcak olacağını söylüyor.",
        ),
        ex(
          "It's raining. I [will] bring you an {umbrella}.",
          "إنها تمطر. سأحضر لك مظلة.",
          "Está lloviendo. Te traeré un paraguas.",
          "Yağmur yağıyor. Sana bir şemsiye getiririm.",
        ),
      ],
      [
        q(
          "The {temperature} ___ drop at night.",
          "will",
          "wills",
          [
            "ستنخفض الحرارة في الليل.",
            "La temperatura bajará por la noche.",
            "Gece sıcaklık düşecek.",
          ],
          ["will لا تأخذ s.", "will no lleva s.", "will s almaz."],
        ),
        q(
          "I think it will be {freezing} tomorrow. I ___ wear two coats.",
          "will",
          "am",
          [
            "أظن أن البرد سيكون قارساً غداً. سألبس معطفين.",
            "Creo que mañana helará. Me pondré dos abrigos.",
            "Bence yarın dondurucu olacak. İki mont giyeceğim.",
          ],
          ["قرار الآن: will.", "Decisión ahora: will.", "Anlık karar: will."],
        ),
        q(
          "Don't worry. The {fog} will ___ soon.",
          "clear",
          "clears",
          [
            "لا تقلق. سيزول الضباب قريباً.",
            "No te preocupes. La niebla se irá pronto.",
            "Merak etme. Sis yakında dağılacak.",
          ],
          ["بعد will الفعل الأساسي.", "Después de will: verbo base.", "will'den sonra yalın fiil."],
        ),
      ],
    ),
    stop(
      "a2-34",
      [
        ex(
          "It's [too] hot. There's no {breeze}.",
          "الجو حار جداً. لا يوجد نسيم.",
          "Hace demasiado calor. No hay brisa.",
          "Hava çok sıcak. Hiç esinti yok.",
        ),
        ex(
          "Is it warm [enough] for a walk in this {drizzle}?",
          "هل الجو دافئ بما يكفي للمشي في هذا الرذاذ؟",
          "¿Hace suficiente calor para pasear con esta llovizna?",
          "Bu çiselemede yürüyüş için hava yeterince sıcak mı?",
        ),
      ],
      [
        q(
          "The {climate} here is ___ dry for these plants.",
          "too",
          "enough",
          [
            "المناخ هنا جاف جداً لهذه النباتات.",
            "El clima aquí es demasiado seco para estas plantas.",
            "Buradaki iklim bu bitkiler için fazla kuru.",
          ],
          ["أكثر مما يجب: too.", "Más de lo bueno: too.", "Gereğinden fazla: too."],
        ),
        q(
          "The wall isn't high ___ to stop the {flood}.",
          "enough",
          "too",
          [
            "الجدار ليس عالياً بما يكفي لإيقاف الفيضان.",
            "El muro no es lo bastante alto para parar la inundación.",
            "Duvar seli durduracak kadar yüksek değil.",
          ],
          [
            "بالقدر الكافي: enough بعد الصفة.",
            "Suficiente: enough tras el adjetivo.",
            "Yeterince: enough sıfattan sonra.",
          ],
        ),
        q(
          "After the {drought}, there wasn't ___ water.",
          "enough",
          "too",
          [
            "بعد الجفاف لم يكن هناك ماء كافٍ.",
            "Tras la sequía no había agua suficiente.",
            "Kuraklıktan sonra yeterince su yoktu.",
          ],
          ["enough تأتي قبل الاسم.", "enough va antes del nombre.", "enough isimden önce gelir."],
        ),
      ],
    ),
  ],

  work: [
    stop(
      "a2-09",
      [
        ex(
          "I usually [work] in the {office}.",
          "عادةً أعمل في المكتب.",
          "Normalmente trabajo en la oficina.",
          "Genelde ofiste çalışırım.",
        ),
        ex(
          "My {boss} [is talking] on the phone now.",
          "مديري يتكلم على الهاتف الآن.",
          "Mi jefe está hablando por teléfono ahora.",
          "Patronum şu an telefonda konuşuyor.",
        ),
      ],
      [
        q(
          "Shh! We ___ a {meeting} right now.",
          "are having",
          "have",
          [
            "صه! نحن في اجتماع الآن.",
            "¡Shh! Estamos en una reunión ahora mismo.",
            "Şşş! Şu an toplantıdayız.",
          ],
          ["الآن: المضارع المستمر.", "Ahora: presente continuo.", "Şu an: şimdiki zaman."],
        ),
        q(
          "My {colleague} ___ the train every day.",
          "takes",
          "is taking",
          [
            "زميلي يأخذ القطار كل يوم.",
            "Mi compañero toma el tren cada día.",
            "İş arkadaşım her gün trene biner.",
          ],
          ["عادة: المضارع البسيط.", "Hábito: presente simple.", "Alışkanlık: geniş zaman."],
        ),
        q(
          "She ___ for a new job these days.",
          "is looking",
          "looks",
          [
            "تبحث عن عمل جديد هذه الأيام.",
            "Estos días está buscando un trabajo nuevo.",
            "Bu aralar yeni bir iş arıyor.",
          ],
          ["هذه الأيام: المستمر.", "Estos días: continuo.", "Bu aralar: şimdiki zaman."],
        ),
      ],
    ),
    stop(
      "a2-17",
      [
        ex(
          "I have [just] finished the {task}.",
          "أنهيت المهمة للتو.",
          "Acabo de terminar la tarea.",
          "Görevi az önce bitirdim.",
        ),
        ex(
          "Have they hired anyone [yet]?",
          "هل وظّفوا أحداً حتى الآن؟",
          "¿Ya han contratado a alguien?",
          "Henüz birini işe aldılar mı?",
        ),
      ],
      [
        q(
          "I've ___ sent my {resume}. They called me today!",
          "already",
          "yet",
          [
            "لقد أرسلت سيرتي الذاتية من قبل. اتصلوا بي اليوم!",
            "Ya he enviado mi currículum. ¡Me llamaron hoy!",
            "Özgeçmişimi zaten gönderdim. Bugün aradılar!",
          ],
          [
            "أبكر من المتوقع: already.",
            "Antes de lo esperado: already.",
            "Beklenenden önce: already.",
          ],
        ),
        q(
          "The {project} isn't finished ___ .",
          "yet",
          "already",
          ["المشروع لم ينتهِ بعد.", "El proyecto aún no está terminado.", "Proje henüz bitmedi."],
          ["في النفي: yet في الآخر.", "En negativa: yet al final.", "Olumsuzda: sonda yet."],
        ),
        q(
          "She has ___ got a {promotion}. She's very happy.",
          "just",
          "yet",
          [
            "حصلت على ترقية للتو. هي سعيدة جداً.",
            "Acaba de conseguir un ascenso. Está muy contenta.",
            "Az önce terfi aldı. Çok mutlu.",
          ],
          ["قبل لحظة: just.", "Hace un momento: just.", "Az önce: just."],
        ),
      ],
    ),
    stop(
      "a2-31",
      [
        ex(
          "I [need to] answer this {email}.",
          "أحتاج أن أرد على هذا البريد.",
          "Necesito contestar este correo.",
          "Bu e-postaya cevap vermem lazım.",
        ),
        ex(
          "You [don't need to] work {overtime} today.",
          "لا داعي لأن تعمل وقتاً إضافياً اليوم.",
          "Hoy no necesitas hacer horas extra.",
          "Bugün mesai yapmana gerek yok.",
        ),
      ],
      [
        q(
          "We need ___ improve our {teamwork}.",
          "to",
          "—",
          [
            "نحتاج أن نحسّن عملنا الجماعي.",
            "Necesitamos mejorar el trabajo en equipo.",
            "Takım çalışmamızı geliştirmemiz gerek.",
          ],
          ["need to + الفعل.", "need to + verbo.", "need to + fiil."],
        ),
        q(
          "You ___ come to the {training}. It's for new staff.",
          "don't need to",
          "need to",
          [
            "لا داعي لحضورك التدريب. إنه للموظفين الجدد.",
            "No necesitas venir a la formación. Es para el personal nuevo.",
            "Eğitime gelmene gerek yok. Yeni personel için.",
          ],
          [
            "غير ضروري: don't need to.",
            "No es necesario: don't need to.",
            "Gerekli değil: don't need to.",
          ],
        ),
        q(
          "Does he ___ to {resign}?",
          "need",
          "needs",
          ["هل يحتاج أن يستقيل؟", "¿Necesita dimitir?", "İstifa etmesi gerekiyor mu?"],
          ["بعد Does الفعل بلا s.", "Después de Does, sin s.", "Does'tan sonra s yok."],
        ),
      ],
    ),
  ],

  sports: [
    stop(
      "a2-01",
      [
        ex(
          "The {team} [is playing] now.",
          "الفريق يلعب الآن.",
          "El equipo está jugando ahora.",
          "Takım şu an oynuyor.",
        ),
        ex(
          "The {players} [are running] to the {goal}.",
          "اللاعبون يركضون نحو المرمى.",
          "Los jugadores corren hacia la portería.",
          "Oyuncular kaleye koşuyor.",
        ),
      ],
      [
        q(
          "Look! The {coach} is ___ at the {referee}.",
          "shouting",
          "shout",
          [
            "انظر! المدرب يصرخ على الحكم.",
            "¡Mira! El entrenador le grita al árbitro.",
            "Bak! Antrenör hakeme bağırıyor.",
          ],
          ["is + فعل + -ing.", "is + verbo + -ing.", "is + fiil + -ing."],
        ),
        q(
          "We ___ watching the {match} on TV.",
          "are",
          "is",
          [
            "نحن نشاهد المباراة على التلفاز.",
            "Estamos viendo el partido en la tele.",
            "Maçı televizyonda izliyoruz.",
          ],
          ["مع we نقول are.", "Con we: are.", "we ile are."],
        ),
        q(
          "Who ___ winning the {championship}?",
          "is",
          "does",
          [
            "من يفوز بالبطولة الآن؟",
            "¿Quién va ganando el campeonato?",
            "Şampiyonayı kim kazanıyor?",
          ],
          ["الآن: is + -ing.", "Ahora: is + -ing.", "Şu an: is + -ing."],
        ),
      ],
    ),
    stop(
      "a2-37",
      [
        ex(
          "She runs [faster] than me at the {gym}.",
          "تركض أسرع مني في النادي.",
          "Ella corre más rápido que yo en el gimnasio.",
          "Spor salonunda benden hızlı koşuyor.",
        ),
        ex(
          "Do your {exercise} [more carefully].",
          "مارس تمرينك بحذر أكبر.",
          "Haz el ejercicio con más cuidado.",
          "Egzersizini daha dikkatli yap.",
        ),
      ],
      [
        q(
          "He {jogs} ___ than his brother.",
          "more slowly",
          "slowlier",
          [
            "يركض ببطء أكثر من أخيه.",
            "Corre más despacio que su hermano.",
            "Kardeşinden daha yavaş koşuyor.",
          ],
          ["ظرف طويل: more + -ly.", "Adverbio largo: more + -ly.", "Uzun zarf: more + -ly."],
        ),
        q(
          "After the {stretch}, I could move ___ .",
          "better",
          "more well",
          [
            "بعد الإطالة صرت أتحرك بشكل أفضل.",
            "Después de estirar me movía mejor.",
            "Esnemeden sonra daha iyi hareket edebildim.",
          ],
          ["well → better.", "well → better.", "well → better."],
        ),
        q(
          "She won the {medal} because she trained ___ than the others.",
          "harder",
          "more hard",
          [
            "فازت بالميدالية لأنها تدربت بجد أكثر من الآخرين.",
            "Ganó la medalla porque entrenó más duro que las demás.",
            "Diğerlerinden daha sıkı çalıştığı için madalya kazandı.",
          ],
          ["hard → harder.", "hard → harder.", "hard → harder."],
        ),
      ],
    ),
    stop(
      "a2-12",
      [
        ex(
          "He [was running] [when] he fell.",
          "كان يركض عندما سقط.",
          "Estaba corriendo cuando se cayó.",
          "Koşarken düştü.",
        ),
        ex(
          "[While] we [were winning], our {opponent} scored.",
          "بينما كنا متقدمين سجّل خصمنا.",
          "Mientras íbamos ganando, nuestro rival marcó.",
          "Biz öndeyken rakibimiz gol attı.",
        ),
      ],
      [
        q(
          "He was {sprinting} when the {foul} ___ .",
          "happened",
          "was happening",
          [
            "كان يركض بسرعة عندما وقع الخطأ.",
            "Estaba esprintando cuando ocurrió la falta.",
            "Faul olduğunda depar atıyordu.",
          ],
          ["الحدث القصير: الماضي البسيط.", "Lo corto: pasado simple.", "Kısa olay: geçmiş zaman."],
        ),
        q(
          "We were celebrating our {victory} when it ___ to rain.",
          "started",
          "was starting",
          [
            "كنا نحتفل بالفوز عندما بدأ المطر.",
            "Celebrábamos la victoria cuando empezó a llover.",
            "Zaferimizi kutlarken yağmur başladı.",
          ],
          ["الحدث القصير: started.", "Lo corto: started.", "Kısa olay: started."],
        ),
        q(
          "The {opponent} ___ the ball when he slipped.",
          "was kicking",
          "kicked",
          [
            "كان الخصم يركل الكرة عندما انزلق.",
            "El rival estaba chutando el balón cuando resbaló.",
            "Rakip topa vururken kaydı.",
          ],
          ["الفعل الأطول: was + -ing.", "Lo largo: was + -ing.", "Uzun eylem: was + -ing."],
        ),
      ],
    ),
  ],

  emotions: [
    stop(
      "a2-36",
      [
        ex(
          "I'm [bored]. This film is [boring].",
          "أنا أشعر بالملل. هذا الفيلم ممل.",
          "Estoy aburrido. Esta película es aburrida.",
          "Sıkıldım. Bu film sıkıcı.",
        ),
        ex(
          "The kids are [excited] about the trip.",
          "الأطفال متحمسون للرحلة.",
          "Los niños están emocionados con el viaje.",
          "Çocuklar gezi için heyecanlı.",
        ),
      ],
      [
        q(
          "The news was ___ . We were all {surprised}.",
          "surprising",
          "surprised",
          [
            "كان الخبر مفاجئاً. فوجئنا جميعاً.",
            "La noticia fue sorprendente. Todos nos sorprendimos.",
            "Haber şaşırtıcıydı. Hepimiz şaşırdık.",
          ],
          ["الشيء الذي يسبب الشعور: -ing.", "Lo que causa: -ing.", "Duyguya sebep olan: -ing."],
        ),
        q(
          "I feel ___ before every exam.",
          "nervous",
          "nervousing",
          [
            "أشعر بالتوتر قبل كل امتحان.",
            "Me pongo nervioso antes de cada examen.",
            "Her sınavdan önce gergin olurum.",
          ],
          ["nervous صفة جاهزة.", "nervous ya es adjetivo.", "nervous hazır bir sıfat."],
        ),
        q(
          "That story was really ___ .",
          "exciting",
          "excited",
          [
            "كانت تلك القصة مثيرة حقاً.",
            "Esa historia fue muy emocionante.",
            "O hikâye gerçekten heyecan vericiydi.",
          ],
          ["تصف القصة: -ing.", "Describe la historia: -ing.", "Hikâyeyi anlatır: -ing."],
        ),
      ],
    ),
    stop(
      "a2-35",
      [
        ex(
          "I'm [so] {proud} of you!",
          "أنا فخور بك جداً!",
          "¡Estoy muy orgulloso de ti!",
          "Seninle çok gurur duyuyorum!",
        ),
        ex(
          "It was [such] a {calm} evening.",
          "كانت أمسية هادئة جداً.",
          "Fue una tarde tan tranquila.",
          "Çok sakin bir akşamdı.",
        ),
      ],
      [
        q(
          "He was ___ {embarrassed} that his face went red.",
          "so",
          "such",
          [
            "كان محرجاً لدرجة أن وجهه احمرّ.",
            "Estaba tan avergonzado que se puso rojo.",
            "O kadar utandı ki yüzü kızardı.",
          ],
          [
            "قبل الصفة وحدها: so.",
            "Antes de un adjetivo solo: so.",
            "Tek başına sıfattan önce: so.",
          ],
        ),
        q(
          "It was ___ a {confused} day for everyone.",
          "such",
          "so",
          [
            "كان يوماً مربكاً للجميع.",
            "Fue un día tan confuso para todos.",
            "Herkes için çok karışık bir gündü.",
          ],
          ["صفة + اسم: such a.", "Adjetivo + nombre: such a.", "Sıfat + isim: such a."],
        ),
        q(
          "I'm ___ {relieved} you are safe.",
          "so",
          "such",
          [
            "أنا مرتاح جداً لأنك بخير.",
            "Me alivia tanto que estés a salvo.",
            "Güvende olmana çok rahatladım.",
          ],
          ["قبل الصفة: so.", "Antes del adjetivo: so.", "Sıfattan önce: so."],
        ),
      ],
    ),
    stop(
      "a2-48",
      [
        ex(
          "I'm {grateful} for your help. [So am I].",
          "أنا ممتن لمساعدتك. وأنا أيضاً.",
          "Agradezco tu ayuda. Yo también.",
          "Yardımın için minnettarım. Ben de.",
        ),
        ex(
          "I'm not {confident} today. [Neither am I].",
          "لست واثقاً اليوم. ولا أنا.",
          "Hoy no me siento seguro. Yo tampoco.",
          "Bugün kendime güvenmiyorum. Ben de.",
        ),
      ],
      [
        q(
          "I was {disappointed} with the film. So ___ I.",
          "was",
          "did",
          [
            "خاب أملي بالفيلم. وأنا أيضاً.",
            "La película me decepcionó. A mí también.",
            "Film beni hayal kırıklığına uğrattı. Beni de.",
          ],
          ["مع was نقول So was I.", "Con was: So was I.", "was ile So was I."],
        ),
        q(
          "I don't feel {hopeful}. ___ do I.",
          "Neither",
          "So",
          [
            "لا أشعر بالأمل. ولا أنا.",
            "No me siento esperanzado. Yo tampoco.",
            "Umutlu hissetmiyorum. Ben de.",
          ],
          ["جملة منفية: Neither.", "Frase negativa: Neither.", "Olumsuz cümle: Neither."],
        ),
        q(
          "I get {overwhelmed} at work. So ___ I.",
          "do",
          "am",
          [
            "أشعر بالضغط الشديد في العمل. وأنا أيضاً.",
            "Me agobio en el trabajo. Yo también.",
            "İşte bunalıyorum. Ben de.",
          ],
          ["get فعل عادي: So do I.", "get es verbo normal: So do I.", "get normal fiil: So do I."],
        ),
      ],
    ),
  ],

  communication: [
    stop(
      "a2-54",
      [
        ex(
          "She said that she [agreed].",
          "قالت إنها توافق.",
          "Dijo que estaba de acuerdo.",
          "Kabul ettiğini söyledi.",
        ),
        ex(
          "He said that he [was] busy.",
          "قال إنه مشغول.",
          "Dijo que estaba ocupado.",
          "Meşgul olduğunu söyledi.",
        ),
      ],
      [
        q(
          "He {mentioned} that he ___ tired.",
          "was",
          "is",
          ["ذكر أنه متعب.", "Mencionó que estaba cansado.", "Yorgun olduğunu söyledi."],
          ["نرجع خطوة: is → was.", "Un paso atrás: is → was.", "Bir adım geri: is → was."],
        ),
        q(
          "She said she ___ coffee.",
          "liked",
          "likes",
          ["قالت إنها تحب القهوة.", "Dijo que le gustaba el café.", "Kahveyi sevdiğini söyledi."],
          ["like → liked.", "like → liked.", "like → liked."],
        ),
        q(
          "They {explained} that the road ___ closed.",
          "was",
          "is being",
          [
            "شرحوا أن الطريق مغلق.",
            "Explicaron que la carretera estaba cerrada.",
            "Yolun kapalı olduğunu açıkladılar.",
          ],
          ["is → was في الكلام المنقول.", "is → was en estilo indirecto.", "Aktarımda is → was."],
        ),
      ],
    ),
    stop(
      "a2-58",
      [
        ex(
          "My friend [invited me to] come.",
          "دعاني صديقي إلى الحضور.",
          "Mi amigo me invitó a venir.",
          "Arkadaşım beni gelmeye davet etti.",
        ),
        ex(
          "The doctor [advised him to] rest.",
          "نصحه الطبيب بأن يرتاح.",
          "El médico le aconsejó descansar.",
          "Doktor ona dinlenmesini tavsiye etti.",
        ),
      ],
      [
        q(
          "They {warned} us ___ be careful.",
          "to",
          "for",
          [
            "حذّرونا أن نكون حذرين.",
            "Nos advirtieron que tuviéramos cuidado.",
            "Bizi dikkatli olmamız için uyardılar.",
          ],
          ["فعل + شخص + to.", "Verbo + persona + to.", "Fiil + kişi + to."],
        ),
        q(
          "She asked ___ to {repeat} the question.",
          "me",
          "I",
          [
            "طلبت مني أن أعيد السؤال.",
            "Me pidió que repitiera la pregunta.",
            "Sorusunu tekrarlamamı istedi.",
          ],
          ["بعد asked المفعول: me.", "Tras asked, objeto: me.", "asked'den sonra nesne: me."],
        ),
        q(
          "I want you ___ to my email.",
          "to reply",
          "reply",
          [
            "أريدك أن ترد على بريدي.",
            "Quiero que respondas a mi correo.",
            "E-postama cevap vermeni istiyorum.",
          ],
          ["want + شخص + to + فعل.", "want + persona + to + verbo.", "want + kişi + to + fiil."],
        ),
      ],
    ),
    stop(
      "a2-47",
      [
        ex("[Who] {interrupted} you?", "من قاطعك؟", "¿Quién te interrumpió?", "Seni kim böldü?"),
        ex("[Who did] you {blame}?", "من لُمت؟", "¿A quién culpaste?", "Kimi suçladın?"),
      ],
      [
        q(
          "Who ___ at the children?",
          "shouted",
          "did shout",
          ["من صرخ على الأطفال؟", "¿Quién les gritó a los niños?", "Çocuklara kim bağırdı?"],
          ["Who هو الفاعل: بلا did.", "Who es el sujeto: sin did.", "Who özne: did yok."],
        ),
        q(
          "What ___ she {whisper} to you?",
          "did",
          "—",
          ["ماذا همست لك؟", "¿Qué te susurró?", "Sana ne fısıldadı?"],
          ["What مفعول: نستعمل did.", "What es objeto: did.", "What nesne: did kullanılır."],
        ),
        q(
          "Who ___ the mistake? Ali did.",
          "admitted",
          "did admit",
          ["من اعترف بالخطأ؟ علي.", "¿Quién admitió el error? Ali.", "Hatayı kim kabul etti? Ali."],
          ["Who هو الفاعل: بلا did.", "Who es el sujeto: sin did.", "Who özne: did yok."],
        ),
      ],
    ),
  ],

  "getting-things-done": [
    stop(
      "a2-57",
      [
        ex(
          "I [decided to] change my job.",
          "قررت أن أغيّر عملي.",
          "Decidí cambiar de trabajo.",
          "İşimi değiştirmeye karar verdim.",
        ),
        ex(
          "We [plan to] begin next week.",
          "نخطط أن نبدأ الأسبوع القادم.",
          "Planeamos empezar la semana que viene.",
          "Gelecek hafta başlamayı planlıyoruz.",
        ),
      ],
      [
        q(
          "She hopes ___ {finish} by Friday.",
          "to",
          "—",
          [
            "تأمل أن تنتهي بحلول الجمعة.",
            "Espera terminar antes del viernes.",
            "Cumaya kadar bitirmeyi umuyor.",
          ],
          ["hope to + الفعل.", "hope to + verbo.", "hope to + fiil."],
        ),
        q(
          "They chose ___ the blue design.",
          "to use",
          "using",
          [
            "اختاروا أن يستعملوا التصميم الأزرق.",
            "Eligieron usar el diseño azul.",
            "Mavi tasarımı kullanmayı seçtiler.",
          ],
          ["choose to + الفعل.", "choose to + verbo.", "choose to + fiil."],
        ),
        q(
          "He promised ___ for the meeting.",
          "to prepare",
          "preparing",
          [
            "وعد أن يستعد للاجتماع.",
            "Prometió prepararse para la reunión.",
            "Toplantıya hazırlanacağına söz verdi.",
          ],
          ["promise to + الفعل.", "promise to + verbo.", "promise to + fiil."],
        ),
      ],
    ),
    stop(
      "a2-56",
      [
        ex(
          "I practise every day [to] {improve}.",
          "أتمرن كل يوم لأتحسن.",
          "Practico cada día para mejorar.",
          "Gelişmek için her gün çalışıyorum.",
        ),
        ex(
          "She took notes [so that] she wouldn't {fail}.",
          "دوّنت ملاحظات كي لا ترسب.",
          "Tomó apuntes para no suspender.",
          "Başarısız olmamak için not aldı.",
        ),
      ],
      [
        q(
          "He called ___ {solve} the problem.",
          "to",
          "for",
          ["اتصل ليحل المشكلة.", "Llamó para solucionar el problema.", "Sorunu çözmek için aradı."],
          ["الغرض + فعل: to.", "Propósito + verbo: to.", "Amaç + fiil: to."],
        ),
        q(
          "We stopped ___ coffee.",
          "for",
          "to",
          ["توقفنا من أجل القهوة.", "Paramos a tomar un café.", "Kahve için durduk."],
          ["الغرض + اسم: for.", "Propósito + nombre: for.", "Amaç + isim: for."],
        ),
        q(
          "Leave early so ___ you {avoid} the traffic.",
          "that",
          "to",
          [
            "اخرج مبكراً كي تتجنب الزحام.",
            "Sal temprano para evitar el tráfico.",
            "Trafikten kaçınmak için erken çık.",
          ],
          ["مع جملة: so that.", "Con una frase: so that.", "Cümleyle: so that."],
        ),
      ],
    ),
    stop(
      "a2-25",
      [
        ex(
          "I'll call you [when] they [repair] the car.",
          "سأتصل بك عندما يصلحون السيارة.",
          "Te llamaré cuando arreglen el coche.",
          "Arabayı tamir ettiklerinde seni ararım.",
        ),
        ex(
          "We'll move in [as soon as] they [finish] building.",
          "سننتقل حالما ينتهون من البناء.",
          "Nos mudaremos en cuanto terminen la obra.",
          "İnşaatı bitirir bitirmez taşınacağız.",
        ),
      ],
      [
        q(
          "Wait here until I ___ back.",
          "come",
          "will come",
          [
            "انتظر هنا حتى أعود.",
            "Espera aquí hasta que vuelva.",
            "Ben dönene kadar burada bekle.",
          ],
          ["بعد until المضارع.", "Después de until: presente.", "until'den sonra şimdiki zaman."],
        ),
        q(
          "Prices will go up when they ___ taxes.",
          "increase",
          "will increase",
          [
            "سترتفع الأسعار عندما يرفعون الضرائب.",
            "Los precios subirán cuando suban los impuestos.",
            "Vergileri artırdıklarında fiyatlar yükselecek.",
          ],
          [
            "بعد when المضارع للمستقبل.",
            "Después de when: presente.",
            "when'den sonra şimdiki zaman.",
          ],
        ),
        q(
          "Before you ___ the old part, turn it off.",
          "remove",
          "will remove",
          [
            "قبل أن تنزع القطعة القديمة، أطفئه.",
            "Antes de quitar la pieza vieja, apágalo.",
            "Eski parçayı çıkarmadan önce kapat.",
          ],
          [
            "بعد before المضارع.",
            "Después de before: presente.",
            "before'dan sonra şimdiki zaman.",
          ],
        ),
      ],
    ),
  ],
};
