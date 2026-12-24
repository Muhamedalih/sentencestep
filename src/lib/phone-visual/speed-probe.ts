import { SPEED_PATH, type SpeedReport } from "./speed-report";

/**
 * Watches one phone browser and reports, for every tap that opens a page: when the screen first
 * changed, when the page was there, what was asked of the server and how long it took to answer, and
 * how long the phone itself was busy and with what. Also each page's scrolling, the first load, the
 * phone and its connection. Times are milliseconds. It only listens: nothing on the page changes.
 */
interface Context {
  admin: boolean;
  look: boolean;
}
interface Tap {
  at: number;
  from: string;
  to: string;
  answered: number | null;
  url: number | null;
  first: number | null;
  ready: number | null;
  last: number | null;
}
interface Busy {
  at: number;
  ms: number;
  why: string[];
}
interface Scroll {
  frames: number;
  slow: number;
  verySlow: number;
  longest: number;
  ms: number;
}
interface LongFrame extends PerformanceEntry {
  blockingDuration: number;
  styleAndLayoutStart: number;
  scripts?: {
    duration: number;
    forcedStyleAndLayoutDuration: number;
    invoker: string;
    sourceURL: string;
    sourceFunctionName: string;
  }[];
}

const GIVE_UP_MS = 8000;
const SETTLED_MS = 1200;
const SEND_EVERY_MS = 12_000;
const MAX_SENDS = 40;
const MAX_SUMS = 6;
const LOADING = ".animate-pulse, [aria-busy='true']";
const LEFT_KEY = "ss-speed-tap";

let context: Context | null = null;
let running = false;
let forget = () => {};

const now = () => performance.now();
const kb = (bytes: number) => Math.round(bytes / 102.4) / 10;
const main = () => document.getElementById("main-content") ?? document.body;
const since = (at: number, then: number | null) => (then === null ? null : Math.round(then - at));

function read<T>(get: () => T): T | null {
  try {
    return get() ?? null;
  } catch {
    return null;
  }
}

/** The same small sum each time: a hot phone, or one saving its battery, takes longer over it. */
function sumMs(): number {
  const start = now();
  let total = 0;
  for (let i = 0; i < 2_000_000; i++) total = (total + i * 7) % 1_000_003;
  return total < 0 ? -1 : now() - start;
}

/** A request's way: waiting to leave, the server's answer (with the road there and back), the rest of the page. */
function trip(entry: PerformanceResourceTiming, at: number) {
  return {
    start: entry.startTime - at,
    queued: Math.max(0, entry.requestStart - entry.startTime),
    answer: entry.responseStart - entry.requestStart,
    rest: entry.responseEnd - entry.responseStart,
    kb: kb(entry.transferSize),
    full: kb(entry.decodedBodySize),
  };
}

const isPage = (entry: PerformanceResourceTiming) => entry.name.includes("_rsc=");
const pathOf = (url: string) => new URL(url, location.href).pathname;

