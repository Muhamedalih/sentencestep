import dynamic from "next/dynamic";
import type { CSSProperties, ReactNode } from "react";

import { fill, palette, stroke, type Palette } from "@/components/words/word-cover-kit";
import type { RoadOrder } from "@/lib/core-1000/road-order";

import type NextSceneShapes from "./word-cover-scenes-next";

/**
 * The drawings of the 120 parts of «الأساس» (30 stages of 4 parts; those of stages 11 to 30 are written in
 * word-cover-scenes-next.tsx), for the phone's words road: the round
 * picture on a part's banner and in the learner's place. Same rules as the topics' drawings
 * (word-cover-art.tsx): flat shapes in a 400 x 300 box, painted only with the cover's seven tones, nothing
 * yellow, the main shape inside the middle circle, where a round picture shows it.
 */

/** Each: bg, tint, ink, main, alt, soft, pop. */
const PALETTES: readonly Palette[] = [
  palette(["#dcebf5", "#c4dcec", "#26364f", "#3f78b8", "#e0694f", "#fff8f1", "#4fa58a"]),
  palette(["#e6e0f3", "#d2c8ea", "#2d2850", "#6a57b8", "#e2727d", "#fbf9ff", "#3fa399"]),
  palette(["#dff0ea", "#c4e2d8", "#20403f", "#2f8f88", "#e5694f", "#fbfffc", "#7a68c4"]),
  palette(["#f6e0d6", "#ecc9ba", "#3a2a35", "#d2614a", "#4a77b0", "#fff8f3", "#3f9a78"]),
  palette(["#f7dfe6", "#eec5d1", "#3f2338", "#c9506f", "#4a72b8", "#fff7fa", "#3d9fa0"]),
  palette(["#efdfec", "#e1c8de", "#3a2542", "#8a58a8", "#e0687c", "#fef7fb", "#3d9fa0"]),
  palette(["#e1efdf", "#c7dfc4", "#263f30", "#3a9466", "#e36a52", "#fcfdf8", "#4474b5"]),
  palette(["#dde4f6", "#c5d0ee", "#222c52", "#4c63c4", "#e2684f", "#fafbff", "#349a86"]),
];

