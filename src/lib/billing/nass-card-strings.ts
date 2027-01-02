import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * What a buyer whose card button leads to Nass is told about the currency (permission nassCard), in
 * Arabic, Spanish, Turkish and English. Every price on the site stays in dollars, but Nass's page shows
 * the amount in Iraqi dinars and the card is charged in them, so the learner meets that figure here
 * first, in two calm lines above the pay button. It must stay true: never say the card is charged in
 * dollars. Turkish is worded without "you", because the pop-up and the plans page address people differently.
 */
export interface NassCardStrings {
  /** {dinars}: the amount as Nass's page writes it, e.g. "IQD 3,040". */
  noteTitle: string;
  /** {price}: the same price in dollars, e.g. "$2". */
  noteText: string;
  /** The card option on the plans page for a buyer outside Iraq, in place of "Card or wallet". */
  cardTitle: string;
  /** Under "Bank card" in the pop-up's list of ways to pay ("Pay in dollars" would not be true). */
  cardDesc: string;
  /** The plans page's answer to "Which currency will I be charged in?". */
  currencyAnswer: string;
}

const ar: NassCardStrings = {
  noteTitle: "ستجد سعرك مكتوبًا {dinars}",
  noteText: "هو نفسه {price}، يُخصم بالدينار ويحوّله بنكك تلقائيًا.",
  cardTitle: "بطاقة بنكية",
  cardDesc: "السعر بالدولار",
  currencyAnswer:
    "الأسعار في هذه الصفحة بالدولار الأمريكي. وعند الدفع بالبطاقة تعرض صفحة شركة الدفع، وهي شركة عراقية، المبلغ نفسه بالدينار العراقي، وبه يُخصم من بطاقتك، ثم يحوّله بنكك إلى عملتك تلقائيًا. وقد يضيف البنك رسومه الخاصة.",
};

const en: NassCardStrings = {
  noteTitle: "You'll see your price as {dinars}",
  noteText:
    "It's the same {price}, charged in Iraqi dinars and converted by your bank automatically.",
  cardTitle: "Bank card",
  cardDesc: "Priced in dollars",
  currencyAnswer:
    "Prices on this page are in US dollars. When you pay by card, the payment company's page shows the same amount in Iraqi dinars, because the company is Iraqi. Your card is charged in dinars and your bank converts it to your currency automatically. Your bank may add its own fee.",
};

const es: NassCardStrings = {
  noteTitle: "Verás tu precio como {dinars}",
  noteText:
    "Son los mismos {price}: se cobran en dinares iraquíes y tu banco los convierte automáticamente.",
  cardTitle: "Tarjeta bancaria",
  cardDesc: "Precio en dólares",
  currencyAnswer:
    "Los precios de esta página están en dólares estadounidenses. Si pagas con tarjeta, la página de la empresa de pagos muestra el mismo importe en dinares iraquíes, porque la empresa es iraquí. El cobro en tu tarjeta se hace en dinares y tu banco lo convierte a tu moneda automáticamente. Tu banco puede añadir su propia comisión.",
};

const tr: NassCardStrings = {
  noteTitle: "Fiyat {dinars} olarak görünecek",
  noteText: "{price} ile aynı tutar: Irak dinarıyla tahsil edilir, banka otomatik olarak çevirir.",
  cardTitle: "Banka kartı",
  cardDesc: "Fiyat dolar cinsinden",
  currencyAnswer:
    "Bu sayfadaki fiyatlar ABD dolarıyla gösterilir. Kartla ödemede, ödeme şirketi Irak şirketi olduğu için sayfası aynı tutarı Irak dinarıyla gösterir. Karttan tahsilat dinarla yapılır ve banka tutarı kartın para birimine otomatik olarak çevirir. Banka kendi ücretini ekleyebilir.",
};

export function nassCardStrings(locale: SupportLocale | null | undefined): NassCardStrings {
  switch (locale) {
    case "ar":
      return ar;
    case "es":
      return es;
    case "tr":
      return tr;
    default:
      return en;
  }
}
