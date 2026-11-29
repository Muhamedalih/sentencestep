/**
 * Curated target vocabulary for the redesigned short-format Stories catalog
 * (story-79 through story-198) — 2-3 words per lesson, authored directly
 * alongside the lessons themselves rather than algorithmically derived (see
 * applyCuratedStoryVocabulary in story-vocabulary.ts for how this plugs
 * into the normal buildStoryVocabulary path). Every `en` value is a literal
 * word that appears in that lesson's own sentences (verified against the
 * live content); `ar` is a short dictionary-style gloss, not pulled
 * verbatim from any one sentence's inflected form; `es` and `tr` are the
 * same sense in Spanish and Turkish (dictionary form: infinitive for verbs),
 * so the words screen and the word quiz speak every support language.
 */
export const STORY_TARGET_VOCABULARY: Record<
  string,
  { en: string; ar: string; es: string; tr: string }[]
> = {
  // Level 1 — Gentle Beginnings, batch 1
  "story-79": [
    { en: "balloon", ar: "بالون", es: "globo", tr: "balon" },
    { en: "fly", ar: "يطير", es: "volar", tr: "uçmak" },
  ],
  "story-80": [
    { en: "phone", ar: "هاتف", es: "teléfono", tr: "telefon" },
    { en: "drops", ar: "يسقط", es: "caer", tr: "düşmek" },
  ],
  "story-81": [
    { en: "rain", ar: "مطر", es: "lluvia", tr: "yağmur" },
    { en: "wait", ar: "ينتظر", es: "esperar", tr: "beklemek" },
  ],
  "story-82": [
    { en: "fall", ar: "يسقط", es: "caer", tr: "düşmek" },
    { en: "try", ar: "يحاول", es: "intentar", tr: "denemek" },
  ],
  "story-83": [
    { en: "dog", ar: "كلب", es: "perro", tr: "köpek" },
    { en: "run", ar: "يركض", es: "correr", tr: "koşmak" },
    { en: "gate", ar: "بوابة", es: "portón", tr: "bahçe kapısı" },
  ],
  "story-84": [
    { en: "cake", ar: "كيكة", es: "pastel", tr: "pasta" },
    { en: "bake", ar: "يخبز", es: "hornear", tr: "fırında pişirmek" },
    { en: "leaning", ar: "مائل", es: "inclinado", tr: "eğik" },
  ],
  "story-85": [
    { en: "umbrella", ar: "مظلة", es: "paraguas", tr: "şemsiye" },
    { en: "breaks", ar: "ينكسر", es: "romperse", tr: "kırılmak" },
    { en: "wind", ar: "ريح", es: "viento", tr: "rüzgâr" },
  ],
  "story-86": [
    { en: "star", ar: "نجمة", es: "estrella", tr: "yıldız" },
    { en: "wish", ar: "يتمنى", es: "desear", tr: "dilemek" },
    { en: "bike", ar: "دراجة", es: "bicicleta", tr: "bisiklet" },
  ],
  "story-87": [
    { en: "snow", ar: "ثلج", es: "nieve", tr: "kar" },
    { en: "build", ar: "يبني", es: "construir", tr: "inşa etmek" },
    { en: "snowman", ar: "رجل ثلج", es: "muñeco de nieve", tr: "kardan adam" },
  ],
  "story-88": [
    { en: "fish", ar: "سمكة", es: "pez", tr: "balık" },
    { en: "catch", ar: "يصطاد", es: "pescar", tr: "avlamak" },
  ],
  "story-89": [
    { en: "light", ar: "ضوء", es: "luz", tr: "ışık" },
    { en: "dark", ar: "ظلام", es: "oscuridad", tr: "karanlık" },
  ],
  "story-90": [
    { en: "plant", ar: "نبتة", es: "planta", tr: "bitki" },
    { en: "grows", ar: "ينمو", es: "crecer", tr: "büyümek" },
    { en: "watering", ar: "يسقي", es: "regar", tr: "sulamak" },
  ],
  "story-91": [
    { en: "shoe", ar: "حذاء", es: "zapato", tr: "ayakkabı" },
    { en: "lose", ar: "يفقد", es: "perder", tr: "kaybetmek" },
  ],
  "story-92": [
    { en: "song", ar: "أغنية", es: "canción", tr: "şarkı" },
    { en: "sing", ar: "يغني", es: "cantar", tr: "şarkı söylemek" },
  ],
  "story-93": [
    { en: "box", ar: "صندوق", es: "caja", tr: "kutu" },
    { en: "open", ar: "يفتح", es: "abrir", tr: "açmak" },
  ],
  "story-94": [
    { en: "cookie", ar: "كوكيز", es: "galleta", tr: "kurabiye" },
    { en: "half", ar: "نصف", es: "mitad", tr: "yarım" },
  ],
  "story-95": [
    { en: "race", ar: "سباق", es: "carrera", tr: "yarış" },
    { en: "win", ar: "يفوز", es: "ganar", tr: "kazanmak" },
    { en: "second", ar: "ثاني", es: "segundo", tr: "ikinci" },
  ],
  "story-96": [
    { en: "nap", ar: "قيلولة", es: "siesta", tr: "şekerleme" },
    { en: "snore", ar: "يشخر", es: "roncar", tr: "horlamak" },
  ],
  "story-97": [
    { en: "kite", ar: "طائرة ورقية", es: "cometa", tr: "uçurtma" },
    { en: "wind", ar: "ريح", es: "viento", tr: "rüzgâr" },
    { en: "wait", ar: "ينتظر", es: "esperar", tr: "beklemek" },
  ],
  "story-98": [
    { en: "spider", ar: "عنكبوت", es: "araña", tr: "örümcek" },
    { en: "scream", ar: "يصرخ", es: "gritar", tr: "çığlık atmak" },
  ],
  // Level 2 — New Chapters, batch 1
  "story-99": [
    { en: "key", ar: "مفتاح", es: "llave", tr: "anahtar" },
    { en: "searching", ar: "يبحث", es: "buscar", tr: "aramak" },
    { en: "lose", ar: "يفقد", es: "perder", tr: "kaybetmek" },
  ],
  "story-100": [
    { en: "forget", ar: "ينسى", es: "olvidar", tr: "unutmak" },
    { en: "pretend", ar: "يتظاهر", es: "fingir", tr: "numara yapmak" },
  ],
  "story-101": [
    { en: "miss", ar: "يفتقد", es: "extrañar", tr: "özlemek" },
    { en: "used", ar: "اعتاد", es: "acostumbrar", tr: "alışkın olmak" },
    { en: "seat", ar: "مقعد", es: "asiento", tr: "koltuk" },
  ],
  "story-102": [
    { en: "give", ar: "يستسلم", es: "rendirse", tr: "pes etmek" },
    { en: "worth", ar: "يستحق", es: "valer la pena", tr: "değmek" },
  ],
  "story-103": [
    { en: "apply", ar: "يتقدم", es: "solicitar", tr: "başvurmak" },
    { en: "reject", ar: "يرفض", es: "rechazar", tr: "reddetmek" },
  ],
  "story-104": [
    { en: "argue", ar: "يتجادل", es: "discutir", tr: "tartışmak" },
    { en: "apologize", ar: "يعتذر", es: "disculparse", tr: "özür dilemek" },
    { en: "remote", ar: "جهاز التحكم", es: "control remoto", tr: "kumanda" },
  ],
  "story-105": [
    { en: "borrow", ar: "يستعير", es: "pedir prestado", tr: "ödünç almak" },
    { en: "return", ar: "يعيد", es: "devolver", tr: "geri vermek" },
  ],
  "story-106": [
    { en: "nervous", ar: "متوتر", es: "nervioso", tr: "gergin" },
    { en: "perform", ar: "يؤدي", es: "actuar", tr: "sahne almak" },
  ],
  "story-107": [
    { en: "save", ar: "يدخر", es: "ahorrar", tr: "biriktirmek" },
    { en: "spend", ar: "ينفق", es: "gastar", tr: "harcamak" },
    { en: "trip", ar: "رحلة", es: "viaje", tr: "gezi" },
  ],
  "story-108": [
    { en: "late", ar: "متأخر", es: "tarde", tr: "geç" },
    { en: "rush", ar: "يهرع", es: "apresurarse", tr: "acele etmek" },
  ],
  "story-109": [
    { en: "breaks", ar: "ينكسر", es: "romperse", tr: "kırılmak" },
    { en: "fix", ar: "يصلح", es: "arreglar", tr: "tamir etmek" },
    { en: "vase", ar: "مزهرية", es: "jarrón", tr: "vazo" },
  ],
  "story-110": [
    { en: "convince", ar: "يقنع", es: "convencer", tr: "ikna etmek" },
    { en: "agree", ar: "يوافق", es: "estar de acuerdo", tr: "razı olmak" },
    { en: "place", ar: "مكان", es: "lugar", tr: "yer" },
  ],
  "story-111": [
    { en: "lie", ar: "يكذب", es: "mentir", tr: "yalan söylemek" },
    { en: "confess", ar: "يعترف", es: "confesar", tr: "itiraf etmek" },
    { en: "small", ar: "صغير", es: "pequeño", tr: "küçük" },
  ],
  "story-112": [
    { en: "compete", ar: "يتنافس", es: "competir", tr: "rekabet etmek" },
    { en: "tie", ar: "يتعادل", es: "empatar", tr: "berabere kalmak" },
    { en: "score", ar: "نتيجة", es: "marcador", tr: "skor" },
  ],
  "story-113": [
    { en: "move", ar: "ينتقل", es: "mudarse", tr: "taşınmak" },
    { en: "adjust", ar: "يتأقلم", es: "adaptarse", tr: "uyum sağlamak" },
    { en: "city", ar: "مدينة", es: "ciudad", tr: "şehir" },
  ],
  "story-114": [
    { en: "surprise", ar: "مفاجأة", es: "sorpresa", tr: "sürpriz" },
    { en: "react", ar: "يتصرف", es: "reaccionar", tr: "tepki vermek" },
  ],
  "story-115": [
    { en: "complain", ar: "يتذمر", es: "quejarse", tr: "şikâyet etmek" },
    { en: "appreciate", ar: "يقدّر", es: "valorar", tr: "takdir etmek" },
  ],
  "story-116": [
    { en: "interrupt", ar: "يقاطع", es: "interrumpir", tr: "sözünü kesmek" },
    { en: "listen", ar: "يستمع", es: "escuchar", tr: "dinlemek" },
  ],
  "story-117": [
    { en: "doubt", ar: "يشك", es: "dudar", tr: "şüphe etmek" },
    { en: "prove", ar: "يثبت", es: "demostrar", tr: "kanıtlamak" },
  ],
  "story-118": [
    { en: "gossip", ar: "نميمة", es: "chisme", tr: "dedikodu" },
    { en: "regret", ar: "يندم", es: "arrepentirse", tr: "pişman olmak" },
  ],
  // Level 3 — Everyday Adventures, batch 1
  "story-119": [
    { en: "overthink", ar: "يفرط بالتفكير", es: "pensar demasiado", tr: "fazla düşünmek" },
    { en: "assume", ar: "يفترض", es: "suponer", tr: "varsaymak" },
  ],
  "story-120": [
    { en: "nostalgic", ar: "حنين", es: "nostálgico", tr: "nostaljik" },
    { en: "go", ar: "التخلي", es: "soltar", tr: "bırakmak" },
  ],
  "story-121": [
    { en: "burnout", ar: "إرهاق تام", es: "agotamiento", tr: "tükenmişlik" },
    { en: "unplug", ar: "ينقطع عن الإنترنت", es: "desconectarse", tr: "bağlantıyı kesmek" },
  ],
  "story-122": [
    { en: "impulsive", ar: "متهور", es: "impulsivo", tr: "dürtüsel" },
    { en: "regret", ar: "ندم", es: "arrepentimiento", tr: "pişmanlık" },
    { en: "purchase", ar: "شراء", es: "compra", tr: "satın alma" },
  ],
  "story-123": [
    { en: "estranged", ar: "متقاطع", es: "distanciado", tr: "küs" },
    { en: "reconcile", ar: "يتصالح", es: "reconciliarse", tr: "barışmak" },
  ],
  "story-124": [
    { en: "procrastinate", ar: "يسوّف", es: "postergar", tr: "işi ağırdan almak" },
    { en: "deadline", ar: "الموعد النهائي", es: "fecha límite", tr: "son teslim tarihi" },
  ],
  "story-125": [
    { en: "underestimates", ar: "يستهين", es: "subestimar", tr: "hafife almak" },
    { en: "quietly", ar: "بهدوء", es: "en silencio", tr: "sessizce" },
  ],
  "story-126": [
    { en: "heartbroken", ar: "قلب محطم", es: "con el corazón roto", tr: "kalbi kırık" },
    { en: "moved", ar: "تجاوز الأمر", es: "pasar página", tr: "geride bırakmak" },
  ],
  "story-127": [
    { en: "skeptical", ar: "متشكك", es: "escéptico", tr: "şüpheci" },
    { en: "convinced", ar: "مقتنع", es: "convencido", tr: "ikna olmuş" },
  ],
  "story-128": [
    { en: "exhausted", ar: "منهك", es: "agotado", tr: "bitkin" },
    { en: "persevere", ar: "يثابر", es: "perseverar", tr: "azmetmek" },
  ],
  "story-129": [
    { en: "jealous", ar: "غيور", es: "celoso", tr: "kıskanç" },
    { en: "admit", ar: "يعترف", es: "admitir", tr: "kabul etmek" },
  ],
  "story-130": [
    { en: "homesick", ar: "حنين للوطن", es: "nostalgia del hogar", tr: "sıla hasreti" },
    { en: "adapt", ar: "يتأقلم", es: "adaptarse", tr: "uyum sağlamak" },
  ],
  "story-131": [
    { en: "resented", ar: "استاء", es: "guardar rencor", tr: "kin beslemek" },
    { en: "forgive", ar: "يسامح", es: "perdonar", tr: "affetmek" },
  ],
  "story-132": [
    { en: "insecure", ar: "غير واثق", es: "inseguro", tr: "güvensiz" },
    { en: "confident", ar: "واثق", es: "seguro de sí mismo", tr: "kendinden emin" },
  ],
  "story-133": [
    { en: "betrayed", ar: "خيانة", es: "traición", tr: "ihanet" },
    { en: "trust", ar: "ثقة", es: "confianza", tr: "güven" },
  ],
  "story-134": [
    { en: "spontaneous", ar: "عفوي", es: "espontáneo", tr: "spontane" },
    { en: "adventure", ar: "مغامرة", es: "aventura", tr: "macera" },
  ],
  "story-135": [
    { en: "grieve", ar: "يحزن", es: "estar de luto", tr: "yas tutmak" },
    { en: "heal", ar: "يشفى", es: "sanar", tr: "iyileşmek" },
    { en: "spot", ar: "مكان", es: "lugar", tr: "yer" },
  ],
  "story-136": [
    { en: "overwhelmed", ar: "مرهق", es: "abrumado", tr: "bunalmış" },
    { en: "prioritize", ar: "يرتب الأولويات", es: "priorizar", tr: "öncelik vermek" },
  ],
  "story-137": [
    { en: "cynical", ar: "متشكك", es: "cínico", tr: "kinik" },
    { en: "inspired", ar: "ملهم", es: "inspirado", tr: "ilham almış" },
    { en: "chapter", ar: "فصل", es: "capítulo", tr: "bölüm" },
  ],
  "story-138": [
    { en: "reckless", ar: "متهور", es: "imprudente", tr: "pervasız" },
    { en: "responsible", ar: "مسؤول", es: "responsable", tr: "sorumlu" },
  ],
  // Level 1 — Gentle Beginnings, batch 2
  "story-139": [
    { en: "melts", ar: "يذوب", es: "derretirse", tr: "erimek" },
    { en: "drip", ar: "يقطر", es: "gotear", tr: "damlamak" },
    { en: "lick", ar: "يلعق", es: "lamer", tr: "yalamak" },
  ],
  "story-140": [
    { en: "bird", ar: "طائر", es: "pájaro", tr: "kuş" },
    { en: "sing", ar: "يغني", es: "cantar", tr: "şarkı söylemek" },
    { en: "window", ar: "نافذة", es: "ventana", tr: "pencere" },
  ],
  "story-141": [
    { en: "bubble", ar: "فقاعة", es: "burbuja", tr: "baloncuk" },
    { en: "pops", ar: "تنفجر", es: "reventar", tr: "patlamak" },
    { en: "blow", ar: "ينفخ", es: "soplar", tr: "üflemek" },
  ],
  "story-142": [
    { en: "puddle", ar: "بركة ماء", es: "charco", tr: "su birikintisi" },
    { en: "jump", ar: "يقفز", es: "saltar", tr: "zıplamak" },
  ],
  "story-143": [
    { en: "candles", ar: "شموع", es: "velas", tr: "mumlar" },
    { en: "blow", ar: "ينفخ", es: "soplar", tr: "üflemek" },
  ],
  "story-144": [
    { en: "sandcastle", ar: "قلعة رملية", es: "castillo de arena", tr: "kumdan kale" },
    { en: "wave", ar: "موجة", es: "ola", tr: "dalga" },
    { en: "build", ar: "يبني", es: "construir", tr: "inşa etmek" },
  ],
  "story-145": [
    { en: "leaf", ar: "ورقة شجر", es: "hoja", tr: "yaprak" },
    { en: "catch", ar: "يمسك", es: "atrapar", tr: "yakalamak" },
  ],
  "story-146": [
    { en: "fireflies", ar: "يراعات", es: "luciérnagas", tr: "ateş böcekleri" },
    { en: "jar", ar: "جرة", es: "frasco", tr: "kavanoz" },
    { en: "glows", ar: "يتوهج", es: "brillar", tr: "parlamak" },
  ],
  "story-147": [
    { en: "sock", ar: "جورب", es: "calcetín", tr: "çorap" },
    { en: "disappears", ar: "يختفي", es: "desaparecer", tr: "kaybolmak" },
    { en: "single", ar: "واحد", es: "único", tr: "tek" },
  ],
  "story-148": [
    { en: "alarm", ar: "منبه", es: "despertador", tr: "çalar saat" },
    { en: "snooze", ar: "غفوة", es: "dormitar", tr: "uyuklamak" },
    { en: "rings", ar: "يرن", es: "sonar", tr: "çalmak" },
  ],
  "story-149": [
    { en: "puzzle", ar: "أحجية", es: "rompecabezas", tr: "yapboz" },
    { en: "piece", ar: "قطعة", es: "pieza", tr: "parça" },
  ],
  "story-150": [
    { en: "paint", ar: "طلاء", es: "pintura", tr: "boya" },
    { en: "spill", ar: "ينسكب", es: "derramarse", tr: "dökülmek" },
  ],
  "story-151": [
    { en: "swing", ar: "أرجوحة", es: "columpio", tr: "salıncak" },
    { en: "push", ar: "يدفع", es: "empujar", tr: "itmek" },
    { en: "higher", ar: "أعلى", es: "más alto", tr: "daha yüksek" },
  ],
  "story-152": [
    { en: "hiccups", ar: "فواق", es: "hipo", tr: "hıçkırık" },
    { en: "scare", ar: "يخيف", es: "asustar", tr: "korkutmak" },
  ],
  "story-153": [
    { en: "lemonade", ar: "عصير ليمون", es: "limonada", tr: "limonata" },
    { en: "customers", ar: "زبائن", es: "clientes", tr: "müşteriler" },
    { en: "stand", ar: "كشك", es: "puesto", tr: "tezgâh" },
  ],
  "story-154": [
    { en: "flashlight", ar: "مصباح يدوي", es: "linterna", tr: "el feneri" },
    { en: "battery", ar: "بطارية", es: "pila", tr: "pil" },
    { en: "dark", ar: "مظلم", es: "oscuro", tr: "karanlık" },
  ],
  "story-155": [
    { en: "mirror", ar: "مرآة", es: "espejo", tr: "ayna" },
    { en: "cracks", ar: "يتصدع", es: "agrietarse", tr: "çatlamak" },
  ],
  "story-156": [
    { en: "turtle", ar: "سلحفاة", es: "tortuga", tr: "kaplumbağa" },
    { en: "races", ar: "يتسابق", es: "echar una carrera", tr: "yarışmak" },
    { en: "rabbit", ar: "أرنب", es: "conejo", tr: "tavşan" },
  ],
  "story-157": [
    { en: "whistle", ar: "صفير", es: "silbido", tr: "ıslık" },
    { en: "practice", ar: "يتدرب", es: "practicar", tr: "pratik yapmak" },
  ],
  "story-158": [
    { en: "balloon", ar: "بالون", es: "globo", tr: "balon" },
    { en: "throw", ar: "يرمي", es: "lanzar", tr: "atmak" },
    { en: "water", ar: "ماء", es: "agua", tr: "su" },
  ],
  // Level 2 — New Chapters, batch 2
  "story-159": [
    { en: "trip", ar: "يتعثر", es: "tropezar", tr: "tökezlemek" },
    { en: "laughing", ar: "يضحك", es: "reír", tr: "gülmek" },
  ],
  "story-160": [
    { en: "promoted", ar: "ترقية", es: "ascenso", tr: "terfi" },
    { en: "celebrate", ar: "يحتفل", es: "celebrar", tr: "kutlamak" },
  ],
  "story-161": [
    { en: "chores", ar: "مهام منزلية", es: "tareas de la casa", tr: "ev işleri" },
    { en: "negotiate", ar: "يتفاوض", es: "negociar", tr: "pazarlık etmek" },
    { en: "wheel", ar: "عجلة", es: "rueda", tr: "çark" },
  ],
  "story-162": [
    { en: "distracts", ar: "يشتت", es: "distraer", tr: "dikkatini dağıtmak" },
    { en: "focus", ar: "يركز", es: "concentrarse", tr: "odaklanmak" },
    { en: "drawer", ar: "درج", es: "cajón", tr: "çekmece" },
  ],
  "story-163": [
    { en: "exaggerate", ar: "يبالغ", es: "exagerar", tr: "abartmak" },
    { en: "admit", ar: "يعترف", es: "admitir", tr: "kabul etmek" },
    { en: "fish", ar: "سمكة", es: "pez", tr: "balık" },
  ],
  "story-164": [
    { en: "volunteer", ar: "يتطوع", es: "ofrecerse", tr: "gönüllü olmak" },
    { en: "regret", ar: "يندم", es: "arrepentirse", tr: "pişman olmak" },
    { en: "party", ar: "حفلة", es: "fiesta", tr: "parti" },
  ],
  "story-165": [
    { en: "criticize", ar: "ينتقد", es: "criticar", tr: "eleştirmek" },
    { en: "defend", ar: "يدافع", es: "defender", tr: "savunmak" },
    { en: "business", ar: "عمل", es: "negocio", tr: "iş" },
  ],
  "story-166": [
    { en: "panic", ar: "ذعر", es: "pánico", tr: "panik" },
    { en: "calm", ar: "يهدأ", es: "calmarse", tr: "sakinleşmek" },
  ],
  "story-167": [
    { en: "compare", ar: "يقارن", es: "comparar", tr: "karşılaştırmak" },
    { en: "scroll", ar: "يمرر", es: "deslizar la pantalla", tr: "ekranı kaydırmak" },
    { en: "boring", ar: "ممل", es: "aburrido", tr: "sıkıcı" },
  ],
  "story-168": [
    { en: "blame", ar: "يلوم", es: "culpar", tr: "suçlamak" },
    { en: "guilt", ar: "ذنب", es: "culpa", tr: "suçluluk" },
  ],
  "story-169": [
    { en: "hesitate", ar: "يتردد", es: "vacilar", tr: "tereddüt etmek" },
    { en: "commit", ar: "يلتزم", es: "comprometerse", tr: "bağlı kalmak" },
    { en: "class", ar: "صف", es: "clase", tr: "ders" },
  ],
  "story-170": [
    { en: "mock", ar: "يسخر", es: "burlarse", tr: "alay etmek" },
    { en: "apologize", ar: "يعتذر", es: "disculparse", tr: "özür dilemek" },
  ],
  "story-171": [
    { en: "postpone", ar: "يؤجل", es: "aplazar", tr: "ertelemek" },
    { en: "dentist", ar: "طبيب أسنان", es: "dentista", tr: "diş hekimi" },
  ],
  "story-172": [
    { en: "assume", ar: "يفترض", es: "suponer", tr: "varsaymak" },
    { en: "correct", ar: "يصحح", es: "corregir", tr: "düzeltmek" },
    { en: "mistake", ar: "خطأ", es: "error", tr: "hata" },
  ],
  "story-173": [
    { en: "flirt", ar: "يغازل", es: "coquetear", tr: "flört etmek" },
    { en: "awkward", ar: "محرج", es: "incómodo", tr: "tuhaf" },
  ],
  "story-174": [
    { en: "warns", ar: "يحذر", es: "advertir", tr: "uyarmak" },
    { en: "ignore", ar: "يتجاهل", es: "ignorar", tr: "görmezden gelmek" },
    { en: "shortcut", ar: "اختصار", es: "atajo", tr: "kestirme" },
  ],
  "story-175": [
    { en: "reward", ar: "يكافئ", es: "recompensar", tr: "ödüllendirmek" },
    { en: "earn", ar: "يكسب", es: "ganarse", tr: "hak etmek" },
    { en: "dessert", ar: "حلوى", es: "postre", tr: "tatlı" },
  ],
  "story-176": [
    { en: "whisper", ar: "يهمس", es: "susurrar", tr: "fısıldamak" },
    { en: "overhears", ar: "يسترق السمع", es: "oír por casualidad", tr: "kulak misafiri olmak" },
    { en: "secret", ar: "سر", es: "secreto", tr: "sır" },
  ],
  "story-177": [
    { en: "rehearse", ar: "يتدرب", es: "ensayar", tr: "prova yapmak" },
    { en: "blank", ar: "فارغ", es: "en blanco", tr: "boş" },
    { en: "speech", ar: "خطاب", es: "discurso", tr: "konuşma" },
  ],
  "story-178": [
    { en: "rumor", ar: "شائعة", es: "rumor", tr: "söylenti" },
    { en: "trust", ar: "يثق", es: "confiar", tr: "güvenmek" },
  ],
  // Level 3 — Everyday Adventures, batch 2
  "story-179": [
    { en: "sabotage", ar: "تخريب ذاتي", es: "autosabotaje", tr: "kendini sabote etme" },
    { en: "breakthrough", ar: "اختراق", es: "gran avance", tr: "atılım" },
  ],
  "story-180": [
    { en: "complacent", ar: "راضٍ عن ذاته بإفراط", es: "conformista", tr: "rehavete kapılmış" },
    { en: "reignites", ar: "يشعل من جديد", es: "reavivar", tr: "yeniden alevlendirmek" },
    { en: "comfortable", ar: "مرتاح", es: "cómodo", tr: "rahat" },
  ],
  "story-181": [
    { en: "vulnerable", ar: "منكشف عاطفياً", es: "vulnerable", tr: "savunmasız" },
    { en: "wall", ar: "جدار", es: "muro", tr: "duvar" },
  ],
  "story-182": [
    { en: "validation", ar: "تقدير الآخرين", es: "aprobación ajena", tr: "onaylanma" },
    { en: "worth", ar: "قيمة", es: "valor", tr: "değer" },
    { en: "silence", ar: "صمت", es: "silencio", tr: "sessizlik" },
  ],
  "story-183": [
    { en: "numb", ar: "مخدر المشاعر", es: "insensible", tr: "hissizleşmiş" },
    { en: "feeling", ar: "الشعور", es: "sentimiento", tr: "duygu" },
  ],
  "story-184": [
    { en: "sacrificed", ar: "ضحّى", es: "sacrificarse", tr: "fedakârlık etmek" },
    { en: "worthwhile", ar: "يستحق العناء", es: "que vale la pena", tr: "zahmetine değmek" },
  ],
  "story-185": [
    {
      en: "disillusioned",
      ar: "فاقد الحماس",
      es: "desilusionado",
      tr: "hayal kırıklığına uğramış",
    },
    { en: "renewed", ar: "متجدد", es: "renovado", tr: "yenilenmiş" },
    { en: "purpose", ar: "هدف", es: "propósito", tr: "amaç" },
  ],
  "story-186": [
    { en: "petty", ar: "تافه", es: "mezquino", tr: "basit" },
    { en: "rising", ar: "الارتقاء", es: "elevarse", tr: "yükselmek" },
  ],
  "story-187": [
    { en: "stagnant", ar: "راكد", es: "estancado", tr: "durgun" },
    { en: "momentum", ar: "زخم", es: "impulso", tr: "ivme" },
    { en: "small", ar: "صغير", es: "pequeño", tr: "küçük" },
  ],
  "story-188": [
    { en: "aloof", ar: "متحفظ وبعيد", es: "distante", tr: "mesafeli" },
    { en: "guarded", ar: "حذر", es: "reservado", tr: "temkinli" },
  ],
  "story-189": [
    { en: "relapse", ar: "انتكاسة", es: "recaída", tr: "nüksetme" },
    { en: "resilience", ar: "صمود", es: "resiliencia", tr: "dayanıklılık" },
  ],
  "story-190": [
    { en: "entitled", ar: "يشعر بالاستحقاق", es: "creído", tr: "kendini ayrıcalıklı gören" },
    { en: "humbled", ar: "متواضع", es: "humilde", tr: "alçakgönüllü" },
  ],
  "story-191": [
    { en: "apathetic", ar: "لامبالٍ", es: "apático", tr: "ilgisiz" },
    { en: "captivated", ar: "مفتون", es: "cautivado", tr: "büyülenmiş" },
    { en: "clay", ar: "طين", es: "arcilla", tr: "kil" },
  ],
  "story-192": [
    { en: "defensive", ar: "دفاعي", es: "a la defensiva", tr: "savunmacı" },
    { en: "receptive", ar: "منفتح", es: "receptivo", tr: "açık fikirli" },
  ],
  "story-193": [
    { en: "depleted", ar: "مستنزف", es: "sin energía", tr: "enerjisi bitmiş" },
    { en: "replenish", ar: "يجدد طاقته", es: "recargar energías", tr: "enerjisini yenilemek" },
  ],
  "story-194": [
    { en: "martyr", ar: "دور الضحية", es: "papel de víctima", tr: "kurban rolü" },
    { en: "boundaries", ar: "حدود شخصية", es: "límites", tr: "sınırlar" },
  ],
  "story-195": [
    { en: "paranoid", ar: "مرتاب", es: "paranoico", tr: "paranoyak" },
    { en: "reassured", ar: "مطمئن", es: "tranquilizado", tr: "içi rahatlamış" },
  ],
  "story-196": [
    { en: "complicit", ar: "متواطئ", es: "cómplice", tr: "suç ortağı" },
    { en: "accountable", ar: "مسؤول", es: "responsable", tr: "sorumlu" },
    { en: "decision", ar: "قرار", es: "decisión", tr: "karar" },
  ],
  "story-197": [
    { en: "detached", ar: "منفصل ذهنياً", es: "ausente", tr: "kopuk" },
    { en: "present", ar: "حاضر بالكامل", es: "presente", tr: "anda" },
  ],
  "story-198": [
    { en: "resigned", ar: "مستسلم", es: "resignado", tr: "boyun eğmiş" },
    { en: "reclaiming", ar: "يستعيد", es: "recuperar", tr: "geri kazanmak" },
  ],
  "story-199": [
    { en: "notice", ar: "يلاحظ", es: "notar", tr: "fark etmek" },
    { en: "smile", ar: "ابتسامة", es: "sonrisa", tr: "gülümseme" },
    { en: "brave", ar: "شجاع", es: "valiente", tr: "cesur" },
  ],
  "story-200": [
    { en: "reply", ar: "رد", es: "respuesta", tr: "cevap" },
    { en: "giggle", ar: "ضحكة خفيفة", es: "risita", tr: "kıkırdama" },
    { en: "stranger", ar: "غريب", es: "desconocido", tr: "yabancı" },
  ],
  "story-201": [
    { en: "letter", ar: "رسالة", es: "carta", tr: "mektup" },
    { en: "mailbox", ar: "صندوق البريد", es: "buzón", tr: "posta kutusu" },
    { en: "excited", ar: "متحمس", es: "emocionado", tr: "heyecanlı" },
  ],
  "story-202": [
    { en: "sneeze", ar: "عطسة", es: "estornudo", tr: "hapşırık" },
    { en: "quiet", ar: "هادئ", es: "tranquilo", tr: "sessiz" },
    { en: "embarrassed", ar: "محرج", es: "avergonzado", tr: "utanmış" },
  ],
  "story-203": [
    { en: "flustered", ar: "مرتبك", es: "aturdido", tr: "telaşlı" },
    { en: "chemistry", ar: "انسجام", es: "química", tr: "uyum" },
    { en: "coincidence", ar: "صدفة", es: "casualidad", tr: "tesadüf" },
  ],
  "story-204": [
    { en: "distance", ar: "مسافة", es: "distancia", tr: "mesafe" },
    { en: "ache", ar: "ألم", es: "dolor", tr: "sızı" },
    { en: "reunite", ar: "يجتمع من جديد", es: "reencontrarse", tr: "yeniden bir araya gelmek" },
  ],
  "story-205": [
    { en: "anniversary", ar: "ذكرى سنوية", es: "aniversario", tr: "yıl dönümü" },
    { en: "candlelight", ar: "ضوء الشموع", es: "luz de velas", tr: "mum ışığı" },
    { en: "grateful", ar: "ممتن", es: "agradecido", tr: "minnettar" },
  ],
  "story-206": [
    { en: "disaster", ar: "كارثة", es: "desastre", tr: "felaket" },
    { en: "mortified", ar: "محرج جداً", es: "muerto de vergüenza", tr: "yerin dibine girmiş" },
    { en: "hilarious", ar: "مضحك جداً", es: "divertidísimo", tr: "çok komik" },
  ],
  "story-207": [
    { en: "unspoken", ar: "غير معلن", es: "no dicho", tr: "söylenmemiş" },
    { en: "jeopardize", ar: "يعرّض للخطر", es: "poner en peligro", tr: "tehlikeye atmak" },
    { en: "yearning", ar: "شوق", es: "anhelo", tr: "özlem" },
  ],
  "story-208": [
    { en: "mundane", ar: "عادي ورتيب", es: "rutinario", tr: "sıradan" },
    { en: "imperfect", ar: "غير كامل", es: "imperfecto", tr: "kusurlu" },
    { en: "steadfast", ar: "ثابت", es: "firme", tr: "sarsılmaz" },
  ],
  "story-209": [
    { en: "fleeting", ar: "زائل", es: "fugaz", tr: "geçici" },
    { en: "linger", ar: "يطول", es: "perdurar", tr: "uzun sürmek" },
    { en: "cherish", ar: "يعتز بـ", es: "atesorar", tr: "değer vermek" },
  ],
  "story-210": [
    { en: "retaliate", ar: "يرد", es: "tomar represalias", tr: "misilleme yapmak" },
    { en: "ridiculous", ar: "سخيف", es: "ridículo", tr: "saçma" },
    { en: "ceasefire", ar: "وقف إطلاق النار", es: "alto el fuego", tr: "ateşkes" },
  ],
  // Emotional stories (admin drafts until published)
  "story-211": [
    { en: "tired", ar: "متعب", es: "cansado", tr: "yorgun" },
    { en: "wash", ar: "يغسل", es: "lavar", tr: "yıkamak" },
    { en: "whispered", ar: "يهمس", es: "susurrar", tr: "fısıldamak" },
  ],
  "story-212": [
    { en: "proposal", ar: "طلب زواج", es: "propuesta de matrimonio", tr: "evlilik teklifi" },
    { en: "guilty", ar: "مذنب", es: "culpable", tr: "suçlu" },
    { en: "knelt", ar: "يركع", es: "arrodillarse", tr: "diz çökmek" },
  ],
  "story-213": [
    { en: "graduation", ar: "تخرج", es: "graduación", tr: "mezuniyet" },
    { en: "complained", ar: "يشتكي", es: "quejarse", tr: "şikâyet etmek" },
    { en: "practiced", ar: "يتدرب", es: "practicar", tr: "pratik yapmak" },
  ],
  // Expert level (Stories level 4, admin drafts until published)
  "story-214": [
    { en: "eerie", ar: "مخيف وغريب", es: "inquietante", tr: "ürkütücü" },
    {
      en: "wheezing",
      ar: "يتنفس بصعوبة",
      es: "respirar con dificultad",
      tr: "hırıltıyla nefes almak",
    },
    { en: "tormentor", ar: "معذِّب", es: "atormentador", tr: "eziyet eden" },
  ],
  "story-215": [
    { en: "hopelessly", ar: "بلا أمل", es: "sin remedio", tr: "umutsuzca" },
    { en: "crimson", ar: "قرمزي", es: "carmesí", tr: "koyu kırmızı" },
    { en: "gossip", ar: "نمّام", es: "chismoso", tr: "dedikoducu" },
  ],
  "story-216": [
    { en: "scandalized", ar: "مصدوم", es: "escandalizado", tr: "dehşete düşmüş" },
    { en: "nonchalantly", ar: "ببرود", es: "con indiferencia", tr: "umursamazca" },
    { en: "bicker", ar: "يتشاجر", es: "pelearse", tr: "atışmak" },
  ],
  "story-217": [
    { en: "sweltering", ar: "خانق الحرارة", es: "sofocante", tr: "bunaltıcı sıcak" },
    { en: "jammed", ar: "انحشر", es: "atascarse", tr: "sıkışmak" },
    { en: "humiliated", ar: "مُهان", es: "humillado", tr: "aşağılanmış" },
  ],
  "story-218": [
    {
      en: "shuffled",
      ar: "مشى متثاقلاً",
      es: "arrastrar los pies",
      tr: "ayaklarını sürüyerek yürümek",
    },
    { en: "meticulously", ar: "بدقة متناهية", es: "meticulosamente", tr: "titizlikle" },
    { en: "crumpled", ar: "مجعّد", es: "arrugado", tr: "buruşuk" },
  ],
  "story-219": [
    { en: "intrigued", ar: "مثار الفضول", es: "intrigado", tr: "merak etmiş" },
    { en: "annotated", ar: "عليه تعليقات", es: "anotado", tr: "not düşülmüş" },
    { en: "serendipity", ar: "الصدفة السعيدة", es: "feliz casualidad", tr: "mutlu tesadüf" },
  ],
  "story-220": [
    { en: "widower", ar: "أرمل", es: "viudo", tr: "dul" },
    { en: "wistfully", ar: "بحنين", es: "con nostalgia", tr: "özlemle" },
    { en: "murmured", ar: "غمغم", es: "murmurar", tr: "mırıldanmak" },
  ],
  "story-221": [
    { en: "speechless", ar: "عاجز عن الكلام", es: "sin palabras", tr: "dili tutulmuş" },
    { en: "anonymous", ar: "مجهول", es: "anónimo", tr: "isimsiz" },
    { en: "reciprocated", ar: "ردّ الجميل", es: "corresponder", tr: "karşılık vermek" },
  ],
  "story-222": [
    { en: "matchmaking", ar: "التوفيق بين العرسان", es: "hacer de casamentero", tr: "çöpçatanlık" },
    { en: "rehearsed", ar: "مُتمرَّن عليه", es: "ensayado", tr: "prova edilmiş" },
    { en: "bewildered", ar: "حائر", es: "desconcertado", tr: "şaşkın" },
  ],
  "story-223": [
    { en: "oath", ar: "قسم", es: "juramento", tr: "yemin" },
    { en: "estranged", ar: "متباعد", es: "distanciado", tr: "küs" },
    { en: "demolish", ar: "يهدم", es: "demoler", tr: "yıkmak" },
  ],
};
