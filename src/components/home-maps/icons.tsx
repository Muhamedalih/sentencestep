import type { ReactNode } from "react";

const PATHS = {
  film: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M8 5v14M16 5v14" />
    </>
  ),
  words: <path d="M4 6h10M4 12h16M4 18h12" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  skip: <path d="M5 7l5 5-5 5M12 7l5 5-5 5" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  story: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M3 7h3M3 12h3M3 17h3" />
    </>
  ),
  video: <path d="M6 4l14 8-14 8z" />,
  text: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="5" height="7" rx="2" />
      <rect x="16" y="14" width="5" height="7" rx="2" />
    </>
  ),
  down: <path d="M6 9l6 6 6-6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
      <path d="M4 19V5" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type MapIconName = keyof typeof PATHS;

export function MapIcon({ name, size = 20 }: { name: MapIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "check" ? 3.2 : name === "skip" ? 2.8 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
