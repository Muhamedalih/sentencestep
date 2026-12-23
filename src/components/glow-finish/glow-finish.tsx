"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { SPARK_BODY } from "@/components/spark/geometry";
import { Spark } from "@/components/spark/spark";
import { SparkPaths } from "@/components/spark/spark-shape";

import { EMBLEMS, type Emblem, type EmblemKind } from "./emblems";
import { glowStrings } from "./strings";
import { lockedPress } from "@/lib/billing/locked-press";

/*
 * «لحظة التوهّج» (permission glowFinish): one finish page for every section, the approved mock-up
 * reports/achievement-pages-glow-mockup-2026-12-16.html. A black screen with no top bar; the
 * section's emblem appears grey and catches fire in the pink of the streak flame from the bottom up
 * (sparks, three rising notes, a tick-tick buzz), then keeps breathing with rising embers (a tap
 * makes it flare); the title; three widget tiles pop in one by one with rising notes and count up,
 * the best one taking a glowing ring and twinkles; the target words pop in and are heard on a tap;
 * one iris button names the way on, with a square button beside it. Pure CSS + Web Animations;
 * reduced motion shows the lit page at once. The values below are the mock-up's own.
 */

const PINK = "#ff3d6e";
const PINK_HI = "#ff6f92";
const TONES = { pink: "#ff3d6e", ice: "#5fb8e8", mint: "#3fd49a" } as const;
const NOTES = [523.25, 659.25, 783.99, 880, 987.77];
const BTN = "#7C8CFF";
const BTN_INK = "#10131F";
const BTN_EDGE = "#4B57B8";

export type GlowTone = keyof typeof TONES;
export type GlowTileIcon =
  "time" | "acc" | "count" | "words" | "fire" | "ep" | "save" | "task" | "book" | "fix" | "star";

export interface GlowTile {
  label: string;
  tone: GlowTone;
  icon: GlowTileIcon;
  /** A number counts up from 0; a string (a time, «—») is shown as it is. */
  value: number | string;
  /** Small text after the number: «%», «/10». */
  suffix?: string;
  best?: boolean;
}

export interface GlowWord {
  text: string;
  meaning?: string;
  /** Plays the word's own clip; without it the browser's voice reads it. */
  onSay?: () => void;
}

export interface GlowAction {
  label: string;
  href?: string;
  /** `href` is behind Premium: pressing it opens the subscribe pop-up, naming this title. */
  lockedTitle?: string;
  onClick?: () => void;
}

export interface GlowFinishProps {
  emblem: EmblemKind;
  title: string;
  sub?: string | null;
  tiles: GlowTile[];
  words?: GlowWord[];
  /** The language the browser voice reads the words in when a word has no clip. */
  wordsLang?: string;
  primary: GlowAction;
  /** Permission phoneVisual, on a phone: the main button shows where it leads (its picture and name) instead of the label alone. */
  next?: { caption: string; title: string; picture?: ReactNode } | null;
  /** Permission phoneVisual, on a phone: a quiet way home as the last line. */
  home?: GlowAction | null;
  /** A practice of the target words: a small glowing round button in the words box's header. */
  practice?: GlowAction | null;
  /** The word shown beside the pink button of `practice` (default «تدرّب»), e.g. «اختبر». */
  practiceText?: string;
  side?: (GlowAction & { icon: "again" | "share" | "home" }) | null;
  /** Small lines under the buttons: a failed save with its retry, a sign-in link… */
  footer?: ReactNode;
  /** A bigger moment (a season, the whole day): more sparks. */
  big?: boolean;
}

let audio: AudioContext | null = null;
function tone(freq: number, dur = 0.16, vol = 0.045, type: OscillatorType = "sine", at = 0) {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    audio ??= new Ctx();
    if (audio.state === "suspended") void audio.resume();
    const t = audio.currentTime + at;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {
    // No sound is fine.
  }
}

function vibrate(pattern: number | number[]) {
  try {
    // Only after the learner has touched the page: before that the browser refuses (and logs it).
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    navigator.vibrate?.(pattern);
  } catch {
    // Not every browser lets a page vibrate.
  }
}

