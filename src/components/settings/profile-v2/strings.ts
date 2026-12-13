/**
 * The words of the new phone Profile, Settings, Security and «Add a feature» screens (permission
 * "profileV2"), in the four languages, the way the phone bar keeps its own (see phone-bar/strings.ts).
 * What the dictionaries already say (the settings forms' headings, Report a problem, Sign out) is
 * read from them.
 */

import type { SupportLocale } from "@/lib/i18n/locales";

export interface ProfileV2Strings {
  edit: string;
  editHeading: string;
  speaks: string;
  /** "{lang}" is the language being learned (English or German), in the interface language. */
  levelOf: string;
  /** The level sheet opened from the level row: its heading ("{lang}" as above), the row before a level is chosen, the line under the choices, a hint per level and the error. */
  levelSheetHeading: string;
  levelChoose: string;
  levelSheetNote: string;
  levelHints: readonly [string, string, string];
  levelSaveError: string;
  noBio: string;
  copy: string;
  copied: string;
  nameLabel: string;
  bioLabel: string;
  bioPlaceholder: string;
  save: string;
  saving: string;
  saved: string;
  cancel: string;
  /** The Premium card in place of the reference's VIP card. */
  premiumTitle: string;
  freeColumn: string;
  premiumColumn: string;
  premiumRows: readonly [string, string, string];
  seeAllPremium: string;
  extendPremium: string;
  /** The laptop account row under the profile. */
  accountTitle: string;
  /** Laptop quick cards under the account row. */
  suggestHint: string;
  ratingHint: string;
  emailLabel: string;
  planLabel: string;
  memberSinceLabel: string;
  countryLabel: string;
  settings: string;
  rating: string;
  addFeature: string;
  notifications: string;
  // Security
  passwordHint: string;
  twoFactorOn: string;
  twoFactorOff: string;
  // Add a feature
  suggestTitle: string;
  suggestSubtitle: string;
  suggestPlaceholder: string;
  addPictures: string;
  picturesHint: string;
  removePicture: string;
  send: string;
  sending: string;
  sentTitle: string;
  sentBody: string;
  sendAnother: string;
  errorEmpty: string;
  errorPicture: string;
  errorGeneric: string;
}

const ar: ProfileV2Strings = {
  edit: "تعديل",
  editHeading: "تعديل الملف الشخصي",
  speaks: "يتحدث",
  levelOf: "مستوى {lang}",
  levelSheetHeading: "مستواك ب{lang}",
  levelChoose: "اختر مستواك",
  levelSheetNote: "دروسك بالرئيسية والقصص تبدأ من هذا المستوى. تقدر تغيّره بأي وقت.",
  levelHints: ["جمل قصيرة وكلمات يومية", "تفهم أغلب الجمل البسيطة", "نصوص أطول ومفردات أصعب"],
  levelSaveError: "ما انحفظ المستوى، حاول مرة ثانية.",
  noBio: "لا توجد نبذة بعد",
  copy: "نسخ",
  copied: "تم النسخ",
  nameLabel: "الاسم",
  bioLabel: "نبذة عنك",
  bioPlaceholder: "سطر قصير عنك ولماذا تتعلّم…",
  save: "حفظ",
  saving: "جارٍ الحفظ…",
  saved: "تم الحفظ",
  cancel: "إلغاء",
  premiumTitle: "مزايا المميز",
  freeColumn: "مجاني",
  premiumColumn: "مميز",
  premiumRows: ["كل القصص بلا حدود", "كل الدروس والنصوص", "كل قوائم الكلمات"],
  seeAllPremium: "شاهد كل مزايا المميز",
  extendPremium: "أضف المزيد من الأيام",
  accountTitle: "حسابك",
  suggestHint: "عندك فكرة تجعل الموقع أفضل؟ اكتبها وأرفق صوراً.",
  ratingHint: "كيف تجد SentenceStep؟ قيّمه بضغطة.",
  emailLabel: "البريد الإلكتروني",
  planLabel: "الخطة",
  memberSinceLabel: "عضو منذ",
  countryLabel: "البلد",
  settings: "الإعدادات",
  rating: "التقييم",
  addFeature: "إضافة ميزة",
  notifications: "الإشعارات",
  passwordHint: "8 أحرف على الأقل",
  twoFactorOn: "مفعّلة",
  twoFactorOff: "غير مفعّلة",
  suggestTitle: "إضافة ميزة",
  suggestSubtitle: "اكتب الميزة التي تتمنى أن تجدها في الموقع. نقرأ كل اقتراح.",
  suggestPlaceholder: "صف الميزة التي تريدها، وكيف ستساعدك في التعلّم…",
  addPictures: "أضف صوراً",
  picturesHint: "حتى 3 صور (اختياري)",
  removePicture: "إزالة الصورة",
  send: "إرسال الاقتراح",
  sending: "جارٍ الإرسال…",
  sentTitle: "وصلنا اقتراحك، شكراً لك!",
  sentBody: "سنقرأه بعناية، وقد تراه قريباً في الموقع.",
  sendAnother: "اقتراح آخر",
  errorEmpty: "اكتب اقتراحك أولاً.",
  errorPicture: "تعذّرت قراءة إحدى الصور. جرّب صورة أخرى (JPG أو PNG، أقل من 10 ميغابايت).",
  errorGeneric: "تعذّر الإرسال. حاول مرة أخرى.",
};

