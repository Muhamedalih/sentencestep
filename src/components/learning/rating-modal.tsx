"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Star } from "lucide-react";

import {
  FacesRatingCard,
  toFaceLevel,
  useFacesStrings,
} from "@/components/feedback/faces-rating-card";
import { Button } from "@/components/ui/button";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { clarityRating } from "@/lib/clarity";
import { submitAppRatingAction } from "@/lib/feedback/actions";
import {
  getOrCreateAnonId,
  markRatedApp,
  markRatedPassages,
  markRatedVideo,
} from "@/lib/feedback/rating-storage";
import { SERIES_RATING_PREFIX } from "@/lib/feedback/rating-record";
import { languageOfContentId } from "@/lib/learn-language";
import { popIn, transitions } from "@/lib/motion";
import { seriesRatingCopy } from "@/lib/passages/series";
import { cn } from "@/lib/utils";
import { videoRatingCopy } from "@/lib/video-dictation/strings";
import type { LearningMode } from "@/types/content";

const MAX_COMMENT_LENGTH = 2000;

/**
 * The actual rating + comment card — five stars, or five faces with the faceRatings permission —
 * the one visual/interaction surface
 * shared by both RatingPrompt's one-time automatic pop-up (after a
 * learner's second lesson ever) and Settings' always-available "Rate
 * SentenceStep" card (RateAppCard). Purely controlled: owns none of the
 * "should this even be offered right now" decision — that's each caller's
 * job (see RatingPrompt's own doc comment for the automatic case's
 * one-time gate). A successful submit always calls markRatedApp()
 * regardless of which caller opened this, so rating from Settings also
 * retires the automatic prompt for good — there's no reason to still nag a
 * learner who already told us what they think.
 *
 * With mode "passages" it is the Passages section's own card instead (see
 * PassageRatingPrompt): the question is about that section, its words come
 * from t.passages.rating, and a submit retires only that card's own one-time
 * gate — a learner who rated Passages still gets asked about the app itself.
 *
 * With mode "words" it was opened by the words review's quiet row of stars (see StoryRatingRow's
 * `question`): the question is about «كلماتي», its words come from t.myWords.rating, and a submit
 * retires no card at all.
 *
 * With mode "stories" it was opened by a story's quiet row of stars (see
 * StoryRatingRow): the question is about that story, and the words come from
 * t.lesson.storyEnd.rating — the app-wide wording would ask about the whole
 * app and say the message never comes back, which a row that is always there
 * contradicts.
 */
export function RatingModal(props: RatingModalProps) {
  // With the faceRatings permission the card shows five faces (see FacesRatingCard), the look of the
  // Words rounds' card; without it, the five stars it always had.
  const { rollouts } = useFeatures();
  return rollouts.faceRatings ? <FacesRatingModal {...props} /> : <StarsRatingModal {...props} />;
}

export interface RatingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lessonId: string;
  /** "settings" identifies a rating given from the always-available Settings card rather than right after a real lesson; "passages" is the Passages section's own card (the lessonId is then the passage). */
  mode: LearningMode | "settings" | "passages" | "words" | "video" | "series";
  /** The stars already chosen when it opens — for a caller that took the first tap itself (a story's quiet row of stars, see StoryRatingRow). */
  initialRating?: number;
  /** Called with the rating once it has been sent. */
  onSubmitted?: (rating: number) => void;
}

type Locale = ReturnType<typeof useLocale>["locale"];
type Dictionary = ReturnType<typeof useLocale>["t"];

/** The headline and words of the card for one section: the app's own, or the section's that opened it. */
function sectionCopy(mode: RatingModalProps["mode"], t: Dictionary, locale: Locale) {
  return mode === "series"
    ? { ...t.rateApp, ...seriesRatingCopy(locale) }
    : mode === "passages"
      ? { ...t.rateApp, ...t.passages.rating }
      : mode === "words"
        ? { ...t.rateApp, ...t.myWords.rating }
        : mode === "video"
          ? { ...t.rateApp, ...videoRatingCopy(locale) }
          : mode === "stories"
            ? { ...t.rateApp, ...t.lesson.storyEnd.rating }
            : t.rateApp;
}

/**
 * Sends a rating and retires the one-time gate it belongs to. A rating of one section retires only
 * that section's own card; the words review's quiet row (a rating of «كلماتي») retires nothing: a
 * learner who rated it is still asked about the app.
 */
