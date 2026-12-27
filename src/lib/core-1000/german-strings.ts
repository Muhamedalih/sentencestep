import type { SupportLocale } from "@/lib/i18n/locales";

/** What the words road says differently in German (permission germanSame): no daily review, test or grammar stop is on it. */
export interface GermanRoadStrings {
  newNote: (words: number) => string;
  kept: string;
  restNote: (left: number) => string;
  topicsLeft: string;
}

const AR: GermanRoadStrings = {
  newNote: (n) => `طريق واحد من ${n} كلمة ألمانية، خمس كلمات في كل مرة. اتبع «شرارة» ولن تضيع.`,
  kept: "مكانك محفوظ على الطريق.",
  restNote: (left) => `بقيت ${left} كلمة في هذه المرحلة.`,
  topicsLeft: "راجع أي موضوع متى شئت.",
};
const EN: GermanRoadStrings = {
  newNote: (n) =>
    `One road of ${n} German words, five at a time. Follow the flame and you will not get lost.`,
  kept: "Your place on the road is kept.",
  restNote: (left) => `${left} words are left in this stage.`,
  topicsLeft: "Go over any topic whenever you like.",
};
const ES: GermanRoadStrings = {
  newNote: (n) =>
    `Un solo camino de ${n} palabras alemanas, de cinco en cinco. Sigue la llama y no te perderás.`,
  kept: "Tu lugar en el camino queda guardado.",
  restNote: (left) => `Quedan ${left} palabras en esta etapa.`,
  topicsLeft: "Repasa cualquier tema cuando quieras.",
};
const TR: GermanRoadStrings = {
  newNote: (n) =>
    `${n} Almanca kelimelik tek bir yol, her seferinde beş kelime. Alevi izle, kaybolmazsın.`,
  kept: "Yoldaki yerin saklandı.",
  restNote: (left) => `Bu aşamada ${left} kelime kaldı.`,
  topicsLeft: "İstediğin konuyu istediğin zaman tekrar et.",
};

export const germanRoadStrings = (locale: SupportLocale | null): GermanRoadStrings =>
  ({ ar: AR, en: EN, es: ES, tr: TR })[(locale ?? "en") as "ar" | "en" | "es" | "tr"] ?? EN;
