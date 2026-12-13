/** The grammar stops of the third map level (B2 topics), taught with rules of the B2 course. See types.ts. */

import { ex, q, stop, type WordStop } from "./types";

export const STOPS_3: Readonly<Record<string, readonly WordStop[]>> = {
  politics: [
    stop(
      "b2-04",
      [
        ex(
          "The new {legislation} [was passed] last year.",
          "أُقرّ التشريع الجديد في السنة الماضية.",
          "La nueva ley se aprobó el año pasado.",
          "Yeni yasa geçen yıl kabul edildi.",
        ),
        ex(
          "A {referendum} [will be held] in May.",
          "سيُجرى استفتاء في مايو.",
          "Se celebrará un referéndum en mayo.",
          "Mayısta referandum yapılacak.",
        ),
      ],
      [
        q(
          "Three ministers were ___ of {corruption}.",
          "accused",
          "accusing",
          [
            "اتُّهم ثلاثة وزراء بالفساد.",
            "Tres ministros fueron acusados de corrupción.",
            "Üç bakan yolsuzlukla suçlandı.",
          ],
          ["be + التصريف الثالث.", "be + participio.", "be + üçüncü hâl."],
        ),
        q(
          "The {coalition} ___ formed after the election.",
          "was",
          "did",
          [
            "تشكّل الائتلاف بعد الانتخابات.",
            "La coalición se formó después de las elecciones.",
            "Koalisyon seçimden sonra kuruldu.",
          ],
          [
            "المجهول في الماضي: was + التصريف الثالث.",
            "Pasiva en pasado: was + participio.",
            "Geçmiş edilgen: was + üçüncü hâl.",
          ],
        ),
        q(
          "The {campaign} is ___ by young volunteers.",
          "run",
          "running",
          [
            "الحملة يديرها متطوعون شباب.",
            "La campaña la llevan jóvenes voluntarios.",
            "Kampanya genç gönüllüler tarafından yürütülüyor.",
          ],
          ["is + التصريف الثالث: run.", "is + participio: run.", "is + üçüncü hâl: run."],
        ),
      ],
    ),
    stop(
      "b2-23",
      [
        ex(
          "[It is said that] {censorship} is growing.",
          "يُقال إن الرقابة تتزايد.",
          "Se dice que la censura está aumentando.",
          "Sansürün arttığı söyleniyor.",
        ),
        ex(
          "The leader [is believed to] support {autonomy}.",
          "يُعتقد أن الزعيم يدعم الحكم الذاتي.",
          "Se cree que el líder apoya la autonomía.",
          "Liderin özerkliği desteklediğine inanılıyor.",
        ),
      ],
      [
        q(
          "It is ___ that {lobbying} changed the law.",
          "thought",
          "thinking",
          [
            "يُعتقد أن جماعات الضغط غيّرت القانون.",
            "Se piensa que los grupos de presión cambiaron la ley.",
            "Lobiciliğin yasayı değiştirdiği düşünülüyor.",
          ],
          [
            "It is + التصريف الثالث + that.",
            "It is + participio + that.",
            "It is + üçüncü hâl + that.",
          ],
        ),
        q(
          "The party is said ___ lost support.",
          "to have",
          "that it has",
          [
            "يُقال إن الحزب فقد التأييد.",
            "Se dice que el partido ha perdido apoyo.",
            "Partinin destek kaybettiği söyleniyor.",
          ],
          [
            "is said to have + التصريف الثالث.",
            "is said to have + participio.",
            "is said to have + üçüncü hâl.",
          ],
        ),
        q(
          "{Propaganda} is known ___ influence voters.",
          "to",
          "that",
          [
            "من المعروف أن الدعاية تؤثر في الناخبين.",
            "Se sabe que la propaganda influye en los votantes.",
            "Propagandanın seçmenleri etkilediği bilinir.",
          ],
          ["is known to + فعل.", "is known to + verbo.", "is known to + fiil."],
        ),
      ],
    ),
    stop(
      "b2-33",
      [
        ex(
          "The {president}, [who was elected in 2020], spoke today.",
          "تحدث الرئيس، الذي انتُخب عام 2020، اليوم.",
          "El presidente, que fue elegido en 2020, habló hoy.",
          "2020'de seçilen cumhurbaşkanı bugün konuştu.",
        ),
        ex(
          "The new {policy}, [which starts in June], is popular.",
          "السياسة الجديدة، التي تبدأ في يونيو، تلقى قبولاً.",
          "La nueva política, que empieza en junio, es popular.",
          "Haziranda başlayacak yeni politika popüler.",
        ),
      ],
      [
        q(
          "The {government}, ___ came to power last year, is weak.",
          "which",
          "that",
          [
            "الحكومة، التي وصلت إلى السلطة العام الماضي، ضعيفة.",
            "El gobierno, que llegó al poder el año pasado, es débil.",
            "Geçen yıl iktidara gelen hükümet zayıf.",
          ],
          [
            "بين فاصلتين لا نستعمل that.",
            "Entre comas no se usa that.",
            "Virgüller arasında that olmaz.",
          ],
        ),
        q(
          "Our mayor, ___ is very young, wants {accountability}.",
          "who",
          "which",
          [
            "عمدتنا، وهو شاب جداً، يريد المساءلة.",
            "Nuestro alcalde, que es muy joven, quiere rendición de cuentas.",
            "Çok genç olan belediye başkanımız hesap verebilirlik istiyor.",
          ],
          ["لشخص نستعمل who.", "Para persona: who.", "Kişi için who."],
        ),
        q(
          "The old {regime}, ___ lasted 30 years, finally fell.",
          "which",
          "who",
          [
            "النظام القديم، الذي دام 30 عاماً، سقط أخيراً.",
            "El viejo régimen, que duró 30 años, cayó por fin.",
            "30 yıl süren eski rejim sonunda çöktü.",
          ],
          ["لشيء نستعمل which.", "Para cosa: which.", "Şey için which."],
        ),
      ],
    ),
  ],

  finance: [
    stop(
      "b2-01",
      [
        ex(
          "[If] I [had] more money, I [would] make an {investment}.",
          "لو كان عندي مال أكثر لاستثمرت.",
          "Si tuviera más dinero, haría una inversión.",
          "Daha çok param olsaydı yatırım yapardım.",
        ),
        ex(
          "[If] {inflation} [fell], people [would] spend more.",
          "لو انخفض التضخم لأنفق الناس أكثر.",
          "Si bajara la inflación, la gente gastaría más.",
          "Enflasyon düşse insanlar daha çok harcardı.",
        ),
      ],
      [
        q(
          "If the company ___ more {revenue}, it would hire more staff.",
          "had",
          "has",
          [
            "لو كان للشركة دخل أكبر لوظّفت المزيد.",
            "Si la empresa tuviera más ingresos, contrataría más personal.",
            "Şirketin daha çok geliri olsa daha çok eleman alırdı.",
          ],
          [
            "موقف غير حقيقي: if + الماضي.",
            "Situación irreal: if + pasado.",
            "Gerçek dışı: if + geçmiş.",
          ],
        ),
        q(
          "If I were you, I ___ check the {portfolio}.",
          "would",
          "will",
          [
            "لو كنت مكانك لراجعت المحفظة.",
            "Yo que tú, revisaría la cartera.",
            "Yerinde olsam portföyü kontrol ederdim.",
          ],
          ["الجواب: would + فعل.", "Resultado: would + verbo.", "Sonuç: would + fiil."],
        ),
        q(
          "If they cut the {deficit}, the economy ___ grow.",
          "would",
          "will have",
          [
            "لو قلّصوا العجز لنما الاقتصاد.",
            "Si redujeran el déficit, la economía crecería.",
            "Açığı azaltsalar ekonomi büyürdü.",
          ],
          ["if + ماضٍ، ثم would.", "if + pasado, luego would.", "if + geçmiş, sonra would."],
        ),
      ],
    ),
    stop(
      "b2-43",
      [
        ex(
          "We have [fewer] {assets} than last year.",
          "عندنا أصول أقل من السنة الماضية.",
          "Tenemos menos activos que el año pasado.",
          "Geçen yıla göre daha az varlığımız var.",
        ),
        ex(
          "There is [less] {liquidity} in the market.",
          "السيولة في السوق أقل.",
          "Hay menos liquidez en el mercado.",
          "Piyasada daha az likidite var.",
        ),
      ],
      [
        q(
          "I pay ___ {interest} on this loan.",
          "less",
          "fewer",
          [
            "أدفع فائدة أقل على هذا القرض.",
            "Pago menos intereses por este préstamo.",
            "Bu krediye daha az faiz ödüyorum.",
          ],
          ["interest لا يُعدّ: less.", "interest no se cuenta: less.", "interest sayılmaz: less."],
        ),
        q(
          "___ families can get a {mortgage} now.",
          "Fewer",
          "Less",
          [
            "عدد أقل من العائلات يستطيع أخذ قرض سكني الآن.",
            "Menos familias pueden conseguir una hipoteca ahora.",
            "Artık daha az aile konut kredisi alabiliyor.",
          ],
          ["families تُعدّ: fewer.", "families se cuentan: fewer.", "families sayılır: fewer."],
        ),
        q(
          "A number of firms ___ asked for a {subsidy}.",
          "have",
          "has",
          [
            "عدد من الشركات طلبت دعماً.",
            "Varias empresas han pedido una subvención.",
            "Bir dizi firma sübvansiyon istedi.",
          ],
          ["a number of + فعل جمع.", "a number of + verbo plural.", "a number of + çoğul fiil."],
        ),
      ],
    ),
    stop(
      "b2-31",
      [
        ex(
          "You [had better] pay the {debt} on time.",
          "من الأفضل أن تسدّد الدين في موعده.",
          "Más te vale pagar la deuda a tiempo.",
          "Borcu zamanında ödesen iyi olur.",
        ),
        ex(
          "We [ought to] {diversify} our savings.",
          "ينبغي أن ننوّع مدخراتنا.",
          "Deberíamos diversificar nuestros ahorros.",
          "Birikimlerimizi çeşitlendirmeliyiz.",
        ),
      ],
      [
        q(
          "You'd better ___ the {loan} carefully.",
          "read",
          "to read",
          [
            "من الأفضل أن تقرأ القرض بعناية.",
            "Más te vale leer bien el préstamo.",
            "Krediyi dikkatlice okusan iyi olur.",
          ],
          [
            "بعد had better الفعل بلا to.",
            "Tras had better, sin to.",
            "had better'dan sonra to yok.",
          ],
        ),
        q(
          "They ought ___ plan for {taxation}.",
          "to",
          "—",
          [
            "ينبغي أن يخططوا للضرائب.",
            "Deberían planificar los impuestos.",
            "Vergilendirme için plan yapmalılar.",
          ],
          ["ought to + فعل.", "ought to + verbo.", "ought to + fiil."],
        ),
        q(
          "You'd better ___ ignore the {forecast}.",
          "not",
          "don't",
          [
            "من الأفضل ألا تتجاهل التوقعات.",
            "Más te vale no ignorar la previsión.",
            "Tahmini görmezden gelmesen iyi olur.",
          ],
          ["النفي: had better not.", "Negación: had better not.", "Olumsuz: had better not."],
        ),
      ],
    ),
  ],

  technology: [
    stop(
      "b2-22",
      [
        ex(
          "A new {algorithm} [has been developed].",
          "طُوّرت خوارزمية جديدة.",
          "Se ha desarrollado un nuevo algoritmo.",
          "Yeni bir algoritma geliştirildi.",
        ),
        ex(
          "The {interface} [is being redesigned].",
          "الواجهة يُعاد تصميمها الآن.",
          "Se está rediseñando la interfaz.",
          "Arayüz yeniden tasarlanıyor.",
        ),
      ],
      [
        q(
          "The {firmware} has ___ updated.",
          "been",
          "being",
          [
            "تم تحديث البرنامج الثابت.",
            "Se ha actualizado el firmware.",
            "Ürün yazılımı güncellendi.",
          ],
          [
            "التام المجهول: has been + التصريف الثالث.",
            "Perfecto pasivo: has been + participio.",
            "Edilgen: has been + üçüncü hâl.",
          ],
        ),
        q(
          "New rules are ___ written for {cybersecurity}.",
          "being",
          "been",
          [
            "تُكتب قواعد جديدة للأمن السيبراني.",
            "Se están redactando nuevas normas de ciberseguridad.",
            "Siber güvenlik için yeni kurallar yazılıyor.",
          ],
          [
            "المستمر المجهول: are being + التصريف الثالث.",
            "Continuo pasivo: are being + participio.",
            "Sürerli edilgen: are being + üçüncü hâl.",
          ],
        ),
        q(
          "All our data ___ been protected by {encryption}.",
          "has",
          "is",
          [
            "كل بياناتنا محمية بالتشفير.",
            "Todos nuestros datos han sido protegidos con cifrado.",
            "Tüm verilerimiz şifrelemeyle korundu.",
          ],
          ["has been + التصريف الثالث.", "has been + participio.", "has been + üçüncü hâl."],
        ),
      ],
    ),
    stop(
      "b2-21",
      [
        ex(
          "The {glitch} [must be fixed] today.",
          "يجب إصلاح الخلل اليوم.",
          "El fallo debe arreglarse hoy.",
          "Hata bugün düzeltilmeli.",
        ),
        ex(
          "This app [can be used] offline.",
          "يمكن استعمال هذا التطبيق دون إنترنت.",
          "Esta app se puede usar sin conexión.",
          "Bu uygulama çevrimdışı kullanılabilir.",
        ),
      ],
      [
        q(
          "The new feature should ___ tested before {deployment}.",
          "be",
          "been",
          [
            "يجب اختبار الميزة الجديدة قبل النشر.",
            "La nueva función debería probarse antes del despliegue.",
            "Yeni özellik yayından önce test edilmeli.",
          ],
          ["modal + be + التصريف الثالث.", "modal + be + participio.", "modal + be + üçüncü hâl."],
        ),
        q(
          "Old devices can't be ___ . They're {obsolete}.",
          "repaired",
          "repair",
          [
            "لا يمكن إصلاح الأجهزة القديمة. لقد تقادمت.",
            "Los aparatos viejos no se pueden reparar. Están obsoletos.",
            "Eski cihazlar onarılamaz. Modası geçmiş.",
          ],
          ["can't be + التصريف الثالث.", "can't be + participio.", "can't be + üçüncü hâl."],
        ),
        q(
          "The {backend} will ___ moved to a new server.",
          "be",
          "being",
          [
            "ستُنقل الخوادم الخلفية إلى خادم جديد.",
            "El backend se trasladará a un nuevo servidor.",
            "Arka uç yeni bir sunucuya taşınacak.",
          ],
          ["will be + التصريف الثالث.", "will be + participio.", "will be + üçüncü hâl."],
        ),
      ],
    ),
    stop(
      "b2-24",
      [
        ex(
          "I [had] my laptop [checked] for {malware}.",
          "فحصتُ حاسوبي من البرمجيات الخبيثة عند فنّي.",
          "Me revisaron el portátil por si tenía malware.",
          "Dizüstümü kötü amaçlı yazılım için kontrol ettirdim.",
        ),
        ex(
          "We need to [get] the {software} [upgraded].",
          "نحتاج أن نحدّث البرنامج عند مختص.",
          "Tenemos que hacer actualizar el software.",
          "Yazılımı yükseltirmemiz gerek.",
        ),
      ],
      [
        q(
          "After the {breach}, they had all the passwords ___ .",
          "changed",
          "change",
          [
            "بعد الاختراق غيّروا كل كلمات المرور.",
            "Tras la brecha, hicieron cambiar todas las contraseñas.",
            "İhlalden sonra tüm şifreleri değiştirttiler.",
          ],
          ["have + شيء + التصريف الثالث.", "have + cosa + participio.", "have + şey + üçüncü hâl."],
        ),
        q(
          "I'm getting my phone ___ tomorrow.",
          "repaired",
          "repair",
          [
            "سأصلح هاتفي غداً عند محل.",
            "Mañana me arreglan el móvil.",
            "Yarın telefonumu tamir ettiriyorum.",
          ],
          ["get + شيء + التصريف الثالث.", "get + cosa + participio.", "get + şey + üçüncü hâl."],
        ),
        q(
          "She ___ the new {protocol} installed by an expert.",
          "had",
          "made",
          [
            "ثبّت لها خبير البروتوكول الجديد.",
            "Hizo instalar el nuevo protocolo a un experto.",
            "Yeni protokolü bir uzmana kurdurdu.",
          ],
          ["شخص آخر قام به: had.", "Lo hizo otro: had.", "Başkası yaptı: had."],
        ),
      ],
    ),
  ],

  environment: [
    stop(
      "b2-44",
      [
        ex(
          "[The more] we {recycle}, [the less] {waste} we make.",
          "كلما أعدنا التدوير أكثر، قلّت النفايات.",
          "Cuanto más reciclamos, menos residuos generamos.",
          "Ne kadar çok geri dönüştürürsek o kadar az atık üretiriz.",
        ),
        ex(
          "[The more] {plastic} we use, [the worse] it gets.",
          "كلما استعملنا البلاستيك أكثر ساء الوضع.",
          "Cuanto más plástico usamos, peor se pone.",
          "Ne kadar çok plastik kullanırsak durum o kadar kötüleşir.",
        ),
      ],
      [
        q(
          "The more {renewable} {energy} we use, the ___ the air.",
          "cleaner",
          "clean",
          [
            "كلما استعملنا طاقة متجددة أكثر صار الهواء أنظف.",
            "Cuanta más energía renovable usamos, más limpio está el aire.",
            "Ne kadar çok yenilenebilir enerji kullanırsak hava o kadar temiz olur.",
          ],
          ["the + صيغة المقارنة.", "the + comparativo.", "the + karşılaştırma."],
        ),
        q(
          "___ more cars there are, the worse the {pollution}.",
          "The",
          "A",
          [
            "كلما زادت السيارات زاد التلوث سوءاً.",
            "Cuantos más coches hay, peor es la contaminación.",
            "Ne kadar çok araba olursa kirlilik o kadar kötü olur.",
          ],
          ["نبدأ بـ The more.", "Empieza con The more.", "The more ile başlar."],
        ),
        q(
          "The hotter the {climate}, the ___ water we need.",
          "more",
          "most",
          [
            "كلما ازداد المناخ حرارة احتجنا ماء أكثر.",
            "Cuanto más cálido el clima, más agua necesitamos.",
            "İklim ne kadar sıcaksa o kadar çok suya ihtiyacımız olur.",
          ],
          ["the + more، لا most.", "the + more, no most.", "the + more, most değil."],
        ),
      ],
    ),
    stop(
      "b2-12",
      [
        ex(
          "By 2050, many {species} [will have disappeared].",
          "بحلول 2050 ستكون أنواع كثيرة قد انقرضت.",
          "Para 2050 muchas especies habrán desaparecido.",
          "2050'ye kadar birçok tür yok olmuş olacak.",
        ),
        ex(
          "By then, we [will have planted] a new {forest}.",
          "بحلول ذلك الوقت سنكون قد زرعنا غابة جديدة.",
          "Para entonces habremos plantado un nuevo bosque.",
          "O zamana kadar yeni bir orman dikmiş olacağız.",
        ),
      ],
      [
        q(
          "By 2030, we will have ___ our {emissions}.",
          "cut",
          "cutting",
          [
            "بحلول 2030 سنكون قد خفّضنا انبعاثاتنا.",
            "Para 2030 habremos reducido nuestras emisiones.",
            "2030'a kadar emisyonlarımızı azaltmış olacağız.",
          ],
          ["will have + التصريف الثالث.", "will have + participio.", "will have + üçüncü hâl."],
        ),
        q(
          "By next year, the {drought} will ___ lasted five years.",
          "have",
          "has",
          [
            "بحلول العام القادم سيكون الجفاف قد دام خمس سنوات.",
            "El año que viene la sequía habrá durado cinco años.",
            "Gelecek yıla kadar kuraklık beş yıl sürmüş olacak.",
          ],
          ["بعد will نقول have.", "Después de will: have.", "will'den sonra have."],
        ),
        q(
          "Will the {oil} have ___ out by 2100?",
          "run",
          "ran",
          [
            "هل سينفد النفط بحلول 2100؟",
            "¿Se habrá acabado el petróleo para 2100?",
            "2100'e kadar petrol tükenmiş olacak mı?",
          ],
          [
            "التصريف الثالث لـ run هو run.",
            "El participio de run es run.",
            "run'ın üçüncü hâli run.",
          ],
        ),
      ],
    ),
    stop(
      "b2-02",
      [
        ex(
          "{Glaciers} [have been melting] for years.",
          "تذوب الأنهار الجليدية منذ سنوات.",
          "Los glaciares llevan años derritiéndose.",
          "Buzullar yıllardır eriyor.",
        ),
        ex(
          "We [have been studying] this {ecosystem} since May.",
          "ندرس هذا النظام البيئي منذ مايو.",
          "Estudiamos este ecosistema desde mayo.",
          "Mayıstan beri bu ekosistemi inceliyoruz.",
        ),
      ],
      [
        q(
          "{Carbon} levels have ___ rising since 1950.",
          "been",
          "being",
          [
            "مستويات الكربون ترتفع منذ 1950.",
            "Los niveles de carbono suben desde 1950.",
            "Karbon seviyeleri 1950'den beri artıyor.",
          ],
          ["have been + -ing.", "have been + -ing.", "have been + -ing."],
        ),
        q(
          "She has been ___ to protect {wildlife} all her life.",
          "working",
          "worked",
          [
            "تعمل طوال حياتها لحماية الحياة البرية.",
            "Lleva toda la vida trabajando para proteger la fauna.",
            "Hayatı boyunca yaban hayatını korumak için çalıştı.",
          ],
          ["has been + فعل + -ing.", "has been + verbo + -ing.", "has been + fiil + -ing."],
        ),
        q(
          "How long ___ they been losing their {habitat}?",
          "have",
          "did",
          [
            "منذ متى وهي تفقد موطنها؟",
            "¿Cuánto tiempo llevan perdiendo su hábitat?",
            "Ne zamandır yaşam alanlarını kaybediyorlar?",
          ],
          [
            "How long have + been + -ing.",
            "How long have + been + -ing.",
            "How long have + been + -ing.",
          ],
        ),
      ],
    ),
  ],

  education: [
    stop(
      "b2-05",
      [
        ex(
          "I [wish] I [had] a {scholarship}.",
          "أتمنى لو كانت عندي منحة.",
          "Ojalá tuviera una beca.",
          "Keşke bir bursum olsa.",
        ),
        ex(
          "She [wishes] the {exam} [were] easier.",
          "تتمنى لو كان الامتحان أسهل.",
          "Ella desearía que el examen fuera más fácil.",
          "Sınavın daha kolay olmasını diliyor.",
        ),
      ],
      [
        q(
          "I wish I ___ at a good {university}.",
          "studied",
          "study",
          [
            "أتمنى لو أدرس في جامعة جيدة.",
            "Ojalá estudiara en una buena universidad.",
            "Keşke iyi bir üniversitede okusam.",
          ],
          ["بعد wish الماضي.", "Después de wish: pasado.", "wish'ten sonra geçmiş zaman."],
        ),
        q(
          "He wishes he ___ a better {grade}.",
          "had",
          "has",
          [
            "يتمنى لو كانت عنده درجة أفضل.",
            "Desearía tener una nota mejor.",
            "Daha iyi bir notu olmasını diliyor.",
          ],
          ["have → had بعد wish.", "have → had tras wish.", "wish'ten sonra have → had."],
        ),
        q(
          "I wish the {lecture} ___ shorter.",
          "were",
          "is",
          [
            "أتمنى لو كانت المحاضرة أقصر.",
            "Ojalá la clase fuera más corta.",
            "Keşke ders daha kısa olsa.",
          ],
          ["بعد wish نقول were.", "Tras wish: were.", "wish'ten sonra were."],
        ),
      ],
    ),
    stop(
      "b2-15",
      [
        ex(
          "[If] I [had studied], I [would have passed] the {assignment}.",
          "لو درست لنجحت في الواجب.",
          "Si hubiera estudiado, habría aprobado el trabajo.",
          "Çalışsaydım ödevi geçerdim.",
        ),
        ex(
          "She [would have graduated] [if] she [had paid] the {tuition}.",
          "لكانت تخرجت لو دفعت الرسوم.",
          "Se habría graduado si hubiera pagado la matrícula.",
          "Harcı ödeseydi mezun olurdu.",
        ),
      ],
      [
        q(
          "If he had chosen a different {major}, he would ___ happier.",
          "have been",
          "be been",
          [
            "لو اختار تخصصاً آخر لكان أسعد.",
            "Si hubiera elegido otra carrera, habría sido más feliz.",
            "Başka bir bölüm seçseydi daha mutlu olurdu.",
          ],
          ["would have + التصريف الثالث.", "would have + participio.", "would have + üçüncü hâl."],
        ),
        q(
          "If you ___ to the {professor}, you would have understood.",
          "had listened",
          "listened",
          [
            "لو استمعت إلى الأستاذ لفهمت.",
            "Si hubieras escuchado al profesor, lo habrías entendido.",
            "Profesörü dinleseydin anlardın.",
          ],
          ["if + الماضي التام.", "if + pluscuamperfecto.", "if + miş'li geçmiş."],
        ),
        q(
          "We would have finished the {research} if we ___ more time.",
          "had had",
          "would have",
          [
            "لأنهينا البحث لو كان عندنا وقت أكثر.",
            "Habríamos terminado la investigación si hubiéramos tenido más tiempo.",
            "Daha çok vaktimiz olsaydı araştırmayı bitirirdik.",
          ],
          [
            "had had = الماضي التام لـ have.",
            "had had = pluscuamperfecto de have.",
            "had had = have'in miş'li geçmişi.",
          ],
        ),
      ],
    ),
    stop(
      "b2-06",
      [
        ex(
          "I [should have done] my {homework}.",
          "كان يجب أن أحلّ واجبي.",
          "Debería haber hecho los deberes.",
          "Ödevimi yapmalıydım.",
        ),
        ex(
          "You [shouldn't have] lost the {textbook}.",
          "ما كان يجب أن تضيّع الكتاب.",
          "No deberías haber perdido el libro de texto.",
          "Ders kitabını kaybetmemeliydin.",
        ),
      ],
      [
        q(
          "I should have ___ to my {mentor}.",
          "listened",
          "listen",
          [
            "كان عليّ أن أستمع إلى مرشدي.",
            "Debería haber escuchado a mi mentor.",
            "Akıl hocamı dinlemeliydim.",
          ],
          [
            "should have + التصريف الثالث.",
            "should have + participio.",
            "should have + üçüncü hâl.",
          ],
        ),
        q(
          "He ___ have skipped class. It was important.",
          "shouldn't",
          "mustn't",
          [
            "ما كان يجب أن يتغيّب عن الصف. كان مهماً.",
            "No debería haberse saltado la clase. Era importante.",
            "Dersi asmamalıydı. Önemliydi.",
          ],
          [
            "ندم على الماضي: shouldn't have.",
            "Arrepentimiento: shouldn't have.",
            "Geçmişe pişmanlık: shouldn't have.",
          ],
        ),
        q(
          "With more {discipline}, she should ___ done better.",
          "have",
          "has",
          [
            "بانضباط أكثر كان يجب أن تكون أفضل.",
            "Con más disciplina, debería haberlo hecho mejor.",
            "Daha disiplinli olsa daha iyi yapmalıydı.",
          ],
          ["should + have.", "should + have.", "should + have."],
        ),
      ],
    ),
  ],

  media: [
    stop(
      "b2-26",
      [
        ex(
          "The {journalist} asked [where I lived].",
          "سألني الصحفي أين أسكن.",
          "El periodista me preguntó dónde vivía.",
          "Gazeteci nerede yaşadığımı sordu.",
        ),
        ex(
          "She asked [if the {source} was reliable].",
          "سألت إن كان المصدر موثوقاً.",
          "Preguntó si la fuente era fiable.",
          "Kaynağın güvenilir olup olmadığını sordu.",
        ),
      ],
      [
        q(
          "They asked me what ___ .",
          "I thought",
          "did I think",
          ["سألوني ماذا أظن.", "Me preguntaron qué pensaba.", "Ne düşündüğümü sordular."],
          ["الترتيب العادي بلا did.", "Orden normal, sin did.", "Normal sıra, did yok."],
        ),
        q(
          "He asked ___ I had read the {article}.",
          "if",
          "did",
          [
            "سأل إن كنت قرأت المقال.",
            "Preguntó si había leído el artículo.",
            "Makaleyi okuyup okumadığımı sordu.",
          ],
          ["سؤال نعم/لا: if.", "Pregunta sí/no: if.", "Evet/hayır sorusu: if."],
        ),
        q(
          "The host asked when the {interview} ___ .",
          "would start",
          "would it start",
          [
            "سأل المقدّم متى ستبدأ المقابلة.",
            "El presentador preguntó cuándo empezaría la entrevista.",
            "Sunucu röportajın ne zaman başlayacağını sordu.",
          ],
          ["الفاعل قبل الفعل.", "Sujeto antes del verbo.", "Özne fiilden önce."],
        ),
      ],
    ),
    stop(
      "b2-38",
      [
        ex(
          "The {platform} [lets] users [post] videos.",
          "المنصة تسمح للمستخدمين بنشر الفيديو.",
          "La plataforma deja que los usuarios suban vídeos.",
          "Platform kullanıcıların video paylaşmasına izin veriyor.",
        ),
        ex(
          "The app [doesn't allow] you [to] {comment}.",
          "التطبيق لا يسمح لك بالتعليق.",
          "La app no te permite comentar.",
          "Uygulama yorum yapmana izin vermiyor.",
        ),
      ],
      [
        q(
          "The {influencer} made us ___ the whole ad.",
          "watch",
          "to watch",
          [
            "جعلنا المؤثر نشاهد الإعلان كاملاً.",
            "El influencer nos hizo ver todo el anuncio.",
            "Influencer bize tüm reklamı izletti.",
          ],
          [
            "make + شخص + فعل بلا to.",
            "make + persona + verbo sin to.",
            "make + kişi + to'suz fiil.",
          ],
        ),
        q(
          "They don't let ___ share the {content}.",
          "us",
          "we",
          [
            "لا يسمحون لنا بمشاركة المحتوى.",
            "No nos dejan compartir el contenido.",
            "İçeriği paylaşmamıza izin vermiyorlar.",
          ],
          ["بعد let المفعول: us.", "Tras let, objeto: us.", "let'ten sonra nesne: us."],
        ),
        q(
          "The site allows ___ to {subscribe} for free.",
          "you",
          "your",
          [
            "الموقع يسمح لك بالاشتراك مجاناً.",
            "El sitio te permite suscribirte gratis.",
            "Site ücretsiz abone olmana izin veriyor.",
          ],
          ["allow + شخص + to.", "allow + persona + to.", "allow + kişi + to."],
        ),
      ],
    ),
    stop(
      "b2-28",
      [
        ex(
          "The singer [denied starting] the {rumor}.",
          "أنكر المغني أنه بدأ الإشاعة.",
          "El cantante negó haber empezado el rumor.",
          "Şarkıcı söylentiyi başlattığını inkâr etti.",
        ),
        ex(
          "The {blog} [promised to] respect our {privacy}.",
          "وعدت المدونة باحترام خصوصيتنا.",
          "El blog prometió respetar nuestra privacidad.",
          "Blog gizliliğimize saygı göstereceğine söz verdi.",
        ),
      ],
      [
        q(
          "The editor admitted ___ a {bias}.",
          "having",
          "to have",
          [
            "اعترف المحرر بأن لديه انحيازاً.",
            "El editor admitió tener un sesgo.",
            "Editör taraflı olduğunu kabul etti.",
          ],
          ["admit + -ing.", "admit + -ing.", "admit + -ing."],
        ),
        q(
          "She refused ___ on the {podcast}.",
          "to speak",
          "speaking",
          [
            "رفضت أن تتكلم في البودكاست.",
            "Se negó a hablar en el pódcast.",
            "Podcast'te konuşmayı reddetti.",
          ],
          ["refuse + to.", "refuse + to.", "refuse + to."],
        ),
        q(
          "He suggested ___ the {coverage}.",
          "changing",
          "to change",
          [
            "اقترح تغيير التغطية.",
            "Sugirió cambiar la cobertura.",
            "Haberciliği değiştirmeyi önerdi.",
          ],
          ["suggest + -ing.", "suggest + -ing.", "suggest + -ing."],
        ),
      ],
    ),
  ],

  law: [
    stop(
      "b2-03",
      [
        ex(
          "The {witness} [had left] before the police came.",
          "كان الشاهد قد غادر قبل أن تأتي الشرطة.",
          "El testigo se había ido antes de que llegara la policía.",
          "Polis gelmeden önce tanık gitmişti.",
        ),
        ex(
          "The {jury} [had decided] by noon.",
          "كانت هيئة المحلفين قد قررت قبل الظهر.",
          "El jurado había decidido antes del mediodía.",
          "Jüri öğleden önce karar vermişti.",
        ),
      ],
      [
        q(
          "The {defendant} said he ___ never seen the gun.",
          "had",
          "has",
          [
            "قال المتهم إنه لم يرَ المسدس أبداً.",
            "El acusado dijo que nunca había visto el arma.",
            "Sanık silahı hiç görmediğini söyledi.",
          ],
          [
            "قبل حدث ماضٍ: had + التصريف الثالث.",
            "Antes de otro pasado: had + participio.",
            "Başka geçmişten önce: had + üçüncü hâl.",
          ],
        ),
        q(
          "When the {verdict} came, the {plaintiff} had already ___ .",
          "gone",
          "go",
          [
            "عندما صدر الحكم كان المدّعي قد ذهب.",
            "Cuando llegó el veredicto, el demandante ya se había ido.",
            "Karar çıktığında davacı çoktan gitmişti.",
          ],
          ["had + التصريف الثالث.", "had + participio.", "had + üçüncü hâl."],
        ),
        q(
          "They found {evidence} that he ___ lied.",
          "had",
          "has been",
          [
            "وجدوا دليلاً على أنه كذب.",
            "Encontraron pruebas de que había mentido.",
            "Yalan söylediğine dair kanıt buldular.",
          ],
          [
            "الكذب كان قبل: had lied.",
            "La mentira fue antes: had lied.",
            "Yalan önceydi: had lied.",
          ],
        ),
      ],
    ),
    stop(
      "b2-30",
      [
        ex(
          "He [must have signed] the {contract}.",
          "لا بد أنه وقّع العقد.",
          "Debe de haber firmado el contrato.",
          "Sözleşmeyi imzalamış olmalı.",
        ),
        ex(
          "She [can't have written] that {clause}.",
          "لا يمكن أن تكون هي من كتب ذلك البند.",
          "No puede haber escrito esa cláusula.",
          "O maddeyi o yazmış olamaz.",
        ),
      ],
      [
        q(
          "The {testimony} was wrong. He might ___ forgotten.",
          "have",
          "has",
          [
            "كانت الشهادة خاطئة. ربما نسي.",
            "El testimonio era erróneo. Puede que lo olvidara.",
            "İfade yanlıştı. Unutmuş olabilir.",
          ],
          ["might have + التصريف الثالث.", "might have + participio.", "might have + üçüncü hâl."],
        ),
        q(
          "They must have ___ an {appeal}.",
          "made",
          "make",
          [
            "لا بد أنهم قدّموا استئنافاً.",
            "Deben de haber presentado una apelación.",
            "İtiraz etmiş olmalılar.",
          ],
          ["must have + التصريف الثالث.", "must have + participio.", "must have + üçüncü hâl."],
        ),
        q(
          "He ___ have had a {warrant}. It was illegal.",
          "can't",
          "must",
          [
            "لا يمكن أن يكون معه أمر قضائي. كان ذلك غير قانوني.",
            "No pudo tener una orden. Era ilegal.",
            "Arama izni olamaz. Yasadışıydı.",
          ],
          [
            "متأكد أنه لم يحدث: can't have.",
            "Seguro de que no: can't have.",
            "Olmadığından eminiz: can't have.",
          ],
        ),
      ],
    ),
    stop(
      "b2-32",
      [
        ex(
          "You [are supposed to] stand when the {tribunal} enters.",
          "من المفترض أن تقف حين تدخل المحكمة.",
          "Se supone que debes ponerte de pie cuando entra el tribunal.",
          "Mahkeme girdiğinde ayağa kalkman gerekir.",
        ),
        ex(
          "We [are not allowed to] talk about the {settlement}.",
          "غير مسموح لنا بالحديث عن التسوية.",
          "No nos permiten hablar del acuerdo.",
          "Uzlaşma hakkında konuşmamıza izin yok.",
        ),
      ],
      [
        q(
          "Lawyers are supposed ___ follow the {statute}.",
          "to",
          "for",
          [
            "من المفترض أن يتبع المحامون القانون.",
            "Se supone que los abogados siguen la ley.",
            "Avukatların yasaya uyması gerekir.",
          ],
          ["be supposed to + فعل.", "be supposed to + verbo.", "be supposed to + fiil."],
        ),
        q(
          "Are we ___ to record the {arbitration}?",
          "allowed",
          "allow",
          [
            "هل مسموح لنا بتسجيل التحكيم؟",
            "¿Nos dejan grabar el arbitraje?",
            "Tahkimi kaydetmemize izin var mı?",
          ],
          ["be allowed to: allowed.", "be allowed to: allowed.", "be allowed to: allowed."],
        ),
        q(
          "He ___ supposed to enter a {plea} yesterday.",
          "was",
          "is",
          [
            "كان من المفترض أن يقدّم دفاعه أمس.",
            "Se suponía que tenía que declararse ayer.",
            "Dün savunmasını vermesi gerekiyordu.",
          ],
          ["أمس = الماضي: was.", "Ayer = pasado: was.", "Dün = geçmiş: was."],
        ),
      ],
    ),
  ],

  science: [
    stop(
      "b2-08",
      [
        ex(
          "We [have done] three {experiments} this week.",
          "أجرينا ثلاث تجارب هذا الأسبوع.",
          "Hemos hecho tres experimentos esta semana.",
          "Bu hafta üç deney yaptık.",
        ),
        ex(
          "She [has been working] in the {laboratory} all day.",
          "تعمل في المختبر طوال اليوم.",
          "Lleva todo el día trabajando en el laboratorio.",
          "Bütün gün laboratuvarda çalışıyor.",
        ),
      ],
      [
        q(
          "They have ___ testing the {theory} for ten years.",
          "been",
          "being",
          [
            "يختبرون النظرية منذ عشر سنوات.",
            "Llevan diez años probando la teoría.",
            "On yıldır teoriyi test ediyorlar.",
          ],
          ["have been + -ing.", "have been + -ing.", "have been + -ing."],
        ),
        q(
          "I have ___ two {observations} so far.",
          "written",
          "been writing",
          [
            "كتبت ملاحظتين حتى الآن.",
            "He escrito dos observaciones hasta ahora.",
            "Şimdiye kadar iki gözlem yazdım.",
          ],
          ["العدد والنتيجة: البسيط.", "Número/resultado: simple.", "Sayı ve sonuç: basit."],
        ),
        q(
          "He's tired. He has ___ studying {genes} all night.",
          "been",
          "being",
          [
            "هو متعب. كان يدرس الجينات طوال الليل.",
            "Está cansado. Ha estado estudiando genes toda la noche.",
            "Yorgun. Bütün gece genleri inceledi.",
          ],
          ["has been + -ing.", "has been + -ing.", "has been + -ing."],
        ),
      ],
    ),
    stop(
      "b2-29",
      [
        ex(
          "It [must be] a {virus}. Antibiotics don't work.",
          "لا بد أنه فيروس. المضادات الحيوية لا تنفع.",
          "Debe de ser un virus. Los antibióticos no funcionan.",
          "Virüs olmalı. Antibiyotikler işe yaramıyor.",
        ),
        ex(
          "The {data} [can't be] right. It's too high.",
          "لا يمكن أن تكون البيانات صحيحة. إنها مرتفعة جداً.",
          "Los datos no pueden estar bien. Son demasiado altos.",
          "Veriler doğru olamaz. Çok yüksek.",
        ),
      ],
      [
        q(
          "This {organism} ___ be very old. We're not sure.",
          "might",
          "must",
          [
            "قد يكون هذا الكائن قديماً جداً. لسنا متأكدين.",
            "Este organismo podría ser muy antiguo. No estamos seguros.",
            "Bu organizma çok eski olabilir. Emin değiliz.",
          ],
          ["غير متأكد: might.", "No seguro: might.", "Emin değil: might."],
        ),
        q(
          "The {reaction} smells bad. It ___ be dangerous.",
          "must",
          "can't",
          [
            "التفاعل رائحته سيئة. لا بد أنه خطير.",
            "La reacción huele mal. Debe de ser peligrosa.",
            "Tepkime kötü kokuyor. Tehlikeli olmalı.",
          ],
          ["متأكد أنه صحيح: must.", "Seguro de que sí: must.", "Eminiz: must."],
        ),
        q(
          "These {bacteria} can't ___ alive in fire.",
          "be",
          "being",
          [
            "لا يمكن أن تبقى هذه البكتيريا حية في النار.",
            "Estas bacterias no pueden estar vivas en el fuego.",
            "Bu bakteriler ateşte canlı olamaz.",
          ],
          ["modal + الفعل الأساسي.", "modal + verbo base.", "modal + yalın fiil."],
        ),
      ],
    ),
    stop(
      "b2-41",
      [
        ex(
          "[It is] {gravity} [that] keeps us on the ground.",
          "الجاذبية هي التي تبقينا على الأرض.",
          "Es la gravedad la que nos mantiene en el suelo.",
          "Bizi yerde tutan yerçekimidir.",
        ),
        ex(
          "[What] changes [is] the {velocity}.",
          "ما يتغيّر هو السرعة.",
          "Lo que cambia es la velocidad.",
          "Değişen şey hızdır.",
        ),
      ],
      [
        q(
          "It was Newton ___ explained {mass} and force.",
          "who",
          "which",
          [
            "نيوتن هو من شرح الكتلة والقوة.",
            "Fue Newton quien explicó la masa y la fuerza.",
            "Kütle ve kuvveti açıklayan Newton'du.",
          ],
          ["لشخص: It was … who.", "Para persona: It was … who.", "Kişi için: It was … who."],
        ),
        q(
          "___ we need is a smaller {particle}.",
          "What",
          "That",
          [
            "ما نحتاجه هو جسيم أصغر.",
            "Lo que necesitamos es una partícula más pequeña.",
            "İhtiyacımız olan daha küçük bir parçacık.",
          ],
          ["What … is للتأكيد.", "What … is para enfatizar.", "Vurgu için What … is."],
        ),
        q(
          "It is the {frequency} ___ changes the sound.",
          "that",
          "what",
          [
            "التردد هو الذي يغيّر الصوت.",
            "Es la frecuencia lo que cambia el sonido.",
            "Sesi değiştiren frekanstır.",
          ],
          ["It is … that.", "It is … that.", "It is … that."],
        ),
      ],
    ),
  ],

  "ideas-and-arguments": [
    stop(
      "b2-39",
      [
        ex(
          "[Despite] the {claim}, nothing changed.",
          "رغم الادعاء لم يتغيّر شيء.",
          "A pesar de la afirmación, nada cambió.",
          "İddiaya rağmen hiçbir şey değişmedi.",
        ),
        ex(
          "[Although] it was late, we kept talking.",
          "مع أن الوقت كان متأخراً، واصلنا الحديث.",
          "Aunque era tarde, seguimos hablando.",
          "Geç olmasına rağmen konuşmaya devam ettik.",
        ),
      ],
      [
        q(
          "___ the rain, the meeting went ahead.",
          "Despite",
          "Although",
          [
            "رغم المطر عُقد الاجتماع.",
            "A pesar de la lluvia, la reunión siguió.",
            "Yağmura rağmen toplantı yapıldı.",
          ],
          ["بعدها اسم: Despite.", "Seguido de nombre: Despite.", "Ardından isim: Despite."],
        ),
        q(
          "In spite of ___ tired, she finished the essay.",
          "being",
          "she was",
          [
            "رغم تعبها أنهت المقال.",
            "A pesar de estar cansada, terminó el ensayo.",
            "Yorgun olmasına rağmen makaleyi bitirdi.",
          ],
          ["بعد in spite of: -ing.", "Tras in spite of: -ing.", "in spite of'tan sonra -ing."],
        ),
        q(
          "___ they {assume} it's easy, it isn't.",
          "Although",
          "Despite",
          [
            "مع أنهم يفترضون أنه سهل، فهو ليس كذلك.",
            "Aunque suponen que es fácil, no lo es.",
            "Kolay olduğunu varsaysalar da değil.",
          ],
          ["بعدها جملة: Although.", "Seguido de frase: Although.", "Ardından cümle: Although."],
        ),
      ],
    ),
    stop(
      "b2-40",
      [
        ex(
          "The plan is cheap. [Moreover], it is fast.",
          "الخطة رخيصة. علاوة على ذلك فهي سريعة.",
          "El plan es barato. Además, es rápido.",
          "Plan ucuz. Üstelik hızlı.",
        ),
        ex(
          "The data was weak. [Therefore], we {conclude} nothing.",
          "كانت البيانات ضعيفة. لذلك لا نستنتج شيئاً.",
          "Los datos eran débiles. Por lo tanto, no concluimos nada.",
          "Veriler zayıftı. Bu yüzden bir sonuca varmıyoruz.",
        ),
      ],
      [
        q(
          "The idea is good. ___ , it is too expensive.",
          "However",
          "Therefore",
          [
            "الفكرة جيدة. لكنها مكلفة جداً.",
            "La idea es buena. Sin embargo, es demasiado cara.",
            "Fikir iyi. Ancak çok pahalı.",
          ],
          ["تعارض: However.", "Contraste: However.", "Zıtlık: However."],
        ),
        q(
          "Some see it as a risk, ___ others see a chance.",
          "whereas",
          "moreover",
          [
            "البعض يراها خطراً، في حين يراها آخرون فرصة.",
            "Algunos lo ven como un riesgo, mientras que otros ven una oportunidad.",
            "Bazıları risk görürken diğerleri fırsat görüyor.",
          ],
          [
            "تعارض داخل الجملة: whereas.",
            "Contraste en la frase: whereas.",
            "Cümle içi zıtlık: whereas.",
          ],
        ),
        q(
          "The {context} changed. ___ , we need a new {perspective}.",
          "Therefore",
          "However",
          [
            "تغيّر السياق. لذلك نحتاج منظوراً جديداً.",
            "El contexto cambió. Por lo tanto, necesitamos otra perspectiva.",
            "Bağlam değişti. Bu yüzden yeni bir bakış açısına ihtiyacımız var.",
          ],
          ["نتيجة: Therefore.", "Resultado: Therefore.", "Sonuç: Therefore."],
        ),
      ],
    ),
    stop(
      "b2-42",
      [
        ex(
          "[Never have I heard] such a {logical} answer.",
          "لم أسمع أبداً إجابة منطقية كهذه.",
          "Nunca he oído una respuesta tan lógica.",
          "Hiç bu kadar mantıklı bir cevap duymadım.",
        ),
        ex(
          "[Not only is it] {controversial}, but it's also wrong.",
          "ليس مثيراً للجدل فقط، بل خاطئ أيضاً.",
          "No solo es polémico, sino también incorrecto.",
          "Sadece tartışmalı değil, aynı zamanda yanlış.",
        ),
      ],
      [
        q(
          "Rarely ___ such a {valid} point.",
          "do we hear",
          "we hear",
          [
            "نادراً ما نسمع نقطة صحيحة كهذه.",
            "Pocas veces oímos un argumento tan válido.",
            "Nadiren böyle geçerli bir nokta duyarız.",
          ],
          [
            "بعد Rarely: الفعل المساعد قبل الفاعل.",
            "Tras Rarely: auxiliar antes del sujeto.",
            "Rarely'den sonra yardımcı fiil önce.",
          ],
        ),
        q(
          "Hardly ___ he {justify} his idea.",
          "could",
          "he could",
          [
            "بالكاد استطاع أن يبرّر فكرته.",
            "Apenas pudo justificar su idea.",
            "Fikrini neredeyse hiç savunamadı.",
          ],
          ["Hardly + could + الفاعل.", "Hardly + could + sujeto.", "Hardly + could + özne."],
        ),
        q(
          "Never ___ they {reject} a plan so fast.",
          "had",
          "they had",
          [
            "لم يرفضوا خطة بهذه السرعة من قبل.",
            "Nunca habían rechazado un plan tan rápido.",
            "Hiç bir planı bu kadar hızlı reddetmemişlerdi.",
          ],
          ["Never + had + الفاعل.", "Never + had + sujeto.", "Never + had + özne."],
        ),
      ],
    ),
  ],

  "change-and-results": [
    stop(
      "b2-16",
      [
        ex(
          "[If] we [had taken] the {risk}, we [would be] rich now.",
          "لو خاطرنا لكنا أغنياء الآن.",
          "Si hubiéramos corrido el riesgo, ahora seríamos ricos.",
          "Riski alsaydık şimdi zengin olurduk.",
        ),
        ex(
          "[If] she [had seen] the {opportunity}, she [would be] the boss today.",
          "لو رأت الفرصة لكانت المديرة اليوم.",
          "Si hubiera visto la oportunidad, hoy sería la jefa.",
          "Fırsatı görseydi bugün patron o olurdu.",
        ),
      ],
      [
        q(
          "If I had studied harder, I ___ a better job now.",
          "would have",
          "would have had",
          [
            "لو درست بجد أكثر لكانت عندي وظيفة أفضل الآن.",
            "Si hubiera estudiado más, ahora tendría un trabajo mejor.",
            "Daha çok çalışsaydım şimdi daha iyi bir işim olurdu.",
          ],
          [
            "النتيجة الآن: would + فعل.",
            "Resultado ahora: would + verbo.",
            "Şimdiki sonuç: would + fiil.",
          ],
        ),
        q(
          "If they ___ the {challenge}, they would be in the final.",
          "had accepted",
          "accepted",
          [
            "لو قبلوا التحدي لكانوا في النهائي.",
            "Si hubieran aceptado el reto, estarían en la final.",
            "Meydan okumayı kabul etselerdi finalde olurlardı.",
          ],
          [
            "الماضي: if + had + التصريف الثالث.",
            "Pasado: if + had + participio.",
            "Geçmiş: if + had + üçüncü hâl.",
          ],
        ),
        q(
          "We wouldn't ___ this {problem} if we had listened.",
          "have",
          "had",
          [
            "ما كانت عندنا هذه المشكلة لو استمعنا.",
            "No tendríamos este problema si hubiéramos escuchado.",
            "Dinleseydik bu sorunumuz olmazdı.",
          ],
          [
            "الآن: wouldn't + فعل أساسي.",
            "Ahora: wouldn't + verbo base.",
            "Şimdi: wouldn't + yalın fiil.",
          ],
        ),
      ],
    ),
    stop(
      "b2-07",
      [
        ex(
          "We should [avoid making] the same mistake.",
          "يجب أن نتجنب تكرار الخطأ نفسه.",
          "Deberíamos evitar cometer el mismo error.",
          "Aynı hatayı yapmaktan kaçınmalıyız.",
        ),
        ex(
          "They [kept trying] until the {outcome} changed.",
          "واصلوا المحاولة حتى تغيّرت النتيجة.",
          "Siguieron intentándolo hasta que cambió el resultado.",
          "Sonuç değişene kadar denemeye devam ettiler.",
        ),
      ],
      [
        q(
          "I enjoy ___ new {patterns} in the data.",
          "finding",
          "to find",
          [
            "أستمتع باكتشاف أنماط جديدة في البيانات.",
            "Disfruto encontrando nuevos patrones en los datos.",
            "Verilerde yeni örüntüler bulmaktan keyif alıyorum.",
          ],
          ["enjoy + -ing.", "enjoy + -ing.", "enjoy + -ing."],
        ),
        q(
          "She suggested ___ the plan to {prevent} delays.",
          "changing",
          "to change",
          [
            "اقترحت تغيير الخطة لمنع التأخير.",
            "Sugirió cambiar el plan para evitar retrasos.",
            "Gecikmeleri önlemek için planı değiştirmeyi önerdi.",
          ],
          ["suggest + -ing.", "suggest + -ing.", "suggest + -ing."],
        ),
        q(
          "Do you mind ___ to the project?",
          "contributing",
          "to contribute",
          [
            "هل تمانع أن تساهم في المشروع؟",
            "¿Te importa contribuir al proyecto?",
            "Projeye katkıda bulunur musun?",
          ],
          ["mind + -ing.", "mind + -ing.", "mind + -ing."],
        ),
      ],
    ),
    stop(
      "b2-14",
      [
        ex(
          "We [are used to] {rapid} change.",
          "نحن معتادون على التغيير السريع.",
          "Estamos acostumbrados al cambio rápido.",
          "Hızlı değişime alışkınız.",
        ),
        ex(
          "It took time to [get used to] the {temporary} office.",
          "استغرق الأمر وقتاً لنعتاد على المكتب المؤقت.",
          "Nos costó acostumbrarnos a la oficina provisional.",
          "Geçici ofise alışmak zaman aldı.",
        ),
      ],
      [
        q(
          "I'm used to ___ early.",
          "working",
          "work",
          [
            "أنا معتاد على العمل مبكراً.",
            "Estoy acostumbrado a trabajar temprano.",
            "Erken çalışmaya alışkınım.",
          ],
          ["be used to + -ing.", "be used to + -ing.", "be used to + -ing."],
        ),
        q(
          "They are getting used ___ the {gradual} {decline}.",
          "to",
          "for",
          [
            "هم يعتادون على التراجع التدريجي.",
            "Se están acostumbrando al declive gradual.",
            "Yavaş düşüşe alışıyorlar.",
          ],
          ["get used to.", "get used to.", "get used to."],
        ),
        q(
          "She'll never get used to ___ in a big city.",
          "living",
          "live",
          [
            "لن تعتاد أبداً على العيش في مدينة كبيرة.",
            "Nunca se acostumbrará a vivir en una gran ciudad.",
            "Büyük şehirde yaşamaya asla alışamayacak.",
          ],
          ["بعد get used to: -ing.", "Tras get used to: -ing.", "get used to'dan sonra -ing."],
        ),
      ],
    ),
  ],
};
