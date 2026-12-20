"""The video factory's PC worker: watches the queue of Admin > Video factory and prepares each video.

Every 30 s it says "I'm here" (video_factory_worker) and takes the oldest queued video, then runs
prepare.py's pipeline (sound -> voice -> Whisper -> every word timed -> sentences) and stores the lesson
for the Admin to check. A Windows notification says when a video is ready or failed.

usage: python worker.py            (runs until stopped; started at log-on by the scheduled task)
       python worker.py --once     (one look at the queue, then exit)
"""
import json, os, re, socket, subprocess, sys, time, traceback, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import prepare  # noqa: E402

ENV_FILE = "C:/Looma/.env.local"
POLL_SECONDS = 30
WORKER_ID = socket.gethostname()
LOG = os.path.join(HERE, "worker.log")


def log(*a):
    line = time.strftime("%Y-%m-%d %H:%M:%S ") + " ".join(str(x) for x in a)
    print(line, flush=True)
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def read_env():
    env = {}
    for line in open(ENV_FILE, encoding="utf-8"):
        m = re.match(r"^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$", line)
        if m:
            env[m.group(1)] = m.group(2).strip().strip('"').strip("'")
    return env["NEXT_PUBLIC_SUPABASE_URL"].rstrip("/"), env["SUPABASE_SERVICE_ROLE_KEY"]


URL, KEY = read_env()


def rest(method, path, body=None, prefer=None):
    req = urllib.request.Request(f"{URL}/rest/v1/{path}", method=method,
                                 data=None if body is None else json.dumps(body).encode("utf-8"))
    # Cloudflare in front of the API answers 403 (error 1010) to Python's default
    # "Python-urllib" User-Agent, so the worker names itself.
    req.add_header("User-Agent", "SentenceStep-VideoFactory/1.0")
    req.add_header("apikey", KEY)
    req.add_header("Authorization", f"Bearer {KEY}")
    req.add_header("Content-Type", "application/json")
    if prefer:
        req.add_header("Prefer", prefer)
    with urllib.request.urlopen(req, timeout=60) as res:
        text = res.read().decode("utf-8")
        return json.loads(text) if text else None


def update(row_id, **fields):
    fields["updated_at"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    rest("PATCH", f"video_factory?id=eq.{row_id}", fields)


def heartbeat(info):
    rest("POST", "video_factory_worker?on_conflict=id",
         {"id": WORKER_ID, "seen_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "info": info},
         prefer="resolution=merge-duplicates")


def notify(title, text):
    """A Windows notification (PowerShell's own toast); never fails the job."""
    ps = (
        "[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] > $null;"
        "$t = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02);"
        "$x = $t.GetElementsByTagName('text');"
        f"$x.Item(0).AppendChild($t.CreateTextNode({json.dumps(title)})) > $null;"
        f"$x.Item(1).AppendChild($t.CreateTextNode({json.dumps(text)})) > $null;"
        "$n = [Windows.UI.Notifications.ToastNotification]::new($t);"
        "[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier("
        "'{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe').Show($n)"
    )
    try:
        subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps], timeout=20,
                       capture_output=True, creationflags=prepare.NO_WINDOW)
    except Exception:
        pass


def used_ids():
    rows = rest("GET", "video_factory?select=lesson->>id&lesson=not.is.null") or []
    return {r.get("id") for r in rows if r.get("id")}


def unique_slug(slug):
    taken = used_ids()
    if slug not in taken:
        return slug
    n = 2
    while f"{slug}-{n}" in taken:
        n += 1
    return f"{slug}-{n}"


def short_error(e):
    text = str(e)
    if isinstance(e, subprocess.CalledProcessError):
        text = (e.stderr or e.stdout or "") if isinstance(e.stderr, str) else str(e)
    for pattern, message in [
        (r"Private video", "the video is private"),
        (r"Video unavailable|This video is not available", "the video is unavailable"),
        (r"Sign in to confirm your age", "the video is age-restricted"),
        (r"members-only|Join this channel", "the video is for channel members only"),
        (r"no English speech", "no English speech was found"),
        (r"CUDA out of memory", "the graphics card ran out of memory"),
    ]:
        if re.search(pattern, text, re.I):
            return message
    text = text.strip().splitlines()[-1] if text.strip() else type(e).__name__
    return text[:180]


