/** The line icons of the phone look (permission phoneVisual), the mock-up's own drawings. */

const PATHS = {
  home: "M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19zM9.5 20v-6h5v6",
  book: "M12 6.5C10 5 7 4.5 3.5 4.5v13c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-13C17 4.5 14 5 12 6.5zM12 6.5v13",
  ear: "M4 15v-2.5a8 8 0 0 1 16 0V15M5 14h.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2zM18.5 14h.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-.5a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2z",
  play: "M7 4.5l12 7.5-12 7.5z",
  list: "M11 6h9M11 12h9M11 18h9M4 6l1.3 1.3L7.8 4.8M4 12l1.3 1.3 2.5-2.5M4 18l1.3 1.3 2.5-2.5",
  down: "M6 9l6 6 6-6",
  up: "M6 15l6-6 6 6",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  close: "M6 6l12 12M18 6L6 18",
  gear: "M4 7.5h8.9M17.5 7.5H20M4 16.5h2.5M11.1 16.5H20M17.5 7.5a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0zM11.1 16.5a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0z",
  sound: "M5 9.5v5h3.2L13 18.5v-13L8.2 9.5zM16.5 9.2a4 4 0 0 1 0 5.6",
  replay: "M5 12a7 7 0 1 0 2.2-5.1M5 4.5V8h3.5",
  warn: "M12 4.5L21 19.5H3zM12 10.5v4M12 17h.01",
  lock: "M8.2 11h7.6a2.2 2.2 0 0 1 2.2 2.2v4.1a2.2 2.2 0 0 1-2.2 2.2H8.2A2.2 2.2 0 0 1 6 17.3v-4.1A2.2 2.2 0 0 1 8.2 11zM8.5 11V8.2a3.5 3.5 0 0 1 7 0V11",
  save: "M7 4h10v16l-5-4-5 4z",
  insta:
    "M8.5 4h7A4.5 4.5 0 0 1 20 8.5v7a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 15.5v-7A4.5 4.5 0 0 1 8.5 4zM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0z",
  globe:
    "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0zM3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.500c-2.5-2.5-3.5-5.3-3.5-8.500s1-6 3.5-8.500z",
  level: "M5 19v-4M12 19V10M19 19V5",
  moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z",
  bell: "M6 16.5V11a6 6 0 0 1 12 0v5.500l1.5 1.5h-15zM10 20.5h4",
  copy: "M11 8.5h6a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-6A2.5 2.5 0 0 1 8.5 17v-6A2.5 2.5 0 0 1 11 8.500zM15.5 5.5a1.5 1.5 0 0 0-1.5-1.5H6A2 2 0 0 0 4 6v8a1.5 1.5 0 0 0 1.5 1.5",
  flame:
    "M12 20.5c-4 0-6.5-2.6-6.5-6 0-3.2 2.3-5 4-7.2C10.7 5.700 11.2 4.5 12.3 3c.6 2.2 1.8 3.5 3.3 5.3 1.6 1.9 2.9 3.8 2.9 6.2 0 3.4-2.5 6-6.5 6z",
  bolt: "M13 3.5L5.5 13.5H11L10 20.5l8-10.5h-5.5z",
  star: "M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7 9.6 9z",
} as const;

export type PvIconName = keyof typeof PATHS;

export function PvIcon({
  name,
  size = 20,
  width = 1.8,
}: {
  name: PvIconName;
  size?: number;
  width?: number;
}) {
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
      <path d={PATHS[name]} />
    </svg>
  );
}
