import type { ReactNode } from "react";

import { fill, palette, stroke, type Palette } from "@/components/words/word-cover-kit";

/**
 * The drawings of the fourth expansion's eight topics (src/data/word-lists/expansion-4.ts): the most
 * used words of English. Same rules as the other drawings (word-cover-art.tsx): flat shapes in a
 * 400 x 300 box, painted only with the seven tones of the cover, nothing yellow.
 */

export const CORE_PALETTES: Record<string, Palette> = {
  "Everyday Actions": palette([
    "#dcebf5",
    "#c6ddec",
    "#26364f",
    "#e0694f",
    "#3f78b8",
    "#fff8f1",
    "#4fa58a",
  ]),
  Time: palette(["#e6e0f3", "#d4caea", "#2d2850", "#6a57b8", "#e2727d", "#fbf9ff", "#3fa399"]),
  "Describing Things": palette([
    "#dff0ea",
    "#c9e3da",
    "#20403f",
    "#e5694f",
    "#2f8f88",
    "#fbfffc",
    "#7a68c4",
  ]),
  "Around Town": palette([
    "#f3e1d8",
    "#e9cdbf",
    "#33303f",
    "#4a77b0",
    "#d9654f",
    "#fdf6f1",
    "#4f9a6f",
  ]),
  Communication: palette([
    "#d9eaf6",
    "#c2dbee",
    "#1f3350",
    "#2f7fb8",
    "#e56a72",
    "#ffffff",
    "#39a08f",
  ]),
  "Getting Things Done": palette([
    "#e1efdf",
    "#cbe1c8",
    "#263f30",
    "#3a9466",
    "#4474b5",
    "#fcfdf8",
    "#e36a52",
  ]),
  "Ideas and Arguments": palette([
    "#efdfe9",
    "#e3cbdc",
    "#3a2542",
    "#8a58a8",
    "#e0687c",
    "#fef7fb",
    "#3d9fa0",
  ]),
  "Change and Results": palette([
    "#dde6f2",
    "#c8d6e9",
    "#22304c",
    "#4668b0",
    "#e2684f",
    "#fafcff",
    "#349a86",
  ]),
};

/** A person walking, out of the door and into the day: the sun, the path, a bag. */
function EverydayActions() {
  return (
    <>
      <circle cx="292" cy="96" r="50" style={fill("tint")} />
      <circle cx="292" cy="96" r="30" style={fill("main")} opacity=".85" />
      <rect y="250" width="400" height="50" style={fill("tint")} />
      <rect x="48" y="84" width="104" height="166" rx="6" style={fill("alt")} />
      <rect x="60" y="96" width="80" height="154" rx="3" style={fill("ink")} />
      <path d="M60 96L106 112V264L60 250Z" style={fill("soft")} />
      <circle cx="96" cy="184" r="5" style={fill("main")} />
      <path
        d="M300 274H326M346 274H366M254 274H280"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".8"
        style={stroke("soft")}
      />
      <path
        d="M212 186L236 218L232 258"
        fill="none"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("ink")}
      />
      <path
        d="M208 186L196 224L170 246"
        fill="none"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("ink")}
      />
      <path
        d="M226 258H250"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        style={stroke("main")}
      />
      <path
        d="M166 240L180 256"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        style={stroke("main")}
      />
      <path
        d="M206 128L186 152L194 178"
        fill="none"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("pop")}
      />
      <rect x="192" y="112" width="40" height="84" rx="19" style={fill("pop")} />
      <path
        d="M218 130L240 154L260 146"
        fill="none"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("pop")}
      />
      <circle cx="262" cy="145" r="7" style={fill("soft")} />
      <circle cx="218" cy="86" r="21" style={fill("soft")} />
      <path d="M197 86a21 21 0 0 1 40-9q-14 7-25 3q-2 8-8 12q-5-1-7-6z" style={fill("ink")} />
      <path d="M184 176h22v26a6 6 0 0 1-6 6h-10a6 6 0 0 1-6-6z" opacity=".95" style={fill("alt")} />
    </>
  );
}

