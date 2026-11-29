"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  sendAnnouncementTest,
  sendAnnouncementToEveryone,
  type AnnouncementActionResult,
} from "@/lib/admin/announcement-actions";

export function AnnouncementControls({
  people,
  seriesOpen,
}: {
  people: number;
  seriesOpen: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AnnouncementActionResult | null>(null);

  function run(action: () => Promise<AnnouncementActionResult>) {
    setResult(null);
    setConfirming(false);
    startTransition(async () => setResult(await action()));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => run(sendAnnouncementTest)}
        >
          Send a test to me only
        </Button>
        {confirming ? (
          <>
            <Button
              type="button"
              disabled={isPending}
              onClick={() => run(sendAnnouncementToEveryone)}
            >
              Yes, send it to {people} people now
            </Button>
            <Button type="button" variant="outline" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button
            type="button"
            disabled={isPending || !seriesOpen || people === 0}
            onClick={() => setConfirming(true)}
          >
            Send to everyone
          </Button>
        )}
      </div>

      {!seriesOpen && (
        <p className="text-muted-foreground text-sm">
          «Send to everyone» stays off until the series are open to everyone.
        </p>
      )}
      {isPending && <p className="text-muted-foreground text-sm">Sending…</p>}
      {result && (
        <p className={result.error ? "text-destructive text-sm" : "text-sm"} role="status">
          {result.error ?? result.success}
        </p>
      )}
    </div>
  );
}