const en: ProfileV2Strings = {
  edit: "Edit",
  editHeading: "Edit profile",
  speaks: "Speaks",
  levelOf: "{lang} level",
  levelSheetHeading: "Your {lang} level",
  levelChoose: "Choose your level",
  levelSheetNote: "Your Home lessons and stories start at this level. You can change it any time.",
  levelHints: [
    "Short sentences and everyday words",
    "You follow most simple sentences",
    "Longer texts and harder words",
  ],
  levelSaveError: "Your level wasn't saved. Please try again.",
  noBio: "No bio yet",
  copy: "Copy",
  copied: "Copied",
  nameLabel: "Name",
  bioLabel: "Bio",
  bioPlaceholder: "A short line about you and why you're learning…",
  save: "Save",
  saving: "Saving…",
  saved: "Saved",
  cancel: "Cancel",
  premiumTitle: "Premium benefits",
  freeColumn: "Free",
  premiumColumn: "Premium",
  premiumRows: ["Unlimited stories", "Every lesson and passage", "Every word list"],
  seeAllPremium: "See all Premium features",
  extendPremium: "Add more days",
  accountTitle: "Your account",
  suggestHint: "Have an idea that would make the site better? Write it and add pictures.",
  ratingHint: "How do you find SentenceStep? Rate it in one tap.",
  emailLabel: "Email",
  planLabel: "Plan",
  memberSinceLabel: "Member since",
  countryLabel: "Country",
  settings: "Settings",
  rating: "Rating",
  addFeature: "Add a feature",
  notifications: "Notifications",
  passwordHint: "At least 8 characters",
  twoFactorOn: "On",
  twoFactorOff: "Off",
  suggestTitle: "Add a feature",
  suggestSubtitle: "Tell us the feature you wish the site had. We read every suggestion.",
  suggestPlaceholder: "Describe the feature you want and how it would help you learn…",
  addPictures: "Add pictures",
  picturesHint: "Up to 3 pictures (optional)",
  removePicture: "Remove picture",
  send: "Send suggestion",
  sending: "Sending…",
  sentTitle: "Got it, thank you!",
  sentBody: "We'll read it carefully, and you may see it on the site soon.",
  sendAnother: "Another suggestion",
  errorEmpty: "Write your suggestion first.",
  errorPicture: "One of the pictures couldn't be read. Try another one (JPG or PNG, under 10 MB).",
  errorGeneric: "Couldn't send it. Please try again.",
};

