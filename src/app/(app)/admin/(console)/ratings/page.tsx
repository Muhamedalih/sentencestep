import type { Metadata } from "next";

import { InboxPage } from "@/components/admin/console/inbox-page";
import { ChipLink, Figures, Fold } from "@/components/admin/console/ui";
import { NotConfiguredNotice } from "@/components/admin/not-configured-notice";
import { PaginationControls } from "@/components/admin/pagination-controls";
import { RatingsDisplaySettings } from "@/components/admin/ratings-display-settings";
import { RatingsImportForm } from "@/components/admin/ratings-import-form";
import {
  parseRatingsFilter,
  RATINGS_PAGE_SIZE,
  RATINGS_SECTIONS,
  ratingLanguage,
  ratingsFilterParams,
  type RatingsFilter,
  type RatingsSource,
} from "@/lib/admin/ratings-domain";
import {
  countAppRatingsBySection,
  countUnreadRatings,
  getAppRatingsOverview,
  listAppRatings,
} from "@/lib/admin/ratings-queries";
import { getRatingsSettings } from "@/lib/feedback/ratings-settings";
import { buildRatingsProof, MIN_RATINGS_TO_QUOTE } from "@/lib/stats/ratings-proof";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "التقييمات" };

const SOURCES: readonly { value: RatingsSource; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "app", label: "التطبيق" },
  { value: "passages", label: "النصوص" },
  { value: "video", label: "الفيديو" },
  { value: "series", label: "المسلسلات" },
  { value: "words", label: "كلماتي" },
  { value: "rounds", label: "جولات الكلمات" },
];

const SECTION_LABEL: Record<(typeof RATINGS_SECTIONS)[number], string> = {
  all: "كل التطبيق",
  normal: "الدروس اليومية",
  stories: "القصص",
  settings: "الإعدادات",
};

const STARS = [5, 4, 3, 2, 1] as const;

/** A link to this page with one part of the filter changed; the page number always restarts at 1. */
function hrefWith(filter: RatingsFilter, change: Record<string, string | undefined>): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...ratingsFilterParams(filter), ...change })) {
    if (value) query.set(key, value);
  }
  const text = query.toString();
  return text ? `/admin/ratings?${text}` : "/admin/ratings";
}

function sourceLabel(mode: string, lessonId: string): string {
  const german = ratingLanguage(lessonId) === "de" ? " · ألماني" : "";
  return `${mode}${lessonId && lessonId !== mode ? ` · ${lessonId}` : ""}${german}`;
}

