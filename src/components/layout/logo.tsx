import { SPARK_PINK } from "@/components/spark/geometry";
import { SparkPaths } from "@/components/spark/spark-shape";
import { cn } from "@/lib/utils";

import { LogoSparkBlink } from "./logo-spark-blink";

/**
 * The mark: the installed app icon itself — three word-shaped bars climbing like
 * stairs, light on an ink tile — identical to public/favicon.svg and the
 * public/icon-*.png files, so the in-app logo and the tab/app icon match.
 *
 * With the spark identity (permission "sparkIdentity", reports/spark-identity-2026-12-18.html)
 * the steps move down a little and «شرارة» stands on the top one, her eyes blinking. Both drawings
 * are here and the permission's style (layout/spark-style.tsx) picks one through `--spark-on` /
 * `--spark-off`, so pages that cannot ask for the permission show today's mark unchanged.
 */
export function LogoMark({ className, eyes = true }: { className?: string; eyes?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" style={{ fill: "var(--th-logo, #2F2A7A)" }} />
      <g
        transform="translate(8 8)"
        style={{ fill: "var(--th-logo-bars, #F4F3FB)", display: "var(--spark-off, inline)" }}
      >
        <rect x="5" y="33" width="17" height="7.5" rx="3.75" />
        <rect x="15.5" y="20.25" width="17" height="7.5" rx="3.75" />
        <rect x="26" y="7.5" width="17" height="7.5" rx="3.75" />
      </g>
      <g style={{ display: "var(--spark-on, none)" }}>
        <g style={{ fill: "var(--th-logo-bars, #F4F3FB)" }}>
          <rect x="12.5" y="48.5" width="17" height="7.5" rx="3.75" />
          <rect x="23" y="36.5" width="17" height="7.5" rx="3.75" />
          <rect x="33.5" y="24.5" width="17" height="7.5" rx="3.75" />
        </g>
        <g transform="translate(32.5 2.4) scale(.2)">
          {eyes ? (
            <LogoSparkBlink>
              <SparkPaths fill={SPARK_PINK} />
            </LogoSparkBlink>
          ) : (
            <SparkPaths fill={SPARK_PINK} face="none" />
          )}
        </g>
      </g>
    </svg>
  );
}

export function Logo({
  className,
  size = "default",
}: {
  className?: string;
  /** "sm" is for the lesson session's corner header — a bit smaller than the default (site nav) size, not a tiny badge. */
  size?: "default" | "sm";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tracking-tight",
        size === "sm" ? "gap-1.5 text-[18px]" : "gap-1.5 text-base",
        className,
      )}
    >
      <LogoMark className={cn("shrink-0", size === "sm" ? "size-[24px]" : "size-7")} />
      {/* With the spark identity: Fredoka and a pink full stop, «SentenceStep.». */}
      <span dir="ltr" style={{ fontFamily: "var(--spark-wordmark, inherit)" }}>
        SentenceStep
        <span style={{ display: "var(--spark-on, none)", color: "var(--spark, #FF3D6E)" }}>.</span>
      </span>
    </span>
  );
}
