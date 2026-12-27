import { PassagesSectionCard } from "@/components/home-cards/section-cards";
import { openablePassages } from "@/lib/passages/access";
import type { PassagesHomeData } from "@/lib/passages/home-card";
import { homeCardPick } from "@/lib/passages/progress";
import { fetchGermanPassageSummaries, fetchPassageProgress } from "@/lib/passages/queries";

/** The German passage to read next, for the German Home's card. */
export async function germanPassageCard(
  userId: string | null,
  canOpenPremium: boolean,
): Promise<PassagesHomeData | null> {
  try {
    const [summaries, progress] = await Promise.all([
      fetchGermanPassageSummaries(),
      userId ? fetchPassageProgress(userId) : Promise.resolve([]),
    ]);
    // A Premium passage opens for subscribers and admins only, like the English ones.
    const pick = homeCardPick(
      openablePassages(summaries, canOpenPremium),
      new Map(progress.map((entry) => [entry.passageId, entry])),
    );
    if (!pick) return null;
    const { passage } = pick;
    return {
      mode: pick.mode,
      sectionsDone: pick.sectionsDone,
      passage: {
        id: passage.id,
        order: passage.order,
        level: passage.level,
        tone: passage.tone,
        title: passage.title,
        titleAr: passage.titleAr,
        summary: passage.summary,
        summaryAr: passage.summaryAr,
        minutes: passage.estimatedMinutes,
        sectionCount: passage.sectionCount,
        posterUrl: passage.posterUrl,
      },
    };
  } catch (error) {
    console.error("[german-home] passage card failed", error);
    return null;
  }
}

/** The Passages card of the German Home in the English look (permission germanSame). */
export async function GermanPassagesSlot({
  userId,
  canOpenPremium,
}: {
  userId: string | null;
  canOpenPremium: boolean;
}) {
  const data = await germanPassageCard(userId, canOpenPremium);
  return data ? (
    <PassagesSectionCard data={data} index={3} className="flex-1 basis-[20rem] xl:min-h-[17rem]" />
  ) : null;
}