const es: ProfileV2Strings = {
  edit: "Editar",
  editHeading: "Editar perfil",
  speaks: "Habla",
  levelOf: "Nivel de {lang}",
  levelSheetHeading: "Tu nivel de {lang}",
  levelChoose: "Elige tu nivel",
  levelSheetNote:
    "Tus lecciones de Inicio y tus historias empiezan en este nivel. Puedes cambiarlo cuando quieras.",
  levelHints: [
    "Frases cortas y palabras cotidianas",
    "Entiendes la mayoría de frases sencillas",
    "Textos más largos y palabras más difíciles",
  ],
  levelSaveError: "No se guardó tu nivel. Inténtalo de nuevo.",
  noBio: "Sin biografía todavía",
  copy: "Copiar",
  copied: "Copiado",
  nameLabel: "Nombre",
  bioLabel: "Biografía",
  bioPlaceholder: "Una línea sobre ti y por qué aprendes…",
  save: "Guardar",
  saving: "Guardando…",
  saved: "Guardado",
  cancel: "Cancelar",
  premiumTitle: "Ventajas Premium",
  freeColumn: "Gratis",
  premiumColumn: "Premium",
  premiumRows: [
    "Historias sin límite",
    "Todas las lecciones y textos",
    "Todas las listas de palabras",
  ],
  seeAllPremium: "Ver todas las ventajas Premium",
  extendPremium: "Añadir más días",
  accountTitle: "Tu cuenta",
  suggestHint: "¿Tienes una idea para mejorar el sitio? Escríbela y añade imágenes.",
  ratingHint: "¿Qué te parece SentenceStep? Valóralo con un toque.",
  emailLabel: "Correo",
  planLabel: "Plan",
  memberSinceLabel: "Miembro desde",
  countryLabel: "País",
  settings: "Ajustes",
  rating: "Valoración",
  addFeature: "Añadir una función",
  notifications: "Notificaciones",
  passwordHint: "Al menos 8 caracteres",
  twoFactorOn: "Activada",
  twoFactorOff: "Desactivada",
  suggestTitle: "Añadir una función",
  suggestSubtitle: "Cuéntanos qué función te gustaría encontrar. Leemos cada sugerencia.",
  suggestPlaceholder: "Describe la función que quieres y cómo te ayudaría a aprender…",
  addPictures: "Añadir imágenes",
  picturesHint: "Hasta 3 imágenes (opcional)",
  removePicture: "Quitar imagen",
  send: "Enviar sugerencia",
  sending: "Enviando…",
  sentTitle: "¡Recibida, gracias!",
  sentBody: "La leeremos con atención, y quizá la veas pronto en el sitio.",
  sendAnother: "Otra sugerencia",
  errorEmpty: "Escribe tu sugerencia primero.",
  errorPicture: "No se pudo leer una de las imágenes. Prueba otra (JPG o PNG, menos de 10 MB).",
  errorGeneric: "No se pudo enviar. Inténtalo de nuevo.",
};