/** A clock between day and night, and a calendar page. */
function Time() {
  return (
    <>
      <circle cx="184" cy="150" r="122" style={fill("tint")} />
      <circle cx="64" cy="76" r="20" style={fill("alt")} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <rect
          key={angle}
          x="62"
          y="40"
          width="4"
          height="10"
          rx="2"
          transform={`rotate(${angle} 64 76)`}
          style={fill("alt")}
        />
      ))}
      <path d="M338 48a27 27 0 1 0 22 42a22 22 0 0 1-22-42z" style={fill("main")} />
      <circle cx="312" cy="118" r="3.5" style={fill("main")} />
      <circle cx="372" cy="122" r="3" style={fill("main")} />
      <circle cx="184" cy="150" r="94" style={fill("main")} />
      <circle cx="184" cy="150" r="78" style={fill("soft")} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
        <rect
          key={angle}
          x="181.5"
          y="80"
          width="5"
          height={angle % 90 === 0 ? 15 : 8}
          rx="2.5"
          transform={`rotate(${angle} 184 150)`}
          style={fill("ink")}
        />
      ))}
      <path
        d="M184 150L150 126"
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        style={stroke("ink")}
      />
      <path
        d="M184 150L228 112"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        style={stroke("alt")}
      />
      <circle cx="184" cy="150" r="8" style={fill("ink")} />
      <g transform="rotate(6 310 212)">
        <rect x="266" y="170" width="88" height="88" rx="10" style={fill("soft")} />
        <path
          d="M266 194V180A10 10 0 0 1 276 170H344A10 10 0 0 1 354 180V194Z"
          style={fill("alt")}
        />
        <rect x="284" y="162" width="6" height="18" rx="3" style={fill("ink")} />
        <rect x="330" y="162" width="6" height="18" rx="3" style={fill("ink")} />
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={278 + col * 17}
              y={204 + row * 17}
              width="11"
              height="11"
              rx="3"
              opacity={row === 1 && col === 2 ? 1 : 0.35}
              style={fill(row === 1 && col === 2 ? "pop" : "main")}
            />
          )),
        )}
      </g>
    </>
  );
}

/** A pair of scales: the big heavy block goes down, the small light balloon goes up. */
function DescribingThings() {
  return (
    <>
      <circle cx="200" cy="146" r="118" style={fill("tint")} />
      <rect y="256" width="400" height="44" style={fill("tint")} />
      <rect x="194" y="84" width="12" height="164" rx="4" style={fill("ink")} />
      <path d="M152 256Q156 236 200 236Q244 236 248 256Z" style={fill("ink")} />
      <g transform="rotate(-13 200 90)">
        <rect x="84" y="84" width="232" height="11" rx="5.5" style={fill("alt")} />
      </g>
      <circle cx="200" cy="90" r="13" style={fill("soft")} />
      <circle cx="200" cy="90" r="6" style={fill("main")} />
      <path
        d="M92 115L54 200M92 115L130 200M308 65L276 144M308 65L340 144"
        fill="none"
        strokeWidth="3.5"
        style={stroke("ink")}
      />
      <path d="M44 200H140Q134 226 92 226Q50 226 44 200Z" style={fill("alt")} />
      <path d="M266 144H350Q344 166 308 166Q272 166 266 144Z" style={fill("alt")} />
      <rect x="62" y="142" width="60" height="58" rx="8" style={fill("main")} />
      <rect x="72" y="152" width="40" height="7" rx="3.5" opacity=".45" style={fill("soft")} />
      <rect x="298" y="124" width="20" height="20" rx="5" style={fill("pop")} />
      <ellipse cx="356" cy="50" rx="17" ry="21" style={fill("pop")} />
      <path d="M356 71q-8 18 2 34" fill="none" strokeWidth="3" style={stroke("ink")} />
      <ellipse cx="350" cy="42" rx="4" ry="7" opacity=".6" style={fill("soft")} />
      <rect x="286" y="216" width="22" height="40" rx="5" style={fill("main")} />
      <rect x="316" y="178" width="22" height="78" rx="5" style={fill("soft")} />
    </>
  );
}

