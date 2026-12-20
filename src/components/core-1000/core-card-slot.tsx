"use client";

import dynamic from "next/dynamic";

/**
 * Screen A of «الأساس» (permission core1000) where it is opened: loaded as its own small piece, so the
 * list behind it (a thousand words) is fetched only by a learner who has the permission.
 */
const Card = dynamic(() => import("./core-card").then((module) => module.CoreCard), {
  ssr: false,
  loading: () => <div style={{ height: 236 }} aria-hidden="true" />,
});

const Heading = dynamic(() => import("./core-card").then((module) => module.CoreTopicsHeading), {
  ssr: false,
});

export function CoreCardSlot({
  fromSession = false,
  className,
  heading = true,
}: {
  fromSession?: boolean;
  className?: string;
  /** «المواضيع · للإثراء بعد الأساس» under the card. */
  heading?: boolean;
}) {
  return (
    <div className={className}>
      <Card fromSession={fromSession} />
      {heading && <Heading />}
    </div>
  );
}
