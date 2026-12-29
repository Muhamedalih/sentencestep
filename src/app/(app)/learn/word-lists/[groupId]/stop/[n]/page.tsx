import { notFound, redirect } from "next/navigation";

import { WordStopScreen } from "@/components/word-stops/word-stop-screen";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { LEVEL_NUMBER, ruleById, ruleLevelLabel } from "@/lib/daily-rule/levels";
import { teachFor } from "@/lib/daily-rule/teach";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { fetchStoredClips } from "@/lib/sentence-bank/clips";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchLearnerRuleStates } from "@/lib/supabase/queries/learner-rules";
import { splitParts } from "@/lib/word-ladder/parts";
import { getWordGroupById } from "@/lib/word-lists";
import { getLearnerToday } from "@/lib/word-mastery/access";
import {
  partBeforeStop,
  STOP_FALLBACK_VOICE_ID,
  stopSentences,
  wordStopAt,
} from "@/lib/word-stops";
import { pageMetadata } from "@/lib/i18n/page-metadata";

/** Per learner (which rules they have met) and behind a permission. */
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Grammar stop");

/**
 * A grammar stop of the phone's words map (permission wordStops, with dailyRule: a finished stop is recorded
 * in the rule course). Stop n stands after part 2n of the topic. Full screen like a word round. Reads: the
 * topic (cached like every word page), the stop's five recordings and the learner's rule rows.
 */
export default async function WordStopPage({
  params,
}: {
  params: Promise<{ groupId: string; n: string }>;
}) {
  const { groupId, n: rawN } = await params;
  const n = /^[1-9]$/.test(rawN) ? Number(rawN) : 0;
  const stop = wordStopAt(groupId, n);
  const rule = stop ? ruleById(stop.ruleId) : undefined;
  const teach = stop ? teachFor(stop.ruleId) : undefined;
  if (!stop || !rule || !teach) notFound();

  const [features, user, locale] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
  ]);
  if (!features.rollouts.wordStops || !features.rollouts.dailyRule || !user) notFound();

  const group = await getWordGroupById(groupId, locale ?? undefined);
  if (!group) notFound();
  const [premium, admin] = await Promise.all([hasPremiumAccess(), isAdmin().catch(() => false)]);
  // A topic the learner cannot open has its stops closed too: its own page shows the lock.
  if (!group.isFree && !premium && !admin) redirect(`/learn/word-lists/${group.id}`);

  const sentences = stopSentences(stop);
  const [clips, states, todayISO] = await Promise.all([
    // Each sentence in its own voice, and in Emma's as well for the ones that voice has not recorded yet.
    fetchStoredClips(
      sentences.flatMap((sentence, index) => [
        { key: String(index), text: sentence.text, voiceId: sentence.voiceId },
        { key: `${index}:free`, text: sentence.text, voiceId: STOP_FALLBACK_VOICE_ID },
      ]),
    ).catch(() => new Map<string, string>()),
    fetchLearnerRuleStates(user.id).catch(() => []),
    getLearnerToday(),
  ]);
  const met = states.some((row) => row.ruleId === stop.ruleId);
  const clip = (index: number) => clips.get(String(index)) ?? clips.get(`${index}:free`) ?? null;
  const say = (lines: { ar: string; es: string; tr: string }) => (locale ? lines[locale] : null);

  const afterPart = partBeforeStop(n);
  const partCount = group.words.length > 0 ? splitParts(group.words).length : 0;
  const nextPart = afterPart + 1 <= partCount ? afterPart + 1 : null;

  return (
    <WordStopScreen
      locale={locale ?? null}
      topicId={group.id}
      n={n}
      levelCode={ruleLevelLabel(LEVEL_NUMBER[rule.level], features.rollouts.levelNames)}
      afterPart={afterPart}
      ruleId={rule.id}
      title={rule.title}
      idea={locale ? teach.idea[locale] : teach.idea.en}
      examples={stop.examples.map((example, index) => ({
        en: example.en,
        say: say(example.say),
        audioUrl: clip(index),
      }))}
      questions={stop.questions.map((question, index) => ({
        en: question.en,
        answer: question.answer,
        wrong: question.wrong,
        say: say(question.say),
        why: say(question.why),
        audioUrl: clip(index + 2),
      }))}
      nextPartHref={nextPart ? `/learn/word-lists/${group.id}?part=${nextPart}` : null}
      canReadMore={met || admin}
      todayISO={todayISO}
    />
  );
}