def take_job():
    rows = rest("GET", "video_factory?select=id,youtube_id,level,clip_from,clip_to,text_from&status=eq.queued"
                        "&order=created_at.asc&limit=1") or []
    if not rows:
        return None
    row = rows[0]
    # Claim it only if it is still queued (an Admin may have deleted it meanwhile).
    got = rest("PATCH", f"video_factory?id=eq.{row['id']}&status=eq.queued",
               {"status": "working", "step": "Starting", "error": None}, prefer="return=representation")
    return row if got else None


def run_job(row):
    t0 = time.time()
    log("job", row["id"], row["youtube_id"])
    steps = {
        "reading the video's details": "Reading the video's details",
        "reading the captions": "Reading the video's captions",
        "fetching the sound": "Fetching the sound",
        "separating the voice, writing the words and timing every word": "Separating the voice, writing and timing every word",
        "building the sentences": "Building the sentences",
    }

    def status(s):
        try:
            update(row["id"], step=steps.get(s, s))
            heartbeat({"job": row["id"]})
        except Exception as e:  # a lost status line never stops the job
            log("status failed", e)

    try:
        meta_slug = None
        out = prepare.prepare(row["youtube_id"], row.get("clip_from"), row.get("clip_to"), slug=meta_slug,
                              level=row.get("level") or "B1", status=status,
                              text="speech" if row.get("text_from") == "speech" else "captions")
        lesson = out["lesson"]
        if not lesson["sentences"]:
            raise RuntimeError("no English speech was found")
        slug = unique_slug(lesson["id"])
        if slug != lesson["id"]:
            old = lesson["id"]
            lesson["id"] = slug
            for s in lesson["sentences"]:
                s["id"] = s["id"].replace(old + "-s", slug + "-s", 1)
            for key in ("wordStarts", "wordEnds", "review"):
                out[key] = {k.replace(old + "-s", slug + "-s", 1): v for k, v in out[key].items()}
        for s in lesson["sentences"]:
            s["wordTranslations"] = [{"en": w, "ar": ""} for w in s["en"].split()]
        update(row["id"], status="ready", step=None, lesson=lesson, word_starts=out["wordStarts"],
               word_ends=out["wordEnds"], review=out["review"], evidence=out["evidence"],
               seconds=round(time.time() - t0, 1))
        words = sum(len(v) for v in out["wordStarts"].values())
        log("ready", row["id"], lesson["title"], len(lesson["sentences"]), "sentences", words, "words")
        notify("Video ready to check", f"{lesson['title']}: {len(lesson['sentences'])} sentences, {words} words timed")
    except Exception as e:
        log("failed", row["id"], traceback.format_exc())
        msg = short_error(e)
        try:
            update(row["id"], status="failed", step=None, error=msg, seconds=round(time.time() - t0, 1))
        except Exception as e2:
            log("could not mark failed", e2)
        notify("Video failed", f"{row['youtube_id']}: {msg}")


def single_instance():
    """Only one worker per PC (the log-on task and a hand-started one would take the same video)."""
    guard = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        guard.bind(("127.0.0.1", 47391))
    except OSError:
        log("another worker is already running; this one stops")
        sys.exit(0)
    return guard


def main():
    once = "--once" in sys.argv
    _guard = single_instance()  # noqa: F841 (held open for the life of the process)
    log("worker started as", WORKER_ID)
    # A video left "working" by a PC that was switched off mid-way goes back to the queue.
    try:
        rest("PATCH", "video_factory?status=eq.working", {"status": "queued", "step": "Waiting for your PC"})
    except Exception as e:
        log("reset failed", e)
    while True:
        try:
            heartbeat({"idle": True})
            row = take_job()
            if row:
                run_job(row)
                continue  # look again at once: there may be more
        except urllib.error.URLError as e:
            log("network", e)
        except Exception:
            log("loop error", traceback.format_exc())
        if once:
            return
        time.sleep(POLL_SECONDS)


if __name__ == "__main__":
    main()
