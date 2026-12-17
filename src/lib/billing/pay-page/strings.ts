import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * The words of the new Binance Pay and Vodafone Cash order pages (permission payPagesV2), from the
 * approved mock-up reports/payment-trust-proposal-2026-12-17.html. The order summary and Binance are
 * in Arabic, English, Spanish and Turkish; Vodafone Cash is shown only in Egypt, so it is in Arabic
 * and English (Spanish and Turkish read the English). Placeholders in braces are filled by the page.
 * Every promise here is one the system keeps: where the admins have turned automatic activation off
 * (Admin > Binance Pay or Vodafone Cash), the "by itself" lines are swapped for their `manual` ones.
 */

export interface PaySummaryStrings {
  back: string;
  help: string;
  /** {brand} is drawn in bold. */
  payingTo: string;
  /** {days} */
  productFull: string;
  /** {days} */
  productCompact: string;
  endsOn: string;
  account: string;
  orderNumber: string;
  total: string;
  paid: string;
  details: string;
  oncePhone: string;
  /** {average} {count} */
  proof: string;
  copy: string;
  copied: string;
  /** {link} is the button that opens the problem report. */
  helpLine: string;
  helpLink: string;
  /** {time} */
  openUntil: string;
  lateTitle: string;
  newOrder: string;
  successTitle: string;
  /** {date} */
  successUntil: string;
  /** {email} */
  successMailed: string;
  /** {order} */
  timelineCreated: string;
  timelineActivated: string;
  continueLearning: string;
  trustMail: string;
  trustLate: string;
}

export interface BinancePageStrings {
  title: string;
  intro: string;
  introManual: string;
  inApp: string;
  idLabel: string;
  /** {name} is drawn in bold. */
  idHint: string;
  amountLabel: string;
  /** {amount} */
  amountHint: string;
  noteLabel: string;
  noteTag: string;
  noteHint: string;
  noteHintManual: string;
  warning: string;
  waitTitle: string;
  waitBody: string;
  waitBodyManual: string;
  /** {hours} */
  lateTail: string;
  /** {hours} */
  lateBody: string;
  /** {hours} */
  lateBodyManual: string;
  once: string;
  /** {usd} */
  equivalent: string;
  trustActivates: string;
  trustActivatesManual: string;
  trustNoSecrets: string;
  qrTitle: string;
  qrBody: string;
  /** {amount} */
  timelineArrived: string;
}

export interface EgyptPageStrings {
  title: string;
  intro: string;
  introManual: string;
  phoneLabel: string;
  phoneHint: string;
  phoneContinue: string;
  /** {phone} */
  phoneSaved: string;
  phoneChange: string;
  /** {amount} */
  sendLabel: string;
  sendLocked: string;
  dial: string;
  dialSub: string;
  dialHint: string;
  orApp: string;
  walletLabel: string;
  amountLabel: string;
  unit: string;
  codeLead: string;
  fee: string;
  waitTitle: string;
  waitBody: string;
  waitBodyManual: string;
  lateTail: string;
  /** {hours} */
  lateBody: string;
  /** {hours} */
  lateBodyManual: string;
  claimHint: string;
  otherAsk: string;
  otherLink: string;
  once: string;
  /** {usd} */
  equivalent: string;
  trustNoPin: string;
  trustActivates: string;
  trustActivatesManual: string;
  qrTitle: string;
  qrBody: string;
  /** {amount} */
  timelineArrived: string;
}

const summaryAr: PaySummaryStrings = {
  back: "رجوع",
  help: "مساعدة",
  payingTo: "تدفع لـ {brand}",
  productFull: "Premium لمدة {days} يوماً",
  productCompact: "{days} يوماً من Premium",
  endsOn: "ينتهي في",
  account: "يُفعَّل على حساب",
  orderNumber: "رقم الطلب",
  total: "المجموع",
  paid: "مدفوع",
  details: "التفاصيل",
  oncePhone: "دفعة واحدة · بلا تجديد تلقائي",
  proof: "{average} من 5 · أكثر من {count} تقييم",
  copy: "نسخ",
  copied: "تم النسخ",
  helpLine: "مشكلة في الدفع؟ {link} · يصلنا تنبيه فوراً ونردّ على بريدك.",
  helpLink: "أخبرنا وسنحلّها",
  openUntil: "الطلب مفتوح حتى {time}",
  lateTitle: "انتهت ساعة الطلب، ولم يضِع شيء",
  newOrder: "ابدأ طلباً جديداً",
  successTitle: "تمّ الدفع، وتفعّل Premium",
  successUntil: "حتى {date}",
  successMailed: "أرسلنا الإيصال إلى {email}",
  timelineCreated: "أنشأنا طلبك {order}",
  timelineActivated: "تفعّل Premium على حسابك",
  continueLearning: "تابع التعلّم",
  trustMail: "يصلك إيصال على بريدك فور التفعيل.",
  trustLate: "إذا تأخر التفعيل نراجعه فوراً، فلا تحوّل مرة ثانية.",
};

