"use client";

import { SERIES_ART } from "@/lib/passages/series-art";

/** A series' cover, filling the frame it is put in. */
export function Poster({ seriesId }: { seriesId: string }) {
  return (
    <svg
      viewBox="0 25 200 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: SERIES_ART[seriesId] ?? "" }}
    />
  );
}
