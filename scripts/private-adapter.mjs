// The private payment file. This repository is public, so src/lib/billing/providers/nass.ts is a
// stand-in here; the real one lives outside the project (~/.sentencestep/nass) and in the repository
// secret CARD_ADAPTER. Nothing below ever prints what is in it.
//
//   node scripts/private-adapter.mjs put      write the real file over the stand-in (from CARD_ADAPTER, else from the folder)
//   node scripts/private-adapter.mjs remove   put the stand-in back
//   node scripts/private-adapter.mjs pack     write the value for CARD_ADAPTER to the folder
//   node scripts/private-adapter.mjs guard-commit | guard-push   used by the git hooks: refuse the real file

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";

const TARGET = "src/lib/billing/providers/nass.ts";
const PRIVATE_TEST = "src/lib/billing/providers/nass.test.ts";
const STAND_IN = "// STAND-IN:";
const PRIVATE = "// PRIVATE:";
const FOLDER = join(homedir(), ".sentencestep", "nass");
const MAX_SECRET_BYTES = 48 * 1024;

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const unix = (text) => text.replaceAll("\r\n", "\n");

function stop(message) {
  console.error(process.env.GITHUB_ACTIONS ? `::error::${message}` : message);
  process.exit(1);
}

function checked(text) {
  if (!text.startsWith(PRIVATE) || !text.includes("export const createNassProvider")) {
    stop("The private payment file is not the one expected.");
  }
  return text;
}

function realFile() {
  const packed = (process.env.CARD_ADAPTER ?? "").trim();
  if (packed) {
    try {
      return checked(gunzipSync(Buffer.from(packed, "base64")).toString("utf8"));
    } catch {
      stop(
        "The secret CARD_ADAPTER cannot be unpacked. Make it again with: private-adapter.mjs pack",
      );
    }
  }
  // On GitHub there is no folder to fall back on, and publishing without the file would switch Nass off.
  if (process.env.GITHUB_ACTIONS) stop("The repository secret CARD_ADAPTER is not set.");
  const path = join(FOLDER, "nass.ts");
  if (!existsSync(path)) stop(`There is no ${path} on this computer.`);
  return checked(unix(readFileSync(path, "utf8")));
}

/** Enough to tell two versions apart, and nothing else. */
const fingerprint = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);

/** Whether a stored version of the file is fit for a public repository. */
function isPublic(version) {
  let text;
  try {
    text = git("show", version);
  } catch {
    return true; // not in that version at all
  }
  return text.startsWith(STAND_IN);
}

const REFUSED = `Refused: this holds the real ${TARGET}, and the repository is public. Run: node scripts/private-adapter.mjs remove`;

switch (process.argv[2]) {
  case "put": {
    const text = realFile();
    writeFileSync(TARGET, text);
    console.log(`The private payment file is in place (${fingerprint(text)}).`);
    break;
  }
  case "remove":
    git("checkout", "--", TARGET);
    console.log("The stand-in is back.");
    break;
  case "pack": {
    const text = realFile();
    const packed = gzipSync(text, { level: 9 }).toString("base64");
    if (packed.length > MAX_SECRET_BYTES) stop("Too big for one GitHub secret (48 KB).");
    const path = join(FOLDER, "CARD_ADAPTER.txt");
    writeFileSync(path, packed);
    console.log(`${path}: ${packed.length} bytes of ${MAX_SECRET_BYTES} (${fingerprint(text)}).`);
    break;
  }
  case "guard-commit":
    if (!isPublic(`:${TARGET}`) || git("ls-files", "--", PRIVATE_TEST).trim()) stop(REFUSED);
    break;
  case "guard-push": {
    // One line for each branch being pushed: <local ref> <local sha> <remote ref> <remote sha>
    for (const line of readFileSync(0, "utf8").split("\n").filter(Boolean)) {
      const sha = line.split(" ")[1];
      if (/^0+$/.test(sha)) continue; // a branch being deleted
      // Every commit GitHub does not have yet, not only the last one: history is public too.
      const commits = git(
        "log",
        "--format=%H",
        "-m",
        sha,
        "--not",
        "--remotes",
        "--",
        TARGET,
        PRIVATE_TEST,
      );
      for (const commit of new Set(commits.split("\n").filter(Boolean))) {
        if (!isPublic(`${commit}:${TARGET}`) || git("ls-tree", commit, "--", PRIVATE_TEST).trim()) {
          stop(`${REFUSED} (commit ${commit.slice(0, 8)})`);
        }
      }
    }
    break;
  }
  default:
    stop("usage: private-adapter.mjs put|remove|pack|guard-commit|guard-push");
}