const summaryEn: PaySummaryStrings = {
  back: "Back",
  help: "Help",
  payingTo: "Paying {brand}",
  productFull: "Premium for {days} days",
  productCompact: "{days} days of Premium",
  endsOn: "Ends on",
  account: "Activates on",
  orderNumber: "Order number",
  total: "Total",
  paid: "Paid",
  details: "Details",
  oncePhone: "One payment · no automatic renewal",
  proof: "{average} out of 5 · over {count} ratings",
  copy: "Copy",
  copied: "Copied",
  helpLine: "A problem with your payment? {link} · we are alerted at once and reply by email.",
  helpLink: "Tell us and we'll fix it",
  openUntil: "The order is open until {time}",
  lateTitle: "The order's hour is over, and nothing is lost",
  newOrder: "Start a new order",
  successTitle: "Paid, and Premium is on",
  successUntil: "Until {date}",
  successMailed: "We sent the receipt to {email}",
  timelineCreated: "We created your order {order}",
  timelineActivated: "Premium turned on for your account",
  continueLearning: "Continue learning",
  trustMail: "A receipt reaches your email as soon as it is on.",
  trustLate: "If it takes longer, we check it at once, so don't send a second time.",
};

const summaryEs: PaySummaryStrings = {
  back: "Volver",
  help: "Ayuda",
  payingTo: "Pagas a {brand}",
  productFull: "Premium por {days} días",
  productCompact: "{days} días de Premium",
  endsOn: "Termina el",
  account: "Se activa en",
  orderNumber: "Número de pedido",
  total: "Total",
  paid: "Pagado",
  details: "Detalles",
  oncePhone: "Un solo pago · sin renovación automática",
  proof: "{average} de 5 · más de {count} valoraciones",
  copy: "Copiar",
  copied: "Copiado",
  helpLine:
    "¿Un problema con el pago? {link} · nos llega un aviso al instante y te respondemos por correo.",
  helpLink: "Cuéntanoslo y lo resolvemos",
  openUntil: "El pedido está abierto hasta las {time}",
  lateTitle: "Terminó la hora del pedido, y no se ha perdido nada",
  newOrder: "Empezar un pedido nuevo",
  successTitle: "Pagado, y Premium está activo",
  successUntil: "Hasta el {date}",
  successMailed: "Enviamos el recibo a {email}",
  timelineCreated: "Creamos tu pedido {order}",
  timelineActivated: "Premium se activó en tu cuenta",
  continueLearning: "Seguir aprendiendo",
  trustMail: "Te llega un recibo al correo en cuanto se activa.",
  trustLate: "Si tarda, lo revisamos al instante, así que no envíes el pago otra vez.",
};

const summaryTr: PaySummaryStrings = {
  back: "Geri",
  help: "Yardım",
  payingTo: "Ödeme alıcısı: {brand}",
  productFull: "{days} gün Premium",
  productCompact: "{days} gün Premium",
  endsOn: "Bitiş tarihi",
  account: "Etkinleşeceği hesap",
  orderNumber: "Sipariş numarası",
  total: "Toplam",
  paid: "Ödendi",
  details: "Ayrıntılar",
  oncePhone: "Tek ödeme · otomatik yenileme yok",
  proof: "5 üzerinden {average} · {count}+ değerlendirme",
  copy: "Kopyala",
  copied: "Kopyalandı",
  helpLine: "Ödemede bir sorun mu var? {link} · hemen haberimiz olur ve e-postayla yanıtlarız.",
  helpLink: "Bize yazın, çözelim",
  openUntil: "Sipariş {time} saatine kadar açık",
  lateTitle: "Siparişin süresi doldu, ama hiçbir şey kaybolmadı",
  newOrder: "Yeni sipariş başlat",
  successTitle: "Ödendi, Premium açık",
  successUntil: "{date} tarihine kadar",
  successMailed: "Makbuzu {email} adresine gönderdik",
  timelineCreated: "Siparişinizi oluşturduk: {order}",
  timelineActivated: "Premium hesabınızda açıldı",
  continueLearning: "Öğrenmeye devam et",
  trustMail: "Açılır açılmaz e-postanıza bir makbuz gelir.",
  trustLate: "Gecikirse hemen kontrol ederiz; ikinci kez göndermeyin.",
};

