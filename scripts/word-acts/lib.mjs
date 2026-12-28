/** Shared by the word-picture tools: where things are, and a picture of a page with the headless browser. */
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DATA = join(ROOT, "src/data/word-acts").replaceAll("\\", "/");
/** One folder of pictures per checkout, outside the repository. */
export const OUT = join(tmpdir(), "word-acts", basename(ROOT));
mkdirSync(OUT, { recursive: true });
/** Stages from here on belong to the second half of the road, which has its own list, moves and things. */
export const LATE_FROM = 18;
export const COLOURS = {
  dark: "background:#101217;--tone:#f2828a;color:#f4efe4",
  light:
    "background:#f4f0e7;--pc0:#E7D7BD;--pc1:#DAC6A7;--pc2:#B79F80;--pw:#FFFDF8;--phair:#3A2C33;--tone:#a32f33;color:#1d1a22",
};
export const SVG_CSS =
  ".wa-px{display:block;width:100%;height:100%;overflow:visible}.wa-px g{transform-box:fill-box;transform-origin:50% 100%}.wa-px g[transform]{transform-box:view-box;transform-origin:0 0}";

/** A text file with plain line ends, whatever git put on the disk. */
export const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");

const browser = () => {
  const home = join(homedir(), "AppData/Local/ms-playwright");
  const found = readdirSync(home)
    .filter((name) => name.startsWith("chromium_headless_shell-"))
    .sort((a, b) => Number(b.split("-")[1]) - Number(a.split("-")[1]))[0];
  return join(home, found, "chrome-headless-shell-win64/chrome-headless-shell.exe");
};
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/** Opens the page, waits a moment and saves the element #s as OUT/<name>.png. */
export async function picture(name, html) {
  const page = join(OUT, `_${name}.html`);
  writeFileSync(page, html);
  const port = 9300 + (process.pid % 6000);
  const shell = spawn(
    browser(),
    [
      "--no-sandbox",
      "--hide-scrollbars",
      "--mute-audio",
      `--remote-debugging-port=${port}`,
      "--window-size=1530,900",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  try {
    let tab;
    for (let i = 0; i < 40 && !tab; i++) {
      await sleep(150);
      try {
        tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(
          (x) => x.type === "page",
        );
      } catch {
        // not up yet
      }
    }
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((done) => (ws.onopen = done));
    const waiting = new Map();
    const errors = [];
    let id = 0;
    ws.onmessage = (message) => {
      const data = JSON.parse(message.data);
      if (data.id) waiting.get(data.id)?.(data);
      else if (data.method === "Runtime.exceptionThrown")
        errors.push(
          data.params.exceptionDetails.exception?.description ?? data.params.exceptionDetails.text,
        );
    };
    const send = (method, params = {}) =>
      new Promise((done) => {
        waiting.set(++id, done);
        ws.send(JSON.stringify({ id, method, params }));
      });
    await send("Runtime.enable");
    await send("Page.enable");
    await send("Page.navigate", { url: pathToFileURL(page).href });
    await sleep(1100);
    const box = await send("Runtime.evaluate", {
      expression:
        'JSON.stringify((b=>({x:b.x+scrollX,y:b.y+scrollY,width:b.width,height:b.height}))(document.querySelector("#s").getBoundingClientRect()))',
      returnByValue: true,
    });
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      clip: { ...JSON.parse(box.result.result.value), scale: 1 },
      captureBeyondViewport: true,
    });
    const file = join(OUT, `${name}.png`);
    writeFileSync(file, Buffer.from(shot.result.data, "base64"));
    console.log(`errors: ${errors.length ? errors.join("\n") : "none"}\n${file}`);
    ws.close();
  } finally {
    shell.kill();
  }
}