const ICONS: Record<GlowTileIcon, ReactNode> = {
  time: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  acc: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  count: <path d="M5 7h14M5 12h14M5 17h9" />,
  words: (
    <>
      <path d="M3.5 18l4-12 4 12M5 14h5" />
      <path d="M15.5 11a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM18.5 10v8" />
    </>
  ),
  fire: (
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 1.5.8 2.5 1.8 2.5 0-3-.8-5 .7-7.5z" />
  ),
  ep: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="3.5" />
      <path d="M10.5 9.5l4 2.5-4 2.5z" />
    </>
  ),
  save: <path d="M7 4h10v16l-5-3.5L7 20z" />,
  task: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  book: <path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5z" />,
  fix: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.7" />
      <path d="M20 4v5h-5" />
    </>
  ),
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
};

const SIDE_ICONS = {
  share: (
    <>
      <path d="M12 15V3.5M7.5 8L12 3.5 16.5 8" />
      <path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12" />
    </>
  ),
  again: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.7" />
      <path d="M4 4v5h5" />
    </>
  ),
  home: (
    <>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 9.5V20h12V9.5" />
    </>
  ),
};

const TWINKLE = "M6 0l1.3 4.7L12 6l-4.7 1.3L6 12 4.7 7.3 0 6l4.7-1.3z";

