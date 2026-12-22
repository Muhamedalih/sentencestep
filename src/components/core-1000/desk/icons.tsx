/** The small drawings of the laptop's words page (permission wordsDesk). */

export function PlayIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 4.200c0-1.200 1.300-1.900 2.300-1.300l12 7.800c.9.600.9 2 0 2.600l-12 7.800c-1 .6-2.300-.1-2.300-1.300z"
        fill="currentColor"
      />
    </svg>
  );
}

function Line({ d, size, width }: { d: string; size: number; width: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const SoundIcon = ({ size = 17 }: { size?: number }) => (
  <Line
    size={size}
    width={1.9}
    d="M5 9.500v5h3.200L13 18.500v-13L8.200 9.500zM16.500 9.200a4 4 0 0 1 0 5.600"
  />
);
export const TickIcon = ({ size = 14 }: { size?: number }) => (
  <Line size={size} width={3.2} d="M5 12.500l4.500 4.500L19 7.500" />
);
export const BackIcon = () => <Line size={17} width={2.2} d="M14.500 6l-6 6 6 6" />;
export const ArrowIcon = ({ size = 16 }: { size?: number }) => (
  <Line size={size} width={2.4} d="M5 12h14M13 6l6 6-6 6" />
);
