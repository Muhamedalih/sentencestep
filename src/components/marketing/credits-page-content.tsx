import { CORE_NEXT_STAGES } from "@/data/word-lists/core-next";
import { roadLevelCode } from "@/lib/levels";

import { legalHomeHref, legalLanguage, type LegalLanguage } from "./legal-documents";
import { LegalPage } from "./legal-page";

/**
 * "/credits" and its locale siblings: the published word lists the words road was picked with. Three of them
 * are under CC BY-SA 4.0, which asks to be named and asks that a list made from them stays open in the same
 * way, so the words themselves are written out here. Our sentences, meanings and recordings are not part of it.
 */

const CC = {
  name: "CC BY-SA 4.0",
  href: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const SOURCES: readonly {
  name: string;
  by: string;
  href: string;
  licence: { name: string; href: string } | null;
}[] = [
  {
    name: "New General Service List 1.2",
    by: "Charles Browne, Brent Culligan, Joseph Phillips",
    href: "https://www.newgeneralservicelist.com/new-general-service-list",
    licence: CC,
  },
  {
    name: "New Academic Word List 1.2",
    by: "Charles Browne, Brent Culligan, Joseph Phillips",
    href: "https://www.newgeneralservicelist.com/new-academic-word-list",
    licence: CC,
  },
  {
    name: "Octanove Vocabulary Profile C1/C2 1.0",
    by: "Octanove Labs",
    href: "https://github.com/openlanguageprofiles/olp-en-cefrj",
    licence: CC,
  },
  {
    name: "CEFR-J Wordlist 1.5",
    by: "Yukio Tono (Tokyo University of Foreign Studies)",
    href: "https://www.cefr-j.org/download.html",
    licence: null,
  },
];

const TEXTS: Record<
  LegalLanguage,
  {
    title: string;
    updated: string;
    intro: string;
    lists: string;
    cited: string;
    words: string;
    wordsNote: string;
    level: (code: string, words: number) => string;
  }
> = {
  en: {
    title: "Word list sources",
    updated: "Last updated: 23 December 2026",
    intro:
      "We picked and ordered the later words of our words road with the help of four published lists of English words. Thank you to the people who made them and share them.",
    lists: "The lists",
    cited: "Free to use when its source is named",
    words: "The words we picked",
    wordsNote:
      "We selected these words, put them in our own order and added some of our own. This list of words is shared under CC BY-SA 4.0. The example sentences, meanings and recordings on SentenceStep are our own work and are not part of it.",
    level: (code, words) => `${code}: ${words} words`,
  },
  ar: {
    title: "مصادر قوائم الكلمات",
    updated: "آخر تحديث: 23 ديسمبر 2026",
    intro:
      "اخترنا الكلمات المتأخرة من طريق الكلمات ورتّبناها بمساعدة أربع قوائم منشورة للكلمات الإنجليزية. نشكر من أعدّها وأتاحها للجميع.",
    lists: "القوائم",
    cited: "متاحة للاستعمال بشرط ذكر المصدر",
    words: "الكلمات التي اخترناها",
    wordsNote:
      "اخترنا هذه الكلمات ورتّبناها بترتيبنا وأضفنا إليها كلمات من عندنا. قائمة الكلمات هذه متاحة للجميع برخصة CC BY-SA 4.0. أما الجمل والمعاني والتسجيلات في SentenceStep فهي من عملنا، ولا تشملها هذه الرخصة.",
    level: (code, words) => `${code}: ${words} كلمة`,
  },
  es: {
    title: "Fuentes de las listas de palabras",
    updated: "Última actualización: 23 de diciembre de 2026",
    intro:
      "Elegimos y ordenamos las palabras más avanzadas de nuestro camino con la ayuda de cuatro listas publicadas de palabras inglesas. Gracias a quienes las hicieron y las comparten.",
    lists: "Las listas",
    cited: "De uso libre si se cita la fuente",
    words: "Las palabras que elegimos",
    wordsNote:
      "Seleccionamos estas palabras, les dimos nuestro propio orden y añadimos algunas nuestras. Esta lista de palabras se comparte con la licencia CC BY-SA 4.0. Las frases de ejemplo, los significados y las grabaciones de SentenceStep son obra nuestra y no forman parte de ella.",
    level: (code, words) => `${code}: ${words} palabras`,
  },
};

/** The new stages by level: B1 to 16, B2 to 24, C1 to 30. */
const LEVELS = ([2, 3, 4] as const).map((level) => ({
  level,
  words: CORE_NEXT_STAGES.filter((stage) => (stage.n <= 16 ? 2 : stage.n <= 24 ? 3 : 4) === level)
    .flatMap((stage) => stage.parts.flatMap((part) => part.words.map(([word]) => word)))
    .sort((a, b) => a.localeCompare(b, "en")),
}));

const LINK = "text-foreground underline underline-offset-4";

export function CreditsPageContent({ locale = null }: { locale?: string | null }) {
  const language = legalLanguage(locale);
  const t = TEXTS[language];
  return (
    <LegalPage
      document={{ title: t.title, updated: t.updated, intro: t.intro, sections: [] }}
      language={language}
      homeHref={legalHomeHref(locale)}
    >
      <section className="mt-9">
        <h2 className="text-lg font-semibold tracking-tight">{t.lists}</h2>
        <ul className="text-muted-foreground mt-3 flex list-disc flex-col gap-3 ps-5 text-sm leading-relaxed">
          {SOURCES.map((source) => (
            <li key={source.name}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
                dir="ltr"
              >
                {source.name}
              </a>
              <br />
              <bdi dir="ltr">{source.by}</bdi>
              <br />
              {source.licence ? (
                <a
                  href={source.licence.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                  dir="ltr"
                >
                  {source.licence.name}
                </a>
              ) : (
                t.cited
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-9">
        <h2 className="text-lg font-semibold tracking-tight">{t.words}</h2>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{t.wordsNote}</p>
        {LEVELS.map(({ level, words }) => (
          <details key={level} className="border-border mt-4 rounded-xl border px-4 py-3">
            <summary className="cursor-pointer text-sm font-semibold">
              {t.level(roadLevelCode(level), words.length)}
            </summary>
            <p lang="en" dir="ltr" className="text-muted-foreground mt-3 text-sm leading-loose">
              {words.join(", ")}
            </p>
          </details>
        ))}
      </section>
    </LegalPage>
  );
}
