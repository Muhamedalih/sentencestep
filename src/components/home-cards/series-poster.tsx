"use client";

import type { ReactNode } from "react";

import { EPISODE_POSTER } from "./palette";
import styles from "./episode-corner.module.css";

type PosterId = keyof typeof EPISODE_POSTER;
type Colours = (typeof EPISODE_POSTER)[PosterId];

/** Each series' drawing, on a 340×118 board; the corners stay clear for the badge and the title. */
const SCENES: Record<PosterId, (c: Colours) => ReactNode> = {
  "seven-days-of-snow": (c) => (
    <>
      <path d="M0 76 L55 40 L105 76Z M70 76 L125 30 L190 76Z" fill={c.far} />
      <path d="M60 80l12-30 12 30z M40 82l10-24 10 24z" fill={c.near} />
      <rect x="112" y="52" width="46" height="30" fill={c.solid} />
      <path d="M106 54l29-20 29 20z" fill={c.pale} />
      <rect className={styles.lamp} x="122" y="61" width="10" height="11" fill={c.glow} />
      <rect className={styles.lamp} x="140" y="61" width="10" height="11" fill={c.glow} />
    </>
  ),
  "red-book": (c) => (
    <>
      <path d="M20 22h190v58H20z" fill={c.far} />
      <path
        d="M28 36h9v44h-9z M40 30h7v50h-7z M50 40h11v40H50z M66 33h8v47h-8z M158 38h10v42h-10z M171 30h8v50h-8z M183 42h12v38h-12z"
        fill={c.near}
      />
      <ellipse
        className={styles.lamp}
        cx="115"
        cy="62"
        rx="34"
        ry="30"
        fill={c.glow}
        opacity=".14"
      />
      <rect x="102" y="42" width="27" height="40" rx="2" fill={c.solid} />
      <path d="M108 52h15M108 58h15" stroke={c.pale} strokeWidth="2" />
    </>
  ),
  "painted-house": (c) => (
    <>
      <path d="M0 80Q70 44 150 80T340 76V80Z" fill={c.far} />
      <path d="M58 82a15 18 0 1 1 30 0z M186 82a12 15 0 1 1 24 0z" fill={c.near} />
      <rect x="108" y="50" width="52" height="32" fill={c.pale} />
      <path d="M101 52l33-22 33 22z" fill={c.solid} />
      <rect x="128" y="63" width="12" height="19" fill={c.solid} />
      <rect className={styles.lamp} x="114" y="58" width="10" height="10" fill={c.glow} />
      <rect className={styles.lamp} x="144" y="58" width="10" height="10" fill={c.glow} />
    </>
  ),
  "a-car-called-betty": (c) => (
    <>
      <path d="M0 80V58h40l6-10h44l6 10h24v22z M226 80V52h20l6-12h40l6 12h42v28z" fill={c.far} />
      <rect y="80" width="340" height="4" fill={c.near} />
      <path
        d="M118 76v-10q0-5 6-6l18-3 12-12q3-3 8-3h22q5 0 8 4l9 11 10 2q6 1 6 7v10z"
        fill={c.pale}
      />
      <path d="M150 57l10-10q2-1 4-1h8v11z M176 46h7q3 0 5 3l7 8h-19z" fill={c.far} />
      <rect x="118" y="68" width="99" height="3" fill={c.solid} />
      <rect className={styles.lamp} x="212" y="62" width="5" height="4" fill={c.glow} />
      <circle cx="138" cy="78" r="7" fill={c.near} />
      <circle cx="198" cy="78" r="7" fill={c.near} />
    </>
  ),
  "the-other-me": (c) => (
    <>
      <rect x="40" y="14" width="60" height="44" fill={c.far} />
      <rect x="120" y="64" width="100" height="4" fill={c.far} />
      <rect x="166" y="68" width="8" height="16" fill={c.far} />
      <circle cx="112" cy="46" r="8" fill={c.pale} />
      <path d="M98 84Q100 58 112 56Q124 58 126 84z" fill={c.near} />
      <circle cx="228" cy="46" r="8" fill={c.pale} />
      <path d="M214 84Q216 58 228 56Q240 58 242 84z" fill={c.near} />
      <path d="M235 42q9 3 6 15q-4-7-7-10z" fill="#7a93b8" />
      <rect x="160" y="54" width="20" height="10" fill={c.solid} />
      <rect x="160" y="52" width="20" height="3" fill={c.pale} />
      <rect x="165" y="45" width="2" height="7" fill={c.pale} />
      <rect x="173" y="45" width="2" height="7" fill={c.pale} />
      <ellipse className={styles.lamp} cx="166" cy="43" rx="1.5" ry="2.5" fill={c.glow} />
      <ellipse className={styles.lamp} cx="174" cy="43" rx="1.5" ry="2.5" fill={c.glow} />
    </>
  ),
  "the-ghostwriter": (c) => (
    <>
      <rect x="230" y="18" width="50" height="46" fill={c.far} />
      <circle cx="262" cy="32" r="6" fill={c.pale} opacity=".8" />
      <rect y="80" width="340" height="4" fill={c.far} />
      <path className={styles.lamp} d="M116 38L90 80h56z" fill={c.glow} opacity=".12" />
      <path d="M96 80h22v-3H96z M106 77l8-40 3 1-8 39z" fill={c.far} />
      <path d="M104 38h24l-5-14h-14z" fill={c.solid} />
      <rect x="140" y="62" width="44" height="18" fill={c.pale} />
      <path d="M140 68h44M140 74h44" stroke={c.far} strokeWidth="1" />
      <path d="M196 80l3-8h30l3 8z" fill={c.pale} opacity=".85" />
      <rect x="200" y="70" width="28" height="2.5" fill={c.glow} />
    </>
  ),
  "dads-truck": (c) => (
    <>
      <path d="M0 84V42h44v42z M232 84V32h46v52z M286 84V50h30v34z" fill={c.far} />
      <path d="M0 52Q170 70 340 48" stroke={c.far} strokeWidth="1.5" fill="none" />
      <rect x="112" y="44" width="78" height="34" rx="3" fill={c.pale} />
      <path d="M190 54h16q6 0 8 8v16h-24z" fill={c.pale} />
      <path d="M194 58h12q4 0 5 6v2h-17z" fill={c.far} />
      <rect className={styles.lamp} x="121" y="51" width="56" height="15" fill={c.glow} />
      <path d="M117 51h64l-4-6h-56z" fill={c.solid} />
      <rect x="112" y="70" width="102" height="4" fill={c.solid} />
      <circle cx="132" cy="80" r="7" fill={c.near} />
      <circle cx="198" cy="80" r="7" fill={c.near} />
    </>
  ),
  "the-seventh-lock": (c) => (
    <>
      <path d="M40 90V60h30v30z M180 90V60h30v30z" fill={c.far} />
      <path d="M84 90V48a40 40 0 0 1 80 0v42z" fill={c.near} />
      <path d="M94 90V50a30 30 0 0 1 60 0v40z" fill={c.solid} />
      <circle className={styles.lamp} cx="124" cy="55" r="7" fill={c.glow} />
      <path className={styles.lamp} d="M121 58h6l4 17h-14z" fill={c.glow} />
      <path d="M136 42h12M136 66h12M100 42h12" stroke={c.pale} strokeWidth="3" />
    </>
  ),
};

