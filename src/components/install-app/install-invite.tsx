"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useLocale } from "@/components/providers/locale-provider";
import { trackInstallPromptAction } from "@/lib/install-app/actions";
import { openInstallWindow } from "@/lib/install-app/install-window";
import { rememberDragged, rememberInstalled, rememberLater } from "@/lib/install-app/invite-state";
import { ApproachTone, playLandedChime } from "@/lib/install-app/approach-sound";
import type { InstallPlatform } from "@/lib/install-app/platform";
import { cn } from "@/lib/utils";

import s from "./install-invite.module.css";
import { installAppStrings, type InstallAppStrings } from "./strings";

/**
 * «Your spot on the screen» (permission installApp; approved mock-up
 * reports/pwa-install-home-slot-2026-12-15.html): a small home screen with an empty spot glowing in
 * the sunset colours and our icon floating over it. The learner drags the icon in (or taps it and it
 * flies there): it snaps in with a wave, 12 sparks and a 12 ms vibration, the other icons make room,
 * a sample reminder slides down, then «Install the app» and «Not now». The button opens Chrome's own
 * install window on Android, or the guide (dim, a dashed line to the browser's button, a finger over
 * the three steps) where there is none. `preview`: the admins' try card in Settings (nothing is
 * remembered or counted).
 */

const SLOT_INDEX = 6;
const ICON = 52;
const HOT = 60;

