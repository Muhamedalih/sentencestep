/**
 * The small feedback of the notification asks, all made in the browser: a soft tick while the bell
 * moves, a short chime when it rings, a light vibration on phones that have one, and coloured sparks.
 * Every piece fails silently: the ask works the same without it.
 */

let audio: AudioContext | null = null;

function context(): AudioContext | null {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume().catch(() => {});
    return audio;
  } catch {
    return null;
  }
}

function tone(frequency: number, when: number, seconds: number, volume: number) {
  const ctx = context();
  if (!ctx) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + when;
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  } catch {
    // No sound here: the ask goes on.
  }
}

export function tick(progress: number) {
  tone(1800 + progress * 1400, 0, 0.035, 0.02);
}

export function chime() {
  tone(1318.5, 0, 0.9, 0.11);
  tone(1975.5, 0.11, 1.1, 0.07);
  tone(2637, 0.22, 0.8, 0.035);
}

export function buzz(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // No vibration here.
  }
}

// The palette variables of the .sunset box the sparks are drawn in (pink under streakCard).
export const SUNSET = ["var(--g1)", "var(--g2)", "var(--g3)", "#ffffff"];

export function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Throws `count` sparks out of (x, y) inside `layer`. `burst`: all around; otherwise backwards. */
export function sparks(
  layer: HTMLElement | null,
  className: string | undefined,
  x: number,
  y: number,
  count: number,
  spread: number,
  burst: boolean,
) {
  if (!layer || reducedMotion()) return;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("i");
    dot.className = className ?? "";
    const size = burst ? 5 + Math.random() * 6 : 3 + Math.random() * 4;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = SUNSET[i % SUNSET.length] ?? "#fff";
    layer.appendChild(dot);
    const angle = burst
      ? Math.random() * Math.PI * 2
      : Math.PI * 0.6 + Math.random() * Math.PI * 0.8;
    const distance = spread * (0.5 + Math.random() * 0.7);
    const animation = dot.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${
            Math.sin(angle) * distance
          }px)) scale(0.2)`,
          opacity: 0,
        },
      ],
      {
        duration: burst ? 900 + Math.random() * 400 : 500 + Math.random() * 300,
        easing: "cubic-bezier(.2,.8,.3,1)",
      },
    );
    animation.onfinish = () => dot.remove();
  }
}

/** One ring spreading out of an element, inside `layer`. */
export function wave(
  layer: HTMLElement | null,
  className: string | undefined,
  style: Partial<CSSStyleDeclaration>,
) {
  if (!layer || reducedMotion()) return;
  const ring = document.createElement("i");
  ring.className = className ?? "";
  Object.assign(ring.style, style);
  layer.appendChild(ring);
  ring.animate(
    [
      { transform: "scale(0.9)", opacity: 0.9 },
      { transform: "scale(2.5)", opacity: 0 },
    ],
    { duration: 850, easing: "ease-out" },
  ).onfinish = () => ring.remove();
}