const binanceAr: BinancePageStrings = {
  title: "ادفع من تطبيق باينانس",
  intro: "انسخ ثلاث قيم إلى نفس الخانات في باينانس، وسيتفعّل حسابك وحده.",
  introManual: "انسخ ثلاث قيم إلى نفس الخانات في باينانس، ونفعّل حسابك بعد مراجعة التحويل.",
  inApp: "في التطبيق:",
  idLabel: "أرسل إلى",
  idHint: "سيظهر لك اسم المستلم: {name}",
  amountLabel: "المبلغ",
  amountHint: "اختر عملة USDT واكتب {amount}.",
  noteLabel: "الملاحظة",
  noteTag: "لا تنسها",
  noteHint: "رمز طلبك. به نعرف أن التحويل منك فيتفعّل Premium وحده.",
  noteHintManual: "رمز طلبك. به نعرف أن التحويل منك.",
  warning:
    "حوّل من Pay فقط، لا بالسحب إلى شبكة، وراجع المعرّف قبل أن تضغط Confirm؛ فالتحويل في باينانس لا يُسترجع.",
  waitTitle: "ننتظر تحويلك الآن",
  waitBody: "لا تحتاج للضغط على شيء. ستتغيّر هذه الصفحة وحدها عند وصوله، خلال ثوانٍ.",
  waitBodyManual: "لا تحتاج للضغط على شيء. ستتغيّر هذه الصفحة وحدها عند تفعيل اشتراكك.",
  lateTail: "وإن تأخرت، يُحسب أي تحويل بهذا الرمز خلال {hours} ساعة.",
  lateBody:
    "إذا حوّلت مع رمزك خلال {hours} ساعة يتفعّل Premium وحده. لم تحوّل بعد؟ ابدأ طلباً جديداً.",
  lateBodyManual:
    "إذا حوّلت مع رمزك خلال {hours} ساعة نفعّل Premium بعد مراجعته. لم تحوّل بعد؟ ابدأ طلباً جديداً.",
  once: "دفعة واحدة · بلا تجديد تلقائي · بلا رسوم تحويل",
  equivalent: "حوالي {usd} دولار",
  trustActivates: "يتفعّل Premium وحده خلال ثوانٍ من وصول التحويل.",
  trustActivatesManual: "نراجع تحويلك ونفعّل Premium بأسرع وقت.",
  trustNoSecrets: "لا نطلب كلمة سر ولا رمز PIN ولا بيانات بطاقة. أنت تحوّل من تطبيقك.",
  qrTitle: "تدفع من هاتفك؟",
  qrBody: "امسح الرمز بكاميرا الهاتف لتفتح هذه الصفحة هناك وتنسخ منها مباشرة.",
  timelineArrived: "وصل تحويلك {amount}",
};