const tr: ProfileV2Strings = {
  edit: "Düzenle",
  editHeading: "Profili düzenle",
  speaks: "Konuşuyor",
  levelOf: "{lang} seviyesi",
  levelSheetHeading: "{lang} seviyen",
  levelChoose: "Seviyeni seç",
  levelSheetNote:
    "Ana sayfadaki derslerin ve hikâyelerin bu seviyeden başlar. İstediğin zaman değiştirebilirsin.",
  levelHints: [
    "Kısa cümleler ve günlük kelimeler",
    "Basit cümlelerin çoğunu anlarsın",
    "Daha uzun metinler ve zor kelimeler",
  ],
  levelSaveError: "Seviyen kaydedilmedi. Lütfen tekrar dene.",
  noBio: "Henüz biyografi yok",
  copy: "Kopyala",
  copied: "Kopyalandı",
  nameLabel: "Ad",
  bioLabel: "Biyografi",
  bioPlaceholder: "Kendin ve neden öğrendiğin hakkında kısa bir satır…",
  save: "Kaydet",
  saving: "Kaydediliyor…",
  saved: "Kaydedildi",
  cancel: "İptal",
  premiumTitle: "Premium avantajları",
  freeColumn: "Ücretsiz",
  premiumColumn: "Premium",
  premiumRows: ["Sınırsız hikâye", "Tüm dersler ve metinler", "Tüm kelime listeleri"],
  seeAllPremium: "Tüm Premium özelliklerini gör",
  extendPremium: "Daha fazla gün ekle",
  accountTitle: "Hesabın",
  suggestHint: "Siteyi daha iyi yapacak bir fikrin mi var? Yaz ve resim ekle.",
  ratingHint: "SentenceStep nasıl? Tek dokunuşla puanla.",
  emailLabel: "E-posta",
  planLabel: "Plan",
  memberSinceLabel: "Üyelik tarihi",
  countryLabel: "Ülke",
  settings: "Ayarlar",
  rating: "Değerlendirme",
  addFeature: "Özellik ekle",
  notifications: "Bildirimler",
  passwordHint: "En az 8 karakter",
  twoFactorOn: "Açık",
  twoFactorOff: "Kapalı",
  suggestTitle: "Özellik ekle",
  suggestSubtitle: "Sitede görmek istediğin özelliği yaz. Her öneriyi okuyoruz.",
  suggestPlaceholder: "İstediğin özelliği ve öğrenmene nasıl yardım edeceğini anlat…",
  addPictures: "Resim ekle",
  picturesHint: "En fazla 3 resim (isteğe bağlı)",
  removePicture: "Resmi kaldır",
  send: "Öneriyi gönder",
  sending: "Gönderiliyor…",
  sentTitle: "Aldık, teşekkürler!",
  sentBody: "Dikkatle okuyacağız; belki yakında sitede görürsün.",
  sendAnother: "Başka bir öneri",
  errorEmpty: "Önce önerini yaz.",
  errorPicture: "Resimlerden biri okunamadı. Başka birini dene (JPG veya PNG, 10 MB altı).",
  errorGeneric: "Gönderilemedi. Lütfen tekrar dene.",
};

const BY_LOCALE: Record<SupportLocale, ProfileV2Strings> = { ar, es, tr };

export function profileV2Strings(locale: SupportLocale | null | undefined): ProfileV2Strings {
  return locale ? BY_LOCALE[locale] : en;
}

/** The phone screens' greys (the side menu's own, see PHONE_BAR) and the reference's blue and green. */
export const PROFILE_LOOK = {
  // Dark values unless the "lightUi" permission gives light ones (see LightUiStyle).
  card: "var(--lu-card,#1f1f21)",
  field: "var(--lu-field,#2a2a2d)",
  line: "var(--lu-card-line,#333336)",
  mute: "var(--lu-mute,#9a9a9e)",
  blue: "#4f8ef7",
  green: "#30c45e",
  dotOff: "var(--lu-dot-off,#3a3a3d)",
  ink: "var(--lu-ink,#fff)",
  sheet: "var(--lu-drawer,#1c1c1e)",
} as const;

/** The site cards (data-slot="card") inside these phone pages take the same grey as the «Add a feature» box. */
export const PHONE_CARDS =
  "[&_[data-slot=card]]:rounded-[24px] [&_[data-slot=card]]:border-[color:var(--lu-card-edge,transparent)] [&_[data-slot=card]]:bg-[color:var(--lu-card,#1f1f21)] [&_[data-slot=card]]:text-[color:var(--lu-ink,var(--card-foreground))] [&_[data-slot=card]]:shadow-none [&_[data-slot=card]_input:not([type=checkbox])]:border-transparent [&_[data-slot=card]_input:not([type=checkbox])]:bg-[color:var(--lu-field,#2a2a2d)]";