function sendRating({
  rating,
  comment,
  email,
  lessonId,
  mode,
  locale,
  isGuest,
}: {
  rating: number;
  comment: string;
  email: string;
  lessonId: string;
  mode: RatingModalProps["mode"];
  locale: Locale;
  isGuest: boolean;
}) {
  clarityRating(rating);
  void submitAppRatingAction({
    rating,
    comment,
    // The series' rating travels as a Passages one with its prefix (see SERIES_RATING_PREFIX).
    lessonId: mode === "series" ? `${SERIES_RATING_PREFIX}${lessonId}` : lessonId,
    mode: mode === "series" ? "passages" : mode,
    locale,
    anonId: getOrCreateAnonId(),
    contactEmail: isGuest ? email : undefined,
  });
  const language = languageOfContentId(lessonId);
  // The series card retires itself the moment it is shown (see SeriesRatingPrompt).
  if (mode === "passages") markRatedPassages(language);
  else if (mode === "video") markRatedVideo();
  else if (mode !== "words" && mode !== "series") markRatedApp(language);
}

/** The same card with five faces: the section's headline, the faces' own words, and the same sending. */
function FacesRatingModal({
  open,
  onOpenChange,
  lessonId,
  mode,
  initialRating = 0,
  onSubmitted,
}: RatingModalProps) {
  const { t, locale } = useLocale();
  const copy = sectionCopy(mode, t, locale);
  const faces = useFacesStrings();
  // A signed-in learner is answered at their account email, so only a guest is asked for one.
  const isGuest = useAuthUserId() === null;
  return (
    <FacesRatingCard
      open={open}
      title={copy.headline}
      subtitle={faces.subtitle}
      copy={faces}
      initialLevel={toFaceLevel(initialRating)}
      emailPlaceholder={isGuest ? t.rateApp.emailPlaceholder : undefined}
      thanksMs={1800}
      onSend={(level, comment, email) => {
        sendRating({ rating: level, comment, email, lessonId, mode, locale, isGuest });
        onSubmitted?.(level);
      }}
      onSkip={() => onOpenChange(false)}
      onDone={() => onOpenChange(false)}
    />
  );
}

function StarsRatingModal({
  open,
  onOpenChange,
  lessonId,
  mode,
  initialRating = 0,
  onSubmitted,
}: RatingModalProps) {
  const { t, locale } = useLocale();
  const copy = sectionCopy(mode, t, locale);
  // A signed-in learner is answered at their account email, so only a guest is asked for one.
  const isGuest = useAuthUserId() === null;
  const prefersReducedMotion = useReducedMotion();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // A fresh form every time this opens — a previous rating/comment/thanks
  // state should never linger into the next time it's opened.
  useEffect(() => {
    if (!open) return;
    setRating(initialRating);
    setComment("");
    setEmail("");
    setSubmitted(false);
    // Only a (re)opening starts the form afresh, never a change of initialRating while it is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleSkip() {
    onOpenChange(false);
  }

  function handleSubmit() {
    if (rating === 0) return;
    sendRating({ rating, comment, email, lessonId, mode, locale, isGuest });
    onSubmitted?.(rating);
    setSubmitted(true);
    window.setTimeout(() => onOpenChange(false), 1800);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transitions.snappy}
          role="dialog"
          aria-modal="true"
          aria-label={copy.headline}
        >
          <motion.div
            variants={prefersReducedMotion ? undefined : popIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#16161c] p-6 text-center text-white shadow-2xl"
          >
            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-2">
                <div className="bg-primary/15 text-primary flex size-11 items-center justify-center rounded-full">
                  <Check className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold">{copy.thanksTitle}</h3>
                <p className="text-sm text-white/60">{copy.thanksBody}</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h3 className="text-[17px] font-bold text-balance">{copy.headline}</h3>
                <p className="text-sm leading-relaxed text-white/60">{copy.subtitle}</p>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i)}
                      aria-label={(i === 1
                        ? t.rateApp.starLabelSingular
                        : t.rateApp.starLabelPlural
                      ).replace("{n}", String(i))}
                      className="p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={cn(
                          "size-7 transition-colors",
                          i <= rating
                            ? "fill-[var(--gold-star,var(--primary))] text-[var(--gold-star,var(--primary))]"
                            : "text-white/25",
                        )}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  id="rating-modal-comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value.slice(0, MAX_COMMENT_LENGTH))}
                  placeholder={copy.commentPlaceholder}
                  className="focus:border-primary min-h-16 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-base text-white placeholder:text-white/35 focus:outline-none md:text-sm"
                />
                {isGuest && (
                  <input
                    id="rating-modal-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    dir="ltr"
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t.rateApp.emailPlaceholder}
                    className="focus:border-primary w-full rounded-xl border border-white/10 bg-white/5 p-3 text-base text-white placeholder:text-white/35 focus:outline-none md:text-sm"
                  />
                )}
                <div className="flex gap-2.5">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleSkip}
                    className="flex-1 border border-white/10 text-white/70 hover:bg-white/5 hover:text-white"
                  >
                    {t.rateApp.skip}
                  </Button>
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={rating === 0}
                    className="flex-1"
                  >
                    {t.rateApp.submit}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