const binanceEn: BinancePageStrings = {
  title: "Pay from the Binance app",
  intro: "Copy three values into the same fields in Binance, and your account turns on by itself.",
  introManual:
    "Copy three values into the same fields in Binance, and we turn your account on once the transfer is checked.",
  inApp: "In the app:",
  idLabel: "Send to",
  idHint: "You will see the recipient's name: {name}",
  amountLabel: "Amount",
  amountHint: "Choose USDT and type {amount}.",
  noteLabel: "Note",
  noteTag: "Don't forget it",
  noteHint: "Your order code. It tells us the transfer is yours, so Premium turns on by itself.",
  noteHintManual: "Your order code. It tells us the transfer is yours.",
  warning:
    "Send from Pay only, not as a withdrawal to a network, and check the ID before you press Confirm: a Binance transfer cannot be reversed.",
  waitTitle: "Waiting for your transfer",
  waitBody:
    "You don't need to press anything. This page changes by itself when it arrives, within seconds.",
  waitBodyManual:
    "You don't need to press anything. This page changes by itself when your Premium is on.",
  lateTail: "If you are late, any transfer with this code within {hours} hours still counts.",
  lateBody:
    "If you send with your code within {hours} hours, Premium turns on by itself. Haven't sent yet? Start a new order.",
  lateBodyManual:
    "If you send with your code within {hours} hours, we turn Premium on once it is checked. Haven't sent yet? Start a new order.",
  once: "One payment · no automatic renewal · no transfer fee",
  equivalent: "about {usd} US dollars",
  trustActivates: "Premium turns on by itself seconds after the transfer arrives.",
  trustActivatesManual: "We check your transfer and turn Premium on as soon as we can.",
  trustNoSecrets: "We never ask for a password, a PIN or card details. You send from your own app.",
  qrTitle: "Paying from your phone?",
  qrBody:
    "Scan the code with your phone's camera to open this page there and copy from it directly.",
  timelineArrived: "Your transfer of {amount} arrived",
};

const binanceEs: BinancePageStrings = {
  title: "Paga desde la app de Binance",
  intro: "Copia tres valores en los mismos campos de Binance, y tu cuenta se activa sola.",
  introManual:
    "Copia tres valores en los mismos campos de Binance, y activamos tu cuenta al revisar la transferencia.",
  inApp: "En la app:",
  idLabel: "Enviar a",
  idHint: "Verás el nombre del destinatario: {name}",
  amountLabel: "Importe",
  amountHint: "Elige USDT y escribe {amount}.",
  noteLabel: "Nota",
  noteTag: "No la olvides",
  noteHint:
    "El código de tu pedido. Con él sabemos que la transferencia es tuya, y Premium se activa solo.",
  noteHintManual: "El código de tu pedido. Con él sabemos que la transferencia es tuya.",
  warning:
    "Envía solo desde Pay, no como retiro a una red, y revisa el ID antes de pulsar Confirm: una transferencia de Binance no se puede revertir.",
  waitTitle: "Esperando tu transferencia",
  waitBody: "No tienes que pulsar nada. Esta página cambia sola cuando llega, en segundos.",
  waitBodyManual:
    "No tienes que pulsar nada. Esta página cambia sola cuando tu Premium esté activo.",
  lateTail:
    "Si te retrasas, cualquier transferencia con este código en {hours} horas sigue valiendo.",
  lateBody:
    "Si envías con tu código en {hours} horas, Premium se activa solo. ¿Aún no has enviado? Empieza un pedido nuevo.",
  lateBodyManual:
    "Si envías con tu código en {hours} horas, activamos Premium al revisarla. ¿Aún no has enviado? Empieza un pedido nuevo.",
  once: "Un solo pago · sin renovación automática · sin comisión de transferencia",
  equivalent: "unos {usd} dólares",
  trustActivates: "Premium se activa solo segundos después de que llegue la transferencia.",
  trustActivatesManual: "Revisamos tu transferencia y activamos Premium lo antes posible.",
  trustNoSecrets: "Nunca pedimos contraseña, PIN ni datos de tarjeta. Envías desde tu propia app.",
  qrTitle: "¿Pagas desde el móvil?",
  qrBody:
    "Escanea el código con la cámara del móvil para abrir esta página allí y copiar directamente.",
  timelineArrived: "Llegó tu transferencia de {amount}",
};

