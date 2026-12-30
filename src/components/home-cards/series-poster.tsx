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

  "monday-again": (c) => (
    <>
      <circle cx="170" cy="40" r="28" fill={c.far} stroke={c.glow} strokeWidth="4" />
      <path
        className={styles.lamp}
        d="M170 40L161 55M170 40V20"
        stroke={c.pale}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M92 74h48M98 74v10M134 74v10" stroke={c.pale} strokeWidth="3" opacity=".45" />
      <rect x="102" y="58" width="28" height="14" rx="2" fill={c.solid} />
      <path d="M101 58h30v4q-4 5-7 0-4 5-8 0-4 5-8 0-4 5-7 0z" fill={c.pale} />
      <path d="M116 58v-9" stroke={c.glow} strokeWidth="2.5" />
      <circle className={styles.lamp} cx="116" cy="46" r="2.6" fill="#f3a58e" />
      <path d="M230 84V46" stroke={c.pale} strokeWidth="3" opacity=".5" />
      <circle cx="230" cy="42" r="10" fill="#3f5a94" />
      <text
        x="230"
        y="45"
        textAnchor="middle"
        fontFamily="Arial,Helvetica,sans-serif"
        fontSize="8"
        fontWeight="700"
        fill={c.pale}
      >
        BUS
      </text>
    </>
  ),
  "restaurant-twelve": (c) => (
    <>
      <path d="M142 14V0M198 14V0" stroke={c.pale} strokeWidth="2" opacity=".5" />
      <path className={styles.lamp} d="M132 50h76l22 34H110z" fill={c.glow} opacity=".08" />
      <rect x="128" y="12" width="84" height="40" rx="4" fill={c.solid} />
      <rect
        x="132"
        y="16"
        width="76"
        height="32"
        rx="2"
        fill="none"
        stroke={c.pale}
        strokeWidth="1.5"
      />
      <text
        x="170"
        y="40"
        textAnchor="middle"
        fontFamily="Arial,Helvetica,sans-serif"
        fontSize="24"
        fontWeight="700"
        fill={c.pale}
      >
        12
      </text>
      <path
        d="M142 80v-10q4 2 8 0l3 5q5 2 11 2 5 1 5 3zM174 80v-10q4 2 8 0l3 5q5 2 11 2 5 1 5 3z"
        fill="#8a6150"
      />
      <path d="M141 81h29M173 81h29" stroke={c.near} strokeWidth="2.5" />
    </>
  ),
  "who-killed-the-cake": (c) => (
    <>
      <path d="M100 52L170 10l70 42z" fill={c.pale} />
      <path d="M140 52L170 10l30 42z" fill={c.solid} opacity=".8" />
      <rect x="100" y="52" width="140" height="4" fill={c.far} />
      <path d="M170 10V2" stroke={c.pale} strokeWidth="2" />
      <path d="M170 2l12 3-12 3z" fill="#b23a48" />
      <ellipse
        className={styles.lamp}
        cx="170"
        cy="72"
        rx="44"
        ry="16"
        fill={c.glow}
        opacity=".12"
      />
      <rect x="150" y="66" width="40" height="15" rx="2" fill={c.solid} />
      <path d="M149 66h42v4q-5 6-10 0-5 6-11 0-5 6-11 0-5 6-10 0z" fill={c.pale} />
      <path d="M144 82h52" stroke={c.pale} strokeWidth="2.5" opacity=".6" />
      <path d="M174 66l3 5-4 3 3 7" stroke={c.near} strokeWidth="1.8" fill="none" />
    </>
  ),
  "grandson-for-rent": (c) => (
    <>
      <rect x="112" y="8" width="116" height="58" rx="2" fill={c.far} />
      <g transform="rotate(-3 156 36)">
        <rect x="134" y="14" width="44" height="46" rx="1" fill={c.pale} />
        <text
          x="156"
          y="27"
          textAnchor="middle"
          fontFamily="Arial,Helvetica,sans-serif"
          fontSize="8"
          fontWeight="700"
          fill={c.solid}
        >
          WANTED
        </text>
        <path d="M140 34h32M140 41h26M140 48h30" stroke="#9aa89c" strokeWidth="2" />
        <circle cx="156" cy="16" r="2" fill={c.solid} />
      </g>
      <path d="M194 66h38q-1 16-12 16h-14q-11 0-12-16z" fill="#4f8287" />
      <ellipse cx="213" cy="66" rx="19" ry="3.5" fill="#b07a62" />
      <path
        className={styles.lamp}
        d="M208 58q-4-6 0-12M218 58q-4-6 0-12"
        stroke={c.glow}
        strokeWidth="2"
        fill="none"
        opacity=".8"
      />
    </>
  ),
  "nobody-is-filming": (c) => (
    <>
      <circle cx="264" cy="22" r="8" fill={c.pale} opacity=".85" />
      <path
        d="M96 84q4-28-2-54M94 30q-14-6-24 6M94 30q14-8 24 4M94 30q-4-12-14-14M94 30q6-12 16-12"
        stroke="#5d8a6a"
        strokeWidth="3"
        fill="none"
      />
      <rect x="146" y="32" width="38" height="25" rx="4" fill={c.near} />
      <path d="M184 41l14-7v22l-14-7z" fill={c.near} />
      <circle cx="156" cy="25" r="8" fill={c.far} />
      <circle cx="173" cy="25" r="8" fill={c.far} />
      <circle cx="163" cy="45" r="6" fill={c.far} />
      <path d="M163 57l-13 27M163 57l13 27M163 57v27" stroke={c.near} strokeWidth="3" />
      <circle className={styles.lamp} cx="177" cy="38" r="2.5" fill={c.solid} />
      <path
        d="M200 92q8-5 16 0t16 0M110 96q8-5 16 0t16 0"
        stroke={c.pale}
        strokeWidth="2"
        fill="none"
        opacity=".4"
      />
    </>
  ),
  "notes-to-myself": (c) => (
    <>
      <g fill={c.pale}>
        <ellipse cx="170" cy="17" rx="10" ry="12" />
        <ellipse cx="170" cy="17" rx="10" ry="12" transform="rotate(60 170 31)" />
        <ellipse cx="170" cy="17" rx="10" ry="12" transform="rotate(120 170 31)" />
        <ellipse cx="170" cy="17" rx="10" ry="12" transform="rotate(180 170 31)" />
        <ellipse cx="170" cy="17" rx="10" ry="12" transform="rotate(240 170 31)" />
        <ellipse cx="170" cy="17" rx="10" ry="12" transform="rotate(300 170 31)" />
      </g>
      <circle className={styles.lamp} cx="170" cy="31" r="10" fill={c.glow} opacity=".55" />
      <path d="M170 55q3 14-2 29M169 70q-9-6-16-2" stroke="#5d8a6a" strokeWidth="3" fill="none" />
      <g transform="rotate(-7 124 70)">
        <rect x="104" y="57" width="40" height="26" rx="1.5" fill={c.pale} />
        <path d="M110 65h28M110 71h24M110 77h17" stroke="#8a80a4" strokeWidth="2" />
      </g>
      <rect x="206" y="48" width="17" height="35" rx="4" fill={c.far} />
      <circle cx="214.5" cy="70" r="4" fill={c.solid} />
      <path d="M210 55h9" stroke={c.glow} strokeWidth="3" />
    </>
  ),
  "box-212": (c) => (
    <>
      <circle cx="170" cy="42" r="38" fill={c.far} />
      <circle cx="170" cy="42" r="32" fill={c.pale} />
      <g stroke={c.far} strokeWidth="3.5" strokeLinecap="round">
        <path d="M170 22v40M152.7 32l34.6 20M152.7 52l34.6-20" />
      </g>
      <circle cx="170" cy="42" r="8" fill={c.far} />
      <rect className={styles.lamp} x="152" y="68" width="36" height="15" rx="1.5" fill={c.glow} />
      <text
        x="170"
        y="80"
        textAnchor="middle"
        fontFamily="Arial,Helvetica,sans-serif"
        fontSize="11"
        fontWeight="700"
        fill={c.near}
      >
        212
      </text>
      <circle cx="228" cy="72" r="11" fill={c.solid} />
      <path
        d="M219 68q9-6 17 1M218 75q10-5 20 1"
        stroke={c.near}
        strokeWidth="1.5"
        fill="none"
        opacity=".6"
      />
      <path d="M218 80q-10 6-20 1" stroke={c.solid} strokeWidth="2" fill="none" />
      <circle cx="108" cy="74" r="5" fill="none" stroke="#a8735a" strokeWidth="2.5" />
      <path d="M113 74h20M127 74v5M132 74v4" stroke="#a8735a" strokeWidth="2.5" />
    </>
  ),
  "the-man-from-velmora": (c) => (
    <>
      <path d="M52 82L104 36l32 26 38-38 42 38 30-20 46 40z" fill={c.far} />
      <rect y="82" width="340" height="36" fill={c.near} />
      <rect x="162" y="42" width="16" height="42" fill={c.pale} />
      <path d="M159 42l11-20 11 20z" fill={c.solid} />
      <rect className={styles.lamp} x="166" y="48" width="8" height="11" rx="4" fill={c.glow} />
      <path
        d="M132 90q8-5 16 0t16 0M186 94q8-5 16 0t16 0"
        stroke={c.glow}
        strokeWidth="2"
        fill="none"
        opacity=".5"
      />
      <path d="M204 82h26l-5 7h-16z" fill="#8a6150" />
      <path
        d="M96 12l-3 9M124 20l-3 9M206 10l-3 9M240 22l-3 9"
        stroke={c.glow}
        strokeWidth="2"
        opacity=".6"
      />
    </>
  ),

  "the-parrot-knows": (c) => (
    <>
      <circle className={styles.lamp} cx="171" cy="48" r="46" fill={c.glow} opacity=".08" />
      <path d="M165 74l-6 10M171 75l-2 11" stroke="#3f7a5c" strokeWidth="4" />
      <ellipse cx="170" cy="60" rx="10" ry="15" fill="#5a9a78" />
      <path d="M168 52q-11 7-6 22 7-3 9-12 1-7-3-10z" fill="#3f7a5c" />
      <circle cx="172" cy="41" r="9" fill={c.solid} />
      <path d="M180 37q8 1 7 10-4-1-8-3z" fill={c.far} />
      <circle cx="174.5" cy="40" r="3.2" fill={c.pale} />
      <circle cx="175.3" cy="40" r="1.5" fill={c.near} />
      <path d="M170 33q-1-4-4-5M173 32q0-4-1-6" stroke={c.solid} strokeWidth="2" fill="none" />
      <path
        d="M135 82V32Q135 8 171 8T207 32V82M135 52H207M141 80V24M153 80V15M165 80V11M177 80V11M189 80V15M201 80V24"
        stroke={c.glow}
        strokeWidth="1.8"
        fill="none"
        opacity=".75"
      />
      <path d="M129 82h84" stroke={c.glow} strokeWidth="5" />
      <path d="M234 68h20l-3 15h-14z" fill="#3f74b5" />
      <path d="M253 71q7 0 7 5t-8 4" stroke="#3f74b5" strokeWidth="2.5" fill="none" />
      <g transform="rotate(8 110 40)">
        <rect x="92" y="31" width="32" height="17" rx="2" fill={c.pale} />
        <text
          x="108"
          y="43.5"
          textAnchor="middle"
          fontFamily="Arial,Helvetica,sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={c.solid}
        >
          $10
        </text>
      </g>
    </>
  ),
  "the-good-thief": (c) => (
    <>
      <ellipse
        className={styles.lamp}
        cx="170"
        cy="56"
        rx="78"
        ry="34"
        fill={c.glow}
        opacity=".1"
      />
      <path d="M118 34L170 6l52 28z" fill={c.solid} />
      <path d="M153 34L170 6l17 28z" fill={c.pale} />
      <rect x="115" y="33" width="110" height="5" rx="2" fill={c.pale} />
      <rect x="167" y="38" width="6" height="42" fill={c.pale} opacity=".7" />
      <rect x="118" y="79" width="104" height="6" rx="2" fill={c.solid} />
      <g transform="translate(142 58) scale(0.3 .3)">
        <path d="M0 -74V52" stroke={c.pale} strokeWidth="5" opacity=".6" />
        <path d="M-28 -4q-16 2-13 24" stroke={c.pale} strokeWidth="7" fill="none" />
        <path
          d="M-20 8l-9 18 7 12M-10 10l1 28M14 10l15 9-3 15M8 10l-1 28"
          stroke={c.pale}
          strokeWidth="7"
          fill="none"
        />
        <ellipse cx="-3" cy="0" rx="30" ry="16" fill={c.pale} />
        <path d="M10 -4L24 -36q4-8 12-6l16 13q4 7-3 9l-13 1q-3 14-12 27z" fill={c.pale} />
        <path d="M-18 -15h28q2 14-4 20h-18q-8-6-6-20z" fill={c.solid} />
      </g>
      <g transform="translate(199 58) scale(0.3 .3)">
        <path d="M0 -74V52" stroke={c.pale} strokeWidth="5" opacity=".6" />
        <path d="M-28 -4q-16 2-13 24" stroke="#b5a8c6" strokeWidth="7" fill="none" />
        <path
          d="M-20 8l-9 18 7 12M-10 10l1 28M14 10l15 9-3 15M8 10l-1 28"
          stroke="#b5a8c6"
          strokeWidth="7"
          fill="none"
        />
        <ellipse cx="-3" cy="0" rx="30" ry="16" fill="#b5a8c6" />
        <path d="M10 -4L24 -36q4-8 12-6l16 13q4 7-3 9l-13 1q-3 14-12 27z" fill="#b5a8c6" />
        <path d="M-18 -15h28q2 14-4 20h-18q-8-6-6-20z" fill="#3f5a94" />
      </g>
      <g transform="rotate(-62 262 76)">
        <rect x="260" y="60" width="4" height="34" rx="1.5" fill={c.solid} />
        <path d="M248 51h17q6 0 9 5v4h-26z" fill="#8d94a6" />
      </g>
    </>
  ),
  "the-sorry-office": (c) => (
    <>
      <circle className={styles.lamp} cx="170" cy="42" r="48" fill={c.glow} opacity=".1" />
      <g transform="rotate(-5 170 42)">
        <rect x="126" y="14" width="88" height="56" rx="2.5" fill={c.pale} />
        <path d="M128 16l42 31 42-31" stroke="#b9a39d" strokeWidth="2" fill="none" />
        <circle cx="170" cy="46" r="10" fill={c.solid} />
        <text
          x="170"
          y="49"
          textAnchor="middle"
          fontFamily="Arial,Helvetica,sans-serif"
          fontSize="7.5"
          fontWeight="700"
          fill={c.pale}
        >
          314
        </text>
      </g>
      <g transform="rotate(66 262 66)">
        <circle cx="262" cy="77" r="11" fill="#94503a" />
        <circle cx="262" cy="61" r="8.5" fill="#94503a" />
        <rect x="260" y="30" width="4" height="30" fill={c.far} />
        <path d="M261 32v48M263 32v48" stroke={c.pale} strokeWidth=".7" />
      </g>
      <path d="M78 80h28" stroke={c.pale} strokeWidth="2" opacity=".5" />
      <rect x="81" y="68" width="22" height="11" rx="2" fill={c.glow} />
      <path d="M81 69q4-4 9 0 5 3 13-1v4H81z" fill={c.pale} />
    </>
  ),
  "seven-seconds": (c) => (
    <>
      <circle cx="66" cy="22" r="8" fill={c.pale} opacity=".9" />
      <path d="M40 84l40-28 30 16 42-34 46 32 28-14 44 28z" fill={c.far} />
      <path
        d="M96 98l30 5 16-6 34 9M190 96l28 7 30-6"
        stroke={c.glow}
        strokeWidth="1.5"
        fill="none"
        opacity=".4"
      />
      <g transform="rotate(-3 166 78)">
        <path d="M120 74l-8-20h10l14 15z" fill={c.solid} />
        <path d="M116 77q6-9 20-10h48q17 1 23 9-4 7-20 8h-52q-15-1-19-7z" fill={c.pale} />
        <path d="M195 68q7 1 10 5h-12z" fill={c.far} />
        <path
          d="M140 73h1M149 73h1M158 73h1M167 73h1M176 73h1"
          stroke={c.far}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M166 79l-23 17h12l28-15z" fill={c.solid} />
      </g>
      <path
        className={styles.lamp}
        d="M226 40v8M233 35v18M240 29v30M247 34v20M254 42.5v3M261 42.5v3M268 42.5v3M275 42.5v3M282 42.5v3M289 34v20M296 29v30M303 37v14"
        stroke={c.glow}
        strokeWidth="3"
        strokeLinecap="round"
      />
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
