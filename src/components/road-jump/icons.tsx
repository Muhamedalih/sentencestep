import type { ReactNode } from "react";

const PATHS = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  jump: <path fill="currentColor" d="M4 6.5l7.5 5.5L4 17.5zM12.5 6.5l7.5 5.5-7.5 5.5z" />,
  cup: (
    <>
      <path fill="currentColor" d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 5.5H4V7a3 3 0 0 0 3 3M17 5.5h3V7a3 3 0 0 1-3 3M12 14v4M8.5 20h7" />
    </>
  ),
  heart: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 20.5C5 15.5 2.5 12.2 2.5 8.7A5 5 0 0 1 12 6.6a5 5 0 0 1 9.5 2.1c0 3.5-2.5 6.8-9.5 11.8z"
    />
  ),
  speaker: (
    <>
      <path fill="currentColor" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11" />
    </>
  ),
  mic: (
    <>
      <rect fill="currentColor" x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  check: <path strokeWidth="3" d="M5 12.5l4.5 4.5L19 7" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export function JumpIcon({ name, size = 24 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