const binanceTr: BinancePageStrings = {
  title: "Binance uygulamasından öde",
  intro: "Üç değeri Binance'teki aynı alanlara kopyalayın; hesabınız kendiliğinden açılır.",
  introManual:
    "Üç değeri Binance'teki aynı alanlara kopyalayın; transferi kontrol edince hesabınızı açarız.",
  inApp: "Uygulamada:",
  idLabel: "Alıcı",
  idHint: "Alıcının adını göreceksiniz: {name}",
  amountLabel: "Tutar",
  amountHint: "USDT'yi seçin ve {amount} yazın.",
  noteLabel: "Not",
  noteTag: "Unutmayın",
  noteHint:
    "Sipariş kodunuz. Transferin sizden geldiğini bununla anlarız, Premium kendiliğinden açılır.",
  noteHintManual: "Sipariş kodunuz. Transferin sizden geldiğini bununla anlarız.",
  warning:
    "Yalnızca Pay'den gönderin, bir ağa çekim olarak değil; Confirm'e basmadan önce ID'yi kontrol edin: Binance transferi geri alınamaz.",
  waitTitle: "Transferinizi bekliyoruz",
  waitBody:
    "Hiçbir şeye basmanız gerekmez. Transfer gelince bu sayfa saniyeler içinde kendiliğinden değişir.",
  waitBodyManual: "Hiçbir şeye basmanız gerekmez. Premium açılınca bu sayfa kendiliğinden değişir.",
  lateTail: "Geç kalırsanız, bu kodla {hours} saat içinde yapılan her transfer yine sayılır.",
  lateBody:
    "Kodunuzla {hours} saat içinde gönderirseniz Premium kendiliğinden açılır. Henüz göndermediniz mi? Yeni sipariş başlatın.",
  lateBodyManual:
    "Kodunuzla {hours} saat içinde gönderirseniz kontrol edip Premium'u açarız. Henüz göndermediniz mi? Yeni sipariş başlatın.",
  once: "Tek ödeme · otomatik yenileme yok · transfer ücreti yok",
  equivalent: "yaklaşık {usd} ABD doları",
  trustActivates: "Transfer gelince Premium saniyeler içinde kendiliğinden açılır.",
  trustActivatesManual: "Transferinizi kontrol edip Premium'u en kısa sürede açarız.",
  trustNoSecrets:
    "Asla şifre, PIN veya kart bilgisi istemeyiz. Kendi uygulamanızdan gönderirsiniz.",
  qrTitle: "Telefondan mı ödüyorsunuz?",
  qrBody: "Bu sayfayı telefonda açıp oradan kopyalamak için kodu kamerayla tarayın.",
  timelineArrived: "{amount} transferiniz geldi",
};

const egyptAr: EgyptPageStrings = {
  title: "ادفع من فودافون كاش",
  intro: "خطوتان، ثم يتفعّل حسابك وحده. بلا صور ولا إيصالات.",
  introManual: "خطوتان، ثم نفعّل حسابك بعد مراجعة سريعة. بلا صور ولا إيصالات.",
  phoneLabel: "من أي رقم ستحوّل؟",
  phoneHint: "نتعرّف على حوالتك من رقمك، فلا تحتاج لإرسال صورة أو إيصال.",
  phoneContinue: "متابعة",
  phoneSaved: "ستحوّل من {phone}",
  phoneChange: "تغيير",
  sendLabel: "حوّل {amount} جنيه إلى محفظة SentenceStep",
  sendLocked: "يظهر رقم المحفظة بعد كتابة رقمك.",
  dial: "حوّل الآن بكود فودافون",
  dialSub: "يفتح شاشة الاتصال والكود جاهز",
  dialHint: "اضغط اتصال، ثم اكتب الرقم السري لمحفظتك. لا تعطه لأحد، ولن نطلبه منك.",
  orApp: "أو من تطبيق «أنا فودافون»",
  walletLabel: "رقم المحفظة",
  amountLabel: "المبلغ",
  unit: "جنيه",
  codeLead: "من هاتفك اطلب هذا الكود، ثم اكتب الرقم السري لمحفظتك:",
  fee: "رسوم فودافون: 1 جنيه تُخصم من رصيدك، ويصلنا المبلغ كاملاً.",
  waitTitle: "ننتظر رسالة فودافون",
  waitBody: "ستتغيّر هذه الصفحة وحدها خلال لحظات من التحويل.",
  waitBodyManual: "ستتغيّر هذه الصفحة وحدها عند تفعيل اشتراكك.",
  lateTail: "وإن تأخرت، تُحسب الحوالة من رقمك المسجّل.",
  lateBody:
    "إذا حوّلت من رقمك المسجّل خلال {hours} ساعة يتفعّل Premium وحده. لم تحوّل بعد؟ ابدأ طلباً جديداً.",
  lateBodyManual:
    "إذا حوّلت من رقمك المسجّل خلال {hours} ساعة نفعّل Premium بعد مراجعتها. لم تحوّل بعد؟ ابدأ طلباً جديداً.",
  claimHint: "اضغطه إن مرّت دقائق ولم يتفعّل، وسنراجعه فوراً.",
  otherAsk: "حوّلت من رقم آخر؟",
  otherLink: "أدخل رقم العملية",
  once: "دفعة واحدة · بلا تجديد تلقائي",
  equivalent: "تعادل {usd} دولار بسعر اليوم",
  trustNoPin: "لا نطلب الرقم السري لمحفظتك أبداً. تكتبه أنت في هاتفك فقط.",
  trustActivates: "يتفعّل Premium وحده فور وصول رسالة فودافون.",
  trustActivatesManual: "نراجع حوالتك ونفعّل Premium بأسرع وقت.",
  qrTitle: "الأسهل من الهاتف",
  qrBody: "امسح الرمز لتفتح هذه الصفحة على هاتفك، وفيها زر يطلب الكود لك.",
  timelineArrived: "وصلت حوالتك {amount} جنيه",
};

