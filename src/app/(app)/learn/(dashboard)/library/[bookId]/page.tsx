import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { BookOverview } from "@/components/app/book-overview";
import { canOpenLibrary } from "@/lib/library/access";
import { fetchBookProgressAction } from "@/lib/book-progress/actions";
import { deriveChapterStates } from "@/lib/book-progress/chapter-state";
import { fetchMyBookRatingAction } from "@/lib/book-progress/rating-actions";
import { getLocale } from "@/lib/i18n/get-locale";
import { fetchBookContentCounts, fetchBookSections } from "@/lib/supabase/queries/book-content";
import { fetchBookById } from "@/lib/supabase/queries/library";
import { fetchBookRatingSummary } from "@/lib/supabase/queries/book-ratings";
import { createPublicClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookId: string }>;
}): Promise<Metadata> {
  const { bookId } = await params;
  const book = await fetchBookById(bookId);
  return book ? { title: book.title } : pageMetadata("Book");
}

export default async function BookOverviewPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  // The Library (Books and Novels) is for admins, and for subscribers once the "libraryGift"
  // permission is open for them (see canOpenLibrary) — checked first,
  // before any of this page's other queries run, so a regular learner never
  // pays for them.
  if (!(await canOpenLibrary())) redirect("/learn");

  const { bookId } = await params;
  // One shared client for every library/book-content query this page fires —
  // see library.ts's fetchCategories doc comment for why a separate
  // createPublicClient() per query must be avoided within one request.
  const supabase = isSupabaseConfigured() ? createPublicClient() : undefined;
  const locale = await getLocale();
  const book = await fetchBookById(bookId, supabase, locale);
  if (!book) notFound();

  // countsPromise is shared with fetchBookProgressAction below instead of
  // each independently calling fetchBookContentCounts — same duplicate-query
  // fix as the Home dashboard's identical book-progress-counts pattern (see
  // fetchBookProgressAction's own doc comment): without this, every Book
  // Overview view fired the exact same book_sections/book_sentences count
  // query twice.
  const countsPromise = fetchBookContentCounts(bookId, supabase);
  const [counts, progress, sections, ratingSummary, myRating] = await Promise.all([
    countsPromise,
    fetchBookProgressAction(bookId, countsPromise),
    fetchBookSections(bookId, locale ?? undefined),
    fetchBookRatingSummary(bookId, supabase),
    fetchMyBookRatingAction(bookId),
  ]);
  const chapterStates = deriveChapterStates(sections, progress);

  return (
    <BookOverview
      book={book}
      sectionCount={counts.sectionCount}
      sentenceCount={counts.sentenceCount}
      progress={progress}
      chapterStates={chapterStates}
      ratingSummary={ratingSummary}
      myRating={myRating}
    />
  );
}
