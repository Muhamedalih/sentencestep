import type { ReactNode } from "react";

const Icon = ({ children, width = 2 }: { children: ReactNode; width?: number }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

/** A review stop: two arrows going round. */
export const LoopIcon = () => (
  <Icon width={2.2}>
    <path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5" />
  </Icon>
);

/** The end of a stage. */
export const CupIcon = () => (
  <Icon>
    <path fill="currentColor" d="M7 4h10v5a5 5 0 0 1-10 0z" />
    <path d="M7 5.5H4V7a3 3 0 0 0 3 3M17 5.5h3V7a3 3 0 0 1-3 3M12 14v4M8.5 20h7" />
  </Icon>
);

export const TickIcon = () => (
  <Icon width={3}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

/** A review stop or an exam on the words map. */
export const CheckIcon = ({ kind, done }: { kind: "stop" | "exam"; done: boolean }) =>
  kind === "exam" ? <CupIcon /> : done ? <TickIcon /> : <LoopIcon />;