/** A street: houses, a shop, a tree and a signpost. */
function AroundTown() {
  return (
    <>
      <circle cx="206" cy="132" r="112" style={fill("tint")} />
      <rect x="40" y="104" width="74" height="140" style={fill("main")} />
      <rect x="108" y="58" width="80" height="186" style={fill("soft")} />
      <rect x="108" y="50" width="80" height="12" rx="3" style={fill("alt")} />
      <path d="M34 106L77 72L120 106Z" style={fill("ink")} />
      {[0, 1].flatMap((col) =>
        [0, 1].map((row) => (
          <rect
            key={`a${col}-${row}`}
            x={54 + col * 28}
            y={122 + row * 36}
            width="18"
            height="22"
            rx="2"
            style={fill("soft")}
          />
        )),
      )}
      <rect x="66" y="204" width="22" height="40" rx="2" style={fill("ink")} />
      {[0, 1, 2].flatMap((col) =>
        [0, 1, 2, 3].map((row) => (
          <rect
            key={`b${col}-${row}`}
            x={119 + col * 22}
            y={76 + row * 32}
            width="14"
            height="20"
            rx="2"
            opacity=".85"
            style={fill("main")}
          />
        )),
      )}
      <rect x="138" y="208" width="20" height="36" rx="2" style={fill("alt")} />
      <rect x="196" y="150" width="100" height="94" style={fill("soft")} />
      <path
        d="M190 150H302V166a11 11 0 0 1-22 0a11 11 0 0 1-23 0a11 11 0 0 1-22 0a11 11 0 0 1-23 0a11 11 0 0 1-22 0Z"
        style={fill("alt")}
      />
      <rect x="206" y="188" width="42" height="36" rx="3" style={fill("main")} />
      <rect x="258" y="188" width="26" height="56" rx="3" style={fill("ink")} />
      <rect x="324" y="192" width="8" height="52" style={fill("ink")} />
      <circle cx="328" cy="168" r="32" style={fill("pop")} />
      <circle cx="350" cy="186" r="18" style={fill("pop")} />
      <rect y="244" width="400" height="56" style={fill("ink")} />
      <path
        d="M16 274H66M106 274H156M196 274H246M286 274H336M376 274H400"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        style={stroke("soft")}
      />
      <rect x="254" y="62" width="6" height="88" style={fill("ink")} />
      <path d="M232 66H284L298 78L284 90H232Z" style={fill("main")} />
      <path d="M282 98H236L222 110L236 122H282Z" style={fill("pop")} />
    </>
  );
}

/** Two people talking: two heads, two speech bubbles. */
function Communication() {
  return (
    <>
      <circle cx="200" cy="150" r="120" style={fill("tint")} />
      <path d="M40 300V268Q40 220 94 220Q148 220 148 268V300Z" style={fill("main")} />
      <path d="M252 300V268Q252 220 306 220Q360 220 360 268V300Z" style={fill("alt")} />
      <rect x="82" y="196" width="24" height="36" rx="10" style={fill("soft")} />
      <rect x="294" y="196" width="24" height="36" rx="10" style={fill("soft")} />
      <circle cx="94" cy="174" r="34" style={fill("soft")} />
      <circle cx="306" cy="174" r="34" style={fill("soft")} />
      <path d="M60 174a34 34 0 0 1 64-16q-20 6-40-2q-2 14-12 20q-6 0-12-2z" style={fill("ink")} />
      <path
        d="M340 178a34 34 0 1 0-66-14q22 2 40-12q8 12 14 16v50q12-12 12-40z"
        style={fill("ink")}
      />
      <path
        d="M70 44H188A16 16 0 0 1 204 60V98A16 16 0 0 1 188 114H136L112 136V114H70A16 16 0 0 1 54 98V60A16 16 0 0 1 70 44Z"
        style={fill("main")}
      />
      <path
        d="M78 68H180M78 88H150"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        style={stroke("soft")}
      />
      <path
        d="M234 74H332A16 16 0 0 1 348 90V112A16 16 0 0 1 332 128H306L286 146V128H234A16 16 0 0 1 218 112V90A16 16 0 0 1 234 74Z"
        style={fill("alt")}
      />
      {[256, 283, 310].map((x) => (
        <circle key={x} cx={x} cy="101" r="7" style={fill("soft")} />
      ))}
      <circle cx="324" cy="44" r="8" style={fill("pop")} />
      <circle cx="226" cy="42" r="5" style={fill("pop")} />
    </>
  );
}