const FIRST: readonly { tones: number; scene: () => ReactNode }[] = [
  // 1.1
  {
    tones: 0,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M70 246H330"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path
          d="M96 224V150Q96 138 108 140L150 148Q162 150 166 160L184 186Q196 200 226 202L276 208Q300 212 302 232V238H104Q96 238 96 224z"
          style={fill("main")}
        />
        <rect x="92" y="232" width="214" height="16" rx="8" style={fill("soft")} />
        <path d="M96 150Q96 138 108 140L150 148L146 176Q118 184 96 176z" style={fill("ink")} />
        <path
          d="M172 168L192 158M184 184L204 172M200 196L218 184"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
        <path
          d="M206 216Q250 218 284 224"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("alt")}
        />
        <path
          d="M60 120H100M44 156H76M250 112H296M280 92L300 112L280 132"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 1.2
  {
    tones: 1,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="150" cy="112" r="36" style={fill("soft")} />
        <path d="M114 108a37 37 0 0 1 72-8q-22 12-44 4q-8 10-28 4z" style={fill("ink")} />
        <path d="M86 246Q86 162 150 162Q214 162 214 246z" style={fill("main")} />
        <rect x="216" y="176" width="86" height="70" rx="8" style={fill("alt")} />
        <rect x="250" y="176" width="18" height="70" rx="0" style={fill("soft")} />
        <circle cx="272" cy="108" r="42" style={fill("ink")} />
        <circle cx="272" cy="108" r="33" style={fill("soft")} />
        <path
          d="M272 88V108L286 118"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <rect x="60" y="246" width="280" height="8" rx="4" style={fill("ink")} />
      </>
    ),
  },
  // 1.3
  {
    tones: 2,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M160 190Q170 230 198 262M262 176Q250 220 202 262"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <ellipse cx="152" cy="122" rx="62" ry="74" style={fill("alt")} />
        <path d="M144 194h16l8 14h-32z" style={fill("alt")} />
        <ellipse cx="130" cy="98" rx="12" ry="20" style={fill("soft")} />
        <ellipse cx="264" cy="142" rx="32" ry="38" style={fill("main")} />
        <path d="M258 179h12l6 11h-24z" style={fill("main")} />
        <ellipse cx="253" cy="130" rx="6" ry="10" style={fill("soft")} />
        <rect x="186" y="256" width="30" height="18" rx="5" style={fill("pop")} />
      </>
    ),
  },
  // 1.4
  {
    tones: 3,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="96" y="120" width="132" height="122" rx="20" style={fill("alt")} />
        <path
          d="M228 146h16a30 30 0 0 1 0 60h-16"
          fill="none"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("alt")}
        />
        <rect x="96" y="120" width="132" height="24" rx="12" style={fill("soft")} />
        <rect x="108" y="126" width="108" height="14" rx="7" style={fill("ink")} />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("soft")}
          transform="translate(162 194) scale(1)"
        />
        <path
          d="M136 100q-12-14 0-28t0-28M178 100q-12-14 0-28t0-28"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("main")}
        />
        <rect x="76" y="242" width="250" height="10" rx="5" style={fill("ink")} />
        <circle cx="294" cy="196" r="15" fill="none" strokeWidth="9" style={stroke("pop")} />
        <path
          d="M294 212V240M294 228H306"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 2.1
  {
    tones: 3,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M200 0V56"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path d="M150 98Q150 54 200 54Q250 54 250 98z" style={fill("main")} />
        <ellipse cx="200" cy="99" rx="18" ry="7" style={fill("soft")} />
        <rect x="84" y="186" width="232" height="16" rx="8" style={fill("alt")} />
        <rect x="104" y="200" width="12" height="60" rx="4" style={fill("ink")} />
        <rect x="284" y="200" width="12" height="60" rx="4" style={fill("ink")} />
        <ellipse cx="200" cy="182" rx="66" ry="11" style={fill("soft")} />
        <path d="M158 172Q158 136 200 136Q242 136 242 172z" style={fill("pop")} />
        <circle cx="200" cy="132" r="7" style={fill("ink")} />
        <rect x="106" y="152" width="22" height="34" rx="5" style={fill("main")} />
        <rect x="268" y="158" width="24" height="28" rx="4" style={fill("soft")} />
      </>
    ),
  },
  // 2.2
  {
    tones: 0,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="96" y="78" width="208" height="176" rx="18" style={fill("soft")} />
        <path d="M96 128V96Q96 78 114 78H286Q304 78 304 96V128z" style={fill("alt")} />
        <rect x="136" y="60" width="14" height="38" rx="7" style={fill("ink")} />
        <rect x="250" y="60" width="14" height="38" rx="7" style={fill("ink")} />
        <rect x="116" y="144" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="116" y="179" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="116" y="214" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="161" y="144" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="161" y="179" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="161" y="214" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="206" y="144" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="206" y="214" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="251" y="144" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="251" y="179" width="30" height="24" rx="6" style={fill("tint")} />
        <rect x="251" y="214" width="30" height="24" rx="6" style={fill("tint")} />
        <circle cx="221" cy="191" r="24" style={fill("main")} />
        <path
          d="M210 192l8 8 15-17"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
      </>
    ),
  },
  // 2.3
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="118" cy="142" r="26" style={fill("soft")} />
        <path d="M92 138a27 27 0 0 1 53-6q-26 10-53 6z" style={fill("ink")} />
        <path d="M66 260Q66 180 118 180Q170 180 170 260z" style={fill("main")} />
        <circle cx="282" cy="142" r="26" style={fill("soft")} />
        <path
          d="M254 158q-4-44 28-44t30 44q-10-6-14-24q-20 8-34 2q0 14-10 22z"
          style={fill("ink")}
        />
        <path d="M230 260Q230 180 282 180Q334 180 334 260z" style={fill("pop")} />
        <circle cx="200" cy="114" r="32" style={fill("soft")} />
        <path d="M167 110a33 33 0 0 1 66-2q-34 8-66 2z" style={fill("ink")} />
        <path d="M136 262Q136 158 200 158Q264 158 264 262z" style={fill("alt")} />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("soft")}
          transform="translate(200 208) scale(0.6)"
        />
      </>
    ),
  },
  // 2.4
  {
    tones: 5,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="rotate(-22 142 260)">
          <rect x="123" y="112" width="38" height="150" rx="6" style={fill("main")} />
          <rect x="123" y="146" width="38" height="10" rx="0" style={fill("soft")} />
          <rect x="123" y="226" width="38" height="10" rx="0" style={fill("soft")} />
          <path d="M125 113L135 78H149L159 113z" style={fill("soft")} />
          <path d="M135 78Q142 60 149 78z" style={fill("main")} />
        </g>
        <g transform="rotate(0 200 260)">
          <rect x="181" y="112" width="38" height="150" rx="6" style={fill("alt")} />
          <rect x="181" y="146" width="38" height="10" rx="0" style={fill("soft")} />
          <rect x="181" y="226" width="38" height="10" rx="0" style={fill("soft")} />
          <path d="M183 113L193 78H207L217 113z" style={fill("soft")} />
          <path d="M193 78Q200 60 207 78z" style={fill("alt")} />
        </g>
        <g transform="rotate(22 258 260)">
          <rect x="239" y="112" width="38" height="150" rx="6" style={fill("pop")} />
          <rect x="239" y="146" width="38" height="10" rx="0" style={fill("soft")} />
          <rect x="239" y="226" width="38" height="10" rx="0" style={fill("soft")} />
          <path d="M241 113L251 78H265L275 113z" style={fill("soft")} />
          <path d="M251 78Q258 60 265 78z" style={fill("pop")} />
        </g>
        <rect x="0" y="252" width="400" height="48" rx="0" style={fill("tint")} />
      </>
    ),
  },
  // 3.1
  {
    tones: 1,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M96 66H304Q326 66 326 88V198Q326 220 304 220H190L146 258V220H96Q74 220 74 198V88Q74 66 96 66z"
          style={fill("main")}
        />
        <circle cx="200" cy="132" r="40" style={fill("soft")} />
        <path d="M182 160H218V176H182z" style={fill("soft")} />
        <rect x="182" y="180" width="36" height="9" rx="4" style={fill("alt")} />
        <rect x="188" y="193" width="24" height="8" rx="4" style={fill("alt")} />
        <path
          d="M186 134l14 14 14-14M200 148V168"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("alt")}
        />
        <path
          d="M130 132h-16M286 132h-16M146 88l-10-10M254 88l10-10"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
      </>
    ),
  },
  // 3.2
  {
    tones: 2,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path d="M68 96L156 72V230L68 254z" style={fill("soft")} />
        <path d="M156 72L244 96V254L156 230z" style={fill("tint")} />
        <path d="M156 72L244 96V254L156 230z" style={fill("main")} opacity=".28" />
        <path d="M244 96L332 72V230L244 254z" style={fill("soft")} />
        <path
          d="M84 214Q130 160 170 190T250 206T318 150"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("alt")}
        />
        <path
          d="M90 130H140M268 116L312 104"
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
        <path
          d="M212 44c30 0 50 22 50 48c0 34-50 78-50 78s-50-44-50-78c0-26 20-48 50-48z"
          style={fill("main")}
        />
        <circle cx="212" cy="92" r="20" style={fill("soft")} />
      </>
    ),
  },
  // 3.3
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M156 104V84Q156 68 172 68H228Q244 68 244 84V104"
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <rect x="78" y="102" width="244" height="144" rx="22" style={fill("main")} />
        <rect x="78" y="162" width="244" height="14" rx="0" style={fill("ink")} />
        <circle cx="200" cy="170" r="50" style={fill("soft")} />
        <rect x="190" y="140" width="20" height="60" rx="5" style={fill("alt")} />
        <rect x="170" y="160" width="60" height="20" rx="5" style={fill("alt")} />
        <g transform="rotate(-32 300 236)">
          <rect x="256" y="220" width="90" height="32" rx="16" style={fill("pop")} />
          <rect x="286" y="220" width="30" height="32" rx="3" style={fill("soft")} />
        </g>
      </>
    ),
  },
  // 3.4
  {
    tones: 6,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="rotate(-9 200 110)">
          <rect x="110" y="66" width="166" height="92" rx="12" style={fill("pop")} />
          <rect x="110" y="86" width="166" height="18" rx="0" style={fill("ink")} />
          <rect x="124" y="120" width="54" height="10" rx="5" style={fill("soft")} />
        </g>
        <rect x="82" y="116" width="236" height="132" rx="20" style={fill("main")} />
        <rect x="82" y="140" width="236" height="8" rx="0" style={fill("soft")} opacity=".45" />
        <path d="M248 172H330V216H248Q226 216 226 194Q226 172 248 172z" style={fill("ink")} />
        <circle cx="252" cy="194" r="11" style={fill("soft")} />
        <circle cx="104" cy="96" r="25" style={fill("alt")} />
        <text
          x="104"
          y="107"
          textAnchor="middle"
          fontFamily="Inter,system-ui,sans-serif"
          fontWeight="800"
          fontSize="30"
          style={fill("soft")}
        >
          {"$"}
        </text>
      </>
    ),
  },
  // 4.1
  {
    tones: 7,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M242 192L300 252"
          fill="none"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <circle cx="178" cy="132" r="84" style={fill("main")} />
        <circle cx="178" cy="132" r="67" style={fill("soft")} />
        <path d="M178 84l14 32 35 3-27 23 9 34-31-18-31 18 9-34-27-23 35-3z" style={fill("alt")} />
        <path
          d="M126 116Q134 96 152 88"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
      </>
    ),
  },
  // 4.2
  {
    tones: 3,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="208" cy="64" r="34" style={fill("alt")} />
        <path
          d="M190 44Q212 64 192 88M228 40Q208 64 230 86"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
        <rect x="150" y="124" width="25" height="90" rx="12" style={fill("soft")} />
        <rect x="180" y="108" width="25" height="100" rx="12" style={fill("soft")} />
        <rect x="210" y="114" width="25" height="100" rx="12" style={fill("soft")} />
        <rect x="240" y="134" width="23" height="80" rx="11" style={fill("soft")} />
        <g transform="rotate(-42 130 210)">
          <rect x="116" y="168" width="26" height="76" rx="13" style={fill("soft")} />
        </g>
        <path d="M150 176H263V214Q263 252 208 252Q160 252 146 222z" style={fill("soft")} />
        <rect x="168" y="244" width="78" height="56" rx="6" style={fill("main")} />
        <path
          d="M120 74Q134 46 160 40M296 74Q282 46 260 40"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 4.3
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("main")}
          transform="translate(200 152) scale(3.1)"
        />
        <circle cx="166" cy="132" r="8" style={fill("ink")} />
        <circle cx="234" cy="132" r="8" style={fill("ink")} />
        <path
          d="M172 160Q200 188 228 160"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <circle cx="146" cy="154" r="11" style={fill("soft")} />
        <circle cx="254" cy="154" r="11" style={fill("soft")} />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("pop")}
          transform="translate(306 72) scale(0.6)"
        />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("alt")}
          transform="translate(92 80) scale(0.45)"
        />
      </>
    ),
  },
  // 4.4
  {
    tones: 6,
    scene: () => (
      <>
        <circle cx="262" cy="88" r="34" style={fill("alt")} />
        <path d="M20 250L140 82L236 250z" style={fill("pop")} />
        <path d="M140 82L112 122L132 134L146 120L164 126z" style={fill("soft")} />
        <path d="M150 250L252 128L372 250z" style={fill("main")} />
        <rect x="0" y="238" width="400" height="62" rx="0" style={fill("tint")} />
        <path
          d="M178 238Q230 256 190 272T220 300H280Q290 276 250 262T226 238z"
          style={fill("soft")}
        />
        <path d="M92 250l26-54 26 54zM98 222l20-44 20 44z" style={fill("ink")} />
        <rect x="113" y="248" width="10" height="16" rx="2" style={fill("ink")} />
        <path d="M296 256l22-46 22 46z" style={fill("ink")} />
        <rect x="313" y="254" width="10" height="14" rx="2" style={fill("ink")} />
      </>
    ),
  },
  // 5.1
  {
    tones: 7,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path d="M200 116Q150 84 74 96V230Q150 220 200 248z" style={fill("soft")} />
        <path d="M200 116Q250 84 326 96V230Q250 220 200 248z" style={fill("soft")} />
        <path
          d="M66 108V244Q150 234 200 262Q250 234 334 244V108L326 104V230Q250 220 200 248Q150 220 74 230V104z"
          style={fill("main")}
        />
        <path
          d="M98 128Q140 124 174 140M98 156Q140 152 174 168M98 184Q140 180 174 196M226 140Q260 124 302 128M226 168Q260 152 302 156"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
        <g transform="rotate(34 262 130)">
          <rect x="250" y="58" width="24" height="104" rx="3" style={fill("alt")} />
          <path d="M250 162h24l-12 26z" style={fill("ink")} />
          <rect x="250" y="46" width="24" height="16" rx="6" style={fill("pop")} />
        </g>
      </>
    ),
  },
  // 5.2
  {
    tones: 0,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="76" y="96" width="248" height="154" rx="16" style={fill("soft")} />
        <path d="M76 112Q76 96 92 96H308Q324 96 324 112L200 196z" style={fill("main")} />
        <path
          d="M84 240L164 176M316 240L236 176"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
        <circle cx="306" cy="92" r="34" style={fill("alt")} />
        <text
          x="306"
          y="105"
          textAnchor="middle"
          fontFamily="Inter,system-ui,sans-serif"
          fontWeight="800"
          fontSize="36"
          style={fill("soft")}
        >
          {"1"}
        </text>
        <path
          d="M44 130H64M34 160H64M44 190H64"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 5.3
  {
    tones: 5,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M200 84V72a14 14 0 1 1 14-14"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path
          d="M144 108L200 82L256 108"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path
          d="M160 104Q200 130 240 104L252 156L236 170L282 252H118L164 170L148 156z"
          style={fill("main")}
        />
        <rect x="160" y="162" width="80" height="13" rx="5" style={fill("soft")} />
        <path
          d="M168 196L150 238M200 196V238M232 196L250 238"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("alt")}
        />
        <g transform="rotate(16 290 150)">
          <rect x="268" y="128" width="48" height="68" rx="8" style={fill("pop")} />
          <circle cx="292" cy="142" r="6" style={fill("soft")} />
          <path
            d="M280 166H304M280 180H298"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={stroke("soft")}
          />
        </g>
      </>
    ),
  },
  // 5.4
  {
    tones: 2,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="0" y="240" width="400" height="60" rx="0" style={fill("tint")} />
        <rect x="98" y="56" width="84" height="58" rx="6" style={fill("ink")} />
        <rect x="106" y="64" width="68" height="42" rx="3" style={fill("soft")} />
        <path d="M106 106l24-26 16 14 10-8 18 20z" style={fill("main")} />
        <rect x="72" y="136" width="220" height="80" rx="22" style={fill("main")} />
        <rect x="56" y="160" width="46" height="72" rx="18" style={fill("alt")} />
        <rect x="262" y="160" width="46" height="72" rx="18" style={fill("alt")} />
        <rect x="92" y="186" width="180" height="46" rx="10" style={fill("alt")} />
        <rect x="124" y="154" width="50" height="38" rx="9" style={fill("soft")} />
        <rect x="78" y="230" width="12" height="18" rx="3" style={fill("ink")} />
        <rect x="274" y="230" width="12" height="18" rx="3" style={fill("ink")} />
        <path
          d="M332 246V112"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path d="M306 114L320 70H346L360 114z" style={fill("pop")} />
      </>
    ),
  },
  // 6.1
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="134" cy="82" r="30" style={fill("alt")} />
        <circle cx="266" cy="82" r="30" style={fill("alt")} />
        <path
          d="M136 230L116 256M264 230L284 256"
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <circle cx="200" cy="158" r="90" style={fill("main")} />
        <circle cx="200" cy="158" r="70" style={fill("soft")} />
        <path
          d="M200 110V158L232 178"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <circle cx="200" cy="158" r="9" style={fill("alt")} />
        <rect x="192" y="46" width="16" height="22" rx="6" style={fill("ink")} />
        <path
          d="M200 98v6M200 212v6M140 158h6M254 158h6"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("main")}
        />
      </>
    ),
  },
  // 6.2
  {
    tones: 7,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="rotate(-6 200 110)">
          <rect x="150" y="40" width="100" height="120" rx="8" style={fill("soft")} />
          <path
            d="M174 92l18 18 34-38"
            fill="none"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={stroke("pop")}
          />
        </g>
        <rect x="84" y="136" width="232" height="116" rx="14" style={fill("main")} />
        <rect x="76" y="126" width="248" height="26" rx="10" style={fill("ink")} />
        <rect x="138" y="134" width="124" height="10" rx="5" style={fill("soft")} />
        <circle cx="200" cy="202" r="28" style={fill("soft")} />
        <path d="M200 182l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" style={fill("alt")} />
      </>
    ),
  },
  // 6.3
  {
    tones: 5,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M112 262V226Q84 204 84 168Q84 116 142 116Q198 116 198 164L212 192Q214 200 200 202V222Q200 234 186 234H176V262z"
          style={fill("main")}
        />
        <circle cx="212" cy="118" r="9" style={fill("soft")} />
        <circle cx="228" cy="102" r="12" style={fill("soft")} />
        <path
          d="M232 96a28 28 0 0 1 4-54a34 34 0 0 1 58 2a28 28 0 0 1 2 54z"
          style={fill("soft")}
        />
        <text
          x="266"
          y="90"
          textAnchor="middle"
          fontFamily="Inter,system-ui,sans-serif"
          fontWeight="800"
          fontSize="46"
          style={fill("alt")}
        >
          {"?"}
        </text>
        <path
          d="M120 166a22 22 0 1 1 22 22"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
      </>
    ),
  },
  // 6.4
  {
    tones: 2,
    scene: () => (
      <>
        <circle cx="262" cy="96" r="56" style={fill("tint")} />
        <circle cx="270" cy="92" r="38" style={fill("alt")} />
        <ellipse cx="200" cy="236" rx="112" ry="28" style={fill("main")} />
        <ellipse cx="196" cy="186" rx="78" ry="25" style={fill("pop")} />
        <ellipse cx="206" cy="144" rx="56" ry="20" style={fill("soft")} />
        <ellipse cx="198" cy="110" rx="36" ry="16" style={fill("main")} />
        <ellipse cx="202" cy="82" rx="22" ry="13" style={fill("alt")} />
        <path
          d="M54 268H346M100 284H300"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
      </>
    ),
  },
  // 7.1
  {
    tones: 0,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="134" y="40" width="132" height="220" rx="22" style={fill("ink")} />
        <rect x="144" y="58" width="112" height="184" rx="8" style={fill("soft")} />
        <circle cx="200" cy="250" r="5" style={fill("soft")} />
        <path
          d="M164 126a52 52 0 0 1 72 0M178 146a32 32 0 0 1 44 0"
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("main")}
        />
        <circle cx="200" cy="168" r="9" style={fill("main")} />
        <rect x="160" y="196" width="80" height="24" rx="12" style={fill("alt")} />
        <path
          d="M92 120q-18 30 0 60M308 120q18 30 0 60"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 7.2
  {
    tones: 6,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="translate(166 138)">
          <rect
            x="-10.200000000000001"
            y="-75"
            width="20.400000000000002"
            height="150"
            rx="6"
            style={fill("main")}
            transform="rotate(0)"
          />
          <rect
            x="-10.200000000000001"
            y="-75"
            width="20.400000000000002"
            height="150"
            rx="6"
            style={fill("main")}
            transform="rotate(45)"
          />
          <rect
            x="-10.200000000000001"
            y="-75"
            width="20.400000000000002"
            height="150"
            rx="6"
            style={fill("main")}
            transform="rotate(90)"
          />
          <rect
            x="-10.200000000000001"
            y="-75"
            width="20.400000000000002"
            height="150"
            rx="6"
            style={fill("main")}
            transform="rotate(135)"
          />
          <circle cx="0" cy="0" r="60" style={fill("main")} />
          <circle cx="0" cy="0" r="25.2" style={fill("soft")} />
        </g>
        <g transform="translate(266 200)">
          <rect
            x="-6.800000000000001"
            y="-50"
            width="13.600000000000001"
            height="100"
            rx="4"
            style={fill("alt")}
            transform="rotate(0)"
          />
          <rect
            x="-6.800000000000001"
            y="-50"
            width="13.600000000000001"
            height="100"
            rx="4"
            style={fill("alt")}
            transform="rotate(45)"
          />
          <rect
            x="-6.800000000000001"
            y="-50"
            width="13.600000000000001"
            height="100"
            rx="4"
            style={fill("alt")}
            transform="rotate(90)"
          />
          <rect
            x="-6.800000000000001"
            y="-50"
            width="13.600000000000001"
            height="100"
            rx="4"
            style={fill("alt")}
            transform="rotate(135)"
          />
          <circle cx="0" cy="0" r="40" style={fill("alt")} />
          <circle cx="0" cy="0" r="16.8" style={fill("soft")} />
        </g>
        <path
          d="M254 84l20 22 38-44"
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 7.3
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="76" y="78" width="248" height="160" rx="20" style={fill("soft")} />
        <path d="M76 112V98Q76 78 96 78H304Q324 78 324 98V112z" style={fill("main")} />
        <circle cx="142" cy="158" r="24" style={fill("alt")} />
        <path d="M100 222Q100 186 142 186Q184 186 184 222z" style={fill("alt")} />
        <path d="M118 156a25 25 0 0 1 48-4q-24 8-48 4z" style={fill("ink")} />
        <path
          d="M210 144H296M210 172H280"
          fill="none"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
        <path
          d="M0-13l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z"
          style={fill("pop")}
          transform="translate(218 208)"
        />
        <path
          d="M0-13l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z"
          style={fill("pop")}
          transform="translate(246 208)"
        />
        <path
          d="M0-13l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z"
          style={fill("pop")}
          transform="translate(274 208)"
        />
      </>
    ),
  },
  // 7.4
  {
    tones: 7,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="118" y="50" width="164" height="176" rx="34" style={fill("main")} />
        <rect x="136" y="76" width="128" height="68" rx="12" style={fill("soft")} />
        <rect x="196" y="76" width="8" height="68" rx="0" style={fill("main")} />
        <rect x="118" y="160" width="164" height="14" rx="0" style={fill("soft")} />
        <circle cx="150" cy="198" r="13" style={fill("soft")} />
        <circle cx="250" cy="198" r="13" style={fill("soft")} />
        <rect x="172" y="190" width="56" height="16" rx="8" style={fill("alt")} />
        <rect x="164" y="40" width="72" height="18" rx="9" style={fill("ink")} />
        <path
          d="M148 230L116 276M252 230L284 276M136 252H264"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
      </>
    ),
  },
  // 8.1
  {
    tones: 3,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="78" y="64" width="16" height="196" rx="8" style={fill("ink")} />
        <rect x="306" y="64" width="16" height="196" rx="8" style={fill("ink")} />
        <rect x="66" y="58" width="268" height="16" rx="8" style={fill("ink")} />
        <rect x="66" y="248" width="268" height="16" rx="8" style={fill("ink")} />
        <path
          d="M94 106H306"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <ellipse cx="118" cy="106" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="146" cy="106" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="174" cy="106" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="270" cy="106" rx="12" ry="17" style={fill("main")} />
        <path
          d="M94 150H306"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <ellipse cx="118" cy="150" rx="12" ry="17" style={fill("alt")} />
        <ellipse cx="214" cy="150" rx="12" ry="17" style={fill("alt")} />
        <ellipse cx="242" cy="150" rx="12" ry="17" style={fill("alt")} />
        <ellipse cx="270" cy="150" rx="12" ry="17" style={fill("alt")} />
        <path
          d="M94 194H306"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <ellipse cx="118" cy="194" rx="12" ry="17" style={fill("pop")} />
        <ellipse cx="146" cy="194" rx="12" ry="17" style={fill("pop")} />
        <ellipse cx="242" cy="194" rx="12" ry="17" style={fill("pop")} />
        <ellipse cx="286" cy="194" rx="12" ry="17" style={fill("pop")} />
        <path
          d="M94 228H306"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <ellipse cx="214" cy="228" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="242" cy="228" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="270" cy="228" rx="12" ry="17" style={fill("main")} />
        <ellipse cx="286" cy="228" rx="12" ry="17" style={fill("main")} />
      </>
    ),
  },
  // 8.2
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="154" cy="166" r="62" fill="none" strokeWidth="19" style={stroke("main")} />
        <circle cx="246" cy="166" r="62" fill="none" strokeWidth="19" style={stroke("alt")} />
        <path
          d="M200 124.500A62 62 0 0 1 215 153"
          fill="none"
          strokeWidth="19"
          style={stroke("main")}
        />
        <path
          d="M0 30C-46 0-34-34-12-30C-4-29 0-22 0-18C0-22 4-29 12-30C34-34 46 0 0 30z"
          style={fill("pop")}
          transform="translate(200 66) scale(1)"
        />
        <path
          d="M112 72l-10-12M288 72l10-12"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
      </>
    ),
  },
  // 8.3
  {
    tones: 1,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="108" y="70" width="158" height="108" rx="12" style={fill("ink")} />
        <rect x="118" y="80" width="138" height="84" rx="5" style={fill("soft")} />
        <path
          d="M134 104H196M134 124H230M134 144H176"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("main")}
        />
        <rect x="176" y="176" width="22" height="32" rx="0" style={fill("ink")} />
        <rect x="150" y="204" width="74" height="10" rx="5" style={fill("ink")} />
        <rect x="56" y="214" width="288" height="16" rx="6" style={fill("alt")} />
        <rect x="76" y="228" width="14" height="60" rx="3" style={fill("ink")} />
        <rect x="310" y="228" width="14" height="60" rx="3" style={fill("ink")} />
        <path
          d="M314 212V146L286 114"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
        <path d="M262 126l28-32 18 30z" style={fill("pop")} />
        <rect x="74" y="184" width="26" height="30" rx="5" style={fill("main")} />
      </>
    ),
  },
  // 8.4
  {
    tones: 2,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="112" y="96" width="116" height="152" rx="18" style={fill("main")} />
        <rect x="104" y="62" width="132" height="40" rx="10" style={fill("ink")} />
        <rect x="112" y="134" width="116" height="72" rx="0" style={fill("soft")} />
        <rect x="162" y="146" width="16" height="48" rx="4" style={fill("alt")} />
        <rect x="146" y="162" width="48" height="16" rx="4" style={fill("alt")} />
        <g transform="rotate(-38 278 214)">
          <rect x="236" y="196" width="88" height="38" rx="19" style={fill("alt")} />
          <path d="M280 196H305a19 19 0 0 1 0 38H280z" style={fill("soft")} />
        </g>
        <circle cx="262" cy="150" r="17" style={fill("pop")} />
        <path
          d="M253 150H271"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("soft")}
        />
      </>
    ),
  },
  // 9.1
  {
    tones: 0,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path
          d="M72 92H160V116a22 22 0 1 0 0 44V216H72z"
          style={fill("main")}
          transform="translate(8 0)"
        />
        <path
          d="M200 92H320V216H200V176a22 22 0 1 0 0-44z"
          style={fill("alt")}
          transform="translate(6 0)"
        />
        <circle cx="106" cy="122" r="9" style={fill("soft")} />
        <circle cx="292" cy="186" r="9" style={fill("soft")} />
        <path
          d="M150 244H250M234 230L250 244L234 258"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("pop")}
        />
      </>
    ),
  },
  // 9.2
  {
    tones: 3,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="rotate(-42 200 156)">
          <rect x="188" y="86" width="24" height="176" rx="9" style={fill("alt")} />
          <path d="M150 52H232Q250 52 254 80V94H150z" style={fill("ink")} />
          <rect x="146" y="48" width="20" height="50" rx="5" style={fill("ink")} />
        </g>
        <g transform="rotate(42 200 156)">
          <rect x="189" y="126" width="22" height="136" rx="10" style={fill("pop")} />
          <rect x="194" y="64" width="12" height="66" rx="2" style={fill("soft")} />
          <path d="M190 44H210L206 66H194z" style={fill("soft")} />
        </g>
      </>
    ),
  },
  // 9.3
  {
    tones: 5,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="200" cy="150" r="98" style={fill("ink")} />
        <circle cx="200" cy="150" r="82" style={fill("soft")} />
        <path d="M200 84L222 150H178z" style={fill("alt")} />
        <path d="M200 216L178 150H222z" style={fill("main")} />
        <circle cx="200" cy="150" r="9" style={fill("soft")} />
        <path
          d="M200 76v2M200 222v2M126 150h2M272 150h2"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <rect x="188" y="30" width="24" height="24" rx="8" style={fill("ink")} />
      </>
    ),
  },
  // 9.4
  {
    tones: 1,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="80" y="122" width="240" height="126" rx="12" style={fill("ink")} />
        <g transform="rotate(-12 84 118)">
          <rect x="80" y="86" width="240" height="32" rx="6" style={fill("soft")} />
          <path d="M96 86h28l-18 32h-28z" style={fill("ink")} />
          <path d="M152 86h28l-18 32h-28z" style={fill("ink")} />
          <path d="M208 86h28l-18 32h-28z" style={fill("ink")} />
          <path d="M264 86h28l-18 32h-28z" style={fill("ink")} />
        </g>
        <path d="M176 156L236 186L176 216z" style={fill("alt")} />
        <circle cx="110" cy="226" r="8" style={fill("pop")} />
        <circle cx="290" cy="146" r="8" style={fill("main")} />
      </>
    ),
  },
  // 10.1
  {
    tones: 4,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <circle cx="190" cy="160" r="96" style={fill("main")} />
        <circle cx="190" cy="160" r="74" style={fill("soft")} />
        <circle cx="190" cy="160" r="52" style={fill("main")} />
        <circle cx="190" cy="160" r="30" style={fill("soft")} />
        <circle cx="190" cy="160" r="12" style={fill("alt")} />
        <path
          d="M190 160L300 62"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
        <path d="M286 74L292 36L322 26L318 56L346 54L332 82L300 88z" style={fill("pop")} />
      </>
    ),
  },
  // 10.2
  {
    tones: 7,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <rect x="96" y="70" width="190" height="186" rx="8" style={fill("soft")} />
        <path d="M286 110H318V236Q318 256 298 256H270Q286 252 286 236z" style={fill("main")} />
        <rect x="114" y="88" width="154" height="26" rx="4" style={fill("ink")} />
        <rect x="114" y="128" width="72" height="58" rx="4" style={fill("alt")} />
        <path d="M114 186l24-30 16 16 12-10 20 24z" style={fill("main")} />
        <path
          d="M202 134H264M202 154H264M202 174H250M118 206H264M118 228H230"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("tint")}
        />
      </>
    ),
  },
  // 10.3
  {
    tones: 6,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <g transform="rotate(-6 170 160)">
          <rect x="90" y="56" width="156" height="204" rx="10" style={fill("soft")} />
          <path
            d="M114 92H196M114 118H222M114 144H222M114 170H180"
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={stroke("tint")}
          />
          <path
            d="M116 226q14-26 24-4t22-6 24 4"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={stroke("main")}
          />
        </g>
        <g transform="rotate(38 270 140)">
          <rect x="254" y="46" width="36" height="112" rx="12" style={fill("main")} />
          <rect x="254" y="126" width="36" height="14" rx="0" style={fill("pop")} />
          <path d="M256 160H288L278 200L272 214L266 200z" style={fill("ink")} />
          <path
            d="M272 178V204"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={stroke("soft")}
          />
        </g>
      </>
    ),
  },
  // 10.4
  {
    tones: 1,
    scene: () => (
      <>
        <circle cx="200" cy="150" r="116" style={fill("tint")} />
        <path d="M136 78H264L318 136L200 254L82 136z" style={fill("main")} />
        <path d="M136 78L160 136H82zM264 78L240 136H318z" style={fill("pop")} />
        <path d="M160 136L200 78L240 136z" style={fill("soft")} />
        <path d="M160 136H240L200 254z" style={fill("alt")} />
        <path
          d="M326 72l14-14M66 72L52 58M200 48V32"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={stroke("ink")}
        />
      </>
    ),
  },
];