const egyptEn: EgyptPageStrings = {
  title: "Pay with Vodafone Cash",
  intro: "Two steps, then your account turns on by itself. No photos, no receipts.",
  introManual:
    "Two steps, then we turn your account on after a quick check. No photos, no receipts.",
  phoneLabel: "Which number will you send from?",
  phoneHint: "We recognise your transfer by your number, so you never send a photo or a receipt.",
  phoneContinue: "Continue",
  phoneSaved: "You will send from {phone}",
  phoneChange: "Change",
  sendLabel: "Send {amount} EGP to SentenceStep's wallet",
  sendLocked: "The wallet number appears once you write your number.",
  dial: "Send now with the Vodafone code",
  dialSub: "Opens the dialler with the code ready",
  dialHint:
    "Press call, then type your wallet PIN. Never give it to anyone; we will never ask for it.",
  orApp: "or from the Ana Vodafone app",
  walletLabel: "Wallet number",
  amountLabel: "Amount",
  unit: "EGP",
  codeLead: "On your phone, dial this code, then type your wallet PIN:",
  fee: "Vodafone's fee: 1 EGP from your balance; the full amount reaches us.",
  waitTitle: "Waiting for Vodafone's message",
  waitBody: "This page changes by itself moments after the transfer.",
  waitBodyManual: "This page changes by itself when your Premium is on.",
  lateTail: "If you are late, a transfer from your saved number still counts.",
  lateBody:
    "If you send from your saved number within {hours} hours, Premium turns on by itself. Haven't sent yet? Start a new order.",
  lateBodyManual:
    "If you send from your saved number within {hours} hours, we turn Premium on once it is checked. Haven't sent yet? Start a new order.",
  claimHint: "Press it if a few minutes pass and nothing turns on, and we check at once.",
  otherAsk: "Sent from another number?",
  otherLink: "Enter the operation number",
  once: "One payment · no automatic renewal",
  equivalent: "Equal to {usd} US dollars at today's rate",
  trustNoPin: "We never ask for your wallet PIN. You type it on your own phone only.",
  trustActivates: "Premium turns on by itself as soon as Vodafone's message arrives.",
  trustActivatesManual: "We check your transfer and turn Premium on as soon as we can.",
  qrTitle: "Easiest from your phone",
  qrBody:
    "Scan the code to open this page on your phone, with a button that dials the code for you.",
  timelineArrived: "Your transfer of {amount} EGP arrived",
};

export function paySummaryStrings(locale: SupportLocale | null | undefined): PaySummaryStrings {
  if (locale === "ar") return summaryAr;
  if (locale === "es") return summaryEs;
  if (locale === "tr") return summaryTr;
  return summaryEn;
}

export function binancePageStrings(locale: SupportLocale | null | undefined): BinancePageStrings {
  if (locale === "ar") return binanceAr;
  if (locale === "es") return binanceEs;
  if (locale === "tr") return binanceTr;
  return binanceEn;
}

export function egyptPageStrings(locale: SupportLocale | null | undefined): EgyptPageStrings {
  return locale === "ar" ? egyptAr : egyptEn;
}

/** Fills {name} placeholders; an unknown one is left as it is. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