/** A list with its ticks, a pencil and a wrench. */
function GettingThingsDone() {
  return (
    <>
      <circle cx="200" cy="150" r="120" style={fill("tint")} />
      <rect y="262" width="400" height="38" style={fill("tint")} />
      <g transform="rotate(-4 190 158)">
        <rect x="116" y="56" width="148" height="204" rx="14" style={fill("alt")} />
        <rect x="128" y="74" width="124" height="174" rx="6" style={fill("soft")} />
        <rect x="162" y="44" width="56" height="26" rx="8" style={fill("ink")} />
        <circle cx="190" cy="50" r="5" style={fill("soft")} />
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(0 ${row * 38})`}>
            <rect
              x="140"
              y="92"
              width="24"
              height="24"
              rx="6"
              opacity={row === 3 ? 0.35 : 1}
              style={fill("main")}
            />
            {row < 3 && (
              <path
                d="M146 104l5 6 9-11"
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={stroke("soft")}
              />
            )}
            <rect
              x="176"
              y="100"
              width={[62, 48, 58, 40][row]}
              height="8"
              rx="4"
              opacity={row === 3 ? 0.9 : 0.35}
              style={fill("ink")}
            />
          </g>
        ))}
      </g>
      <g transform="rotate(28 306 180)">
        <rect x="294" y="104" width="24" height="112" style={fill("pop")} />
        <rect x="302" y="104" width="8" height="112" opacity=".3" style={fill("soft")} />
        <path d="M294 216H318L306 244Z" style={fill("soft")} />
        <path d="M302 234H310L306 244Z" style={fill("ink")} />
        <rect x="294" y="94" width="24" height="12" style={fill("ink")} />
        <path d="M294 94V86a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v8z" style={fill("main")} />
      </g>
      <g transform="rotate(-32 70 178)">
        <rect x="61" y="140" width="18" height="96" rx="9" style={fill("ink")} />
        <path
          d="M47 122a23 23 0 0 1 14-21v21l9 7 9-7v-21a23 23 0 0 1 2 41q-4 4-4 8H63q0-4-4-8a23 23 0 0 1-12-20z"
          style={fill("ink")}
        />
        <circle cx="70" cy="222" r="4.5" style={fill("soft")} />
      </g>
    </>
  );
}

/** A light bulb whose idea branches into linked points. */
function IdeasAndArguments() {
  return (
    <>
      <circle cx="200" cy="142" r="120" style={fill("tint")} />
      <path
        d="M152 118L84 76M150 146L66 168M248 118L316 72M250 146L336 162M84 76L66 168M316 72L336 162"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        style={stroke("ink")}
      />
      <circle cx="84" cy="76" r="22" style={fill("alt")} />
      <circle cx="66" cy="168" r="16" style={fill("pop")} />
      <circle cx="316" cy="72" r="18" style={fill("pop")} />
      <circle cx="336" cy="162" r="24" style={fill("alt")} />
      <path
        d="M75 76l6 7 12-14"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("soft")}
      />
      <path
        d="M328 154l16 16M344 154l-16 16"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        style={stroke("soft")}
      />
      <path
        d="M200 52A66 66 0 0 1 238 172Q226 182 226 200H174Q174 182 162 172A66 66 0 0 1 200 52Z"
        style={fill("main")}
      />
      <path
        d="M160 108A44 44 0 0 1 186 74"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        opacity=".55"
        style={stroke("soft")}
      />
      <path
        d="M190 198V148L178 128M210 198V148L222 128M190 148H210"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={stroke("soft")}
      />
      <rect x="172" y="204" width="56" height="12" rx="6" style={fill("ink")} />
      <rect x="176" y="220" width="48" height="12" rx="6" style={fill("ink")} />
      <path d="M184 236H216Q212 250 200 250Q188 250 184 236Z" style={fill("ink")} />
    </>
  );
}

/** Dominoes: one push, and everything after it changes, up to the flag. */
function ChangeAndResults() {
  const dominoes: [x: number, angle: number, tone: "main" | "alt" | "pop" | "soft"][] = [
    [74, 56, "alt"],
    [112, 46, "main"],
    [150, 34, "pop"],
    [188, 20, "main"],
    [226, 7, "alt"],
    [264, 0, "main"],
  ];
  return (
    <>
      <circle cx="200" cy="140" r="118" style={fill("tint")} />
      <rect y="244" width="400" height="56" style={fill("tint")} />
      <rect x="30" y="240" width="340" height="10" rx="5" style={fill("ink")} />
      {dominoes.map(([x, angle, tone]) => (
        <g key={x} transform={`rotate(${angle} ${x + 20} 240)`}>
          <rect x={x} y="148" width="20" height="92" rx="5" style={fill(tone)} />
          <rect x={x + 4} y="192" width="12" height="3" rx="1.5" style={fill("soft")} />
          <circle cx={x + 10} cy="170" r="4" style={fill("soft")} />
          <circle cx={x + 10} cy="216" r="4" style={fill("soft")} />
        </g>
      ))}
      <rect x="326" y="112" width="7" height="130" rx="3" style={fill("ink")} />
      <path d="M333 116H378L364 134L378 152H333Z" style={fill("pop")} />
      <path
        d="M62 128Q150 40 274 92"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="2 17"
        style={stroke("main")}
      />
      <path d="M270 74L300 104L260 110Z" style={fill("main")} />
      <circle cx="52" cy="140" r="12" style={fill("alt")} />
    </>
  );
}

export const CORE_SCENES: Record<string, () => ReactNode> = {
  "Everyday Actions": EverydayActions,
  Time,
  "Describing Things": DescribingThings,
  "Around Town": AroundTown,
  Communication,
  "Getting Things Done": GettingThingsDone,
  "Ideas and Arguments": IdeasAndArguments,
  "Change and Results": ChangeAndResults,
};