const CSS = `
.gf{position:fixed;inset:0;z-index:90;background:#000;color:#fff;overflow-y:auto;overscroll-behavior:contain}
.gf-in{min-height:100%;display:flex;flex-direction:column;align-items:center;padding:max(env(safe-area-inset-top),16px) 20px max(env(safe-area-inset-bottom),22px);max-width:460px;margin:0 auto}
.gf-hero{flex:none;height:282px;margin-top:auto;display:flex;align-items:center;justify-content:center;position:relative;width:100%}
.gf-em{position:relative;width:166px;height:200px;-webkit-tap-highlight-color:transparent;outline:none;background:none;border:0;padding:0;cursor:pointer}
.gf-em svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transform-origin:50% 90%}
.gf-glow{position:absolute;left:50%;top:52%;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,61,110,.42),rgba(255,61,110,.12) 45%,transparent 70%);opacity:0;transition:opacity .7s ease}
.gf-lit .gf-glow{opacity:1;animation:gf-glow 2.4s ease-in-out infinite}
@keyframes gf-glow{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.1);opacity:1}}
.gf-shape{transform-box:fill-box;transform-origin:50% 100%}
.gf-lit .gf-shape{animation:gf-breathe 3s ease-in-out infinite}
@keyframes gf-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}
.gf-flame.gf-lit .gf-shape{animation:gf-flick 1.7s ease-in-out infinite}
@keyframes gf-flick{0%,100%{transform:scale(1,1) skewX(0)}20%{transform:scale(.98,1.045) skewX(-2deg)}45%{transform:scale(1.02,.975) skewX(1.5deg)}70%{transform:scale(.99,1.03) skewX(-1deg)}}
.gf-flame.gf-lit .gf-core{animation:gf-core 1.15s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes gf-core{0%,100%{transform:translate(0,0) scale(1)}30%{transform:translate(-1.5px,-2px) scale(.96,1.06)}60%{transform:translate(1.5px,1px) scale(1.03,.97)}}
.gf-ember{position:absolute;border-radius:50%;pointer-events:none;opacity:0}
.gf-lit .gf-ember{animation:gf-ember 2.6s ease-out infinite}
@keyframes gf-ember{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),-80px) scale(.2);opacity:0}}
.gf-sp{position:absolute;right:-17%;top:-7%;width:34%;pointer-events:none;transform-origin:50% 100%;animation:gf-sp-in .64s cubic-bezier(.3,1.25,.5,1) .35s both}
.gf-em .gf-sp svg{position:static;inset:auto;width:100%;height:auto}
@keyframes gf-sp-in{0%{opacity:0;transform:translate(-130%,95%) scale(.55)}55%{opacity:1;transform:translate(-35%,-38%) scale(.94,1.07)}80%{transform:translate(0,0) scale(1.14,.86)}100%{transform:none}}
.gf-tap{position:absolute;bottom:2px;left:0;right:0;text-align:center;font-size:11.5px;color:#4a4a50;opacity:0;transition:opacity .5s}
.gf-lit~.gf-tap{opacity:1}
.gf-rise{opacity:0;transform:translateY(12px)}
.gf-on{opacity:1!important;transform:none!important;transition:opacity .45s ease,transform .6s cubic-bezier(.3,1.4,.5,1)}
.gf-h{flex:none;text-align:center;width:100%}
.gf-h h1{font-size:30px;font-weight:800;letter-spacing:-.01em;line-height:1.25;margin:0}
.gf-h p{font-size:14px;color:#8e8e93;margin:6px 0 0}
.gf-tiles{flex:none;width:100%;display:grid;gap:10px;margin-top:24px}
.gf-tile{position:relative;background:#1c1c1e;border-radius:22px;padding:12px 8px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;opacity:0;transform:scale(.6);border:0;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit}
.gf-tile.gf-on{transition:opacity .25s ease,transform .5s cubic-bezier(.3,1.4,.5,1)}
.gf-tl{font-size:12px;color:#8e8e93;font-weight:600;display:flex;align-items:center;gap:6px;white-space:nowrap}
.gf-tl i{width:7px;height:7px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c)}
.gf-tv{display:flex;align-items:center;gap:7px;direction:ltr}
.gf-tv svg{width:18px;height:18px;color:var(--c);filter:drop-shadow(0 0 6px var(--c));fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.gf-tv b{font-size:25px;font-weight:700;letter-spacing:-.5px;font-variant-numeric:tabular-nums}
.gf-tv small{font-size:.58em;color:#8e8e93;font-weight:600;margin-left:1px}
.gf-best::before{content:"";position:absolute;inset:-4px;border-radius:26px;border:2px solid var(--c);opacity:0;box-shadow:0 0 22px -2px var(--c);transition:opacity .5s;pointer-events:none}
.gf-best.gf-ring::before{opacity:1}
.gf-tw{position:absolute;width:12px;height:12px;color:var(--c);opacity:0;pointer-events:none}
.gf-best.gf-ring .gf-tw{animation:gf-tw 1.8s ease-in-out infinite}
@keyframes gf-tw{0%,100%{opacity:0;transform:scale(.4) rotate(0)}40%{opacity:1;transform:scale(1) rotate(20deg)}70%{opacity:.2;transform:scale(.6) rotate(40deg)}}
.gf-ex{flex:none;width:100%;margin-top:12px;background:#1c1c1e;border-radius:22px;padding:14px 16px}
.gf-exh{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.gf-exh span{font-size:13px;color:#8e8e93;font-weight:600}
.gf-exh em{font-style:normal;font-size:11.5px;color:#5c5c63}
.gf-exh:has(.gf-pr){align-items:center}
.gf-pr{display:inline-flex;align-items:center;gap:8px;color:#c7c7cc;font-size:12.5px;font-weight:600;text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.gf-pr i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#ff6f92,#ff2d63);box-shadow:0 0 14px -2px #ff3d6e;transition:transform .12s}
.gf-pr:active i{transform:scale(.9)}
.gf-pr svg{width:15px;height:15px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.gf-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:11px}
.gf-chip{background:#2c2c2e;border-radius:14px;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start;border:0;color:#fff;font:inherit;cursor:pointer;opacity:0;transform:translateY(8px) scale(.85)}
.gf-chip.gf-pop{opacity:1;transform:none;transition:opacity .25s,transform .45s cubic-bezier(.3,1.4,.5,1),box-shadow .25s,background .25s}
.gf-chip b{font-size:15px;font-weight:700}
.gf-chip span{font-size:11px;color:#8e8e93}
.gf-chip.gf-say{background:#3a1d27;box-shadow:0 0 0 1.5px #ff3d6e,0 0 16px -2px #ff3d6e}
.gf-btns{width:100%;margin-top:auto;padding-top:22px;display:flex;gap:10px;flex:none}
.gf-pri{flex:1;height:56px;border-radius:18px;background:var(--spark-cta,${BTN});color:var(--spark-cta-ink,${BTN_INK});font-size:17px;font-weight:800;box-shadow:0 4px 0 var(--spark-cta-edge,${BTN_EDGE});transition:transform .12s,box-shadow .12s;display:flex;align-items:center;justify-content:center;border:0;cursor:pointer;text-decoration:none;padding:0 14px;text-align:center}
.gf-pri:active{transform:translateY(3px);box-shadow:0 1px 0 var(--spark-cta-edge,${BTN_EDGE})}
.gf-sq{width:58px;height:56px;flex:none;border-radius:18px;border:1.5px solid #2c2c2e;display:grid;place-items:center;color:#c7c7cc;box-shadow:0 4px 0 #1c1c1e;transition:transform .12s,box-shadow .12s;background:none;cursor:pointer}
.gf-sq svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gf-sq:active{transform:translateY(3px);box-shadow:0 1px 0 #1c1c1e}
.gf-foot{width:100%;margin-top:12px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:13px;color:#8e8e93;text-align:center}
.gf-foot a,.gf-foot button{color:#c7c7cc;text-decoration:underline;text-underline-offset:3px;background:none;border:0;font:inherit;cursor:pointer}
/* Permission phoneVisual: the next story's picture and name in the main button, a way home. Phones only. */
.gf-nx,.gf-hm{display:none}
@media (max-width:767.98px){
 .gf-pn{height:76px;border-radius:20px;padding:9px}
 .gf-pn .gf-lb{display:none}
 .gf-pn+.gf-sq{height:76px}
 .gf-nx{display:grid;width:100%;grid-template-columns:minmax(0,1fr) 38px;gap:13px;align-items:center;text-align:left;padding-left:9px}
 .gf-nx[data-pic]{grid-template-columns:76px minmax(0,1fr) 38px;padding-left:0}
 .gf-np{position:relative;width:76px;height:58px;border-radius:13px;overflow:hidden}
 .gf-np>svg{width:100%;height:100%;display:block}
 .gf-nt{min-width:0}
 .gf-nt small{display:block;font-size:13px;font-weight:650;line-height:1.35;text-align:left}
 .gf-nt b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:17px;font-weight:800;line-height:1.16}
 .gf-nx>svg{width:17px;height:17px;fill:currentColor;justify-self:center}
 .gf-hm{display:flex;flex:none;align-items:center;height:44px;padding:0 18px;font-size:14.5px;font-weight:650;color:#c7c7cc;text-decoration:none;background:none;border:0;cursor:pointer}
}
@media (max-width:379.98px){
 .gf-nx[data-pic]{grid-template-columns:62px minmax(0,1fr) 30px;gap:10px}
 .gf-np{width:62px;height:52px}
 .gf-nt b{font-size:16px}
}
@media (max-width:767.98px){
 .gf-ph .gf-h p{unicode-bidi:plaintext}
 .gf-ph .gf-ex{padding:8px 16px 14px}
 .gf-ph .gf-exh:has(.gf-pr){min-height:44px}
 .gf-ph .gf-exh:has(.gf-pr)+.gf-chips{margin-top:4px}
}
@media (max-width:767.98px) and (max-height:820px){
 .gf-ph .gf-hero{height:186px}
 .gf-ph .gf-em{height:150px}
}
/* A short phone (a browser's bars take 100-150px): the same page, tighter, so the way on stays on the first screen. */
@media (max-width:767.98px) and (max-height:700px){
 .gf-ph .gf-hero{height:128px}
 .gf-ph .gf-em{width:98px;height:104px}
 .gf-ph .gf-glow{width:170px;height:170px;margin:-85px 0 0 -85px}
 .gf-ph .gf-h h1{font-size:25px}
 .gf-ph .gf-h p{margin-top:2px}
 .gf-ph .gf-tiles{margin-top:12px}
 .gf-ph .gf-tile{padding:9px 6px 10px;gap:4px}
 .gf-ph .gf-ex{margin-top:10px;padding:4px 14px 12px}
 .gf-ph .gf-chips{gap:6px}
 .gf-ph .gf-chip{padding:6px 10px}
 .gf-ph .gf-chip b{font-size:14px}
 .gf-ph .gf-btns{padding-top:12px}
}
/* Phone: less room above the emblem and between it and the title, so a page fits one screen. */
@media (max-width:1023px){
 .gf-in{padding-top:max(env(safe-area-inset-top),8px)}
 .gf-hero{height:222px}
 .gf-em{height:172px}
 .gf-tap{bottom:0}
 .gf-btns{padding-top:16px}
 .gf-foot{margin-top:8px;gap:6px}
}
@media (min-width:1024px){
 .gf-in{max-width:none;width:640px;padding-bottom:40px}
 .gf-hero{height:330px}
 .gf-em{width:200px;height:240px}
 .gf-glow{width:320px;height:320px;margin:-160px 0 0 -160px}
 .gf-h h1{font-size:40px}
 .gf-h p{font-size:16px;margin-top:8px}
 .gf-tiles{gap:14px;margin-top:30px}
 .gf-tile{padding:16px 12px 18px;border-radius:24px}
 .gf-tl{font-size:13.5px}
 .gf-tv b{font-size:30px}
 .gf-tv svg{width:21px;height:21px}
 .gf-ex{margin-top:14px;padding:16px 18px}
 .gf-chips{justify-content:center}
 .gf-chip{padding:10px 16px;flex-direction:row;align-items:baseline;gap:10px}
 .gf-chip b{font-size:17px}
 .gf-chip span{font-size:12.5px}
 .gf-btns{width:480px;margin-top:30px;margin-bottom:auto;padding-top:0}
}
/* A short laptop window (browser bars take 150-250px of a 768-900px screen): the same page,
   tighter, so the buttons stay on the first screen. */
@media (min-width:1024px) and (max-height:860px){
 .gf-in{padding-top:12px;padding-bottom:20px}
 .gf-hero{height:250px}
 .gf-em{width:160px;height:192px}
 .gf-glow{width:260px;height:260px;margin:-130px 0 0 -130px}
 .gf-h h1{font-size:34px}
 .gf-h p{margin-top:6px}
 .gf-tiles{margin-top:20px}
 .gf-tile{padding:12px 10px 14px}
 .gf-ex{margin-top:12px;padding:13px 18px}
 .gf-chips{margin-top:9px}
 .gf-btns{margin-top:20px}
}
@media (min-width:1024px) and (max-height:740px){
 .gf-in{padding-top:8px;padding-bottom:14px}
 .gf-hero{height:196px}
 .gf-em{width:126px;height:152px}
 .gf-glow{width:210px;height:210px;margin:-105px 0 0 -105px}
 .gf-h h1{font-size:30px}
 .gf-h p{font-size:15px;margin-top:4px}
 .gf-tiles{gap:12px;margin-top:16px}
 .gf-tile{padding:10px 10px 12px;gap:6px}
 .gf-tv b{font-size:26px}
 .gf-ex{margin-top:10px;padding:11px 16px}
 .gf-chips{margin-top:8px}
 .gf-chip{padding:8px 14px}
 .gf-btns{margin-top:16px}
}
@media (prefers-reduced-motion:reduce){.gf *{animation:none!important;transition:none!important}}
`;

