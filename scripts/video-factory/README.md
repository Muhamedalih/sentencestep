# Video factory: the PC worker

Admin > Video factory (`/admin/video/factory`) puts YouTube links in the table `video_factory`
(migration `20250363000000_video_factory.sql`). This worker, on the owner's PC, takes each one and
prepares the lesson:

1. `yt-dlp` fetches the sound (to this PC only, deleted after the job);
2. Demucs (htdemucs) separates the voice from the music and effects;
3. Whisper large-v3 (faster-whisper, on the GPU) writes the English with punctuation;
4. a wav2vec2 forced aligner (torchaudio LARGE_LV60K) times every word (start and end);
5. `split.py` makes the sentences (sentence ends, long pauses, short ones joined, long ones cut at a
   comma, fillers dropped, numbers spelled) and the stops;
6. the lesson (no Arabic yet), the word starts/ends and the marks to look at are stored; the row is
   "ready" and a Windows notification says so. An Admin checks it and publishes it for Admins
   (permission `videoFactory`).

The running copy lives in `C:\Looma-tools\word-align` (started at log-on by the scheduled task
"SentenceStep Video Factory", `pythonw worker.py`, log in `worker.log`). This folder is the versioned
copy: change it here and copy it over.

Needs: system Python 3.12 with `faster-whisper`, `yt-dlp`; VoiceStudio's venv
(`D:\VoiceStudio\project\.venv`) for torch/torchaudio/demucs (its cuDNN 9 DLLs are also given to
faster-whisper); `C:\Looma\.env.local` for the Supabase URL and service-role key.

- One video by hand: `python prepare.py <link> [--level A2] [--start 10] [--end 80]`
- One look at the queue: `python worker.py --once`
- Tests of the sentence rules: `python -m unittest test_split`

## Word times for the file lessons (`retime.py`)

The lessons in `src/data/videos/*.ts` keep their sentences exactly; only the lit word gains times:

1. `npx tsx scripts/video-factory/export-lessons.ts lessons.json --all` (or `--only id,id`; without
   either: the lessons with a sentence that has no word times);
2. `python retime.py lessons.json` (system Python, in `C:\Looma-tools\word-align`): fetches each sound,
   separates the voice and aligns every sentence's own text inside its window, writing
   `C:\Looma-tools\video-prep\drafts\<id>.align.json`; the audio is deleted. ~25 s a lesson;
   `--redo` to measure again;
3. `npx tsx scripts/video-prep/word-times.ts` rebuilds `word-times.json`: the PC aligner first, the
   YouTube captions only for a sentence the aligner fails, no light when both fail.