/**
 * The drawings of stages 11 to 30, read only where one of them is shown. `loading` keeps the wait for them to
 * the drawing itself: without it Next puts no boundary around the drawing, and everything beside it is taken
 * off the screen until it comes (the whole top of Home, each time it opened, 2026-12-27).
 */
const NextScene = dynamic(() => import("./word-cover-scenes-next"), { loading: () => null });
const NEXT_PARTS = 80;

/** The same drawings once this browser has read them ahead (readStageDrawings): drawn with no wait at all. */
let nextScenes: typeof NextSceneShapes | null = null;

/**
 * Reads a stage's drawings before they are shown, so that what holds one can come in whole. Null: they are
 * here already. For effects only: the server and the first drawing of a page must agree on NextScene.
 */
export function readStageDrawings(stage: number): Promise<void> | null {
  if (nextScenes || (stage - 1) * 4 < FIRST.length) return null;
  return import("./word-cover-scenes-next").then(
    (module) => {
      nextScenes = module.default;
    },
    // Not read: the drawing asks for itself when it is shown.
    () => undefined,
  );
}

/** `stage` and `part`: the place on a learner's road. The drawings are kept by the part's home (road-order.ts). */
function partAt(stage: number, part: number, order: RoadOrder): (typeof FIRST)[number] {
  const home = order.homeOf({ stage, part });
  const index = (home.stage - 1) * 4 + home.part - 1;
  const next = index - FIRST.length;
  if (next < 0 || next >= NEXT_PARTS) return FIRST[index] ?? FIRST[0]!;
  const Scene = nextScenes ?? NextScene;
  return {
    // By the place, so that neighbours never share their colours, the last of the first forty included.
    tones: (stage * 4 + part - 1) % PALETTES.length,
    // In a fragment like the others: the badge goes over the shapes inside (desk/emblem.tsx).
    scene: () => (
      <>
        <Scene index={next} />
      </>
    ),
  };
}