function useCountUp(target: number, start: boolean, reduced: boolean, dur = 800): number {
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setValue(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduced, dur]);
  return value;
}

function TileValue({ tile, on, reduced }: { tile: GlowTile; on: boolean; reduced: boolean }) {
  const counted = useCountUp(typeof tile.value === "number" ? tile.value : 0, on, reduced);
  return (
    <b>
      {typeof tile.value === "number" ? counted : tile.value}
      {tile.suffix ? <small>{tile.suffix}</small> : null}
    </b>
  );
}

function sayWithVoice(text: string, lang: string) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    // No voice is fine.
  }
}

function ActionLink({
  action,
  className,
  children,
  ariaLabel,
}: {
  action: GlowAction;
  className: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const click = () => {
    tone(1320, 0.06, 0.025, "triangle");
    action.onClick?.();
  };
  if (action.href) {
    return (
      <Link
        href={action.href}
        {...lockedPress(action.lockedTitle !== undefined, action.href, action.lockedTitle)}
        data-upgrade-counts=""
        className={className}
        onClick={click}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={click} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function GlowFinish({
  emblem,
  title,
  sub,
  tiles,
  words = [],
  wordsLang = "en-US",
  primary,
  next,
  home,
  practice,
  practiceText,
  side,
  footer,
  big = false,
}: GlowFinishProps) {
  const uid = useId().replace(/:/g, "");
  const { sparkIdentity: spark, phoneVisual } = useFeatures().rollouts;
  const { locale, dir } = useLocale();
  const s = glowStrings(locale);
  const reduced = useReducedMotion() ?? false;
  const shape: Emblem = EMBLEMS[emblem];
  const sparkEmblem = spark && Boolean(shape.flame);
  const emRef = useRef<HTMLButtonElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const timers = useRef<number[]>([]);
  const all = reduced ? 99 : 0;
  const [lit, setLit] = useState(reduced);
  const [shown, setShown] = useState(reduced);
  const [headOn, setHeadOn] = useState(reduced);
  const [tilesOn, setTilesOn] = useState(all);
  const [ring, setRing] = useState(reduced);
  const [wordsOn, setWordsOn] = useState(reduced);
  const [chipsOn, setChipsOn] = useState(all);
  const [btnsOn, setBtnsOn] = useState(reduced);
  const [saying, setSaying] = useState<number | null>(null);
  // Rendered into <body>, so no transformed or clipped parent of the section can hold it in.
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.body), []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const sparks = useCallback((count: number, reach: number) => {
    const host = emRef.current;
    if (!host) return;
    const colors = [PINK, PINK_HI, "#ffffff"];
    for (let i = 0; i < count; i++) {
      const d = document.createElement("div");
      d.style.cssText = `position:absolute;left:50%;top:52%;width:7px;height:13px;border-radius:4px;margin:-6px 0 0 -3.5px;pointer-events:none;background:${colors[i % 3]}`;
      host.appendChild(d);
      const a = (i / count) * Math.PI * 2 - Math.PI / 2 + (Math.random() - 0.5) * 0.35;
      const r = reach * (0.75 + Math.random() * 0.5);
      const deg = a * 57.3 + 90;
      d.animate(
        [
          { transform: `translate(0,0) rotate(${deg}deg) scale(1)`, opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${deg}deg) scale(.3)`,
            opacity: 0,
          },
        ],
        { duration: 850, easing: "cubic-bezier(.2,.8,.3,1)" },
      ).onfinish = () => d.remove();
    }
  }, []);

  // The opening: the grey emblem appears, catches fire, then the title, the tiles, the words, the buttons.
  useEffect(() => {
    const t = timers.current;
    if (reduced) return () => t.forEach((id) => window.clearTimeout(id));
    later(() => setShown(true), 30);
    later(() => {
      setLit(true);
      svgRef.current?.animate(
        [{ transform: "scale(.9)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" }],
        { duration: 640, easing: "cubic-bezier(.3,1.4,.5,1)" },
      );
      sparks(big ? 20 : 14, big ? 120 : 95);
      [659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.5, 0.04, "triangle", i * 0.045));
    }, 420);
    later(() => vibrate([30, 50, 22]), 900);
    later(() => setHeadOn(true), 980);
    tiles.forEach((_, i) =>
      later(
        () => {
          setTilesOn(i + 1);
          tone(NOTES[i * 2] ?? 880, 0.18, 0.045);
          vibrate(8);
        },
        1220 + i * 240,
      ),
    );
    if (tiles.some((tile) => tile.best)) {
      later(
        () => {
          setRing(true);
          tone(1318.5, 0.4, 0.03, "triangle");
        },
        1220 + tiles.length * 240 + 120,
      );
    }
    const wordsAt = 1220 + tiles.length * 240 + 430;
    later(() => setWordsOn(true), wordsAt);
    later(() => setBtnsOn(true), wordsAt + 300);
    return () => t.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once, on open
  }, []);

  // The word chips pop in one by one once the words box is up. Driven by the words themselves, not
  // by the opening: a page that reads its words a moment after it opens (Today's finish reads them
  // from the tab's storage) would otherwise keep its chips invisible in an empty-looking box.
  useEffect(() => {
    if (reduced || !wordsOn || chipsOn >= words.length) return;
    const id = window.setTimeout(
      () => {
        setChipsOn((n) => n + 1);
        tone((NOTES[Math.min(chipsOn + 1, 4)] ?? 880) * 2, 0.09, 0.02, "triangle");
      },
      chipsOn === 0 ? 150 : 110,
    );
    return () => window.clearTimeout(id);
  }, [reduced, wordsOn, chipsOn, words.length]);

  const flare = () => {
    if (!lit || reduced) return;
    svgRef.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.1,1.16)" }, { transform: "scale(1)" }],
      { duration: 520, easing: "cubic-bezier(.3,1.4,.5,1)" },
    );
    sparks(9, 90);
    tone(880, 0.3, 0.03, "triangle");
    tone(1318.5, 0.3, 0.015, "sine", 0.05);
    vibrate(10);
  };

  const pulseTile = (el: HTMLElement, i: number) => {
    if (!reduced) {
      el.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }],
        {
          duration: 380,
          easing: "cubic-bezier(.3,1.4,.5,1)",
        },
      );
    }
    tone(NOTES[i * 2] ?? 880, 0.22, 0.04, "triangle");
    vibrate(8);
  };

  const say = (word: GlowWord, i: number) => {
    setSaying(i);
    tone(1046, 0.08, 0.02, "triangle");
    if (word.onSay) word.onSay();
    else sayWithVoice(word.text, wordsLang);
    window.setTimeout(() => setSaying((cur) => (cur === i ? null : cur)), 1000);
  };

  const share = () => {
    const url = window.location.origin;
    if (navigator.share) {
      void navigator.share({ title, url }).catch(() => {});
    } else {
      void navigator.clipboard?.writeText(url).catch(() => {});
    }
  };

  const embers = [-14, 8, -4, 14, -18, 3];

  if (!host) return null;
  return createPortal(
    <div
      className={phoneVisual ? "gf gf-ph" : "gf"}
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <style>{CSS}</style>
      <div className="gf-in">
        <div className="gf-hero">
          <button
            ref={emRef}
            type="button"
            onClick={flare}
            aria-label={s.tapEmblem}
            className={`gf-em ${shape.flame ? "gf-flame" : ""} ${lit ? "gf-lit" : ""}`}
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? "none" : "scale(.86)",
              transition: "opacity .38s ease-out, transform .38s ease-out",
            }}
          >
            <div className="gf-glow" />
            <svg ref={svgRef} viewBox="0 0 100 120" aria-hidden>
              <defs>
                <linearGradient id={`${uid}g`} x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#ff2d63" />
                  <stop offset="1" stopColor={PINK_HI} />
                </linearGradient>
                <clipPath id={`${uid}c`}>
                  <rect
                    x="-10"
                    width="120"
                    height="140"
                    style={{
                      y: lit ? "0px" : "140px",
                      transition: reduced ? undefined : "y .6s cubic-bezier(.3,1,.4,1)",
                    }}
                  />
                </clipPath>
              </defs>
              {sparkEmblem ? (
                // The spark identity: the flame emblem is «شرارة» herself, lit from the bottom up.
                <g className="gf-shape">
                  <g transform="translate(-22 -13.6) scale(1.2)">
                    <path d={SPARK_BODY.front} fill="#2c2c2e" />
                  </g>
                  <g clipPath={`url(#${uid}c)`}>
                    <g transform="translate(-22 -13.6) scale(1.2)">
                      <SparkPaths fill={`url(#${uid}g)`} face="happy" />
                    </g>
                  </g>
                </g>
              ) : (
                <g className="gf-shape">
                  <path d={shape.d} fill="#2c2c2e" />
                  <g>{shape.inner("#3a3a3c")}</g>
                  <g clipPath={`url(#${uid}c)`}>
                    <path d={shape.d} fill={`url(#${uid}g)`} />
                    <g className="gf-core">{shape.inner("#ffffff")}</g>
                  </g>
                </g>
              )}
            </svg>
            {embers.map((dx, i) => (
              <span
                key={i}
                className="gf-ember"
                style={
                  {
                    left: `${50 + dx * 1.2}%`,
                    top: "34%",
                    width: i % 2 ? 3 : 4,
                    height: i % 2 ? 3 : 4,
                    background: i % 3 === 2 ? "#ffffff" : PINK_HI,
                    boxShadow: `0 0 6px ${PINK}`,
                    animationDelay: `${i * 0.42}s`,
                    "--dx": `${dx}px`,
                  } as CSSProperties
                }
              />
            ))}
            {/* The spark identity: once the emblem is lit, «شرارة» hops onto it and cheers. */}
            {spark && !shape.flame && lit && (
              <span className="gf-sp" aria-hidden="true">
                <Spark size={68} face="happy" />
              </span>
            )}
          </button>
          <div className="gf-tap">{s.tapEmblem}</div>
        </div>

        <div className={`gf-h gf-rise ${headOn ? "gf-on" : ""}`}>
          <h1>{title}</h1>
          {sub ? <p>{sub}</p> : null}
        </div>

        {tiles.length > 0 ? (
          <div className="gf-tiles" style={{ gridTemplateColumns: `repeat(${tiles.length},1fr)` }}>
            {tiles.map((tile, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => pulseTile(e.currentTarget, i)}
                className={`gf-tile ${i < tilesOn ? "gf-on" : ""} ${tile.best ? "gf-best" : ""} ${tile.best && ring ? "gf-ring" : ""}`}
                style={{ "--c": TONES[tile.tone] } as CSSProperties}
              >
                {tile.best ? (
                  <>
                    <svg
                      className="gf-tw"
                      viewBox="0 0 12 12"
                      style={{ top: -9, left: -6 }}
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={TWINKLE} />
                    </svg>
                    <svg
                      className="gf-tw"
                      viewBox="0 0 12 12"
                      style={{ top: 6, right: -10, width: 9, height: 9, animationDelay: ".6s" }}
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={TWINKLE} />
                    </svg>
                    <svg
                      className="gf-tw"
                      viewBox="0 0 12 12"
                      style={{
                        bottom: -8,
                        left: "30%",
                        width: 8,
                        height: 8,
                        animationDelay: "1.1s",
                      }}
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={TWINKLE} />
                    </svg>
                  </>
                ) : null}
                <span className="gf-tl">
                  <i />
                  {tile.label}
                </span>
                <span className="gf-tv">
                  <svg viewBox="0 0 24 24" aria-hidden>
                    {ICONS[tile.icon]}
                  </svg>
                  <TileValue tile={tile} on={i < tilesOn} reduced={reduced} />
                </span>
              </button>
            ))}
          </div>
        ) : null}

        {words.length > 0 ? (
          <div className={`gf-ex gf-rise ${wordsOn ? "gf-on" : ""}`}>
            <div className="gf-exh">
              <span>{s.targetWords}</span>
              {practice ? (
                <ActionLink action={practice} className="gf-pr" ariaLabel={practice.label}>
                  {practiceText ?? s.practice}
                  <i>
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <rect x="3" y="6" width="18" height="12" rx="3" />
                      <path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8" />
                    </svg>
                  </i>
                </ActionLink>
              ) : (
                <em>{s.tapToHear}</em>
              )}
            </div>
            <div className="gf-chips" dir="ltr">
              {words.map((word, i) => (
                <button
                  key={`${word.text}-${i}`}
                  type="button"
                  onClick={() => say(word, i)}
                  className={`gf-chip ${i < chipsOn ? "gf-pop" : ""} ${saying === i ? "gf-say" : ""}`}
                >
                  <b>{word.text}</b>
                  {word.meaning ? <span dir="auto">{word.meaning}</span> : null}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className={`gf-btns gf-rise ${btnsOn ? "gf-on" : ""}`}>
          {phoneVisual && next ? (
            <ActionLink action={primary} className="gf-pri gf-pn">
              <span className="gf-lb">{primary.label}</span>
              <span className="gf-nx" data-pic={next.picture ? "" : undefined}>
                {next.picture ? <span className="gf-np">{next.picture}</span> : null}
                <span className="gf-nt">
                  <small dir="auto">{next.caption}</small>
                  <b dir="ltr">{next.title}</b>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 4.2c0-1.2 1.3-1.9 2.3-1.3l12 7.8c.9.6.9 2 0 2.6l-12 7.8c-1 .6-2.3-.1-2.3-1.3z" />
                </svg>
              </span>
            </ActionLink>
          ) : (
            <ActionLink action={primary} className="gf-pri">
              {primary.label}
            </ActionLink>
          )}
          {side ? (
            <ActionLink
              action={
                side.icon === "share" && !side.href && !side.onClick
                  ? { ...side, onClick: share }
                  : side
              }
              className="gf-sq"
              ariaLabel={side.label}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                {SIDE_ICONS[side.icon]}
              </svg>
            </ActionLink>
          ) : null}
        </div>
        {footer || (practice && words.length === 0) ? (
          <div className={`gf-foot gf-rise ${btnsOn ? "gf-on" : ""}`}>
            {/* No words box to hold it: the practice stays reachable as a line here. */}
            {practice && words.length === 0 ? (
              <ActionLink action={practice} className="gf-pl">
                {practice.label}
              </ActionLink>
            ) : null}
            {footer}
          </div>
        ) : null}
        {phoneVisual && home ? (
          <ActionLink action={home} className={`gf-hm gf-rise ${btnsOn ? "gf-on" : ""}`}>
            {home.label}
          </ActionLink>
        ) : null}
      </div>
    </div>,
    host,
  );
}

/** The save line every finish page keeps: «saving…», or the failure with its retry. */
export function GlowSaveLine({
  status,
  onRetry,
}: {
  status: "idle" | "saving" | "saved" | "error" | string;
  onRetry?: () => void;
}) {
  const { t } = useLocale();
  if (status === "saving") return <span>{t.lesson.savingProgress}</span>;
  if (status === "error") {
    return (
      <span style={{ color: "#ff8a8a" }}>
        {t.lesson.saveFailed}{" "}
        {onRetry ? (
          <button type="button" onClick={onRetry}>
            {t.lesson.retry}
          </button>
        ) : null}
      </span>
    );
  }
  return null;
}
