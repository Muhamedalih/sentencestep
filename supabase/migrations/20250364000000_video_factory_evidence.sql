-- The video factory's checks (Admin > Video factory, 2026-12-04): the owner's PC stores what the four
-- checks compare a lesson with: the video's own manual captions (when it has them, the lesson's text is
-- copied from them) and the stretches where the separated voice track is loud; plus the spots an Admin
-- marked "OK as it is". { text: 'captions' | 'speech', cues: [{s, e, t}], speech: [[s, e]], ok: [key] }.
-- Safe to run before the code: a row without it shows the "no captions" spot only.
alter table video_factory add column if not exists evidence jsonb
  check (evidence is null or jsonb_typeof(evidence) = 'object');
