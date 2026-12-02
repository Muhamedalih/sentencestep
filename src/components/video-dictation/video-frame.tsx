"use client";

import { useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * How much larger YouTube's player is drawn than the box it is seen in. YouTube sizes its own writing
 * (title, channel, "More videos", its mark) in fixed pixels, so a player drawn 1.6 times larger and
 * scaled back down shows the same picture with that writing about 40% smaller.
 */
const DRAW_SCALE = 1.6;
/** YouTube switches to a larger writing style for a very wide player: the drawn player stays narrower than that. */
const MAX_DRAWN_WIDTH = 1200;

/**
 * Where YouTube's player sits inside the box the learner sees (the "videoPlayerV2" permission). The
 * player is drawn DRAW_SCALE times larger and scaled down to the box. An upright video (a Short) is
 * drawn at its own 9:16 shape across the box's whole width and centred, so it fills the box (its top
 * and bottom are cut) instead of sitting in a narrow column between two black bars.
 */
export function VideoFrame({
  hostRef,
  portrait,
}: {
  hostRef: RefObject<HTMLDivElement | null>;
  portrait: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      setSize((current) =>
        current && current.width === width && current.height === height
          ? current
          : { width, height },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Before the box is measured the player simply fills it, as it always did.
  let style: React.CSSProperties = { position: "absolute", inset: 0 };
  if (size && size.width > 0 && size.height > 0) {
    const shownWidth = size.width;
    const shownHeight = portrait ? Math.max(size.height, (size.width * 16) / 9) : size.height;
    const scale = Math.max(1, Math.min(DRAW_SCALE, MAX_DRAWN_WIDTH / shownWidth));
    style = {
      position: "absolute",
      left: 0,
      top: (size.height - shownHeight) / 2,
      width: shownWidth * scale,
      height: shownHeight * scale,
      transform: `scale(${1 / scale})`,
      transformOrigin: "0 0",
    };
  }

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden">
      <div ref={hostRef} style={style} className="[&_iframe]:size-full" />
    </div>
  );
}