export function startSpeedProbe(given: Context): void {
  // Another account signed in without loading the page again: what was seen before is not its own.
  if (context && context.admin !== given.admin) forget();
  context = given;
  if (running) return;
  running = true;

  const busy: Busy[] = [];
  const asked: PerformanceResourceTiming[] = [];
  const presses: { at: number; name: string; wait: number; work: number; all: number }[] = [];
  const scrolls = new Map<string, Scroll>();
  const done: SpeedReport[] = [];
  const paints: Record<string, number> = {};
  let tap: Tap | null = null;
  let pressedAt = 0;
  let sends = 0;
  let loadSent = false;
  let pings: SpeedReport | null = null;
  const sums: number[] = [];

  const watch = (type: string, take: (entry: PerformanceEntry) => void, more = {}) => {
    read(() =>
      new PerformanceObserver((list) => list.getEntries().forEach(take)).observe({
        type,
        buffered: true,
        ...more,
      }),
    );
  };
  const frames = PerformanceObserver.supportedEntryTypes?.includes("long-animation-frame") ?? false;
  watch(frames ? "long-animation-frame" : "longtask", (entry) => {
    const frame = entry as LongFrame;
    const why = [...(frame.scripts ?? [])]
      .sort((a, b) => b.duration - a.duration)
      .slice(0, 3)
      .map(
        (script) =>
          `${Math.round(script.duration)}ms ${script.invoker.slice(0, 50)} ${script.sourceFunctionName.slice(0, 30)} ${script.sourceURL.split("/").pop()?.slice(0, 40) ?? ""} layout ${Math.round(script.forcedStyleAndLayoutDuration)}`,
      );
    if (frame.styleAndLayoutStart)
      why.push(
        `drawing ${Math.round(entry.startTime + entry.duration - frame.styleAndLayoutStart)}ms`,
      );
    busy.push({ at: entry.startTime, ms: entry.duration, why });
    if (busy.length > 300) busy.shift();
  });
  watch("resource", (entry) => {
    asked.push(entry as PerformanceResourceTiming);
    if (asked.length > 600) asked.shift();
  });
  watch("paint", (entry) => {
    paints[entry.name] = Math.round(entry.startTime);
  });
  watch("largest-contentful-paint", (entry) => {
    paints.largest = Math.round(entry.startTime);
  });
  watch(
    "event",
    (entry) => {
      const event = entry as PerformanceEventTiming;
      if (!/^(pointerup|click|keydown)$/.test(event.name)) return;
      presses.push({
        at: event.startTime,
        name: event.name,
        wait: event.processingStart - event.startTime,
        work: event.processingEnd - event.processingStart,
        all: event.duration,
      });
      if (presses.length > 100) presses.shift();
    },
    { durationThreshold: 40 },
  );

  function busyBetween(from: number, to: number) {
    const inside = busy.filter((one) => one.at + one.ms > from && one.at < to);
    return {
      n: inside.length,
      ms: inside.reduce((sum, one) => sum + one.ms, 0),
      worst: [...inside]
        .sort((a, b) => b.ms - a.ms)
        .slice(0, 3)
        .map((one) => ({ at: one.at - from, ms: one.ms, why: one.why })),
    };
  }

  function askedBetween(from: number, to: number) {
    const inside = asked.filter((one) => one.responseEnd > from && one.startTime < to);
    const kinds: Record<string, { n: number; kb: number; last: number }> = {};
    for (const one of inside) {
      const kind = isPage(one)
        ? "page"
        : /\.js(\?|$)/.test(one.name)
          ? "js"
          : /\/api\//.test(one.name)
            ? "api"
            : one.initiatorType;
      const sum = (kinds[kind] ??= { n: 0, kb: 0, last: 0 });
      sum.n++;
      sum.kb += kb(one.transferSize);
      sum.last = Math.max(sum.last, one.responseEnd - from);
    }
    return { inside, kinds };
  }

  let ending = 0;
  function finish(cut: boolean) {
    if (!tap) return;
    const ended = tap;
    tap = null;
    window.clearTimeout(ending);
    changes.disconnect();
    read(() => sessionStorage.removeItem(LEFT_KEY));
    const until = Math.max(ended.last ?? 0, ended.ready ?? 0, ended.at + 300);
    // The browser hands long frames and requests over a moment later.
    window.setTimeout(() => {
      const { inside, kinds } = askedBetween(ended.at - 20, until);
      const press = presses.find((one) => Math.abs(one.at - ended.at) < 400);
      done.push({
        from: ended.from,
        to: ended.to,
        cut,
        answered: since(ended.at, ended.answered),
        url: since(ended.at, ended.url),
        first: since(ended.at, ended.first),
        ready: since(ended.at, ended.ready),
        last: since(ended.at, ended.last),
        busy: busyBetween(ended.at, until),
        pages: inside
          .filter(isPage)
          .slice(0, 8)
          .map((one) => ({ path: pathOf(one.name), ...trip(one, ended.at) })),
        kinds,
        press: press ? { wait: press.wait, work: press.work, all: press.all } : null,
        nodes: main().getElementsByTagName("*").length,
      });
      if (done.length > 25) send();
    }, 400);
  }

  /** The moment a change is really on the glass, near enough: the frame after it. */
  const drawn = (then: (at: number) => void) =>
    requestAnimationFrame(() => {
      const channel = new MessageChannel();
      channel.port1.onmessage = () => then(now());
      channel.port2.postMessage(0);
    });

  const changes = new MutationObserver((records) => {
    const mine = tap;
    if (!mine) return;
    const place = main();
    const moved = location.pathname !== mine.from;
    if (moved && mine.url === null) mine.url = now();
    const built = records.some((one) => one.type === "childList" && place.contains(one.target));
    const waiting = place.querySelector(LOADING) !== null;
    drawn((at) => {
      mine.answered ??= at;
      if (built) {
        mine.first ??= at;
        mine.last = at;
      }
      if (moved && !waiting) mine.ready ??= at;
    });
    if (built || (moved && mine.ready === null)) {
      window.clearTimeout(ending);
      const left = mine.at + GIVE_UP_MS - now();
      ending = window.setTimeout(() => finish(false), Math.max(50, Math.min(SETTLED_MS, left)));
    }
  });

  document.addEventListener(
    "pointerdown",
    (event) => {
      pressedAt = event.timeStamp;
    },
    { capture: true, passive: true },
  );
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      const control = link ?? target?.closest("button, [role='tab']");
      if (!control || (link && link.origin !== location.origin)) return;
      finish(true);
      const at = event.timeStamp - pressedAt < 1000 ? pressedAt : event.timeStamp;
      const to = link ? link.pathname : `button ${control.getAttribute("role") ?? ""}`.trim();
      tap = {
        at,
        from: location.pathname,
        to,
        answered: null,
        url: null,
        first: null,
        ready: null,
        last: null,
      };
      if (link)
        read(() => sessionStorage.setItem(LEFT_KEY, JSON.stringify({ to, on: Date.now() })));
      changes.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "data-pending", "aria-current", "aria-selected"],
      });
      ending = window.setTimeout(() => finish(false), link ? GIVE_UP_MS : 2500);
    },
    { capture: true, passive: true },
  );

  // Scrolling: frames are counted only while the page is moving.
  let movedAt = 0;
  let counting = false;
  document.addEventListener(
    "scroll",
    () => {
      movedAt = now();
      if (counting) return;
      counting = true;
      const path = location.pathname;
      const sum = scrolls.get(path) ?? { frames: 0, slow: 0, verySlow: 0, longest: 0, ms: 0 };
      scrolls.set(path, sum);
      let before = now();
      requestAnimationFrame(function count() {
        const at = now();
        const took = at - before;
        before = at;
        sum.frames++;
        sum.ms += took;
        if (took > 25) sum.slow++;
        if (took > 60) sum.verySlow++;
        sum.longest = Math.max(sum.longest, took);
        if (at - movedAt < 150 && location.pathname === path) requestAnimationFrame(count);
        else counting = false;
      });
    },
    { capture: true, passive: true },
  );

  forget = () => {
    done.length = 0;
    scrolls.clear();
    loadSent = true;
  };

  const probeReady = now();
  const left = read(
    () =>
      JSON.parse(sessionStorage.getItem(LEFT_KEY) ?? "null") as { to: string; on: number } | null,
  );
  read(() => sessionStorage.removeItem(LEFT_KEY));

  function loadReport(): SpeedReport {
    const [page] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const { kinds } = askedBetween(0, probeReady);
    return {
      path: page ? pathOf(page.name) : null,
      type: page?.type ?? null,
      page: page ? trip(page, 0) : null,
      interactive: page?.domInteractive ?? null,
      loaded: page?.loadEventEnd ?? null,
      paints,
      probeReady,
      busy: busyBetween(0, probeReady + 1000),
      kinds,
      // A tap that loaded the whole site again instead of changing the page.
      afterTap:
        left && Date.now() - left.on < 60_000
          ? {
              to: left.to,
              ms: performance.timeOrigin + (paints["first-contentful-paint"] ?? 0) - left.on,
            }
          : null,
    };
  }

  function phoneReport(): SpeedReport {
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { effectiveType: string; downlink: number; rtt: number; saveData: boolean };
    };
    const memory = (performance as { memory?: { usedJSHeapSize: number } }).memory;
    const network = device.connection;
    return {
      browser: navigator.userAgent,
      memory: device.deviceMemory ?? null,
      processors: navigator.hardwareConcurrency,
      screen: `${innerWidth}x${innerHeight}@${devicePixelRatio}`,
      network: network
        ? {
            type: network.effectiveType,
            down: network.downlink,
            rtt: network.rtt,
            saver: network.saveData,
          }
        : null,
      app: matchMedia("(display-mode: standalone)").matches,
      worker: Boolean(navigator.serviceWorker?.controller),
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
      heapMb: memory ? kb(memory.usedJSHeapSize) / 1024 : null,
      stored: read(() => {
        let size = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i) ?? "";
          size += key.length + (localStorage.getItem(key)?.length ?? 0);
        }
        return kb(size);
      }),
      sums,
    };
  }

  function send() {
    if (sends >= MAX_SENDS || (loadSent && done.length === 0 && scrolls.size === 0)) return;
    sends++;
    const body: SpeedReport = {
      look: context?.look ?? false,
      phone: phoneReport(),
      pings,
      load: loadSent ? null : loadReport(),
      taps: done.splice(0),
      scrolls: Object.fromEntries([...scrolls].map(([path, sum]) => [path, { ...sum }])),
    };
    loadSent = true;
    scrolls.clear();
    void fetch(SPEED_PATH, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "content-type": "application/json" },
      keepalive: true,
    }).catch(() => undefined);
  }

  async function ping(url: string): Promise<number[]> {
    const took: number[] = [];
    for (let i = 0; i < 3; i++) {
      const start = now();
      await fetch(`${url}?s=${i}`, { cache: "no-store" }).then((answer) => answer.arrayBuffer());
      took.push(now() - start);
    }
    return took;
  }

  // Once the page is quiet: the road to the server with nothing to work out there.
  window.setTimeout(() => {
    void ping("/api/health")
      .then((server) => {
        pings = { server };
      })
      .catch(() => undefined);
  }, 4000);
  window.setInterval(() => {
    if (tap || document.visibilityState !== "visible") return;
    // The phone's own pace, a few times over the visit: it may slow down as it warms up.
    if (sums.length < MAX_SUMS) sums.push(sumMs());
    send();
  }, SEND_EVERY_MS);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") send();
  });
}
