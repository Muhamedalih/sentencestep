/** What a rule's card on the phone shows beside its English name (permission phoneVisual). Pure. */

import type { Library, MapRule } from "@/lib/daily-rule/library";
import { teachFor } from "@/lib/daily-rule/teach";
import type { SupportLocale } from "@/lib/i18n/locales";

import { RULE_NAMES_AR } from "./rule-names";

/** A piece of the example sentence; `on` is the part the rule is about. */
export interface ExamplePart {
  text: string;
  on: boolean;
}

export interface RuleCard {
  id: string;
  title: string;
  /** Its short name in Arabic; empty in another language, and for a course without them (German). */
  name: string;
  example: ExamplePart[];
  state: MapRule["state"];
  /** Behind it is a page this viewer may open, or, for the next rule, its lesson. */
  href: string | null;
}

export interface RuleLevelCards {
  label: string;
  tier: "beginner" | "intermediate" | "advanced" | "expert";
  current: boolean;
  met: number;
  total: number;
  cards: RuleCard[];
}

/** "She [is] at home." cut at its brackets. */
export function examplePartsOf(sentence: string): ExamplePart[] {
  return sentence
    .split(/(\[[^\]]*\])/)
    .filter(Boolean)
    .map((piece) =>
      piece.startsWith("[") && piece.endsWith("]")
        ? { text: piece.slice(1, -1), on: true }
        : { text: piece, on: false },
    );
}

/** "have been + -ing" as its two halves, for the drawing beside it; null when a name is not two halves. */
export function ruleHalves(title: string): [string, string] | null {
  const halves = title.split(" + ");
  return halves.length === 2 && halves.every((half) => half.length <= 22)
    ? [halves[0]!, halves[1]!]
    : null;
}

/** The library as the phone's cards: the reviews of today first, then each level in the course's order. */
export function ruleCards(
  library: Library,
  {
    locale,
    preview,
    nextHref,
  }: {
    locale: SupportLocale | null;
    /** An admin opens every rule's page. */
    preview: boolean;
    /** Where the next rule's lesson starts. */
    nextHref: string;
  },
): { due: RuleCard[]; levels: RuleLevelCards[]; met: number } {
  const card = (rule: { id: string; title: string }, state: MapRule["state"]): RuleCard => ({
    id: rule.id,
    title: rule.title,
    name: locale === "ar" ? (RULE_NAMES_AR[rule.id] ?? "") : "",
    example: examplePartsOf(teachFor(rule.id)?.right ?? ""),
    state,
    href:
      !preview && state === "next"
        ? nextHref
        : preview || state !== "ahead"
          ? `/learn/rules/${rule.id}`
          : null,
  });
  return {
    met: library.met,
    due: library.due.map((rule) => card(rule, "due")),
    levels: library.levels.map((level) => ({
      label: level.label,
      tier: level.tier,
      current: level.current,
      met: level.met,
      total: level.total,
      cards: level.units.flatMap((unit) => unit.rules).map((rule) => card(rule, rule.state)),
    })),
  };
}