/** What learners rated and wrote. The list shows the ones with a comment unless asked for all. */
export default async function AdminRatingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (!isSupabaseConfigured()) return <NotConfiguredNotice />;

  const filter = parseRatingsFilter(await searchParams);
  const [{ ratings, totalCount }, unread, overview, siteOverview, settings, sections] =
    await Promise.all([
      listAppRatings(filter),
      countUnreadRatings(),
      getAppRatingsOverview(filter.source, filter.section, filter.language),
      // The average quoted on the site is the app's own ratings only, whatever is being looked at.
      getAppRatingsOverview("app", "all", null),
      getRatingsSettings(),
      countAppRatingsBySection(filter.language),
    ]);
  const proof = buildRatingsProof(siteOverview.perStar);
  const refined =
    filter.view !== "active" ||
    filter.stars !== null ||
    filter.language !== null ||
    filter.userType !== null ||
    filter.section !== "all";

  return (
    <InboxPage
      kind="ratings"
      empty="لا توجد تقييمات بهذا الاختيار."
      unread={unread}
      toolbar={
        <div className="flex flex-wrap gap-2">
          {SOURCES.map((source) => (
            <ChipLink
              key={source.value}
              href={hrefWith(filter, {
                source: source.value === "all" ? undefined : source.value,
                section: undefined,
              })}
              active={filter.source === source.value}
            >
              {source.label}
            </ChipLink>
          ))}
          <ChipLink
            href={hrefWith(filter, { comments: filter.commentOnly ? "all" : undefined })}
            active={filter.commentOnly}
          >
            بتعليق فقط
          </ChipLink>
        </div>
      }
      items={ratings.map((rating) => ({
        id: rating.id,
        email: rating.contactEmail || null,
        name: rating.userType === "member" ? "مسجل" : "زائر",
        at: rating.createdAt,
        status: rating.status,
        context: `${sourceLabel(rating.mode, rating.lessonId)} · ${
          rating.userType === "member" ? "مسجل" : "زائر"
        } · ${rating.locale.toUpperCase()}${rating.isPublic ? " · معروض في الموقع" : ""}`,
        body: rating.comment,
        stars: rating.rating,
        isPublic: rating.isPublic,
        displaySeconds: rating.displaySeconds,
        replySubject: "Thanks for rating SentenceStep",
      }))}
    >
      <PaginationControls
        page={filter.page}
        pageSize={RATINGS_PAGE_SIZE}
        totalCount={totalCount}
        basePath="/admin/ratings"
        searchParams={ratingsFilterParams(filter)}
        arabic
      />
      <Fold title="المتوسط وفلاتر أكثر" open={refined}>
        <Figures
          items={[
            { label: "المتوسط من 5", value: overview.average?.toFixed(1) ?? null },
            { label: "تقييمات", value: overview.count },
            { label: "بتعليق", value: overview.commentCount },
            { label: "معروضة في الموقع", value: overview.publicCount },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <ChipLink href={hrefWith(filter, { view: undefined })} active={filter.view === "active"}>
            الحالية
          </ChipLink>
          <ChipLink href={hrefWith(filter, { view: "public" })} active={filter.view === "public"}>
            المعروضة في الموقع
          </ChipLink>
          <ChipLink
            href={hrefWith(filter, { view: "archived" })}
            active={filter.view === "archived"}
          >
            المؤرشفة
          </ChipLink>
        </div>
        <div className="flex flex-wrap gap-2">
          <ChipLink href={hrefWith(filter, { stars: undefined })} active={filter.stars === null}>
            كل النجوم
          </ChipLink>
          {STARS.map((star) => (
            <ChipLink
              key={star}
              href={hrefWith(filter, { stars: String(star) })}
              active={filter.stars === star}
            >
              {star} ★ ({overview.perStar[star - 1]})
            </ChipLink>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {RATINGS_SECTIONS.map((section) => (
            <ChipLink
              key={section}
              href={hrefWith(filter, {
                source: "app",
                section: section === "all" ? undefined : section,
              })}
              active={filter.source === "app" && filter.section === section}
            >
              {SECTION_LABEL[section]} ({sections[section]})
            </ChipLink>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              [null, "الإنجليزية والألمانية"],
              ["en", "الإنجليزية"],
              ["de", "الألمانية"],
            ] as const
          ).map(([value, label]) => (
            <ChipLink
              key={label}
              href={hrefWith(filter, { lang: value ?? undefined })}
              active={filter.language === value}
            >
              {label}
            </ChipLink>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              [null, "الجميع"],
              ["member", "المسجلون"],
              ["guest", "الزوار"],
            ] as const
          ).map(([value, label]) => (
            <ChipLink
              key={label}
              href={hrefWith(filter, { type: value ?? undefined })}
              active={filter.userType === value}
            >
              {label}
            </ChipLink>
          ))}
        </div>
      </Fold>
      <Fold title="ماذا يظهر من التقييمات في الموقع">
        <RatingsDisplaySettings
          initial={settings}
          proofPreview={
            proof
              ? `“${proof.average.toFixed(1)} average from ${proof.count}+ ratings”`
              : `لا شيء بعد، يحتاج ${MIN_RATINGS_TO_QUOTE} تقييمات على الأقل`
          }
          approvedWithComment={siteOverview.publicWithCommentCount}
        />
      </Fold>
      <Fold title="استيراد التقييمات من ملف Google القديم">
        <RatingsImportForm />
      </Fold>
    </InboxPage>
  );
}
