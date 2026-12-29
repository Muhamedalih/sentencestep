import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { LaptopSection } from "@/components/laptop-visual/section";
import { guessHalf, PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneRules } from "@/components/phone-visual/sections/phone-rules";
import { WideRules } from "@/components/phone-visual/sections/wide-rules";
import { RulesLibrary, START_NEXT_RULE_HREF } from "@/components/today/rules-library";
import { ruleCards } from "@/lib/phone-visual/rule-cards";
import { isAdmin } from "@/lib/admin/access";
import { buildLibrary } from "@/lib/daily-rule/library";
import { TIMEZONE_COOKIE, localISODateInTimeZone } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { rulesLevel } from "@/lib/level-test/reading";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchLearnerRuleStates, isMissingRulesSchema } from "@/lib/supabase/queries/learner-rules";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// What is due changes with every answer, and the list is per learner.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("My rules");

/**
 * The rule library («قواعدي»), part of the rule of the day (the dailyRule permission, Admins only until
 * it is opened): the whole course as a page of cards, the rules due today first, every rule the learner has met
 * opening its pages. For an admin every level has a tab and every rule of the course opens (a preview). Closed, or signed out: back to Home. A
 * missing learner_rules table (the migration not applied yet) reads as "no rules yet".
 */
export default async function RulesPage() {
  const [features, user, locale, language] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
    getLearnLanguage(),
  ]);
  if (!features.rollouts.dailyRule || !features.rollouts.todaySession || !user) redirect("/learn");

  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const todayISO = localISODateInTimeZone(timeZone) ?? todayLocalISODate();
  // The admin check is the one the permissions already made for this request (it is read once per request).
  const [states, progress, admin] = await Promise.all([
    fetchLearnerRuleStates(user.id).catch((error: unknown) => {
      if (!isMissingRulesSchema(error))
        console.error("[daily-rule] could not read the learner's rules", error);
      return [];
    }),
    fetchProgressCached(todayISO).catch(() => null),
    isAdmin().catch(() => false),
  ]);

  const library = buildLibrary({
    states,
    today: todayISO,
    // The German course starts at A1 for everyone: the starting level is an English one.
    level:
      language === "de"
        ? 1
        : rulesLevel(features.rollouts.levelTest, user.levelTest, progress?.startingLevel),
    locale,
    preview: admin,
    language,
    oneName: features.rollouts.levelNames,
  });
  const page = { library, locale, preview: admin, wall: features.rollouts.rulesWall };
  if (!features.rollouts.phoneVisual) return <RulesLibrary {...page} />;
  const phone = (
    <PhoneRules
      {...ruleCards(library, { locale, preview: admin, nextHref: START_NEXT_RULE_HREF })}
    />
  );
  if (features.rollouts.laptopVisual)
    return <PhonePage phone={phone} wide={<LaptopSection>{phone}</LaptopSection>} />;
  return (
    <PhonePage
      phone={phone}
      wide={(await guessHalf()) === "phone" ? <WideRules {...page} /> : <RulesLibrary {...page} />}
    />
  );
}
