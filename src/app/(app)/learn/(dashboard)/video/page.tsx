import { redirect } from "next/navigation";

import { LaptopSection } from "@/components/laptop-visual/section";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneVideos } from "@/components/phone-visual/sections/phone-videos";
import { MarkVideoNewsSeen } from "@/components/video-dictation/mark-news-seen";
import { VideoLibrary } from "@/components/video-dictation/video-library";
import { VideoLevelLibrary } from "@/components/video-dictation/video-level-library";
import { VideoLibraryAdmin } from "@/components/video-dictation/video-library-admin";
import { isAdmin } from "@/lib/admin/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getVideoArrangement } from "@/lib/video-dictation/arrangement-store";
import { applyLevelOrder, flattenSections } from "@/lib/video-dictation/arrange";
import { arrangeVideoLessons, videoCard } from "@/lib/video-dictation/content";
import { getLibraryLessons } from "@/lib/video-dictation/factory-store";
import { videoStrings } from "@/lib/video-dictation/strings";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchFinishedVideoIds } from "@/lib/supabase/queries/video-finishes";

export const generateMetadata = () => pageMetadata("Video");

/**
 * The library of Video dictation: the videos prepared for it, in sections by kind (comedy first until an
 * Admin arranges them), behind the "videoDictation" permission (open to everyone). The "videoShelves"
 * permission swaps the grid for one sliding row per section (see ShelvesLibrary).
 * Anyone it is closed for goes back to Home. Every prepared video is open to every viewer, in the same
 * order; an Admin also gets the arrange mode; the saved arrangement is one
 * cached read shared by every visitor. Opening the library is what "seen" means for the «جديد» line on
 * Home (see MarkVideoNewsSeen). With permission laptopVisual a laptop has the phone look's page in its own
 * frame, and an Admin's page for sections and removals is at ?manage=1.
 */
export default async function VideoLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ manage?: string }>;
}) {
  const [features, locale] = await Promise.all([getEffectiveFeatures(), getLocale()]);
  if (!features.rollouts.videoDictation) redirect("/learn");
  // The dashboard layout already resolved who is looking for this request, so this costs nothing.
  // The files' lessons, then the video factory's published ones (its Admins-only ones behind "videoFactory").
  const [admin, saved, lessons] = await Promise.all([
    isAdmin(),
    getVideoArrangement(),
    getLibraryLessons(features.rollouts.videoFactory),
  ]);
  const sections = arrangeVideoLessons(lessons, saved);
  // Slim card data only: a card needs none of the sentences, and an Admin's page runs in the browser.
  const cards = Object.fromEntries(lessons.map((lesson) => [lesson.id, videoCard(lesson)]));

  // Permission videoLevelLibrary: on a phone the library is ordered by level, in the reference look;
  // the same videos in the same order as the sections, nothing more is read.
  const levelLook = features.rollouts.videoLevelLibrary;
  const phoneLook = features.rollouts.phoneVisual;
  const levelCards =
    levelLook || phoneLook
      ? applyLevelOrder(flattenSections(sections), saved?.levelOrder)
          .map((id) => cards[id])
          .filter((card) => card !== undefined)
      : [];
  // The new phone page counts what is finished at every level, so it asks the account, not this browser alone.
  const viewer = phoneLook ? await getCurrentUser() : null;
  const finished = viewer ? await fetchFinishedVideoIds(viewer.id) : null;

  const library = admin ? (
    <VideoLibraryAdmin
      sections={sections}
      defaultSections={arrangeVideoLessons(lessons, null)}
      removed={saved?.removed ?? []}
      cards={cards}
      locale={locale}
      shelves={features.rollouts.videoShelves}
      playerHeader={features.rollouts.videoHeader}
    />
  ) : (
    <VideoLibrary
      sections={sections}
      cards={cards}
      locale={locale}
      shelves={features.rollouts.videoShelves}
      playerHeader={features.rollouts.videoHeader}
    />
  );
  if (phoneLook) {
    const laptop =
      features.rollouts.laptopVisual && !(admin && (await searchParams).manage === "1");
    const videos = { cards: levelCards, finished: finished ?? [], locale, canArrange: admin };
    return (
      <>
        <MarkVideoNewsSeen />
        <PhonePage
          phone={<PhoneVideos {...videos} />}
          wide={
            laptop ? (
              <LaptopSection>
                <PhoneVideos {...videos} laptop />
              </LaptopSection>
            ) : (
              library
            )
          }
        />
      </>
    );
  }
  return (
    <>
      <MarkVideoNewsSeen />
      {levelLook && (
        <div className="md:hidden">
          <VideoLevelLibrary
            cards={levelCards}
            title={videoStrings(locale).navLabel}
            locale={locale}
            canArrange={admin}
          />
        </div>
      )}
      <div className={levelLook ? "max-md:hidden" : "contents"}>{library}</div>
    </>
  );
}