function Mark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 18h5v-4h5v-4h6"
        stroke="#fff"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function InstallInvite({
  platform,
  preview = false,
  popup = false,
  onClosed,
}: {
  platform: InstallPlatform;
  preview?: boolean;
  /** Shown as the pop-up when the site is opened: «Not now» is there from the start, so it can be closed at once. */
  popup?: boolean;
  onClosed?: () => void;
}) {
  const { locale } = useLocale();
  const t = installAppStrings(locale);

  const cardRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const icRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const placedRef = useRef(false);
  const toneRef = useRef(new ApproachTone());
  const farRef = useRef(1);
  const dragRef = useRef<{
    dx: number;
    dy: number;
    sx: number;
    sy: number;
    moved: boolean;
    pts: number[][];
  } | null>(null);

  const [placed, setPlaced] = useState(false);
  const [phase, setPhase] = useState<"start" | "placed" | "done">("start");
  const [hot, setHot] = useState(false);
  const [filled, setFilled] = useState(false);
  const [banner, setBanner] = useState(false);
  const [cta, setCta] = useState(false);
  const [shake, setShake] = useState(false);
  const [gone, setGone] = useState(false);
  const [trail, setTrail] = useState("");
  const [icClass, setIcClass] = useState<"float" | "drag" | "snap" | "placed">("float");
  const [guide, setGuide] = useState(false);
  // The banner lives in document.body: drawn only after mounting, so the server HTML matches.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  useEffect(() => {
    const tone = toneRef.current;
    const list = timers.current;
    return () => {
      list.forEach(clearTimeout);
      tone.stop(0);
    };
  }, []);

  const count = useCallback(
    (result: string) => {
      if (!preview) void trackInstallPromptAction(result, platform).catch(() => {});
    },
    [platform, preview],
  );

  const shownRef = useRef(false);
  useEffect(() => {
    if (shownRef.current) return;
    shownRef.current = true;
    count("shown");
  }, [count]);

  /** The card is drawn inside a zoomed page: measure in the card's own pixels. */
  const rel = useCallback((el: Element): Box => {
    const card = cardRef.current!;
    const c = card.getBoundingClientRect();
    const k = c.width / card.offsetWidth || 1;
    const r = el.getBoundingClientRect();
    return {
      x: (r.left - c.left) / k - card.clientLeft,
      y: (r.top - c.top) / k - card.clientTop,
      w: r.width / k,
      h: r.height / k,
    };
  }, []);
  const scale = useCallback(() => {
    const card = cardRef.current!;
    return card.getBoundingClientRect().width / card.offsetWidth || 1;
  }, []);

  const setIcon = (x: number, y: number, size = ICON) => {
    const ic = icRef.current;
    if (!ic) return;
    ic.style.left = `${x}px`;
    ic.style.top = `${y}px`;
    ic.style.width = ic.style.height = `${size}px`;
  };

  const park = useCallback(() => {
    if (!homeRef.current) return;
    const h = rel(homeRef.current);
    // The mock-up parks it 34px above the screen, which hides the middle of the line above;
    // 8px (6px of float on top) keeps that line readable and still floats over the screen's top edge.
    setIcon(h.x + h.w / 2 - ICON / 2, h.y - 8);
  }, [rel]);

  useLayoutEffect(() => {
    park();
    const onResize = () => {
      if (!placedRef.current) park();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [park]);

  function burst(cx: number, cy: number) {
    const card = cardRef.current;
    if (!card) return;
    const ripple = document.createElement("div");
    ripple.className = s.ripple ?? "";
    Object.assign(ripple.style, {
      left: `${cx - 24}px`,
      top: `${cy - 24}px`,
      width: "48px",
      height: "48px",
    });
    card.appendChild(ripple);
    later(() => ripple.remove(), 900);
    for (let i = 0; i < 12; i++) {
      const spark = document.createElement("div");
      spark.className = s.spark ?? "";
      const a = (i / 12) * Math.PI * 2;
      const d = 34 + Math.random() * 18;
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.setProperty("--x", `${Math.cos(a) * d}px`);
      spark.style.setProperty("--y", `${Math.sin(a) * d}px`);
      if (i % 2) spark.style.background = "#b9a8ff";
      card.appendChild(spark);
      later(() => spark.remove(), 800);
    }
  }

  function place() {
    if (placedRef.current || !slotRef.current) return;
    placedRef.current = true;
    setPlaced(true);
    const slot = rel(slotRef.current);
    setIcClass("snap");
    setIcon(slot.x, slot.y, slot.w);
    setTrail("");
    if (!preview) rememberDragged();
    count("dragged");
    toneRef.current.glide(400);
    later(() => {
      toneRef.current.stop(180);
      playLandedChime();
      setIcClass("placed");
      setFilled(true);
      burst(slot.x + slot.w / 2, slot.y + slot.h / 2);
      try {
        navigator.vibrate?.(12);
      } catch {
        // No vibration on this device.
      }
      const cells = Array.from(gridRef.current?.children ?? []) as HTMLElement[];
      cells.forEach((cell, i) => {
        if (i === SLOT_INDEX) return;
        cell.style.transform = `translate(${((i % 4) - 2) * 1.5}px,${(i < 6 ? -1 : 1) * 1.5}px)`;
        later(() => (cell.style.transform = ""), 260);
      });
    }, 420);
    later(() => {
      setBanner(true);
      setPhase("placed");
    }, 900);
    later(() => setBanner(false), 3500);
    later(() => setCta(true), 1300);
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (placedRef.current || !icRef.current) return;
    icRef.current.setPointerCapture(e.pointerId);
    const r = rel(icRef.current);
    const c = cardRef.current!.getBoundingClientRect();
    const k = scale();
    const px = (e.clientX - c.left) / k;
    const py = (e.clientY - c.top) / k;
    dragRef.current = {
      dx: px - r.x,
      dy: py - r.y,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      pts: [],
    };
    setIcClass("drag");
    const spot = slotRef.current ? rel(slotRef.current) : null;
    farRef.current = spot
      ? Math.max(
          1,
          Math.hypot(
            r.x + ICON / 2 - (spot.x + spot.w / 2),
            r.y + ICON / 2 - (spot.y + spot.h / 2),
          ),
        )
      : 1;
    toneRef.current.start(0);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || !slotRef.current || !homeRef.current) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
    drag.moved = true;
    const c = cardRef.current!.getBoundingClientRect();
    const k = scale();
    const x = (e.clientX - c.left) / k - drag.dx;
    const y = (e.clientY - c.top) / k - drag.dy;
    setIcon(x, y);
    const slot = rel(slotRef.current);
    const d = Math.hypot(
      x + ICON / 2 - (slot.x + slot.w / 2),
      y + ICON / 2 - (slot.y + slot.h / 2),
    );
    setHot(d < HOT);
    toneRef.current.set(1 - d / farRef.current);
    const h = rel(homeRef.current);
    drag.pts.push([x + ICON / 2 - h.x, y + ICON / 2 - h.y]);
    drag.pts = drag.pts.slice(-14);
    setTrail(drag.pts.map((p) => p.join(",")).join(" "));
  }

  function onPointerUp() {
    const drag = dragRef.current;
    if (!drag || !icRef.current || !slotRef.current) return;
    dragRef.current = null;
    setHot(false);
    const r = rel(icRef.current);
    const slot = rel(slotRef.current);
    const d = Math.hypot(
      r.x + ICON / 2 - (slot.x + slot.w / 2),
      r.y + ICON / 2 - (slot.y + slot.h / 2),
    );
    if (!drag.moved || d < HOT) {
      place();
      return;
    }
    toneRef.current.stop();
    setIcClass("snap");
    setTrail("");
    park();
    later(() => setIcClass("float"), 450);
  }

  async function onInstall() {
    count("clicked");
    if (platform === "android" || platform === "desktop-chrome") {
      const answer = await openInstallWindow();
      if (answer) {
        count(answer === "accepted" ? "accepted" : "declined");
        if (answer === "accepted") {
          if (!preview) rememberInstalled();
          setPhase("done");
          setCta(false);
          // As a pop-up: it closes itself a moment after the install is accepted.
          later(() => onClosed?.(), 1800);
        }
        return;
      }
      // Chrome took its window back (it can be used once): fall back to the menu steps.
    }
    setGuide(true);
  }

  function onLater() {
    count("dismissed");
    if (!preview) rememberLater();
    setShake(true);
    later(() => {
      setShake(false);
      setGone(true);
    }, 300);
    later(() => onClosed?.(), 700);
  }

  const title = phase === "done" ? t.titleDone : phase === "placed" ? t.titlePlaced : t.title;
  const sub = phase === "done" ? "" : phase === "placed" ? t.subPlaced : t.sub;

  return (
    <div ref={cardRef} className={cn(s.invite, shake && s.shake, gone && s.gone)}>
      <h3 className={s.title} dir="auto">
        {title}
      </h3>
      <div className={s.sub} dir="auto">
        {sub}
      </div>
      <div ref={homeRef} className={s.home} dir="ltr">
        <svg className={s.trail} aria-hidden="true">
          {trail && (
            <polyline
              points={trail}
              fill="none"
              stroke="#e05fc4"
              strokeOpacity=".5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
        <div ref={gridRef} className={s.grid}>
          {Array.from({ length: 12 }, (_, i) =>
            i === SLOT_INDEX ? (
              <div key={i} ref={slotRef} className={cn(s.slot, hot && s.hot, filled && s.filled)} />
            ) : (
              <div key={i} className={s.app} />
            ),
          )}
        </div>
        <div className={s.dock}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={cn(s.cta, !cta && (popup ? s.goOff : s.off))} aria-hidden={!cta && !popup}>
        <button
          ref={goRef}
          type="button"
          className={s.go}
          dir="auto"
          onClick={onInstall}
          tabIndex={cta ? 0 : -1}
        >
          {t.install}
        </button>
        <button
          type="button"
          className={s.later}
          dir="auto"
          onClick={onLater}
          tabIndex={cta || popup ? 0 : -1}
        >
          {t.later}
        </button>
      </div>
      <div
        ref={icRef}
        role="button"
        tabIndex={placed ? -1 : 0}
        aria-label={t.iconLabel}
        className={cn(s.ic, s[icClass])}
        style={{ left: 0, top: 0 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            place();
          }
        }}
      >
        <Mark />
      </div>
      {mounted &&
        createPortal(
          <div className={cn(s.banner, banner && s.on)} aria-hidden="true">
            <div className={s.bannerIc}>
              <Mark />
            </div>
            <div dir="auto">
              <small>SentenceStep · {t.bannerWhen}</small>
              <b>{t.bannerText}</b>
            </div>
          </div>,
          document.body,
        )}
      {guide && (
        <InstallGuide
          platform={platform}
          t={t}
          from={goRef.current}
          onClose={() => setGuide(false)}
        />
      )}
    </div>
  );
}

type Target = "bottom" | "topRight" | "addressBar" | "menuBar" | null;

/** Laptop browsers: the guide sits in a narrow box at the top, beside the spot it points at. */
function onLaptop(platform: InstallPlatform): boolean {
  return platform === "desktop-chrome" || platform === "mac-safari";
}

function targetOf(platform: InstallPlatform): Target {
  if (platform === "ios-safari") return "bottom";
  // Chrome / Edge: the install icon at the right end of the address bar, above the page.
  if (platform === "desktop-chrome") return "addressBar";
  // Safari on a Mac: «File» in the menu bar at the top left of the screen.
  if (platform === "mac-safari") return "menuBar";
  if (platform === "ios-chrome" || platform === "android-other" || platform === "android")
    return "topRight";
  return null;
}

function stepsOf(
  platform: InstallPlatform,
  t: InstallAppStrings,
): { text: string; chip: string }[] {
  if (platform === "desktop-chrome") {
    return [
      { text: t.desktopIcon, chip: t.desktopIconChip },
      { text: t.desktopConfirm, chip: t.desktopConfirmChip },
      { text: t.desktopOpen, chip: t.desktopOpenChip },
    ];
  }
  if (platform === "mac-safari") {
    return [
      { text: t.macFile, chip: t.macFileChip },
      { text: t.macDock, chip: t.macDockChip },
      { text: t.macConfirm, chip: t.macConfirmChip },
    ];
  }
  if (platform === "android" || platform === "android-other") {
    return [
      { text: t.androidMenu, chip: t.androidMenuChip },
      { text: t.androidAdd, chip: t.androidAddChip },
      { text: t.androidConfirm, chip: t.androidConfirmChip },
    ];
  }
  return [
    {
      text:
        platform === "ios-chrome"
          ? t.iosChromeShare
          : platform === "ios-other"
            ? t.iosOtherOpen
            : t.iosShare,
      chip: t.iosShareChip,
    },
    { text: t.iosAdd, chip: t.iosAddChip },
    { text: t.iosConfirm, chip: t.iosConfirmChip },
  ];
}

/**
 * The guide over the whole screen: dim, a dashed line from «Install the app» to where the
 * browser's own button is (Safari's Share at the bottom, Chrome's at the top right), that spot
 * glowing, and a finger going over the three steps (1.4 s each) again and again. Any tap closes it.
 */
function InstallGuide({
  platform,
  t,
  from,
  onClose,
}: {
  platform: InstallPlatform;
  t: InstallAppStrings;
  from: HTMLElement | null;
  onClose: () => void;
}) {
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);
  const [finger, setFinger] = useState<{ x: number; y: number } | null>(null);
  const [path, setPath] = useState("");
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const fingerRef = useRef<HTMLDivElement>(null);
  const target = targetOf(platform);
  const steps = stepsOf(platform, t);
  const bottomGuide = target !== "bottom";
  const laptop = onLaptop(platform);

  const targetPoint = useCallback((): { x: number; y: number } | null => {
    if (target === "bottom") return { x: window.innerWidth / 2, y: window.innerHeight - 4 };
    if (target === "topRight") return { x: window.innerWidth - 22, y: 6 };
    if (target === "addressBar") return { x: window.innerWidth - 120, y: 6 };
    if (target === "menuBar") return { x: 110, y: 6 };
    return null;
  }, [target]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setOn(true));
    const end = targetPoint();
    if (from && end) {
      const g = from.getBoundingClientRect();
      const x1 = g.left + g.width / 2;
      if (target === "bottom") {
        const y1 = g.bottom;
        setPath(
          `M${x1},${y1} C${x1 + 70},${y1 + 60} ${end.x - 60},${end.y - 90} ${end.x},${end.y}`,
        );
      } else {
        const y1 = g.top;
        const side = end.x < x1 ? -1 : 1;
        setPath(
          `M${x1},${y1} C${x1 + 40 * side},${y1 - 120} ${end.x - 80 * side},${end.y + 120} ${end.x},${end.y}`,
        );
      }
    }
    return () => cancelAnimationFrame(raf);
  }, [from, target, targetPoint]);

  useEffect(() => {
    if (!on) return;
    let k = 0;
    let tapTimer = 0;
    const loop = () => {
      setStep(k);
      const end = targetPoint();
      let point: { x: number; y: number } | null = null;
      if (k === 0 && end) point = end;
      else {
        const row = rows.current[k];
        if (row) {
          const r = row.getBoundingClientRect();
          point = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
      }
      if (point) setFinger(point);
      const el = fingerRef.current;
      el?.classList.remove(s.tap ?? "");
      tapTimer = window.setTimeout(() => {
        if (!el) return;
        void el.offsetWidth;
        el.classList.add(s.tap ?? "");
      }, 650);
      k = (k + 1) % 3;
    };
    loop();
    const id = window.setInterval(loop, 1400);
    return () => {
      clearInterval(id);
      clearTimeout(tapTimer);
    };
  }, [on, targetPoint]);

  const end = targetPoint();

  return createPortal(
    <div className={cn(s.overlay, on && s.on)} onClick={onClose} role="dialog" aria-modal="true">
      <div className={s.dim} />
      {path && (
        <svg className={s.arc} aria-hidden="true">
          <defs>
            <linearGradient id="ss-install-arc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset="1" stopColor="#ff8fa3" />
            </linearGradient>
          </defs>
          <path d={path} stroke="url(#ss-install-arc)" />
        </svg>
      )}
      {end && <div className={s.target} style={{ left: end.x - 17, top: end.y - 17 }} />}
      <div
        className={s.guide}
        dir="auto"
        style={
          laptop
            ? {
                top: 70,
                width: 380,
                ...(target === "menuBar"
                  ? { left: 24, right: "auto" }
                  : { right: 24, left: "auto" }),
              }
            : bottomGuide
              ? { bottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)" }
              : { bottom: 80 }
        }
      >
        {steps.map((row, i) => {
          const [before, after] = row.text.split("{chip}");
          return (
            <div
              key={i}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className={cn(s.gs, i === step && s.act, i < step && s.ok)}
            >
              <span className={s.n}>{i + 1}</span>
              <span>
                {before}
                <span className={s.chip}>{row.chip}</span>
                {after}
              </span>
            </div>
          );
        })}
        <p className={s.closeHint}>{t.closeHint}</p>
      </div>
      <div
        ref={fingerRef}
        className={s.finger}
        style={finger ? { left: finger.x - 15, top: finger.y - 15, opacity: 1 } : undefined}
      />
    </div>,
    document.body,
  );
}
