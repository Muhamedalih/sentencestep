import type { ReactNode } from "react";

/**
 * Shows `on` instead of `off` where the spark identity (permission "sparkIdentity") is open, by CSS
 * alone (layout/spark-style.tsx sets `--spark-swap-on` / `--spark-swap-off`), so server pages and
 * loading screens that cannot ask for the permission still switch. Both wrappers are
 * `display: contents`, so the layout is the same as if the chosen child stood there alone.
 */
export function SparkSwap({ off, on }: { off: ReactNode; on: ReactNode }) {
  return (
    <>
      <div style={{ display: "var(--spark-swap-off, contents)" }}>{off}</div>
      <div style={{ display: "var(--spark-swap-on, none)" }}>{on}</div>
    </>
  );
}