/** The tones of a part (1 to 4) of a stage (1 to 30): its banner and its book take the main one. */
export function stagePartTones(stage: number, part: number, order: RoadOrder): Palette {
  return PALETTES[partAt(stage, part, order).tones]!;
}

export const STAGE_PART_DRAWINGS = FIRST.length + NEXT_PARTS;

/** The drawing itself, for an <svg> that sets its tones (stagePartVars) on a group around it. */
export function stagePartScene(stage: number, part: number, order: RoadOrder): ReactNode {
  return partAt(stage, part, order).scene();
}

/** The tones of a part's drawing as the colours its shapes read. */
export function stagePartVars(stage: number, part: number, order: RoadOrder): CSSProperties {
  return Object.fromEntries(
    Object.entries(stagePartTones(stage, part, order)).map(([tone, colour]) => [
      `--wc-${tone}`,
      colour,
    ]),
  ) as CSSProperties;
}

/** Fills its parent, which must be `relative` and clip its corners. */
export function StagePartArt({
  stage,
  part,
  order,
}: {
  stage: number;
  part: number;
  order: RoadOrder;
}) {
  const tones = stagePartTones(stage, part, order);
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 block"
      style={{ ...stagePartVars(stage, part, order), background: tones.bg }}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        {partAt(stage, part, order).scene()}
      </svg>
    </span>
  );
}
