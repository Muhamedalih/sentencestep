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
  "six-penguins": (c) => (
    <>
      <path d="M0 80Q84 62 170 74T340 68V84H0Z" fill={c.far} />
      <circle className={styles.lamp} cx="252" cy="32" r="10" fill={c.glow} opacity=".9" />
      <path d="M78 88q16-16 44-12 34-12 66 2 20-2 30 10z" fill={c.near} />
      {[
        [100, 79, 0.9],
        [121, 76, 1],
        [143, 74, 1.12],
        [165, 76, 1],
        [185, 80, 0.9],
        [204, 84, 0.62],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx="0" cy="-13" rx="8.5" ry="13" fill={c.solid} />
          <circle cx="0" cy="-25" r="7" fill={c.solid} />
          <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" fill={c.pale} />
          <circle cx="-2.4" cy="-25.5" r="1.9" fill={c.pale} />
          <circle cx="2.4" cy="-25.5" r="1.9" fill={c.pale} />
        </g>
      ))}
    </>
  ),
  "one-goal-season": (c) => (
    <>
      <path d="M150 80Q220 34 340 80Z" fill={c.far} />
      <path d="M236 58q0-13 5-13t5 13z" fill={c.near} />
      <circle cx="241" cy="43" r="3" fill={c.pale} opacity=".8" />
      <path className={styles.lamp} d="M34 18L4 84h92L50 18z" fill={c.glow} opacity=".09" />
      <path d="M41 22v62" stroke={c.far} strokeWidth="3" />
      <rect x="32" y="14" width="20" height="8" rx="1" fill={c.far} />
      <path d="M112 82V36h82v46" stroke={c.pale} strokeWidth="3.5" fill="none" />
      <path
        d="M124 38v44M137 38v44M150 38v44M163 38v44M176 38v44M113 50h80M113 64h80"
        stroke={c.pale}
        strokeWidth=".8"
        opacity=".35"
      />
      <circle cx="158" cy="77" r="6.5" fill={c.pale} />
      <path d="M158 73l3.4 2.6-1.3 4h-4.2l-1.3-4z" fill={c.near} />
      <path d="M88 82V62M88 72h12v10" stroke={c.solid} strokeWidth="2.5" fill="none" />
    </>
  ),
  "line-three": (c) => (
    <>
      <path d="M0 80V52h24V40h26v40z M226 80V44h22V30h28v22h30v28z" fill={c.far} />
      <path d="M0 74h340M60 80V42M196 80V42" stroke={c.far} strokeWidth="3" />
      <path
        d="M0 70Q30 44 60 42Q128 88 196 42Q240 44 340 72"
        stroke={c.far}
        strokeWidth="2"
        fill="none"
      />
      <rect x="126" y="22" width="22" height="40" rx="11" fill={c.pale} />
      <path d="M127 34h20M127 41h20M127 48h20" stroke={c.near} strokeWidth="1.8" />
      <path
        d="M119 48q0 22 18 22t18-22"
        stroke={c.pale}
        strokeWidth="2.5"
        fill="none"
        opacity=".6"
      />
      <path d="M137 70v12M124 83h26" stroke={c.pale} strokeWidth="3" opacity=".6" />
      <circle className={styles.lamp} cx="180" cy="72" r="9" fill={c.solid} opacity=".35" />
      <circle cx="180" cy="72" r="4.5" fill={c.solid} />
    </>
  ),
  "employee-of-the-year": (c) => (
    <>
      <path d="M222 16h52v48h-52z" fill={c.far} />
      <path d="M248 16v48M222 40h52" stroke={c.near} strokeWidth="2" />
      <rect className={styles.lamp} x="256" y="46" width="5" height="6" fill={c.glow} />
      <rect x="118" y="38" width="38" height="44" rx="8" fill={c.far} />
      <path
        d="M121 44q8-8 12-8l4 5 4-5q4 0 12 8l4 28h-8l-2-14v22h-20V58l-2 14h-8z"
        fill={c.solid}
      />
      <rect x="88" y="78" width="128" height="5" rx="1" fill={c.pale} opacity=".35" />
      <path d="M96 78V68h11v10z" fill={c.pale} />
      <path d="M107 70q5 0 5 3t-5 3" stroke={c.pale} strokeWidth="1.6" fill="none" />
      <path
        className={styles.lamp}
        d="M100 65q-2-4 0-7M104 65q-2-4 0-7"
        stroke={c.pale}
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M190 58l3.4 7.4 8 .8-6 5.3 1.8 7.5-7.2-4-7.2 4 1.8-7.5-6-5.3 8-.8z"
        fill={c.glow}
        opacity=".9"
      />
    </>
  ),
  "same-class": (c) => (
    <>
      <rect x="104" y="14" width="96" height="50" rx="3" fill={c.far} />
      <rect x="100" y="63" width="104" height="4" rx="1" fill={c.pale} opacity=".35" />
      <text
        x="152"
        y="47"
        textAnchor="middle"
        fontFamily="Arial,Helvetica,sans-serif"
        fontSize="20"
        fontWeight="700"
        fill={c.pale}
      >
        101
      </text>
      <path className={styles.lamp} d="M140 0L96 84h112L164 0z" fill={c.glow} opacity=".06" />
      <path
        d="M60 70h40M64 74v10M96 74v10M204 70h40M208 74v10M240 74v10"
        stroke={c.pale}
        strokeWidth="3"
        opacity=".5"
      />
      <rect x="70" y="58" width="16" height="12" rx="2" fill={c.solid} />
      <rect x="216" y="58" width="16" height="12" rx="2" fill="#3f74b5" />
    </>
  ),
  "the-house-on-palm-street": (c) => (
    <>
      <circle cx="270" cy="22" r="9" fill={c.pale} opacity=".8" />
      <path d="M134 84V52l36-24 36 24v32z" fill={c.pale} />
      <path d="M128 54l42-30 42 30-4 4-38-27-38 27z" fill="#c97b6e" />
      <rect x="162" y="62" width="16" height="22" rx="1" fill={c.solid} />
      <rect
        className={styles.lamp}
        x="164"
        y="64"
        width="12"
        height="8"
        fill={c.glow}
        opacity=".35"
      />
      <path
        d="M232 84q4-26-2-50M230 34q-14-6-24 6M230 34q14-8 24 4M230 34q-4-12-14-14M230 34q6-12 16-12"
        stroke="#5d8a6a"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M100 84q3-20-2-38M98 46q-10-4-18 4M98 46q10-6 18 2"
        stroke="#5d8a6a"
        strokeWidth="2.5"
        fill="none"
      />
    </>
  ),
  "no-signal": (c) => (
    <>
      <circle cx="60" cy="18" r="1.4" fill={c.pale} />
      <circle cx="96" cy="10" r="1" fill={c.pale} />
      <circle cx="250" cy="14" r="1.4" fill={c.pale} />
      <circle cx="292" cy="26" r="1" fill={c.pale} />
      <path className={styles.lamp} d="M284 12l-26 18" stroke={c.pale} strokeWidth="1.5" />
      <path d="M134 56h76l-8 28h-60z" fill={c.solid} />
      <path d="M140 56q32-40 64 0" stroke={c.solid} strokeWidth="3.5" fill="none" />
      <rect
        x="150"
        y="40"
        width="12"
        height="22"
        rx="2"
        fill={c.far}
        transform="rotate(-12 156 51)"
      />
      <rect x="166" y="36" width="12" height="22" rx="2" fill={c.far} />
      <rect
        x="182"
        y="40"
        width="12"
        height="22"
        rx="2"
        fill={c.far}
        transform="rotate(12 188 51)"
      />
      <rect
        className={styles.lamp}
        x="168"
        y="39"
        width="8"
        height="15"
        rx="1"
        fill={c.glow}
        opacity=".35"
      />
    </>
  ),
  "second-opinion": (c) => (
    <>
      <path
        className={styles.lamp}
        d="M0 40h70l8-16 10 32 8-16h244"
        stroke={c.glow}
        strokeWidth="2"
        fill="none"
        opacity=".7"
      />
      <rect x="138" y="30" width="64" height="42" rx="4" fill={c.far} />
      <rect x="142" y="34" width="56" height="34" rx="2" fill={c.pale} opacity=".85" />
      <rect x="148" y="40" width="30" height="18" rx="2" fill={c.solid} opacity=".8" />
      <path d="M166 72v6M156 80h20" stroke={c.far} strokeWidth="3" />
      <path d="M220 66h14l-2 14h-10z M106 66h14l-2 14h-10z" fill={c.pale} />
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
