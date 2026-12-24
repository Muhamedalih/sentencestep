"use client";

import { useState, useTransition } from "react";

import { Switch } from "@/components/ui/switch";
import { answerAr } from "@/lib/admin/arabic";
import { setRatingsSettings } from "@/lib/admin/ratings-actions";
import { PUBLIC_REVIEWS_MAX } from "@/lib/feedback/reviews-display";
import type { RatingsSettings } from "@/lib/feedback/ratings-settings";

/** The two on/off switches for showing ratings to visitors. Each change saves at once and takes effect on the site immediately. */
export function RatingsDisplaySettings({
  initial,
  proofPreview,
  approvedWithComment,
}: {
  initial: RatingsSettings;
  /** How many approved ratings have a comment — the ones the public box can show. */
  approvedWithComment: number;
  /** What the /upgrade line would say right now, or why it can't show yet. */
  proofPreview: string;
}) {
  const [settings, setSettings] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function change(patch: Partial<RatingsSettings>) {
    const previous = settings;
    const next = { ...settings, ...patch };
    setSettings(next);
    setError(null);
    startTransition(async () => {
      const result = await setRatingsSettings(next);
      if (result.error) {
        setSettings(previous);
        setError(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold">المتوسط في صفحة الاشتراك</p>
          <p className="text-muted-foreground text-sm">
            يعرض المتوسط الحقيقي وعدد التقييمات، بدون المؤرشفة. يُقرَّب للأسفل دائمًا.
          </p>
          <p className="mt-1 text-sm">المكتوب الآن: {proofPreview}</p>
        </div>
        <Switch
          aria-label="إظهار المتوسط في صفحة الاشتراك"
          checked={settings.showRatingProof}
          disabled={isPending}
          onChange={(event) => change({ showRatingProof: event.target.checked })}
        />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold">صندوق آراء المتعلمين</p>
          <p className="text-muted-foreground text-sm">
            يعرض التقييمات التي ضغطت عليها «اعرضه في الموقع» واحدًا بعد آخر، في صفحة الاشتراك وأول
            شاشة للزائر. إطفاؤه يخفيها كلها مرة واحدة.
          </p>
          <p className="mt-1 text-sm">
            المعروض بتعليق: {approvedWithComment}
            {approvedWithComment > PUBLIC_REVIEWS_MAX && ` (يظهر أحدث ${PUBLIC_REVIEWS_MAX} فقط)`}
          </p>
        </div>
        <Switch
          aria-label="إظهار صندوق آراء المتعلمين"
          checked={settings.showPublicRatings}
          disabled={isPending}
          onChange={(event) => change({ showPublicRatings: event.target.checked })}
        />
      </div>

      {error && (
        <p role="alert" className="text-danger text-sm">
          {answerAr(error)}
        </p>
      )}
    </div>
  );
}