/** What drifts over the drawing: snow falls; elsewhere a few specks of dust rise. */
function Drift({ id, colour }: { id: PosterId; colour: string }) {
  const snow = id === "seven-days-of-snow";
  return (
    <>
      {Array.from({ length: snow ? 34 : 14 }, (_unused, i) => {
        const seconds = (snow ? 3 : 5) + (i % 7) * 0.6;
        const small = i % 3 === 0;
        return (
          <i
            key={i}
            className={snow ? styles.flake : styles.mote}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDuration: `${seconds.toFixed(1)}s`,
              animationDelay: `-${((i * 0.53) % seconds).toFixed(2)}s`,
              ...(small ? { width: 2, height: 2 } : null),
              ...(snow ? null : { background: colour }),
            }}
          />
        );
      })}
    </>
  );
}

/** The series' living poster, drawn in code (no picture files); `children` sit on top of it. */
export function SeriesPoster({ seriesId, children }: { seriesId: string; children: ReactNode }) {
  const id: PosterId = seriesId in EPISODE_POSTER ? (seriesId as PosterId) : "red-book";
  const colours = EPISODE_POSTER[id];
  return (
    <span className={styles.poster} style={{ background: colours.sky }}>
      <svg
        className={styles.scene}
        viewBox="0 0 340 118"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {SCENES[id](colours)}
      </svg>
      <span aria-hidden="true">
        <Drift id={id} colour={colours.glow} />
      </span>
      <span className={styles.shade} />
      {children}
    </span>
  );
}
